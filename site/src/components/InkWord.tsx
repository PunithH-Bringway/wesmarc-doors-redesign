"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import "./ink-word.css";

// Wesmarc's own factory photos, seen only through the ink.
const PHOTOS = ["f-hall", "f-wrap", "megafactory-wide", "f-edge", "f-cnc", "f-saw", "f-line"];
const INK = 1600; // ms a blob stays ink
const STAIN = 5200; // ms its pale stain lasts
const HOLD = 0.4; // share of INK at full strength before it dissolves
const SHOT = 5200; // ms per photo, cross-fade included
const AUTO = 2600; // ms of the one demo stroke on load

type Blob = { x: number; y: number; r: number; t: number };

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** India time, whatever the visitor's zone. Empty until mounted, so server and browser agree. */
function IndiaClock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: reduced() ? undefined : "2-digit", hourCycle: "h23" });
    const tick = () => setT(f.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="ink-clock">{t ? `${t} IST` : " "}</span>;
}

/** WESMARC in ink on paper. The pointer spills ink; inside it the factory drifts past and the letters lift off white. Decoration only. */
export default function InkWord() {
  const stageRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  const baseRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const stage = stageRef.current!, word = wordRef.current!, base = baseRef.current!, canvas = canvasRef.current!;
    const mask = document.createElement("canvas"), layer = document.createElement("canvas");
    const ctx = canvas.getContext("2d"), mctx = mask.getContext("2d"), lctx = layer.getContext("2d");
    if (!ctx || !mctx || !lctx) return;
    const still = reduced();
    const ink = getComputedStyle(stage).color;

    // One soft-edged ink drop, stamped for every blob.
    const drop = document.createElement("canvas");
    drop.width = drop.height = 128;
    const dctx = drop.getContext("2d")!;
    const g = dctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0.8, "rgba(0,0,0,1)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    dctx.fillStyle = g;
    dctx.fillRect(0, 0, 128, 128);
    dctx.globalCompositeOperation = "source-in";
    dctx.fillStyle = ink;
    dctx.fillRect(0, 0, 128, 128);

    const imgs = (still ? PHOTOS.slice(0, 1) : PHOTOS).map((n) => {
      const i = new Image();
      i.decoding = "async";
      i.onload = () => { if (still) paint(0); };
      i.src = asset(`/img/about/${n}.webp`);
      return i;
    });

    let w = 0, h = 0, dpr = 1, tx = 0, ty = 0, cy = 0, font = "";
    let blobs: Blob[] = [];
    let raf = 0, visible = false, alive = true;
    let px: number | null = null, py = 0, pt = 0;
    let autoT0 = 0, autoDone = false;

    const stamp = (b: Blob, a: number, s: number) => {
      const r = b.r * s;
      mctx.globalAlpha = a;
      mctx.drawImage(drop, b.x - r, b.y - r, r * 2, r * 2);
    };

    const shot = (img: HTMLImageElement, a: number, ph: number, now: number) => {
      if (a <= 0 || !img.complete || !img.naturalWidth) return;
      const s = Math.max(w / img.naturalWidth, h / img.naturalHeight) * 1.16; // overscan leaves room to drift
      const iw = img.naturalWidth * s, ih = img.naturalHeight * s;
      lctx.globalAlpha = a;
      lctx.drawImage(img, (w - iw) / 2 + Math.sin(now / 3700 + ph) * w * 0.035, (h - ih) / 2 + Math.cos(now / 4300 + ph) * h * 0.035, iw, ih);
    };

    const paint = (now: number) => {
      while (blobs.length && now - blobs[0].t > STAIN) blobs.shift();
      ctx.clearRect(0, 0, w, h);
      if (!blobs.length) return;

      // The pale stain every blob leaves behind.
      mctx.clearRect(0, 0, w, h);
      for (const b of blobs) stamp(b, (1 - (now - b.t) / STAIN) ** 2, 1);
      ctx.globalAlpha = 0.08;
      ctx.drawImage(mask, 0, 0, w, h);
      ctx.globalAlpha = 1;

      // The live ink, used as a mask.
      mctx.clearRect(0, 0, w, h);
      let live = false;
      for (const b of blobs) {
        const k = (now - b.t) / INK;
        if (k >= 1) continue;
        live = true;
        const a = k < HOLD ? 1 : 1 - ((k - HOLD) / (1 - HOLD)) ** 2;
        stamp(b, a, 0.7 + 0.3 * a);
      }
      if (!live) return;

      // Photos drifting and cross-fading, darkened a little so the white letters read.
      lctx.globalCompositeOperation = "source-over";
      lctx.globalAlpha = 1;
      lctx.fillStyle = ink;
      lctx.fillRect(0, 0, w, h);
      const c = now / SHOT, i = Math.floor(c) % imgs.length, f = Math.max(0, ((c % 1) - 0.6) / 0.4);
      shot(imgs[i], 1, i, now);
      shot(imgs[(i + 1) % imgs.length], f * f * (3 - 2 * f), i + 1, now);
      lctx.globalAlpha = 0.34;
      lctx.fillRect(0, 0, w, h);
      // The word again, white, lifted off the page.
      lctx.globalAlpha = 1;
      lctx.font = font;
      lctx.fillStyle = "#fff";
      lctx.shadowColor = "rgba(0,0,0,0.5)";
      lctx.shadowBlur = 20 * dpr;
      lctx.shadowOffsetY = 9 * dpr;
      lctx.fillText("WESMARC", tx, ty);
      lctx.shadowColor = "transparent";
      lctx.globalCompositeOperation = "destination-in";
      lctx.drawImage(mask, 0, 0, w, h);
      ctx.drawImage(layer, 0, 0, w, h);
    };

    const add = (x: number, y: number, now: number) => {
      const r0 = Math.min(120, Math.max(44, h * 0.17));
      if (px === null || now - pt > 140) { px = x; py = y; blobs.push({ x, y, r: r0, t: now }); }
      const d = Math.hypot(x - px, y - py);
      if (d >= 4) {
        const n = Math.min(24, Math.ceil(d / (r0 * 0.4)));
        for (let i = 1; i <= n; i++) blobs.push({ x: px + ((x - px) * i) / n, y: py + ((y - py) * i) / n, r: r0 * (0.7 + Math.random() * 0.55), t: now });
        px = x; py = y;
      }
      pt = now;
      if (blobs.length > 600) blobs.splice(0, blobs.length - 600);
    };

    const frame = (now: number) => {
      raf = 0;
      if (autoT0) {
        const k = (now - autoT0) / AUTO;
        if (k >= 1) { autoT0 = 0; px = null; }
        else if (k > 0) { const e = k * k * (3 - 2 * k); add(w * (0.08 + 0.84 * e), cy + h * 0.14 * Math.sin(e * Math.PI * 2), now); }
      }
      paint(now);
      wake();
    };
    // Runs only while there is ink on the page, the hero is on screen and the tab is visible.
    const wake = () => { if (!raf && !still && visible && !document.hidden && (blobs.length || autoT0)) raf = requestAnimationFrame(frame); };
    const sleep = () => { cancelAnimationFrame(raf); raf = 0; };

    const resize = () => {
      if (!alive) return;
      // Fit the word to the width (and keep it under half the screen height).
      const pad = parseFloat(getComputedStyle(stage).paddingLeft) * 2;
      const fs = parseFloat(getComputedStyle(word).fontSize), ww = word.getBoundingClientRect().width;
      if (ww > 0) stage.style.setProperty("--ink-fs", `${Math.min((fs * (stage.clientWidth - pad)) / ww, innerHeight * 0.5).toFixed(2)}px`);

      const sr = stage.getBoundingClientRect(), wr = word.getBoundingClientRect(), cs = getComputedStyle(word);
      w = stage.clientWidth; h = stage.clientHeight;
      tx = wr.left - sr.left; ty = base.getBoundingClientRect().bottom - sr.top; cy = (wr.top + wr.bottom) / 2 - sr.top;
      font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      dpr = Math.min(devicePixelRatio || 1, 2);
      for (const c of [canvas, mask, layer]) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
      for (const c of [ctx, mctx, lctx]) c.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (still) {
        // A fixed spill across the right half: half the word in ink, half lifted.
        const r = h * 0.34;
        blobs = [[0.56, 0.16], [0.63, 0.5], [0.72, 0.84], [0.8, 0.38], [0.9, 0.62], [0.99, 0.3], [1, 0.9]].map(([x, y]) => ({ x: x * w, y: y * h, r, t: 0 }));
        paint(0);
      } else wake();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(stage);
    document.fonts?.ready.then(resize);

    if (still) return () => { alive = false; ro.disconnect(); imgs.forEach((i) => { i.onload = null; }); };

    const at = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      if (autoT0) { autoT0 = 0; px = null; }
      autoDone = true;
      add(e.clientX - r.left, e.clientY - r.top, performance.now());
      wake();
    };
    const lift = () => { px = null; };
    const vis = () => { if (document.hidden) sleep(); else wake(); };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (!visible) return sleep();
      if (!autoDone) { autoDone = true; autoT0 = performance.now() + 600; } // one demo stroke, so the effect is found without a pointer
      wake();
    });
    io.observe(stage);
    // Passive tracking only: touch-action (CSS) keeps vertical scroll with the browser.
    stage.addEventListener("pointermove", at);
    stage.addEventListener("pointerdown", at);
    stage.addEventListener("pointerleave", lift);
    stage.addEventListener("pointercancel", lift);
    document.addEventListener("visibilitychange", vis);

    return () => {
      alive = false;
      sleep();
      ro.disconnect();
      io.disconnect();
      stage.removeEventListener("pointermove", at);
      stage.removeEventListener("pointerdown", at);
      stage.removeEventListener("pointerleave", lift);
      stage.removeEventListener("pointercancel", lift);
      document.removeEventListener("visibilitychange", vis);
      imgs.forEach((i) => { i.onload = null; });
    };
  }, []);

  return (
    <div className="ink" ref={stageRef} aria-hidden="true">
      {/* The empty <i> marks the text baseline, so the canvas can draw the white copy exactly on top. */}
      <span className="ink-word" ref={wordRef}>WESMARC<i ref={baseRef} /></span>
      <div className="ink-row"><span>Bommasandra, Bengaluru</span><IndiaClock /></div>
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
