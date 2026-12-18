# AGENTS.md — BC Science and Math Mind Map Study Tool

> **Purpose**: Context for AI agents working on this project. Read this first.

---

## Project Overview

Read `app.js` first for behaviour; course content is in `chemistry.js`, `chemistry12.js`, `physics.js` and `math10.js`. This is a static BC Grade 10–12 study app with English and Simplified Chinese versions of four tabs: Mind Map, Topics List, Recall Mode and Formulas. Use vanilla HTML, CSS and JavaScript ES modules. No framework, TypeScript, backend or compilation step; `npm run build` copies runtime files into `dist/` and adds version stamps to their URLs.

| Course | Entry URL | Units | Topics | Key points | Progress key |
|---|---|---:|---:|---:|---|
| Chemistry 11 | `/` | 8 | 15 | 52 | `chem11-progress` |
| Chemistry 12 | `/?course=chemistry12` | 6 | 16 | 62 | `chem12-progress` |
| Physics 11 | `/?course=physics` | 8 | 16 | 55 | `physics11-progress` |
| Math 10 | `/?course=math10` | 8 | 15 | 59 | `math10-progress` |
| **Total** | | **30** | **62** | **228** | |

**Next-session handoff (V1.7):** Read [Learning research and proposed roadmap](docs/learning-research.md) before planning practice, mastery or map changes. The current prototypes include Chemistry links, Physics checked practice for `net`, daily review, Rebuild Map, Science in English, mini mock exams, formula sheets with fill-in diagrams for both Grade 11 courses and progress backup files. V1.7 added cards kp49–kp52 and Physics `error` for gaps found in the [Chemistry](docs/chemistry-formulas-review.md) and [Physics](docs/physics-formulas-review.md) formula reviews, and a Formulas tab for both courses. The exams cover six skills per course, not the full curriculum; Chemistry uses only core BC skills. [Teacher review](docs/curriculum-audit.md) and the student pilot are still pending. Check Git and Netlify separately: a local commit does not establish what is deployed. **Chemistry 12 (V1.8):** added from the [Chemistry 12 review](docs/chemistry12-curriculum-review.md) with cards, vocabulary, a formula sheet with three diagrams, a six-skill exam and three Rebuild paths. It has no checked practice or inline links. **Math 10 (V1.9):** Foundations of Mathematics and Pre-calculus 10, added from the [Math 10 review](docs/math10-curriculum-review.md) with the same features as Chemistry 12 (formula sheet with three diagrams, exam, Rebuild paths, vocabulary); finance cards use example payroll amounts. For the prioritized improvement backlog from the December 16, 2026 review, see [Improvement review](docs/improvement-review.md). User docs are `README.md` (English) and `README.zh-CN.md` (Simplified Chinese); keep them in step.

## Quick commands

Run from the repository root with Node.js and npm installed:

```bash
npm ci            # install locked development dependencies
npm test          # Node tests in tests/*.test.mjs
npm run dev       # http://localhost:3000/
npm run build     # copy runtime files into dist/ with ?v= stamps (Netlify publish folder)
git diff --check  # whitespace checks for unstaged changes
```

The Node tests cover course content (`tests/content.test.mjs`: shared format, unique IDs, both languages, plain text, saved IDs never removed, Chemistry link endpoints and the documented counts), scheduling, exam answers, rebuild paths, vocabulary data, progress backup files, formula data for every course and diagram data (links, translations, curriculum coverage, diagram arithmetic and placement), the published file list and build version stamps, not browser interactions. Use the browser checklist below. Keep `node_modules/`, `dist/`, `assets/`, `.claude/`, `.DS_Store` and environment files out of Git. Do not depend on local-only files for the published app.

## Key Files

| File | Purpose |
|------|---------|
| `index.html` | Single-page app with 4 tab panels (graph/list/recall/formulas). The Formulas tab is hidden unless the course has a formula sheet. |
| `styles.css` | Complete styling: CSS custom properties, light/dark, responsive, SVG graph styles |
| `app.js` | Course selection, tabs, topics list, shared practice dialog, progress persistence and backups. `?course=physics` selects Physics; otherwise Chemistry. |
| `course-format.js` | Shared `unit`, `topic` and `point` helpers: the one data format for every course. |
| `chemistry.js` | Bilingual Chemistry 11 data (English and Simplified Chinese side by side). |
| `physics.js` | Bilingual Physics 11 data in the same format. |
| `math10.js` | Bilingual Math 10 (Foundations of Mathematics and Pre-calculus 10) data in the same format. Payroll values are examples. |
| `chemistry12.js` | Bilingual Chemistry 12 data in the same format. Worked examples use the data-booklet values in its header and the Chemistry 12 review. |
| `i18n.js` | English / Simplified Chinese switch, `chem11-language` preference, `data-zh` text, `data-zh-label` and `data-zh-title` attributes |
| `chemistry-links.js` | Bilingual concept labels for 16 Chemistry point IDs and 18 directed links. Keep both endpoints valid. |
| `force-check.js` | Four bilingual Newton’s second law checks, feedback and outcome callbacks. Never changes self-ratings. |
| `exam.js` | Six bilingual calculations per course, formula sheet and a second version for missed skills. Exam results are session-only. |
| `english.js` | One English/Chinese term pair per point, shared by Topics List details and optional vocabulary hints in English practice. |
| `rebuild.js` | Three bilingual paths per course, launched from the map or recall. Chemistry 11 reuses directed links. Session only. |
| `review.js` | Local calendar days, intervals, queue ordering, performance counters and saved record validation. |
| `formulas.js` | `formulas[courseId]`: Chemistry 30 (16 core, 7 support, 7 extension), Chemistry 12 24 (19 core, 5 support), Physics 54 (49 core, 5 support) and Math 10 28 (25 core, 3 support), each linked to a point ID. Group headings name the course; empty groups are skipped. Reference sheet, print view, session-only self-tests and `diagramAfter` placement. |
| `diagrams.js` | Original inline SVG diagrams for the formula sheet. Chemistry: mole roadmap (top), ΔH energy diagrams (after `enthalpy`), dilution/mixing beakers (after `mixing`). Physics: v–t graph (after `graph-area`), forces on a ramp (after `incline`), series/parallel circuits (after `parallel`). Chemistry 12: PE diagram with a catalysed path (after `pe-diagram`), weak acid–strong base titration curve computed by `titrationPH()` (after `indicator`), Zn–Cu cell (after `cell-voltage`). Math 10: line on a grid (after `slope-intercept`), area model (after `binomial`), 6-8-10 right triangle (after `trig-ratios`). `diagramAfter` in `formulas.js` places them per course. Each has numbered steps (max 9) and a session-only fill-in task. Uses theme variables; text is escaped; SVG ids are prefixed by diagram id. |
| `progress-file.js` | Progress backup files: `exportProgress`, `parseProgressFile` (validates against current course IDs and reuses `readReviews`), `applyProgress` and `progressFileName`. One JSON file `{app, format, saved, courses}` for every course. Pure functions; `app.js` owns the UI. |
| `inline-links.js` | Chemistry-only relationship branches, prompts and explanations. `map.js` allocates the expanded row and manages selection, zoom and masking. |
| `map.js` | Responsive tree layout, SVG connections, masking, pan/zoom and status markers. Unit icons by course (`unitIcons`; Chemistry 11 uses `styles`). |
| `package.json` | Dev dependency only: `serve` for local server; `build` runs `scripts/build.mjs` |
| `scripts/build.mjs` | Runtime file list. Copies it into `dist/` and stamps local URLs with `?v=<content hash>`. Add every new runtime module here; `tests/build.test.mjs` enforces the list and the stamps. |
| `netlify.toml` | Netlify build, `dist/` publish folder, revalidation caching and security headers |
| `README.md` | User-facing docs in English only |
| `README.zh-CN.md` | The same docs in Simplified Chinese. Keep both READMEs in step. |

---

## Architecture

### Course selection and state

- `app.js` selects `COURSE_DATA` from `courses = [chemistry, chemistry12, physics, math10]` using the `course` query parameter. Missing or unrecognized IDs fall back to Chemistry. The `#course` change handler navigates to a new URL, removing `course` for Chemistry. `pageshow` restores the selector on history navigation.
- `topics` and `points` are flattened from the selected course. Counts, headings, map nodes, recall queues and reset prompts must use that course, not fixed totals. `createMap(COURSE_DATA, state, practice)` receives the full course object.
- `state.currentBranch`, `currentTopic` and `currentKeyPoint` track list navigation. Ratings, language and review records are persisted in localStorage. Do not rename the keys in the table above or the shared language key.

### Storage and localization

Each progress key holds a JSON object mapping key point IDs to the most recent rating. Missing IDs are unstudied. Examples:

```text
chem11-progress     {"kp1":"known","kp5":"unknown"}
physics11-progress  {"direction":"known","components":"unknown"}
chem11-language     zh-Hans
```

`known` means **Knew it**, `unknown` means **Needs review**. `saveProgress()` writes to `COURSE_DATA.progressKey`; `updateProgress()` refreshes the ring, list, recall scores and map. Reset must only clear the active course. The retry queue is local to a practice session.

`app.js` stores schedules and counters under `${COURSE_DATA.progressKey}-review-v1`, split into `recall` by point ID and `checked` by stable question ID. Keep these IDs stable across languages. Undated ratings are due without history. Only the first attempt per local day contributes to scores; later misses can shorten the interval. Reset clears both records for the active course.

**Backups:** Recall Mode → **Back up your progress** (`#progress-backup`). **Save to file** writes the ratings and review records of every course that has any (not the language) via `exportProgress()`; empty courses are left out so loading never erases them, and with nothing to save no file is written. **Load from file** runs `parseProgressFile()`, shows a `confirm()` summary, then `applyProgress()` replaces the keys of each course in the file and `app.js` reloads state with `loadProgress()`, `loadReviews()` and `updateProgress()`. Unknown IDs and invalid records are skipped and counted. If you add a course, a storage key or a field to the review record, extend `backupCourses` in `app.js` and bump `FORMAT` only for incompatible changes (older files must still load). Status messages are stored as [English, Chinese] pairs and redrawn on language change.

`i18n.js` shares `chem11-language` (`en` or `zh-Hans`, default English) across all courses. Use `t(en, zh)` for dynamic UI strings and `title(item)` / `answer(point)` for content. Static text uses `data-zh` on text-only elements; use `data-zh-label` and `data-zh-title` for accessible names and tooltips. The language callback rerenders course headings, open details, recall topics and map labels.

## Views & Components

### 1. Mind Map Graph (`#panel-graph`)
- Fixed layout with SVG links and native buttons; compact vertical tree on narrow screens.
- Select a unit to focus its topics and key points. Unmarked topics, key points and the central node start recall. Chemistry ↗ nodes open inline connections first; the expansion has a practice button.
- Hide labels and reveal them individually. Leaf markers show saved recall status.
- Drag to pan; toolbar or +/−/0 to zoom/reset. Escape closes an open dialog first, then collapses a connection or returns from a unit to the overview.

### 2. Topics List (`#panel-list`)
- Expand units, browse topic cards, and open full explanations with English/Chinese vocabulary pairs.

### 3. Recall Mode (`#panel-recall`)
- The shared `#practice` dialog hosts several modes. Topic, shuffle, daily self-recall and weak-card sessions use `practice()` one card at a time. Exams show all questions before submission.
- `renderReviews()` builds separate self-recall and Physics checked queues. Only self-ratings change the progress ring. Using a hint in Physics checked practice records an assisted attempt immediately, even if the student exits.
- `[data-rebuild]` launches `startRebuild()` from either the map or Recall Mode. It counts first-try paths only and never updates storage.
- `#formula-link` points to the Formulas tab when the course has a formula sheet.
- `#start-exam` opens an untimed numeric exam. Keep course point IDs consistent across variants. Grading uses strict numeric equality. Verify computed values against the intended decimal input for both variants in `tests/exam.test.mjs`. Do not write exam results to progress or review storage. `#start-weak` uses ordinary `practice()` on current `unknown` ratings, regardless of due date.
- `#start-english` launches one topic in English, independent of UI language. Keep controls localized. Retry only hinted cards with hints disabled; no storage writes.
- Physics only: `#start-force-check` opens `startForceCheck(dialog, card, items, onResult)` in the same dialog, separately from self-rated recall. A correct retry stays a retry even if a hint was used.
- Reveal, rate, and retry missed points. `updateProgress()` refreshes all three views.

### 4. Formulas (`#panel-formulas`)
- Shown when `formulas[COURSE_DATA.id]` exists (every course). Group headings name the course; empty groups are skipped (only Chemistry 11 has an extension group). Each course has three diagrams. Diagrams have fill-in tasks; answers can be plain text or [English, Chinese] pairs, distractors too. Keep diagram numbers equal to the worked examples on the cards (`tests/diagrams.test.mjs` checks the arithmetic). `renderFormulaPage()` fills the panel and reruns on language change. `/#formulas` opens it on load; switching tabs updates the hash with `history.replaceState`.
- Self-tests and diagram fill-in tasks open in the shared `#practice` dialog; their **Back** buttons close it. **Study card** calls `openPoint(id)` to show the card in Topics List. Formula text is escaped, typed answers use `textContent`, and nothing writes storage.
- Diagram SVGs use `-blank` ids in fill-in tasks so the page and dialog never share ids.
- Print CSS uses `:has()`: an open dialog prints alone; with the Formulas tab selected, the whole page prints without the header or buttons; other views print normally.

---

## Editing content and UI

- **Content:** Edit `chemistry.js` or `physics.js`. Both use the helpers in `course-format.js`: `unit(id, icon, title, zh, topics)`, `topic(id, title, zh, keyPoints)` and `point(id, title, zh, answer, answerZh)`, with English and Chinese side by side. `npm test` (`tests/content.test.mjs`) rejects missing Chinese, duplicate IDs, HTML-like text, removed saved IDs and out-of-date count tables.
- New point IDs may be added freely; add them to `savedIds` in `tests/content.test.mjs` once they ship. A new course needs its own data file, an entry in `courses` in `app.js` (which also feeds `backupCourses`), `index.html`'s `#course` select, vocabulary, map icons, an exam (`exam.js`), Rebuild paths, `courseNames` and a formula sheet in `formulas.js`, the build list, the per-course test lists and the count tables.
- Add `vocabulary[courseId][pointId] = [termEn, termZh]` in `english.js` for each new point. Use a short vocabulary cue, not a worked answer.
- If a point teaches a formula, add it to `formulas[courseId]` in `formulas.js` at the level the course's formula review assigns ([Chemistry](docs/chemistry-formulas-review.md), [Physics](docs/physics-formulas-review.md)), and update the review. Core formulas named by the curriculum are listed in `tests/formulas.test.mjs`.
- New diagrams go in `diagrams.js` with at most 9 steps, bilingual prompts and numbers that match the card's worked example; place them with `diagramAfter` and add an arithmetic test.
- Keep IDs unique and stable. Never reuse a saved point ID for a different concept. Use trusted plain text, not external HTML; several renderers use `innerHTML`.
- When adding units, check map icon and colour assignments in `map.js`, plus node spacing at desktop and compact widths. Update counts in `README.md`, `README.zh-CN.md` and `AGENTS.md` after content changes. When adding a runtime module, add it to `scripts/build.mjs` and update the deployment file list in `README.md` and the project tree in both READMEs.
- Style with CSS custom properties in `styles.css`. Preserve dark mode, reduced motion, keyboard focus and accessible names. Keep CSS self-contained.

## Testing Checklist

Use a fresh browser profile for reset tests. Verify both languages and courses:

- [ ] Load `/`, `/?course=chemistry12`, `/?course=physics`, `/?course=math10` and an unknown course. Verify titles, counts, selector and browser Back/Forward.
- [ ] Switch languages with a detail open. Check explanations, labels, tooltips and language persistence after reload.
- [ ] Rate points in all courses, reset one and verify the other courses’ ratings survive.
- [ ] Chemistry: select Chemical Bonding ↗, change the active phrase, switch languages, follow a concept across units, reveal an explanation, practise and collapse. Confirm masking hides connections and other courses have no ↗ markers.
- [ ] Graph loads, nodes clickable, zoom/pan works
- [ ] Sidebar expands/collapses, topics navigate to content
- [ ] Recall: topic and shuffle → reveal → rate → retry missed points → verify counts in all views
- [ ] Physics checked practice: test invalid input, `100`, wrong direction, `4.0` right and transfer `3` right. Check first/hinted/retry/reveal summary, keyboard focus, Escape and unchanged self-ratings.
- [ ] Exam practice: check required inputs, formula sheet, delayed scoring, changed numbers for misses only, no exam writes, and weak-card rating updates.
- [ ] Science in English: check paired terms in details, topic selection across language switches, optional hints, English-only retry, Escape and unchanged ratings and reviews.
- [ ] Formulas tab: all courses (Chemistry 12 19/5, Physics 49/5 and Math 10 25/3 with no extension group), Recall link and `/#formulas` open it, three diagrams per course in light/dark and Chinese, fill-in tasks (wrong marks, show answers, back), three groups, Study card opens the right card with its unit expanded, core and all self-tests, retry, print preview from the tab and from another view, Escape, four tabs fit at 360 px in both languages, no storage changes.
- [ ] Rebuild Map: launch from map and recall, check all three paths, retry, reveal, explain, Escape and confirm no storage changes.
- [ ] Progress backup: rate cards in every course, **Save to file**, clear site data, **Load from file** (cancel, then accept), confirm only rated courses are in the file and listed, a course with no progress is not erased, the ring and Daily review are restored; reject a non-backup file and a newer-format file without storage changes; Chinese status after a language switch.
- [ ] Daily review: check undated ratings, hint then Escape, same-day retries, next-day due badge, separate scores and reset isolation.
- [ ] Progress persists after reload (localStorage)
- [ ] Dark mode works (toggle OS theme)
- [ ] Mobile: sidebar stacks, graph zoom works touch
- [ ] Keyboard: Tab navigation, Escape to go back, Enter on buttons
- [ ] No console errors

---

## Deployment Notes

`netlify.toml` runs `npm run build` and publishes `dist/`, which holds only the files in `scripts/build.mjs`. For a manual deployment, run the build and upload `dist/`. The build adds `?v=<content hash>` to the stylesheet, the script and every relative import in `dist/` (source files stay unstamped; `tests/build.test.mjs` checks it), so a release never mixes old and new modules. Keep imports in the form `from './x.js'` so the build can stamp them. All responses still use `max-age=0, must-revalidate`: `index.html` itself is unversioned. The first deployment sent year-long immutable headers, so a browser that cached that version needs one reload (Cmd+R); do not add long or immutable cache rules again. There is deliberately no `/*` fallback redirect, so missing files return 404. Verify both course URLs on the deployed origin, which has separate browser storage from localhost.

## Known Issues / TODOs

Details and status live in [Improvement review](docs/improvement-review.md); keep this table in step with it.

| Issue | Priority |
|-------|----------|
| Teacher sign-off on content, formula reviews, diagrams and exams (gates classroom use) | High |
| Validate review intervals with students (pilot) | High (v2) |
| No automated browser tests; use the checklist below (backlog item 4) | Medium |
| Exam grading uses strict equality; add a tolerance before answers that need rounding (item 7) | Medium |
| Physics core formula self-test is 49 cards; test by unit | Low |
| Tab list has no arrow-key navigation (item 5) | Low |
| A corrupt `-review-v1` record is replaced on the next save; only a warning shows until then (item 8) | Low |

---

## Contact / Context

- **Curriculum**: BC Chemistry 11 and Physics 11 (public outlines)
- **Disclaimer**: Content needs teacher review before classroom use
- **License**: MIT — free for educational use

---

*Generated for agent continuity. Update this file when architecture changes.*
