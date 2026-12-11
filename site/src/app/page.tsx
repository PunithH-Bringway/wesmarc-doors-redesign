import Image from "next/image";
import Link from "next/link";
import LoopVideo from "@/components/LoopVideo";
import type { CSSProperties } from "react";
import DoorTabs from "@/components/DoorTabs";
import HeroRoom from "@/components/HeroRoom";
import QuietDoor from "@/components/QuietDoor";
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

// Wesmarc's own renders (Dec 2026). Settings, not named projects, until the client sends real ones.
const PROJECTS = [
  { cls: "p1", img: "proj-1.webp", w: 1200, h: 1500, alt: "A Universal door in Amber Lux Rosewood in a family living room", t: "Family living room", s: "A Universal door in Amber Lux Rosewood, the warmest of the new TDF decors." },
  { cls: "p2", img: "proj-2.webp", w: 1600, h: 1200, alt: "Offset double doors along a hospital corridor", t: "Hospital corridor", s: "Offset double doors, wide enough for beds and trolleys, sealed for quiet wards." },
  { cls: "p3", img: "proj-3.webp", w: 1600, h: 1200, alt: "A glazed door in White Ash in a home gym", t: "Home gym", s: "A glazed door in White Ash, between the gym and the garden." },
];

export default function Home() {
  return (
    <div className="p-home">
      <Motion />
      {/* The hero pins while scrolling opens the doorway into a room (HeroRoom, home.css). */}
      <div className="hero-pin">
      <header className="hero">
        <h1 className="name" aria-label="Wesmarc Super Doors">
          <span aria-hidden="true">WES</span>
          <span className="doorway shutter" aria-hidden="true">
            <Image src={`${IMG}/hero-door.webp`} width={480} height={1333} alt="" preload sizes="(max-width: 760px) 34vw, 8vw" />
          </span>
          <span aria-hidden="true">MARC</span>
        </h1>
        <div className="hero-foot">
          <p className="rise hero-in" style={d(500)}>German-engineered doors and frames, built as one system in Bengaluru.</p>
          <a className="btn rise hero-in" style={d(650)} href="#doors">Explore the doors</a>
        </div>
        <HeroRoom />
      </header>
      </div>

      <main>
        <section className="intro wrap" aria-labelledby="intro-h">
          <div className="grid">
            <h2 id="intro-h" className="rise">Not just a door. A&nbsp;Super&nbsp;Door.</h2>
            <div className="caps">
              <p className="rise" style={d(80)}>A rebated leaf that closes into its frame, sealed on all sides.</p>
              <p className="rise" style={d(160)}>A frame that wraps the full thickness of your wall.</p>
            </div>
          </div>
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

        <section className="quiet" id="quiet" aria-labelledby="quiet-h">
          <div className="quiet-t wrap">
            <h2 id="quiet-h" className="rise">Close the door on the city.</h2>
            <p className="rise" style={d(80)}>Press play for a Bengaluru street, then shut the door. Seals on all sides and the rebated leaf take up to 45&nbsp;dB off what reaches the room.</p>
          </div>
          <QuietDoor />
          <p className="quiet-src wrap">A simulation: the street is made by your browser and filtered the way the seals cut it. Hear the real door in a studio.</p>
        </section>

        <section className="wall" id="wall" aria-labelledby="wall-h">
          <div className="grid">
            <h2 id="wall-h" className="rise">How thick is your wall?</h2>
            <WallSlider pinned />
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

        <section className="film" aria-labelledby="film-h">
          <LoopVideo src="/video/factory.mp4" small="/video/factory-sm.mp4" poster="/video/factory-poster.webp"
            label="Wesmarc's factory: veneer being edged and wrapped on the automated line" />
          <div className="film-t wrap">
            <h2 id="film-h" className="rise">Made in Bommasandra.</h2>
            <p className="rise" style={d(80)}>Every leaf is cut, pressed, edged and wrapped on one automated line, in a 2,00,000 sq ft factory outside Bengaluru.</p>
          </div>
        </section>

        <section className="work" aria-labelledby="work-h">
          <div className="top"><h2 id="work-h" className="rise">In every room</h2><Link className="link" href="/projects/">See every room</Link></div>
          <div className="projects">
            {PROJECTS.map((p, k) => (
              <figure key={p.cls} className={`${p.cls} rise`} style={d(k * 80)}>
                <div className="ph">
                  <Image src={`${IMG}/${p.img}`} width={p.w} height={p.h} alt={p.alt}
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
            <Link className="btn" href="/contact/">Enquire</Link>
          </div>
          <ul className="soc">
            <li><a href="https://www.instagram.com/wesmarcsuperdoors/">Instagram</a></li>
            <li><a href="https://www.linkedin.com/company/wesmarcdoors/">LinkedIn</a></li>
            <li><a href="https://www.youtube.com/@wesmarcsuperdoors">YouTube</a></li>
            <li><a href="https://api.whatsapp.com/send?phone=919880918981">WhatsApp</a></li>
          </ul>
        </div>
        <div className="legal"><span>© 2026 Wesmarc Doors Technik Pvt Ltd</span><span><Link href="/about/">About Wesmarc</Link> · <Link href="/projects/">Rooms</Link> · <Link href="/careers/">Careers</Link> · <a href="#">Privacy</a> · <a href="#">Terms</a></span></div>
        <div className="big" aria-hidden="true">WESMARC</div>
      </footer>
    </div>
  );
}
