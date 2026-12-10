import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Logo from "@/components/Logo";
import FinishesExplorer from "@/components/FinishesExplorer";
import Motion from "@/components/Motion";
import { asset } from "@/lib/asset";
import "../entrance.css";
import "./finishes.css";

export const metadata: Metadata = {
  title: "Finishes",
  description: "Sixteen Wesmarc finishes: eight CPL veneers for Premium and Optimum doors and eight Thermo Decor foils for the Universal series.",
};

// Reuses the Entrance page's nav, visit and footer styles through .p-entrance; page-specific parts use f-* classes.
export default function Finishes() {
  return (
    <div className="p-entrance p-finishes">
      <Motion />
      <nav className="nav" aria-label="Main">
        <Logo />
        <ul>
          <li><Link href="/doors/">Doors</Link></li>
          <li><Link href="/finishes/" aria-current="page">Finishes</Link></li>
          <li><Link href="/frames/">Frames</Link></li>
          <li><Link href="/technology/">Technology</Link></li>
          <li><Link href="/studios/">Studios</Link></li>
          <li><Link href="/contact/">Enquire</Link></li>
        </ul>
      </nav>

      <main>
        <header className="f-hero wrap">
          <h1 className="rise in">Sixteen finishes</h1>
          <div className="f-hero-side rise hero-in" style={{ ["--d" as string]: "250ms" }}>
            <p>Pick one to see it on a door. Every finish is factory-applied, edge to edge, and matched on the frame.</p>
          </div>
        </header>

        <div className="wrap"><FinishesExplorer /></div>

        <section className="f-room" aria-labelledby="room-h">
          <Image src={asset("/img/finishes/room-amber-lux-rose-wood-1.webp")} width={1600} height={900} sizes="100vw"
            alt="A Universal door in Amber Lux Rosewood in a living room with a wood-panelled wall" />
          <div className="f-room-t wrap">
            <h2 id="room-h" className="rise">Amber Lux, at home.</h2>
            <p className="rise" style={{ ["--d" as string]: "80ms" }}>The warmest of the new TDF decors, on a Universal door in a living room.</p>
          </div>
        </section>

        <section className="visit" id="visit" aria-labelledby="visit-h">
          <div className="grid">
            <h2 id="visit-h">Hold them in your hand.</h2>
            <p className="lead">Swatches never show grain the way a full door does. Every Delight Studio has all sixteen finishes on full-size doors.</p>
            <div className="act"><a className="btn" href="mailto:namaste@wesmarcdoors.com?subject=Studio%20visit%3A%20finishes">Book a studio visit</a></div>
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
