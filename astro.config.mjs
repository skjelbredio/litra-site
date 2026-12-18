import { defineConfig } from 'astro/config';
import { writeFileSync } from 'node:fs';
import tailwind from '@astrojs/tailwind';

// Production origin — change in ONE place.
const SITE = 'https://litra-site.vercel.app';

// Per-page locale paths (mirror src/config/site.ts ROUTES). Used to emit
// correct hreflang alternates in the sitemap even when EN slugs differ from NB.
const ROUTES = {
  home:       { nb: '/',            en: '/en/' },
  tjenester:  { nb: '/tjenester/',  en: '/en/services/' },
  tjenesterTermo:     { nb: '/tjenester/termo/',      en: '/en/services/thermo/' },
  tjenesterGass:      { nb: '/tjenester/gass/',       en: '/en/services/gas/' },
  tjenesterTank:      { nb: '/tjenester/tank/',       en: '/en/services/tank/' },
  tjenesterTorrbulk:  { nb: '/tjenester/torr-bulk/',  en: '/en/services/dry-bulk/' },
  tjenesterLogistikk: { nb: '/tjenester/logistikk-og-tilleggstjenester/', en: '/en/services/logistics-and-additional-services/' },
  tjenesterMiljo:     { nb: '/tjenester/miljo-gjenvinning/', en: '/en/services/environment-recycling/' },
  vareSelskap: { nb: '/vare-selskap/', en: '/en/our-companies/' },
  omOss:      { nb: '/om-oss/',     en: '/en/about/' },
  jobbeHer:   { nb: '/jobbe-her/',  en: '/en/careers/' },
  kontakt:    { nb: '/kontakt/',    en: '/en/contact/' },
  personvern: { nb: '/personvern/', en: '/en/privacy/' },
};
const abs = (p) => new URL(p, SITE).href;

// Build one flat sitemap.xml (no index, no sitemap-0.xml). Every page is
// listed once with full hreflang alternates (nb / en / x-default). NB pages
// are listed first, then EN, each in ROUTES order.
function buildSitemapXml() {
  const xmlEscape = (s) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const pairs = Object.values(ROUTES);
  const entries = [
    ...pairs.map((p) => p.nb),
    ...pairs.map((p) => p.en),
  ];
  const altsFor = (path) => {
    const pair = pairs.find((p) => p.nb === path || p.en === path);
    return [
      { lang: 'nb', url: abs(pair.nb) },
      { lang: 'en', url: abs(pair.en) },
      { lang: 'x-default', url: abs(pair.nb) },
    ];
  };
  // Pretty-printed (indented, one element per line) so the raw file is
  // human-readable, not a single minified wall of text.
  const urls = entries
    .map((path) => {
      const loc = abs(path);
      const links = altsFor(path)
        .map(
          (l) =>
            `    <xhtml:link rel="alternate" hreflang="${l.lang}" href="${xmlEscape(l.url)}"/>`,
        )
        .join('\n');
      return `  <url>\n    <loc>${xmlEscape(loc)}</loc>\n${links}\n  </url>`;
    })
    .join('\n');
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n' +
    '        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    urls +
    '\n</urlset>\n'
  );
}

// Human-friendly XSL stylesheet. Browsers apply it to render the sitemap as a
// clean table; crawlers (Googlebot) ignore it and read the raw XML. This is the
// standard approach used by Yoast/RankMath so the sitemap "page" looks proper.
function buildSitemapXsl() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <title>Litra AS — XML Sitemap</title>
        <style>
          :root { --red:#27468F; --ink:#1a1a1a; --muted:#5d626a; --line:#e6e6e6; }
          * { box-sizing:border-box; }
          body { margin:0; font:15px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif; color:var(--ink); background:#fafafa; }
          header { background:#fff; border-bottom:3px solid var(--red); padding:28px 24px; }
          header h1 { margin:0 0 4px; font-size:22px; }
          header p { margin:0; color:var(--muted); font-size:14px; }
          .wrap { max-width:1000px; margin:0 auto; padding:24px; }
          table { width:100%; border-collapse:collapse; background:#fff; border:1px solid var(--line); border-radius:8px; overflow:hidden; }
          th, td { text-align:left; padding:11px 14px; border-bottom:1px solid var(--line); font-size:14px; vertical-align:top; }
          th { background:#f3f4f5; font-size:12px; letter-spacing:.06em; text-transform:uppercase; color:var(--muted); }
          tr:last-child td { border-bottom:0; }
          tr:hover td { background:#fcfcfc; }
          a { color:var(--red); text-decoration:none; word-break:break-all; }
          a:hover { text-decoration:underline; }
          .alts { color:var(--muted); font-size:12px; }
          .count { color:var(--muted); font-size:13px; margin:0 0 14px; }
        </style>
      </head>
      <body>
        <header>
          <h1>Litra AS — XML Sitemap</h1>
          <p>This is an XML sitemap for search engines. Humans get the styled view below; crawlers read the raw XML.</p>
        </header>
        <div class="wrap">
          <p class="count"><xsl:value-of select="count(s:urlset/s:url)"/> URLs</p>
          <table>
            <tr><th>URL</th><th>Language alternates (hreflang)</th></tr>
            <xsl:for-each select="s:urlset/s:url">
              <tr>
                <td><a href="{s:loc}"><xsl:value-of select="s:loc"/></a></td>
                <td class="alts">
                  <xsl:for-each select="xhtml:link">
                    <xsl:value-of select="@hreflang"/>
                    <xsl:if test="position() != last()">, </xsl:if>
                  </xsl:for-each>
                </td>
              </tr>
            </xsl:for-each>
          </table>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
`;
}

// Inline integration: write a single dist/sitemap.xml (+ sitemap.xsl) after build.
const singleSitemap = {
  name: 'lst-single-sitemap',
  hooks: {
    'astro:build:done': ({ dir, logger }) => {
      writeFileSync(new URL('sitemap.xml', dir), buildSitemapXml());
      writeFileSync(new URL('sitemap.xsl', dir), buildSitemapXsl());
      logger.info('sitemap.xml + sitemap.xsl (single, flat, styled) created');
    },
  },
};

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory' },
  i18n: {
    defaultLocale: 'nb',
    locales: ['nb', 'en'],
    routing: {
      prefixDefaultLocale: false, // nb at "/", en under "/en/"
    },
  },
  integrations: [
    tailwind({ applyBaseStyles: false }),
    singleSitemap,
  ],
});
