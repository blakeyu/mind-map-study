import test from 'node:test';
import assert from 'node:assert/strict';
import { examQuestions, gradeExam, formulaSheet } from '../exam.js';
import { chemistry } from '../chemistry.js';
import { physics } from '../physics.js';
import { chemistry12 } from '../chemistry12.js';
import { math10 } from '../math10.js';

const expected = {
  chemistry: [[0.5, 3, 0.4, 4, 0.6, 858], [0.75, 4, 0.8, 6, 0.35, 1430]],
  chemistry12: [[24, 64, 2, 3, 0.072, 1.1], [15, 100, 3, 4, 0.15, 1.56]],
  physics: [[3, 4, 24, 50, 1.5, 20], [5, 7, 40, 75, 2.5, 32]],
  math10: [[36, 3, 83, 3, 5, 607.5], [24, -0.5, 8, 4, 9, 595]]
};
const ids = {
  chemistry: chemistry.branches.flatMap(branch => branch.topics.flatMap(topic => topic.keyPoints.map(point => point.id))),
  chemistry12: chemistry12.branches.flatMap(branch => branch.topics.flatMap(topic => topic.keyPoints.map(point => point.id))),
  physics: physics.branches.flatMap(branch => branch.topics.flatMap(topic => topic.keyPoints.map(point => point.id))),
  math10: math10.branches.flatMap(branch => branch.topics.flatMap(topic => topic.keyPoints.map(point => point.id)))
};
// The mock exam tests core BC Chemistry 11 skills (docs/chemistry-formulas-review.md).
test('chemistry exam uses only core curriculum skills', () => {
  assert.deepEqual(examQuestions('chemistry').map(q => q.id), ['kp18', 'kp21', 'kp24', 'kp22', 'kp51', 'kp50']);
});
for (const [course, [first, second]] of Object.entries(expected)) {
  const items = examQuestions(course);
  const retry = examQuestions(course, true);
  test(`${course} exam and retry cover the same six distinct course skills`, () => {
    assert.equal(new Set(items.map(q => q.id)).size, 6);
    assert.deepEqual(items.map(q => q.value), first);
    assert.deepEqual(retry.map(q => q.value), second);
    items.forEach((q, i) => {
      assert.ok(ids[course].includes(q.id));
      assert.equal(q.id, retry[i].id);
      assert.notEqual(q.prompt, retry[i].prompt);
      assert.notEqual(q.value, retry[i].value);
      assert.ok(formulaSheet(course).includes(q.formula));
      assert.ok(!formulaSheet(course).includes(q.work));
    });
  });
  test(`${course} grades exact numeric answers without credit for missing or incorrect values`, () => {
    assert.ok(gradeExam(items, first).every(result => result.correct));
    const answers = [NaN, first[1] + 1, first[2]];
    assert.deepEqual(gradeExam(items, answers).map(result => result.correct), [false, false, true, false, false, false]);
  });
}
