---
name: Alpine Ink & Atmospheric Glass
colors:
  background: '#f4f6fa'
  on-background: '#0d1321'
  surface: '#ffffff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#edf1f7'
  surface-container: '#e4eaf3'
  surface-container-high: '#dae2ee'
  on-surface: '#0d1321'
  on-surface-variant: '#475569'
  outline: '#94a3b8'
  outline-variant: '#cbd5e1'
  primary: '#1d4ed8'
  on-primary: '#ffffff'
  primary-container: '#dbeafe'
  on-primary-container: '#1e3a8a'
  secondary: '#0f172a'
  on-secondary: '#f8fafc'
  glass-canvas: '#0b1326'
  on-glass: '#f8fafc'
  on-glass-variant: '#cbd5e1'
  glass-accent: '#93c5fd'
  error: '#b91c1c'
  error-container: '#fee2e2'
  on-error-container: '#7f1d1d'
  success: '#15803d'
  success-container: '#dcfce7'
  on-success-container: '#14532d'
typography:
  display-hero:
    fontFamily: Plus Jakarta Sans
    fontSize: 68px
    fontWeight: '700'
    lineHeight: 68px
    letterSpacing: -0.04em
  heading-section:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 30px
    letterSpacing: -0.025em
  body-base:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 25px
    letterSpacing: '0'
  label-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: '0'
rounded:
  sm: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
---

# Design System: Alpine Ink & Atmospheric Glass

## 1. Visual Theme & Atmosphere

Smooth Interactions v2 pairs crisp editorial light geometry with full-bleed Atmospheric Glass showcase bands. Rather than floating isolated widgets inside repetitive beige cards, the interface alternates between high-clarity **Cool Porcelain (`#f4f6fa`)** architectural splits and deep **Midnight Sapphire (`#0b1326`)** glass chambers lit by diffused cerulean and horizon glow gradients.

The mood is tactile, calm, and physical. Every state transition relies on compositor-friendly geometry (`transform`, `opacity`, `clip-path`, `backdrop-filter`), critically damped springs (`cubic-bezier(0.22, 1, 0.36, 1)` fallback and `linear()` spring overrides), and subtle optical blur masking so rapid interface transitions feel continuous rather than snapped.

## 2. Color Palette & Roles

### Primary Foundation
- **Cool Porcelain (`#f4f6fa`)**: Light page background outside Atmospheric Glass bands, chosen for clean optical clarity without warm beige muddiness.
- **Crisp Paper (`#ffffff`)**: Primary light interactive prototype stage and elevated control fill.
- **Soft Slate Wash (`#edf1f7`)**: Recessed wells, segmented tracks, and subtle surface tinting replacing nested bordered cages.
- **Midnight Sapphire (`#0b1326`)**: Full-bleed Atmospheric Glass hero and showcase band base canvas, layered with Deep Cerulean (`#1e3a8a`) and Sky Mist (`#0ea5e9`) ambient glow.

### Accent & Interactive
- **Electric Cobalt (`#1d4ed8`)**: Primary interactive focus ring, scroll progress hairline, active tab/mode selection, and primary action accent on light surfaces.
- **Ice Sky (`#93c5fd`)**: Luminous focus highlights and accent indicators inside Midnight Sapphire Atmospheric Glass bands.
- **Frosted Glass Standard (`rgba(255, 255, 255, 0.11)`)**: Standard frosted panel surface paired with `backdrop-filter: blur(20px)` and a `1px solid rgba(255, 255, 255, 0.22)` specular rim.
- **Frosted Glass Elevated (`rgba(255, 255, 255, 0.19)`)**: Focal glass overlays and active hover flaps paired with `backdrop-filter: blur(36px)` and top-edge inner shine (`inset 0 1px 0 rgba(255, 255, 255, 0.3)`).

### Typography & Text Hierarchy
- **Deep Ink (`#0d1321`)**: Headlines, interactive labels, and primary body prose on light surfaces.
- **Muted Slate (`#475569`)**: Supporting descriptions and secondary metadata on porcelain (`> 7:1` WCAG AA/AAA contrast).
- **Luminous White (`#ffffff`)** and **Silver Mist (`#dae2fd`)**: Primary and secondary text strictly reserved for dark Atmospheric Glass bands.

### Functional States
- **Signal Emerald (`#15803d`)** on Mint Tint (`#dcfce7`): Verified OTP, completion rings, and copy confirmations.
- **Signal Crimson (`#b91c1c`)** on Rose Tint (`#fee2e2`): Declined payment feedback, wrong OTP shake states, and removed phrase indicators.

## 3. Typography Rules

### Hierarchy & Weights
- **Display Font (`Plus Jakarta Sans`)**: Tight `-0.04em` tracking and `1.0` line-height for the monumental opening `<h1>`, with `-0.025em` tracking for chapter and study `<h2>` titles.
- **Body & Controls (`Inter`)**: Clean neo-grotesk legibility across a disciplined three-size body scale (`1.5rem` section headings, `1rem` body prose and lists, `0.875rem` secondary controls and captions), with `font-variant-numeric: tabular-nums` locked on rolling counters, temperatures, durations, and prices.
- **Code Tokens**: Monospace is restricted strictly to real `<pre><code>` SDK blocks and API key strings.

### Spacing Principles
- Body prose stays capped at `<= 65ch` with `1.6` line-height and zero uppercase tracked-out eyebrow kickers or non-interactive metadata pills.
- All spacing steps sit cleanly on the `0.25rem` (`4px`) rhythm (`0.5rem`, `0.75rem`, `1rem`, `1.5rem`, `2rem`, `3rem`, `4rem`).

## 4. Component Stylings

### Buttons & Selection Controls
- One primary CTA per section (`min-height: 2.75rem` for comfortable touch targets); mode and language switches use connected segmented tracks with spring-driven sliding thumbs rather than button clusters.
- Interactive press feedback applies a brisk `scale(0.97)` transition (`140ms`) with explicit transition properties (never `transition: all`).

### Editorial Splits & Glass Showcase Panels
- Light sections separate via generous whitespace and `1px solid #cbd5e1` hairline dividers in asymmetric `1fr / 1.25fr` editorial splits with zero card-in-card nesting.
- Atmospheric Glass panels use `1rem` (`16px`) corners, `backdrop-filter: blur(20px)`, `1px` translucent white edge refraction, and soft diffused elevation (`0 8px 32px rgba(0, 0, 0, 0.18)`).

### Native Accordions & Discrete Overlays
- FAQ rows use semantic `<details>` and `<summary>` elements with `interpolate-size: allow-keywords` and `::details-content` smooth block-size expansion, avoiding headings inside `<summary>`.
- Transient overlays (Undo snackbar, checkout error feedback, fact chips) enter cleanly with `@starting-style` and `transition-behavior: allow-discrete`.

## 5. Layout Principles

### Grid & Structure
- Full-bleed edge-to-edge bands (`width: 100%`) contain centered inner rails (`max-width: 68rem`) with generous `1.5rem` inline breathing room.
- Mobile viewports (`< 840px`) collapse editorial splits smoothly to single-column flow with `44px` minimum interactive targets and zero horizontal overflow.

## 6. Design System Notes for Generation

- Open with the full-bleed Midnight Sapphire Atmospheric Glass hero directly at the top (`<h1>` plus one concise sentence, one primary comparison link, and a live interactive glass dial/scrubber preview above the fold).
- Never render pre-heading eyebrow labels, numeric prefixes, decorative non-interactive pills, em-dashes, or `< 13px` text above the fold.
- Pair every visual change with accessible DOM semantics (`<label>` inputs, logical heading order, `prefers-reduced-motion` and `?reduce=1` support).
