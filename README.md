# Litra AS — litra.no rebuild

Static, SEO-first, bilingual (NB default, EN under /en/) site in Astro + Tailwind.
Rebuild of litra.no core pages with content from the live site (Nov 2026).

- Brand: primary #27468F, secondary #DF0032
- 27 pages: home, tjenester + 6 service pages, våre selskap, om oss, jobbe her, kontakt, personvern (×2 locales) + 404
- hreflang + canonical + JSON-LD + flat sitemap.xml
- GDPR: Consent Mode v2, GA loads only after consent (GA ID not yet set)

## Before launch
- [ ] Set real production domain in src/config/site.ts (SITE), astro.config.mjs (SITE), public/robots.txt
- [ ] Supply GA4 measurement ID (src/config/site.ts GA_MEASUREMENT_ID)
- [ ] Proofread EN translations (src/data/en.json) — drafted by agent
- [ ] Contact-person photos not migrated (kept text-only cards)
- [ ] News articles + per-company sub-pages not yet built (phase 2)
- [ ] Contact form from litra.no not rebuilt (static site — needs a form backend; flag if wanted)
