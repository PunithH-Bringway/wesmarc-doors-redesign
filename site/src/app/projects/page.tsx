import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import DoorCounter from "@/components/DoorCounter";
import DoorTunnel from "@/components/DoorTunnel";
import Motion from "@/components/Motion";
import SiteFooter from "@/components/SiteFooter";
import { asset } from "@/lib/asset";
import "../entrance.css";
import "./projects.css";

export const metadata: Metadata = {
  title: "Rooms",
  description: "Wesmarc doors in homes, hospitals, hotels, offices and theatres. Renders by Wesmarc in their own finishes.",
};

type Pic = { src: string; w: number; h: number; alt: string; cap: string };
const p = (src: string, w: number, h: number, alt: string, cap: string): Pic => ({ src, w, h, alt, cap });

// Wesmarc's own renders (published on their Gallery page, Dec 2026). Sector copy from their /application/ page.
const HOMES: Pic[] = [
  p("white-panel", 1600, 1600, "A white panelled door in a sunlit living room", "Panel door, white"),
  p("amber-lux", 1600, 2283, "A tall Amber Lux veneer door beside a child at a shelf", "Universal+ in Amber Lux"),
  p("kitchen", 1600, 1600, "A dark oak door off a black marble kitchen", "Dark Oak, flush"),
  p("tinted-glass", 1600, 2473, "A glazed door with tinted glass beside a dining table", "Victorian, tinted glass"),
  p("living-grey", 1600, 1250, "A dark door set in a grey feature wall with a contrast frame", "Contrast frame"),
  p("bedroom", 1600, 2000, "A black door with a marble inlay in a bedroom", "White Statuario inlay"),
  p("victorian", 1600, 1600, "A Victorian panel door with glass lites in a patterned room", "Victorian panel, glass"),
  p("hall", 1600, 1032, "An open dark door in an entrance hall with a coat hook", "Veneer on both faces"),
  p("nordic-birch", 1600, 900, "A pale Nordic Birch door at the end of a living room", "Nordic Birch"),
];

const SECTORS = [
  { id: "hospitals", h: "Hospitals", t: "Rooms that keep out dust, noise and water, with a door fitted in about an hour.", img: p("hospital", 1600, 1070, "Wesmarc doors along a bright hospital corridor", "Offset double doors, hospital corridor") },
  { id: "hotels", h: "Hotels and resorts", t: "European-styled doors for guest rooms and entrances, easy to fit and easy to look after.", img: p("resort", 1600, 2364, "A walnut entrance door at the top of resort steps, framed by bamboo", "Resort entrance") },
  { id: "offices", h: "Offices", t: "Designed in Germany, built in India to the same specification, for offices that look and sound right.", img: p("office", 1600, 1120, "A natural oak door between a black wall and a living green wall", "Natural Oak, office lobby") },
];

const ENTRANCE = p("entrance", 1600, 1600, "A contemporary entrance door in a combination finish, beside a window", "Entrance, combination finish");
const THEATRE = p("theatre", 2000, 625, "A theatre with rows of blue seats and an acoustic Wesmarc door in slatted wood panelling", "Acoustic door, theatre");

// The walk-through (DoorTunnel): the same 15 renders, in the same chapters as the sections below.
const WALK = [
  { id: "homes", h: "Homes", pics: [ENTRANCE, ...HOMES, p("dark-oak-glass", 1600, 900, "A dark oak door with a narrow glass lite in a white room", "Dark Oak, glass")] },
  ...SECTORS.map((s) => ({ id: s.id, h: s.h, pics: [s.img] })),
  { id: "theatres", h: "Theatres and schools", pics: [THEATRE] },
];

export default function Projects() {
  return (
    <div className="p-entrance p-projects">
      <Motion />

      <main>
        <header className="pr-hero wrap">
          <h1 className="rise in">Every room has a door.</h1>
          <p className="rise hero-in" style={{ ["--d" as string]: "250ms" }}>Homes, hospitals, hotels, offices and theatres. Here is how Wesmarc doors look in each, in the finishes you can order today.</p>
          <a className="btn rise hero-in" style={{ ["--d" as string]: "350ms" }} href="#homes">Start with homes</a>
          <Image className="pr-hero-img rise hero-in" src={asset("/img/projects/entrance.webp")} width={1600} height={1600} priority sizes="(max-width: 760px) 100vw, 42vw"
            alt={ENTRANCE.alt} />
        </header>

        <DoorTunnel chapters={WALK} />

        <section className="pr-homes" id="homes" aria-labelledby="homes-h">
          <div className="wrap pr-head">
            <h2 id="homes-h" className="rise">Homes</h2>
            <p className="rise">Entrance, bedroom, kitchen, bath. One system for every opening, matched in finish from the front door in.</p>
          </div>
          <ul className="pr-grid">
            {HOMES.map((x, n) => (
              <li key={x.src} className="rise" style={{ ["--d" as string]: `${(n % 3) * 70}ms` }}>
                <Image src={asset(`/img/projects/${x.src}.webp`)} width={x.w} height={x.h} sizes="(max-width: 760px) 100vw, 33vw" alt={x.alt} />
                <span>{x.cap}</span>
              </li>
            ))}
          </ul>
        </section>

        {SECTORS.map((s) => (
          <section key={s.id} className="pr-sector wrap" id={s.id} aria-labelledby={`${s.id}-h`}>
            <figure className="rise">
              <Image src={asset(`/img/projects/${s.img.src}.webp`)} width={s.img.w} height={s.img.h} sizes="(max-width: 760px) 100vw, 55vw" alt={s.img.alt} />
              <figcaption>{s.img.cap}</figcaption>
            </figure>
            <div>
              <h2 id={`${s.id}-h`} className="rise">{s.h}</h2>
              <p className="rise">{s.t}</p>
            </div>
          </section>
        ))}

        <section className="pr-theatre" id="theatres" aria-labelledby="theatre-h">
          <Image src={asset("/img/projects/theatre.webp")} width={2000} height={625} sizes="100vw"
            alt={THEATRE.alt} />
          <div className="wrap">
            <h2 id="theatre-h" className="rise">Theatres and schools</h2>
            <p className="rise">Acoustic doors that take 45–50 dB off the noise, for classrooms, libraries, studios and screens. <Link className="link" href="/technology/#quiet">How the quiet works</Link></p>
          </div>
        </section>

        <section className="pr-count wrap" id="count" aria-labelledby="count-h">
          <h2 id="count-h" className="rise">How many doors does your home need?</h2>
          <p className="rise">Count the rooms. We will bring the right door for each to the studio.</p>
          <DoorCounter />
        </section>

        <section className="visit" id="visit" aria-labelledby="visit-h">
          <div className="grid">
            <h2 id="visit-h">Send the plans.</h2>
            <p className="lead">Send us the drawings. We will schedule the doors floor by floor, in the finishes and ratings each room needs.</p>
            <div className="act"><a className="btn" href="mailto:namaste@wesmarcdoors.com?subject=Project%20enquiry">Send a project</a></div>
            <ul className="cities">
              <li><b>Write</b><span>namaste@wesmarcdoors.com</span></li>
              <li><b>Visit</b><span><Link href="/studios/">Find a studio</Link></span></li>
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
