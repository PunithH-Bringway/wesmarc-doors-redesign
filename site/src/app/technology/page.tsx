import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Motion from "@/components/Motion";
import SiteFooter from "@/components/SiteFooter";
import LockDemo from "@/components/LockDemo";
import QuietDoor from "@/components/QuietDoor";
import TechIndex from "@/components/TechIndex";
import { asset } from "@/lib/asset";
import "../entrance.css";
import "./technology.css";

export const metadata: Metadata = {
  title: "Technology",
  description: "The nine technologies inside every Wesmarc door: WES.Flex frame, Aqua Protect, Pure Quiet Comfort, Impossible Theft Technology, fire resistance and more.",
};

// Claims from Wesmarc's /technology/ page (Dec 2026); photos are Wesmarc's own product shots.
// The frame range uses 80–280 mm to match the rest of the site until Wesmarc confirms 280 vs 405 (docs/spec-sheet.md).
const TECH = [
  { id: "wes-flex", name: "WES.Flex™ frame", claim: "One frame for any wall.", img: "/img/entrance/c4-architrave.webp", w: 1200, h: 1500,
    alt: "Corner of the wall-wrap architrave, mitred at 45 degrees",
    points: ["Wraps the wall from 80 to 280 mm, on a running wall or a flat one.", "Covers the full wall thickness, hiding uneven edges and cladding.", "3D adjustable hinges set the door true without special skills."] },
  { id: "aqua", name: "Aqua Protect™", claim: "Water stays outside the door.", img: "/img/tech/water.webp", w: 466, h: 800,
    alt: "The rebated edge of a Wesmarc door leaf, sealed all round",
    points: ["SS-304 hardware that does not corrode.", "Hydro Guard: an SS-304 sleeve on the bottom edge of the leaf.", "Twin water sealants and a PVC spacer at the base of the frame."] },
  { id: "quiet", name: "Pure Quiet Comfort™", claim: "Up to 45–50 dB quieter.", img: "/img/tech/quiet.webp", w: 466, h: 800,
    alt: "A thick Wesmarc door leaf with its handle and seal",
    points: ["40, 42 and 45 mm leaves with a dense infill.", "A threshold seal plus a co-extruded seal all round the frame.", "Every 3 dB less is half the noise; a sealed 45 mm door takes away 45–50 dB."] },
  { id: "theft", name: "Impossible Theft Technology™", claim: "Five points hold the door.", img: "/img/tech/theft.webp", w: 466, h: 800,
    alt: "Hidden security bolts along the edge of a Wesmarc door",
    points: ["A five-point locking system that resists tampering and forced entry.", "Hidden anchoring: stronger, and nothing on show.", "EN-rated mortise lock and stainless-steel striker plates, fitted at the factory."] },
  { id: "fire", name: "Fire, heat and smoke", claim: "30 minutes against fire.", img: "/img/tech/fire.webp", w: 466, h: 800,
    alt: "A door leaf cut away to show the aluminium sheet inside its core",
    points: ["Reinforced cores with aluminium sheets and airtight seals.", "EN-certified locks and heavy-duty hinges.", "Threshold and fire seals on every side keep heat and smoke back."] },
  { id: "access", name: "Accessibility", claim: "Wide, level, easy to open.", img: "/img/tech/access.webp", w: 466, h: 800,
    alt: "A wide white double door beside a Wesmarc consultant",
    points: ["A 180° swing for the widest clear opening.", "A low-profile threshold that a wheelchair rolls over.", "Heights from 1975 to 3000 mm, widths from 750 to 2350 mm, single or double."] },
  { id: "install", name: "Installation", claim: "Fitted in 60 minutes.", img: "/img/tech/install.webp", w: 466, h: 799,
    alt: "A 3D adjustable hinge on a Wesmarc door",
    points: ["No dust, no noise, no breaking the wall.", "Basic tools only; no special skills needed.", "Adjusts on site for height, width and wall thickness."] },
  { id: "climate", name: "Climate and weather", claim: "Square in every season.", img: "/img/tech/climate.webp", w: 466, h: 800,
    alt: "A 45 mm thick Wesmarc door leaf with its handle, edge on",
    points: ["Engineered laminated wood and treated timber that do not swell or warp.", "Wider stiles, a tubular core and HDHMR decks.", "A silicone seal and PVC spacer round the frame."] },
  { id: "termite", name: "Termite and borer", claim: "Nothing for them to eat.", img: "/img/tech/termite.webp", w: 466, h: 800,
    alt: "CPL veneer samples in several wood decors",
    points: ["PVC edge banding and CPL veneer close every face.", "PUR adhesive that resists moisture and pests.", "Silicone at the frame-to-floor and frame-to-wall gaps blocks the way in."] },
];

export default function Technology() {
  return (
    <div className="p-entrance p-tech">
      <Motion />

      <main>
        <header className="t-hero wrap">
          <div>
            <h1 className="rise in">Nine technologies.</h1>
            <p className="rise hero-in" style={{ ["--d" as string]: "250ms" }}>Stylish, safe, smart and strong. Every Wesmarc door carries all nine of these, whichever finish you choose.</p>
            <a className="btn rise hero-in" style={{ ["--d" as string]: "350ms" }} href="#wes-flex">Start with the frame</a>
          </div>
          <Image className="rise hero-in" src={asset("/img/entrance/c1-lock.webp")} width={1200} height={1500} priority sizes="(max-width: 760px) 100vw, 40vw"
            alt="Mortise lock, euro cylinder and steel striker on the edge of a walnut door" />
        </header>

        <div className="t-body wrap">
          <TechIndex items={TECH.map(({ id, name }) => ({ id, name }))} />
          {/* Wide screens: one sticky picture that wipes to each technology as it is read (TechIndex marks .on). The list's own pictures show elsewhere. */}
          <div className="t-stage" aria-hidden="true">
            {TECH.map((t, n) => (
              <Image key={t.id} data-id={t.id} className={n === 0 ? "on" : undefined} src={asset(t.img)} width={t.w} height={t.h} sizes="34vw" alt="" />
            ))}
          </div>
          <div className="t-list">
            {TECH.map((t) => (
              <article key={t.id} id={t.id} className="t-item" aria-labelledby={`${t.id}-h`}>
                <Image className="rise" src={asset(t.img)} width={t.w} height={t.h} sizes="(max-width: 760px) 100vw, 26vw" alt={t.alt} />
                <div>
                  <h2 id={`${t.id}-h`} className="rise">{t.claim}</h2>
                  <p className="t-name rise">{t.name}</p>
                  <ul>
                    {t.points.map((p, n) => <li key={p} className="rise" style={{ ["--d" as string]: `${n * 70}ms` }}>{p}</li>)}
                  </ul>
                  {/* Try it: hear the seals, turn the lock. */}
                  {t.id === "quiet" && <QuietDoor />}
                  {t.id === "theft" && <LockDemo />}
                </div>
              </article>
            ))}
          </div>
        </div>

        <section className="visit" id="visit" aria-labelledby="visit-h">
          <div className="grid">
            <h2 id="visit-h">Test it yourself.</h2>
            <p className="lead">Lock it, slam it, listen through it. Every Delight Studio has working doors you can try, and the MegaFactory shows how they are made.</p>
            <div className="act"><Link className="btn" href="/studios/">Find a studio</Link></div>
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
