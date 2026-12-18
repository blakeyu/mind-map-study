import test from 'node:test';
import assert from 'node:assert/strict';
import { courses } from '../courses/index.js';
import { languages } from '../locales/index.js';
import { setLanguage, t, useCourse } from '../i18n.js';

for (const course of courses) {
  test(`${course.id} paths progress from a concept to a relationship to a full branch`, () => {
    useCourse(course);
    const rounds = course.rebuild;
    assert.equal(rounds.length, 3);
    assert.deepEqual(Object.keys(rounds[0].gaps), ['2']);
    assert.deepEqual(Object.keys(rounds[1].gaps), ['1']);
    assert.equal(rounds[2].path.length, 5);
    assert.equal(Object.keys(rounds[2].gaps).length, 3);
    for (const { path, gaps, question, explanation } of rounds) {
      for (const text of [...path, question, explanation, ...Object.values(gaps).flat()]) assert.ok(typeof text === 'string' && text.trim());
      // Choices must stay distinct after translation too.
      for (const [i, choices] of Object.entries(gaps)) {
        for (const language of languages) {
          setLanguage(language.code);
          assert.equal(new Set([path[i], ...choices].map(text => t(text))).size, 3, `${language.code} gap ${i}`);
        }
        setLanguage('en');
      }
    }
  });
}
