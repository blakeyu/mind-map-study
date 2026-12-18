# Adding a course

Each course lives in its own folder, `courses/<id>/`. The app, the course menu, progress backups, the build and the tests all read the course list in `courses/index.js`. The shared code never names a course. To add a course, write its folder, add it to that list, and run `npm test`: the tests report anything that is missing.

## 1. Choose the identity

| Field | Rule | Example |
|---|---|---|
| `id` | Lowercase letters and digits. Appears in the URL (`?course=<id>`) and in backup files. Never change it after release. | `math10` |
| `progressKey` | `<something>-progress`, unique. Ratings are stored under it, and review records under `<progressKey>-review-v1`. Never change it after release. | `math10-progress` |
| `course` | Menu and heading name in English; each translation sets `course` in its locale file. | `Math 10` |
| `region` | An entry in `courses/regions.js`. Add a new region (for example `us: { code: 'US', name: ['United States', '美国'] }`) before its first course. With two or more regions, the course menu groups courses by region. | `regions.bc` |
| `sheetName` | Short name for formula sheet headings in English; each translation sets `sheetName` too. | `Math 10` |

The first course in `courses/index.js` opens when the URL has no `?course=`. Keep Chemistry 11 first so existing bookmarks still work.

## 2. Review the curriculum first

Write `docs/<id>-curriculum-review.md` before you write any cards. See `docs/math10-curriculum-review.md` for an example. Map every item in the official curriculum to the units and cards that teach it. Decide which formulas are **core** (named by the curriculum), **support** (commonly taught alongside) or **extension** (beyond the course). Then list open questions for a teacher.

## 3. Write the folder

Copy an existing course folder that is close to the new one, then replace its content. A course needs these files:

| File | Exports | Notes |
|---|---|---|
| `content.js` | the course object: `{ id, course, progressKey, branches }` | Build units, topics and cards with `unit`, `topic` and `point` from `course-format.js`. Unit, topic and card IDs must all be unique within the course. Text is English and plain, with no HTML. |
| `vocabulary.js` | `vocabulary` | One English term for every card ID: a short cue, not the answer. |
| `exam.js` | `examQuestions(retry)` | Six questions, each linked to a card by `id`. The retry version uses different numbers. Compute values as a student would type them (exact decimals). |
| `rebuild.js` | `paths` | Three paths: a 3-item path with a gap at index 2, a 3-item path with a gap at index 1, and a 5-item path with 3 gaps. Choices must differ in both languages. |
| `formulas.js` | `formulas` | Build each entry with `f(id, level, cardId, name, formula, symbols, use, mistake)`, imported from `../../formulas.js`. Every entry links to one of the course's cards. |
| `diagrams.js` | `diagrams` | Original SVG diagrams built with the kit in `../../diagrams.js`. Each has at most 9 steps and numbers that match its card. Diagram IDs are also CSS classes, so they must be unique across all courses. |
| `icons.js` | `icons` | One SVG icon per unit, drawn in a −14 to 14 box. |
| `locales/<code>.js` | the default export | One per language other than English: `course`, `sheetName`, `vocabulary` by card ID, and `messages` keyed by the English text of every file above. See [Language support](adding-a-language.md). |
| `index.js` | the default export | Combines the files above. It also sets `region`, `sheetName`, `locales` (by language code) and the diagram placement: `diagramAfter` (formula ID → diagram ID) and, optionally, `diagramTop`. |

Two optional features:

- `links.js` exports `{ concepts, links }`, the concept connections across units on the map (Chemistry 11). Put it in `index.js` as `links`.
- `checked.js` exports `checked: { title, intro, questions }`, the auto-checked questions with hints (Physics 11). Put it in `index.js` as `checked`. Question IDs are stored in review records, so keep them stable.

## 4. Register and test

1. Import the course in `courses/index.js` and add it to `courses`. The array order is the menu order.
2. Add the course's expected entries to the tests. `npm test` fails until each one exists:
   - `tests/exam.test.mjs`: `expected`, the worked answers for both exam versions, computed by hand.
   - `tests/formulas.test.mjs`: `curriculumCore`, the core formula IDs from the curriculum review.
   - `tests/diagrams.test.mjs`: an arithmetic test for each diagram.
   - `tests/content.test.mjs`: `savedIds` (copy the card IDs once the course ships) and `shippedKeys`.
3. Add the course to the count tables in `README.md`, `README.zh-CN.md` and `AGENTS.md`. The content test checks that these tables match the course.
4. Add a unit table section to both READMEs and a short note to `AGENTS.md`.
5. Run `npm test` and `npm run build`. The build test checks that every file in the folder is published.

No other code changes are needed: `index.html`, `app.js`, `map.js`, `scripts/build.mjs` and the backup code all read the registry.

## 5. Check in a browser

Serve `dist/` and open `/?course=<id>` in every language, on a desktop and at 360 px:

- The map overview and each unit: labels must not overlap.
- Topics List details with vocabulary pairs.
- Recall: rate some cards, then confirm the progress ring changes and a reset clears only this course.
- Exam: right and wrong answers, then the targeted retry.
- Rebuild Map: all three paths.
- Formulas tab: diagrams in light and dark mode, fill-in tasks, Study card, print preview.
- Progress backup: the file lists the course, and loading it restores the ratings.
- No console errors.

## Limits to know

- The checked-practice engine asks either multiple-choice questions or a magnitude-and-direction answer (left or right). Other answer types need engine work in `checked-practice.js`.
- Write the course in English first, then translate it. `npm test` lists every English text that still needs a translation, so you can write the English and run the tests to get the list.
- Exam answers are graded by exact equality. Avoid answers that need rounding until the exam has a tolerance (improvement backlog item 7).
