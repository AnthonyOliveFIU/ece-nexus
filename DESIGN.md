---
name: ECE Nexus
description: Calm, offline-capable Electrical & Computer Engineering handbook and study workbench.
colors:
  paper-ground: "#fafaf9"
  surface-sheet: "#ffffff"
  surface-subtle: "#f3f3f1"
  surface-hover: "#eaeae7"
  ink-primary: "#18181b"
  ink-secondary: "#43434a"
  ink-muted: "#575760"
  blueprint-cobalt: "#0f52ba"
  blueprint-cobalt-hover: "#0b4196"
  blueprint-tint: "#eef4fc"
  mastery-green: "#0d7a43"
  mastery-tint: "#eaf6ef"
  warning-amber: "#92400e"
  warning-tint: "#fef6ea"
  advanced-violet: "#5b21b6"
  advanced-tint: "#f3effd"
  danger-red: "#b91c1c"
  dark-ground: "#0b0c0f"
  dark-sheet: "#12141a"
  dark-ink: "#f4f4f5"
  dark-cobalt: "#60a5fa"
typography:
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"Inter\", \"Segoe UI\", system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"Inter\", \"Segoe UI\", system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 650
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"Inter\", \"Segoe UI\", system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "\"SF Mono\", \"Cascadia Code\", \"JetBrains Mono\", Consolas, monospace"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.02em"
rounded:
  xs: "6px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "12px"
  md: "20px"
  lg: "28px"
  xl: "40px"
components:
  button-primary:
    backgroundColor: "{colors.blueprint-cobalt}"
    textColor: "{colors.surface-sheet}"
    rounded: "{rounded.sm}"
    padding: "8px 15px"
  button-primary-hover:
    backgroundColor: "{colors.blueprint-cobalt-hover}"
  button-subtle:
    backgroundColor: "{colors.surface-sheet}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.sm}"
    padding: "8px 15px"
  card-sheet:
    backgroundColor: "{colors.surface-sheet}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
    padding: "18px 21px"
  input-search:
    backgroundColor: "{colors.surface-sheet}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.sm}"
    padding: "7px 60px 7px 35px"
---

# Design System: ECE Nexus

## Overview

**Creative North Star: "The Desk-Side Engineering Handbook"**

ECE Nexus is designed like a well-typeset technical reference manual kept open next to an oscilloscope or laptop: warm paper surfaces, dark legible ink, generous whitespace, and a single blueprint-cobalt accent reserved strictly for active navigation, unit identifiers, and primary actions.

Rather than mimicking a generic SaaS dashboard with `0%` progress gauges and heavy 12-card grids, the system locks a slim `256px` left navigation rail (`position: fixed`) grouped into four domains with crisp `16px` monochrome technical icons, keeps the Overview inside a single compact 2×2 domain matrix, and gives reading surfaces a `68ch` prose measure alongside a sticky workbench column.

**Key Characteristics:**
- Warm-paper light ground (`#fafaf9`) and slate-charcoal dark ground (`#0b0c0f`) with flat `1px` hairline borders.
- Locked left navigation sidebar with 16px monochrome field icons (no color dots) and independent scrolling.
- Zero decorative gradients, zero one-sided accent stripes, and zero `0%` hero dashboard gauges.
- Offline KaTeX formula cards with one-click LaTeX copying and tabular numeric alignment throughout.

## Colors

A restrained monochrome paper-and-ink palette anchored by one technical blueprint accent.

### Primary
- **Blueprint Cobalt** (`#0f52ba` light / `#60a5fa` dark text, `#2563eb` dark button fill): Used for primary actions (`Resume Unit`, `Open Video`, `Save Unit`), unit codes (`PWR-01`, `RF-03`), active outline items, and keyboard focus rings.

### Neutral
- **Warm Paper Ground** (`#fafaf9` light / `#0b0c0f` dark): Page canvas behind reading sheets and domain groups.
- **Surface Sheet** (`#ffffff` light / `#12141a` dark): Primary content containers, syllabus lists, equation cards, and modals.
- **Subtle Surface** (`#f3f3f1` light / `#191c24` dark): Hover states, segmented control tracks, and note textareas.
- **Primary Ink** (`#18181b` light / `#f4f4f5` dark): Headings, unit titles, and rendered formulas.
- **Muted Metadata** (`#575760` light / `#98a0b0` dark): Timestamps, resource counts, and secondary descriptions (all >= 5.8:1 against their background).

### Named Rules
**The Quiet Accent Rule.** Blueprint Cobalt is reserved for interactive controls, unit identifiers, and active focus states—never for decorative borders or multi-card color coding.

## Typography

**Display & Body Font:** `-apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "Segoe UI", system-ui, sans-serif`
**Label / Code Font:** `"SF Mono", "Cascadia Code", "JetBrains Mono", Consolas, monospace`

**Character:** Crisp platform UI sans for long-form comprehension paired strictly with monospace for unit identifiers, keyboard hints, and LaTeX copy utilities.

### Hierarchy
- **Headline** (`700`, `2.25rem` desktop / `1.65rem` mobile, `1.15` line-height, `-0.03em` tracking): Page titles and active unit headings.
- **Title** (`650`, `1.2rem`, `1.25` line-height): Domain headings and unit reader section headers.
- **Body** (`400`, `0.9375rem`, `1.6` line-height): Summaries, concept rows, and study notes (`68ch` max reading column).
- **Label / Code** (`600`, `0.8125rem`, `0.02em` tracking): Discipline codes (`ANA`, `RF`, `PWR`), unit codes (`RF-03`), and `Copy LaTeX` controls.

### Named Rules
**The Prose Measure Rule.** Reading columns in the Unit Reader never exceed `68ch`, ensuring equations and technical explanations scan comfortably on wide monitors.

## Layout

## Layout

A master-detail frame with a `256px` locked left sidebar (`position: fixed; top: 0; bottom: 0`) and a scrolling main column (`margin-left: 256px`, content capped at `1060px` with `2rem` desktop gutters) topped by a sticky search & breadcrumb bar. On the Hub, the 12 disciplines sit in a compact 2×2 domain matrix so the overview fits inside a single desktop viewport. On the Unit Reader, the layout splits into a `minmax(0, 68ch)` article column and a sticky `minmax(250px, 300px)` workbench aside, collapsing cleanly into a single stack below `1120px`. Mobile (`<= 820px`) collapses the sidebar into an off-canvas drawer paired with a fixed bottom tab bar (`>= 0.72rem` labels, `>= 46px` touch targets).

## Elevation & Depth

Surfaces are flat by default and separated by `1px solid` hairline borders (`rgba(24, 24, 27, 0.09)` light / `rgba(255, 255, 255, 0.09)` dark) and tonal stepping between ground (`#fafaf9`) and sheet (`#ffffff`). Shadows appear only on floating overlays (`--shadow-lg`) and active segmented pills (`--shadow-sm`).

### Named Rules
**The Hairline-First Rule.** Group related rows inside a single bordered sheet separated by `1px` dividers rather than wrapping every item in its own shadowed card.

## Shapes

Consistent, calm geometry: `12px` radius for primary sheets, equation cards, and domain lists; `8px` radius for buttons, search inputs, and compact pills; `16px` radius for desktop dialogs (converting to `20px 20px 0 0` bottom sheets on viewports `<= 640px`).

## Components

### Buttons
- **Primary:** Solid Blueprint Cobalt (`#0f52ba` light / `#2563eb` dark) with `#ffffff` label, `8px` radius, `8px 15px` padding.
- **Subtle:** Sheet background (`#ffffff` / `#12141a`) with `1px` border, darkening to hover surface (`#eaeae7` / `#212530`).
- **Mastery Toggle:** Outlined circle/button transitioning to solid Mastery Green (`#0d7a43`) with white checkmark on completion.

### Cards & Lists
- **Domain Directory & Syllabus Lists:** Grouped containers (`12px` radius, `1px` border) with full-width rows separated by `1px` horizontal hairlines.
- **Engineering Note:** Full `1px` tinted border (`--accent-soft` fill) with a leading info icon and `Engineering Note` heading—no one-sided accent stripe.
- **Equation Card:** Sheet container with formula title, `Copy LaTeX` action, scrollable KaTeX display block, and bottom-bordered variable legend.

### Navigation
- **Locked Left Rail:** Fixed `256px` sidebar with top views (`Handbook`, `All Units`, `Pinned`), 4 domain groups with `16px` monochrome technical SVG icons, and compact bottom utilities (`Add Study Unit`, `Backup`, `Theme`).
- **Top Bar:** Sticky breadcrumb trail + `Ctrl+K` search input.
- **Reader Sequence:** Matching `Previous / Next` navigation at both the top toolbar and bottom footer, plus an interactive `In This Discipline` jump list in the right aside.

## Do's and Don'ts

### Do:
- **Do** keep all functional UI text `>= 11.5px` (`0.72rem`+) and maintain `>= 4.5:1` contrast across both light and dark themes.
- **Do** use `16px` monochrome technical line icons (`stroke-width: 1.75`) for the 12 fields of study rather than color dots.
- **Do** use monospace strictly for unit codes (`PWR-01`), keyboard hints (`Ctrl K`), and formula utilities.
- **Do** preserve full `1px` borders on callouts and grouped lists.

### Don't:
- **Don't** reintroduce colored dots on fields of study or a `0%` hero progress gauge on the landing page.
- **Don't** put multi-line descriptions back onto the Hub overview; keep the Hub to a single calm screen.
- **Don't** use `border-left` accent stripes on rounded callout boxes.
- **Don't** place tiny uppercase eyebrows/kickers above primary headings.
