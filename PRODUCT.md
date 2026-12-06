# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Electrical and Computer Engineering students, lab researchers, and practicing hardware/firmware engineers looking up core theory, equations, pitfall notes, and curated lectures or textbooks—often at a desk beside a lab bench or on mobile during quick review.

## Product Purpose
ECE Nexus is a calm, offline-capable engineering handbook and study repository covering 12 core ECE disciplines and 120 structured units, enabling rapid formula/concept lookup, sequential field study, personal lab/study note-taking, and portable JSON backups without installation or account friction.

## Positioning
Zero-install, completely self-contained static HTML/CSS/JS + offline KaTeX repository (`index.html`, `launch.bat`, and GitHub Pages PWA) with 120 textbook-grade units, curated video/university references, and local-first notes/mastery state that never requires a backend or login.

## Operating Context
Runs both via `file://` (`launch.bat` / double-click `index.html`) and over HTTPS/localhost (GitHub Pages PWA). Visitors switch between quick lookup (`Ctrl+K` / `/` search), resuming their current unit, browsing a field syllabus from Foundation to Advanced, and reading formulas alongside sticky study notes.

## Capabilities and Constraints
- Must remain zero-build, zero-dependency vanilla HTML/CSS/JS with offline bundled KaTeX (`vendor/katex/`), curriculum data in `data/repos_part1..3.js`, and hands-on labs/quizzes/capstones in `data/practice_part1..3.js`.
- Must preserve `localStorage` backwards compatibility (`ece_nexus_state_v2` and `v1` fallback: `completedUnits`, `completedLabs`, `solvedQuizzes`, `completedCapstones`, `conceptChecks`, `pinnedUnits`, `notes`, `customUnits`, `customLinks`, `theme`), mirrored to IndexedDB (`eceNexusDB`) with 1-Tap Sync Links (`?sync=...`), Recovery Codes (`ECENXZ:`/`ECENX1:`), and JSON export/import.
- Must work cleanly on desktop (`1440px`), tablet, and mobile (`375px–390px`) with keyboard shortcuts (`Ctrl+K`, `/`, `Escape`).

## Brand Commitments
- Name: **ECE Nexus** (Electrical & Computer Engineering Handbook).
- Tone: Calm, precise, human-authored engineering reference manual—never a noisy SaaS dashboard or gamified LMS.
- Existing icon assets (`assets/ece-nexus-icon.png`, `assets/ece-nexus.ico`) and `manifest.webmanifest` stay intact.

## Evidence on Hand
- `data/repos_part1.js`, `data/repos_part2.js`, `data/repos_part3.js`: 12 ECE fields (`power`, `rf`, `embedded`, `robotics`, `analog`, `pcb`, `dsp`, `digital`, `em`, `comms`, `vlsi`, `math_lab`), 120 structured units, KaTeX equations with variable notes, practical engineering insights, concept checklists, and 310+ curated video/textbook links.

## Product Principles
1. **Clarity before chrome:** Keep navigation, filters, and utilities quiet so formulas, concepts, and engineering notes own the screen.
2. **Instant entry and continuity:** Returning learners can resume their last unit in one click; new visitors see clear engineering domains and starting points rather than an empty `0%` dashboard.
3. **Manual-grade reading comfort:** Hold prose to a comfortable reading measure (`~68ch`), ensure crisp math legibility, and keep Next/Previous flow effortless.
4. **Offline-first & portable:** Everything works offline without a server, with reliable local autosave and one-click JSON backup.

## Accessibility & Inclusion
- WCAG AA contrast (`>= 4.5:1` body/UI text, `>= 3:1` large text and controls) across both Light and Dark themes.
- Minimum `11px+` functional UI text on all viewports, `>= 44px` mobile touch targets, clear `:focus-visible` rings, and `prefers-reduced-motion` support.
