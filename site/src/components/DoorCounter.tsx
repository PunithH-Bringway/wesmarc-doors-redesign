"use client";

import Link from "next/link";
import { useState } from "react";

const ROOMS = [
  { key: "bed", label: "Bedrooms", min: 1, max: 6, start: 3, door: "bedroom doors, Pure Quiet Comfort" },
  { key: "bath", label: "Bathrooms", min: 1, max: 6, start: 3, door: "bathroom doors, Aqua Protect" },
  { key: "other", label: "Study, pooja, utility", min: 0, max: 4, start: 1, door: "other interior doors" },
] as const;

/** "How many doors does your home need?": steppers per room, a running count, and an enquiry with the list filled in. */
export default function DoorCounter() {
  const [n, setN] = useState<Record<string, number>>(Object.fromEntries(ROOMS.map((r) => [r.key, r.start])));
  const total = 1 + ROOMS.reduce((s, r) => s + n[r.key], 0);
  const lines = ["1 entrance door, five-point lock", ...ROOMS.filter((r) => n[r.key]).map((r) => `${n[r.key]} ${n[r.key] === 1 ? r.door.replace("doors", "door") : r.door}`)];
  const message = `My home needs about ${total} doors:\n${lines.map((l) => `- ${l}`).join("\n")}`;
  const step = (k: string, d: number, min: number, max: number) => setN((s) => ({ ...s, [k]: Math.min(max, Math.max(min, s[k] + d)) }));

  return (
    <div className="dc">
      <ul className="dc-rooms">
        {ROOMS.map((r) => (
          <li key={r.key}>
            <span>{r.label}</span>
            <button type="button" aria-label={`Fewer ${r.label.toLowerCase()}`} disabled={n[r.key] <= r.min} onClick={() => step(r.key, -1, r.min, r.max)}>−</button>
            <b aria-live="polite">{n[r.key]}</b>
            <button type="button" aria-label={`More ${r.label.toLowerCase()}`} disabled={n[r.key] >= r.max} onClick={() => step(r.key, 1, r.min, r.max)}>+</button>
          </li>
        ))}
      </ul>
      <div className="dc-out">
        <output aria-live="polite"><b>{total}</b> doors</output>
        <ul>{lines.map((l) => <li key={l}>{l}</li>)}</ul>
        <Link className="btn" href={`/contact/?message=${encodeURIComponent(message)}`}>Send this list</Link>
      </div>
    </div>
  );
}
