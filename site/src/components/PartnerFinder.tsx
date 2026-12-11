"use client";

import { useEffect, useState } from "react";
import { CITIES } from "@/lib/partners";

// Rough city centres, for "Near me" (city level: partners have no coordinates of their own).
const CENTRE: Record<string, [number, number]> = {
  bengaluru: [12.9716, 77.5946], hyderabad: [17.385, 78.4867], chennai: [13.0827, 80.2707], coimbatore: [11.0168, 76.9558],
  mysuru: [12.2958, 76.6394], vijayawada: [16.5062, 80.648], kannur: [11.8745, 75.3704], mohali: [30.7046, 76.7179],
};
/** Great-circle distance in km. */
export function km([a, b]: [number, number], [c, d]: [number, number]) {
  const r = Math.PI / 180, x = Math.sin(((c - a) * r) / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin(((d - b) * r) / 2) ** 2;
  return Math.round(12742 * Math.asin(Math.sqrt(x)));
}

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

  // Near me: the browser gives a position (it never leaves this page); cities sort by distance and the nearest opens.
  const [dist, setDist] = useState<Record<string, number> | null>(null);
  const [locMsg, setLocMsg] = useState("");
  const nearMe = () => {
    if (!navigator.geolocation) return setLocMsg("Your browser cannot share a location. Pick a city instead.");
    setLocMsg("Finding you…");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const me: [number, number] = [coords.latitude, coords.longitude];
        const d = Object.fromEntries(CITIES.map((c) => [c.slug, km(me, CENTRE[c.slug])]));
        const near = [...CITIES].sort((x, y) => d[x.slug] - d[y.slug])[0];
        setDist(d);
        setLocMsg(`${near.city} is the nearest, about ${d[near.slug].toLocaleString("en-IN")} km from you.`);
        choose(near.slug);
      },
      () => setLocMsg("Location was not shared. Pick a city instead."),
      { maximumAge: 600000, timeout: 10000 },
    );
  };
  const order = dist ? [...CITIES].sort((x, y) => dist[x.slug] - dist[y.slug]) : CITIES;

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
        <button type="button" className="pf-near" onClick={nearMe}>Near me</button>
        <button type="button" aria-pressed={pick === "all"} onClick={() => choose("all")}>All cities</button>
        {order.map((c) => (
          <button key={c.slug} type="button" aria-pressed={pick === c.slug} onClick={() => choose(c.slug)}>
            {c.city}<span>{dist ? `${dist[c.slug].toLocaleString("en-IN")} km` : c.partners.length}</span>
          </button>
        ))}
      </div>
      <p className="pf-loc" role="status">{locMsg}</p>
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
