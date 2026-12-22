---
name: Lane
colors:
  # Base Palette (neutral grey, no brand direction)
  surface: "#ffffff"
  surface-dim: "#f4f5f6"
  surface-bright: "#ffffff"
  surface-container-lowest: "#ffffff"
  surface-container-low: "#eceef0"
  surface-container: "#e2e5e8"
  surface-container-high: "#c8cdd2"
  surface-container-highest: "#8b9198"
  on-surface: "#15181c"
  on-surface-variant: "#50565d"
  outline: "#8b9198"
  outline-variant: "#dde0e4"
  surface-tint: "#2a2e33"

  # Semantic Tokens (graphite + light grey accent, replace per template)
  primary: "#2a2e33"
  accent: "#dfe3e8"
  on-primary: "#ffffff"
  primary-container: "#e6e8eb"
  on-primary-container: "#15181c"
  secondary: "#15181c"
  on-secondary: "#ffffff"
  secondary-container: "#eceef0"
  on-secondary-container: "#15181c"
  tertiary: "#dfe3e8"
  on-tertiary: "#15181c"
  tertiary-container: "#f1f3f5"
  on-tertiary-container: "#2a2e33"
  error: "#ef4444"
  on-error: "#ffffff"
  error-container: "#fee2e2"
  on-error-container: "#7f1d1d"
  success: "#15803d"
  on-success: "#ffffff"
  success-container: "#dcfce7"
  on-success-container: "#14532d"
  warning: "#b45309"
  on-warning: "#ffffff"
  warning-container: "#fef3c7"
  on-warning-container: "#78350f"
  info: "#2563eb"
  on-info: "#ffffff"
  info-container: "#dbeafe"
  on-info-container: "#1e3a8a"
  background: "#ffffff"
  on-background: "#15181c"
  
  # Brand Compatibility Tokens (neutral placeholders, replace per template)
  brand-primary: "#2a2e33"
  brand-accent: "#dfe3e8"
  brand-dark: "#15181c"
  brand-light: "#f4f5f6"
  brand-cream: "#ffffff"

typography:
  display:
    fontFamily: 'Manrope Variable, sans-serif'
    fontSize: 48px
    fontWeight: "400"
    lineHeight: 1.1
    letterSpacing: -0.02em
  headline:
    fontFamily: 'Manrope Variable, sans-serif'
    fontSize: 32px
    fontWeight: "400"
    lineHeight: 1.2
  title:
    fontFamily: 'Manrope Variable, sans-serif'
    fontSize: 20px
    fontWeight: "600"
    lineHeight: 1.4
  body:
    fontFamily: 'Manrope Variable, sans-serif'
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 1.5
  label:
    fontFamily: 'Manrope Variable, sans-serif'
    fontSize: 14px
    fontWeight: "600"
    lineHeight: 1

rounded:
  sm: 0.375rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1.25rem
  xl: 2rem
  full: 9999px

spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  container-px: "clamp(1.25rem, 0.5rem + 4.5vw, 6rem)"
  frame-px: "clamp(0.5rem, 0.25rem + 0.8vw, 1rem)"
  container-max: "110rem"
  frame-max: "90rem"
  section-py: "5rem"

elevation:
  soft: "0 1px 2px rgb(21 24 28 / 0.05), 0 8px 24px -14px rgb(21 24 28 / 0.22)"
  strong: "0 2px 4px rgb(21 24 28 / 0.06), 0 24px 48px -20px rgb(21 24 28 / 0.3)"

ui:
  text-on-light: "#15181c"
  text-on-light-subtle: "rgba(21, 24, 28, 0.72)"
  type-lead-tracking: "normal"
  type-lead-leading: "1.6"
  type-body-leading: "1.6"
  type-heading-tracking: "-0.02em"
  button-radius: "9999px"
  button-hover-effect: "lift"
  bg-base: "var(--color-surface-container-low)"
  bg-page: "var(--color-brand-light)"
  bg-surface: "var(--color-surface)"
  bg-accent: "var(--color-brand-primary)"

fonts:
  sans: 'Manrope Variable, sans-serif'
  heading: 'Manrope Variable, sans-serif'

animations:
  scroll: "scroll 30s linear infinite"
---

# Lane Design System

Modern, clean, and professional design system.

## 🚫 Banned UI Patterns
- **Pulsing Accent Dots**: Never use `animate-pulse` on small decorative dots or notification markers. They are considered distracting and unprofessional ("nei nawidze czegos takiego").
