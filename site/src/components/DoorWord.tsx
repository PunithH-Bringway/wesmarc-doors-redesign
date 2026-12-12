"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { asset } from "@/lib/asset";
import { PIN_MEDIA, onPinProgress } from "@/lib/pin";
import "./door-word.css";

// Only the three dark veneers: the pale ones (oak, ash, eucalyptus) do not read as letters against --bg.
const FINISHES = ["Stained Walnut", "Dark Oak", "Natural Walnut"];
// Only the two solid leaves: the glass door and the frame are white in the middle and would hollow the letters out.
// Per letter: glyph, door, image width, x, y (which part of the door shows), drift in px.
const LETTERS: [string, "entrance" | "interior", string, string, string, number][] = [
  ["D", "entrance", "140%", "50%", "30%", 16],
  ["O", "interior", "190%", "88%", "62%", -10], // shifted right, past the interior door's glass strip
  ["O", "entrance", "140%", "50%", "47%", 20],
  ["R", "interior", "190%", "88%", "22%", -12],
  ["S", "entrance", "140%", "50%", "68%", 14],
];
const EYE = 2; // the middle O: the camera flies through its counter
const WAVE_MS = 4200;
const ZOOM = 22; // scale at the end of the pin; the O's counter covers the window well before that

const src = (door: string, step: number) =>
  asset(`/img/doors/${door}-${FINISHES[step % FINISHES.length].toLowerCase().replace(/ /g, "-")}.webp`);

/**
 * DOORS, window-high, each letter a window onto a door. Every few seconds the next veneer wipes through the letters
 * left to right. On wide screens the hero pins and scrolling flies through the middle O, inside the word's own window.
 * The page's h1 (children) sits under that window in normal flow, so nothing ever covers it.
 */
export default function DoorWord({ children }: { children: ReactNode }) {
  const [step, setStep] = useState(0);
  const [live, setLive] = useState(false); // on screen, tab visible, motion allowed
  const root = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const zoomed = useRef(false);

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seen = false;
    const sync = () => setLive(seen && !document.hidden);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", sync); };
  }, []);

  // The wave. It waits while the camera is inside the word.
  useEffect(() => {
    if (!live) return;
    const t = setInterval(() => { if (!zoomed.current) setStep((s) => s + 1); }, WAVE_MS);
    return () => clearInterval(t);
  }, [live]);
  // Fetch the next veneer ahead of its wipe.
  useEffect(() => {
    if (live) for (const door of ["entrance", "interior"]) new Image().src = src(door, step + 1);
  }, [live, step]);

  // Photos drift against the mouse. Touch and pen are ignored: the wave is their motion.
  useEffect(() => {
    const el = root.current;
    if (!el || !live) return;
    let raf = 0, x = 0, y = 0, tx = 0, ty = 0;
    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.setProperty("--dw-mx", x.toFixed(3));
      el.style.setProperty("--dw-my", y.toFixed(3));
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = 1 - (2 * e.clientX) / innerWidth;
      ty = 1 - (2 * e.clientY) / innerHeight;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    el.addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(raf); el.removeEventListener("pointermove", move); };
  }, [live]);

  // Wide screens: scroll scales the word about the centre of the middle O's counter (door-word.css does the rest).
  useEffect(() => {
    const el = root.current, w = word.current;
    if (!el || !w) return;
    const aim = () => {
      const o = w.querySelector<HTMLElement>("[data-eye]"), cap = w.querySelector<HTMLElement>(".dw-capline");
      if (o && cap) w.style.transformOrigin = `${o.offsetLeft + o.offsetWidth / 2}px ${cap.offsetTop + cap.offsetHeight / 2}px`;
    };
    const ro = new ResizeObserver(aim); // also fires when the display font lands
    ro.observe(w);
    const mq = matchMedia(PIN_MEDIA);
    let off: (() => void) | undefined;
    const sync = () => {
      off?.();
      off = mq.matches
        ? onPinProgress(el, (p) => {
            zoomed.current = p > 0.02;
            el.style.setProperty("--dw-p", p.toFixed(4));
            el.style.setProperty("--dw-s", Math.pow(ZOOM, p).toFixed(4));
          })
        : undefined;
    };
    sync();
    mq.addEventListener("change", sync);
    return () => { ro.disconnect(); off?.(); mq.removeEventListener("change", sync); };
  }, []);

  return (
    <div className="dw" ref={root}>
      <div className="dw-stage">
        <div className="dw-window" aria-hidden="true">
          <span className="dw-word" ref={word}>
            <i className="dw-capline" />
            {LETTERS.map(([ch, door, w, x, y, k], i) => {
              const vars = { "--i": i, "--w": w, "--x": x, "--y": y, "--k": k } as CSSProperties;
              return (
                <span key={i} className="dw-l" data-eye={i === EYE ? "" : undefined} style={vars}>
                  {/* The veneer that is leaving stays underneath while the new one wipes over it. */}
                  {step > 0 && <span className="dw-f" style={{ backgroundImage: `url("${src(door, step - 1)}")` }}>{ch}</span>}
                  <span key={step} className={step > 0 ? "dw-f dw-in" : "dw-f"} style={{ backgroundImage: `url("${src(door, step)}")` }}>{ch}</span>
                </span>
              );
            })}
          </span>
        </div>
        <div className="dw-foot">
          <p className="dw-cap" aria-hidden="true"><b key={step}>{FINISHES[step % FINISHES.length]}</b><span>CPL veneer</span></p>
          {children}
        </div>
      </div>
    </div>
  );
}
