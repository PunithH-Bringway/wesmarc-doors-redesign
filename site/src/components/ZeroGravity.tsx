"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { asset } from "@/lib/asset";
import "./zero-gravity.css";

type Piece = {
  id: string;
  kind: "door" | "word" | "swatch" | "detail" | "card";
  /** Swatch or detail image under /public/img. The door picks its own render from the current finish. */
  src?: string;
  /** Finish name, giant word, or image alt text. */
  label: string;
  /** Home position of the piece's centre, in % of the stage. */
  x: number;
  y: number;
  /** 0 = far, 1 = near. Drives size, stacking, parallax and how hard the piece leans away from the pointer. */
  depth: number;
  /** Resting rotation in degrees. */
  rot: number;
  /** Home on a phone, in %. Pieces without one are left out there. */
  m?: [number, number];
  /** Swatches only: slug of the matching /img/doors/interior-*.webp render, when there is one. */
  door?: string;
};

// The whole composition: every position, depth and text comes from this list.
const PIECES: Piece[] = [
  { id: "w-sixteen", kind: "word", label: "Sixteen", x: 21, y: 29, depth: 0.12, rot: 0, m: [42, 8] },
  { id: "w-finishes", kind: "word", label: "finishes", x: 79, y: 70, depth: 0.22, rot: 0, m: [56, 72] },
  { id: "door", kind: "door", label: "door", x: 50, y: 52, depth: 0.5, rot: 0, m: [50, 42] },
  { id: "s-stained-walnut", kind: "swatch", src: "/img/finishes/cpl-stained-walnut.webp", label: "Stained Walnut", door: "stained-walnut", x: 7, y: 58, depth: 0.45, rot: 5 },
  { id: "s-amber", kind: "swatch", src: "/img/finishes/tdf-amber-lux-rosewood.webp", label: "Amber Lux Rosewood", x: 34, y: 10, depth: 0.35, rot: -4 },
  { id: "s-natural-oak", kind: "swatch", src: "/img/finishes/cpl-natural-oak.webp", label: "Natural Oak", door: "natural-oak", x: 9, y: 87, depth: 0.8, rot: -8, m: [15, 25] },
  { id: "s-natural-walnut", kind: "swatch", src: "/img/finishes/cpl-natural-walnut.webp", label: "Natural Walnut", door: "natural-walnut", x: 33, y: 85, depth: 0.55, rot: 6, m: [14, 50] },
  { id: "s-dark-oak", kind: "swatch", src: "/img/finishes/cpl-dark-oak.webp", label: "Dark Oak", door: "dark-oak", x: 68, y: 16, depth: 0.7, rot: 9, m: [86, 24] },
  { id: "s-white-ash", kind: "swatch", src: "/img/finishes/cpl-white-ash.webp", label: "White Ash", door: "white-ash", x: 90, y: 24, depth: 0.9, rot: -5, m: [86, 49] },
  { id: "s-eucalyptus", kind: "swatch", src: "/img/finishes/cpl-natural-eucalyptus.webp", label: "Natural Eucalyptus", door: "natural-eucalyptus", x: 92, y: 90, depth: 0.6, rot: -10 },
  { id: "s-smoked-cedar", kind: "swatch", src: "/img/finishes/tdf-smoked-cedar.webp", label: "Smoked Cedar", x: 64, y: 91, depth: 0.4, rot: 7 },
  { id: "d-lock", kind: "detail", src: "/img/entrance/c1-lock.webp", label: "Mortise lock, euro cylinder and steel striker on the edge of a walnut door", x: 20, y: 62, depth: 0.65, rot: -3 },
  { id: "d-hinge", kind: "detail", src: "/img/entrance/c2-hinge.webp", label: "A 2E adjustable hinge on an oak door leaf", x: 78, y: 44, depth: 0.75, rot: 4 },
  { id: "card", kind: "card", label: "See it on a door", x: 33, y: 52, depth: 1, rot: -2, m: [50, 90] },
];

const START = PIECES.find((p) => p.door === "natural-oak")!;

// Physics, in px and seconds. The springs are under-damped on purpose so pieces float home instead of snapping.
const SPRING = 26, DAMP = 4.6, SPIN_SPRING = 22, SPIN_DAMP = 3.6;
const PUSH = 2400, REACH = 150, PARALLAX = 30, BOUNCE = 1.6, MAX_SPEED = 2600;

type Body = { el: HTMLElement; p: Piece; i: number; on: boolean; hx: number; hy: number; r: number; mass: number; x: number; y: number; vx: number; vy: number; a: number; va: number; held: boolean; dropped: number };

/** Finishes hero: a door hovers in the middle while swatches, details and the headline float around it. Grab anything and throw it. */
export default function ZeroGravity({ exploreHref }: { exploreHref: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const trail = useRef<HTMLCanvasElement>(null);
  const [finish, setFinish] = useState(START);

  useEffect(() => {
    const root = stage.current, canvas = trail.current;
    // Reduced motion keeps the still composition the CSS already lays out: no loop, no drag, no trail.
    if (!root || !canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    const bodies: Body[] = Array.from(root.querySelectorAll<HTMLElement>(".zg-piece"), (el, i) =>
      ({ el, p: PIECES.find((p) => p.id === el.dataset.id)!, i, on: false, hx: 0, hy: 0, r: 0, mass: 1, x: 0, y: 0, vx: 0, vy: 0, a: 0, va: 0, held: false, dropped: 0 }));
    let W = 0, H = 0;

    // Homes come from the laid-out CSS (left/top are the piece's centre), so desktop and phone layouts need no JS branch.
    const measure = () => {
      W = root.clientWidth; H = root.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (const b of bodies) {
        b.on = b.el.offsetWidth > 0;
        b.hx = b.el.offsetLeft; b.hy = b.el.offsetTop;
        // shortcut: every piece collides as one circle, so the tall door only bumps around its middle. Use boxes if that ever shows.
        b.r = Math.min(b.el.offsetWidth, b.el.offsetHeight) / 2;
        b.mass = (b.r * b.r) / 1000 * (b.p.kind === "door" ? 3 : 1) || 1;
      }
    };
    measure();

    // Drift on load: every piece starts at home, fully visible (the headline is the h1), with a push outwards that its spring reels back in.
    for (const b of bodies) {
      const dx = b.hx - W / 2, dy = b.hy - H / 2, d = Math.hypot(dx, dy);
      const push = 110 + 200 * b.p.depth;
      b.vx = d > 1 ? (dx / d) * push : 0; b.vy = d > 1 ? (dy / d) * push : push;
      b.va = (b.i % 2 ? 1 : -1) * (20 + 50 * b.p.depth);
    }

    const ac = new AbortController();
    const on = { signal: ac.signal };
    let px = 0, py = 0, near = false, nx = 0, ny = 0;   // mouse position on the stage, and its smoothed -1..1 form
    let drag: { b: Body; id: number; sx: number; sy: number; gx: number; gy: number; moved: boolean; lx: number; ly: number; lt: number } | null = null;
    const glow: { x: number; y: number; life: number }[] = [];

    root.addEventListener("pointermove", (e) => {
      if (e.pointerType === "mouse") {
        const box = root.getBoundingClientRect();
        px = e.clientX - box.left; py = e.clientY - box.top; near = true;
        const last = glow[glow.length - 1];
        if (!last || Math.hypot(last.x - px, last.y - py) > 14) { glow.push({ x: px, y: py, life: 1 }); if (glow.length > 26) glow.shift(); }
      }
      if (!drag || e.pointerId !== drag.id) return;
      const { b } = drag, dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
      if (!drag.moved) {
        if (Math.hypot(dx, dy) < 6) return;
        // Capture only once it is a real drag, so a plain click or tap still reaches the button or link inside.
        drag.moved = true; b.held = true; b.el.classList.add("is-held");
        try { b.el.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ }
      }
      const dt = Math.max((e.timeStamp - drag.lt) / 1000, 0.008);
      b.vx += ((e.clientX - drag.lx) / dt - b.vx) * 0.5; b.vy += ((e.clientY - drag.ly) / dt - b.vy) * 0.5;
      drag.lx = e.clientX; drag.ly = e.clientY; drag.lt = e.timeStamp;
      b.x = drag.gx + dx; b.y = drag.gy + dy;
    }, on);
    root.addEventListener("pointerleave", () => { near = false; }, on);

    const drop = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const { b, moved } = drag;
      drag = null;
      if (!moved) return;
      b.held = false; b.el.classList.remove("is-held"); b.dropped = performance.now();
      const speed = Math.hypot(b.vx, b.vy);
      if (speed > MAX_SPEED) { b.vx *= MAX_SPEED / speed; b.vy *= MAX_SPEED / speed; }
      b.va += b.vx * 0.3;   // a sideways throw sets it spinning
    };
    window.addEventListener("pointerup", drop, on);
    window.addEventListener("pointercancel", drop, on);

    for (const b of bodies) {
      b.el.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 || drag) return;
        drag = { b, id: e.pointerId, sx: e.clientX, sy: e.clientY, gx: b.x, gy: b.y, moved: false, lx: e.clientX, ly: e.clientY, lt: e.timeStamp };
      }, on);
      // The click that ends a throw must not pick a swatch or follow a link.
      b.el.addEventListener("click", (e) => {
        if (performance.now() - b.dropped < 350) { e.preventDefault(); e.stopPropagation(); }
      }, { capture: true, signal: ac.signal });
    }

    let raf = 0, last = 0, seen = false;
    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((t - last) / 1000, 1 / 30);
      last = t;
      const ease = Math.min(1, dt * 4);
      nx += ((near ? (px / W - 0.5) * 2 : 0) - nx) * ease; ny += ((near ? (py / H - 0.5) * 2 : 0) - ny) * ease;

      for (const b of bodies) {
        if (!b.on || b.held) continue;
        let ax = -SPRING * b.x - DAMP * b.vx, ay = -SPRING * b.y - DAMP * b.vy;
        if (near) {   // lean away from the mouse, nearer pieces more
          const cx = b.hx + b.x - px, cy = b.hy + b.y - py, d = Math.hypot(cx, cy), reach = b.r + REACH;
          if (d < reach && d > 0.01) { const f = PUSH * (1 - d / reach) * (0.4 + b.p.depth); ax += (cx / d) * f; ay += (cy / d) * f; }
        }
        b.vx += ax * dt; b.vy += ay * dt; b.x += b.vx * dt; b.y += b.vy * dt;
        b.va += (-SPIN_SPRING * b.a - SPIN_DAMP * b.va) * dt; b.a += b.va * dt;
      }

      // Circle collisions. The giant words are backdrop and pass through everything.
      for (let i = 0; i < bodies.length; i++) {
        const A = bodies[i];
        if (!A.on || A.p.kind === "word") continue;
        for (let j = i + 1; j < bodies.length; j++) {
          const B = bodies[j];
          if (!B.on || B.p.kind === "word") continue;
          // Neighbours whose homes already sit closer than their radii may rest that close, so nothing jitters at rest.
          const min = Math.min(A.r + B.r, Math.hypot(B.hx - A.hx, B.hy - A.hy));
          const dx = B.hx + B.x - A.hx - A.x, dy = B.hy + B.y - A.hy - A.y, d = Math.hypot(dx, dy);
          const wa = A.held ? 0 : 1 / A.mass, wb = B.held ? 0 : 1 / B.mass, w = wa + wb;
          if (d >= min || d < 0.01 || !w) continue;
          const ux = dx / d, uy = dy / d, gap = min - d;
          A.x -= ux * gap * (wa / w); A.y -= uy * gap * (wa / w); B.x += ux * gap * (wb / w); B.y += uy * gap * (wb / w);
          const rvx = B.vx - A.vx, rvy = B.vy - A.vy, closing = rvx * ux + rvy * uy;
          if (closing >= 0) continue;
          const kick = (-BOUNCE * closing) / w, slide = rvx * -uy + rvy * ux;
          A.vx -= kick * wa * ux; A.vy -= kick * wa * uy; B.vx += kick * wb * ux; B.vy += kick * wb * uy;
          A.va -= slide * 0.2 * (wa / w); B.va += slide * 0.2 * (wb / w);   // a glancing hit spins both
        }
      }

      for (const b of bodies) {
        if (!b.on) continue;
        const d = b.p.depth, bob = b.held ? 0 : Math.sin(t / 1000 * 0.7 + b.i * 1.7) * 5 * d;
        b.el.style.transform = `translate(-50%, -50%) translate3d(${(b.x - nx * d * PARALLAX).toFixed(1)}px, ${(b.y - ny * d * PARALLAX + bob).toFixed(1)}px, 0) `
          + `rotate(${(b.p.rot + b.a).toFixed(2)}deg) rotateX(${(-ny * d * 8).toFixed(2)}deg) rotateY(${(nx * d * 10).toFixed(2)}deg)`;
      }

      if (ctx) {   // faint warm light where the mouse has just been
        ctx.clearRect(0, 0, W, H);
        for (let i = glow.length - 1; i >= 0; i--) {
          const g = glow[i];
          g.life -= dt * 1.3;
          if (g.life <= 0) { glow.splice(i, 1); continue; }
          const light = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, 110);
          light.addColorStop(0, `rgba(222, 164, 96, ${(g.life * 0.09).toFixed(3)})`);
          light.addColorStop(1, "rgba(222, 164, 96, 0)");
          ctx.fillStyle = light;
          ctx.fillRect(g.x - 110, g.y - 110, 220, 220);
        }
      }
    };

    // Run only while the hero is on screen and the tab is showing.
    const sync = () => {
      const run = seen && !document.hidden;
      if (run && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
      if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
    };
    const io = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; sync(); });
    io.observe(root);
    document.addEventListener("visibilitychange", sync, on);
    const ro = new ResizeObserver(measure);
    ro.observe(root);

    return () => {
      ac.abort(); io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf);
      for (const b of bodies) { b.el.style.transform = ""; b.el.classList.remove("is-held"); }
    };
  }, []);

  const pick = (p: Piece, tile: HTMLElement) => {
    if (p.door) setFinish(p);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) tile.animate([{ scale: 1 }, { scale: 1.12 }, { scale: 1 }], { duration: 420, easing: "ease-out" });
  };
  const ask = `/contact/?message=${encodeURIComponent(`I would like to ask about an interior door in ${finish.label}.`)}`;

  const piece = (p: Piece) => {
    const Tag = p.kind === "word" ? "span" : "div";
    return (
        <Tag key={p.id} data-id={p.id} className={`zg-piece zg-${p.kind}${p.m ? "" : " zg-desk"}`}
          style={{ ["--x" as string]: `${p.x}%`, ["--y" as string]: `${p.y}%`, ["--mx" as string]: `${(p.m ?? [p.x])[0]}%`, ["--my" as string]: `${(p.m ?? [0, p.y])[1]}%`, ["--depth" as string]: p.depth, ["--rot" as string]: `${p.rot}deg`, zIndex: Math.round(p.depth * 10) }}>
          {p.kind === "word" && p.label}
          {/* eslint-disable @next/next/no-img-element */}
          {p.kind === "door" && <img key={finish.door} src={asset(`/img/doors/interior-${finish.door}.webp`)} width={348} height={838} alt={`An interior door in ${finish.label}`} draggable={false} />}
          {p.kind === "detail" && <img src={asset(p.src!)} alt={p.label} loading="lazy" draggable={false} />}
          {p.kind === "swatch" && (
            <button type="button" aria-label={p.door ? `Show the door in ${p.label}` : p.label} aria-pressed={p.door ? p === finish : undefined} onClick={(e) => pick(p, e.currentTarget)}>
              <img src={asset(p.src!)} width={500} height={600} alt="" draggable={false} />
              <span>{p.label}</span>
            </button>
          )}
          {/* eslint-enable @next/next/no-img-element */}
          {p.kind === "card" && (
            <>
              <b aria-live="polite">{finish.label}</b>
              <a href={exploreHref} draggable={false}>{p.label}</a>
              <Link href={ask} draggable={false}>Ask about this door</Link>
            </>
          )}
        </Tag>
    );
  };

  return (
    <div className="zg" ref={stage}>
      <canvas className="zg-trail" ref={trail} aria-hidden="true" />
      {/* The page's one h1: its two words are floating pieces like the rest. */}
      <h1 className="zg-title">{piece(PIECES[0])} {piece(PIECES[1])}</h1>
      {PIECES.slice(2).map(piece)}
    </div>
  );
}
