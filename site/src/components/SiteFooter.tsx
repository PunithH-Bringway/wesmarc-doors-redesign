import Link from "next/link";

/** Footer for the inner pages; styles come from entrance.css (.p-entrance footer). */
export default function SiteFooter() {
  return (
    <footer>
      <div className="row">
        <span>© 2026 Wesmarc Doors Technik Pvt Ltd</span>
        <span><Link href="/about/">About Wesmarc</Link> · <Link href="/projects/">Rooms</Link> · <Link href="/careers/">Careers</Link> · <a href="https://www.instagram.com/wesmarcsuperdoors/">Instagram</a> · <a href="https://www.linkedin.com/company/wesmarcdoors/">LinkedIn</a> · <a href="https://www.youtube.com/@wesmarcsuperdoors">YouTube</a></span>
      </div>
      <div className="big" aria-hidden="true">WESMARC</div>
    </footer>
  );
}
