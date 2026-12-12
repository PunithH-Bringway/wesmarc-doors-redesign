import type { Metadata } from "next";
import Image from "next/image";
import InkWord from "@/components/InkWord";
import LoopVideo from "@/components/LoopVideo";
import Motion from "@/components/Motion";
import SiteFooter from "@/components/SiteFooter";
import { asset } from "@/lib/asset";
import "../entrance.css";
import "./about.css";

export const metadata: Metadata = {
  title: "About",
  description: "Wesmarc Super Doors: a German-engineered door system made in Bommasandra, Bengaluru, by the family behind Ashirvad pipes. Led by Aman Poddar.",
};

// Copy from Wesmarc's /about/ page (Dec 2026). Photos are Wesmarc's own.
const LINE = [
  { src: "f-cnc", alt: "A vacuum lifter placing a door leaf on a CNC machining centre", w: 524, h: 553 },
  { src: "f-saw", alt: "Panels coming off the automated panel saw", w: 606, h: 806 },
  { src: "f-edge", alt: "A door leaf passing through the edge-banding line", w: 835, h: 613 },
  { src: "f-wrap", alt: "A walnut-finish leaf in the wrapping machine", w: 726, h: 612 },
  { src: "f-hall", alt: "The main hall of the MegaFactory, with a stacker moving leaves", w: 684, h: 645 },
  { src: "f-line", alt: "An operator at the edge of the leaf press", w: 437, h: 806 },
];

const TEAMS: [string, string][] = [
  ["Manufacturing", "Professionals from manufacturing, construction, quality assurance and training."],
  ["Sales", "A region-wise team that has managed relationships, large and small, across industries."],
  ["WES Design", "An in-house team designing doors, frames and accessories."],
  ["Brand", "Spread across the key markets and studios of the South."],
  ["HR and training", "Bringing people in and keeping them learning, so the Wesmarc way travels with every fitter."],
];

export default function About() {
  return (
    <div className="p-entrance p-about">
      <Motion />

      <main>
        <header className="a-hero">
          <InkWord />
          <div className="wrap">
            <h1 className="rise in">German engineered.<br />Bharat made.</h1>
            <p className="rise hero-in" style={{ ["--d" as string]: "250ms" }}>Wesmarc puts the door, the frame and the hardware into one system, built with European machinery in our own factory in Bommasandra, Bengaluru.</p>
            <a className="btn rise hero-in" style={{ ["--d" as string]: "350ms" }} href="#megafactory">Inside the factory</a>
          </div>
          <Image className="a-hero-img" src={asset("/img/about/megafactory-wide.webp")} width={2000} height={583} priority sizes="100vw"
            alt="The Wesmarc MegaFactory in Bommasandra, with the Wesmarc name across its front" />
        </header>

        <section className="a-story wrap" aria-labelledby="story-h">
          <h2 id="story-h" className="sr">Our story</h2>
          <figure className="rise">
            <Image src={asset("/img/about/founder.webp")} width={1024} height={944} sizes="(max-width: 760px) 100vw, 36vw" alt="Portrait of Wesmarc's founder" />
          </figure>
          <blockquote className="rise">
            <p className="a-pull">“Another chapter in changing Indian homes.”</p>
            <p>Wesmarc Super Doors follows what my family and I did with Ashirvad CPVC pipes. This time my son, Aman Poddar, is leading the change in doors.</p>
            <footer>Founder, Wesmarc Super Doors</footer>
          </blockquote>
        </section>

        <section className="a-lead wrap" aria-labelledby="lead-h">
          <div className="a-lead-t">
            <h2 id="lead-h" className="rise">One stop for European doors.</h2>
            <p className="rise">That is the goal Aman Poddar set for Wesmarc: paperless and automated from the order to the fitting, so choosing a door takes less time and fewer people get it wrong.</p>
          </div>
          <figure className="rise">
            <Image src={asset("/img/about/aman.webp")} width={512} height={472} sizes="(max-width: 760px) 60vw, 22vw" alt="Portrait of Aman Poddar" />
            <figcaption>Aman Poddar</figcaption>
          </figure>
        </section>

        <section className="a-factory" id="megafactory" aria-labelledby="mf-h">
          <div className="wrap a-factory-t">
            <h2 id="mf-h" className="rise">2,00,000 sq ft. One line.</h2>
            <p className="rise">German-designed and robotic: every leaf is machined, edged, pressed and wrapped under one roof. Visitors are welcome.</p>
          </div>
          <LoopVideo src="/video/factory.mp4" small="/video/factory-sm.mp4" poster="/video/factory-poster.webp" label="Veneer being edged and wrapped on the automated line" />
          {/* On wide screens the line pins and slides sideways as you scroll (about.css). */}
          <div className="a-line-pin">
            <div className="a-line-stick">
              <ul className="a-line">
                {LINE.map((p, n) => (
                  <li key={p.src} className="rise" style={{ ["--d" as string]: `${(n % 3) * 70}ms` }}>
                    <Image src={asset(`/img/about/${p.src}.webp`)} width={p.w} height={p.h} sizes="(max-width: 760px) 50vw, 50vw" alt={p.alt} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="a-team wrap" aria-labelledby="team-h">
          <h2 id="team-h" className="rise">The people behind it.</h2>
          <Image className="rise" src={asset("/img/about/team.webp")} width={1800} height={705} sizes="100vw" alt="The Wesmarc team in uniform at the studio" />
          <dl>
            {TEAMS.map(([k, v], n) => (
              <div key={k} className="rise" style={{ ["--d" as string]: `${n * 60}ms` }}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </section>

        <section className="visit" id="visit" aria-labelledby="visit-h">
          <div className="grid">
            <h2 id="visit-h">See it being made.</h2>
            <p className="lead">Write to us to arrange a visit to the MegaFactory. We will walk you down the line, from raw board to a finished door.</p>
            <div className="act"><a className="btn" href="mailto:director@wesmarcdoors.com?subject=Factory%20visit">Arrange a factory visit</a></div>
            <ul className="cities">
              <li><b>MegaFactory</b><span>Bommasandra Industrial Area, Bengaluru</span></li>
              <li><b>Write</b><span>director@wesmarcdoors.com</span></li>
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
