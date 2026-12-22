import fs from 'node:fs';
import path from 'node:path';
import { load } from 'cheerio';
import { describe, expect, it } from 'vitest';
import { defaultLocale, locales } from '../i18n/config';
import { routePath, type RouteId } from '../i18n/routes';

const distRoot = path.resolve('dist');
const hasBuild = fs.existsSync(distRoot);
const baseCases: { route: RouteId; dataFile: string; sectionSelector: string }[] = [
  { route: 'about', dataFile: 'about.json', sectionSelector: '.content-rows > div' },
  { route: 'contact', dataFile: 'contact.json', sectionSelector: '.content-rows > div' },
  { route: 'service-two', dataFile: 'services-service-two.json', sectionSelector: '.content-rows > div' },
  { route: 'service-three', dataFile: 'services-service-three.json', sectionSelector: '.content-rows > div' },
  { route: 'service-one', dataFile: 'services-service-one.json', sectionSelector: '.content-rows > div' },
  { route: 'work', dataFile: 'work.json', sectionSelector: '.work-gallery > li' },
];
const pageCases = locales.flatMap((locale) => baseCases.map((item) => ({ ...item, locale, path: routePath(item.route, locale) })));

function getRenderedRoute(routePathname: string): string {
  return path.join(distRoot, ...routePathname.split('/').filter(Boolean), 'index.html');
}

describe.skipIf(!hasBuild)('shared content sections rendered output', () => {
  it.each(pageCases)('$path preserves section order, content and layout classes', ({ path: routePathname, locale, dataFile, sectionSelector }) => {
    const outputPath = getRenderedRoute(routePathname);
    // Tłumaczenie może jeszcze nie istnieć, wtedy strona renderuje się z języka domyślnego.
    const localePath = path.resolve('src/data', locale, 'pages', dataFile);
    const dataPath = fs.existsSync(localePath) ? localePath : path.resolve('src/data', defaultLocale, 'pages', dataFile);
    const pageData = JSON.parse(fs.readFileSync(dataPath, 'utf8')) as {
      sections: Array<{ heading: string; body: string }>;
    };
    const $ = load(fs.readFileSync(outputPath, 'utf8'));
    const renderedSections = $(sectionSelector);

    expect(fs.existsSync(outputPath)).toBe(true);
    expect(renderedSections).toHaveLength(pageData.sections.length);

    pageData.sections.forEach((section, index) => {
      const rendered = renderedSections.eq(index);
      expect(rendered.find('h2').text().replaceAll('\u00a0', ' ').trim()).toBe(section.heading);
      expect(rendered.find('p').text().replaceAll('\u00a0', ' ').trim()).toBe(section.body);
    });
  });
});

const legalCases = locales.flatMap((locale) =>
  (['cookies', 'privacy-policy', 'terms'] as const).map((route) => ({ locale, route, path: routePath(route, locale) })),
);

describe.skipIf(!hasBuild)('legal documents rendered output', () => {
  it.each(legalCases)('$path renders every section with company data filled in', ({ path: routePathname, locale, route }) => {
    const pageData = JSON.parse(fs.readFileSync(path.resolve('src/data', locale, 'pages', `${route}.json`), 'utf8')) as { body: string };
    const html = fs.readFileSync(getRenderedRoute(routePathname), 'utf8');
    const $ = load(html);
    const headings = pageData.body.split('\n').filter((line) => line.startsWith('## '));

    expect($('.legal-doc__body h2')).toHaveLength(headings.length);
    expect(html).not.toMatch(/\{\{[A-Z_]+\}\}/);
    expect($('.legal-doc__nav [aria-current="page"]')).toHaveLength(1);
  });
});
