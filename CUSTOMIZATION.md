# Lane, customization guide

This guide explains the safest way to adapt Lane for a new brand.

## Start here

```bash
npm ci
npm run dev
```

The homepage is assembled from JSON data. Change content in `src/data`, not directly in Astro components.

## Brand and company data

Update:

```text
src/data/<locale>/global/company.json
src/data/<locale>/global/seo.json
src/data/<locale>/navigation/header.json
src/data/<locale>/navigation/footer.json
site.config.mjs
```

Use `company.json` for company details, branding and social links. Use `seo.json` for page titles, descriptions and indexing settings.

## Homepage content

Lane uses the following data files:

```text
src/data/<locale>/global/site.json
src/data/<locale>/global/company.json
src/data/<locale>/global/seo.json
src/data/<locale>/navigation/header.json
src/data/<locale>/navigation/footer.json
src/data/<locale>/sections/hero.json
src/data/<locale>/sections/services.json
src/data/<locale>/sections/testimonials.json
src/data/<locale>/sections/cta.json
```

Update the relevant JSON files when changing site content. Keep content separate from Astro components.

## Images

Place source images in `src/assets/raw/`. Run `npm run assets:img` to generate WebP and AVIF variants in `public/assets/images/`.

Use descriptive `alt` text for every image. Do not put private client assets into the repository.

## Colors and typography

Review the design tokens in `design/`, `src/styles/themes.css` and `src/styles/global.css`. Keep token names stable so existing components continue to work.

## Validation

```bash
npm run check
npm run build
```

Open the generated site on desktop and mobile before publishing.
