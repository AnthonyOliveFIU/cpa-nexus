# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
CPA candidates and accounting/tax professionals preparing for the Uniform CPA Examination (FAR, AUD, REG, BAR, ISC, TCP) or referencing authoritative ASC, AU-C, and IRC rules.

## Product Purpose
CPA Nexus is an institutional-grade, offline-capable CPA Evolution reference repository and Prometric-style mock exam simulator combining 60 authoritative units, KaTeX financial/tax formulas, 60 MCQs, 12 interactive Task-Based Simulations, persistent workpaper notes, and cross-device progress sync.

## Positioning
Zero-install static HTML/CSS/JS + offline KaTeX knowledge base and full mock exam simulator (`localStorage` + `IndexedDB` persistence + 1-Tap Sync Links) with zero login or server dependency.

## Operating Context
Runs locally (`file://`) and on GitHub Pages (`https://anthonyolivefiu.github.io/cpa-nexus/`). Users alternate between quick authoritative lookup (`Ctrl+K` / `/`), focused unit study with workpaper notes, tracking readiness in My Progress, and timed Prometric MCQ/TBS mock exams.

## Capabilities and Constraints
- Must remain zero-build vanilla HTML/CSS/JS with offline KaTeX (`vendor/katex/`) and data split across `data/cpa_core.js`, `data/cpa_disciplines.js`, and `data/cpa_exams.js`.
- Must preserve `localStorage` key `cpa-nexus-state-v1`, IndexedDB `cpaNexusDB`, `?sync=` 1-Tap Sync Links, `CPANXZ:`/`CPANX1:` recovery codes, and all Prometric simulator mechanics (60 MCQs, 12 TBS tables, built-in calculator, 50/50 weighted CPA scoring).

## Brand Commitments
- Name: **CPA Nexus** (CPA Research & Exam Reference).
- Tone: Institutional, authoritative, executive accounting & tax desk—calm and uncluttered, never noisy or gamified.

## Accessibility & Inclusion
- WCAG AA contrast (`>= 4.5:1` body/UI text, `>= 3:1` large text/controls) in both Light and Dark themes.
- Minimum `11.5px` (`0.72rem`) functional UI text, `>= 44px` mobile touch targets, clear `:focus-visible` outlines, and `prefers-reduced-motion` support.
