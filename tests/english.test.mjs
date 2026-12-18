import test from 'node:test';
import assert from 'node:assert/strict';
import { chemistry } from '../chemistry.js';
import { physics } from '../physics.js';
import { chemistry12 } from '../chemistry12.js';
import { math10 } from '../math10.js';
import { termPair, vocabulary } from '../english.js';

const ids = {
  chemistry: chemistry.branches.flatMap(branch => branch.topics.flatMap(topic => topic.keyPoints.map(point => point.id))),
  chemistry12: chemistry12.branches.flatMap(branch => branch.topics.flatMap(topic => topic.keyPoints.map(point => point.id))),
  physics: physics.branches.flatMap(branch => branch.topics.flatMap(topic => topic.keyPoints.map(point => point.id))),
  math10: math10.branches.flatMap(branch => branch.topics.flatMap(topic => topic.keyPoints.map(point => point.id)))
};
for (const [course, points] of Object.entries(ids)) {
  test(`${course} has one bilingual vocabulary cue per card`, () => {
    assert.deepEqual(Object.keys(vocabulary[course]).sort(), points.sort());
    for (const id of points) {
      const [en, zh] = vocabulary[course][id];
      assert.match(en, /[a-z]/i);
      assert.match(zh, /\p{Script=Han}/u);
      const pair = termPair(course, { id });
      assert.ok(pair.includes(`lang="en">${en}<`));
      assert.ok(pair.includes(`lang="zh-Hans">${zh}<`));
    }
  });
}
