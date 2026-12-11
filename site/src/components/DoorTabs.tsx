"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { PIN_MEDIA, onPinProgress } from "@/lib/pin";
import { asset } from "@/lib/asset";

const FAMILIES = [
  {
    key: "entrance", tab: "Entrance", img: "/img/home/sq-entrance.webp", w: 1200, h: 1200,
    alt: "Wesmarc entrance door in Stained Walnut with a glazed side panel",
    title: "The entrance door.",
    desc: "A 45 mm rebated leaf, five locking points and an EN 12209 mortise lock, behind a veneer you choose from sixteen.",
    link: "See the entrance door", href: "/doors/entrance/",
  },
  {
    key: "interior", tab: "Interior", img: "/img/home/sq-interior.webp", w: 1200, h: 1200,
    alt: "Interior door in Natural Oak beside a living green wall",
    title: "The interior door.",
    desc: "A quiet door for every room, sealed all round, with a 180° swing and concealed adjustable hinges.",
    link: "See the interior door", href: "/doors/#interior",
  },
  {
    key: "glass", tab: "Glass", img: "/img/home/sq-glass.webp", w: 1200, h: 1200,
    alt: "Dark Oak door with a clear glass vision panel",
    title: "The glass door.",
    desc: "10 mm glass in a slim engineered frame, hung on 2D adjustable hinges.",
    link: "See the glass door", href: "/doors/#glass",
  },
  {
    key: "frame", tab: "Frame", img: "/img/home/exploded.jpg", w: 1500, h: 760,
    alt: "Exploded view of the wall-wrap frame: jamb, head and architraves around the door leaf",
    title: "The wall-wrap frame.",
    desc: "One jamb and two 60 mm architraves, mitred at 45° and adjustable by 20 mm, wrapping the wall end to end.",
    link: "See the frame", href: "/frames/",
  },
] as const;

export default function DoorTabs() {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const f = FAMILIES[i];
  const pin = useRef<HTMLElement>(null);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (touched || !pin.current || !matchMedia(PIN_MEDIA).matches) return;
    return onPinProgress(pin.current, (p) => setI(Math.min(FAMILIES.length - 1, Math.floor(p * FAMILIES.length))));
  }, [touched]);

  const onKey = (e: KeyboardEvent, k: number) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    const n = (k + step + FAMILIES.length) % FAMILIES.length;
    setTouched(true);
    setI(n);
    tabs.current[n]?.focus();
  };

  return (
    // Wide screens: the section pins and scrolling steps through the four families (home.css), until a tab is clicked.
    <section className="show-pin" id="doors" aria-labelledby="show-h" ref={pin}>
    <div className="show">
      <div className="plate">
        <Image src={asset(f.img)} width={f.w} height={f.h} alt={f.alt} sizes="(max-width: 760px) 100vw, 50vw" />
      </div>
      <div className="col">
        <ul className="tabs" role="tablist" aria-label="Door families">
          {FAMILIES.map((x, k) => (
            <li key={x.key}>
              <button
                ref={(el) => { tabs.current[k] = el; }}
                role="tab"
                id={`tab-${x.key}`}
                aria-selected={k === i}
                aria-controls="door-panel"
                tabIndex={k === i ? 0 : -1}
                onClick={() => { setTouched(true); setI(k); }}
                onKeyDown={(e) => onKey(e, k)}
              >
                {x.tab}
              </button>
            </li>
          ))}
        </ul>
        <div role="tabpanel" id="door-panel" aria-labelledby={`tab-${f.key}`} aria-live="polite">
          <h2 id="show-h">{f.title}</h2>
          <p className="desc">{f.desc}</p>
        </div>
        <div className="cells">
          <Link href={f.href}>{f.link}</Link>
          <a href="#studio">Book a studio visit</a>
        </div>
      </div>
    </div>
    </section>
  );
}
