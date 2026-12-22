import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { getContent } from './index';
import { defaultLocale, locales } from '../i18n/config';
import { localizeHref, matchRoute, routePath, routes } from '../i18n/routes';

const pageKeys = [
  'aboutPage',
  'contactPage',
  'cookiesPage',
  'privacyPage',
  'servicesPage',
  'servicesServiceOnePage',
  'servicesServiceTwoPage',
  'servicesServiceThreePage',
  'termsPage',
  'workPage',
] as const;

function collectJsonFiles(directory: string): string[] {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    return entry.isDirectory() ? collectJsonFiles(fullPath) : entry.name.endsWith('.json') ? [fullPath] : [];
  });
}

function keyPaths(value: unknown, prefix = ''): string[] {
  if (Array.isArray(value)) return [`${prefix}[${value.length}]`, ...value.flatMap((item, index) => keyPaths(item, `${prefix}[${index}]`))];
  if (!value || typeof value !== 'object') return [];
  return Object.entries(value).flatMap(([key, item]) => [`${prefix}.${key}`, ...keyPaths(item, `${prefix}.${key}`)]);
}

describe.each(locales)('public data contracts (%s)', (locale) => {
  const content = getContent(locale);

  it('loads the core site data through the runtime schemas', () => {
    expect(content.site.name).toBeTruthy();
    expect(content.company.email).toContain('@');
    expect(content.seo.defaultTitle).toBeTruthy();
  });

  it('loads every page through the page schema with sections', () => {
    for (const key of pageKeys) {
      const page = content[key];
      expect(page.label).toBeTruthy();
      expect(page.seo.title).toBeTruthy();
      expect(page.title).toBeTruthy();
      expect('sections' in page ? page.sections.length : page.body.length).toBeGreaterThan(0);
    }
  });

  it('localizes internal links to this language', () => {
    for (const item of content.header.items) {
      expect(matchRoute(item.href)?.locale).toBe(locale);
    }
  });
});

describe('translations', () => {
  const root = path.resolve('src/data');
  const defaultFiles = collectJsonFiles(path.join(root, defaultLocale));

  it.each(locales.filter((locale) => locale !== defaultLocale))('%s keeps the key structure of the default language', (locale) => {
    for (const file of defaultFiles) {
      const translated = file.replace(path.join(root, defaultLocale), path.join(root, locale));
      // Brak pliku jest dozwolony: treść spada wtedy do języka domyślnego.
      if (!fs.existsSync(translated)) continue;
      const read = (target: string) => JSON.parse(fs.readFileSync(target, 'utf8'));
      expect(keyPaths(read(translated)), path.relative(root, translated)).toEqual(keyPaths(read(file)));
    }
  });
});

describe('routes', () => {
  it('maps every route to a unique path in every language', () => {
    for (const locale of locales) {
      const paths = routes.map((route) => routePath(route.id, locale));
      expect(new Set(paths).size).toBe(paths.length);
      for (const route of routes) expect(matchRoute(routePath(route.id, locale))).toEqual({ id: route.id, locale });
    }
  });

  it('keeps external links, anchors and files unchanged', () => {
    for (const locale of locales) {
      expect(localizeHref('https://example.com/', locale)).toBe('https://example.com/');
      expect(localizeHref('#main', locale)).toBe('#main');
      expect(localizeHref('/images/og-default.webp', locale)).toBe('/images/og-default.webp');
    }
    for (const locale of locales.filter((code) => code !== defaultLocale)) {
      const localized = routePath('about', locale);
      expect(localizeHref(localized, locale)).toBe(localized);
    }
  });
});
