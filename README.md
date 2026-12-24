# BornPaper v3.2 — The Day You Were Born (published site)

Static output of **BornPaper v3.2** served at <https://bornpaper.github.io/> by GitHub Pages
(branch `main`, root). This repository contains the built site only: English-only keepsake
newspaper generator with eight Shadow DOM layouts, eight themes, three paper finishes, four
occasions, 366 days × 127 years of history data, 28 verified year almanacs and 28 Year Edition
pages, privacy/terms/contact pages and GA4 Consent Mode v2. v3.2 ships the “Typesetting Room”
V5 split-drawer editor (dark sticky proofing desk + rice-paper drawer + solid Preview/Download bar
on phones; 400px drawer column + sticky proof on desktop, Fill YYYY verified history button,
More options with Paper finish / Masthead / 28-year archive) and `?v=20261224v32` cache-busting
on unhashed static assets.

- **Site root:** `index.html` (app), `assets/` (hashed esbuild bundles), `fonts/`, `data/en/{d,y}/`,
  `years/<YYYY>/` (28 pages), `guides/`, `templates/`, `about/`, `privacy/`, `terms/`, `contact/`,
  `make/`, `404.html`, `sitemap.xml`, `robots.txt`, `ads.txt`, `favicon.svg`, `og/`, `thumbs/`.
- **Search-console verification files (DO NOT DELETE):**
  - `googleb403ab28aa8c2b3e.html` — Google Search Console HTML verification
  - `BingSiteAuth.xml` — Bing Webmaster Tools verification
  - `.nojekyll` — disables Jekyll processing so all static files are served as-is

## Paid export note

Checkout is **live** since 2026-12-24: the export sheet shows `Remove watermark · $2.99 one-time`,
the Stripe Payment Link `https://buy.stripe.com/eVq3cx3USeRA6N57iIefC01`
(`STRIPE_PAYMENT_LINK_ENABLED = true`) redirects back with `?session_id=cs_…`, and the Cloudflare
Worker `https://jz-unlock-worker.zrctos.workers.dev/verify` verifies the session and issues the
signed `v1.…` restore code (`Copy restore code` / `Already paid? Restore with code` in the export
sheet). Free exports remain 1× with the ~5% “Made with BornPaper” footer strip.
