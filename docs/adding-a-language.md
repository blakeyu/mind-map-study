# Language support and adding a language

The app is written in English. Translations live in catalog files, never in the code. Today it has English and Simplified Chinese (`zh-Hans`).

## How it works

- **English is the source.** Code, `index.html` and course files hold only English text. A test fails if Chinese (or any Han character) appears outside a `locales/` folder.
- **Catalogs are keyed by the English text.** `t('Formula sheet')` looks up `'Formula sheet'` in the current language's catalog and falls back to English when there is no entry.
- **Text with values uses named placeholders:** `t('{count} / {total} self-rated known', { count, total })`. A translation may reorder the placeholders, and must keep them all.
- **English plurals:** `plural(count, '{count} card', '{count} cards')` chooses the English form, and each form has its own catalog entry. For a language with more plural forms, extend `plural()` in `i18n.js` with `Intl.PluralRules`.

| What | Where | Keyed by |
|---|---|---|
| Interface text (buttons, messages, `data-i18n` text in `index.html`) | `locales/<code>.js` → `messages` | English text |
| Language name and date locale | `locales/<code>.js` → `name`, `locale` | — |
| Course text (cards, formulas, exam, Rebuild, diagrams, links, checked questions) | `courses/<id>/locales/<code>.js` → `messages` | English text |
| Course menu name and formula sheet name | `courses/<id>/locales/<code>.js` → `course`, `sheetName` | — |
| Vocabulary terms (one per card) | `courses/<id>/locales/<code>.js` → `vocabulary` | card ID |

Course messages take precedence over interface messages while that course is open. Vocabulary is keyed by card ID, so a short term ("General term" → 通项) can differ from the same English used as a formula name (通项公式).

Static text in `index.html` is marked with `data-i18n` (the element's text), `data-i18n-label` (its `aria-label`) or `data-i18n-title` (its `title`). `i18n.js` reads the English once and translates it on every language change.

The language choice is stored under `chem11-language` for every course. The name predates the other courses; keep it so saved choices survive.

## Adding a language

1. Copy `locales/zh-Hans.js` to `locales/<code>.js`, using a BCP 47 code such as `fr` or `es`. Set `code`, `name` (in that language, for example `Français`) and `locale` (for dates, for example `fr-CA`). Translate every value in `messages` and leave the keys in English.
2. Add it to `languages` in `locales/index.js`. The language button moves through the languages in that order.
3. For each course, copy `courses/<id>/locales/zh-Hans.js` to `courses/<id>/locales/<code>.js`, translate the values, and add it to `locales` in `courses/<id>/index.js`.
4. Run `npm test`. `tests/i18n.test.mjs` checks every language for:
   - a translation for every English text that needs one (any text with an English word of four or more letters; formulas, units and symbols can stay as they are);
   - no stale entries whose English no longer appears in the code;
   - the same placeholders as the English;
   - plain text only, with no HTML;
   - the course name, sheet name and one vocabulary term per card for every course.
5. Check in a browser: switch to the new language on each course, including the Formulas tab, exam, Rebuild Map, Topics List details and a progress backup message, at desktop width and at 360 px. Watch for longer words that overflow the tabs or map nodes.
6. Add the language to both READMEs.

## Changing English text

Changing English text changes its catalog key. `npm test` then reports the old entry as stale and the new text as untranslated in every language. Update the key in each catalog, and update the translation if the meaning changed.

## Not covered yet

- **Language switch:** with three or more languages, a menu would serve students better than a button that cycles. `setupLanguage()` in `i18n.js` is the place to change.
- **Plurals:** `plural()` covers languages with one or two forms. Languages with more forms need `Intl.PluralRules`.
- **Science in English:** this practice mode is in English by design. Its term pairs show English with every other language.
- **Right-to-left scripts:** languages such as Arabic would need `dir="rtl"` and a layout check.
