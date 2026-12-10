"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/asset";

/**
 * A muted loop that loads nothing until it is near the screen, plays only while visible,
 * and stays on its poster for visitors who ask for reduced motion.
 */
export default function LoopVideo({ src, small, poster, label }: { src: string; small?: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
    }, { rootMargin: "200px 0px" });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={ref} muted loop playsInline preload="none" poster={asset(poster)} aria-label={label}>
      {small && <source src={asset(small)} type="video/mp4" media="(max-width: 760px)" />}
      <source src={asset(src)} type="video/mp4" />
    </video>
  );
}
