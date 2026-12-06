---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["styles.css","app.js","data/cpa_core.js","data/cpa_disciplines.js","data/cpa_exams.js"]
---

# Surface Brief: CPA Nexus (`index.html`)

- **Scope & Mode:** Whole-app redesign (Read + Operate hybrid; `read` primary for Executive Overview, Section Syllabus, My Progress, and 68ch Topic Reader; `operate` for Search Index and Prometric Exam Simulator).
- **Audience & Job:** CPA candidates and accounting professionals conducting rapid GAAP/GAAS/IRC research, tracking blueprint mastery across 6 CPA Evolution sections, and running timed Prometric-style MCQ + Task-Based Simulation mocks.
- **Confirmed User Priorities:** Remove promotional KPI cards, 10-pill keyword boxes, gold low-contrast accents, `border-left` side-tabs, and `Inter` slop; establish an institutional accounting/tax desk aesthetic with minimal visual clutter, a locked `256px` left navigation rail, `16px` monochrome icons, a dedicated `My Progress` view, and a clean 2-column Core/Discipline overview.

## Direction contract

- **THESIS:** Replace the cluttered course dashboard with a quiet, Big-4-grade institutional CPA research desk where blueprint navigation, authoritative standards, and Prometric simulation stand front and center without dashboard noise.
- **OWN-WORLD:** Cool paper ground (`#f8f9fb` light / `#0b0e14` dark), crisp white sheets (`#ffffff` light / `#131822` dark), 1px hairline borders (`rgba(15, 23, 42, 0.09)`), Georgia serif display headings paired with system sans copy and monospace section codes (`FAR`, `AUD`, `REG`, `BAR`, `ISC`, `TCP`), and restrained institutional navy (`#12345d` light / `#7aa7e0` & `#2563eb` dark).
- **STORY:** A candidate lands on an uncluttered Executive Overview, sees exact progress (`X of 60 topics mastered`) cleanly in the subtitle, resumes their last studied topic or launches the Exam Simulator in one click from `#resumeStrip`, drills into any Core or Discipline row, reads at a `68ch` workpaper measure with `Copy LaTeX` and `My Progress` ledger tracking, and sits full Prometric-style MCQ + TBS mock exams.
- **FIRST VIEWPORT:** Locked `256px` left rail (`Overview`, `Exam Simulator`, `My Progress`, `Topic Index`, `Flagged`, `Core Sections`, `Discipline Sections`), slim sticky topbar with breadcrumb and `Ctrl K` search, spacious Georgia `h1` (*CPA Research & Exam Reference*), single-row `#resumeStrip`, and clean 2-column Core vs Discipline section matrix above the fold.
- **FORM:** Institutional Accounting & Tax Research Desk with 2-column matrix, `68ch` Topic Reader (`Workpaper Notes` + `In This Section` right aside), `My Progress` tracker (`All | Mastered | Notes | Exams`), and Prometric `#10233e` Exam Runner (`seed: none (user-approved plan)`).
- **FINISH:** Verified with `impeccable detect --json index.html` returning zero findings, `first-viewport` measurement, and headless Chromium inspection across `Overview`, `My Progress`, `Topic Reader`, and `Exam Simulator`.
