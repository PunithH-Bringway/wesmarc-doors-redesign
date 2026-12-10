import type { Metadata } from "next";
import Link from "next/link";
import DoorStage, { type Stage } from "@/components/DoorStage";
import Logo from "@/components/Logo";
import Motion from "@/components/Motion";
import { asset } from "@/lib/asset";
import "../entrance.css";
import "./doors.css";

export const metadata: Metadata = {
  title: "Doors",
  description: "Four Wesmarc doors: the engineered wood entrance door, the interior door, the full glass door and the wall-wrap frame. Each in six CPL veneers.",
};

const SIX = ["Natural Oak", "White Ash", "Natural Eucalyptus", "Natural Walnut", "Stained Walnut", "Dark Oak"];

// Copy from Wesmarc's current Products page (Dec 2026), trimmed. Renders are theirs, cropped from the same page.
const DOORS: (Stage & { series: string; lead: string; points: string[]; sizes?: [string, string][]; more?: string })[] = [
  {
    id: "entrance", name: "Entrance door", series: "Optimum · engineered wood", w: 380, h: 810, finishes: SIX,
    lead: "A 45 mm rebated leaf with a solid core and two aluminium sheets inside it. Built to be the last front door the house needs.",
    points: ["Five-point locking: EN-rated mortise locks, euro cylinders and hidden bolts.", "Aluminium sheets in the core hold back fire, smoke and heat.", "A co-extruded seal all round the frame keeps the street outside."],
    sizes: [["Heights", "1975 – 2400 mm"], ["Widths", "1050 – 1250 mm"]], more: "/doors/entrance/",
  },
  {
    id: "interior", name: "Interior door", series: "Universal+ · engineered wood", w: 348, h: 838, finishes: ["Dark Oak", ...SIX.filter((f) => f !== "Dark Oak")],
    lead: "The same 45 mm rebated build, inside the house. Quiet, square and still true years later.",
    points: ["Acoustic seals rated up to 45 dB, for bedrooms and studies.", "An EN-rated mortise lock and euro cylinder, room by room.", "Opens a full 180° for the widest clear doorway."],
    sizes: [["Heights", "1975 – 2400 mm"], ["Widths", "750 – 1000 mm"]],
  },
  {
    id: "glass", name: "Full glass door", series: "Interior · 10 mm glass", w: 408, h: 1000, finishes: ["White Ash", ...SIX.filter((f) => f !== "White Ash")],
    lead: "One sheet of 10 mm glass in a wall-wrap frame. Light goes through; the frame takes the finish.",
    points: ["2D adjustable hinges for a smooth, even swing.", "Hidden anchor fasteners, nothing visible on the frame.", "For homes, offices, studios and shop fronts."],
  },
  {
    id: "frame", name: "Wall-wrap frame", series: "Engineered laminated wood", w: 408, h: 1000, finishes: ["Stained Walnut", ...SIX.filter((f) => f !== "Stained Walnut")],
    lead: "The frame that every Wesmarc door hangs in. It wraps the wall on both sides and adjusts to fit it.",
    points: ["Wraps walls from 80 to 280 mm, adjusting to the one you have.", "Mitred at 45° and wrapped in CPL, with no visible joint.", "Fitted by a Wesmarc team in about 60 minutes, without dust."],
  },
];

export default function Doors() {
  return (
    <div className="p-entrance p-doors">
      <Motion />
      <nav className="nav" aria-label="Main">
        <Logo />
        <ul>
          <li><Link href="/doors/" aria-current="page">Doors</Link></li>
          <li><Link href="/finishes/">Finishes</Link></li>
          <li><Link href="/frames/">Frames</Link></li>
          <li><Link href="/technology/">Technology</Link></li>
          <li><Link href="/studios/">Studios</Link></li>
          <li><Link href="/contact/">Enquire</Link></li>
        </ul>
      </nav>

      <main>
        <header className="d-hero wrap">
          <h1 className="rise in">Four doors.<br />One system.</h1>
          <ol className="d-lineup rise hero-in" style={{ ["--d" as string]: "200ms" }} aria-label="The four doors">
            {DOORS.map((d) => (
              <li key={d.id}>
                <a href={`#${d.id}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(`/img/doors/${d.id}-${d.finishes[0].toLowerCase().replace(/ /g, "-")}.webp`)} width={d.w} height={d.h} alt="" fetchPriority="high" />
                  <span>{d.name}</span>
                </a>
              </li>
            ))}
          </ol>
        </header>

        {DOORS.map((d) => (
          <section key={d.id} id={d.id} className="d-row" aria-labelledby={`${d.id}-h`}>
            <DoorStage stage={d} />
            <div className="d-copy">
              <h2 id={`${d.id}-h`} className="rise">{d.name}</h2>
              <p className="d-series rise">{d.series}</p>
              <p className="d-lead rise">{d.lead}</p>
              <ul className="d-points">
                {d.points.map((p, n) => <li key={p} className="rise" style={{ ["--d" as string]: `${n * 70}ms` }}>{p}</li>)}
              </ul>
              {d.sizes && (
                <dl className="d-sizes rise">
                  {d.sizes.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                </dl>
              )}
              {d.more && <Link className="btn rise" href={d.more}>The entrance door, in detail</Link>}
            </div>
          </section>
        ))}

        <section className="visit" id="visit" aria-labelledby="visit-h">
          <div className="grid">
            <h2 id="visit-h">Open one yourself.</h2>
            <p className="lead">Every Delight Studio has all four doors hung in real frames, in every finish. Bring your plans; we will measure from them.</p>
            <div className="act"><a className="btn" href="mailto:namaste@wesmarcdoors.com?subject=Studio%20visit%3A%20doors">Book a studio visit</a></div>
            <ul className="cities">
              <li><b>Bengaluru</b><span>Wesmarc House, 100 Feet Road, Indiranagar</span></li>
              <li><b>Hyderabad</b><span>Sri Mahaan Heights, Road No. 12, Banjara Hills</span></li>
              <li><b>Chennai</b><span>Pantheon Road, Egmore</span></li>
              <li><b>Pune</b><span>Kushal Wall Street, FC Road, Shivajinagar</span></li>
            </ul>
          </div>
        </section>
      </main>

      <footer>
        <div className="row">
          <span>© 2026 Wesmarc Doors Technik Pvt Ltd</span>
          <span><a href="https://www.instagram.com/wesmarcsuperdoors/">Instagram</a> · <a href="https://www.linkedin.com/company/wesmarcdoors/">LinkedIn</a> · <a href="https://www.youtube.com/@wesmarcsuperdoors">YouTube</a></span>
        </div>
        <div className="big" aria-hidden="true">WESMARC</div>
      </footer>
    </div>
  );
}
