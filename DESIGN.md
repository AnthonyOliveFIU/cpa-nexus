---
name: CPA Nexus
description: Quiet, institutional accounting, tax, audit, and CPA Evolution research workbench with Prometric-style exam simulation.
colors:
  paper-ground: "#f8f9fb"
  sidebar-ground: "#f2f4f7"
  surface-sheet: "#ffffff"
  surface-subtle: "#eff1f5"
  surface-hover: "#e5e9f0"
  ink-primary: "#0f172a"
  ink-secondary: "#334155"
  ink-muted: "#4f5968"
  institutional-navy: "#12345d"
  institutional-navy-hover: "#0b2444"
  navy-tint: "#edf2f8"
  prometric-slate: "#10233e"
  mastery-green: "#0d7a43"
  mastery-tint: "#eaf6ef"
  warning-amber: "#92400e"
  warning-tint: "#fef6ea"
  advanced-violet: "#4c1d95"
  advanced-tint: "#f3effd"
  danger-red: "#b91c1c"
  dark-ground: "#0b0e14"
  dark-sidebar: "#10141c"
  dark-sheet: "#131822"
  dark-ink: "#f1f5f9"
  dark-navy-text: "#7aa7e0"
  dark-navy-btn: "#2563eb"
typography:
  headline:
    fontFamily: "Georgia, \"Times New Roman\", serif"
    fontSize: "2.15rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"Segoe UI\", system-ui, sans-serif"
    fontSize: "1.06rem"
    fontWeight: 650
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"Segoe UI\", system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "0em"
  label:
    fontFamily: "\"SF Mono\", \"Cascadia Code\", Consolas, monospace"
    fontSize: "0.8rem"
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
    backgroundColor: "{colors.institutional-navy}"
    textColor: "{colors.surface-sheet}"
    rounded: "{rounded.sm}"
    padding: "8px 15px"
  button-primary-hover:
    backgroundColor: "{colors.institutional-navy-hover}"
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

# Design System: CPA Nexus

## Overview

CPA Nexus is designed as an institutional accounting and tax research workbench modeled after Big-4 technical libraries and financial terminals: cool neutral paper surfaces, editorial Georgia serif display headers paired with crisp sans body copy and tabular monospace codes, locked left navigation (`256px`), and deep institutional navy reserved for active routes, code identifiers, and primary actions.

## Visual Direction

- **Mode:** Both (`light` and `dark` via `[data-theme="dark"]`).
- **Personality:** Authoritative, calm, uncluttered. Zero promotional KPI tiles, zero multicolored category borders, and zero ornamental pill clouds on the Executive Overview.
- **Density:** Comfortable reading measure (`68ch`) inside the Topic Reader paired with compact monochrome section rows (`Core` and `Discipline` quadrants) on the Executive Overview.

## Design Rules

1. **The Institutional Accent Rule:** Institutional Navy (`#12345d` in light mode, `#7aa7e0` / `#2563eb` in dark mode) is reserved strictly for active navigation, section codes (`FAR`, `AUD`, `REG`, `BAR`, `ISC`, `TCP`), and primary CTAs—never for multicolored section accents or low-contrast gold text.
2. **The No Side-Tab Rule:** All banners and callouts (including the `CPA Rule & Exam Alert` callout and section headers) use uniform 1px full-perimeter borders (`rgba(15, 23, 42, 0.09)` in light, `rgba(255, 255, 255, 0.09)` in dark), never thick `border-left` or `border-top` stripes.
3. **The 16px Monochrome Icon Rule:** Section rows across both the locked sidebar and the 2-column matrix use `16px` single-stroke monochrome icons inheriting `currentColor`.
4. **The Offline KaTeX & Tabular Figures Rule:** Quantitative accounting ratios, lease formulas, and tax schedules render locally via bundled KaTeX with `Copy LaTeX` controls and tabular numeric alignment.

## Architecture Notes

- **Locked Left Navigation (`256px`):** Fixed to viewport height on desktop (`> 820px`) with scroll-independent primary routes (`Overview`, `Exam Simulator`, `My Progress`, `Topic Index`, `Flagged`) plus the 6 CPA Evolution sections and bottom persistence/sync controls.
- **Persistence & Cross-Device Sync:** Local state (`completed`, `pinned`, `concepts`, `quickChecks`, `notes`, `lastUnitId`, `customUnits`, `customLinks`, `examHistory`) persists across `localStorage` (`cpa-nexus-state-v1`), `IndexedDB` (`cpaNexusDB`), and `?sync=` URL links (`CPANXZ:` / `CPANX1:`).
- **Prometric Simulator Integrity:** Preserves the Prometric slate header (`#10233e`), countdown/study timer, built-in 4-function calculator, MCQ testlets, interactive Task-Based Simulations (Journal Entries, Schedules, Ratios), and AICPA-style 50/50 scaled CPA scoring (`75` passing benchmark).
