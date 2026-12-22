# Contributing to Lane

Lane is designed for human and AI assisted development. Keep changes focused, readable and safe to publish.

Before opening a change:

```bash
npm run ai:check
```

When adding a component, inspect the existing Starwind and shared UI layers first. When changing content, edit the matching JSON data file instead of hardcoding copy in an Astro component.

Do not commit secrets, private assets, local paths, client data, build output or dependency directories.
