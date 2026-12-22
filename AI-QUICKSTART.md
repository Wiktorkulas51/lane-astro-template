# AI Quickstart

Lane is structured for AI assisted development with Cursor, Claude, Codex and GitHub Copilot.

## First steps

```bash
npm ci
```

Run `npm run dev` to open the site locally.

Read `AGENTS.md`, then inspect `docs/ai/architecture.md`, `docs/ai/content-map.md` and `docs/ai/component-catalog.md`.

## Common workflow

1. Identify the requested page, section or content file.
2. Read the closest existing component and its data contract.
3. Change data before changing markup when the request is content related.
4. Reuse Starwind and shared UI components before creating new components.
5. Run `npm run ai:check`.
6. Review the result in the browser.

## Useful prompts

```text
Change the homepage headline while preserving the existing section structure and data contracts.
```

```text
Replace the color palette using the documented design tokens. Do not add hardcoded brand colors.
```

```text
Add a new service card using the existing section data structure and the current UI components.
```

```text
Add a new language while preserving the existing content structure, accessible labels and internal URL format.
```

## Validation commands

```bash
npm run ai:check
npm run check:public
npm run build
```
