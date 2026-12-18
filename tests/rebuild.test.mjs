import test from 'node:test';
import assert from 'node:assert/strict';
import { branches } from '../rebuild.js';

for (const course of ['chemistry', 'chemistry12', 'physics', 'math10']) {
  test(`${course} paths progress from a concept to a relationship to a full branch`, () => {
    const rounds = branches[course];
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
