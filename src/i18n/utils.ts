/**
 * i18n helpers for krwood.ee
 *
 * Routing contract (mirrors `i18n` in astro.config.ts):
 *   et -> /            (default locale, no prefix)
 *   ru -> /ru/
 *   en -> /en/
 *   pl -> /pl/
 *   it -> /it/
 */

import {
  ui,
  uiMarket,
  defaultLang,
  languages,
  languageTags,
  type Lang,
  type MarketKey,
  type TranslationKey,
} from './ui';
import { routes, findRouteKey, type RouteKey } from './routes';

/** Type guard: is this URL segment one of our supported locales? */
export function isLang(value: string): value is Lang {
  return Object.prototype.hasOwnProperty.call(languages, value);
}

/**
 * Extracts the active locale from the request URL.
 * Falls back to the default locale (`et`) for unprefixed paths.
 *
 *   new URL('https://krwood.ee/')            -> 'et'
 *   new URL('https://krwood.ee/en/')         -> 'en'
 *   new URL('https://krwood.ee/pl/privacy/') -> 'pl'
 */
export function getLangFromUrl(url: URL): Lang {
  const segment = url.pathname.split('/').filter(Boolean)[0];
  if (segment !== undefined && isLang(segment)) return segment;
  return defaultLang;
}

/**
 * Returns a `t()` lookup function bound to the given locale.
 * Keys are checked at compile time against the Estonian dictionary.
 */
export function useTranslations(lang: Lang) {
  return function t(key: TranslationKey): string {
    return ui[lang][key];
  };
}

/**
 * Lookup for market-specific copy — see `uiMarket` in ./ui.ts.
 *
 * Returns `undefined` when this locale has no copy for the key, which is not
 * an error: it is how a component decides not to render a market-specific
 * section at all, rather than rendering it empty.
 */
export function useMarketCopy(lang: Lang) {
  return function m(key: MarketKey): string | undefined {
    return uiMarket[lang]?.[key];
  };
}

/**
 * Replaces `{name}` placeholders in translated copy with live values, then
 * tidies the whitespace an empty value leaves behind.
 *
 *   fillPlaceholders('Costs {price}. {vatNote} Ask us.', { price: '€390', vatNote: '' })
 *     -> 'Costs €390. Ask us.'
 *
 * Figures come from config rather than being typed into the copy, so a
 * sentence can never contradict the price block or spec table beside it.
 *
 * Non-breaking spaces survive the tidy-up: values such as '390 €' and
 * '17,6 %' carry one so the number never wraps away from its unit, and `\s`
 * alone would turn it back into an ordinary space.
 */
export function fillPlaceholders(text: string, values: Record<string, string>): string {
  return text
    .replace(/\{(\w+)\}/g, (match, name: string) => values[name] ?? match)
    .replace(/[^\S ]+/g, ' ')
    .trim();
}

/**
 * Strips any locale prefix from a pathname.
 *   '/en/privacy/' -> '/privacy'
 *   '/'            -> '/'
 */
export function stripLocale(pathname: string): string {
  const segments = pathname.split('/').filter(Boolean);
  const first = segments[0];
  if (first !== undefined && isLang(first)) segments.shift();
  return '/' + segments.join('/');
}

/** Prefixes a bare slug with the locale segment. */
function withLocale(slug: string, lang: Lang): string {
  const prefix = lang === defaultLang ? '' : `/${lang}`;
  if (slug === '') return prefix === '' ? '/' : `${prefix}/`;
  return `${prefix}/${slug}/`;
}

/**
 * Builds the path for a known route in a given locale, translating the slug.
 *   routePath('ligninPellets', 'et') -> '/ligniin-pelletid/'
 *   routePath('ligninPellets', 'en') -> '/en/lignin-pellets/'
 */
export function routePath(key: RouteKey, lang: Lang): string {
  return withLocale(routes[key][lang], lang);
}

/**
 * Builds a locale-aware path, preserving the page you are on and translating
 * the slug when the route has a per-locale one.
 *
 *   localizePath('/', 'pl')                  -> '/pl/'
 *   localizePath('/privacy', 'en')           -> '/en/privacy/'
 *   localizePath('/ligniin-pelletid', 'en')  -> '/en/lignin-pellets/'
 *   localizePath('/en/lignin-pellets', 'et') -> '/ligniin-pelletid/'
 *
 * Unknown paths keep their slug, so a stray URL still maps somewhere sane.
 */
export function localizePath(path: string, lang: Lang): string {
  const route = stripLocale(path);
  const key = findRouteKey(route);

  if (key !== undefined) return routePath(key, lang);
  return withLocale(route.replace(/^\/+|\/+$/g, ''), lang);
}

/**
 * Builds an in-page anchor link that stays on the correct locale even when
 * the visitor is on a sub-page.
 *   anchorLink('features', 'pl') -> '/pl/#features'
 */
export function anchorLink(id: string, lang: Lang): string {
  return `${localizePath('/', lang)}#${id}`;
}

/** One hreflang alternate per locale. x-default is added by Layout.astro. */
export interface AlternateLink {
  lang: Lang;
  hreflang: string;
  href: string;
}

export function getAlternateLinks(url: URL, site: URL | undefined): AlternateLink[] {
  const origin = site?.origin ?? url.origin;
  const route = stripLocale(url.pathname);

  return (Object.keys(languages) as Lang[]).map((lang) => ({
    lang,
    hreflang: languageTags[lang],
    href: new URL(localizePath(route, lang), origin).href,
  }));
}

export { defaultLang, languages, languageTags, routes, findRouteKey };
export type { Lang, TranslationKey, MarketKey, RouteKey };
