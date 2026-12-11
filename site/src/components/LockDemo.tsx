"use client";

import { useEffect, useRef, useState } from "react";
import "./quiet-door.css";

const BOLTS = [14, 30, 50, 70, 86]; // % down the door edge: the five locking points

/** "Turn the key": the five bolts of Impossible Theft Technology slide out one by one into the frame, with a click each. */
export default function LockDemo() {
  const [locked, setLocked] = useState(false);
  const ctx = useRef<AudioContext | null>(null);

  // A short metallic click per bolt, synthesised; only ever after a press.
  const clicks = () => {
    const a = (ctx.current ??= new AudioContext());
    BOLTS.forEach((_, n) => {
      const t = a.currentTime + 0.12 + n * 0.11, o = a.createOscillator(), g = a.createGain();
      o.type = "square";
      o.frequency.setValueAtTime(1900 - n * 120, t);
      o.frequency.exponentialRampToValueAtTime(240, t + 0.05);
      g.gain.setValueAtTime(0.12, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
      o.connect(g).connect(a.destination);
      o.start(t);
      o.stop(t + 0.08);
    });
  };

  useEffect(() => () => { ctx.current?.close(); }, []);

  const turn = () => {
    setLocked((l) => !l);
    clicks();
  };

  return (
    <div className={`qd lk${locked ? " on" : ""}`}>
      <div className="lk-in">
        <svg className="lk-edge" viewBox="0 0 120 400" aria-hidden="true">
          <rect x="0" y="0" width="56" height="400" fill="#5a3b28" />
          <rect x="70" y="0" width="50" height="400" fill="#3a2a1f" />
          {BOLTS.map((y, n) => (
            <g key={y}>
              <rect x="66" y={(y / 100) * 400 - 14} width="22" height="28" fill="none" stroke="#6b5a4c" />
              <rect className="lk-bolt" style={{ ["--n" as string]: n }} x="36" y={(y / 100) * 400 - 9} width="40" height="18" rx="2" fill="#c9c2b8" />
            </g>
          ))}
        </svg>
        <div className="lk-read">
          <output aria-live="polite"><b>{locked ? 5 : 0}</b> of 5</output>
          <p>{locked ? "Five bolts in the frame, top to bottom. Nothing to lever." : "Bolts drawn. Turn the key once."}</p>
          <button type="button" className="btn" aria-pressed={locked} onClick={turn}>{locked ? "Unlock" : "Turn the key"}</button>
        </div>
      </div>
    </div>
  );
}
