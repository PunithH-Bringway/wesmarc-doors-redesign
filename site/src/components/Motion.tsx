"use client";

import { useEffect } from "react";

/** Page motion: hero entrance, reveal-on-scroll for `.rise`, and the scroll drift on `[data-drift]` images. */
export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const raf = requestAnimationFrame(() => {
      root.classList.add("loaded");
      document.querySelectorAll(".hero-in").forEach((e) => e.classList.add("in"));
    });

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        io.unobserve(e.target);
      }),
      { threshold: 0 },
    );
    document.querySelectorAll(".rise:not(.in)").forEach((el) => io.observe(el));

    const drift = [...document.querySelectorAll<HTMLElement>("[data-drift]")];
    const onScroll = () => drift.forEach((el) => {
      el.style.objectPosition = `center ${50 + (el.getBoundingClientRect().top / innerHeight) * 18}%`;
    });
    if (!reduce && drift.length) addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("loaded"); // so the next page's entrance (e.g. Home's door shutter) plays again
      io.disconnect();
      removeEventListener("scroll", onScroll);
    };
  }, []);
  return null;
}
