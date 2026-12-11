"use client";

import { useEffect, useState } from "react";

/** Sticky index of the technologies; the one in view is marked as you scroll. */
export default function TechIndex({ items }: { items: { id: string; name: string }[] }) {
  const [active, setActive] = useState(items[0].id);
  useEffect(() => {
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) setActive(e.target.id);
    }, { rootMargin: "-45% 0px -50% 0px" });
    items.forEach(({ id }) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [items]);
  useEffect(() => {
    document.querySelectorAll<HTMLElement>(".t-stage [data-id]").forEach((el) => el.classList.toggle("on", el.dataset.id === active));
  }, [active]);
  return (
    <nav className="t-index" aria-label="Technologies">
      <ol>
        {items.map(({ id, name }) => (
          <li key={id}><a href={`#${id}`} aria-current={id === active ? "true" : undefined}>{name}</a></li>
        ))}
      </ol>
    </nav>
  );
}
