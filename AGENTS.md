# AGENTS.md — BC Science and Math Mind Map Study Tool

> **Purpose**: Context for AI agents working on this project. Read this first.

---

## Project Overview

Read `app.js` first for behaviour. Each course lives in its own folder under `courses/` and is listed in `courses/index.js`; shared code reads only the course object, never a specific course. [Adding a course](docs/adding-a-course.md) describes the folder and the tests that check it. This is a static BC Grade 10–12 study app with English and Simplified Chinese versions of four tabs: Mind Map, Topics List, Recall Mode and Formulas. Use vanilla HTML, CSS and JavaScript ES modules. No framework, TypeScript, backend or compilation step; `npm run build` copies runtime files into `dist/` and adds version stamps to their URLs.

| Course | Entry URL | Units | Topics | Key points | Progress key |
|---|---|---:|---:|---:|---|
| Chemistry 11 | `/` | 8 | 15 | 52 | `chem11-progress` |
| Chemistry 12 | `/?course=chemistry12` | 6 | 16 | 62 | `chem12-progress` |
| Physics 11 | `/?course=physics` | 8 | 16 | 55 | `physics11-progress` |
| Physics 12 | `/?course=physics12` | 8 | 17 | 64 | `physics12-progress` |
| Math 10 | `/?course=math10` | 8 | 15 | 59 | `math10-progress` |
| Pre-calculus 11 | `/?course=precalc11` | 8 | 18 | 68 | `precalc11-progress` |
| Pre-calculus 12 | `/?course=precalc12` | 8 | 16 | 66 | `precalc12-progress` |
| **Total** | | **54** | **113** | **426** | |

**Next-session handoff (V1.7):** Read [Learning research and proposed roadmap](docs/learning-research.md) and [Mind maps for studying: research and feature ideas](docs/mind-maps-research.md) before planning practice, mastery or map changes. The current prototypes include Chemistry links, Physics checked practice for `net`, daily review, Rebuild Map, Science in English, mini mock exams, formula sheets with fill-in diagrams for both Grade 11 courses and progress backup files. V1.7 added cards kp49–kp52 and Physics `error` for gaps found in the [Chemistry](docs/chemistry-formulas-review.md) and [Physics](docs/physics-formulas-review.md) formula reviews, and a Formulas tab for both courses. The exams cover six skills per course, not the full curriculum; Chemistry uses only core BC skills. [Teacher review](docs/curriculum-audit.md) and the student pilot are still pending. Check Git and Netlify separately: a local commit does not establish what is deployed. **Chemistry 12 (V1.8):** added from the [Chemistry 12 review](docs/chemistry12-curriculum-review.md) with cards, vocabulary, a formula sheet with three diagrams, a six-skill exam and three Rebuild paths. It has no checked practice or inline links. **Math 10 (V1.9):** Foundations of Mathematics and Pre-calculus 10, added from the [Math 10 review](docs/math10-curriculum-review.md) with the same features as Chemistry 12 (formula sheet with three diagrams, exam, Rebuild paths, vocabulary); finance cards use example payroll amounts. **Language catalogs (V1.11):** all Chinese text moved out of the code into `locales/` and `courses/<id>/locales/`; adding a language is a catalog task ([Language support](docs/adding-a-language.md)). **Course folders (V1.10):** every course now lives in `courses/<id>/` and is listed in `courses/index.js`; adding a course needs no shared code changes ([Adding a course](docs/adding-a-course.md)). Regions (`courses/regions.js`) prepare for non-BC courses. For the prioritized improvement backlog from the December 16, 2026 review, see [Improvement review](docs/improvement-review.md). User docs are `README.md` (English) and `README.zh-CN.md` (Simplified Chinese); keep them in step.

**Pre-calculus 12 (V1.13):** the BC Grade 12 university-track math course, added from the [Pre-calculus 12 review](docs/precalc12-curriculum-review.md) with the same features as Math 10 (formula sheet with three diagrams, exam, Rebuild paths, vocabulary). Angles are in radians unless a degree sign is shown; operations on and composition of functions are a curriculum extension. **Physics 12 (V1.14):** added from the [Physics 12 review](docs/physics12-curriculum-review.md) with the same features as Chemistry 12 (formula sheet with three diagrams, exam, Rebuild paths, vocabulary); no checked practice. Worked examples use g = 9.80 m/s²; momentum and graphical methods share one unit. **Pre-calculus 11 (V1.15):** added from the [Pre-calculus 11 review](docs/precalc11-curriculum-review.md) with the same features as Pre-calculus 12 (formula sheet with three diagrams, exam, Rebuild paths, vocabulary). Angles are in degrees; polynomials in quadratic form are a curriculum extension; investments and loans with regular payments use technology. **Proposed: feedback.** [Report a problem or suggest an improvement](docs/feedback.md) for students, teachers and other users, through a filled-in Google Form; only teachers may leave a contact email; not built. **Open design review:** [Cross-device progress, optional accounts and agent review brief](docs/cross-device-progress.md), with a [review](docs/cross-device-progress-review.md) recommending local steps first. Proposal only; the app still stores progress locally. **V1.12:** per-card saves and cross-tab refresh (`progress-store.js`) fixed two tabs overwriting each other. **Today (V1.16):** `today.js` adds one daily session at the top of Recall Mode (ideas 1 and 2 of the mind-maps research): 15 cards, due first, then cards rated `unknown` that are not due (missed earlier today), then up to 5 new cards a day from the unit studied last; a typed answer before Reveal, the model answer as 1–4 key ideas to tick, then the usual self-rating; a missed card returns 3 cards later until rated known. Typed answers and ticks are session only. **Progress levels (V1.17):** `levels.js` replaces the self-rated ring, list and map counts with four levels proven by review records (idea 4 of the same research): Not started, Learning, Developing, Mastered. Review records gained an optional `since` (the day the current run of successes started).

## Quick commands

Run from the repository root with Node.js and npm installed:

```bash
npm ci            # install locked development dependencies
npm test          # Node tests in tests/*.test.mjs
npm run dev       # http://localhost:3000/
npm run build     # copy runtime files into dist/ with ?v= stamps (Netlify publish folder)
git diff --check  # whitespace checks for unstaged changes
```

The Node tests cover progress levels, including records saved without `since` (`tests/levels.test.mjs`), the Today set, key ideas and session queue (`tests/today.test.mjs`), course content (`tests/content.test.mjs`: shared format, unique IDs, both languages, plain text, saved IDs never removed, Chemistry link endpoints and the documented counts), scheduling, exam answers, rebuild paths, vocabulary data, progress backup files, formula data for every course and diagram data (links, translations, curriculum coverage, diagram arithmetic and placement), the published file list and build version stamps, not browser interactions. Use the browser checklist below. Keep `node_modules/`, `dist/`, `assets/`, `.claude/`, `.DS_Store` and environment files out of Git. Do not depend on local-only files for the published app.

## Key Files

| File | Purpose |
|------|---------|
| `index.html` | Single-page app with 4 tab panels (graph/list/recall/formulas). The Formulas tab is hidden unless the course has a formula sheet. |
| `styles.css` | Complete styling: CSS custom properties, light/dark, responsive, SVG graph styles |
| `app.js` | Course selection, tabs, topics list, shared practice dialog, progress persistence and backups. `?course=physics` selects Physics; otherwise Chemistry. |
| `course-format.js` | Shared `unit`, `topic` and `point` helpers: the one data format for every course. |
| `courses/index.js` | Course registry: `courses` in menu order and `defaultCourse` (Chemistry 11, for URLs without `?course=`). The app, menu, backups, build and tests read it. |
| `courses/regions.js` | Curriculum regions (`bc` today): `code` for the badge, titles and formula headings, `name` pair. With more than one region the menu uses `<optgroup>`s. |
| `courses/<id>/` | One course: `content.js` (bilingual units, topics and cards; Math 10 payroll values are examples; Chemistry 12 worked examples use the data-booklet values in its header), `vocabulary.js`, `exam.js`, `rebuild.js`, `formulas.js`, `diagrams.js`, `icons.js`, `locales/<code>.js` (translations) and `index.js`, which combines them with `region`, `sheetName`, `diagramAfter` and `diagramTop`. Optional: `links.js` (Chemistry 11 map connections: 16 concept labels, 18 directed links) and `checked.js` (Physics 11 Newton’s second law questions). |
| `i18n.js` | Language support: `t(english, params)` looks up the current language’s catalogs (course first, then interface) and falls back to English; `plural()`, `courseName()`, `sheetName()`, `term()`, `locale()`, `useCourse()`, `setLanguage()`; the language button and `data-i18n`, `data-i18n-label`, `data-i18n-title` markers. `recordLookups()` is for tests. |
| `locales/` | `index.js` lists the languages (English first, the source); `<code>.js` holds a language’s `name`, date `locale` and interface `messages`, keyed by English text. The only shared files with non-English text. |
| `checked-practice.js` | Checked practice engine for a course’s `checked` questions (multiple choice or magnitude and left/right direction), feedback and outcome callbacks. Never changes self-ratings. |
| `exam.js` | Exam engine: shows a course’s six questions (`course.exam(retry)`), the exam formula sheet and a second version for missed skills. Exam results are session-only. |
| `english.js` | Science in English practice and `termPair(course, point)`, shared by Topics List details and optional vocabulary hints. |
| `rebuild.js` | Rebuild Map engine for a course’s three paths, launched from the map or recall. Session only. |
| `review.js` | Local calendar days, intervals, queue ordering, performance counters and saved record validation. `successSpan()` gives the days a record proves between the first success in the current run and the last due success. |
| `levels.js` | Progress levels: `cardLevel(entry, rating)`, `countLevels()`, `confidence()` (rated “Knew it” beside known again later), `nextStep()`, and the text, pies and percentages the views share. **Rule:** Learning = any rating or record that proves no more; Developing = a due success after an earlier one with no miss since (`step` ≥ 2); Mastered = the same with `successSpan()` ≥ `MASTERED_DAYS` (7). Early practice never counts; a miss, or a latest rating of `unknown`, means Learning. Tests in `tests/levels.test.mjs`. |
| `today.js` | Today session: `todaySet()` builds the day's set (`TODAY_SIZE` 15, `NEW_PER_DAY` 5; a card counts as new today when its record has one attempt, made today, in any mode), `mixTopics()` avoids two cards from one topic in a row, `keyIdeas()` splits an answer into 1–4 whole-sentence ideas (English and Chinese), `todaySession()` returns a missed card after `RETURN_GAP` (3) cards, and `startToday()` draws the dialog. Ratings go through `app.js` (`saveCardRating`, `recordReview('recall', …)`), like any self-recall. Tests in `tests/today.test.mjs`. |
| `formulas.js` | Formula sheet engine and the `f()` helper for course formula files. Counts: Chemistry 30 (16 core, 7 support, 7 extension), Chemistry 12 24 (19 core, 5 support), Physics 54 (49 core, 5 support), Physics 12 46 (42 core, 4 support), Math 10 28 (25 core, 3 support) and Pre-calculus 11 42 (36 core, 5 support, 1 extension), Pre-calculus 12 43 (36 core, 5 support, 2 extension), each linked to a point ID. Group headings name the course (`sheetName`) and region; empty groups are skipped. Reference sheet, print view, session-only self-tests, `diagramTop` and `diagramAfter` placement. |
| `diagrams.js` | Shared SVG kit (`frame`, `text`, `arrow`, `box`, `op`, `beaker`, `svgId`), rendering and fill-in tasks. Each course draws its diagrams in `courses/<id>/diagrams.js`. Chemistry: mole roadmap (top), ΔH energy diagrams (after `enthalpy`), dilution/mixing beakers (after `mixing`). Physics: v–t graph (after `graph-area`), forces on a ramp (after `incline`), series/parallel circuits (after `parallel`). Physics 12: balanced seesaw (after `rotational`), vertical loop with apparent weight (after `minimum-speed`), parallel plates (after `plates-field`). Chemistry 12: PE diagram with a catalysed path (after `pe-diagram`), weak acid–strong base titration curve computed by `titrationPH()` (after `indicator`), Zn–Cu cell (after `cell-voltage`). Math 10: line on a grid (after `slope-intercept`), area model (after `binomial`), 6-8-10 right triangle (after `trig-ratios`). Pre-calculus 11: parabola in three forms (after `factored-form`), triangle solved with the cosine and sine laws (after `cosine-law`), angle through P(−3, 4) (after `terminal-ratios`). Pre-calculus 12: unit circle with special angles (after `special-values`), y = 2ˣ and y = log₂ x reflected in y = x (after `log-function`), transformed sine graph (after `sinusoidal`). Each has numbered steps (max 9) and a session-only fill-in task. Uses theme variables; text is escaped; SVG ids are prefixed by diagram id, and diagram ids are unique across courses. |
| `progress-store.js` | Per-card saves: `readRatings`, `saveRating` and `saveReview` re-read storage and change one card, so tabs (and later devices) never overwrite each other with a stale copy. Storage is passed in; Node tests in `tests/progress-store.test.mjs`. |
| `progress-file.js` | Progress backup files: `exportProgress`, `parseProgressFile` (validates against current course IDs and reuses `readReviews`), `applyProgress` and `progressFileName`. One JSON file `{app, format, saved, courses}` for every course. Pure functions; `app.js` owns the UI. |
| `inline-links.js` | Relationship branches, prompts and explanations for a course with `links` (Chemistry 11). `map.js` allocates the expanded row and manages selection, zoom and masking. |
| `map.js` | Responsive tree layout, SVG connections, masking, pan/zoom and status markers. Unit colours by position; icons come from the course (`course.icons`). |
| `package.json` | Dev dependency only: `serve` for local server; `build` runs `scripts/build.mjs` |
| `scripts/build.mjs` | Finds the runtime files by following `index.html` and every relative import (`./` or `../`), copies them into `dist/` and stamps local URLs with `?v=<content hash>`. `tests/build.test.mjs` checks that every file in `courses/` is published and that every URL is stamped. |
| `netlify.toml` | Netlify build, `dist/` publish folder, revalidation caching and security headers |
| `.github/workflows/pages.yml` | GitHub Pages: on push to `main` (only once Pages is on, via `github.event.repository.has_pages`) or by hand, runs `npm ci`, `npm test`, `npm run build` and publishes `dist/`. Independent of Netlify. |
| `README.md` | User-facing docs in English only |
| `README.zh-CN.md` | The same docs in Simplified Chinese. Keep both READMEs in step. |

---

## Architecture

### Course selection and state

- `app.js` selects `COURSE_DATA` from `courses` (`courses/index.js`) using the `course` query parameter. Missing or unrecognized IDs fall back to `defaultCourse` (Chemistry 11). The `#course` menu is built from the registry and redrawn on language change; its change handler navigates to a new URL, removing `course` for the default course. `pageshow` restores the selector on history navigation. The region badge, title, heading and disclaimer come from `COURSE_DATA.region`. Optional features follow the course object: `checked` shows checked practice, `links` adds map connections, a non-empty `formulas` shows the Formulas tab.
- `topics` and `points` are flattened from the selected course. Counts, headings, map nodes, recall queues and reset prompts must use that course, not fixed totals. `createMap(COURSE_DATA, state, practice)` receives the full course object.
- `state.currentBranch`, `currentTopic` and `currentKeyPoint` track list navigation. Ratings, language and review records are persisted in localStorage. Do not rename the keys in the table above or the shared language key.

### Storage and localization

Each progress key holds a JSON object mapping key point IDs to the most recent rating. Missing IDs are unstudied. Examples:

```text
chem11-progress     {"kp1":"known","kp5":"unknown"}
physics11-progress  {"direction":"known","components":"unknown"}
chem11-language     zh-Hans
```

`known` means **Knew it**, `unknown` means **Needs review**. Ratings and review records are saved one card at a time through `progress-store.js` (`saveRating`, `saveReview`): each save re-reads storage and changes only that card, so two open tabs never overwrite each other. A `storage` event listener reloads this course when another tab saves, resets or restores it. Only reset (`saveProgress()`, `saveReviews()`) and backup restore replace a whole course; `updateProgress()` refreshes the ring, list, recall scores, levels and map; all of them read `state.levelOf(id)`. Reset must only clear the active course. The retry queue is local to a practice session.

`app.js` stores schedules and counters under `${COURSE_DATA.progressKey}-review-v1`, split into `recall` by point ID and `checked` by stable question ID. Keep these IDs stable across languages. Undated ratings are due without history. Only the first attempt per local day contributes to scores; later misses can shorten the interval. Reset clears both records for the active course. `since` holds the day the current run of successes started: `record()` sets it, a miss removes it, and `readReviews()` drops one the schedule contradicts but keeps the record. Records and backups saved without it stay valid (`FORMAT` is still 1): `successSpan()` then uses the shortest span their `step` and `due` allow, so an old record is never shown as more than it proves.

**Backups:** Recall Mode → **Back up your progress** (`#progress-backup`). **Save to file** writes the ratings and review records of every course that has any (not the language) via `exportProgress()`; empty courses are left out so loading never erases them, and with nothing to save no file is written. **Load from file** runs `parseProgressFile()`, shows a `confirm()` summary, then `applyProgress()` replaces the keys of each course in the file and `app.js` reloads state with `loadProgress()`, `loadReviews()` and `updateProgress()`. Unknown IDs and invalid records are skipped and counted. If you add a course, a storage key or a field to the review record, extend `backupCourses` in `app.js` and bump `FORMAT` only for incompatible changes (older files must still load). Status messages are stored as [English, Chinese] pairs and redrawn on language change.

**Languages:** code and course files are English only; translations live in `locales/<code>.js` (interface) and `courses/<id>/locales/<code>.js` (course messages, `course` and `sheetName` names, and `vocabulary` by card ID), keyed by the English text. See [Language support](docs/adding-a-language.md). Use `t('English text')` for every string a student sees, with named placeholders for values (`t('{count} cards', { count })`) and `plural()` for English plural forms. Never pick a language with a condition in code. `title(item)` / `answer(point)` translate content. Static text in `index.html` uses `data-i18n` (text), `data-i18n-label` and `data-i18n-title`, with no value. `i18n.js` stores the choice under `chem11-language` (`en` or `zh-Hans`, default English) for every course. The language callback rerenders course headings, open details, recall topics and map labels. `tests/i18n.test.mjs` fails on Chinese outside `locales/`, missing or stale translations, and changed placeholders.

## Views & Components

### 1. Mind Map Graph (`#panel-graph`)
- Fixed layout with SVG links and native buttons; compact vertical tree on narrow screens.
- Select a unit to focus its topics and key points. Unmarked topics, key points and the central node start recall. Chemistry ↗ nodes open inline connections first; the expansion has a practice button.
- Hide labels and reveal them individually. Leaf markers are pies of the progress levels of their cards (`--mastered`, `--developing`, `--learning` stops), with the counts in the tooltip.
- Drag to pan; toolbar or +/−/0 to zoom/reset. Escape closes an open dialog first, then collapses a connection or returns from a unit to the overview.

### 2. Topics List (`#panel-list`)
- Expand units, browse topic cards, and open full explanations with vocabulary pairs (English plus each other language). Each card shows its level; the detail view adds the last rating and what moves the card up (`renderCardLevels()`).

### 3. Recall Mode (`#panel-recall`)
- `#today` (top of the Recall welcome): `renderToday()` in `app.js` shows the set's counts and `#start-today`, or a done message when the set is empty; it reruns with `renderReviews()`. `startToday()` saves each rating as it is made, so Escape keeps the answers given so far.
- `#levels`: `renderLevels()` shows the four counts and confidence beside result; it reruns with `renderReviews()`.
- The shared `#practice` dialog hosts several modes. Topic, shuffle, daily self-recall and weak-card sessions use `practice()` one card at a time. Exams show all questions before submission.
- `renderReviews()` builds separate self-recall and Physics checked queues. Only self-recall changes the progress ring and levels. Using a hint in Physics checked practice records an assisted attempt immediately, even if the student exits.
- `[data-rebuild]` launches `startRebuild()` from either the map or Recall Mode. It counts first-try paths only and never updates storage.
- `#formula-link` points to the Formulas tab when the course has a formula sheet.
- `#start-exam` opens an untimed numeric exam. Keep course point IDs consistent across variants. Grading uses strict numeric equality. Verify computed values against the intended decimal input for both variants in `tests/exam.test.mjs`. Do not write exam results to progress or review storage. `#start-weak` uses ordinary `practice()` on current `unknown` ratings, regardless of due date.
- `#start-english` launches one topic in English, independent of UI language. Keep controls localized. Retry only hinted cards with hints disabled; no storage writes.
- Courses with `checked` (Physics 11): `#start-force-check` opens `startCheckedPractice(dialog, card, items, onResult)` in the same dialog, separately from self-rated recall; `#checked-title` and `#checked-intro` come from the course. A correct retry stays a retry even if a hint was used.
- Reveal, rate, and retry missed points. `updateProgress()` refreshes all three views.

### 4. Formulas (`#panel-formulas`)
- Shown when `COURSE_DATA.formulas` is non-empty (every course). Group headings name the course; empty groups are skipped (only Chemistry 11 has an extension group). Each course has three diagrams. Diagrams have fill-in tasks; answers and distractors are English text, translated when shown (formulas and symbols need no entry), and the fill-in task compares the English. Keep diagram numbers equal to the worked examples on the cards (`tests/diagrams.test.mjs` checks the arithmetic). `renderFormulaPage()` fills the panel and reruns on language change. `/#formulas` opens it on load; switching tabs updates the hash with `history.replaceState`.
- Self-tests and diagram fill-in tasks open in the shared `#practice` dialog; their **Back** buttons close it. **Study card** calls `openPoint(id)` to show the card in Topics List. Formula text is escaped, typed answers use `textContent`, and nothing writes storage.
- Diagram SVGs use `-blank` ids in fill-in tasks so the page and dialog never share ids.
- Print CSS uses `:has()`: an open dialog prints alone; with the Formulas tab selected, the whole page prints without the header or buttons; other views print normally.

---

## Editing content and UI

- **Content:** Edit `courses/<id>/content.js` in English with the helpers in `course-format.js`: `unit(id, icon, title, topics)`, `topic(id, title, keyPoints)` and `point(id, title, answer)`. Add each translation to `courses/<id>/locales/<code>.js` under the same English text. `npm test` rejects duplicate IDs, HTML-like text, removed saved IDs, out-of-date count tables (`tests/content.test.mjs`) and missing or stale translations (`tests/i18n.test.mjs`).
- New point IDs may be added freely; add them to `savedIds` in `tests/content.test.mjs` once they ship. **New course:** follow [Adding a course](docs/adding-a-course.md): write `courses/<id>/`, add it to `courses/index.js`, add its expected exam answers, curriculum core formulas, diagram arithmetic tests, `savedIds` and `shippedKeys` entries, and the README/AGENTS count rows. No shared code changes are needed; the tests fail until each piece exists.
- Add an English term for each new point to `courses/<id>/vocabulary.js`, and its translation to `vocabulary` in each course locale file, under the card ID. Use a short vocabulary cue, not a worked answer.
- If a point teaches a formula, add it to `courses/<id>/formulas.js` at the level the course's formula review assigns ([Chemistry](docs/chemistry-formulas-review.md), [Physics](docs/physics-formulas-review.md)), and update the review. Core formulas named by the curriculum are listed in `curriculumCore` in `tests/formulas.test.mjs`.
- New diagrams go in `courses/<id>/diagrams.js`, built with the kit in `diagrams.js`, with at most 9 steps, translated prompts and numbers that match the card's worked example; place them with `diagramAfter` (or `diagramTop`) in the course's `index.js` and add an arithmetic test. Diagram ids double as CSS classes, so keep them unique across courses.
- Keep IDs unique and stable. Never reuse a saved point ID for a different concept. Use trusted plain text, not external HTML; several renderers use `innerHTML`.
- When adding units, add an icon to `courses/<id>/icons.js` (one per unit) and check colour assignments in `map.js`, plus node spacing at desktop and compact widths. Update counts in `README.md`, `README.zh-CN.md` and `AGENTS.md` after content changes. When adding a shared runtime module, import it from an existing module (the build follows imports) and update the project tree in both READMEs.
- Style with CSS custom properties in `styles.css`. Preserve dark mode, reduced motion, keyboard focus and accessible names. Keep CSS self-contained.

## Testing Checklist

Use a fresh browser profile for reset tests. Verify both languages and courses:

- [ ] Load `/`, `/?course=chemistry12`, `/?course=physics`, `/?course=physics12`, `/?course=math10`, `/?course=precalc11`, `/?course=precalc12` and an unknown course. Verify titles, counts, selector and browser Back/Forward.
- [ ] Switch languages with a detail open. Check explanations, labels, tooltips and language persistence after reload.
- [ ] Rate points in all courses, reset one and verify the other courses’ ratings survive.
- [ ] Chemistry: select Chemical Bonding ↗, change the active phrase, switch languages, follow a concept across units, reveal an explanation, practise and collapse. Confirm masking hides connections and other courses have no ↗ markers.
- [ ] Graph loads, nodes clickable, zoom/pan works
- [ ] Sidebar expands/collapses, topics navigate to content
- [ ] Recall: topic and shuffle → reveal → rate → retry missed points → verify counts in all views
- [ ] Physics checked practice: test invalid input, `100`, wrong direction, `4.0` right and transfer `3` right. Check first/hinted/retry/reveal summary, keyboard focus, Escape and unchanged self-ratings.
- [ ] Exam practice: check required inputs, formula sheet, delayed scoring, changed numbers for misses only, no exam writes, and weak-card rating updates.
- [ ] Science in English: check paired terms in details, topic selection across language switches, optional hints, English-only retry, Escape and unchanged ratings and reviews.
- [ ] Formulas tab: all courses (Chemistry 12 19/5, Physics 49/5 and Math 10 25/3 with no extension group; Pre-calculus 11 36/5/1; Pre-calculus 12 36/5/2; Physics 12 42/4), Recall link and `/#formulas` open it, three diagrams per course in light/dark and Chinese, fill-in tasks (wrong marks, show answers, back), three groups, Study card opens the right card with its unit expanded, core and all self-tests, retry, print preview from the tab and from another view, Escape, four tabs fit at 360 px in both languages, no storage changes.
- [ ] Rebuild Map: launch from map and recall, check all three paths, retry, reveal, explain, Escape and confirm no storage changes.
- [ ] Progress backup: rate cards in every course, **Save to file**, clear site data, **Load from file** (cancel, then accept), confirm only rated courses are in the file and listed, a course with no progress is not erased, the ring and Daily review are restored; reject a non-backup file and a newer-format file without storage changes; Chinese status after a language switch.
- [ ] Today: fresh profile shows 5 new cards from the first unit; type, reveal, tick ideas (count updates), rate; a **Needs review** card returns 3 cards later marked Back again; summary counts; second visit the same day shows the done message; next day shows due cards first; both languages; Escape mid-session keeps the ratings given; typed text with `<b>` shows as text.
- [ ] Progress levels: rate a card, confirm Learning in the ring, map, list, detail and Recall panel; with the clock moved, a success on day 3 gives Developing and on day 10 Mastered; early practice changes nothing; a miss returns it to Learning; load a backup saved before V1.17 and confirm no card gains more than its reviews prove; both languages, dark mode and 360 px.
- [ ] Daily review: check undated ratings, hint then Escape, same-day retries, next-day due badge, separate scores and reset isolation.
- [ ] Progress persists after reload (localStorage)
- [ ] Two tabs of one course: rate different cards in each; both ratings and review records survive, each tab updates without reload, and a reset in one tab clears the other
- [ ] Dark mode works (toggle OS theme)
- [ ] Mobile: sidebar stacks, graph zoom works touch
- [ ] Keyboard: Tab navigation, Escape to go back, Enter on buttons
- [ ] No console errors

---

## Deployment Notes

`netlify.toml` runs `npm run build` and publishes `dist/`, which holds only the files `index.html` loads, directly or through imports. For a manual deployment, run the build and upload `dist/`. The build adds `?v=<content hash>` to the stylesheet, the script and every relative import in `dist/` (source files stay unstamped; `tests/build.test.mjs` checks it), so a release never mixes old and new modules. Keep imports in the form `from './x.js'` or `from '../../x.js'` so the build can find and stamp them; do not use dynamic `import()` in runtime code. All responses still use `max-age=0, must-revalidate`: `index.html` itself is unversioned. The first deployment sent year-long immutable headers, so a browser that cached that version needs one reload (Cmd+R); do not add long or immutable cache rules again. There is deliberately no `/*` fallback redirect, so missing files return 404. Verify every course URL on the deployed origin, which has separate browser storage from localhost. **GitHub Pages** (`.github/workflows/pages.yml`) publishes the same `dist/` to `https://<owner>.github.io/<repository>/`; keep every URL relative (no leading `/`) so the project subfolder works. Pages ignores `netlify.toml` (its own caching and headers, no `X-Frame-Options`), and it is a separate origin with its own progress storage. GitHub Free serves Pages only from public repositories; a private repository needs a paid plan, and the site itself is public unless the owner is on Enterprise Cloud.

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
