# Mohammad Shamil & Nesli Sherin — React Wedding Invitation

A responsive wedding invitation built with React, Vite and Motion for React.

## Run locally

1. Install Node.js 20+.
2. Open this folder in a terminal.
3. Run `npm install` (internet is needed the first time to download React, Vite and Motion).
4. Run `npm run dev` and open the local URL printed in the terminal.
5. For deployment, run `npm run build`; upload the generated `dist/` folder to your static host.

## Assets
- `photos/1.webp` … `photos/5.webp`: supplied wedding photos.
- `assets/wedding-botanical-background.png`: intro background.
- `assets/emerald-garden.webp`: page hero image.
- `assets/background-music.m4a`: supplied background music.

The date/time remains a placeholder until confirmed. Browser autoplay rules mean music starts after the visitor presses “Discover our invitation”; the music toggle remains available afterward.

`legacy-static.html` is included as a backup copy of the previous single-file site.


## Latest visual fix
The opening names are now always visible and constrained to the viewport width, including narrow mobile screens. The intro also includes softly animated ambient colour fields, floating leaves, and particles. The visual effects respect reduced-motion accessibility settings.


## Verified intro layer correction (16 Dec 2026)
- The botanical background is now imported by the React module and rendered as a real `<img>` element, so Vite resolves and bundles it reliably.
- Removed the previous negative-z-index particle setup.
- Added two separate visible particle systems: 24 drifting leaves and 34 glowing twinkles.
- Explicit positive stacking order: image, shade, ambient glow, leaves, twinkles, then text.
- Added responsive sizing and reduced-motion fallbacks.


## Visual refresh — 16 Dec 2026
- Replaced the intro botanical background with a newly generated, text-free 16:9 floral image.
- The intro background is imported through Vite and rendered as an actual image element.
- Added a separate ambient layer across the full main invitation: 48 softly glowing particles and 12 drifting leaves.
- Existing 24 intro leaves and 34 intro twinkles remain.
- The main ambient layer sits behind page content and does not block clicks or scrolling.


## Hero image opacity correction — 16 Dec 2026
- Removed the pale cream gradient overlay from the main hero.
- Main hero now renders `assets/emerald-garden.webp` directly at full opacity and cover size.
- Kept text as live HTML with subtle shadows for legibility.
- Removed a duplicated intro shade element.


## Intro restored to the second reference
- Replaced the previous pale floral / ornate lantern background with a new deep sage-green botanical image: jasmine in the upper-left, open dark-green center, floating petals and golden bokeh.
- Restored the earlier centered intro hierarchy: “A celebration of love”, ornament, “Together with our families”, names, family lines, invitation sentence and discover button.
- Removed the pale/dark overlay that was reducing contrast and forcing the text to appear muddy.
- Set groom text to warm ivory, bride text to dusty rose, ampersand and accents to muted gold, and family/invitation text to ivory with subtle shadow.


## Intro text contrast correction
Forced high-contrast ivory groom text, pale blush bride text, gold ampersand and readable family/details copy with dark text shadows. All text remains selectable HTML text.
