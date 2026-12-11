import type { Metadata } from "next";
import { Bodoni_Moda, Jost } from "next/font/google";
import { ViewTransition } from "react";
import { ReactLenis } from "lenis/react";
import FreshCheck from "@/components/FreshCheck";
import SiteNav from "@/components/SiteNav";
import "lenis/dist/lenis.css";
import "./globals.css";

const display = Bodoni_Moda({ variable: "--font-display", subsets: ["latin"], axes: ["opsz"] });
const text = Jost({ variable: "--font-text", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Wesmarc Super Doors", template: "%s · Wesmarc Super Doors" },
  description: "German-engineered rebated doors and wall-wrap frames, built as one system in Bengaluru.",
  // shortcut: noindex while this is a concept build; switch to index when the client launches it on wesmarcdoors.com.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`no-js ${display.variable} ${text.variable}`} suppressHydrationWarning>
      <head>
        {/* Reveal styles hide content only once script is known to run. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.replace('no-js','js')" }} />
      </head>
      <body>
        {/* Smooth wheel scrolling; Lenis turns itself off for prefers-reduced-motion. anchors: in-page links glide too. */}
        <ReactLenis root options={{ autoRaf: true, lerp: 0.09, anchors: { offset: -80 }, stopInertiaOnNavigate: true }} />
        <FreshCheck />
        <SiteNav />
        <div className="site-progress" aria-hidden="true" />
        {/* Page changes cross-fade with a short rise (globals.css: ::view-transition-*). The nav sits outside, so it never moves. */}
        <ViewTransition name="page">{children}</ViewTransition>
      </body>
    </html>
  );
}
