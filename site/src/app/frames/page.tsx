import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Motion from "@/components/Motion";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import WallSlider from "@/components/WallSlider";
import { asset } from "@/lib/asset";
import "../entrance.css";
import "../home.css";
import "./frames.css";

export const metadata: Metadata = {
  title: "Wall-wrap frame",
  description: "The Wesmarc wall-wrap adjustable frame: wraps walls from 80 to 280 mm on three sides, mitred at 45°, sealed at the base, fitted in about an hour.",
};

// Copy from Wesmarc's /wall-wrap/ page and the 2026 trifold (Wesmarc vs generics).
const FACTS: [string, string][] = [
  ["80 – 280 mm", "Wraps three sides of the wall, adjusting to the thickness you have."],
  ["45°", "Mitre joints at the corners, wrapped in CPL with PUR glue. No visible seam."],
  ["1 + 2", "One jamb and two 60 mm architraves, in all-weather engineered laminated wood."],
  ["0", "Water gets in at the base: a sealant under the frame stops it."],
];

const VS: [string, string, string][] = [
  ["Fit", "Adjusts to the wall, up to +15 mm", "Fixed size; uneven walls need packing"],
  ["Corners", "45° mitre, CPL-wrapped", "Butt joints, painted, gaps show"],
  ["Material", "Engineered laminated wood, BWP grade", "Solid or low-grade wood that moves"],
  ["Fixing", "Hidden anchors, water-sealed", "Visible bolts, no sealant"],
  ["Seal", "Co-extruded acoustic seal, matched to the decor", "None, or a plain rubber strip"],
];

export default function Frames() {
  return (
    <div className="p-entrance p-frames">
      <Motion />
      <SiteNav current="/frames/" />

      <main>
        <header className="fr-hero wrap">
          <div className="fr-hero-t">
            <h1 className="rise in">The frame wraps the wall.</h1>
            <p className="rise hero-in" style={{ ["--d" as string]: "250ms" }}>Every Wesmarc door hangs in the same adjustable frame. It closes over the wall on both sides, so there is no gap to fill, paint or hide.</p>
            <a className="btn rise hero-in" style={{ ["--d" as string]: "350ms" }} href="#film">Watch it go in</a>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="fr-door rise hero-in" src={asset("/img/doors/frame-stained-walnut.webp")} width={408} height={1000} fetchPriority="high"
            alt="The wall-wrap frame in Stained Walnut, standing empty" />
        </header>

        <section className="fr-facts wrap" aria-labelledby="facts-h">
          <h2 id="facts-h" className="rise">Built like the door.</h2>
          <figure className="rise">
            <Image src={asset("/img/entrance/c4-architrave.webp")} width={1200} height={1500} sizes="(max-width: 760px) 100vw, 40vw"
              alt="Corner of the wall-wrap architrave, mitred at 45 degrees" />
          </figure>
          <dl>
            {FACTS.map(([k, v], n) => (
              <div key={k} className="rise" style={{ ["--d" as string]: `${n * 70}ms` }}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </section>

        <section className="fr-range wrap" aria-labelledby="range-h">
          <h2 id="range-h" className="rise">The frame takes the finish too.</h2>
          <ul>
            {["Stained Walnut", "Natural Walnut", "Dark Oak", "Natural Oak", "Natural Eucalyptus", "White Ash"].map((f, n) => (
              <li key={f} className="rise" style={{ ["--d" as string]: `${n * 60}ms` }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(`/img/doors/frame-${f.toLowerCase().replace(/ /g, "-")}.webp`)} width={408} height={1000} loading="lazy" alt={`The frame in ${f}`} />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="wall" id="wall" aria-labelledby="wall-h">
          <div className="grid">
            <h2 id="wall-h" className="rise">How thick is your wall?</h2>
            <WallSlider />
          </div>
        </section>

        <section className="fr-film" id="film" aria-labelledby="film-h">
          <div className="wrap">
            <h2 id="film-h" className="rise">Fitted in about an hour.</h2>
            <p className="rise">The frame snaps together, the hinges go on, the door is hung and set. Wesmarc-trained fitters, no dust.</p>
          </div>
          <video controls preload="none" playsInline poster={asset("/video/install-poster.webp")} aria-label="Animation: installing a Wesmarc door, frame and hardware">
            <source src={asset("/video/install.mp4")} type="video/mp4" />
          </video>
        </section>

        <section className="fr-vs wrap" aria-labelledby="vs-h">
          <h2 id="vs-h" className="rise">Against a block frame.</h2>
          <table className="rise">
            <thead><tr><th scope="col"><span className="sr">Point</span></th><th scope="col">Wesmarc wall-wrap</th><th scope="col">Typical block frame</th></tr></thead>
            <tbody>
              {VS.map(([k, w, g]) => <tr key={k}><th scope="row">{k}</th><td>{w}</td><td>{g}</td></tr>)}
            </tbody>
          </table>
          <p className="fr-more rise"><Link className="link" href="/doors/">See the doors that hang in it</Link></p>
        </section>

        <section className="visit" id="visit" aria-labelledby="visit-h">
          <div className="grid">
            <h2 id="visit-h">Bring your wall.</h2>
            <p className="lead">Tell us your wall thickness and opening. We will show you the frame for it, in the finish you want.</p>
            <div className="act"><a className="btn" href="mailto:namaste@wesmarcdoors.com?subject=Wall-wrap%20frame%20enquiry">Send us your sizes</a></div>
            <ul className="cities">
              <li><b>Bengaluru</b><span>Wesmarc House, 100 Feet Road, Indiranagar</span></li>
              <li><b>Hyderabad</b><span>Sri Mahaan Heights, Road No. 12, Banjara Hills</span></li>
              <li><b>Chennai</b><span>Pantheon Road, Egmore</span></li>
              <li><b>Pune</b><span>Kushal Wall Street, FC Road, Shivajinagar</span></li>
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
