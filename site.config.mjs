// Neutral defaults: a build without environment variables serves from the site root.
const DEFAULT_SITE_URL = 'https://example.com/';
const DEFAULT_BASE_PATH = '/';

const configuredSiteUrl = process.env.PUBLIC_SITE_URL?.trim();
const configuredBasePath = process.env.PUBLIC_BASE_PATH?.trim();

export const SITE_URL = configuredSiteUrl || DEFAULT_SITE_URL;
export const SITE_BASE_PATH = configuredBasePath || DEFAULT_BASE_PATH;
export const ACTIVE_TEMPLATE = 'default';
// Język domyślny działa bez prefiksu w adresie, pozostałe dostają /<kod>/.
// Kolejny język: dopisz kod tutaj, metadane w src/i18n/config.ts i treść w src/data/<kod>/.
export const SITE_LOCALE = 'en';
export const SITE_LOCALES = ['en', 'pl'];

export const TEMPLATE_CONFIG = {
  id: 't018',
  name: 'Lane',
  version: '0.1.0',
};

export const BUILD_SCOPE = {
  pages: [],
  forceRemove: ['dev', 'qa'],
  images: true,
};

export const siteConfig = {
  name: 'Lane Szkoła Jazdy',
  description: 'Szkoła jazdy w Katowicach, strona po polsku i angielsku.',
  locale: SITE_LOCALE,
};
