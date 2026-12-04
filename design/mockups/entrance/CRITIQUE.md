# Entrance door page mockup v1: critique

Built as a **model page** in the way premium car and device brands present one product: a sequence of chapters, each proving one thing. It is deliberately **not** a catalogue or shop page. There is no price, cart, SKU grid, filter sidebar or spec table at the top, and nothing for sale. The only action is **Book a private viewing**.

Same system as the homepage: Bodoni Moda + Jost, stone ground, walnut dark chapter, brand red on the action only.

## Chapters (each claim has its own proof)
1. **Hero:** "The Entrance", the door photo opening on the right with a reveal animation, one action.
2. **Statement:** "close like a strongroom, look like a piece of furniture."
3. **"It closes into itself."** The signature scroll scene. As you scroll, a plan-section drawing shows the leaf swinging into the rebate, the seal compressing and the bolt throwing. Three captions change with it.
4. **"Five points of contact."** Front view of the door with the 5 locking points marked. The interactive part is **"See it in your finish"**: 6 veneers re-colour every door drawing on the page and tint the section.
5. **"The parts you touch."** Four large close-ups (lock, bolts, striker, seal) in a staggered layout.
6. **"Single, double or offset."** The three configurations drawn to the same scale, like an architect's elevation.
7. **Dark chapter, "Fitted in an hour."** The real White Ash double door photo.
8. **"Premium or Optimum."** A two-column comparison set as plain type, not a striped spec table.
9. **"See it in person."** The 4 studios + MegaFactory, and the booking action.

Gate: `inspect.mjs` 0 FAIL at 1440 / 768 / 390. Warnings defended:
- **10 font sizes.** The fluid display sizes are the cause. These get consolidated in the design system.
- **No video.** The only clip we have (the install video) opens on a dark, branded frame and is low quality. A factory or installation film from the client, or a Remotion/Blender render, goes in the dark chapter.

## Top problems
1. **Photography again.** The hero is the old site's "climate-proof" image. It may not even be an entrance door, and it may be third-party. A dedicated shoot of the Entrance (front-on, in Natural Oak and Stained Walnut, in real Indian homes) is essential.
2. **The rebate scene is now a Blender render** (2026-12-04): 60 frames (`img/rebate/00–59.webp`, 1.1 MB, fetched when the scene is about a screen away), scrubbed by scroll. It shows a plan section through the lock: the leaf swings into the rebate, the seal compresses, and the 21 mm deadbolt throws. It is built from boxes to the published dimensions, not CAD, so the lip, gap and seal sizes are still guesses.
3. **The "five points" positions are illustrative.** The client must confirm where the 5 points sit (top, hook bolts, deadbolt, floor), and the Optimum 3-point layout.

## Content to confirm (also in `docs/spec-sheet.md`)
- The hook bolt and floor bolt names for the 5 points. Whether the Premium gets "2 sets of 5 keys".
- Whether 3E hinges are Premium only. Whether "fitted in an hour" applies to the entrance door.
- Chennai studio address: the page uses Egmore. Confirm against Ethiraj Salai.
- Removed from the old site's images: the digital-lock product shot (icons, phone, keypad montage). It looked like a marketplace listing.
