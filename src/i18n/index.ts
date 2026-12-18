import nb from '../data/nb.json';
import en from '../data/en.json';
import { DEFAULT_LOCALE, type Locale, ROUTES, type RouteKey } from '../config/site';

const DICTS: Record<Locale, any> = { nb, en };

/** Get the content dictionary for a locale. */
export function dict(locale: Locale) {
  return DICTS[locale] ?? DICTS[DEFAULT_LOCALE];
}

/**
 * Translate a dotted key path against a locale's content JSON.
 * Falls back to the default locale, then returns the key itself.
 * Example: t('nb', 'home.cta.heading')
 */
export function t(locale: Locale, path: string): any {
  const read = (obj: any) =>
    path.split('.').reduce((acc, k) => (acc == null ? undefined : acc[k]), obj);
  const v = read(DICTS[locale]);
  if (v !== undefined) return v;
  const fb = read(DICTS[DEFAULT_LOCALE]);
  return fb !== undefined ? fb : path;
}

/** Build a `t` bound to one locale, plus the raw dict. */
export function useI18n(locale: Locale) {
  return {
    locale,
    t: (path: string) => t(locale, path),
    d: dict(locale),
  };
}

/** Path for a route key in a given locale. */
export function routePath(key: RouteKey, locale: Locale): string {
  return ROUTES[key][locale];
}

/** hreflang/alternate set for a route: { nb, en, xDefault }. */
export function alternates(key: RouteKey) {
  return {
    nb: ROUTES[key].nb,
    en: ROUTES[key].en,
    xDefault: ROUTES[key].nb, // x-default → Norwegian (default locale)
  };
}

/** OG locale codes. */
export const OG_LOCALE: Record<Locale, string> = { nb: 'nb_NO', en: 'en_GB' };
