"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { asset } from "@/lib/asset";
import { onPinProgress } from "@/lib/pin";

const ease = (x: number) => 1 - Math.pow(1 - x, 3);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

/**
 * Home hero, scroll chapter: the hallway photo opens inside the doorway of WES▯MARC, the letters part,
 * and the room grows until you are standing in it. Lives inside .hero; the pin is .hero-pin (home.css).
 */
export default function HeroRoom() {
  const room = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = room.current;
    const pin = el?.closest<HTMLElement>(".hero-pin");
    const hero = el?.closest<HTMLElement>(".hero");
    const door = pin?.querySelector<HTMLElement>(".doorway");
    const [wes, marc] = pin ? [...pin.querySelectorAll<HTMLElement>(".name > span:not(.doorway)")] : [];
    const foot = pin?.querySelector<HTMLElement>(".hero-foot");
    if (!el || !pin || !hero || !door || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    return onPinProgress(pin, (p) => {
      const h = hero.getBoundingClientRect(), d = door.getBoundingClientRect();
      const open = ease(clamp01((p - 0.12) / 0.73));            // 0.12..0.85: the room grows to fill the screen
      const lerp = (a: number) => a * (1 - open);
      el.style.clipPath = `inset(${lerp(d.top - h.top)}px ${lerp(h.right - d.right)}px ${lerp(h.bottom - d.bottom)}px ${lerp(d.left - h.left)}px)`;
      el.style.opacity = String(clamp01(p / 0.1));               // 0..0.1: the door gives way to the room
      el.style.setProperty("--z", String(1.3 - 0.3 * open));
      const part = `${open * 55}vw`;
      const fade = String(1 - clamp01(open * 2.2));               // the letters are gone before the room reaches them
      if (wes) { wes.style.transform = `translateX(-${part})`; wes.style.opacity = fade; }
      if (marc) { marc.style.transform = `translateX(${part})`; marc.style.opacity = fade; }
      if (foot) foot.style.opacity = String(1 - clamp01(p / 0.15));
    });
  }, []);

  return (
    <div className="hero-room" ref={room}>
      <Image src={asset("/img/home/pano.webp")} width={2400} height={1200} sizes="100vw" alt="A walnut entrance door opening onto a bright white hallway" />
    </div>
  );
}
