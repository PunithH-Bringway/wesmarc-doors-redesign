import type { Metadata } from "next";
import { Bodoni_Moda, Jost } from "next/font/google";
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
      <body>{children}</body>
    </html>
  );
}
