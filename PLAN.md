# Wesmarc Doors: Website Redesign Plan

Status (2026-12-03): **Phase 1 drafted** (`docs/redirect-map.csv`, `docs/spec-sheet.md`, `docs/copy-deck.md`). **Phase 2 started**: homepage mockup v1 at `design/mockups/home/index.html` and the Entrance model page v1 at `design/mockups/entrance/index.html` (each folder has a `CRITIQUE.md`).
**Phase 3 started** (2026-12-04): Blender door model + the rebate-close animation (`motion/`). **Phase 4 started**: Next.js site in `site/` with `/` and `/doors/entrance/` ported, design tokens, and the 48 old-site redirects. Repo: github.com/PunithH-Bringway/wesmarc-doors-redesign (public; the mockups are on GitHub Pages, noindex). Theme decided: light-first.
Date: 2026-12-03

---

## 1. The brief, in one paragraph

Wesmarc makes German-engineered rebated door systems (doors, wall-wrap frames, hardware) in a 2,00,000 sq ft automated factory in Bengaluru. Today the site reads like a **manufacturer catalogue**. The client wants it to read like a **premium product brand**, in the league of Apple, Ferrari and Lamborghini. The client named three things it dislikes:

1. It looks like a manufacturer's site.
2. The dark, heavy theme.
3. Images with text baked into them.

The client wants full-bleed imagery and video, cinematic product storytelling, fast load times and a hand-crafted feel ("not AI-made").

---

## 2. Diagnosis of the current site (evidence)

Source: the resource-saver zip (homepage only) plus a crawl of 19 inner pages. Details are in `docs/current-site-inventory.md`.

| Problem | Evidence |
|---|---|
| Heavy, generic stack | WordPress + Elementor + Smart Slider 3 + jQuery + AddToAny + Splitting.js + ScrollOut. The homepage HTML alone is 580 KB. |
| Text baked into images | Hero banners `desktop-1/2/3.png` (470–650 KB PNGs) carry the headline inside the image. Text cannot be translated, read by SEO or kept sharp, and the image cannot be reused. |
| Grey, washed-out mood | Banners sit under a grey overlay, which gives a dull, dark feel. |
| Catalogue tone | Spec lists, a wall of 120+ tiny client logos, and an SEO text block of about 1,500 words dumped at the bottom of the homepage. |
| Weak assets | Product shots are 466×800 JPGs. Client logos are 150×150 JPGs. There is one real video (2.2 MB install clip). `bottom-video-low-1.mp4` is **86 bytes**, so it is broken. |
| Content debt | Duplicated placeholder copy (tips 05–10, application pages), "Read more" links that go to `#`, Downloads page with no files, legacy `-old` pages still in the menu, images loading from `demospread.design`. |
| Conflicting claims | Wall-wrap range 80–280 mm vs 80–405 mm. Install time 30 vs 60 min. Acoustic 35 dB vs 45 dB vs 45–50 dB. Veneer count "12+" vs 16 listed. Fire: only "30 minute" appears, once. The /technology page misstates decibels. |

**Strengths to keep:** a real engineering story (rebated leaf, full wall-wrap frame, co-extruded acoustic seal, EN12209 locks, 200k-cycle hardware). There is a real factory, real studios in 4 cities, a 50-post blog with SEO value, and strong reference clients (RBI, The Hindu, Alliance University, Apollo, TVS Emerald).

---

## 3. Design direction (decided 2026-12-03: light-first)

**Decided: light-first, material-led. Dark only where it is cinematic.**

The brands named in the brief do not share one palette. Apple product pages are mostly white. Ferrari and Lamborghini use dark heroes but light editorial pages. The client explicitly dislikes the current dark look, so:

- **Base:** warm off-white (`#F6F4F0`-ish) and paper white. Near-black ink for text. No pure black panels on standard pages.
- **Material is the colour:** the veneers (Natural Oak, Stained Walnut, White Ash, Nero Notte, Bianco Puro) supply the palette. One restrained accent, not the current red. Any red stays as a small brand mark only.
- **Dark chapters, 1–2 per page:** full-bleed cinematic film moments, such as the factory or the exploded door at night. Dark sections are used for contrast, not as the theme.
- **Typography:** one refined grotesk for display at very large sizes with tight tracking, one text face, and a mono for spec numbers. Self-hosted and subset.
- **Text never lives inside images.** All copy is live HTML over clean photography and video.
- **Motion principles:** slow and weighted, like a heavy door swinging. Long ease-out curves, scroll-linked reveals, pinned product chapters, no bouncy UI, all motion respects `prefers-reduced-motion`.
- **Restraint:** fewer words, bigger images, one idea per screen, specs revealed on demand.

**Client rule (2026-12-03): it must not look like a manufacturer site or any kind of e-commerce.** Product pages are built like a car maker's model page: chapters, each proving one claim with a picture or drawing. There are no prices, carts, filters, SKU grids, "add to enquiry" lists or spec tables up front. Specs appear once, late, as a plain two-column comparison. The only action is a human one: *Book a private viewing* / *Talk to a door expert*.

Anti-goals: neon gradients, glassmorphism, stock-photo people, AI-looking renders, carousel sliders, logo walls of 120 items.

---

## 4. Information architecture (proposed sitemap)

```
/                       Home (cinematic story)
/doors/                 Collection overview
  /doors/entrance/      Engineered Wood Entrance Door
  /doors/interior/      Interior Door
  /doors/glass/         Full Glass Door
  /doors/super-tall/    Super Tall Doors
  /doors/fire-rated/    Fire-rated and acoustic (specialty)
/frame/                 Wall-Wrap Engineered Frame (merges /wall-wrap/)
/engineering/           Technology + Features + Hardware merged into one exploded-anatomy story
/finishes/              Veneers and foils palette (interactive swatches)
/projects/              Curated installations by sector (residential, hospitality, healthcare, institutions)
/studios/               Delight Studios (Bengaluru, Hyderabad, Chennai, Pune) + MegaFactory + 360 tours
/partners/              Dealer locator (47 listings, filter by city)
/how-we-work/           The 9-step journey (enquiry → install), merges the 9 process pages
/care/                  Door care (replaces /tips-and-tricks/)
/about/                 Story, leadership, MegaFactory
/blogs/                 "Journal" in the nav; URL kept so all 231 posts keep their slugs (no redirects)
/professionals/         Architects and builders: downloads, specs, training academy, BIM/CAD
/contact/               Enquiry form, WhatsApp, phone, studio booking
/careers/
```

Dropped or merged: `/application/`, `/inspiration/`, `/tips-and-tricks/` (folded into /journal and /professionals), all `-old` pages, `/gallery/` (replaced by /projects and /studios).

**SEO migration:** every old URL gets a 301 to its new home, kept in `docs/redirect-map.csv` (55 pages mapped; source: the live `sitemap_index.xml`). All 231 blog posts stay at `/blogs/<slug>/`. Keep the "door manufacturer India" intent in titles and metadata, but move the long SEO text off the homepage into /doors and /engineering, where it reads naturally. Carry over the existing GA4 (gtag). Add schema: Organization, Product, LocalBusiness per studio, Article for the journal.

---

## 5. Homepage storyboard

1. **Hero film.** Full-bleed silent loop of about 8–12 s: a door swinging closed in slow motion, light across the veneer grain, the acoustic seal compressing. A poster frame loads first. The headline is live text: *"Not just a door. A Super Door."* (or a new line). One CTA: *Explore the doors*.
2. **Manifesto.** One sentence at a huge size over white space: "Someday all doors will be built this way."
3. **Exploded anatomy (signature moment).** A pinned scroll section in which the door system separates into layers: frame, rebated leaf, engineered core, CPL veneer, seal, hinges, mortise lock, euro cylinder. Each layer gets a label and one number. This replaces the current "Science Inside" bullet list. Built from a Blender model as an image sequence or a light glTF.
4. **Four pillars.** Style / Safe / Smart / Strong as four large material close-ups, no icons.
5. **Product families.** Entrance, Interior, Glass, Frame. Large cards with a hover or scroll swap between finishes.
6. **Proof in numbers.** Up to 45 dB (pending verification), 30-min fire, 60-min install, 200,000-cycle hardware, 2,00,000 sq ft factory. Counters animate once.
7. **MegaFactory chapter (dark).** Short film of the robotic line, "zero-dust" footage.
8. **Finishes.** An interactive veneer strip. Clicking a swatch re-skins a hero door image.
9. **Installed at.** A curated wall of about 16–20 monochrome SVG logos plus 3 project photo stories. The full list moves to /projects.
10. **Visit a studio / talk to an expert.** City selector, WhatsApp, phone, "Book a studio visit".
11. **Footer.** Minimal: studios, social, legal.

---

## 6. Tech stack and performance budget

**Stack (proposed):**
- **Next.js (App Router), static export or ISR on Vercel.** File-based content: MDX for the journal and JSON/MDX for products. A headless CMS (Sanity or Payload) is added only if the client's team edits content (see Q3).
- **Tailwind CSS** + CSS variables for tokens.
- **GSAP + ScrollTrigger** for pinned and scroll-linked chapters. **Lenis** for smooth scroll (disabled under reduced motion).
- **Three.js / react-three-fiber**, only if the exploded view must be interactive. Default: a pre-rendered image sequence, which is lighter and looks more premium.
- `next/image` with AVIF/WebP and srcset. Video as H.264 + AV1/WebM, with posters, `preload="none"` below the fold, and HLS for clips over 10 s.
- No jQuery, no sliders, no page builders.

**Performance budget (mobile, 4G):**
- LCP < 2.0 s (hero poster image ≤ 120 KB AVIF). CLS < 0.05. INP < 200 ms.
- JS ≤ 150 KB gzip on the homepage, excluding lazy chapters.
- Hero video ≤ 2.5 MB (720p mobile and 1080p desktop variants), lazy-started after LCP.
- Lighthouse ≥ 95 on Performance, Accessibility, Best Practices and SEO.
- WCAG 2.2 AA: contrast, keyboard access, captions on any film with speech.

---

## 7. Tool roles (the requested skills and repos)

| Tool | Job on this project | Prerequisite / status |
|---|---|---|
| **Blender + mcp-for-blender** (ahujasid) | Accurate 3D model of the door system (rebated leaf, wall-wrap frame, seal, 2E/3E hinges, mortise lock). Renders: clean hero stills, the **exploded-anatomy image sequence**, veneer swaps. | Blender **not installed**. The addon and MCP server are **not configured**. The user installs Blender, then the addon, then adds the MCP server. The model should be built from client CAD/spec drawings so it shows the real product. |
| **lemo-opuscar** (Exploded Teardown style) | A 30–60 s **"Anatomy of a Super Door" film** for the homepage chapter, YouTube and social. | Skill installed. Needs **ffmpeg** (missing) and Python. |
| **Remotion** skills | Hero loop assembly, the product film edit, motion typography for social cuts, and any captioned explainer. The text stays in code, never baked into images. | Skills installed. Needs Node (present) and **ffmpeg** for some renders. |
| **reanimate** | During the build: clone the **motion only** (timing, easing, pinning) of 2–3 chosen reference interactions, such as an Apple-style pinned product scroll, then verify frame by frame. Motion-faithful only. No copying of their assets, code or copy. | Skill installed. Needs Bun (downloads Chromium + ffmpeg itself). |
| AI image generation | Mood boards and layout placeholders **only**. Never shown to the public as real Wesmarc products. | Optional. |

Missing system tools for the user to install:
```bash
brew install ffmpeg
```
```bash
brew install --cask blender
```

---

## 8. Top risk: assets

No layout reaches Apple level with 466×800 product shots and a single 2 MB video. **The client must supply, or budget for, the following:**

- [ ] Full-resolution originals of the existing shoots (the DSC0xxxx series, banners without text)
- [ ] Vector logo (SVG/AI) and any brand guidelines
- [ ] Factory, installation and studio footage (raw, 4K if available)
- [ ] CAD or spec drawings of the door leaf, frame, seal profile and hardware (for the Blender model)
- [ ] High-resolution scans or photos of every veneer and foil swatch
- [ ] SVG or high-resolution logos for about 20 hero clients (with permission to display)
- [ ] Brochures and PDFs for the Downloads page
- [ ] **Verified spec sheet** that resolves the conflicts in section 2 (dB, fire minutes, install time, wall-wrap range, finish count)

If the originals are weak: **one 2-day shoot** (product on seamless, 3 styled interiors, factory film) + **3D renders from Blender** cover the gap.

---

## 9. Phases

| # | Phase | Output |
|---|---|---|
| 0 | **Sign-off** | Answers to section 10, design direction approved |
| 1 | Content and SEO | Verified spec sheet, final copy deck, `redirect-map.csv`, sitemap locked |
| 2 | Design system | Tokens, type scale, grid, components, motion spec; homepage + 1 product page high-fidelity mockups |
| 3 | 3D and film | Blender model, exploded sequence, hero renders; opuscar anatomy film; Remotion hero loop |
| 4 | Build | Next.js site, all pages, journal migration (50+ posts), dealer locator, forms → email/CRM, WhatsApp |
| 5 | Motion polish | reanimate passes on signature interactions, reduced-motion fallbacks |
| 6 | QA and launch | Lighthouse/CWV, a11y audit, cross-device, 301s live, GA4, Search Console resubmit |

---

## 10. Open questions (blocking phase 1)

1. ~~**Theme:**~~ **Decided:** light-first, with 1–2 dark cinematic chapters per page.
2. **Assets:** can the client supply the section 8 list, or is a shoot and 3D budget needed?
3. **Editing:** who updates the blog, projects and dealers after launch? (Decides plain files vs a headless CMS.)
4. **Hosting/domain:** Vercel, or the client's existing host? Who controls DNS?
5. **Forms:** where should enquiries go (email, CRM such as Zoho or HubSpot, WhatsApp Business)?
6. **Scope:** Is a product configurator (pick size + finish + hardware) in scope or a later phase?

---

## Folder layout

```
wesmarc-doors-redesign/
  PLAN.md                     this file
  docs/                       inventory, redirect map, copy deck, specs
  reference/current-site/     assets pulled from the old site (reference only, low-res)
  assets-inbox/               drop client originals here (photography, video, logos, cad, brochures)
  motion/                     remotion/, blender/, opuscar/ projects
  site/                       Next.js app (created in phase 4)
```
