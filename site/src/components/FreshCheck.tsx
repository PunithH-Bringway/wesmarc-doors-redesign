"use client";

import { useEffect } from "react";
import { asset } from "@/lib/asset";

const BUILD = process.env.NEXT_PUBLIC_BUILD;

/**
 * Keeps visitors on the newest build without clearing anything. On load and whenever the tab comes back,
 * it asks for version.json (never from cache). If a newer build is live, it refreshes this page's cached copy
 * and reloads once. Only in the Pages export, where HTML is cached for 10 minutes; a real host sends no-cache.
 */
export default function FreshCheck() {
  useEffect(() => {
    if (!BUILD) return;
    const check = async () => {
      try {
        const r = await fetch(asset("/version.json"), { cache: "no-store" });
        const { build } = (await r.json()) as { build: string };
        if (build === BUILD || sessionStorage.getItem("fresh-build") === build) return; // already tried this build once
        sessionStorage.setItem("fresh-build", build);
        await fetch(location.href, { cache: "reload" });                               // replace the stale cached page
        location.reload();
      } catch { /* offline or blocked: keep the page as it is */ }
    };
    check();
    const onShow = () => { if (document.visibilityState === "visible") check(); };
    document.addEventListener("visibilitychange", onShow);
    return () => document.removeEventListener("visibilitychange", onShow);
  }, []);
  return null;
}
