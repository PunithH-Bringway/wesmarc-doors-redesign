import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Motion from "@/components/Motion";
import PartnerFinder from "@/components/PartnerFinder";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import { asset } from "@/lib/asset";
import { CITIES } from "@/lib/partners";
import "../entrance.css";
import "./partners.css";

// Same cut-outs and sizes as the Doors page.
const DOORS: [string, string, string, number, number][] = [
  ["entrance", "Entrance", "entrance-natural-oak", 380, 810],
  ["interior", "Interior", "interior-dark-oak", 348, 838],
  ["glass", "Glass", "glass-natural-oak", 408, 1000],
  ["frame", "Frame", "frame-dark-oak", 408, 1000],
];

const COUNT = CITIES.reduce((n, c) => n + c.partners.length, 0);

export const metadata: Metadata = {
  title: "Partners",
  description: `Find a Wesmarc partner showroom: ${COUNT} showrooms in ${CITIES.length} cities across South India and Punjab.`,
};

export default function Partners() {
  return (
    <div className="p-entrance p-partners">
      <Motion />
      <SiteNav />

      <main>
        <header className="pa-hero wrap">
          <div>
            <h1 className="rise in">Near you.</h1>
            <p className="rise hero-in" style={{ ["--d" as string]: "250ms" }}>{COUNT} partner showrooms in {CITIES.length} cities carry Wesmarc doors. Pick your city, then come and see, touch and open one.</p>
            <a className="btn rise hero-in" style={{ ["--d" as string]: "350ms" }} href="#find">Find a showroom</a>
          </div>
          <Image className="rise hero-in" src={asset("/img/studios/bengaluru-2.webp")} width={1600} height={1200} priority sizes="(max-width: 760px) 100vw, 42vw"
            alt="A Wesmarc door in light oak on display beside a red bay" />
        </header>

        <section className="pa-pics" aria-label="What a Wesmarc showroom looks like">
          <Image className="rise" src={asset("/img/studios/bengaluru-1.webp")} width={1600} height={1200} sizes="(max-width: 760px) 100vw, 50vw" alt="Full-size Wesmarc doors on stands under a slatted ceiling" />
          <Image className="rise" style={{ ["--d" as string]: "80ms" }} src={asset("/img/studios/bengaluru-3.webp")} width={1600} height={1200} sizes="(max-width: 760px) 100vw, 50vw" alt="A corridor of doors on display, lit red on one side" />
        </section>

        <section className="pa-range wrap" aria-labelledby="range-h">
          <h2 id="range-h" className="rise">Every showroom hangs the full range.</h2>
          <ul>
            {DOORS.map(([id, name, img, w, h], n) => (
              <li key={id} className="rise" style={{ ["--d" as string]: `${n * 80}ms` }}>
                <Link href={`/doors/#${id}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(`/img/doors/${img}.webp`)} width={w} height={h} loading="lazy" alt="" />
                  <span>{name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="pa-find wrap" id="find" aria-labelledby="find-h">
          <h2 id="find-h" className="rise">Partner showrooms</h2>
          <PartnerFinder />
        </section>

        <section className="visit" id="visit" aria-labelledby="visit-h">
          <div className="grid">
            <h2 id="visit-h">None nearby?</h2>
            <p className="lead">Call or write to us. We will send the samples, or meet you at one of our own Delight Studios.</p>
            <div className="act"><a className="btn" href="tel:+919880918981">Call +91 98809 18981</a></div>
            <ul className="cities">
              <li><b>Write</b><span>namaste@wesmarcdoors.com</span></li>
              <li><b>Studios</b><span><Link href="/studios/">Bengaluru, Hyderabad, Chennai, Pune</Link></span></li>
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
