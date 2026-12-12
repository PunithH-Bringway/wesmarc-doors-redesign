# Live site changes, December 2026: analysis

Source: Wesmarc's "Website Upgradation.docx" (4 pages, 3 comments by Soujanya Rao, 10 Dec 2026) and the shared OneDrive folder "Website Upgradation – Dec 2026". These are changes to the **current WordPress/Elementor site**, separate from the redesign.

## The requests, mapped to the site

| # | Page | Request | What it means on the site | Effort |
|---|---|---|---|---|
| 1 | /veneers/ | Replace the "Creating First Impressions" text with the new copy: *8 CPL Veneer Decors and 8 Thermo Decor Foil Decors… 16+ stunning finishes* | Edit the text widget beside the heading. The new copy is in the doc | Small |
| 2 | /veneers/ | Premium & Optimum CPL list: **keep as is** (Bianco Puro, Dark Oak, Natural Eucalyptus, Natural Oak, Stained Walnut, White Ash, Nero Notte, Natural Walnut) | No change | none |
| 3 | /veneers/ | Universal series becomes **8 TDF decors**: Amber Lux Rose Wood, Burnt Walnut, Golden Grain Oak, Nordic Birch, Coco Elm, Royal Teak, Scarlet Redwood, Smoked Cedar. Swatch images are in `TDF Decors/Universal`. Replace all the names | The "Universal Door CPL Veneers" block shows 4 swatches today (Dark Grey, Dark Mahogany, Vintage Oak, Light Pine), repeated twice. Rebuild it with 8 swatches and 8 names. Also update the "Thermo Decor Foils (4 finishes)" bullet to 8, and rename the heading from "CPL Veneers" to TDF Decors | Medium |
| 4 | /veneers/ | Replace the Universal room image (`Dark_Grey_scene_render-1.jpg`) with one of four room renders shown in the doc | The four look like the decor room renders in the library (`Amber Lux Rose wood 1.png`, `Burnt Walnut 2.png`, `Golden Grain Oak 2.png`, `Nordic Birch 1.png`, ~5 MB each). **Confirm which one** | Small |
| 5 | Home | Change **all 3 banners**, reduce the banner text size, and let the image lead | The banners are Smart Slider 3 slides. The current banner PNGs (`slider3/desktop-*.png`, `slider4/mobile-*.png`) have text **baked into the image**. New slides should use a clean image plus smaller live-text layers. Candidates named in the doc: `wnetrze_c_Post_v2_podmiana drzwi_E1.jpg`, `Single_Main_Entrance_Door_Design_with_stained_walnut_finish_RT.png`, `Mini_gym_white_ash.png`, `Kitchen_interior door_2_RT.png`, `G4 Top panel glass.png` (5 candidates for 3 slides; **confirm the pick**) | Medium |
| 6 | /partners/ | "Location-wise channel partner details are not visible now; can they be made visible?" | **Root cause found.** The city-by-city list (47 partners across Adilabad, Bengaluru, Chennai, Coimbatore, Hyderabad, Mysore, Punjab, Vijayawada and Kerala) is still on the page. Its container (Elementor ID `6dc8f6c`) has **Hide on Desktop, Tablet and Mobile** all switched on. So do `cf633bf` (store-locator styles) and `388d09d` (empty, probably the store-locator map). The fix is to switch those toggles off in Elementor → Advanced → Responsive. **Check the addresses are still current before re-showing them**: the list dates from 2025 | Small |
| 7 | /gallery/ | Replace the top banner (black-and-white studio interior) with good renders, **no repeats** | New banner image or slider from the render library | Small |
| 8 | /gallery/ | Add a new section for door renders | New Elementor section with a gallery widget of web-sized renders | Medium |
| 9 | Site-wide | "Check text colour visibility in dark and light mode" | **Corrected 2026-12-10:** the site runs the **DarkMySite** plugin, which adds its own dark-mode switch and recolours text automatically. The low-contrast text comes from that plugin's colour rules, not from the phone. Fix it in DarkMySite's settings (its colour presets and excluded elements), or turn the plugin off if Wesmarc doesn't need a dark mode. Then check both modes page by page | Small–medium |

## The image library

87 files, **860 MB**: 79 in *Brand Image Asset Library* and 8 in *TDF Decors/Universal*. 41 of them are over 5 MB, and the largest is 119 MB (`Reference-image_industry_R2.png`). Formats: 48 JPG, 35 PNG, 2 PSD (85 MB, layered source files, not for the web), 1 TIF, 1 WebP. None of it can go on the site as it is. The current homepage already loads about 4 MB of banners.

### Web targets

| Use | Size | Format | Target weight |
|---|---|---|---|
| Home banner, desktop | 1920 × 900 (+ 2560 wide for retina) | WebP, JPEG fallback | ≤ 250 KB |
| Home banner, mobile | 768 × 900 crop | WebP | ≤ 120 KB |
| Gallery and section renders | 1600 px long edge | WebP | ≤ 200 KB |
| Gallery thumbnails | 600 px | WebP | ≤ 50 KB |
| Decor swatches | 600 × 720 | WebP | ≤ 60 KB |
| Room render (veneers) | 1600 px | WebP | ≤ 200 KB |

WordPress makes its own resized copies, but it keeps the full original too. So we upload images that are already web-sized, never the 10–120 MB originals.

### Rights: some files must not go on the site
Several files look like other companies' or third-party images, not Wesmarc's own renders:
- **Garofoli** (an Italian door maker; named in the file): `porte-laminato-finitura.mandorlo-gidea-garofoli…`, `porta-in-laminato-con-vetro-garofoli…` (.png and .jpg), `porta-in-laminato-gidea-noa-1L…garofoli`, `Porte-decoro-legno-Garofoli-Patio.jpg`
- **"arn_Porta"** in the name (possibly Porta, a Polish door maker): `Bathroom_Płaskie_OrzechNaturalnyMatowy_arn_Porta_RN_E1.jpg`, `CplBuk_arn_Porta_RN_E1.jpg`. The other Polish-named `_E1` renders may come from the same source.
- Marketplace, Pinterest or Behance-style names: `61rgg32uUgL.jpg`, `95670b64343533.5acf094979bf4.png`, hash-named JPGs (`2b4208…`, `14594b…`, `36694773…`, `2ba8c8…`), short random names (`aZ+.jpg`, `hrytj.jpg`, `fhdsb.jpg`, `dfbsb.jpg`, `nfxx.jpg`, `qewtr.jpg`, `dhfd.jpg`), `0802-extreme-rc-2…dab-milano…`, `porte-in-.jpg`, `sala-C-5.jpg`, `2505-17409410.webp`
- AI-generated: `ChatGPT Image Jul 29, 2026…png`
- Pexels stock (free licence, fine to use): `pexels-max-vakhtbovych-*.jpg`

**Safe by default:** the `_RT` renders (they read as Wesmarc's own) and the 8 TDF decor scans. **Ask Wesmarc to confirm** the `_E1` renders and anything above before it goes live.

## Done
- **2026-12-10, Partners (#6):** the "hide" toggles are switched off on the city list (container `6dc8f6c`) and the page is updated. The store locator (`[wpsl]`) and the Google Map are left hidden. Elementor's Revisions can undo it.

- **2026-12-10, Veneers (#1, #3, #4):** published. Changes:
  - The intro says 8 CPL + 8 TDF and 16+ finishes.
  - The "Thermo Decor Foils (8 finishes)" bullet lists all 8 decors.
  - The heading is now "Universal Door TDF Decors".
  - HTML widget `f64f7d4` shows 8 TDF swatches (500×600 WebP, media IDs 14265–14272) and the Amber Lux room render (ID 14264).
  - Clicking a swatch no longer swaps the room photo. Only 4 decor room renders exist, and "Burnt Walnut 2" shows a pale door, so a per-decor swap would mislead. It returns when Wesmarc sends one correct render per decor.
  - The previous widget HTML is in Elementor's Revisions if it's ever needed.
  - The swatches were uploaded by hand through Media → Add New, because the GoDaddy/Sucuri firewall blocks scripted uploads (403).

- **2026-12-10, Gallery (#7, #8):** published.
  - **Banner:** widget `22ed730` now shows the theater render, 2560×800 (media ID 14276). The old one was `Gallery_Cover_Image.jpg`, 1025×320.
  - **New section** `b9c01c1`, "Our Door Renders", placed after the four category tiles. It holds 16 renders (media IDs 14277–14292) in a grid container:
    - Columns are `repeat(3, minmax(0,1fr))`, giving 3/2/1 on desktop/tablet/phone. Image height is 380 px (300 px on phone), cropped to fit.
    - Click-to-enlarge (lightbox) shows the full 2400 px render.
    - Images use width 1200 px capped at 100%, because the lightbox link is inline-block and `width:100%` alone collapses.
  - **Verified** on the uncached live page: 16 lightbox tiles. On a phone: 1 column, 299×300 tiles, no horizontal overflow.
  - **Left out on purpose:** near-duplicate rooms, the 5 home-banner candidates, Pexels stock, and the `_E1` and "reference" renders (rights unconfirmed).

- **2026-12-10, dark/light visibility (#9):** fixed in DarkMySite → Color Preset.
  - **Change:** Link Color `#ffffff` → `#b5121b`, and Link Hover Color `#cccccc` → `#3d3d3d`.
  - **Cause:** the plugin's toggled view had been set to a white background with `#3d3d3d` text, but its link colours were left at the dark-theme defaults. Every link it recolours turned invisible, most visibly the footer studio locations (1.0:1) on every page.
  - **Checked live:** the toggle-on view now has 0 text below WCAG AA on the pages checked (Home, Veneers, Products, Technology). The normal (toggle-off) design is unchanged.
  - **Open, for Wesmarc to decide:** the site's own design is already dark, so the "dark mode" switch actually shows a *light* version. Either relabel it, or disable it (DarkMySite → Control → "Enable Frontend Dark Mode Switch").

- **2026-12-11, Gallery heading:** "Our Door Renders" → "Our Door Collection" (Elementor, page 1454). Published and checked live.

- **2026-12-11, Home banners (#5):** all 3 slides remade with the same headlines and copy, text about 30% smaller. Rendered as flat JPEGs (1920×914 desktop, 768×900 mobile), uploaded by hand, media IDs 14299–14304, in `assets-inbox/web/banners/home-2026/`.
  - Slide 1: `wnetrze…E1` walnut door, which Wesmarc had already put on slide 1 (rights still unconfirmed). Slide 2: walnut entrance `…stained_walnut_finish_RT`. Slide 3: `G4 Top panel glass`.
  - Smart Slider #3 (desktop) slides 13–15 and #4 (mobile) slides 10–12 now point at `2026/12/desktop-N-2026.jpg` and `mobile-N-2026.jpg`. The old PNGs stay in `uploads/slider3/` and `slider4/` for rollback.
  - Mobile v1 put the text under the KNOW MORE layer (y 592–647 in image px). `mobile-N-2026b.jpg` (media IDs 14305–14307) moves the text to y 300–540. It is now on slides 10–12 and checked live at 375 px: the button sits below the text.

## Caching: why a change may not show at once
The site sits behind the **Sucuri** firewall and CDN (`server: Sucuri/Cloudproxy`, `x-sucuri-cache: HIT`). Sucuri serves its own copy of each page until that copy expires. The LiteSpeed Cache plugin is installed but inactive: its own notice says the server isn't LiteSpeed. To show a change at once, clear the page in the Sucuri dashboard (Performance → Clear cache, then enter the path, e.g. `/partners/`). That needs Wesmarc's Sucuri login. Otherwise it appears when the cached copy expires.

## Open questions for Wesmarc
1. Which of the four room renders replaces the Universal image on /veneers/?
2. Which 3 of the 5 candidate images become the home banners, and in what order? What should the (smaller) banner text say?
3. Are the 2025 partner addresses still current, or is there an updated list?
4. Confirm the rights to the `_E1` renders and the third-party images listed above.
5. Is "Scarlet Redwood" correct? The file is named `Scret redwood.jpg`.

## How the work will be done
- **Images:** download the folder once, then convert locally to the sizes above. The output goes to `assets-inbox/` and `site/public` for the redesign; the 860 MB of originals stay out of the git repo.
- **WordPress changes:** made in Elementor and Smart Slider by someone signed in to wp-admin. The admin password is never written down or stored. Every change to the live site is confirmed before it is saved.
- **Security:** the WordPress and FTP passwords were shared in plain text over WhatsApp. Rotate both after this work, and prefer SFTP over FTP.

## Reuse in the redesign
The same web-sized renders and the 8 TDF decor scans replace the low-resolution placeholders in the new site: the homepage hero, the "Installed" stories, and the finish picker, which grows to the full 16 finishes. That closes the biggest risk listed in PLAN.md section 8.
