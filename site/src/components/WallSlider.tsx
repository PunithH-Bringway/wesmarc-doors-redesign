"use client";

import { useEffect, useRef, useState } from "react";
import { PIN_MEDIA, onPinProgress } from "@/lib/pin";

const FINISHES = [
  { name: "Natural Oak", c: "#b48a5a" },
  { name: "Stained Walnut", c: "#5a3b28" },
  { name: "White Ash", c: "#e3dccf" },
  { name: "Bianco Puro", c: "#f4f2ee" },
  { name: "Nero Notte", c: "#1c1a19" },
];
// shortcut: 280 mm is the conservative figure until the client confirms 280 vs 405 (docs/spec-sheet.md).
const MIN = 80, MAX = 280;

export function verdict(t: number) {
  if (t > MAX) return `Above ${MAX} mm we make the frame to order. Talk to us.`;
  if (t < MIN) return `Below ${MIN} mm, ask us about a slim frame.`;
  return "Fits. One frame, wall to wall.";
}

/** "How thick is your wall?": a plan section of the wall-wrap frame redrawn for the chosen wall and finish. */
export default function WallSlider({ pinned = false }: { pinned?: boolean }) {
  const [t, setT] = useState(150);
  const [fin, setFin] = useState(FINISHES[0]);
  const [touched, setTouched] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  // pinned: on wide screens the section pins (frames.css) and scrolling sweeps the wall from 80 to 320 mm
  // through the finishes, until the visitor takes the slider or a swatch.
  useEffect(() => {
    const sec = root.current?.closest<HTMLElement>(".wall");
    if (!pinned || touched || !sec || !matchMedia(PIN_MEDIA).matches) return;
    return onPinProgress(sec, (p) => {
      setT(80 + Math.round((p * 240) / 5) * 5);
      setFin(FINISHES[Math.min(FINISHES.length - 1, Math.floor(p * FINISHES.length))]);
    });
  }, [pinned, touched]);
  const s = 0.9;                                   // px per mm
  const wallH = t * s, top = 210 - wallH / 2;
  const arch = 60 * s, archT = 14, jambW = 34, x = 210 - jambW;
  const fits = t >= MIN && t <= MAX;
  const leafH = Math.min(45 * s, wallH * 0.6);

  return (
    <>
      <div className="ctl" ref={root}>
        <label htmlFor="wt" className="sr">Wall thickness, in millimetres</label>
        <output htmlFor="wt">{t} mm</output>
        <p className="verdict">{verdict(t)}</p>
        <input id="wt" type="range" min={80} max={320} step={5} value={t} onChange={(e) => { setTouched(true); setT(+e.target.value); }} />
        <ul className="sw" aria-label="Frame finish">
          {FINISHES.map((f) => (
            <li key={f.name}>
              <button aria-pressed={f === fin} aria-label={f.name} style={{ background: f.c }} onClick={() => { setTouched(true); setFin(f); }} />
            </li>
          ))}
        </ul>
        <p className="swname">{fin.name}</p>
      </div>
      <figure>
        <svg viewBox="0 40 600 340" role="img" aria-label={`Plan section of the wall-wrap frame around a ${t} mm wall`}>
          <rect x="0" y={top} width="600" height={wallH} fill="#8e8277" />
          <rect x="210" y={top} width="180" height={wallH} fill="#2a1e16" />
          {fits ? (
            <g fill={fin.c}>
              <rect x={x} y={top} width={jambW} height={wallH} />
              <rect x={x - arch + jambW} y={top - archT} width={arch} height={archT} />
              <rect x={x - arch + jambW} y={top + wallH} width={arch} height={archT} />
              <rect x="210" y={top + wallH * 0.18} width="150" height={leafH} opacity=".85" />
              <rect x="203" y={top + wallH * 0.18} width="7" height={leafH} fill="#17130f" />
            </g>
          ) : (
            <rect x={x} y={top} width={jambW} height={wallH} fill="none" stroke={fin.c} strokeWidth={3} strokeDasharray="8 6" />
          )}
        </svg>
        <figcaption>Plan section through the jamb. The frame wraps walls from 80 to 280&nbsp;mm.</figcaption>
      </figure>
    </>
  );
}
