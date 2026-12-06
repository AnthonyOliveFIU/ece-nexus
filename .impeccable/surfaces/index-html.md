---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["styles.css","app.js"]
---

# Surface Brief: ECE Nexus (`index.html`)

- **Scope & Mode:** Whole-app redesign (Read + Operate hybrid; `read` primary for Handbook & Unit Reader, `operate` for Curriculum Index & Search).
- **Audience & Job:** ECE students and practicing engineers seeking rapid formula/concept lookup, sequential field mastery, and persistent study notes.
- **Confirmed User Priorities:** Eliminate generic SaaS template clutter (18-control sidebar, `0%` mastery hero card, 12 identical dot-and-bar cards, `border-left` callouts, dense UI), establish a calm engineering handbook feel, and add clear resume/entry flow.

## Direction contract

- **THESIS:** Replace the crowded SaaS course dashboard with a quiet, desk-manual handbook where content and equations lead and navigation stays out of the way. Refuses persistent 12-row dot sidebars, empty progress gauges on arrival, and uniform icon-title-bar card grids.
- **OWN-WORLD:** Warm technical paper ground (`#fafaf9`) with crisp white sheets (`#ffffff`) and `1px` hairline dividers (`rgba(24, 24, 27, 0.09)`), paired with slate-charcoal dark mode (`#0b0c0f` / `#12141a`), high-contrast ink (`#18181b` / `#f4f4f5`), and a single blueprint cobalt accent (`#0f52ba` light / `#60a5fa` dark). Monospace (`SF Mono` / `Cascadia Code` / `JetBrains Mono`) reserved strictly for unit codes, key hints, and LaTeX copy utilities.
- **STORY:** A visitor immediately understands the scope of all 12 ECE disciplines grouped into 4 human engineering pillars, resumes their last studied unit or enters through a recommended starting point in one click, and reads formulas, engineering notes, concepts, and curated links at a comfortable `68ch` manual measure alongside sticky notes.
- **FIRST VIEWPORT:** Single-row sticky topbar (`ECE Nexus` wordmark + `Handbook` / `All Units` / `Pinned` + `Ctrl K` search + compact `+ Unit` / `Backup` / `Theme` controls) above a spacious `h1` (*Electrical & Computer Engineering Handbook*), a single-line **Continue Studying** (or 3 **Recommended Starting Points**) strip, and the first grouped engineering domain (*Circuits, Analog & Silicon*) visible above the fold.
- **FORM:** Editorial Technical Manual with 4-domain grouped directory, single-row field syllabus, and `68ch` Unit Reader with sticky Notes + Field Syllabus switcher + Copy LaTeX formula action (`seed: none (user-approved plan)`).
- **FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
