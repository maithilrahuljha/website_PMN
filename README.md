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
https://paramountmerchantnavy.akamai.net.in/new-courses/17-paramount-marine-echo-batch-imucet-2027-sponsorship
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
