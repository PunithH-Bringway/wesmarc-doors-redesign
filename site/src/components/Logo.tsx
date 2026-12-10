import Link from "next/link";
import { asset } from "@/lib/asset";

/** Wesmarc's horizontal logo, rebuilt at 3x from their 512px brand icon (see docs/live-site-changes-dec-2026.md). */
export default function Logo({ white = false }: { white?: boolean }) {
  return (
    <Link className="mark" href="/" aria-label="Wesmarc Super Doors, home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(`/img/wesmarc-logo${white ? "-white" : ""}.webp`)} width={516} height={150} alt="" fetchPriority="high" />
    </Link>
  );
}
