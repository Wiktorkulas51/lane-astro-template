import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import { defaultLocale, locales } from '../i18n/config';

describe.each(locales)('SEO contract (%s)', (locale) => {
  // Bez tłumaczenia SEO działa fallback na język domyślny, tak jak w getContent.
  const localePath = `src/data/${locale}/global/seo.json`;
  const seoPath = fs.existsSync(localePath) ? localePath : `src/data/${defaultLocale}/global/seo.json`;
  const seo = JSON.parse(fs.readFileSync(seoPath, 'utf8')) as Record<string, unknown>;

  it('contains the required default metadata', () => {
    expect(seo.defaultTitle).toEqual(expect.any(String));
    expect(String(seo.defaultTitle).trim()).not.toBe('');
    expect(seo.defaultDescription).toEqual(expect.any(String));
    expect(String(seo.defaultDescription).trim()).not.toBe('');
    expect(seo.defaultOgImage).toEqual(expect.stringMatching(/^\//));
  });

  it('uses explicit boolean indexing flags', () => {
    expect(typeof seo.index).toBe('boolean');
    expect(typeof seo.follow).toBe('boolean');
  });
});
