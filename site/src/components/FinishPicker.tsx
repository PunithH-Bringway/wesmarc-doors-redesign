"use client";

import { useState } from "react";

const FINISHES = [
  { name: "Natural Oak", c: "#b48a5a", g: "#ece3d6" },
  { name: "White Ash", c: "#e2dbcf", g: "#f3f1ec" },
  { name: "Natural Eucalyptus", c: "#c49a6c", g: "#efe5d8" },
  { name: "Natural Walnut", c: "#7a5136", g: "#e7ddd2" },
  { name: "Stained Walnut", c: "#5a3b28", g: "#e4dad0" },
  { name: "Dark Oak", c: "#4a3a2c", g: "#e2ddd6" },
];

/**
 * "See it in your finish": re-skins every door drawing on the page through --veneer and tints #five.
 * Writes to the DOM rather than state above it, so the server-rendered drawings keep their reveal classes.
 */
export default function FinishPicker() {
  const [fin, setFin] = useState(FINISHES[0]);
  const pick = (f: (typeof FINISHES)[number]) => {
    setFin(f);
    document.documentElement.style.setProperty("--veneer", f.c);
    const five = document.getElementById("five");
    if (five) five.style.background = f.g;
    document.getElementById("elev")?.setAttribute("aria-label", `Front elevation of the entrance door in ${f.name}, with its five locking points marked`);
  };
  return (
    <div className="fin">
      <h3 id="fin-h">See it in your finish.</h3>
      <ul className="sw" aria-labelledby="fin-h">
        {FINISHES.map((f) => (
          <li key={f.name}>
            <button aria-pressed={f === fin} aria-label={f.name} style={{ background: f.c }} onClick={() => pick(f)} />
          </li>
        ))}
      </ul>
      <output aria-live="polite">{fin.name}. CPL veneer, matched on all four edges.</output>
    </div>
  );
}
