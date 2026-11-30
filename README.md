# Paramount Merchant Navy — Website

Modern Next.js (App Router, TypeScript, Tailwind CSS 4) website for Paramount Merchant Navy,
rebuilt from the content of the original paramount-draft site with a decluttered design,
security hardening, and a purchase flow wired to the client's existing payment gateway.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build & run:

```bash
npm run build
npm run start -- -p 4173 -H 0.0.0.0
```

## Routes

| Route          | Content                                                        |
| -------------- | -------------------------------------------------------------- |
| `/`            | Hero, partners, why-us, stats, star cadet selections, courses, founder philosophy, FAQ, CTA |
| `/courses`     | All 6 programs + 4 detailed program roadmaps                    |
| `/about`       | Ladder of command, mission, founder, co-founders, stats         |
| `/contact`     | Direct channels + counseling form (WhatsApp handoff)            |
| `/blogs`       | Launching soon                                                  |
| `/updates`     | Launching soon                                                  |
| `/eligibility` | Launching soon                                                  |
| `/privacy`     | Privacy policy (DPDP Act 2023 aligned)                          |
| `/terms`       | Terms of service                                                |

## Purchase flow

Every course purchase CTA (`EnrollNow`, `EnrollButton`, footer consultation button) links to the
**existing** payment gateway — no payment logic lives in this repo:

```
https://paramountmerchantnavy.akamai.net.in/new-courses
```

Defined once in `lib/site.ts` as `CHECKOUT_URL`.

## Security & privacy hardening

- **Security headers** (`next.config.ts`): CSP, `X-Frame-Options: DENY` / `frame-ancestors 'none'`,
  `nosniff`, strict `Referrer-Policy`, `Permissions-Policy`, HSTS, `poweredByHeader: false`.
- **No PII storage**: the contact form composes a WhatsApp deep-link on the user's device —
  nothing is sent to or stored on the site (DPDP Act 2023 friendly). Honeypot field included as
  defense-in-depth for any future server wiring.
- **No secrets in the client bundle**: only public constants live in `lib/site.ts`.
- **No third-party scripts, trackers, or cookies** — CSP restricts everything to `'self'`.
- **Input validation** in the contact form (name/phone/city rules, length caps).
- `npm audit` run at build time; Dependabot-friendly lockfile committed.

## Content source

All copy (courses, FAQs, testimonials, bios, quotes) was extracted from the original site and now
lives in `lib/content.ts`. The verbatim static mirror of the original site is archived under
`legacy/` for reference only (excluded from lint/build).

## Project structure

```
app/            # App Router pages (layout, page, courses, about, contact, …)
components/     # Header, Footer, CourseCard, EnrollButton, FaqSection, ContactForm, ComingSoon
lib/            # site.ts (constants/URLs), content.ts (all site copy)
public/         # images, company logos, Helvetica Neue fonts
legacy/         # archived static mirror of the original paramount-draft site
```

## Deploying (Vercel)

The repo is connected to Vercel for git deployments. After DNS is pointed at Vercel
(apex `A 76.76.21.21`, `www CNAME cname.vercel-dns.com` — confirm exact values in
Vercel → Project → Settings → Domains), custom domains can be added there.

## SEO & GEO (search + LLM crawlers)

**Classic SEO**

- Per-page `<title>`, meta description, **canonical** URLs, Open Graph + Twitter card
  (`og-cover.png` generated for shares), `keywords`, large-image robots rules
- **JSON-LD structured data**: `EducationalOrganization` + `WebSite` + `FAQPage` site-wide;
  `ItemList` of `Course` entries on `/courses`
- `app/sitemap.xml` (priorities + change frequency), `app/robots.txt`, `app/manifest.webmanifest`
  (PWA manifest with `app-icon.png`)

**GEO (Generative Engine Optimization)**

- `/llms.txt` — [llmstxt.org](https://llmstxt.org) summary: org facts, all six courses,
  page map, full FAQ answers — what an LLM needs to answer "which course / eligibility /
  sponsorship?" questions about this institute
- `/llms-full.txt` — complete plain-text dump of all site content (courses, bios, placements,
  FAQ) for crawlers that ingest whole pages
- Both linked from `<link rel="alternate" type="text/plain">` in the head
- `robots.txt` **explicitly allows** GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot,
  Google-Extended, CCBot, Bytespider, Meta-ExternalAgent, Applebot-Extended, etc.
- Semantic HTML (`article`, `figure`, `section`, headings hierarchy) + FAQPage schema means
  answer engines get the same facts as search engines

## Animation layer

Motion system ported from the live site (`paramountmerchantnavy.com`) — built on
**framer-motion** with the shared easing `EASE [0.22, 1, 0.36, 1]` (`lib/motion.ts`):

- **Page transitions** — `app/template.tsx` fades + slides every route change in
  (0.6s); re-animates on navigation because templates re-mount per route
- **Variants** — `FADE_UP` (y:44), `FADE_LEFT/RIGHT` (x:±60), `SCALE_IN`
  (0.86→1), `STAGGER` (0.13s between children) — used by the hero entrance and
  section headers
- **Scroll reveals** — `Reveal` uses framer-motion `whileInView` (once,
  -80px margin); delays in ms
- **Spring counters** — `AnimatedStat` springs up on view (stiffness 55,
  damping 16), SSR still renders the final value
- **Gold gradient headings** — `.text-gold-gradient` (`#E8B84B → #c9922a`,
  background-clip:text) on highlighted words + `Chip` pills above section
  headings via `SectionHeading` (staggered chip → heading → subtitle)
- **Gold emoji ticker band** — `TickerBand`, full-width `#E8B84B` strip,
  32s linear marquee under the hero
- **CardSpotlight** — mouse-following radial gold glow + animated dot texture
  on cards (course cards, star cadets, ladder rungs, co-founders, channels)
- **Logo carousel** — 40s CSS marquee, pauses on hover, edge fades, logos
  scale 1.1 on hover
- **Hero details** — giant ⚓ watermark, gold-gradient primary CTA
  (`EnrollButton variant="gold"`), scale-in stats
- Still present: top scroll-progress bar, back-to-top (pops in after 480px),
  CTA shimmer sweep, accent underlines, rotating compass ring, navy band
  gradient pan, animated FAQ, header scroll shadow
- Everything respects `prefers-reduced-motion` (CSS kill-switch +
  `MotionConfig reducedMotion="user"`)
