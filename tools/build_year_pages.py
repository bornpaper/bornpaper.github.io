#!/usr/bin/env python3
"""BornPaper — static Year Edition page builder.

Reads the verified FACT_PACKS straight from ../app.js and generates:

  years/<YYYY>/index.html   one readable, SEO-ready vintage article per year
  sitemap.xml               home + every year page
  ../index.html (patched)   the "One-Click Editions" year chips and the
                            footer "Browse Year Editions" directory

Re-run after adding a new year to FACT_PACKS (regular updates):

    python3 tools/build_year_pages.py

No third-party dependencies. Zero external requests on the generated pages
(fonts are the same self-hosted WOFF2 files as the main app).
"""

from __future__ import annotations

import html
import json
import re
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
APP_JS = ROOT / "app.js"
INDEX_HTML = ROOT / "index.html"
YEARS_DIR = ROOT / "years"
SITEMAP = ROOT / "sitemap.xml"

SITE = "https://bornpaper.github.io"
TODAY = date.today().isoformat()

MONTHS = {
    "Jan": "January", "Feb": "February", "Mar": "March", "Apr": "April",
    "May": "May", "Jun": "June", "Jul": "July", "Aug": "August",
    "Sep": "September", "Oct": "October", "Nov": "November", "Dec": "December",
}

FIELDS = [
    "h1-date", "h1-text", "h2-date", "h2-text",
    "movie-title", "movie-note", "song-title", "song-note",
    "num-gas", "num-stamp", "num-wage", "sports",
]


# ---------------------------------------------------------------------------
# FACT_PACKS reader
# ---------------------------------------------------------------------------

def load_fact_packs() -> dict[int, dict[str, str]]:
    """Parse the FACT_PACKS object literal from app.js (no JS runtime needed)."""
    src = APP_JS.read_text(encoding="utf-8")
    m = re.search(r"const FACT_PACKS = \{\n(.*?)\n  \};", src, re.S)
    if not m:
        raise SystemExit("FACT_PACKS not found in app.js")
    body = m.group(1)
    body = re.sub(r"(?m)^(\s*)(\d{4}): \{", r'\1"\2": {', body)
    body = body.replace("'", '"')
    body = re.sub(r",(\s*[}\]])", r"\1", body)
    try:
        data = json.loads("{" + body + "}")
    except json.JSONDecodeError as exc:  # pragma: no cover - build guard
        raise SystemExit(f"Could not parse FACT_PACKS: {exc}")
    return {int(k): v for k, v in data.items()}


# ---------------------------------------------------------------------------
# Small helpers
# ---------------------------------------------------------------------------

def esc(text: str) -> str:
    return html.escape(str(text), quote=True)


def full_date(date_label: str, year: int) -> str:
    """'Jul 14' -> 'July 14, 1965'."""
    parts = str(date_label).strip().split()
    if len(parts) == 2 and parts[0] in MONTHS:
        return f"{MONTHS[parts[0]]} {parts[1]}, {year}"
    return str(date_label)


def money_value(text: str) -> float | None:
    """'86¢' -> 0.86, '$1.19' -> 1.19."""
    t = str(text).strip().replace("$", "").replace(",", "")
    try:
        if t.endswith("¢"):
            return float(t[:-1]) / 100.0
        if t:
            return float(t)
    except ValueError:
        return None
    return None


def usd(amount: float) -> str:
    return f"${amount:,.2f}"


def truncate(text: str, maxlen: int) -> str:
    text = re.sub(r"\s+", " ", text).strip()
    if len(text) <= maxlen:
        return text
    cut = text[: maxlen - 1].rsplit(" ", 1)[0]
    return cut.rstrip(",;:.") + "…"


def life_tips(pack: dict[str, str]) -> list[str]:
    tips: list[str] = []
    gas = money_value(pack.get("num-gas", ""))
    stamp = money_value(pack.get("num-stamp", ""))
    wage = money_value(pack.get("num-wage", ""))
    if gas:
        tips.append(f"A 15-gallon tank of regular gasoline cost about {usd(gas * 15)}.")
    if wage:
        tips.append(f"A 40-hour week at the federal minimum wage paid {usd(wage * 40)} before taxes.")
    if stamp:
        tips.append(f"Mailing ten first-class letters cost {usd(stamp * 10)}.")
    return tips


def movie_paragraph(pack: dict[str, str], year: int) -> str:
    title = pack.get("movie-title", "")
    note = pack.get("movie-note", "")
    if not title:
        return ""
    if " — " in note:
        tail = note.split(" — ", 1)[1]
        return (f"At the movies, the Academy Award for Best Picture of {year} went to "
                f"<strong>{esc(title)}</strong> — {esc(tail)}.")
    return f"At the movies, the Academy Award for Best Picture of {year} went to <strong>{esc(title)}</strong>."


def song_paragraph(pack: dict[str, str]) -> str:
    title = pack.get("song-title", "")
    note = pack.get("song-note", "")
    if not title:
        return ""
    if " · " in note:
        artist = note.split(" · ", 1)[0]
        return (f"On the radio, the year-end No. 1 on Billboard’s Hot 100 was "
                f"<strong>“{esc(title)}”</strong> by {esc(artist)}.")
    return f"On the radio, the year-end No. 1 on Billboard’s Hot 100 was <strong>“{esc(title)}”</strong>."


def headline_paragraphs(pack: dict[str, str], year: int) -> str:
    out: list[str] = []
    for dkey, tkey in (("h1-date", "h1-text"), ("h2-date", "h2-text")):
        text = pack.get(tkey, "")
        if not text:
            continue
        when = full_date(pack.get(dkey, ""), year)
        if when:
            out.append(f"<p><strong>{esc(when)}.</strong> {esc(text)}</p>")
        else:
            out.append(f"<p>{esc(text)}</p>")
    return "\n".join(out)


# ---------------------------------------------------------------------------
# Year page template
# ---------------------------------------------------------------------------

def price_card(value: str, label: str, note: str) -> str:
    if not value:
        return ""
    return (f'<div class="price-card"><b>{esc(value)}</b>'
            f'<span>{esc(label)}</span><small>{esc(note)}</small></div>')


def build_year_page(year: int, pack: dict[str, str], years: list[int]) -> str:
    canonical = f"{SITE}/years/{year}/"
    h1 = pack.get("h1-text", "")
    h2 = pack.get("h2-text", "")
    movie = pack.get("movie-title", "")
    song = pack.get("song-title", "")
    sports = pack.get("sports", "")

    title = f"{year} — The Year You Were Born: Movies, Music & Headlines | BornPaper"
    desc_core = f"{year} in headlines, movies, music and prices: {h1} Best Picture: {movie}. Year-end No. 1: “{song}”."
    description = truncate(desc_core, 158)

    idx = years.index(year)
    prev_year = years[idx - 1] if idx > 0 else None
    next_year = years[idx + 1] if idx < len(years) - 1 else None

    headline_html = headline_paragraphs(pack, year)
    movie_para = movie_paragraph(pack, year)
    song_para = song_paragraph(pack)
    sports_para = f"On the field, {esc(sports)}" if sports else ""
    tips = life_tips(pack)

    price_cards_html = "".join([
        price_card(pack.get("num-gas", ""), "per gallon of gas", "U.S. average, regular"),
        price_card(pack.get("num-stamp", ""), "first-class stamp", "one-ounce letter"),
        price_card(pack.get("num-wage", ""), "minimum wage", "per hour, federal"),
    ])
    price_rows_html = "".join([
        f'<div class="price-row"><b>{esc(pack.get("num-gas", ""))}</b><span>gallon of gas</span></div>' if pack.get("num-gas") else "",
        f'<div class="price-row"><b>{esc(pack.get("num-stamp", ""))}</b><span>first-class stamp</span></div>' if pack.get("num-stamp") else "",
        f'<div class="price-row"><b>{esc(pack.get("num-wage", ""))}</b><span>federal minimum wage / hr</span></div>' if pack.get("num-wage") else "",
    ])
    tips_html = "".join(f"<li>{esc(t)}</li>" for t in tips)

    # prose paragraphs
    story_parts = []
    if headline_html:
        story_parts.append('<h2 class="section-title">The Year in Headlines</h2>')
        story_parts.append(headline_html)
    if movie_para:
        story_parts.append('<h2 class="section-title">At the Movies</h2>')
        story_parts.append(f"<p>{movie_para}</p>")
    if song_para:
        story_parts.append('<h2 class="section-title">On the Radio</h2>')
        story_parts.append(f"<p>{song_para}</p>")
    if sports_para:
        story_parts.append('<h2 class="section-title">On the Field</h2>')
        story_parts.append(f"<p>{sports_para}</p>")

    # "What things cost" body section
    costs_parts = []
    if price_cards_html:
        costs_parts.append('<h2 class="section-title">What Things Cost in ' + str(year) + '</h2>')
        costs_parts.append(f'<div class="price-cards">{price_cards_html}</div>')
        costs_parts.append('<p class="source-note">Nominal U.S. prices for the year. Sources: EIA (gasoline, regular), USPS Historian (first-class letter), U.S. Dept. of Labor (federal minimum wage).</p>')
    if tips:
        costs_parts.append(f'<h2 class="section-title">Life in {year}</h2>')
        costs_parts.append(f'<ul class="life-list">{"".join(f"<li>{esc(t)}</li>" for t in tips)}</ul>')

    facts_side = f"""
        <section class="fact-box">
          <h3>At the Movies</h3>
          <p class="fact-title">{esc(movie)}</p>
          <p class="fact-note">{esc(pack.get("movie-note", ""))}</p>
        </section>
        <section class="fact-box">
          <h3>On the Radio</h3>
          <p class="fact-title">“{esc(song)}”</p>
          <p class="fact-note">{esc(pack.get("song-note", ""))}</p>
        </section>
        <section class="fact-box">
          <h3>What Things Cost</h3>
          {price_rows_html}
        </section>
        """ + (f"""
        <section class="fact-box">
          <h3>On the Field</h3>
          <p class="sports-copy">{esc(sports)}</p>
        </section>""" if sports else "")

    nav_prev = (f'<a class="prev" href="../{prev_year}/"><small>← Previous year edition</small>'
                f'<b>{prev_year}</b></a>') if prev_year else '<span></span>'
    nav_next = (f'<a class="next" href="../{next_year}/"><small>Next year edition →</small>'
                f'<b>{next_year}</b></a>') if next_year else '<span></span>'

    all_years_links = "".join(
        f'<a href="../{y}/"{(" aria-current=\"page\"" if y == year else "")}><span>{y}</span>'
        f'<small>{esc(years_map[y].get("movie-title", ""))}</small></a>'
        for y in years
    )

    ld = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Article",
                "headline": f"{year}: The Year You Were Born — Headlines, Movies, Music & Prices",
                "description": description,
                "mainEntityOfPage": {"@type": "WebPage", "@id": canonical},
                "url": canonical,
                "author": {"@type": "Organization", "name": "BornPaper"},
                "publisher": {"@type": "Organization", "name": "BornPaper", "url": SITE + "/"},
                "datePublished": TODAY,
                "dateModified": TODAY,
                "inLanguage": "en",
                "articleSection": "Year Editions",
                "about": {"@type": "Thing", "name": str(year)},
                "keywords": f"{year}, the year you were born, what happened in {year}, {year} headlines, "
                            f"{year} Best Picture, {year} top song, {year} prices, {year} sports",
            },
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": "BornPaper", "item": SITE + "/"},
                    {"@type": "ListItem", "position": 2, "name": f"{year} Year Edition", "item": canonical},
                ],
            },
        ],
    }
    ld_json = json.dumps(ld, ensure_ascii=False, indent=2).replace("</", "<\\/")

    og_title = f"{year} — The Year You Were Born | BornPaper"
    html_doc = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{esc(title)}</title>
  <meta name="description" content="{esc(description)}">
  <meta name="theme-color" content="#1c1712">
  <meta property="og:title" content="{esc(og_title)}">
  <meta property="og:description" content="{esc(description)}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="{canonical}">
  <meta property="og:site_name" content="BornPaper">
  <link rel="canonical" href="{canonical}">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='8' fill='%23f6f0e4'/%3E%3Crect x='5' y='5' width='54' height='54' rx='4' fill='none' stroke='%23231d16' stroke-width='3'/%3E%3Ctext x='32' y='46' text-anchor='middle' font-family='Georgia,serif' font-weight='900' font-size='40' fill='%23231d16'%3EB%3C/text%3E%3C/svg%3E">
  <link rel="preload" href="../../assets/fonts/PlayfairDisplay-Variable.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="../../assets/fonts/OldStandard-Regular.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="../../assets/fonts/UnifrakturCook-Bold.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="../../styles/fonts.css?v=20261224b">
  <link rel="stylesheet" href="../../styles/year.css?v=20261224b">
  <script type="application/ld+json">
{ld_json}
  </script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to {year} article</a>
  <header class="site-head">
    <a class="site-brand" href="../../" aria-label="BornPaper home"><b>BornPaper</b><span>The Day You Were Born</span></a>
    <nav class="site-nav" aria-label="Site">
      <a href="../../?year={year}">Make your {year} front page →</a>
    </nav>
  </header>

  <main id="main" class="year-wrap">
    <article class="year-paper">
      <div class="paper-texture" aria-hidden="true"></div>

      <header class="masthead">
        <div class="folio">
          <span>VOL. I · YEAR EDITION</span>
          <span class="folio-center">★ A Keepsake Year in Review ★</span>
          <span>FREE EDITION</span>
        </div>
        <div class="masthead-word">BornPaper</div>
        <div class="masthead-tag">The Year You Were Born · A Personal Newspaper of Record · Printed Locally, Kept Forever</div>
        <div class="rule-double" aria-hidden="true"></div>
      </header>

      <div class="dateline">
        <span>YEAR: {year}</span>
        <span class="dateline-center">THE YEAR IN REVIEW</span>
        <span>EDITION NO. 00{year}</span>
      </div>

      <p class="kicker">Born This Year</p>
      <h1>{year}: The Year You Were Born</h1>
      <p class="deck">A keepsake look back at {year}: the headlines that made the front page, the film that won Best Picture, the song that topped the charts, the games everyone watched, and what everyday life cost.</p>

      <div class="lead-cta">
        <a class="cta-btn" href="../../?year={year}">Customize This {year} Front Page →</a>
        <span class="cta-note">Add a name, photo and personal message — 100% in your browser, nothing uploaded.</span>
      </div>

      <div class="year-grid">
        <section class="story" aria-label="The {year} story">
          {''.join(story_parts)}
        </section>

        <aside class="facts-col" aria-label="Quick facts from {year}">
          {facts_side}
        </aside>
      </div>

      <section class="article-body" aria-label="Prices and everyday life in {year}">
        {''.join(costs_parts)}
      </section>

      <div class="cta-row">
        <a class="cta-btn cta-btn-gold" href="../../?year={year}">Customize This {year} Front Page →</a>
        <span class="cta-note">Turn this year's real history into a vintage front page with your own name and photo.</span>
      </div>

      <nav class="year-nav" aria-label="Nearby year editions">
        {nav_prev}
        {nav_next}
      </nav>

      <section class="all-years" aria-label="All year editions">
        <h2>Browse All Year Editions</h2>
        <div class="all-years-grid">
          {all_years_links}
        </div>
      </section>
    </article>
  </main>

  <footer class="page-footer">
    <p>© 2026 BornPaper · Year Edition {year} · Everything runs in your browser — zero servers, zero uploads, zero accounts.</p>
    <p><a href="../../">Create your own vintage front page</a> · <a href="../../#year-index-title">Browse all year editions</a></p>
  </footer>
</body>
</html>
"""
    return html_doc


# ---------------------------------------------------------------------------
# Homepage blocks + sitemap
# ---------------------------------------------------------------------------

def patch_homepage(years: list[int], packs: dict[int, dict[str, str]]) -> None:
    src = INDEX_HTML.read_text(encoding="utf-8")

    quick = "\n".join(
        f'                <button type="button" class="year-chip" data-quick-year="{y}">{y}</button>'
        for y in years
    )
    src, n1 = re.subn(
        r"<!-- QUICK-YEARS:START -->.*?<!-- QUICK-YEARS:END -->",
        "<!-- QUICK-YEARS:START -->\n" + quick + "\n                <!-- QUICK-YEARS:END -->",
        src, flags=re.S,
    )

    index_links = "\n".join(
        f'            <a class="year-link" href="years/{y}/"><span>{y}</span><small>Year Edition</small></a>'
        for y in years
    )
    src, n2 = re.subn(
        r"<!-- YEAR-INDEX:START -->.*?<!-- YEAR-INDEX:END -->",
        "<!-- YEAR-INDEX:START -->\n" + index_links + "\n            <!-- YEAR-INDEX:END -->",
        src, flags=re.S,
    )

    lo, hi = years[0], years[-1]
    n = len(years)
    src = re.sub(r"\d+ years \(1960–2005\)", f"{n} years ({lo}–{hi})", src)
    src = re.sub(r"cover \d+ years from \d{4} to \d{4}", f"cover {n} years from {lo} to {hi}", src)

    if n1 != 1 or n2 != 1:
        raise SystemExit(f"homepage markers missing (quick={n1}, index={n2})")
    INDEX_HTML.write_text(src, encoding="utf-8")


def write_sitemap(years: list[int]) -> None:
    rows = [f"""  <url>
    <loc>{SITE}/</loc>
    <lastmod>{TODAY}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>"""]
    for y in years:
        rows.append(f"""  <url>
    <loc>{SITE}/years/{y}/</loc>
    <lastmod>{TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>""")
    xml = ('<?xml version="1.0" encoding="UTF-8"?>\n'
           '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
           + "\n".join(rows) + "\n</urlset>\n")
    SITEMAP.write_text(xml, encoding="utf-8")


def main() -> None:
    packs = load_fact_packs()
    years = sorted(packs)
    global years_map
    years_map = packs

    for y in years:
        missing = [f for f in FIELDS if not str(packs[y].get(f, "")).strip()]
        if missing:
            print(f"  note: {y} leaves unverified fields blank: {', '.join(missing)}")

    for y in years:
        out_dir = YEARS_DIR / str(y)
        out_dir.mkdir(parents=True, exist_ok=True)
        page = build_year_page(y, packs[y], years)
        (out_dir / "index.html").write_text(page, encoding="utf-8")

    write_sitemap(years)
    patch_homepage(years, packs)

    print(f"Built {len(years)} year pages ({years[0]}–{years[-1]}):")
    for y in years:
        print(f"  years/{y}/index.html")
    print("Updated sitemap.xml and the homepage year chips + year directory.")


years_map: dict[int, dict[str, str]] = {}

if __name__ == "__main__":
    main()
