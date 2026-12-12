"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { asset } from "@/lib/asset";
import { PIN_MEDIA, onPinProgress } from "@/lib/pin";
import "./room-arc.css";

type Room = { src: string; w: number; h: number; alt: string; cap: string; pos?: string };

// Wesmarc's own renders. Alt text and captions are the ones on /projects/ (src/app/projects/page.tsx); keep them in step.
// pos: which part of the photo the 4:3 card keeps, where the centre would lose the door.
const ROOMS: Room[] = [
  { src: "hospital", w: 1600, h: 1070, alt: "Wesmarc doors along a bright hospital corridor", cap: "Offset double doors, hospital corridor" },
  { src: "nordic-birch", w: 1600, h: 900, alt: "A pale Nordic Birch door at the end of a living room", cap: "Nordic Birch" },
  { src: "hall", w: 1600, h: 1032, alt: "An open dark door in an entrance hall with a coat hook", cap: "Veneer on both faces" },
  { src: "living-grey", w: 1600, h: 1250, alt: "A dark door set in a grey feature wall with a contrast frame", cap: "Contrast frame" },
  { src: "white-panel", w: 1600, h: 1600, alt: "A white panelled door in a sunlit living room", cap: "Panel door, white" },
  { src: "office", w: 1600, h: 1120, alt: "A natural oak door between a black wall and a living green wall", cap: "Natural Oak, office lobby" },
  { src: "dark-oak-glass", w: 1600, h: 900, alt: "A dark oak door with a narrow glass lite in a white room", cap: "Dark Oak, glass" },
  { src: "theatre", w: 2000, h: 625, alt: "A theatre with rows of blue seats and an acoustic Wesmarc door in slatted wood panelling", cap: "Acoustic door, theatre", pos: "12% 50%" },
];

const MID = (ROOMS.length - 1) / 2;
const FANNED = 0.8; // share of the pin's scroll that opens the fan; the rest holds it open

/** The home page's rooms: a fan of photos that opens as the section pins (a tilted grid on phones). A photo opens as a card. */
export default function RoomArc() {
  const pin = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [room, setRoom] = useState<Room | null>(null);

  // Wide screens with motion: scroll opens the fan (--p, 0 = pile, 1 = arc). Without this, the CSS default is the open arc.
  useEffect(() => {
    const el = pin.current, ul = list.current;
    if (!el || !ul) return;
    const mq = matchMedia(PIN_MEDIA);
    let off = () => {}, near = false, last = "";
    const set = (p: number) => {
      const v = Math.min(1, p / FANNED).toFixed(3);
      if (v !== last) ul.style.setProperty("--p", (last = v));
    };
    const sync = () => {
      off();
      off = () => {};
      if (!mq.matches) { last = ""; ul.style.removeProperty("--p"); return; }
      const stop = onPinProgress(el, set); // sets --p once straight away
      if (near) off = stop; else stop();   // and keeps listening only while the section is near the window
    };
    const io = new IntersectionObserver(([e]) => { near = e.isIntersecting; sync(); }, { rootMargin: "50% 0px" });
    io.observe(el);
    mq.addEventListener("change", sync);
    return () => { io.disconnect(); mq.removeEventListener("change", sync); off(); };
  }, []);

  // Phones: each tilted card straightens once it is in view (room-arc.css uses .in only there, and only with motion allowed).
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }, { threshold: 0.4 });
    for (const li of list.current?.children ?? []) io.observe(li);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const d = dialog.current;
    if (room && d && !d.open) d.showModal();
  }, [room]);

  return (
    <div className="ra" ref={pin}>
      <div className="ra-stick">
        <ul className="ra-list" ref={list}>
          {ROOMS.map((x, n) => (
            <li key={x.src} style={{ "--i": n - MID, "--z": 10 - Math.round(Math.abs(n - MID)) } as CSSProperties}>
              <button type="button" className="ra-card" aria-haspopup="dialog"
                onClick={(e) => { opener.current = e.currentTarget; setRoom(x); }}>
                <Image src={asset(`/img/projects/${x.src}.webp`)} width={x.w} height={x.h} alt={x.alt}
                  sizes="(max-width: 760px) 46vw, 17vw" style={x.pos ? { objectPosition: x.pos } : undefined} />
                <span>{x.cap}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* data-lenis-prevent: the page behind does not smooth-scroll while the card is open. */}
      <dialog className="ra-dialog" ref={dialog} aria-modal="true" aria-labelledby="ra-dialog-h" data-lenis-prevent
        onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        onClose={() => { setRoom(null); opener.current?.focus({ preventScroll: true }); }}>
        {room && (
          <div className="ra-dialog-in">
            <button type="button" className="ra-dialog-x link" onClick={() => dialog.current?.close()}>Close</button>
            <Image src={asset(`/img/projects/${room.src}.webp`)} width={room.w} height={room.h} alt="" sizes="(max-width: 760px) 92vw, 640px" />
            <div>
              <h3 id="ra-dialog-h">{room.cap}</h3>
              <p>{room.alt}.</p>
              <div className="ra-links">
                <Link className="btn" href={`/contact/?message=${encodeURIComponent(room.cap)}`}>Ask about this door</Link>
                <Link className="link" href="/projects/">See every room</Link>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
