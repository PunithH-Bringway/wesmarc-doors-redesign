"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "@/components/Logo";

// The bar shows the product pages; the menu shows every page.
const BAR = [["/doors/", "Doors"], ["/finishes/", "Finishes"], ["/frames/", "Frames"], ["/technology/", "Technology"], ["/studios/", "Studios"]] as const;
const ALL = [
  ["/doors/", "Doors"], ["/finishes/", "Finishes"], ["/frames/", "Frames"], ["/technology/", "Technology"], ["/projects/", "Rooms"],
  ["/studios/", "Studios"], ["/partners/", "Partners"], ["/about/", "About"], ["/careers/", "Careers"], ["/contact/", "Contact"],
] as const;

/** One navigation for the whole site, mounted once in the root layout so it never re-renders between pages. */
export default function SiteNav() {
  const path = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState<"top" | "solid" | "hidden">("top");
  const here = (href: string) => (path === href || (href !== "/" && path.startsWith(href)) ? "page" : undefined);

  // Tint the bar once the page moves; tuck it away while reading down, bring it back on any scroll up.
  useEffect(() => {
    let last = scrollY;
    const on = () => {
      const y = scrollY;
      setState(y < 40 ? "top" : y > last && y > 400 ? "hidden" : "solid");
      last = y;
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  // Close the menu when a link in it lands on a new page.
  useEffect(() => { menu.current?.close(); }, [path]);

  return (
    <>
      <nav className="site-nav" data-state={state} aria-label="Main">
        <Logo />
        <ul>
          {BAR.map(([href, label]) => <li key={href}><Link href={href} aria-current={here(href)}>{label}</Link></li>)}
          <li><Link className="site-nav-cta" href="/contact/" aria-current={here("/contact/")}>Enquire</Link></li>
        </ul>
        <button type="button" className="site-nav-menu" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
          Menu<span aria-hidden="true" />
        </button>
      </nav>

      <dialog ref={menu} className="site-menu" aria-label="All pages">
        <div className="site-menu-top">
          <Logo white />
          <button type="button" className="site-nav-menu" onClick={() => menu.current?.close()} autoFocus>Close</button>
        </div>
        <ol>
          {ALL.map(([href, label], n) => (
            <li key={href} style={{ ["--i" as string]: n }}>
              <Link href={href} aria-current={here(href)} onClick={() => menu.current?.close()}>{label}</Link>
            </li>
          ))}
        </ol>
        <div className="site-menu-foot">
          <a href="tel:+919880918981">+91 98809 18981</a>
          <a href="mailto:namaste@wesmarcdoors.com">namaste@wesmarcdoors.com</a>
        </div>
      </dialog>
    </>
  );
}
