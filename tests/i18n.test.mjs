import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { languages } from '../locales/index.js';
import { courses } from '../courses/index.js';
import { recordLookups, setLanguage, useCourse, t, plural } from '../i18n.js';
import { renderDiagram, answerChoices } from '../diagrams.js';
import { levels } from '../formulas.js';
import { runtimeFiles } from '../scripts/build.mjs';

// English is the source language: code holds English only, and each other language
// has catalogs keyed by that English text (see i18n.js and docs/adding-a-language.md).
const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const translations = languages.filter(language => language.code !== 'en');
// Values the code passes besides those in the English text, which a translation may use instead.
const extraValues = { 'UNIT {padded}': ['number'] };
const placeholders = text => [...new Set([...text.matchAll(/\{(\w+)\}/g)].map(match => match[1]))].sort();
// Several renderers use innerHTML, so translations must be plain text.
const markup = /<[a-z/!]|&[#a-z0-9]+;/i;
// Text that contains an English word of four or more letters needs a translation.
// Formulas, units and symbols such as 'ΔH < 0' or 'mol/L' do not.
const needsTranslation = text => /[A-Za-z]{4,}/.test(text.replace(/\{\w+\}/g, ''));

function walk(dir) {
  return readdirSync(new URL(dir, root), { withFileTypes: true }).flatMap(entry => {
    if (['node_modules', 'dist', '.git', '.claude', 'assets'].includes(entry.name)) return [];
    return entry.isDirectory() ? walk(`${dir}${entry.name}/`) : [`${dir}${entry.name}`];
  });
}

test('code holds no Chinese text: translations live only in locales/ folders', () => {
  const han = /\p{Script=Han}/u;
  const files = walk('').filter(file => /\.(js|mjs|html|css)$/.test(file) && !/(^|\/)locales\//.test(file));
  assert.ok(files.length > 40, `found ${files.length} files`);
  for (const file of files) {
    const line = read(file).split('\n').findIndex(text => han.test(text));
    assert.equal(line, -1, `${file}:${line + 1} contains Chinese; move it to a locale file`);
  }
});

test('every language declares a code, its own name and a date locale', () => {
  assert.equal(languages[0].code, 'en', 'English is the default and source language');
  assert.equal(new Set(languages.map(language => language.code)).size, languages.length);
  for (const language of languages) {
    assert.match(language.code, /^[a-z]{2}(-[A-Za-z]+)?$/, language.code);
    assert.ok(language.name && language.locale && language.messages, language.code);
    assert.doesNotThrow(() => new Intl.DateTimeFormat(language.locale), language.locale);
  }
});

// Every text a course can show: cards, formulas, exam, Rebuild, diagrams, links, checks.
function courseLookups(course) {
  const seen = new Set();
  recordLookups(text => seen.add(text));
  useCourse(course);
  for (const unit of course.branches) {
    t(unit.title);
    for (const topic of unit.topics) {
      t(topic.title);
      for (const point of topic.keyPoints) [point.title, point.answer].forEach(text => t(text));
    }
  }
  for (const item of course.formulas) [item.name, item.symbols, item.use, item.mistake].forEach(text => t(text));
  course.exam(false);
  course.exam(true);
  for (const round of course.rebuild) {
    [...round.path, ...Object.values(round.gaps).flat(), round.question, round.explanation].forEach(text => t(text));
  }
  for (const diagram of Object.values(course.diagrams)) {
    renderDiagram(diagram);
    renderDiagram(diagram, { blanks: true });
    [diagram.title, diagram.caption, diagram.description, ...diagram.steps.flatMap(step => [step.prompt, step.answer]), ...(diagram.distractors ?? [])].forEach(text => t(text));
  }
  if (course.links) {
    Object.values(course.links.concepts).forEach(text => t(text));
    for (const link of course.links.links) [link.relation, link.question, link.explanation].forEach(text => t(text));
  }
  if (course.checked) {
    [course.checked.title, course.checked.intro].forEach(text => t(text));
    course.checked.questions();
  }
  recordLookups(null);
  return seen;
}

// Interface text: literal t()/plural() arguments in shared code and data-i18n text in index.html.
function interfaceTexts() {
  const texts = new Set();
  const literal = /(?:\bt|\bplural)\(\s*(?:'((?:[^'\\]|\\.)*)'|`((?:[^`\\$]|\\.)*)`)(?:\s*,\s*'((?:[^'\\]|\\.)*)'\s*,\s*'((?:[^'\\]|\\.)*)')?/g;
  for (const file of runtimeFiles.filter(file => file.endsWith('.js') && !file.startsWith('courses/'))) {
    for (const match of read(file).matchAll(literal)) {
      for (const raw of match.slice(1)) if (raw !== undefined) texts.add(Function(`return \`${raw.replace(/`/g, '\\`')}\``)());
    }
  }
  const html = read('index.html');
  const decode = text => text.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').trim();
  for (const [, inner] of html.matchAll(/<[a-z0-9]+\b[^>]*\sdata-i18n[\s>][^>]*>([^<]*)</g)) texts.add(decode(inner));
  for (const [, tag] of html.matchAll(/<([^>]*\sdata-i18n-(?:label|title)[^>]*)>/g)) {
    if (/data-i18n-label/.test(tag)) texts.add(decode(tag.match(/aria-label="([^"]*)"/)[1]));
    if (/data-i18n-title/.test(tag)) texts.add(decode(tag.match(/\stitle="([^"]*)"/)[1]));
  }
  return texts;
}

for (const language of translations) {
  test(`${language.code}: interface text is complete and nothing is left over`, () => {
    const texts = interfaceTexts();
    for (const course of courses) {
      texts.add(course.region.code);
      texts.add(course.region.name);
    }
    assert.ok(texts.size > 150, `found ${texts.size} interface texts`);
    const missing = [...texts].filter(text => needsTranslation(text) && !(text in language.messages));
    assert.deepEqual(missing, [], 'add these to locales/' + language.code + '.js');
    // A key that no code uses any more is stale: its English changed or was removed.
    const sources = runtimeFiles.filter(file => /\.(js|html)$/.test(file) && !/(^|\/)locales\//.test(file)).map(read).join('\n');
    const stale = Object.keys(language.messages).filter(key => !texts.has(key) && !sources.includes(JSON.stringify(key).slice(1, -1)) && !sources.includes(key));
    assert.deepEqual(stale, [], 'remove or update these entries');
  });

  for (const course of courses) {
    test(`${language.code}: ${course.id} translation is complete and nothing is left over`, () => {
      const locale = course.locales?.[language.code];
      assert.ok(locale, `add courses/${course.id}/locales/${language.code}.js to its index.js`);
      assert.ok(locale.course && locale.sheetName, 'course name and formula sheet name');
      assert.deepEqual(Object.keys(locale.vocabulary).sort(), Object.keys(course.vocabulary).sort(), 'one vocabulary term per card');
      const seen = courseLookups(course);
      const missing = [...seen].filter(text => needsTranslation(text) && !(text in locale.messages) && !(text in language.messages));
      assert.deepEqual(missing, [], `add these to courses/${course.id}/locales/${language.code}.js`);
      const stale = Object.keys(locale.messages).filter(key => !seen.has(key));
      assert.deepEqual(stale, [], 'remove or update these entries');
      const clash = Object.keys(locale.messages).filter(key => key in language.messages && language.messages[key] !== locale.messages[key]);
      assert.deepEqual(clash, [], 'the course translation would replace interface text');
    });
  }

  test(`${language.code}: translations keep the placeholders and are plain text`, () => {
    const catalogs = [language.messages, ...courses.map(course => course.locales[language.code].messages)];
    for (const messages of catalogs) {
      for (const [english, text] of Object.entries(messages)) {
        const allowed = [...placeholders(english), ...(extraValues[english] ?? [])];
        for (const name of placeholders(text)) assert.ok(allowed.includes(name), `${english}: {${name}} is not passed by the code`);
        for (const name of placeholders(english)) assert.ok(placeholders(text).includes(name) || extraValues[english], `${english}: translation drops {${name}}`);
        assert.ok(text.trim(), english);
        if (!markup.test(english)) assert.doesNotMatch(text, markup, english);
      }
    }
    for (const course of courses) {
      const locale = course.locales[language.code];
      for (const text of [locale.course, locale.sheetName, ...Object.values(locale.vocabulary)]) {
        assert.ok(text.trim(), course.id);
        assert.doesNotMatch(text, markup, course.id);
      }
    }
  });

  test(`${language.code}: switching language translates course and interface text`, () => {
    const course = courses[0];
    useCourse(course);
    setLanguage(language.code);
    try {
      assert.equal(t(course.branches[0].title), course.locales[language.code].messages[course.branches[0].title]);
      assert.equal(t('{count} / {total} self-rated known', { count: 2, total: 5 }), language.messages['{count} / {total} self-rated known'].replace('{count}', 2).replace('{total}', 5));
      assert.equal(levels.core('X', 'BC')[0], language.messages['Core {region} {course}'].replace('{region}', 'BC').replace('{course}', 'X'));
    } finally {
      setLanguage('en');
    }
  });
}

test('English is returned unchanged, with placeholders filled', () => {
  setLanguage('en');
  useCourse(courses[0]);
  assert.equal(t('Formula sheet'), 'Formula sheet');
  assert.equal(t('{count} / {total} self-rated known', { count: 3, total: 4 }), '3 / 4 self-rated known');
  assert.equal(plural(1, '{count} card', '{count} cards'), '1 card');
  assert.equal(plural(2, '{count} card', '{count} cards'), '2 cards');
  assert.equal(t('Not in any catalog'), 'Not in any catalog');
});

test('diagram answers stay keyed by English in every language', () => {
  for (const course of courses) {
    for (const diagram of Object.values(course.diagrams)) {
      assert.deepEqual(answerChoices(diagram), [...new Set([...diagram.steps.map(step => step.answer), ...(diagram.distractors ?? [])])].sort(), diagram.id);
    }
  }
});
