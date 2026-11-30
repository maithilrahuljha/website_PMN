# website_PMN — Paramount Merchant Navy (site clone)

A complete static clone of [paramount-draft.vercel.app](https://paramount-draft.vercel.app/)
— *Paramount Merchant Navy | India's #1 IMU-CET & Sponsorship Coaching* — mirrored
page-for-page, asset-for-asset, and served locally with Next.js-style image-optimizer routing.

## What's included

| Route | File | Content |
|---|---|---|
| `/` | `index.html` | Hero, marquee, company logos, philosophy, stats, star selections, courses, FAQs |
| `/courses` | `courses/index.html` | Track comparison + full DNS / B.Sc / Marine Engineering breakdowns |
| `/about` | `about/index.html` | Ladder of Command, founder, co-founders |
| `/contact` | `contact/index.html` | Counseling desk channels + callback form |
| `/blogs` | `blogs/index.html` | "Launching soon" placeholder |
| `/updates` | `updates/index.html` | "Launching soon" placeholder |
| `/eligibility` | `eligibility/index.html` | "Launching soon" placeholder |

Assets are stored at their original URL paths: `_next/static/**` (CSS, JS, fonts),
root images (`Logo.png`, `Officer_Hero.png`, `p1–p3.jpg`, …), and `company/*` logos.

## Run it

```bash
python3 server.py --port 4173
# → http://localhost:4173
```

`server.py` is a static file server plus one extra route: `/_next/image?url=…&w=…&q=…`,
which serves the original public file behind the URL — the same URLs the mirrored HTML
already references, so images resolve exactly as on the origin.

## Re-sync with the origin

A GitHub Actions workflow re-mirrors the live site on every push to this branch:

```bash
gh workflow run mirror.yml --ref arena/2e3c4f28-website-pmn   # or push a change
git pull
```

The crawler (`.github/scripts/mirror.py`) walks the seven routes, downloads every
referenced asset (including CSS `url()` fonts and `/_next/image` sources), and writes
`.mirror-manifest.json` with the page map and any warnings.

## Known differences from the origin

- **`OfficerBW.png`**: this file 404s on the live site too (its courses page has a
  broken image). The clone substitutes `Officer_BW.png` so the page renders fully.
- **Client-side navigation**: links perform full page loads instead of Next.js
  RSC soft-navigation (no server to produce flight payloads). Visually identical.
- **`og:image` / `twitter:image`** meta tags still point at the origin domain —
  correct behavior for absolute social-share URLs.
- Origin has no `robots.txt`, `sitemap.xml`, or `manifest.json` (all 404 there).

## Maintenance notes

- Mirror workflow: `.github/workflows/mirror.yml` (skips commits whose message
  starts with `chore`, so mirror commits don't loop).
- Everything else in `.github/` is tooling only; the site itself is plain static files.
