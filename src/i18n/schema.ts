import { abs, ORG, type Locale, ROUTES, type RouteKey } from '../config/site';

/** Organization node — site-wide. */
export function organizationLd(_locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: ORG.legalName,
    url: abs('/'),
    logo: abs('/assets/logo-litra.png'),
    foundingDate: ORG.foundingDate,
    vatID: ORG.vatID,
    taxID: ORG.orgNumber.replace(/\s/g, ''),
    telephone: ORG.telephone.replace(/\s/g, ''),
    email: ORG.email,
    sameAs: ['https://www.leivsand.no/'],  // Litra owns 51% of Leiv Sand Transport
    address: {
      '@type': 'PostalAddress',
      streetAddress: ORG.street,
      postalCode: ORG.postalCode,
      addressLocality: ORG.locality,
      addressCountry: ORG.country,
    },
    contactPoint: [{
      '@type': 'ContactPoint',
      telephone: ORG.telephone.replace(/\s/g, ''),
      email: ORG.email,
      contactType: 'customer service',
      areaServed: ['NO', 'SE', 'DK', 'FI'],
      availableLanguage: ['nb', 'en'],
    }],
  };
}

/** WebSite node (Home). */
export function webSiteLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: ORG.legalName,
    url: abs('/'),
    inLanguage: locale,
  };
}

/** Service node. */
export function serviceLd(locale: Locale, serviceType: string, name: string, routeKey: RouteKey) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType,
    url: abs(ROUTES[routeKey][locale]),
    provider: { '@type': 'Organization', name: ORG.legalName, url: abs('/') },
    areaServed: ['NO', 'SE', 'DK', 'FI'],
  };
}

/** Generic typed WebPage / ContactPage / AboutPage node. */
export function pageLd(locale: Locale, type: string, name: string, routeKey: RouteKey) {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    name,
    url: abs(ROUTES[routeKey][locale]),
    inLanguage: locale,
  };
}
