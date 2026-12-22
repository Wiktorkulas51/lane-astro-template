# Component catalog

## Shared UI

- `src/components/ui/atoms/` contains buttons, headings, text, labels, inputs, icons and logos.
- `src/components/ui/layout/` contains containers, sections, grids and stacks.
- `src/components/ui/molecules/` contains navigation, footer, section headers and reusable content groups.

### Page building blocks

- `Navbar` with `layout="pill"` (default in `Layout.astro`): a fixed pill on the frame edge that narrows on scroll, with a sliding hover background and a services dropdown built from `header.json` children and `services.json` images. Other layouts: `centered`, `floating`, `local`, `plain`.
- `PageHero` variants: `banner` (classic subpage header with a background photo, breadcrumbs, title and lead), `media` (text box next to a photo), `shader` and `compact` (light card for text and legal pages).
- `ServiceSidebar`: service list with the current page highlighted and a phone card. Wrap the main column and the sidebar in `.service-layout`.
- `ContactForm`: fields, labels and messages come from `src/data/<locale>/global/form-messages.json`. The service dropdown uses the Starwind `Select`. An empty `endpoint` keeps the form in demo mode and tells the visitor that nothing was sent.

## Header and footer variants

`src/layouts/Layout.astro` selects the header with `navbarLayout` (`centered`, `floating`, `local`, `plain`) and `navbarTheme` (`transparent`, `light`, `dark`). The footer is `src/components/ui/molecules/Footer.astro`. Copy and links live in `src/data/<locale>/navigation/header.json` and `footer.json`.

## Starwind UI

All source owned Starwind components are in `src/components/starwind/`. The repository includes the complete installed Astro component set. Prefer these components for dialogs, menus, forms, tabs, selects, accordions, tooltips and other interactive patterns.

Do not add another visual component library to the project without a documented architectural decision.
