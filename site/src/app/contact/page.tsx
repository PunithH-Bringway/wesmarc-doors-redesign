import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Motion from "@/components/Motion";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import { asset } from "@/lib/asset";
import "../entrance.css";
import "./contact.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to a Wesmarc door expert: call or WhatsApp +91 98809 18981, write to namaste@wesmarcdoors.com, or visit a studio.",
};

// Contact details from Wesmarc's site (Partners and About pages, Dec 2026).
const WAYS = [
  { k: "Call", v: "+91 98809 18981", href: "tel:+919880918981" },
  { k: "WhatsApp", v: "+91 98809 18981", href: "https://wa.me/919880918981" },
  { k: "Email", v: "namaste@wesmarcdoors.com", href: "mailto:namaste@wesmarcdoors.com" },
  { k: "Factory visits", v: "director@wesmarcdoors.com", href: "mailto:director@wesmarcdoors.com?subject=Factory%20visit" },
];

export default function Contact() {
  return (
    <div className="p-entrance p-contact">
      <Motion />
      <SiteNav />

      <main>
        <header className="ct-hero wrap">
          <div>
          <h1 className="rise in">Talk to a door expert.</h1>
          <a className="btn rise hero-in" style={{ ["--d" as string]: "150ms" }} href="#enquire">Write to us</a>
          <ul className="ct-ways">
            {WAYS.map((w, n) => (
              <li key={w.k} className="rise hero-in" style={{ ["--d" as string]: `${200 + n * 70}ms` }}>
                <span>{w.k}</span><a href={w.href}>{w.v}</a>
              </li>
            ))}
          </ul>
          </div>
          <Image className="rise hero-in" src={asset("/img/studios/bengaluru-2.webp")} width={1600} height={1200} priority sizes="(max-width: 760px) 100vw, 36vw"
            alt="A Wesmarc door in light oak on display at the Bengaluru studio" />
        </header>

        <section className="ct-form" id="enquire" aria-labelledby="form-h"><div className="wrap">
          <div className="ct-form-t">
            <h2 id="form-h" className="rise">Tell us about your doors.</h2>
            <p className="rise">A consultant replies within a day, usually with a call. For a building, add the number of doors and we will send a schedule.</p>
            <Image className="rise" src={asset("/img/projects/entrance.webp")} width={1600} height={1600} sizes="(max-width: 760px) 100vw, 38vw"
              alt="A contemporary Wesmarc entrance door in a combination finish" />
          </div>
          <div className="rise"><ContactForm /></div>
        </div></section>

        <section className="ct-more wrap" aria-label="Other ways to see the doors">
          <Link className="rise" href="/studios/">
            <Image src={asset("/img/studios/bengaluru-1.webp")} width={1600} height={1200} sizes="(max-width: 760px) 100vw, 50vw" alt="" />
            <b>Visit a Delight Studio</b><span>Bengaluru, Hyderabad, Chennai, Pune</span>
          </Link>
          <Link className="rise" style={{ ["--d" as string]: "80ms" }} href="/partners/">
            <Image src={asset("/img/studios/bengaluru-3.webp")} width={1600} height={1200} sizes="(max-width: 760px) 100vw, 50vw" alt="" />
            <b>Find a partner showroom</b><span>46 showrooms in 8 cities</span>
          </Link>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
