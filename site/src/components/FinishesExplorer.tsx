"use client";

import { useState } from "react";
import { asset } from "@/lib/asset";

type Finish = { name: string; file: string; series: "CPL" | "TDF" };

// Names and series as Wesmarc confirmed them in Dec 2026 (docs/live-site-changes-dec-2026.md).
const CPL: Finish[] = ["Bianco Puro", "White Ash", "Natural Oak", "Natural Eucalyptus", "Natural Walnut", "Stained Walnut", "Dark Oak", "Nero Notte"]
  .map((name) => ({ name, file: `cpl-${name.toLowerCase().replace(/ /g, "-")}.webp`, series: "CPL" as const }));
const TDF: Finish[] = [
  ["Amber Lux Rosewood", "amber-lux-rosewood"], ["Burnt Walnut", "burnt-walnut"], ["Golden Grain Oak", "golden-grain-oak"], ["Nordic Birch", "nordic-birch"],
  ["Coco Elm", "coco-elm"], ["Royal Teak", "royal-teak"], ["Scarlet Redwood", "scarlet-redwood"], ["Smoked Cedar", "smoked-cedar"],
].map(([name, slug]) => ({ name, file: `tdf-${slug}.webp`, series: "TDF" as const }));

const SERIES = {
  CPL: "CPL veneer · Premium and Optimum doors",
  TDF: "Thermo Decor foil · Universal series",
};
// The same leaf under three lights: filters only, so the real texture stays.
const LIGHTS = [
  { key: "morning", label: "Morning", note: "Cool daylight from a window." },
  { key: "evening", label: "Evening", note: "Low, warm sun." },
  { key: "night", label: "Night", note: "One warm lamp in the room." },
] as const;
const src = (f: Finish) => asset(`/img/finishes/${f.file}`);

function Set({ title, lead, items, current, onPick }: { title: string; lead: string; items: Finish[]; current: Finish; onPick: (f: Finish) => void }) {
  return (
    <section className="f-set" aria-labelledby={`set-${items[0].series}`}>
      <h2 id={`set-${items[0].series}`} className="rise">{title}</h2>
      <p className="f-lead rise">{lead}</p>
      <ul className="f-grid">
        {items.map((f, i) => (
          <li key={f.name} className="rise" style={{ ["--d" as string]: `${(i % 4) * 60}ms` }}>
            <button aria-pressed={f === current} onClick={() => onPick(f)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src(f)} width={500} height={600} alt="" loading="lazy" />
              <span>{f.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Every finish Wesmarc makes; picking one re-skins the tall door preview in that real texture. */
export default function FinishesExplorer() {
  const [current, setCurrent] = useState<Finish>(CPL[2]);
  const [light, setLight] = useState<(typeof LIGHTS)[number]>(LIGHTS[0]);
  return (
    <div className="f-explorer">
      <figure className="f-door" aria-live="polite">
        <div className={`f-leaf f-${light.key}`} role="img" aria-label={`A door in ${current.name}, ${light.label.toLowerCase()} light`} style={{ backgroundImage: `url("${src(current)}")` }} />
        <figcaption><b>{current.name}</b><span>{SERIES[current.series]}</span></figcaption>
        <div className="f-light" role="group" aria-label="See it in different light">
          {LIGHTS.map((l) => (
            <button key={l.key} type="button" aria-pressed={l === light} onClick={() => setLight(l)}>{l.label}</button>
          ))}
        </div>
        <p className="f-light-note">{light.note}</p>
      </figure>
      <div className="f-sets">
        <Set title="CPL veneers" lead="Eight high-pressure CPL veneers for the Premium and Optimum ranges, matched on all four edges." items={CPL} current={current} onPick={setCurrent} />
        <Set title="TDF decors" lead="Eight Thermo Decor foils for the Universal series, new for 2026." items={TDF} current={current} onPick={setCurrent} />
      </div>
    </div>
  );
}
