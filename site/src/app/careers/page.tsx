import type { Metadata } from "next";
import Image from "next/image";
import LoopVideo from "@/components/LoopVideo";
import Motion from "@/components/Motion";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import { asset } from "@/lib/asset";
import "../entrance.css";
import "./careers.css";

export const metadata: Metadata = {
  title: "Careers",
  description: "Work at Wesmarc Super Doors: sales, marketing, finance, operations, customer support, design and R&D. Send your resume to careers@wesmarcdoors.com.",
};

// Areas and address from Wesmarc's /careers/ page (Dec 2026). They list no specific openings, so neither does this page.
const AREAS = ["Sales", "Marketing", "Finance", "Operations", "Customer support", "Design", "R&D"];
const apply = (area?: string) => `mailto:careers@wesmarcdoors.com?subject=${encodeURIComponent(area ? `Application: ${area}` : "Application")}`;

const PLACES = [
  { h: "The MegaFactory", t: "Bommasandra, Bengaluru. Machining, pressing, edging and wrapping on one automated line.", img: "/img/careers/operator.webp", w: 1000, h2: 1400, alt: "An operator at the controls of a machine on the factory floor" },
  { h: "The office", t: "Wesmarc House, Indiranagar. Sales, marketing, finance and design, under one roof with a studio.", img: "/img/careers/office.webp", w: 1170, h2: 896, alt: "Two colleagues at a desk in the Wesmarc office, under the Wesmarc logo" },
];

export default function Careers() {
  return (
    <div className="p-entrance p-careers">
      <Motion />
      <SiteNav />

      <main>
        <header className="ca-hero wrap">
          <div>
            <h1 className="rise in">Build the door with us.</h1>
            <p className="rise hero-in" style={{ ["--d" as string]: "250ms" }}>Wesmarc is growing fast and looking for hardworking, committed people who want to change how India buys doors.</p>
            <a className="btn rise hero-in" style={{ ["--d" as string]: "350ms" }} href={apply()}>Send your resume</a>
          </div>
          <Image className="rise hero-in" src={asset("/img/about/team.webp")} width={1800} height={705} priority sizes="(max-width: 760px) 100vw, 45vw"
            alt="The Wesmarc team in uniform at the studio" />
        </header>

        <section className="ca-areas wrap" aria-labelledby="areas-h">
          <h2 id="areas-h" className="rise">Where you could fit.</h2>
          <ul>
            {AREAS.map((a, n) => (
              <li key={a} className="rise" style={{ ["--d" as string]: `${n * 50}ms` }}>
                <a href={apply(a)}><span>{a}</span><span aria-hidden="true">→</span></a>
              </li>
            ))}
          </ul>
          <p className="ca-note rise">Do not see your field? Write anyway. We hire for what you can do.</p>
        </section>

        <section className="ca-film" aria-labelledby="film-h">
          <LoopVideo src="/video/factory.mp4" small="/video/factory-sm.mp4" poster="/video/factory-poster.webp" label="The automated line at the MegaFactory" />
          <div className="wrap"><h2 id="film-h" className="rise">A robotic factory, run by people.</h2></div>
        </section>

        <section className="ca-places wrap" aria-label="Where you would work">
          {PLACES.map((p) => (
            <figure key={p.h} className="rise">
              <Image src={asset(p.img)} width={p.w} height={p.h2} sizes="(max-width: 760px) 100vw, 50vw" alt={p.alt} />
              <figcaption><b>{p.h}</b>{p.t}</figcaption>
            </figure>
          ))}
        </section>

        <section className="visit" id="visit" aria-labelledby="visit-h">
          <div className="grid">
            <h2 id="visit-h">Send your resume.</h2>
            <p className="lead">Tell us the area you want to work in and what you have done. Our team will reach out to you.</p>
            <div className="act"><a className="btn" href={apply()}>careers@wesmarcdoors.com</a></div>
            <ul className="cities">
              <li><b>Office</b><span>Wesmarc House, 100 Feet Road, Indiranagar</span></li>
              <li><b>Factory</b><span>Bommasandra Industrial Area, Bengaluru</span></li>
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
