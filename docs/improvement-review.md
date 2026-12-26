# Improvement review and backlog

**Status:** Suggestions from a repository review on December 16, 2026, at V1.6 (`aa918bb`). Nothing here is implemented or approved. Read alongside [Learning research and proposed roadmap](learning-research.md). Tick items off or move them into the roadmap as decisions are made.

At review time, `npm test` passed 17/17 and `git diff --check` was clean. The app was not checked in a browser during the review.

## Recommended order

1. **Done:** engineering fixes 1–3 in section 4 (December 16, 2026).
2. **Next:** more checked questions and a "Build a branch" mode (section 1). Progress export/import and separate course data files were added December 17, 2026.
3. **Then:** simplify Recall Mode with one **Today** session (section 2).
4. **In parallel:** teacher content review, then a small student pilot.

## 1. Learning design (highest impact)

**Students view the map more than they build it.** The research cited in `learning-research.md` found larger effects for constructing concept maps than for studying provided ones. The map is fixed; Rebuild Map offers only three dropdown paths per course.

- [ ] Add a **Build a branch** mode: hide a topic's key points, let the student type or place them, then compare with the real map. Support tap and keyboard, not only drag.
- [ ] Let students add their own notes or example nodes to the map.

**The progress ring measures confidence, not knowledge.** 100% means every card was last self-rated *Knew it*.

- [x] **Done December 26, 2026** (`levels.js`; the rule is in the README under Progress levels). Replace the single ring with levels based on evidence: *Not started → Learning → Developing → Mastered*. Example rule: "Mastered" needs a correct answer without a hint on a review at least 7 days after the first. Define the rule before showing the label.
- [ ] Ask for a short typed answer before **Reveal answer**, even if ungraded, to make self-ratings more honest.

**Checked practice covers very little.** Only the Physics `net` point has answer-checked questions, and the exams have six questions per course.

- [x] Chemistry formula sheet with a self-test, scoped by [the formula coverage review](chemistry-formulas-review.md) (V1.7). Diagrams (mole roadmap, ΔH energy, dilution and mixing) and the core-skill exam rebalance followed the same day.
- [x] Physics formula sheet ([Physics formula review](physics-formulas-review.md)) with a v–t graph, forces on a ramp and series/parallel circuits (December 17, 2026). Both courses now have a Formulas tab.
- [ ] Formula self-tests by unit: the Physics core test has 49 cards, too many for one sitting.
- [ ] Grow the checked question banks (target 2–3 per key point) before adding more modes. Keep stable question IDs.

## 2. Product and user experience

- [ ] **Simplify Recall Mode.** Topic, Shuffle, Daily review, Weak areas, Exam, Science in English, Rebuild Map and checked practice all compete for attention. Add one **Today** session that mixes due, weak and a few new cards. Move the other modes under "More practice". *Today is built (`today.js`, December 21, 2026: 15 cards, 5 new a day, typed answer and key ideas, missed cards return in the session); the other modes have not moved yet.*
- [x] **Progress export/import** (December 17, 2026): Recall Mode → Back up your progress saves both courses to one JSON file and loads it back after validation and confirmation (`progress-file.js`). Automatic sync remains unapproved; see the [cross-device progress proposal and agent review brief](cross-device-progress.md). Original note: all progress lives in localStorage and is lost when browser data is cleared or the student changes device. Export/import a JSON file (or QR code). Listed as V2 in the roadmap; suggested earlier.
- [ ] **Offline use.** Add a service worker and web app manifest so the app works offline and can be added to a phone home screen. Coordinate with the cache fix below.

## 3. Content scaling

- [x] Move Chemistry content out of `app.js` (December 17, 2026): `chemistry.js` and `physics.js` share the format in `course-format.js`, with English and Chinese side by side. `course-zh.js` was merged into `chemistry.js` and removed. Rendered text is unchanged.
- [x] Add a content check (December 17, 2026, `tests/content.test.mjs`): shared format, unique IDs, Chinese for every item, plain text, saved IDs never removed, Chemistry link endpoints and the README/AGENTS count tables. Vocabulary per point was already in `tests/english.test.mjs`. Original note: add a content check for unique IDs, a Chinese translation and a vocabulary entry for every point, and valid link endpoints. This makes adding Biology 11 or Math 11 a content task and lets a teacher edit safely.
- [x] Add a third course (December 17, 2026): Chemistry 12 (`chemistry12.js`, 6 units, 16 topics, 62 cards) from the [Chemistry 12 review](chemistry12-curriculum-review.md), with vocabulary, a formula sheet, a six-skill exam and three Rebuild paths. Map overview rows now grow for units with three topics. Chemistry 12 diagrams (PE with catalyst, titration curve, Zn–Cu cell) followed the same day. Not yet: checked practice or inline links. Backup files now leave out courses with no progress, so loading a file never erases a course it does not hold.
- [x] Add Math 10 (December 17, 2026): Foundations of Mathematics and Pre-calculus 10 (`math10.js`, 8 units, 15 topics, 59 cards) from the [Math 10 review](math10-curriculum-review.md), with vocabulary, a 28-formula sheet with three diagrams, a six-skill exam and three Rebuild paths.
- [x] One folder per course (December 17, 2026): each course's content, vocabulary, exam, Rebuild paths, formulas, diagrams and icons moved into `courses/<id>/`, listed once in `courses/index.js`. Shared modules read only the course object; the course menu, region badge and titles come from the registry and `courses/regions.js`; the build follows imports instead of a hand-kept list. Tests run for every registered course and fail until a new course has its expected answers. Rendered text and course data are unchanged. Guide: [Adding a course](adding-a-course.md).
- [x] Language catalogs (December 17, 2026): all Chinese text moved out of the code into `locales/zh-Hans.js` and `courses/<id>/locales/zh-Hans.js`, keyed by the English text, with placeholders for values. `tests/i18n.test.mjs` fails on Chinese in code, missing or stale translations and changed placeholders. Rendered text is unchanged except one map label (Ideal gas law, now 理想气体状态方程 as on the formula sheet). Guide: [Language support](adding-a-language.md). For teacher review: Physics uses 机械利益 on the card and vocabulary but 机械效益 on the formula sheet.
- [x] Two tabs no longer overwrite each other (December 17, 2026, V1.12): ratings and review records are saved one card at a time (`progress-store.js`) and other tabs refresh on the `storage` event. Previously the last tab to save erased the other's ratings and could bring back ratings cleared by a reset. Found in the [cross-device progress review](cross-device-progress-review.md).
- [ ] **Teacher review is the gating item** before classroom use (see `curriculum-audit.md`).

## 4. Engineering fixes (small, do first)

1. [x] **Stale code after deploys.** `netlify.toml` sent `max-age=31536000, immutable` for every path. The HTML exception (`for = "*.html"`) never matched `/` or `/?course=physics`, so even the entry page could be cached for a year. **Fixed:** every response now uses `max-age=0, must-revalidate`. Browsers that had cached the old immutable files kept showing the old app (reported December 17, 2026: no Formulas tab). **Follow-up fix:** the build stamps every stylesheet, script and import URL with `?v=<content hash>`, so one reload fetches a complete release. A cached `index.html` from the first deployment still needs that one reload.
2. [x] **Private files are published.** `publish = "."` served `docs/`, `tests/`, `AGENTS.md` and `package.json`. **Fixed:** `npm run build` (`scripts/build.mjs`) copies the runtime files into `dist/`, which Netlify publishes. `tests/build.test.mjs` checks the list against the files `index.html` loads.
3. [x] **Outdated files.** Removed `Chemistry 11 mind map (BC).md` (an early prototype description with 46 points; still in Git history). `package.json` is now `grade11-science-mind-map-study` 1.7.0 with a two-course description.
4. [ ] **No browser tests.** Add a few Playwright tests based on the manual checklist in `AGENTS.md`: practice dialog, map, saving and reset, keyboard.
5. [ ] **Tab keyboard support.** Add arrow-key navigation to the tab list (ARIA tabs pattern). There are now four tabs (Formulas added December 16, 2026).
6. [x] **Fallback redirect hid missing files.** A `/* → /index.html 200` rewrite returned the page as the body of any missing JS file. **Fixed:** removed; missing files return 404.
7. [ ] **Exam grading requires exact equality.** `gradeExam` compares with `===`. Correct for today's whole and short decimal answers, but any future answer that needs rounding (for example 1/3) would mark reasonable answers wrong. Add a tolerance or significant-figures rule before adding such questions.
8. [ ] **Small items.** ~~The Physics checked review schedule lists `item.level` in English only.~~ Not an issue (checked December 17, 2026): `forceQuestions()` builds the level with `t()` on every render, and a language switch rerenders the schedule. A corrupt `-review-v1` record is silently replaced on the next save (the warning shows until then).
9. [x] **Printing blank pages.** The print stylesheet hid everything except the practice dialog even when it was closed, so printing the map or lists gave a blank page. Fixed with `:has()` rules when the Formulas tab moved out of the dialog.
