"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { asset } from "@/lib/asset";
import "./name-door.css";

// Each finish has a matching render: /img/doors/entrance-<slug>.webp (348x838, same framing).
const FINISHES = [
  ["stained-walnut", "Stained Walnut"],
  ["dark-oak", "Dark Oak"],
  ["natural-walnut", "Natural Walnut"],
  ["natural-oak", "Natural Oak"],
  ["white-ash", "White Ash"],
  ["natural-eucalyptus", "Natural Eucalyptus"],
] as const;

const PLACEHOLDER = "Your name";

export default function NameDoor() {
  const [value, setValue] = useState("");
  const [finish, setFinish] = useState(0);

  const name = value.trim();
  const shown = name || PLACEHOLDER;
  const label = FINISHES[finish][1];
  const message = `Entrance door in ${label}${name ? `, nameplate: ${name}` : ""}`;

  return (
    <section className="nd wrap" aria-labelledby="nd-h">
      <div className="nd-head">
        <h2 id="nd-h">See your name on your door.</h2>
        <p>Type it in. Pick a finish.</p>
      </div>

      <div className="nd-door">
        {FINISHES.map(([slug, text], i) => (
          <Image key={slug} className={i === finish ? "on" : undefined} src={asset(`/img/doors/entrance-${slug}.webp`)}
            width={348} height={838} sizes="(max-width: 760px) 64vw, 26vw"
            alt={i === finish ? `Entrance door in ${text}` : ""} aria-hidden={i === finish ? undefined : true} />
        ))}
        {/* Decorative: the input is the source of truth, so screen readers are not read every keystroke twice. */}
        <div className="nd-plate" aria-hidden="true" style={{ "--n": Math.max(shown.length, 6) } as CSSProperties}>
          <span className="nd-name">
            {/* Keyed by position and character: only letters that are new or changed mount, and so animate. */}
            {[...shown].map((ch, i) => (
              <span key={`${i}${ch}`} style={name ? undefined : { animationDelay: `${i * 45}ms` }}>{ch}</span>
            ))}
          </span>
          {/* Re-keyed on each change, so the glint replays without a timer. */}
          {name && <span key={name} className="nd-glint" />}
        </div>
      </div>

      <div className="nd-ctl">
        <label className="nd-field">
          <span>Your family name</span>
          <input type="text" value={value} onChange={(e) => setValue(e.target.value)} maxLength={24}
            placeholder={PLACEHOLDER} autoComplete="family-name" spellCheck={false} />
        </label>
        <div className="nd-chips" role="group" aria-label="Door finish">
          {FINISHES.map(([slug, text], i) => (
            <button key={slug} type="button" aria-pressed={i === finish} onClick={() => setFinish(i)}>{text}</button>
          ))}
        </div>
        <Link className="btn" href={`/contact/?message=${encodeURIComponent(message)}`}>Ask about this door</Link>
      </div>
    </section>
  );
}
