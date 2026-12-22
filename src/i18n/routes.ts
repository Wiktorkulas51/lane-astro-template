import { defaultLocale, isLocale, locales, type Locale } from './config';
import { formatInternalLink } from '../utils/url';

/**
 * Tabela stron. Klucz `en` to ścieżka kanoniczna: tak zapisujemy linki w JSON-ach
 * każdego języka, a localizeHref zamienia je na adres danego języka.
 * Brak ścieżki dla języka oznacza ścieżkę kanoniczną.
 */
export const routes = [
  { id: 'home', paths: { en: '/', pl: '/' } },
  { id: 'about', paths: { en: '/about/', pl: '/o-nas/' } },
  { id: 'services', paths: { en: '/courses/', pl: '/kursy/' } },
  { id: 'service-one', paths: { en: '/courses/category-b/', pl: '/kursy/kategoria-b/' } },
  { id: 'service-two', paths: { en: '/courses/category-a/', pl: '/kursy/kategoria-a/' } },
  { id: 'service-three', paths: { en: '/courses/category-c-be/', pl: '/kursy/kategoria-c-i-be/' } },
  { id: 'work', paths: { en: '/pass-rates/', pl: '/zdawalnosc/' } },
  { id: 'contact', paths: { en: '/contact/', pl: '/kontakt/' } },
  { id: 'privacy-policy', paths: { en: '/privacy-policy/', pl: '/polityka-prywatnosci/' } },
  { id: 'terms', paths: { en: '/terms/', pl: '/regulamin/' } },
  { id: 'cookies', paths: { en: '/cookies/', pl: '/polityka-cookies/' } },
] as const satisfies { id: string; paths: Record<string, string> }[];

export type RouteId = (typeof routes)[number]['id'];

const routeByCanonical = new Map<string, (typeof routes)[number]>(routes.map((route) => [route.paths.en, route]));

function pathFor(route: (typeof routes)[number], locale: Locale): string {
  return (route.paths as Record<string, string>)[locale] ?? route.paths.en;
}

function withPrefix(path: string, locale: Locale): string {
  return locale === defaultLocale ? path : `/${locale}${path}`;
}

/** Adres strony o danym id w danym języku, z prefiksem języka. */
export function routePath(id: RouteId, locale: Locale): string {
  const route = routes.find((item) => item.id === id);
  if (!route) throw new Error(`Nieznana trasa "${id}"`);
  return withPrefix(pathFor(route, locale), locale);
}

/** Zamienia kanoniczny link wewnętrzny na adres danego języka. Linki zewnętrzne, kotwice, mailto i pliki zostawia. */
export function localizeHref(href: string, locale: Locale): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  const [pathPart, ...rest] = href.split(/([#?])/);
  // Pliki statyczne (obrazy, PDF) nie mają wersji językowych.
  if (/\.[a-z0-9]+$/i.test(pathPart)) return href;
  // Link wpisany już z prefiksem języka zostaje bez zmian, żeby nie powstało /pl/pl/.
  const firstSegment = pathPart.split('/')[1];
  if (isLocale(firstSegment) && firstSegment !== defaultLocale) return href;
  const path = formatInternalLink(pathPart);
  const route = routeByCanonical.get(path);
  return withPrefix(route ? pathFor(route, locale) : path, locale) + rest.join('');
}

/** Rozpoznaje trasę i język z adresu, np. /pl/o-nas/ -> { id: 'about', locale: 'pl' }. */
export function matchRoute(pathname: string): { id: RouteId; locale: Locale } | undefined {
  const path = formatInternalLink(pathname);
  const first = path.split('/')[1];
  const locale = isLocale(first) && first !== defaultLocale ? first : defaultLocale;
  const rest = locale === defaultLocale ? path : formatInternalLink(path.slice(locale.length + 1));
  const route = routes.find((item) => pathFor(item, locale) === rest);
  return route ? { id: route.id, locale } : undefined;
}

/** Trasa bieżącej strony. Build produkcyjny dokleja ścieżkę bazową (np. /preview/default/), więc ją zdejmujemy. */
export function currentRoute(url: URL) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const pathname = base && url.pathname.startsWith(base) ? url.pathname.slice(base.length) : url.pathname;
  return matchRoute(pathname || '/');
}

/** Wszystkie wersje językowe danej trasy, do przełącznika i hreflang. */
export function alternates(id: RouteId) {
  return locales.map((locale) => ({ locale, href: routePath(id, locale) }));
}
