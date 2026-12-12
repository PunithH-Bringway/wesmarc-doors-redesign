"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
import { asset } from "@/lib/asset";
import { PIN_MEDIA, onPinProgress } from "@/lib/pin";
import "./door-tunnel.css";

export type TunnelPic = { src: string; w: number; h: number; alt: string; cap: string };
export type TunnelChapter = { id: string; h: string; pics: TunnelPic[] };
type Card = TunnelPic & { chapter: string; fx: number; fy: number; fs: number };

// Depths are px into the corridor. PERSPECTIVE, START and the fog numbers are repeated in door-tunnel.css
// (the look before the script runs); the pin's scroll length is set there too.
const PERSPECTIVE = 800;
const START = 350;                                  // where the camera stands when the section pins
const FAR = 3400;                                   // fog: nothing is drawn further ahead than this
const TITLE_GAP = 450, FIRST_GAP = 150, GAP = 280;  // before a chapter name, after it, between photos
const RIB_GAP = 800;                                // the thin frames that mark the corridor
const SIDES = ["left", "floor", "right", "ceil"] as const;

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const css = (vars: Record<string, string | number>) => vars as CSSProperties;

/** Lays the chapters along the corridor: a depth for each name and photo, and how far the walk goes. */
export function plan(chapters: TunnelChapter[]) {
  let z = 0, n = 0;
  const rows = chapters.map((c) => {
    z += TITLE_GAP;
    const titleZ = z;
    const pics = c.pics.map((x, i) => {
      z += i ? GAP : FIRST_GAP;
      n += 1;
      return { ...x, z, n, side: SIDES[(n - 1) % SIDES.length] };
    });
    return { id: c.id, h: c.h, titleZ, pics };
  });
  return { rows, count: n, total: z + 50 };  // stop with the last photo beside you and the last name behind
}

/**
 * The rooms as a corridor: photos on the floor, ceiling and both walls, each chapter's name hung across it.
 * Wide screens with motion allowed only (door-tunnel.css hides it elsewhere; the sections below show every photo).
 * The section pins and page scroll walks it, plus mouse drag.
 */
export default function DoorTunnel({ chapters }: { chapters: TunnelChapter[] }) {
  const { rows, count, total } = useMemo(() => plan(chapters), [chapters]);
  const [look, setLook] = useState(1);
  const [chapter, setChapter] = useState(0);
  const [hot, setHot] = useState<string | null>(null);
  const [card, setCard] = useState<Card | null>(null);
  const sec = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const bend = useRef({ x: 0, y: 0 });          // where the pointer is over the corridor, -0.5..0.5
  const drag = useRef<{ y: number } | null>(null);
  const dragged = useRef(false);                // a drag must not also open the photo under it
  const kick = useRef(() => {});

  useEffect(() => {
    const s = sec.current, p = pin.current, v = view.current, w = world.current;
    if (!s || !p || !v || !w) return;

    // Scroll progress is the camera's depth. Runs only on screen, in a visible tab, and until settled.
    const walk = () => {
      const items = [...v.querySelectorAll<HTMLElement>("[data-z]")].map((el) => ({ el, z: +el.dataset.z!, kind: el.dataset.k, o: -1 }));
      const picZ = items.filter((i) => i.kind === "pic").map((i) => i.z);
      let raf = 0, seen = false, live = false, cam = START, to = START, bx = 0, by = 0;
      const draw = () => {
        w.style.transform = `translateZ(${cam.toFixed(1)}px)`;
        s.style.setProperty("--vx", `${(50 + bx * 16).toFixed(2)}%`);
        s.style.setProperty("--vy", `${(50 + by * 12).toFixed(2)}%`);
        for (const it of items) {
          const vz = cam - it.z;                                  // > 0 once the picture plane has passed it
          let o: number;
          if (it.kind === "title") {
            // Names are drawn flat, above the corridor, at the size they would have in it: a photo can never cover one.
            // One name at a time; it swells and thins as you pass through.
            o = clamp((vz + 520) / 140) * clamp((150 - vz) / 200);
            if (o) it.el.style.transform = `scale(${(PERSPECTIVE / (PERSPECTIVE - vz)).toFixed(4)})`;
          } else {
            o = vz > (it.kind === "rib" ? 0 : PERSPECTIVE - 80) ? 0 : clamp((vz + FAR) / 900);  // off screen by then; never draw behind the eye
          }
          const r = Math.round(o * 50) / 50;
          if (r === it.o) continue;
          it.o = r;
          it.el.style.opacity = String(r);
          it.el.style.pointerEvents = r ? "" : "none";
        }
        setLook(Math.max(1, picZ.filter((z) => z <= cam + 400).length));
        setChapter(Math.max(0, rows.filter((r) => r.titleZ <= cam + 400).length - 1));
      };
      const tick = () => {
        raf = 0;
        const b = bend.current;
        cam += (to - cam) * 0.2; bx += (b.x - bx) * 0.08; by += (b.y - by) * 0.08;
        const settled = Math.abs(to - cam) < 0.5 && Math.abs(b.x - bx) < 0.002 && Math.abs(b.y - by) < 0.002;
        if (settled) cam = to;
        draw();
        if (!settled) go();
      };
      const go = () => { if (live && !raf) raf = requestAnimationFrame(tick); };
      const wake = () => {
        live = seen && !document.hidden;
        if (live) go(); else { cancelAnimationFrame(raf); raf = 0; }
      };
      const offPin = onPinProgress(p, (t) => { to = START + t * (total - START); go(); });
      cam = to;
      draw();
      const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); });
      io.observe(p);
      document.addEventListener("visibilitychange", wake);
      kick.current = go;
      return () => {
        offPin(); io.disconnect(); document.removeEventListener("visibilitychange", wake);
        cancelAnimationFrame(raf);
        kick.current = () => {};
        w.style.transform = "";
        s.style.removeProperty("--vx"); s.style.removeProperty("--vy");
        items.forEach((i) => { i.el.style.opacity = ""; i.el.style.pointerEvents = ""; i.el.style.transform = ""; });
        dialog.current?.close();
      };
    };

    const mq = matchMedia(PIN_MEDIA);
    let off = mq.matches ? walk() : () => {};
    const swap = () => { off(); off = mq.matches ? walk() : () => {}; };
    mq.addEventListener("change", swap);
    return () => { mq.removeEventListener("change", swap); off(); };
  }, [rows, total]);

  useEffect(() => {
    const d = dialog.current;
    if (card && d && !d.open) d.showModal();
  }, [card]);

  /** Scrolls the page so the camera stands at depth z. */
  const walkTo = (z: number) => {
    const p = pin.current;
    if (!p) return;
    const top = p.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + clamp((z - START) / (total - START)) * (p.offsetHeight - innerHeight), behavior: "smooth" });
  };

  const show = (x: TunnelPic, chapterName: string, el: HTMLElement) => {
    if (dragged.current) return;
    const r = el.getBoundingClientRect();
    opener.current = el;
    setCard({
      ...x, chapter: chapterName,
      fx: r.left + r.width / 2 - innerWidth / 2, fy: r.top + r.height / 2 - innerHeight / 2,
      fs: clamp(r.width / Math.min(innerWidth * 0.92, 880), 0.15, 1),
    });
  };

  // Mouse only: touch already scrolls the page, which is the walk. Nothing here blocks the wheel or a touch.
  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    dragged.current = false;
    if (e.pointerType === "mouse" && e.button === 0) drag.current = { y: e.clientY };
  };
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    bend.current = { x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 };
    const d = drag.current;
    if (d) {
      const dy = e.clientY - d.y;
      if (!dragged.current && Math.abs(dy) > 6) {
        dragged.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
      }
      if (dragged.current) { scrollBy(0, -dy * 1.6); d.y = e.clientY; }
    }
    kick.current();
  };
  const onUp = () => { drag.current = null; setTimeout(() => { dragged.current = false; }); };  // after the click this release may fire

  return (
    <section className="dt" id="walk" aria-labelledby="walk-h" ref={sec}>
      <div className="dt-head">
        <h2 id="walk-h">Walk through the rooms.</h2>
        <p>Scroll or drag to walk. Select a room to see it closer.</p>
      </div>

      <div className="dt-pin" ref={pin}>
        <div className="dt-stage">
          <div className="dt-view" ref={view} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
            <div className="dt-world" ref={world}>
              {rows.map((r) => (
                <div className="dt-ch" key={r.id} role="group" aria-label={r.h}>
                  {r.pics.map((x) => (
                    <button key={x.src} type="button" className="dt-pic" data-side={x.side} data-z={x.z} data-k="pic"
                      style={css({ "--z": x.z, "--ar": clamp(x.w / x.h, 0.8, 1.5).toFixed(3) })}
                      onClick={(e) => show(x, r.h, e.currentTarget)}
                      onPointerEnter={() => setHot(x.cap)} onPointerLeave={() => setHot(null)} onBlur={() => setHot(null)}
                      onFocus={(e) => {
                        setHot(x.cap);
                        // Tabbing to a photo further along walks to it.
                        if (e.currentTarget.matches(":focus-visible")) walkTo(x.z - 300);
                      }}>
                      <img src={asset(`/img/projects/${x.src}.webp`)} width={x.w} height={x.h} alt={x.alt} loading="lazy" decoding="async" draggable={false} />
                    </button>
                  ))}
                </div>
              ))}
              {Array.from({ length: Math.ceil(total / RIB_GAP) + 4 }, (_, i) => (
                <i key={i} className="dt-rib" aria-hidden="true" data-z={(i + 1) * RIB_GAP} data-k="rib" style={css({ "--z": (i + 1) * RIB_GAP })} />
              ))}
            </div>
            <div className="dt-names">
              {rows.map((r) => (
                <h3 key={r.id} data-z={r.titleZ} data-k="title" style={css({ "--z": r.titleZ })}>{r.h}</h3>
              ))}
            </div>
          </div>

          <div className="dt-bar">
            <nav aria-label="Jump to a chapter">
              {rows.map((r, i) => (
                <button key={r.id} type="button" aria-current={i === chapter ? "true" : undefined} onClick={() => walkTo(r.titleZ - 250)}>{r.h}</button>
              ))}
            </nav>
            <p className="dt-label" aria-hidden="true">{hot}</p>
            <p className="dt-count"><span className="sr">Room </span><span><b key={look}>{String(look).padStart(2, "0")}</b></span> / {String(count).padStart(2, "0")}</p>
          </div>
        </div>
      </div>

      {/* data-lenis-prevent: the page behind does not smooth-scroll while the card is open. */}
      <dialog className="dt-card" ref={dialog} aria-modal="true" aria-labelledby="walk-card-h" data-lenis-prevent
        style={card ? css({ "--fx": `${card.fx.toFixed(0)}px`, "--fy": `${card.fy.toFixed(0)}px`, "--fs": card.fs.toFixed(3) }) : undefined}
        onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        onClose={() => { setCard(null); opener.current?.focus({ preventScroll: true }); }}>
        {card && (
          <div className="dt-card-in">
            <button type="button" className="dt-card-x link" onClick={() => dialog.current?.close()}>Close</button>
            <img src={asset(`/img/projects/${card.src}.webp`)} width={card.w} height={card.h} alt="" decoding="async" />
            <div>
              <p className="dt-card-ch">{card.chapter}</p>
              <h3 id="walk-card-h">{card.cap}</h3>
              <p>{card.alt}.</p>
              <Link className="btn" href={`/contact/?message=${encodeURIComponent(card.cap)}`}>Ask about this door</Link>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
