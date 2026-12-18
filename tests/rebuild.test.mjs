import test from 'node:test';
import assert from 'node:assert/strict';
import { courses } from '../courses/index.js';

for (const course of courses) {
  test(`${course.id} paths progress from a concept to a relationship to a full branch`, () => {
    const rounds = course.rebuild;
    assert.equal(rounds.length, 3);
    assert.deepEqual(Object.keys(rounds[0].gaps), ['2']);
    assert.deepEqual(Object.keys(rounds[1].gaps), ['1']);
    assert.equal(rounds[2].path.length, 5);
    assert.equal(Object.keys(rounds[2].gaps).length, 3);
    for (const { path, gaps, question, explanation } of rounds) {
      for (const pair of [...path, question, explanation, ...Object.values(gaps).flat()]) {
        assert.equal(pair.length, 2);
        assert.ok(pair.every(text => text.trim()));
      }
      for (const [i, choices] of Object.entries(gaps)) {
        for (const language of [0, 1]) {
          const options = [path[i], ...choices].map(pair => pair[language]);
          assert.equal(new Set(options).size, 3);
        }
      }
    }
  });
}
