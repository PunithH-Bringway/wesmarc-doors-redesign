import type { NextConfig } from "next";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

/**
 * Permanent redirects from the old WordPress URLs, read from the one source of truth: docs/redirect-map.csv.
 * URLs keep WordPress's trailing slash (trailingSlash: true), so each old URL resolves in one hop.
 */
export function oldSiteRedirects(csv: string) {
  // "/veneers" -> "/veneers/", "/partners?city=x" -> "/partners/?city=x"; anchors and queries stay after the slash.
  const slash = (p: string) => p.replace(/^([^?#]*?)\/?(?=[?#]|$)/, "$1/");
  const seen = new Set<string>();
  return csv
    .trim()
    .split("\n")
    .slice(1)
    .map((line) => line.split(","))
    .filter(([source, , status]) => status === "301" && !source.includes(":"))
    .map(([source, destination]) => ({ source: slash(source), destination: slash(destination), permanent: true }))
    .filter((r) => {
      if (r.source === r.destination || seen.has(r.source)) return false; // a loop or a duplicate (/veneers and /veneers/)
      seen.add(r.source);
      return true;
    });
}

// Set only by the GitHub Pages workflow: a plain static export under /<repo>/, for sharing previews.
// shortcut: the preview has no redirects and no image resizing; the real launch runs `next build` on a Node host.
const pagesBase = process.env.PAGES_BASE_PATH;

// Pages serves HTML with a 10-minute browser cache we cannot change, so each build gets an ID and
// public/version.json (fetched uncached by FreshCheck) tells open pages when a newer build is live.
const build = process.env.GITHUB_SHA?.slice(0, 12) ?? String(Date.now());
if (pagesBase) writeFileSync(path.join(process.cwd(), "public", "version.json"), JSON.stringify({ build }));

const nextConfig: NextConfig = {
  trailingSlash: true,   // match the old site, so all 231 /blogs/<slug>/ URLs stay byte-identical
  ...(pagesBase
    ? {
        output: "export",
        basePath: pagesBase,
        images: { unoptimized: true },
        env: { NEXT_PUBLIC_BASE_PATH: pagesBase, NEXT_PUBLIC_BUILD: build },
      }
    : {
        cacheComponents: true,
        partialPrefetching: true,
        async redirects() {
          return oldSiteRedirects(readFileSync(path.join(process.cwd(), "..", "docs", "redirect-map.csv"), "utf8"));
        },
      }),
};

export default nextConfig;
