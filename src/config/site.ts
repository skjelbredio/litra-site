// Single source of truth for site-wide constants.
// NOTE: production origin is a placeholder until the user connects the real domain.
export const SITE = 'https://litra-site.vercel.app';

export const DEFAULT_LOCALE = 'nb' as const;
export const LOCALES = ['nb', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

// Page keys → per-locale path. NB is served without a prefix; EN under /en/.
export const ROUTES = {
  home:           { nb: '/',                en: '/en/' },
  tjenester:      { nb: '/tjenester/',      en: '/en/services/' },
  tjenesterTermo:     { nb: '/tjenester/termo/',      en: '/en/services/thermo/' },
  tjenesterGass:      { nb: '/tjenester/gass/',       en: '/en/services/gas/' },
  tjenesterTank:      { nb: '/tjenester/tank/',       en: '/en/services/tank/' },
  tjenesterTorrbulk:  { nb: '/tjenester/torr-bulk/',  en: '/en/services/dry-bulk/' },
  tjenesterLogistikk: { nb: '/tjenester/logistikk-og-tilleggstjenester/', en: '/en/services/logistics-and-additional-services/' },
  tjenesterMiljo:     { nb: '/tjenester/miljo-gjenvinning/', en: '/en/services/environment-recycling/' },
  vareSelskap:    { nb: '/vare-selskap/',   en: '/en/our-companies/' },
  omOss:          { nb: '/om-oss/',         en: '/en/about/' },
  jobbeHer:       { nb: '/jobbe-her/',      en: '/en/careers/' },
  kontakt:        { nb: '/kontakt/',        en: '/en/contact/' },
  personvern:     { nb: '/personvern/',     en: '/en/privacy/' },
} as const;

export type RouteKey = keyof typeof ROUTES;

// Top-level nav order (left → right).
export const NAV_ORDER: RouteKey[] = ['home', 'tjenester', 'vareSelskap', 'omOss', 'jobbeHer', 'kontakt'];
// Children listed under the "Tjenester" dropdown.
export const TJENESTER_CHILDREN: RouteKey[] = ['tjenesterTermo', 'tjenesterGass', 'tjenesterTank', 'tjenesterTorrbulk', 'tjenesterLogistikk', 'tjenesterMiljo'];

// GA4 — analytics only fires after consent (Consent Mode v2). Placeholder until user supplies ID.
export const GA_MEASUREMENT_ID = '';

export const ORG = {
  legalName: 'Litra AS',
  orgNumber: '911 943 441',
  vatID: 'NO911943441MVA',
  foundingDate: '1917',
  email: 'post@litra.no',
  invoiceEmail: 'LITRA.fakturamottak@litra.no',
  telephone: '+47 61 26 66 00',
  street: 'Leinskogen 9B',
  postalCode: '2360',
  locality: 'Rudshøgda',
  postAddress: 'Postboks 58, 2361 Rudshøgda',
  country: 'NO',
};

// Absolute URL helper.
export const abs = (path: string): string => new URL(path, SITE).href;
