"use client";

import { useEffect, useState } from "react";

// shortcut: Monday to Saturday, 10 to 7 is the Bengaluru studio's listed hours, used for every Delight Studio until Wesmarc confirms each.
const OPEN = 10, CLOSE = 19;

/** India time now, whatever the visitor's own time zone: [weekday 0=Sun, hour, minute]. */
function istNow(): [number, number, number] {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" })
    .formatToParts(new Date()).map((x) => [x.type, x.value]));
  return [["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday), +p.hour, +p.minute];
}

export function status([day, h, m]: [number, number, number]) {
  const t = h + m / 60;
  if (day !== 0 && t >= OPEN && t < CLOSE) {
    const left = CLOSE - t;
    return { open: true, text: left <= 1 ? `Open now · closes in ${Math.round(left * 60)} min` : `Open now · until 7 pm` };
  }
  const nextDay = day === 6 && t >= CLOSE ? "Monday" : day === 0 ? "Monday" : t < OPEN ? "today" : "tomorrow";
  return { open: false, text: `Closed · opens ${nextDay} at 10 am` };
}

/** Live open/closed line for a studio, in India time. Renders nothing until the browser knows the time. */
export default function OpenNow() {
  const [s, setS] = useState<ReturnType<typeof status> | null>(null);
  useEffect(() => {
    const tick = () => setS(status(istNow()));
    tick();
    const t = setInterval(tick, 60000);
    return () => clearInterval(t);
  }, []);
  if (!s) return <p className="open-now" aria-hidden="true">&nbsp;</p>;
  return <p className={`open-now${s.open ? " is-open" : ""}`}><span aria-hidden="true" />{s.text}</p>;
}
