"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";

const N = 60; // frames rendered in Blender by motion/blender/door_system.py rebate_section()
const src = (k: number) => asset(`/img/entrance/rebate/${String(k).padStart(2, "0")}.webp`);
const STEPS = [
  { t: "The leaf seats into a step in the frame on three sides.", d: "A flat door meets its frame on one face. A rebated door overlaps it, so light, sound and draughts have no straight path through." },
  { t: "The seal closes the last gap.", d: "A co-extruded acoustic seal runs right around the rebate and compresses as the door shuts." },
  { t: "Five bolts throw into steel.", d: "A 21 mm double-throw deadbolt and four more locking points engage a rounded striker backed by 2 mm steel plate." },
];
// Beats in the render: the swing ends at f70, the seal squashes f64-74, the bolt throws f84-104 of 120.
export const stepAt = (p: number) => (p < 0.58 ? 0 : p < 0.7 ? 1 : 2);

/** "It closes into itself": a pinned section that scrubs the Blender frames with scroll. */
export default function RebateScene() {
  const ref = useRef<HTMLElement>(null);
  // Server, no-JS and reduced-motion renders stay on the closed, locked state; CSS then shows all three steps.
  const [p, setP] = useState(1);

  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("is-live");
    // Fetch the 1.1 MB of frames only when the scene is about a screen away.
    const pre = new IntersectionObserver((es, o) => {
      if (!es[0].isIntersecting) return;
      for (let k = 0; k < N; k++) new Image().src = src(k);
      o.disconnect();
    }, { rootMargin: "100% 0px" });
    pre.observe(el);
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      setP(Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))));
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { pre.disconnect(); removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); };
  }, []);

  const step = stepAt(p);
  return (
    <section className="scene" id="rebate" aria-labelledby="reb-h" ref={ref}>
      <div className="stage">
        <div>
          <h2 id="reb-h">It closes into itself.</h2>
          <ol aria-live="polite">
            {STEPS.map((s, k) => (
              <li key={k} className={k === step ? "on" : undefined}>
                {s.t}<span>{s.d}</span>
              </li>
            ))}
          </ol>
          <div className="bar" aria-hidden="true"><i style={{ width: `${p * 100}%` }} /></div>
        </div>
        {/* A plain <img>: frames swap on every scroll tick, so they bypass image optimisation. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          id="reb"
          src={src(Math.round(p * (N - 1)))}
          width={1200}
          height={900}
          alt="Plan section through the lock: the door leaf swings into the rebated wall-wrap frame, the seal compresses, and the deadbolt throws into the jamb"
        />
      </div>
    </section>
  );
}
