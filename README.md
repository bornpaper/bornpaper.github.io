# BornPaper — The Day You Were Born

**A private, browser-only keepsake newspaper generator.** Turn a birth date into a vintage
front-page birthday newspaper, add a photo and a personal note, then print or save a crisp PDF.

- **Zero servers, zero APIs, zero uploads.** Photos are read locally with `FileReader`, facts are
  bundled in JS, fonts are self-hosted WOFF2 files under `assets/fonts/`. The page makes **no
  external network requests at all** — open it from `file://` and watch the Network tab stay on
  this device.
- **Zero framework dependencies.** Plain HTML + CSS + vanilla JS. Drop it on GitHub Pages and it runs.
- **Live front page** with warm newsprint (`#F6F0E4`), a double-ruled blackletter masthead,
  editable fact cards, photo filters (Original / Sepia / B&W), and a restrained diagonal
  `PREVIEW · BORNPAPER` watermark.
- **Real print output.** `Print / Save as PDF` calls `window.print()` with a dedicated print
  stylesheet that outputs **exactly one page** at US Letter (8.5 × 11 in) or A4 (210 × 297 mm).

> Target URL: <https://bornpaper.github.io/> · Brand: **BornPaper** · Tagline: *The Day You Were Born*

---

## Run it

1. Double-click `index.html` (works directly from `file://`), or
2. Serve the folder with any static host: `python3 -m http.server 8080` → <http://localhost:8080>, or
3. Push this folder to the `bornpaper/bornpaper.github.io` repository (see **Deploy** below).

There is no build step and nothing to install.

## What's in the box

| Path | Purpose |
| --- | --- |
| `index.html` | App shell, front-page markup, FAQ + JSON-LD (`WebApplication`, `FAQPage`) |
| `styles/app.css` | UI + newspaper design + responsive + `@media print` page rules |
| `styles/fonts.css` | `@font-face` rules for the self-hosted WOFF2 fonts (`font-display: swap`) |
| `app.js` | State, live preview, fact packs, photo handling, watermark demo, modal, scaling, local draft, `?ref=` |
| `assets/fonts/` | Font subsets (WOFF2 + TTF) + OFL/Apache licences (Playfair Display, Old Standard TT, UnifrakturCook, Special Elite) |
| `robots.txt`, `sitemap.xml` | Ready for `https://bornpaper.github.io/` |
| `.nojekyll` | Tells GitHub Pages to serve the folder statically as-is |

### MVP features

- **The Celebrant** — name + birth date; weekday, age and `50th Birthday`-style milestone are computed automatically
  (with an ordinal suffix helper and a friendly fallback for empty/invalid dates).
- **The Front Page** — four headline styles: *The Day You Were Born*, *Birthday Edition*,
  *Retirement Chronicle*, *Anniversary Post*; optional custom subtitle, personal message and sign-off.
- **The Photograph** — local file picker or drag-and-drop (`FileReader` → canvas downscale to 1600 px max
  edge → JPEG data URL), Original / Sepia / B&W filters, remove button, and an engraved SVG
  hot-air-balloon placeholder when no photo is chosen.
- **This Day in History** — verified fact packs for **1966, 1976, 1986, 1990, 1996, 2000**:
  two dated headlines, Best Picture winner, Billboard year-end No. 1 song, and three price/wage
  numbers (regular gasoline per gallon, first-class stamp, federal minimum wage). Any other
  birth year automatically switches to blank, editable cards; **every card on the page is
  `contenteditable`** (`click any text on the page to edit it`), with a “Restore verified facts” button.
- **Watermark & unlock demo** — free preview carries `PREVIEW · BORNPAPER`; the toolbar has a
  `Demo: Remove watermark` switch and the `Unlock Clean HD PDF — $9.99` button opens a
  two-tier pricing modal: **$9.99 Single Edition** (one clean HD PDF) and the recommended
  **$14.99 Gift Bundle** (all 4 front-page templates + unlimited edits & reprints), with a
  `Surprise Keepsake · For Personal Gifting` note. It explains the future Stripe / Lemon Squeezy
  checkout (no payment is processed in this prototype) and keeps the `Demo: Toggle Watermark`
  switch so the clean print can still be previewed.
- **Local draft + Reset sample** — text, template, page size, filter and fact edits auto-save to
  `localStorage` (debounced; a photo is only saved when small, otherwise skipped silently), so a
  refresh never loses the edition. The sidebar’s `Reset sample` button clears the draft and restores
  the prefilled sample in one click.
- **Referral ref** — `?ref=demo123` (letters/digits/`_`/`-`, max 32 chars) is kept in
  `sessionStorage` and shown as the reserved checkout return field in the unlock modal; it makes
  no request and opens no popup.
- **Page size & print** — US Letter / A4 segmented control swaps both the preview geometry and the
  injected `@page` rule; `Print / Save as PDF` hides the editor/UI and prints one clean page with
  `print-color-adjust: exact`.
- **Privacy** — top-bar badge `100% private · Your photos never leave your device`, plus an
  in-panel privacy line and a three-question FAQ (also emitted as `FAQPage` JSON-LD for future
  year-long-tail landing pages).

## Verified fact sources (checked Dec 2026)

The in-page fact packs only contain values from these sources; uncertain values were left out
rather than guessed. If a birth year is not covered, the cards stay blank and editable.

- **Gasoline (nominal $/gal, U.S. average regular):** U.S. Energy Information Administration,
  *Annual Energy Review* Table 5.24 — <https://www.eia.gov/totalenergy/data/annual/txt/ptb0524.html>
  (1966 32¢, 1976 59¢, 1986 86¢, 1990 $1.16, 1996 $1.23, 2000 $1.51).
- **First-class stamp (1 oz letter):** USPS Historian, *Rates for Domestic Letters Since 1863* —
  <https://about.usps.com/who/profile/history/domestic-letter-rates-since-1863.htm>
  (5¢, 13¢, 22¢, 25¢, 32¢, 33¢).
- **Federal minimum wage:** U.S. Department of Labor, *History of Federal Minimum Wage Rates* —
  <https://www.dol.gov/agencies/whd/minimum-wage/history/chart>
  ($1.25, $2.30, $3.35, $3.80, $4.75, $5.15).
- **Best Picture winners:** Academy of Motion Picture Arts and Sciences —
  *A Man for All Seasons* (1966), *Rocky* (1976), *Platoon* (1986), *Dances With Wolves* (1990),
  *The English Patient* (1996), *Gladiator* (2000).
- **Billboard Year-End Hot 100 No. 1:** Billboard —
  “California Dreamin’” (1966), “Silly Love Songs” (1976), “That’s What Friends Are For” (1986),
  “Hold On” (1990), “Macarena (Bayside Boys Mix)” (1996), “Breathe” (2000).
- **Headline events:** NASA (Viking 1, July 20 1976; Hubble launch, April 24 1990),
  HISTORY (Challenger, Jan 28 1986; Chernobyl, Apr 26 1986; Dolly, July 5 1996),
  Britannica/Wikipedia year pages (Medicare & Star Trek 1966; US Bicentennial 1976; German
  reunification Oct 3 1990; Atlanta Olympics July 19 1996; Sydney Olympics Sept 15 2000;
  PlayStation 2 North America Oct 26 2000).

All fact cards remain editable on the page, so a user can always correct or personalize a card.

## Privacy model

- No analytics, no pixels, no cookies, no external network calls.
- Photos never leave the page: `FileReader.readAsDataURL` → in-memory `<canvas>` resize → data URL.
- Fonts are self-hosted WOFF2 files under `assets/fonts/`; the only external strings in the project
  are plain documentation/canonical links that are never fetched by the app.
- A text draft is kept in this browser’s `localStorage` (`bornpaper.draft.v1`) so a refresh is safe;
  `Reset sample` removes it. A referral `?ref=` code stays in `sessionStorage` for the tab only.
- Close the tab and the photo and unlock state are discarded.

## Print / PDF notes

- Choose **US Letter** (8.5 × 11 in) or **A4** (210 × 297 mm) before printing; the page injects the
  matching `@page { size: …; margin: 0; }` rule.
- In the browser print dialog pick **Save as PDF**, scale **100%**, margins **None**, and enable
  **Background graphics** so the newsprint colour and photo filter print faithfully.
- The clean PDF sample is watermark-free only in the demo-unlocked state (`data-watermark="off"`).

## Deploy to `bornpaper.github.io`

1. Create/push to the GitHub organization repository `bornpaper/bornpaper.github.io` with the
   contents of this folder at the repository root (no build step).
2. In the repo: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `root`**.
3. The site is live at <https://bornpaper.github.io/>. `sitemap.xml`, `robots.txt` and the canonical
   link already point there; update them if the domain ever changes.
4. To sell the clean PDF later, point the modal’s unlock button at a Stripe Payment Link or Lemon
   Squeezy checkout and gate the watermark toggle on a receipt code (the rest of the page can stay
   static).

## QA

Local Playwright checks (not shipped in the zip) cover: live form fill, template/date/year
switching, 1986/1996 auto-filled packs, non-covered year blank/edit flow, photo upload + filters,
watermark toggle + two-tier pricing modal, US Letter/A4 swap, print call, rAF-coalesced preview,
local draft restore + `Reset sample`, `?ref=` capture/rejection, zero console/page errors, zero
external requests, no horizontal overflow at 390 × 844 and 1440 × 900, and a one-page clean PDF
export.

## Licence

Code and copy: MVP prototype for BornPaper. Bundled fonts are used under the SIL Open Font
License / Apache 2.0 as noted in `assets/fonts/`.
