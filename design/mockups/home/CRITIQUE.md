# Homepage mockup v1: critique

Direction: **name-as-monument** (seed 685707695), from the design-taste-frontend skill. The dealt palette (forest and lime) was **not** used, because it conflicts with the agreed light-first brief and with the material. The proportions were kept and the colours taken from the subject: a stone ground, a walnut dark field, and the brand red only on the primary action. Typography as dealt: Bodoni Moda + Jost.

**Idea:** the doorway cut into a wall becomes the photograph set into the name. WES▯MARC: the letters are the wall, the photo is the door, framed in walnut, and it opens with a shutter on load.
**Live thing:** "How thick is your wall?" A slider plus 5 veneer swatches redraws a plan section of the wall-wrap frame around the wall.

Gate: `inspect.mjs` 0 FAIL at 1440 / 768 / 390. Two warnings remain:
- 14 font sizes. Mostly the monument and the contact rows scale fluidly. Tidy this in the design system.
- One 388 px blank stretch, which is the pause before the walnut "wall" chapter. It is the page's one deliberate rest.

## What works
- The hero is ownable. No other door brand can put a door in *this* name, and the monument scale reads premium immediately.
- The page is light throughout. Dark (walnut) appears only for the live tool and the footer.
- No text is baked into any image. Every word on the page is live HTML.

## Top three problems (fix in v2)
1. **Photo quality.** The panorama and the hero door are upscaled from a 1158 px marketing image and are soft at desktop size. They need the client originals or a new shoot. This is the biggest gap between this mockup and the Apple/Ferrari bar.
2. **The wall section diagram is too abstract.** It needs a proper drawn section: a hatched wall, the seal, the rebate step, and dimension callouts in live text. A Blender render of the same section could replace it later.
3. **Stats and gallery are quiet but thin.** They should carry real project photography and one factory film (MegaFactory), not repeated hardware close-ups.

## Placeholders to replace before launch
- Every image is from the old site (`reference/current-site/`). Several "feature" images (lecture hall, bathroom, fire door, garden room, super-tall hallway) look like **stock or third-party renders**. The client must confirm the rights to them or replace them.
- The installation clip starts on a black frame. It is offset to 3 s in the mockup; trim it properly once ffmpeg is installed.
- Studio hours "Monday to Saturday, 10 to 7" are invented. The project captions under INSTALLED (cities/sectors) are sample text.
- Figures marked ⚑ in `docs/spec-sheet.md` (45 mm, 60 min, 80–280 mm) await client confirmation.

## v1.1 (2026-12-04): checked against the client's "not a manufacturer or shop" rule
- **"Inside the door" replaced.** It was 22 part names in three columns, which read as a spec sheet. It is now **"Science inside. Simple outside."**: the Blender rebate macro render beside three plain claims (it closes into itself, it fits your wall, it arrives finished) and a link to the Entrance page's closing animation. The part names now live only on the Entrance page.
- **Close-up gallery cut.** It repeated the Entrance page's hardware close-ups, and its video opened on a black frame.
- **"Installed" mosaic replaced.** Six tiles with product-type tags ("Bathroom", "Specialty") and a stock fire-door image are now **three project stories**: one large picture plus two, each a place and one sentence. The project names and sentences are **sample text** until the client gives real projects and photos.
- Kept: the hero, intro, door-family tabs, the wall slider, the numbers, the studio address rows and the footer. Each makes one claim, with no prices, SKUs or filters.
- Gate: 0 FAIL. The warnings are 15 font sizes (the fluid display sizes), no video (no honest clip available), and one rest before the walnut chapter.
