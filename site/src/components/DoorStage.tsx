"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { PIN_MEDIA, onPinProgress } from "@/lib/pin";

export type Stage = { id: string; name: string; w: number; h: number; finishes: string[] };

const slug = (s: string) => s.toLowerCase().replace(/ /g, "-");
const STEP_MS = 3600;

/**
 * The door cycles through its finishes on its own, like the selector on Wesmarc's current Products page,
 * but only while it is on screen and nobody is touching it. Any click hands control to the visitor for good.
 */
export default function DoorStage({ stage }: { stage: Stage }) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [running, setRunning] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const hover = useRef(false);

  // Wide screens: the row pins and scrolling walks through the finishes (doors.css), until the visitor picks one.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const row = root.current?.closest<HTMLElement>(".d-row");
    if (!row || !auto || !matchMedia(PIN_MEDIA).matches) return;
    setScrolled(true);
    const n = stage.finishes.length;
    return onPinProgress(row, (p) => setI(Math.min(n - 1, Math.floor(p * n))));
  }, [auto, stage.finishes.length]);

  // Otherwise run on a timer, only while visible, not hovered, and when the visitor has not asked for reduced motion.
  useEffect(() => {
    const el = root.current;
    if (!el || !auto || scrolled || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setRunning(e.isIntersecting && !hover.current), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [auto, scrolled]);

  useEffect(() => {
    if (!auto || !running) return;
    const t = setTimeout(() => setI((n) => (n + 1) % stage.finishes.length), STEP_MS);
    return () => clearTimeout(t);
  }, [auto, running, i, stage.finishes.length]);

  const pause = (on: boolean) => { hover.current = on; if (auto) setRunning(!on); };

  return (
    <div className="d-stage" ref={root} onMouseEnter={() => pause(true)} onMouseLeave={() => pause(false)}>
      <div className="d-door" style={{ aspectRatio: `${stage.w} / ${stage.h}` }} role="img" aria-label={`${stage.name} in ${stage.finishes[i]}`}>
        {stage.finishes.map((f, n) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={f} src={asset(`/img/doors/${stage.id}-${slug(f)}.webp`)} width={stage.w} height={stage.h} alt=""
            loading={n === 0 ? "eager" : "lazy"} className={n === i ? "on" : undefined} />
        ))}
      </div>
      <div className="d-pick">
        <p className="d-now" aria-live="polite">{stage.finishes[i]}</p>
        <ul aria-label={`Finishes for the ${stage.name}`}>
          {stage.finishes.map((f, n) => (
            <li key={f}>
              <button aria-pressed={n === i} aria-label={f} onClick={() => { setAuto(false); setScrolled(false); setRunning(false); setI(n); }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(`/img/finishes/cpl-${slug(f)}.webp`)} width={500} height={600} alt="" loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
        {/* Restarts per finish (key), so the line fills once per step. */}
        <span className={`d-prog${auto && running ? " run" : ""}`} key={i} style={{ ["--t" as string]: `${STEP_MS}ms` }} aria-hidden="true" />
      </div>
    </div>
  );
}
