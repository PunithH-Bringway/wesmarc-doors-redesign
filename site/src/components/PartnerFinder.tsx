"use client";

import { useEffect, useState } from "react";
import { CITIES } from "@/lib/partners";

const maps = (name: string, addr: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name}, ${addr}`)}`;

/** City filter for partner showrooms. Reads ?city= or ?state= (old /partners/<city>/ URLs redirect here with them). */
export default function PartnerFinder() {
  const [pick, setPick] = useState("all");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const city = q.get("city"), state = q.get("state");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the query string only exists after hydration in a static export
    if (city && CITIES.some((c) => c.slug === city)) setPick(city);
    else if (state && CITIES.some((c) => c.stateSlug === state)) setPick(`state:${state}`);
  }, []);

  const shown = CITIES.filter((c) => pick === "all" || c.slug === pick || `state:${c.stateSlug}` === pick);
  const choose = (v: string) => {
    setPick(v);
    const url = new URL(window.location.href);
    url.search = v === "all" ? "" : v.startsWith("state:") ? `?state=${v.slice(6)}` : `?city=${v}`;
    window.history.replaceState(null, "", url);
  };

  return (
    <div className="pf">
      <div className="pf-chips" role="group" aria-label="Choose a city">
        <button type="button" aria-pressed={pick === "all"} onClick={() => choose("all")}>All cities</button>
        {CITIES.map((c) => (
          <button key={c.slug} type="button" aria-pressed={pick === c.slug} onClick={() => choose(c.slug)}>
            {c.city}<span>{c.partners.length}</span>
          </button>
        ))}
      </div>
      {shown.map((c) => (
        <section key={c.slug} className="pf-city" aria-labelledby={`pf-${c.slug}`}>
          <div className="pf-head"><h3 id={`pf-${c.slug}`}>{c.city}</h3><p>{c.state}, {c.partners.length} showroom{c.partners.length > 1 ? "s" : ""}</p></div>
          <ul>
            {c.partners.map((p) => (
              <li key={p.name + p.addr}>
                <b>{p.name}</b>
                <p>{p.addr}</p>
                <a className="link" href={p.map ?? maps(p.name, p.addr)} target="_blank" rel="noopener">Directions</a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
