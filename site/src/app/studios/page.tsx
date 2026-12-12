import type { Metadata } from "next";
import Image from "next/image";
import Motion from "@/components/Motion";
import OpenNow from "@/components/OpenNow";
import SiteFooter from "@/components/SiteFooter";
import StudioRoom from "@/components/StudioRoom";
import { asset } from "@/lib/asset";
import "../entrance.css";
import "./studios.css";

export const metadata: Metadata = {
  title: "Studios",
  description: "Visit a Wesmarc Delight Studio in Bengaluru, Hyderabad, Chennai or Pune, or the MegaFactory in Bommasandra. Every door, every finish, full size.",
};

// Addresses from Wesmarc's /studio/ page (Dec 2026). Chennai's full address is not on that page yet.
const STUDIOS = [
  { city: "Bengaluru", name: "Delight Studio", addr: "Wesmarc House, #2023, 2nd Floor, 100 Feet Road, Indiranagar, Bengaluru 560038" },
  { city: "Hyderabad", name: "Delight Studio", addr: "3rd Floor, Sri Mahaan Heights, 286/A, Road No. 12, MLA Colony, Banjara Hills, Hyderabad 500034" },
  { city: "Chennai", name: "Delight Studio", addr: "Pantheon Road, Egmore, Chennai" },
  { city: "Pune", name: "Delight Studio", addr: "#906, 9th Floor, Kushal Wall Street, 576/4 Ferguson College Road, Shivajinagar, Pune 411004" },
  { city: "Bengaluru", name: "MegaFactory Studio", addr: "#61/B1, 61/B2, 61/C, Bommasandra Industrial Area, Bengaluru 560099" },
];
const maps = (a: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Wesmarc ${a}`)}`;

export default function Studios() {
  return (
    <div className="p-entrance p-studios">
      <Motion />

      <main>
        <header className="st-hero">
          <div className="wrap st-hero-t">
            <h1 className="rise in">Come and open one.</h1>
            <p className="rise hero-in" style={{ ["--d" as string]: "250ms" }}>A photograph cannot show you how a 45 mm door closes. Our studios hang every door in every finish, full size, in real frames.</p>
            <a className="btn rise hero-in" style={{ ["--d" as string]: "350ms" }} href="#visit">Book a visit</a>
          </div>
          <Image className="st-hero-img" src={asset("/img/studios/bengaluru-1.webp")} width={1600} height={1200} priority sizes="100vw"
            alt="Inside the Delight Studio in Bengaluru: full-size doors on stands under black slatted ceilings" />
        </header>

        <section className="st-list wrap" aria-labelledby="list-h">
          <h2 id="list-h" className="rise">Five places to visit.</h2>
          <ol>
            {STUDIOS.map((s) => (
              <li key={s.addr} className="rise">
                <h3>{s.city}</h3>
                <p className="st-kind">{s.name}</p>
                {s.name === "Delight Studio" ? <OpenNow /> : <p className="open-now">Visits by appointment</p>}
                <p>{s.addr}</p>
                <a className="link" href={maps(s.addr)} target="_blank" rel="noopener">Open in Maps</a>
              </li>
            ))}
          </ol>
        </section>

        <section className="st-room wrap" aria-labelledby="room-h">
          <h2 id="room-h" className="rise">Walk round the room.</h2>
          <p className="st-room-lead rise">Every Delight Studio has all four doors hung in real frames, in every finish. Here is one wall for each.</p>
          <StudioRoom />
        </section>

        <section className="st-pics" aria-label="Inside the Bengaluru studio and the MegaFactory">
          <Image className="rise" src={asset("/img/studios/bengaluru-2.webp")} width={1600} height={1200} sizes="(max-width: 760px) 100vw, 50vw"
            alt="A Wesmarc door in light oak beside a red display bay" />
          <Image className="rise" src={asset("/img/studios/bengaluru-3.webp")} width={1600} height={1200} sizes="(max-width: 760px) 100vw, 50vw"
            alt="A corridor of doors on display, with red-lit bays on the right" />
          <figure className="rise">
            <Image src={asset("/img/studios/megafactory.webp")} width={2048} height={597} sizes="100vw"
              alt="The Wesmarc MegaFactory building in Bommasandra, Bengaluru" />
            <figcaption>The MegaFactory, Bommasandra. 2,00,000 sq ft, open for visits.</figcaption>
          </figure>
        </section>

        <section className="visit" id="visit" aria-labelledby="visit-h">
          <div className="grid">
            <h2 id="visit-h">Tell us when.</h2>
            <p className="lead">Write to us with the city and a day that suits you. A Wesmarc consultant will meet you at the studio and walk you through every door.</p>
            <div className="act"><a className="btn" href="mailto:namaste@wesmarcdoors.com?subject=Studio%20visit">Book a studio visit</a></div>
            <ul className="cities">
              <li><b>Write</b><span>namaste@wesmarcdoors.com</span></li>
              <li><b>Call</b><span>9880 918 981</span></li>
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
