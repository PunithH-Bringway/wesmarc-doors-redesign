import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Logo from "@/components/Logo";
import type { CSSProperties } from "react";
import FinishPicker from "@/components/FinishPicker";
import Motion from "@/components/Motion";
import RebateScene from "@/components/RebateScene";
import { asset } from "@/lib/asset";
import "../../entrance.css";

export const metadata: Metadata = {
  title: "The Entrance",
  description: "The Wesmarc entrance door: a 45 mm rebated leaf with five locking points, in a frame that wraps your wall.",
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const IMG = asset("/img/entrance");

const CLOSE_UPS = [
  { cls: "c1", img: "c1-lock.webp", w: 1200, h: 1500, alt: "Mortise lock, euro cylinder and steel striker on the edge of a walnut door", t: <>Mortise lock to EN&nbsp;12209</>, s: "Brass euro cylinder, six pins, five keys." },
  { cls: "c2", img: "c2-hinge.webp", w: 1200, h: 1600, alt: "A 2E adjustable hinge on an oak door leaf", t: "2E hinge", s: "Adjustable after hanging, rated for heavy leaves." },
  { cls: "c3", img: "hw-Striker-plate.jpg", w: 466, h: 800, alt: "Rounded steel striker plate in the frame", t: "Rounded striker", s: "1.5 mm stainless steel over 2 mm steel plate." },
  { cls: "c4", img: "c4-architrave.webp", w: 1200, h: 1500, alt: "Corner of the wall-wrap architrave, mitred at 45 degrees", t: "Wall-wrap architrave", s: "Mitred at 45°, with no visible joint." },
];

const COMPARE = [
  ["Leaf", "45 mm, rebated", "42 mm, rebated"],
  ["Locking points", "Five", "Three"],
  ["Main lock", "EN 12209 mortise, 21 mm deadbolt", "EN 12209 mortise, 21 mm deadbolt"],
  ["Cylinder", "6-pin euro, 2 sets of 5 keys", "6-pin euro, 5 keys"],
  ["Hinges", "3E, adjustable", "2E, adjustable"],
  ["Finishes", "Six CPL veneers", "Six CPL veneers"],
  ["Frame", "Wall-wrap, 60 mm architraves", "Wall-wrap, 60 mm architraves"],
];

const CITIES = [
  ["Bengaluru", "Wesmarc House, 100 Feet Road, Indiranagar"],
  ["Hyderabad", "Sri Mahaan Heights, Road No. 12, Banjara Hills"],
  ["Chennai", "Pantheon Road, Egmore"],
  ["Pune", "Kushal Wall Street, FC Road, Shivajinagar"],
  ["MegaFactory", "Bommasandra Industrial Area, by appointment"],
];

/** Elevations drawn to one scale; widths in the grid follow the viewBox widths so the scale holds. */
function Elevation({ leaves }: { leaves: "single" | "double" | "offset" }) {
  const w = { single: 220, double: 360, offset: 320 }[leaves];
  return (
    <svg viewBox={`0 0 ${w} 420`} aria-hidden="true">
      <rect x="0" y="0" width={w} height="420" fill="#cdbfae" />
      {leaves === "single" && <><rect x="14" y="14" width="192" height="406" fill="var(--veneer)" /><rect x="178" y="210" width="20" height="5" rx="2" fill="#6b7076" /></>}
      {leaves === "double" && <><rect x="14" y="14" width="164" height="406" fill="var(--veneer)" /><rect x="182" y="14" width="164" height="406" fill="var(--veneer)" /><rect x="156" y="210" width="16" height="5" rx="2" fill="#6b7076" /><rect x="188" y="210" width="16" height="5" rx="2" fill="#6b7076" /></>}
      {leaves === "offset" && <><rect x="14" y="14" width="196" height="406" fill="var(--veneer)" /><rect x="214" y="14" width="92" height="406" fill="var(--veneer)" /><rect x="186" y="210" width="18" height="5" rx="2" fill="#6b7076" /></>}
    </svg>
  );
}

export default function Entrance() {
  return (
    <div className="p-entrance">
      <Motion />
      <header className="hero">
        <nav className="nav" aria-label="Main">
          <Logo />
          <ul>
            <li><Link href="/doors/" aria-current="page">Doors</Link></li>
            <li><Link href="/#engineering">Engineering</Link></li>
            <li><Link href="/frames/">Frames</Link></li>
          <li><Link href="/technology/">Technology</Link></li>
            <li><Link href="/studios/">Studios</Link></li>
            <li><Link href="/contact/">Enquire</Link></li>
          </ul>
        </nav>
        <div className="txt">
          <h1 className="rise in">The Entrance</h1>
          <p className="rise hero-in" style={d(300)}>Our front door. A 45&nbsp;mm rebated leaf with five locking points, made to fit your wall.</p>
          <div className="acts rise hero-in" style={d(450)}>
            <a className="btn" href="#visit">Book a private viewing</a>
            <a className="link" href="#close">See the details</a>
          </div>
        </div>
        <figure className="shutter">
          <Image src={`${IMG}/hero.webp`} width={1400} height={1620} preload sizes="(max-width: 760px) 100vw, 50vw"
            alt="A Wesmarc entrance door in Stained Walnut with a glazed side panel" />
          <figcaption>Stained Walnut, with glazed side panel</figcaption>
        </figure>
      </header>

      <main>
        <section className="stmt wrap" aria-labelledby="stmt-h">
          <h2 id="stmt-h" className="sr">Why it is different</h2>
          <div className="grid"><p className="rise">A front door should close like a strongroom and look like a piece of furniture. We built one that does both, and hung it in a frame that finishes the wall around it.</p></div>
        </section>

        <RebateScene />

        <section className="five" id="five" aria-labelledby="five-h">
          <div className="grid wrap">
            <div className="door rise">
              <svg id="elev" viewBox="0 0 300 660" role="img" aria-label="Front elevation of the entrance door in Natural Oak, with its five locking points marked">
                <rect x="0" y="0" width="300" height="660" fill="var(--veneer)" opacity=".55" />
                <rect x="22" y="22" width="256" height="638" fill="var(--veneer)" />
                <rect x="236" y="320" width="34" height="8" rx="4" fill="#9aa0a6" />
                <rect x="246" y="340" width="10" height="16" rx="3" fill="#6b7076" />
                <g fill="#b5121b">
                  {[110, 230, 335, 450, 570].map((cy) => <circle key={cy} cx="274" cy={cy} r="7" />)}
                </g>
              </svg>
            </div>
            <div className="side">
              <h2 id="five-h" className="rise">Five points of contact.</h2>
              <p className="lead rise" style={d(80)}>The Premium entrance door locks along its whole height, not at one handle. Weight is spread from top to bottom, so the leaf cannot be levered at a corner.</p>
              <ul className="points rise" style={d(160)}>
                <li>Top bolt into the head</li>
                <li>Upper hook bolt</li>
                <li>21 mm double-throw deadbolt</li>
                <li>Lower hook bolt</li>
                <li>Floor bolt</li>
              </ul>
              <FinishPicker />
            </div>
          </div>
        </section>

        <section className="close wrap" id="close" aria-labelledby="close-h">
          <div className="grid">
            <h2 id="close-h" className="rise">The parts you touch.</h2>
            {CLOSE_UPS.map((c) => (
              <figure key={c.cls} className={`${c.cls} rise`}>
                <Image src={`${IMG}/${c.img}`} width={c.w} height={c.h} alt={c.alt} sizes="(max-width: 760px) 90vw, 40vw" />
                <figcaption>{c.t}<span>{c.s}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="conf" aria-labelledby="conf-h">
          <h2 id="conf-h" className="rise">Single, double or offset.</h2>
          <p className="intro rise" style={d(80)}>Three ways to hang it, drawn here to the same scale. Every one is made to your opening, in heights from 1975 to 2400&nbsp;mm.</p>
          <div className="elev">
            <figure className="rise"><Elevation leaves="single" /><figcaption><b>Single leaf</b><span>Openings from 1050 to 1250&nbsp;mm wide.</span></figcaption></figure>
            <figure className="rise" style={d(80)}><Elevation leaves="double" /><figcaption><b>Equal double</b><span>Two matching leaves for wide entrances.</span></figcaption></figure>
            <figure className="rise" style={d(160)}><Elevation leaves="offset" /><figcaption><b>Offset double</b><span>A main leaf with a side leaf that opens when you need it.</span></figcaption></figure>
          </div>
        </section>

        <section className="dark" aria-labelledby="dark-h">
          <figure className="rise">
            <Image src={`${IMG}/dark.webp`} width={1200} height={1500} sizes="(max-width: 760px) 100vw, 50vw"
              alt="A resort entrance in Stained Walnut with a glazed side panel and wood-slat wall" />
          </figure>
          <div className="t">
            <h2 id="dark-h" className="rise">Fitted in an hour.</h2>
            <p className="rise" style={d(80)}>Door, frame and hardware leave our Bengaluru factory finished and fitted to each other. On site there is no sanding, no painting and no dust: the frame is set to your wall and the door is hung.</p>
            <p>Shown: a resort entrance in Stained Walnut, with a glazed side panel.</p>
          </div>
        </section>

        <section className="cmp wrap" aria-labelledby="cmp-h">
          <div className="grid">
            <h2 id="cmp-h" className="rise">Premium or Optimum.</h2>
            <div className="cols hds">
              <div className="hd" aria-hidden="true" />
              <div className="hd"><p className="hn">Premium</p><p className="hs">The full entrance system.</p></div>
              <div className="hd"><p className="hn">Optimum</p><p className="hs">The same engineering, lighter.</p></div>
            </div>
            <dl className="cols rows">
              {COMPARE.map(([k, a, b]) => (
                <div className="r" key={k}><dt>{k}</dt><dd>{a}</dd><dd>{b}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section className="visit" id="visit" aria-labelledby="visit-h">
          <div className="grid">
            <h2 id="visit-h">See it in person.</h2>
            <p className="lead">Open it, close it, lock it. Every Delight Studio has the Entrance on display, and a door expert to measure your opening.</p>
            <div className="act"><a className="btn" href="mailto:namaste@wesmarcdoors.com?subject=Private%20viewing%3A%20The%20Entrance">Book a private viewing</a></div>
            <ul className="cities">
              {CITIES.map(([c, a]) => <li key={c}><b>{c}</b><span>{a}</span></li>)}
              <li><b>Call or WhatsApp</b><span><a className="link" href="tel:+919880918981">+91 98809 18981</a></span></li>
            </ul>
          </div>
        </section>
      </main>

      <footer>
        <div className="row">
          <span>© 2026 Wesmarc Doors Technik Pvt Ltd</span>
          <span>
            <a href="https://www.instagram.com/wesmarcsuperdoors/">Instagram</a> · <a href="https://www.linkedin.com/company/wesmarcdoors/">LinkedIn</a> · <a href="https://www.youtube.com/@wesmarcsuperdoors">YouTube</a> · <a href="#">Privacy</a>
          </span>
        </div>
        <div className="big" aria-hidden="true">WESMARC</div>
      </footer>
    </div>
  );
}
