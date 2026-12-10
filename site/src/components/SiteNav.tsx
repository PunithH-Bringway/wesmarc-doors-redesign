import Link from "next/link";
import Logo from "@/components/Logo";

const LINKS = [["/doors/", "Doors"], ["/finishes/", "Finishes"], ["/frames/", "Frames"], ["/technology/", "Technology"], ["/studios/", "Studios"]] as const;

/** Main navigation for the inner pages; styles come from entrance.css (.p-entrance .nav). */
export default function SiteNav({ current }: { current?: string }) {
  return (
    <nav className="nav" aria-label="Main">
      <Logo />
      <ul>
        {LINKS.map(([href, label]) => (
          <li key={href}><Link href={href} aria-current={href === current ? "page" : undefined}>{label}</Link></li>
        ))}
        <li><Link href="/contact/">Enquire</Link></li>
      </ul>
    </nav>
  );
}
