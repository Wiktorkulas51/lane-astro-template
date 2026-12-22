# Lane, AI Context

Lane is an Astro website template with explicit page files, JSON content, shared UI components, design tokens, and a small asset pipeline. It does not use PageBuilder, Studio, a component registry, or a catch-all page renderer.

## Start here

1. Read `AI-QUICKSTART.md`, `README.md`, and the relevant files in `docs/ai/`.
2. Inspect the current page, component, data contract, and `site.config.mjs` before editing.
3. Preserve existing changes and keep edits scoped to the requested behavior.

## Architecture

| Concern | Source |
| --- | --- |
| Routes and translated slugs | `src/i18n/routes.ts`, rendered by `src/pages/[...path].astro` |
| Page markup | `src/views/` |
| Languages | `SITE_LOCALES` and `SITE_LOCALE` in `site.config.mjs`, labels in `src/i18n/config.ts` |
| Content per language | `src/data/<locale>/global/`, `navigation/`, `sections/`, `pages/` |
| Short UI strings | `src/i18n/ui.ts` |
| Shared UI and layout | `src/components/ui/` |
| Source owned Starwind components | `src/components/starwind/` |
| Page layout and SEO output | `src/layouts/Layout.astro` |
| Build scope and site URL | `site.config.mjs` |

Change JSON first for copy, navigation, metadata, and section content. Read content with `getContent(getLocale(Astro))`, never by importing JSON directly. Keep page markup in its view and reuse the existing UI primitives.

## Languages

- The default language has no URL prefix; every other language uses `/<locale>/`.
- Write internal links in every language's JSON as canonical English paths, e.g. `/about/`. `getContent` rewrites every `href` and `*Href` to the target language.
- To add a language: add its code to `SITE_LOCALES`, its labels to `localeMeta`, its slugs to `routes`, and a translated copy of `src/data/<default>/` in `src/data/<locale>/`. A missing file falls back to the default language. The data contract test checks that translated files keep the default key structure.

## Visual changes

- Read `design/default.md`, `src/styles/global.css`, the theme tokens, and the closest existing UI component before changing layout or styling.
- Use documented color and typography tokens. Keep layouts mobile first and preserve visible focus states and reduced-motion support.
- Reuse the shared `Button`, `Heading`, `Text`, `Section`, and `Container` components where they fit.

## Links and routes

- Use trailing slashes for internal page links.
- Every internal link in JSON or static Astro markup must point to a canonical path in `src/i18n/routes.ts`.
- When adding a route, add it to `routes`, create its view in `src/views/`, and render it in `src/pages/[...path].astro`.
- Do not treat successful TypeScript checks as proof that routes exist.

## Asset pipeline

- Keep original media recoverable until generated output has been validated.
- Run `npm run assets:img` or `npm run assets:videos` only when the task involves those assets.
- Asset processing errors must produce a nonzero exit code so CI and callers can detect incomplete output.
- Do not commit generated `dist/`, `.astro/`, `node_modules/`, or local audit artifacts.

## Validation

Use the narrowest relevant check while editing. Before handoff, run:

```bash
npm run ai:check
npm run build
```

Useful focused commands include `npm run check`, `npm run check:links`, `npm run check:seo`, `npm run check:images`, and `npm run check:build-output`.
