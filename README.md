# BornPaper v3 — The Day You Were Born (published site)

Static output of **BornPaper v3** served at <https://bornpaper.github.io/> by GitHub Pages
(branch `main`, root). This repository contains the built site only: English-only keepsake
newspaper generator with four layouts, eight themes, 366 days × 127 years of history data,
28 Year Edition pages, privacy/terms/contact pages and GA4 Consent Mode v2.

- **Site root:** `index.html` (app), `assets/` (hashed esbuild bundles), `fonts/`, `data/en/{d,y}/`,
  `years/<YYYY>/` (28 pages), `guides/`, `templates/`, `about/`, `privacy/`, `terms/`, `contact/`,
  `make/`, `404.html`, `sitemap.xml`, `robots.txt`, `ads.txt`, `favicon.svg`, `og/`, `thumbs/`.
- **Search-console verification files (DO NOT DELETE):**
  - `googleb403ab28aa8c2b3e.html` — Google Search Console HTML verification
  - `BingSiteAuth.xml` — Bing Webmaster Tools verification
  - `.nojekyll` — disables Jekyll processing so all static files are served as-is

## Paid export note

The export sheet shows `Remove watermark · $2.99 one-time`, but checkout is intentionally
**not enabled yet**. The Stripe Payment Link is recorded in the source config
(`site.config.js` → `STRIPE_PAYMENT_LINK`, `STRIPE_PAYMENT_LINK_ENABLED = false`) and the button
still only opens the honest “Payment checkout launching soon” dialog. Payment was not wired to
redirect because the Cloudflare Worker that verifies payment and grants the unlock token is not
live; enabling checkout before then would charge buyers without unlocking their download.
