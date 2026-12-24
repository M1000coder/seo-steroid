# SEO Steroid

![SEO Steroid hero](assets/hero.svg)

**Audit the page before you publish it, not after it fails to rank.**

> Proof: a 0–100 score across title, meta, headings, content, technical and social checks, with SERP pixel-width estimates and exact fixes. It cannot guarantee rankings.
> **Try it: open `index.html`, paste your draft, fix the lowest category first.**

Free forever (MIT) · No account · No build step · No tracking · Your draft never leaves your browser.

![SEO Steroid logo](assets/logo.svg)

## The problem → the result → try it

- **Problem:** SEO audits hide behind paywalls, accounts, monthly credits and uploading your unpublished draft to someone else's server.
- **Result:** paste a title, meta description and body (HTML, Markdown or plain text) and get a scored audit with exact fixes, a search-result preview, keyword intelligence, a title/meta generator and a JSON-LD schema generator — 100% locally.
- **Try it:** open `index.html`, click **▶ Try the sample audit**, then replace it with your own page.

![Hero](assets/hero.svg)

## Quick start

1. Download or clone this repository.
2. Open `index.html` in any modern browser — double-clicking the file is enough.
3. Click **Try the sample audit**, or paste your page and press **Audit now** (`Ctrl/⌘ + Enter`).
4. Fix the red checks first (they are sorted by points you can win), save a snapshot, re-audit, watch the delta.
5. Use **Export project JSON** for backups; **Import** restores everything.

Optional local server (nicer URL, same app): `python3 -m http.server 8000` → http://localhost:8000

## Features

- **Scored audit (0–100)** across six categories: Title, Meta, Headings, Content, Technical, Social — every check is pass/warn/fail with a concrete fix and its point value
- **Title & meta analysis**: character counts, estimated SERP pixel width, keyword placement, hook/CTA detection
- **Desktop + mobile SERP preview** with real truncation behaviour
- **Heading outline** (H1–H6 from HTML or Markdown), hierarchy-skip detection, exactly-one-H1 rule
- **Keyword engine**: density, first-100-words placement, URL slug check, over-optimisation warning
- **Readability**: Flesch score, grade level, average sentence length
- **Content intelligence**: word count, internal/external links, image alt-text audit, most frequent 2–3 word phrases as heading/anchor/FAQ ideas
- **Title & meta generator**: four proven angles (complete guide, how-to, explained, mistakes) with live length counts, one-click apply
- **Schema generator**: Article, FAQPage, HowTo, Product, LocalBusiness, BreadcrumbList → validated JSON-LD, copy or download
- **Snapshots & history** with score deltas, Markdown report export/copy, project JSON import/export (2 MB cap, validated)
- Autosave to `localStorage`, dark-mode aware, mobile responsive, keyboard accessible, ARIA live regions, reduced-motion support

## How the score works

Checks are weighted by impact (content depth and keyword placement outweigh social tags). The score is the share of available points you earn, so adding a keyword or an image changes the denominator honestly instead of gaming a fixed total. Thresholds follow widely published guidance: titles 30–60 chars, meta 120–165 chars, keyword density 0.5–2.5%, Flesch ≥ 60 for a general audience.

## Architecture

One self-contained `index.html`: inline CSS + vanilla JS, no dependencies, no network calls (CSP `connect-src 'none'`). The pure audit engine lives in `<script id="core">` with zero DOM access, so `tests/test.mjs` extracts and unit-tests the exact code the page runs.

```
.
├── index.html                  # the entire application (HTML + CSS + JS)
├── assets/hero.svg             # original hero artwork (1600×900, social preview)
├── assets/logo.svg             # original logo
├── assets/screenshot.png       # UI screenshot (generated locally)
├── docs/PARITY_AND_LIMITS.md   # honest capability comparison
├── tests/test.mjs              # Node test suite (no dependencies): node tests/test.mjs
├── LICENSE                     # MIT
└── README.md
```

All artwork in `assets/` is original and generated for this project.

## Security & privacy

- No network calls, analytics, accounts or tracking — enforced by a Content-Security-Policy meta.
- Your text lives only in your browser's `localStorage`; export JSON backups for anything important.
- Imports are size-capped and validated; all user text is HTML-escaped before rendering.

## Honest limits

This is an **on-page** estimator working from what you paste. It cannot see rankings, search volume, backlinks, Core Web Vitals, indexation or competitors — those need data only search engines and crawlers have. Full comparison: [docs/PARITY_AND_LIMITS.md](docs/PARITY_AND_LIMITS.md). Structured data should still be validated in Google's Rich Results Test before publishing, and no score here guarantees ranking — it guarantees you fixed the things you control.

## Masterclass: a 10-minute audit workflow

1. **One page, one keyword.** Pick the single query the page must win; everything else is a variant.
2. **Title first.** Keyword near the front, a number or promise, under 60 characters.
3. **Meta as an ad.** Keyword + benefit + verb. It doesn't rank you, it earns the click.
4. **Outline before prose.** One H1, H2s that read like a table of contents, no skipped levels.
5. **Answer in the first 100 words**, then expand: steps, examples, mistakes, FAQ (which feeds the FAQ schema).
6. **Link like a librarian.** Two or more internal links with descriptive anchors; cite one authoritative external source.
7. **Alt text for humans**, schema for machines, snapshot before/after so improvement is measured, not vibes.

## Licence

MIT — free for personal and commercial use. See [LICENSE](LICENSE).
