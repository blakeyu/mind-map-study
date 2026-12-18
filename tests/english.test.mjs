import test from 'node:test';
import assert from 'node:assert/strict';
import { courses } from '../courses/index.js';
import { termPair } from '../english.js';

const ids = course => course.branches.flatMap(branch => branch.topics.flatMap(topic => topic.keyPoints.map(point => point.id)));
for (const course of courses) {
  test(`${course.id} has one bilingual vocabulary cue per card`, () => {
    const points = ids(course);
    assert.deepEqual(Object.keys(course.vocabulary).sort(), points.sort());
    for (const id of points) {
      const [en, zh] = course.vocabulary[id];
      assert.match(en, /[a-z]/i);
      assert.match(zh, /\p{Script=Han}/u);
      const pair = termPair(course, { id });
      assert.ok(pair.includes(`lang="en">${en}<`));
      assert.ok(pair.includes(`lang="zh-Hans">${zh}<`));
    }
  });
}
