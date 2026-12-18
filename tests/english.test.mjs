import test from 'node:test';
import assert from 'node:assert/strict';
import { courses } from '../courses/index.js';
import { languages } from '../locales/index.js';
import { termPair } from '../english.js';

// One English vocabulary cue per card; each translation has the same cards
// (checked in tests/i18n.test.mjs). The term pair shows English and every other language.
const ids = course => course.branches.flatMap(branch => branch.topics.flatMap(topic => topic.keyPoints.map(point => point.id)));
for (const course of courses) {
  test(`${course.id} has one vocabulary cue per card, shown with its translations`, () => {
    const points = ids(course);
    assert.deepEqual(Object.keys(course.vocabulary).sort(), points.sort());
    for (const id of points) {
      const en = course.vocabulary[id];
      assert.match(en, /[a-z]/i);
      const pair = termPair(course, { id });
      assert.ok(pair.includes(`lang="en">${en}<`));
      for (const language of languages.filter(language => language.code !== 'en')) {
        assert.ok(pair.includes(`lang="${language.code}">${course.locales[language.code].vocabulary[id]}<`), `${id} ${language.code}`);
      }
    }
  });
}
