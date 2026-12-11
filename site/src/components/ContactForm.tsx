"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

const EMAIL = "namaste@wesmarcdoors.com";
const WHATSAPP = "919880918981";
const TOPICS = ["Doors for my home", "A building project", "Becoming a partner", "Something else"];

/** The site is static, so the form hands the message to the visitor's own email or WhatsApp, filled in. */
export default function ContactForm() {
  const [via, setVia] = useState<"email" | "whatsapp">("whatsapp");
  // ?message= pre-fills the message (the door counter on /projects/ sends its list this way).
  const msg = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const m = new URLSearchParams(window.location.search).get("message");
    if (m && msg.current && !msg.current.value) msg.current.value = m.slice(0, 1000);
  }, []);

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const topic = get("topic");
    const text = [`${topic}`, "", get("message"), "", `Name: ${get("name")}`, `Phone: ${get("phone")}`, `City: ${get("city")}`].join("\n");
    window.location.href = via === "email"
      ? `mailto:${EMAIL}?subject=${encodeURIComponent(`${topic}: ${get("name")}`)}&body=${encodeURIComponent(text)}`
      : `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  };

  return (
    <form className="cf" onSubmit={send}>
      <label><span>Name</span><input name="name" autoComplete="name" required /></label>
      <label><span>Phone</span><input name="phone" type="tel" autoComplete="tel" inputMode="tel" required pattern="[0-9+ ()-]{8,}" /></label>
      <label><span>City</span><input name="city" autoComplete="address-level2" /></label>
      <label><span>About</span>
        <select name="topic" defaultValue={TOPICS[0]}>{TOPICS.map((t) => <option key={t}>{t}</option>)}</select>
      </label>
      <label className="cf-wide"><span>Message</span><textarea ref={msg} name="message" rows={4} placeholder="Openings, sizes, finishes, a date to visit…" /></label>
      <fieldset className="cf-wide">
        <legend>Send it by</legend>
        <label className="cf-radio"><input type="radio" name="via" checked={via === "whatsapp"} onChange={() => setVia("whatsapp")} /> WhatsApp</label>
        <label className="cf-radio"><input type="radio" name="via" checked={via === "email"} onChange={() => setVia("email")} /> Email</label>
      </fieldset>
      <div className="cf-wide cf-act">
        <button className="btn" type="submit">{via === "email" ? "Open my email" : "Open WhatsApp"}</button>
        <p>Your message opens in {via === "email" ? "your email app" : "WhatsApp"}, filled in. Nothing is sent until you press send there.</p>
      </div>
    </form>
  );
}
