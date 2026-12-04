import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import DoorTabs from "@/components/DoorTabs";
import Motion from "@/components/Motion";
import WallSlider from "@/components/WallSlider";
import { asset } from "@/lib/asset";
import "./home.css";

const IMG = asset("/img/home");
const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const STATS = [
  ["45 mm", "The Premium door leaf, rebated on three sides."],
  ["2,00,000", "Opening cycles each hinge and cylinder is tested to."],
  ["60 min", "To fit a door and its frame on site, with no dust."],
  ["2,00,000", "Square feet of automated factory in Bommasandra, Bengaluru."],
];

// Sample project stories until the client sends real projects (docs/copy-deck.md).
const PROJECTS = [
  { cls: "p1", img: "w-Super-Tall-1.jpg", alt: "Super-tall walnut doors in a white double-height hall", t: "A residence in Bengaluru", s: "Super-tall doors in Stained Walnut, floor to ceiling through a double-height hall." },
  { cls: "p2", img: "w-Variety-of-style.jpg", alt: "Walnut double doors with glass panels opening onto a living room", t: "A villa in Hyderabad", s: "Glazed double doors between the hall and the living room." },
  { cls: "p3", img: "w-Water-Resistant.jpg", alt: "White door in a black marble bathroom", t: "An apartment in Chennai", s: "A white door in a marble bathroom, sealed against steam and splash." },
];

export default function Home() {
  return (
    <div className="p-home">
      <Motion />
      <header className="hero">
        <nav className="nav" aria-label="Main">
          <Link className="mark" href="/">Wesmarc</Link>
          <ul>
            <li><a href="#doors">Doors</a></li>
            <li><a href="#engineering">Engineering</a></li>
            <li><a href="#wall">Frames</a></li>
            <li><a href="#studio">Studios</a></li>
            <li><a href="#studio">Enquire</a></li>
          </ul>
        </nav>
        <h1 className="name" aria-label="Wesmarc Super Doors">
          <span aria-hidden="true">WES</span>
          <span className="doorway shutter" aria-hidden="true">
            <Image src={`${IMG}/hero-door.jpg`} width={360} height={1000} alt="" preload sizes="(max-width: 760px) 34vw, 8vw" />
          </span>
          <span aria-hidden="true">MARC</span>
        </h1>
        <div className="hero-foot">
          <p className="rise hero-in" style={d(500)}>German-engineered doors and frames, built as one system in Bengaluru.</p>
          <a className="btn rise hero-in" style={d(650)} href="#doors">Explore the doors</a>
        </div>
      </header>

      <main>
        <section className="intro wrap" aria-labelledby="intro-h">
          <div className="grid">
            <h2 id="intro-h" className="rise">Not just a door. A&nbsp;Super&nbsp;Door.</h2>
            <div className="caps">
              <p className="rise" style={d(80)}>A rebated leaf that closes into its frame, sealed on all sides.</p>
              <p className="rise" style={d(160)}>A frame that wraps the full thickness of your wall.</p>
            </div>
          </div>
          <Image className="pano" data-drift src={`${IMG}/pano-tall.jpg`} width={1158} height={560} sizes="100vw"
            alt="Two super-tall walnut doors in their wall-wrap frames, set in a white hallway" />
        </section>

        <DoorTabs />

        <section className="eng wrap" id="engineering" aria-labelledby="eng-h">
          <div className="grid">
            <figure className="rise">
              <Image src={`${IMG}/rebate-macro.webp`} width={1000} height={1250} sizes="(max-width: 760px) 100vw, 50vw"
                alt="Close-up of the door's free edge: the rebate lip steps over the leaf body" />
              <figcaption>The rebate, rendered from the door&apos;s own dimensions.</figcaption>
            </figure>
            <div className="t">
              <h2 id="eng-h" className="rise">Science inside. Simple outside.</h2>
              <ul className="claims">
                <li className="rise"><b>It closes into itself.</b><span>The leaf steps into its frame on three sides and seals all round, so sound and draughts have no straight path through.</span></li>
                <li className="rise" style={d(80)}><b>It fits your wall.</b><span>One frame wraps the wall from face to face, whatever its thickness. No gaps to fill, no paint to touch up.</span></li>
                <li className="rise" style={d(160)}><b>It arrives finished.</b><span>Door, frame and hardware are made and fitted to each other in our Bengaluru factory, then hung on site in about an hour.</span></li>
              </ul>
              <Link className="link rise" href="/doors/entrance/#rebate">Watch the Entrance close</Link>
            </div>
          </div>
        </section>

        <section className="wall" id="wall" aria-labelledby="wall-h">
          <div className="grid">
            <h2 id="wall-h" className="rise">How thick is your wall?</h2>
            <WallSlider />
          </div>
        </section>

        <section className="stats wrap" aria-labelledby="stats-h">
          <div className="grid">
            <div className="rows">
              <h2 id="stats-h" className="rise">The numbers</h2>
              <dl>
                {STATS.map(([fig, line]) => (
                  <div key={line} style={{ display: "contents" }}>
                    <dt className="rise">{fig}</dt>
                    <dd className="rise" style={d(60)}>{line}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="ph">
              <Image className="rise" src={`${IMG}/hw-Security-bolts.jpg`} width={466} height={800} sizes="(max-width: 760px) 60vw, 30vw"
                alt="Security locking bolts on the edge of a door leaf" />
            </div>
          </div>
        </section>

        <section className="work" aria-labelledby="work-h">
          <div className="top"><h2 id="work-h" className="rise">Installed</h2><a className="link" href="#">See all projects</a></div>
          <div className="projects">
            {PROJECTS.map((p, k) => (
              <figure key={p.cls} className={`${p.cls} rise`} style={d(k * 80)}>
                <div className="ph">
                  <Image src={`${IMG}/${p.img}`} width={900} height={1041} alt={p.alt}
                    sizes={k === 0 ? "(max-width: 760px) 100vw, 58vw" : "(max-width: 760px) 100vw, 33vw"} />
                </div>
                <figcaption><b>{p.t}</b><span>{p.s}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="contact" id="studio" aria-labelledby="contact-h">
          <h2 id="contact-h" className="sr">Visit the studio</h2>
          <p className="row">Delight Studio Bengaluru</p>
          <a className="row" href="https://maps.google.com/?q=Wesmarc+House+100+Feet+Road+Indiranagar+Bengaluru">Wesmarc House, 100 Feet Road</a>
          <p className="row">Indiranagar, Bengaluru 560038</p>
          <p className="row">Monday to Saturday, 10 to 7</p>
          <a className="row" href="tel:+919880918981">+91 98809 18981</a>
          <p className="row hello">
            Hello
            <a className="arrow" href="mailto:namaste@wesmarcdoors.com?subject=Studio%20visit" aria-label="Email the studio">
              <svg width="40%" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" /></svg>
            </a>
          </p>
        </section>
      </main>

      <footer aria-labelledby="foot-h">
        <div className="grid">
          <div style={{ gridColumn: "1/8" }}>
            <h2 id="foot-h" className="inv">Start with your&nbsp;doorway.</h2>
            <a className="btn" href="mailto:namaste@wesmarcdoors.com?subject=Enquiry">Enquire</a>
          </div>
          <ul className="soc">
            <li><a href="https://www.instagram.com/wesmarcsuperdoors/">Instagram</a></li>
            <li><a href="https://www.linkedin.com/company/wesmarcdoors/">LinkedIn</a></li>
            <li><a href="https://www.youtube.com/@wesmarcsuperdoors">YouTube</a></li>
            <li><a href="https://api.whatsapp.com/send?phone=919880918981">WhatsApp</a></li>
          </ul>
        </div>
        <div className="legal"><span>© 2026 Wesmarc Doors Technik Pvt Ltd</span><span><a href="#">Privacy</a> · <a href="#">Terms</a></span></div>
        <div className="big" aria-hidden="true">WESMARC</div>
      </footer>
    </div>
  );
}
