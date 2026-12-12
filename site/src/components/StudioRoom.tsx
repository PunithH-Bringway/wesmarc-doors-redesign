"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { asset } from "@/lib/asset";
import "./studio-room.css";

const FINISHES = ["White Ash", "Natural Oak", "Dark Oak", "Natural Walnut", "Stained Walnut", "Natural Eucalyptus"];
const slug = (f: string) => f.toLowerCase().replace(/ /g, "-");

// Names, series, leads, render sizes and first finishes are the ones on /doors/ (src/app/doors/page.tsx). Keep the two in step.
const WALLS = [
  { id: "interior", name: "Interior door", series: "Universal+ · engineered wood", w: 348, h: 838, first: "Dark Oak",
    lead: "The same 45 mm rebated build, inside the house. Quiet, square and still true years later." },
  { id: "glass", name: "Full glass door", series: "Interior · 10 mm glass", w: 408, h: 1000, first: "White Ash",
    lead: "One sheet of 10 mm glass in a wall-wrap frame. Light goes through; the frame takes the finish." },
  { id: "entrance", name: "Entrance door", series: "Optimum · engineered wood", w: 380, h: 810, first: "Natural Oak",
    lead: "A 45 mm rebated leaf with a solid core and two aluminium sheets inside it. Built to be the last front door the house needs." },
  { id: "frame", name: "Wall-wrap frame", series: "Engineered laminated wood", w: 408, h: 1000, first: "Stained Walnut",
    lead: "The frame that every Wesmarc door hangs in. It wraps the wall on both sides and adjusts to fit it." },
];

/** A CSS 3D room with one door family on each wall. On a phone the walls are flat cards, one at a time; a swipe turns to the next. */
export default function StudioRoom() {
  // Quarter turns of the camera. It may pass 3 or go below 0 so the room always turns the short way.
  const [turn, setTurn] = useState(0);
  const [finish, setFinish] = useState<Record<string, string>>(() => Object.fromEntries(WALLS.map((w) => [w.id, w.first])));
  const [open, setOpen] = useState(false);
  // Doors whose panel has been opened load all six renders, stacked, so a swatch can crossfade.
  const [seen, setSeen] = useState<string[]>([]);
  const view = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const doors = useRef<(HTMLButtonElement | null)[]>([]);
  const refocus = useRef(false);
  // Touch swipe: where the finger went down, and whether the lift that follows was a swipe (so the door under it does not also open).
  const downX = useRef<number | null>(null);
  const swiped = useRef(false);

  const active = ((turn % 4) + 4) % 4;
  const cur = WALLS[active];

  const turnBy = (d: number) => {
    if (!d) return;
    setOpen(false);
    // The wall that held focus goes inert, so carry focus to the door that arrives.
    refocus.current = !!view.current?.contains(document.activeElement);
    setTurn((t) => t + d);
  };
  const goTo = (j: number) => turnBy(((j - active + 6) % 4) - 2);

  const close = () => {
    setOpen(false);
    doors.current[active]?.focus({ preventScroll: true });
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape" && open) close();
    else if ((e.key === "ArrowRight" || e.key === "ArrowLeft") && !panel.current?.contains(e.target as Node)) {
      e.preventDefault();
      turnBy(e.key === "ArrowRight" ? 1 : -1);
    }
  };

  const onUp = (x: number) => {
    const from = downX.current;
    downX.current = null;
    swiped.current = from !== null && Math.abs(x - from) > 48;
    if (swiped.current) turnBy(x < from! ? 1 : -1);
  };

  useEffect(() => {
    if (refocus.current) doors.current[active]?.focus({ preventScroll: true });
    refocus.current = false;
  }, [active]);

  useEffect(() => {
    if (open) panel.current?.focus({ preventScroll: true });
  }, [open]);

  return (
    <div className="sroom" data-open={open || undefined} onKeyDown={onKey}>
      <div className="sroom-bar">
        <div className="sroom-menu" role="group" aria-label="Walls of the studio">
          {WALLS.map((w, i) => (
            <button key={w.id} type="button" aria-pressed={i === active} onClick={() => goTo(i)}>{w.name}</button>
          ))}
        </div>
        <p className="sroom-hint">
          <span className="sroom-wide">Arrow keys turn the room. Choose a door to see its finishes.</span>
          <span className="sroom-narrow">Swipe along the walls. Tap a door to see its finishes.</span>
        </p>
      </div>

      <div className="sroom-stage">
        <div className="sroom-view" ref={view}
          onPointerDown={(e) => { downX.current = e.pointerType === "mouse" ? null : e.clientX; }}
          onPointerUp={(e) => onUp(e.clientX)} onPointerCancel={() => { downX.current = null; }}>
          <div className="sroom-room" style={{ transform: `translateZ(calc(var(--w) / 2 - var(--back))) rotateY(${turn * 90}deg)` }}>
            <div className="sroom-ceil" aria-hidden="true" />
            <div className="sroom-floor" aria-hidden="true" />
            {WALLS.map((w, i) => (
              <div key={w.id} className="sroom-wall" inert={i !== active} data-on={i === active || undefined}
                style={{ transform: `rotateY(${-i * 90}deg) translateZ(calc(var(--w) / -2))` }}>
                <p className="sroom-sign"><b>{w.name}</b><span>{w.series}</span></p>
                <button ref={(el) => { doors.current[i] = el; }} type="button" className="sroom-door" style={{ aspectRatio: `${w.w} / ${w.h}` }}
                  aria-haspopup="dialog" aria-expanded={open && i === active} aria-label={`${w.name} in ${finish[w.id]}. Show finishes`}
                  onClick={() => {
                    if (swiped.current) return void (swiped.current = false);
                    if (open) return close();
                    setSeen((s) => (s.includes(w.id) ? s : [...s, w.id]));
                    setOpen(true);
                  }}>
                  {(seen.includes(w.id) ? FINISHES : [finish[w.id]]).map((f) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={f} src={asset(`/img/doors/${w.id}-${slug(f)}.webp`)} width={w.w} height={w.h} alt="" data-on={f === finish[w.id] || undefined} />
                  ))}
                </button>
              </div>
            ))}
          </div>
        </div>

        {open && (
          <div className="sroom-panel" ref={panel} role="dialog" aria-labelledby="sroom-h" tabIndex={-1}>
            <button type="button" className="sroom-x" aria-label="Close" onClick={close}>×</button>
            <h3 id="sroom-h">{cur.name}</h3>
            <p className="sroom-series">{cur.series}</p>
            <p className="sroom-lead">{cur.lead}</p>
            <div className="sroom-sw" role="group" aria-label="Finish">
              {FINISHES.map((f) => (
                <button key={f} type="button" aria-pressed={f === finish[cur.id]} aria-label={f} title={f} onClick={() => setFinish((all) => ({ ...all, [cur.id]: f }))}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(`/img/finishes/cpl-${slug(f)}.webp`)} width={40} height={40} alt="" />
                </button>
              ))}
            </div>
            <p className="sroom-fin" aria-live="polite">{finish[cur.id]}</p>
            <div className="sroom-acts">
              <Link className="btn" href={`/contact/?message=${encodeURIComponent(`${cur.name} in ${finish[cur.id]}`)}`}>Ask about this door</Link>
              <Link className="link" href={`/doors/#${cur.id}`}>See the family</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
