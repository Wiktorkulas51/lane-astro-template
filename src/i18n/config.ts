import { SITE_LOCALE, SITE_LOCALES } from '../../site.config.mjs';

export type Locale = string;

interface LocaleMeta {
  /** Nazwa języka w tym języku, pokazywana w przełączniku. */
  label: string;
  /** Krótki kod na przycisku przełącznika. */
  short: string;
  hreflang: string;
  ogLocale: string;
}

export const localeMeta: Record<Locale, LocaleMeta> = {
  en: { label: 'English', short: 'EN', hreflang: 'en', ogLocale: 'en_US' },
  pl: { label: 'Polski', short: 'PL', hreflang: 'pl', ogLocale: 'pl_PL' },
};

export const defaultLocale: Locale = SITE_LOCALE;
export const locales: Locale[] = SITE_LOCALES;

for (const code of locales) {
  if (!localeMeta[code]) throw new Error(`Brak metadanych języka "${code}" w src/i18n/config.ts`);
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && locales.includes(value);
}

/** Język bieżącej strony. Astro wylicza go z adresu na podstawie konfiguracji i18n. */
export function getLocale(astro: { currentLocale?: string }): Locale {
  return isLocale(astro.currentLocale) ? astro.currentLocale : defaultLocale;
}
