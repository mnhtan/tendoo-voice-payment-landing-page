---
name: Tendoo Core
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0edec'
  surface-container-high: '#ebe7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#5e3f3d'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#926e6c'
  outline-variant: '#e7bcb9'
  surface-tint: '#c0001f'
  primary: '#bb001e'
  on-primary: '#ffffff'
  primary-container: '#e7142b'
  on-primary-container: '#fffbff'
  inverse-primary: '#ffb3ae'
  secondary: '#bb0027'
  on-secondary: '#ffffff'
  secondary-container: '#e0283c'
  on-secondary-container: '#fffbff'
  tertiary: '#00647e'
  on-tertiary: '#ffffff'
  tertiary-container: '#007f9f'
  on-tertiary-container: '#fafdff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad7'
  primary-fixed-dim: '#ffb3ae'
  on-primary-fixed: '#410004'
  on-primary-fixed-variant: '#930015'
  secondary-fixed: '#ffdad8'
  secondary-fixed-dim: '#ffb3b1'
  on-secondary-fixed: '#410007'
  on-secondary-fixed-variant: '#92001c'
  tertiary-fixed: '#baeaff'
  tertiary-fixed-dim: '#75d2f6'
  on-tertiary-fixed: '#001f29'
  on-tertiary-fixed-variant: '#004d62'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
  background-subtle: '#F7F7F7'
  text-muted: '#555555'
  surface-white: '#FFFFFF'
  border-light: '#E0E0E0'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

The brand identity centers on the intersection of national heritage and technological advancement. This design system serves the Vietnamese fintech landscape by projecting **Trust, Efficiency, and Modernity**. It is designed to feel authoritative yet accessible, ensuring that complex financial tools are perceived as reliable utilities rather than intimidating technology.

The aesthetic follows a **Modern Corporate** direction. It utilizes generous whitespace to reduce cognitive load, sharp typographic hierarchies for clarity, and subtle depth cues to guide user interaction. The visual language is intentionally "clean" to emphasize precision and security, characteristics essential for a Viettel-backed fintech product.

## Colors

The palette is anchored by **Tendoo Red**, a vibrant and energetic hue that signals action and national identity. 

- **Primary & Secondary:** Red is used strategically for primary actions, brand moments, and critical feedback. The dark red variant is reserved for hover states and sophisticated accents to maintain depth.
- **Neutral Scale:** The system relies on a high-contrast text hierarchy. Pure black is avoided in favor of `#111111` for better readability on digital screens, while `#F7F7F7` provides a soft, low-strain background for dense financial data.
- **Functional Use:** White space is not just "empty"; it is a functional layer (`#FFFFFF`) used to lift cards and interactive surfaces off the light gray base.

## Typography

**Inter** is the exclusive typeface for this design system, chosen for its exceptional legibility in both Vietnamese diacritics and numerical data.

- **Weight Strategy:** Use `Bold (700)` for primary headlines to establish authority. Use `SemiBold (600)` for subheaders and interactive labels.
- **Readability:** Financial tables and data-heavy views should utilize `body-sm` with slightly increased line-height to ensure clarity.
- **Mobile Scaling:** Headlines must scale down significantly on mobile to prevent awkward text wrapping, particularly for long Vietnamese words.

## Layout & Spacing

The layout employs a **12-column fluid grid** for desktop and a **4-column grid** for mobile.

- **Rhythm:** An 8px base unit (linear scale) governs all spacing. Vertical stacks typically use 16px (`stack-md`) for related elements and 32px (`stack-lg`) to separate sections.
- **Grid Behavior:** On desktop, the main container is capped at 1280px and centered. On tablet (768px - 1024px), margins reduce to 24px. On mobile, margins are 16px.
- **Comparison Tables:** In mobile views, comparison tables should transition from horizontal layouts to "vertical card stacks" to maintain legibility without requiring horizontal scrolling.

## Elevation & Depth

This design system uses **Tonal Layering** combined with **Soft Ambient Shadows** to create a sense of hierarchy.

- **Surface 0 (Base):** `#F7F7F7` - Used for the main background.
- **Surface 1 (Cards):** `#FFFFFF` - All primary content containers. These should feature a subtle 1px border in `#E0E0E0` and a soft shadow (Offset: 0, 4px; Blur: 12px; Opacity: 4% Black).
- **Surface 2 (Floating):** Elements like dropdowns and modals use a more pronounced shadow (Offset: 0, 8px; Blur: 24px; Opacity: 8% Black) to indicate they are "above" the main UI.

## Shapes

The shape language is **Refined and Balanced**. 

Standard elements (buttons, inputs, cards) use a `0.5rem (8px)` corner radius. This provides a modern, friendly feel without losing the professional "edge" required for a financial institution. High-emphasis components like "Apply Now" buttons or promotional chips may use `rounded-xl` for increased visual distinction.

## Components

- **Product Cards:** Must include a white background, 8px border-radius, and 24px internal padding. The primary action (e.g., "Choose Plan") should be a solid Tendoo Red button at the bottom.
- **Buttons:** 
  - *Primary:* Solid `#ED1B2F` with white text.
  - *Secondary:* Ghost style with `#ED1B2F` border and text.
- **Comparison Tables:** Headers should be sticky on scroll. Use alternating row fills (`#FFFFFF` and `#F7F7F7`) to help users track data across wide screens. Highlight the "Recommended" column with a subtle red top-border.
- **Input Fields:** Use a 1px `#E0E0E0` border that transitions to Tendoo Red on focus. Labels should always be visible above the field using `label-sm`.
- **Chips/Badges:** For status (Active, Pending), use low-saturation background tints of the status color with high-saturation text to keep the UI clean.