import test from 'node:test';
import assert from 'node:assert/strict';
import { examQuestions, gradeExam, formulaSheet } from '../exam.js';
import { courses } from '../courses/index.js';

// Worked answers for each course's exam, computed independently of courses/<id>/exam.js.
// [first attempt, targeted retry]. A new course needs an entry here.
const expected = {
  chemistry: [[0.5, 3, 0.4, 4, 0.6, 858], [0.75, 4, 0.8, 6, 0.35, 1430]],
  chemistry12: [[24, 64, 2, 3, 0.072, 1.1], [15, 100, 3, 4, 0.15, 1.56]],
  physics: [[3, 4, 24, 50, 1.5, 20], [5, 7, 40, 75, 2.5, 32]],
  math10: [[36, 3, 83, 3, 5, 607.5], [24, -0.5, 8, 4, 9, 595]],
  // 8^(2/3); 16 − 5; vertex at x = 3; 9 + 40; 25 + 64 − 40 = 49; 1000 × 1.05². Retry: 27^(2/3); 25 + 3; x = 4; 16 + 24; 64 + 225 − 120 = 169; 2000 × 1.1².
  precalc11: [[4, 11, -4, 49, 7, 1102.5], [9, 28, -6, 40, 13, 2420]],
  // 3·2⁷; 8/(1 − 1/2); log₂ 16; 2x = 3(x − 1); P(2); sin θ = 1/2 in quadrant II. Retry: 5·3⁵; 27/(1 − 1/3); log₃ 27; 2(x + 1) = 3x; P(−1); cos θ = −1/2.
  precalc12: [[384, 16, 4, 3, -4, 150], [1215, 40.5, 3, 2, 8, 120]],
  // mv²/r; 30 × 2.0 / 40; 8.0 s × 5/4 at 0.60c; 100 V / 0.25 m; 120 × 100/400; 2.0 × 6.0 / 3.0.
  // Retry: 5 × 4² / 2; 25 × 3.0 / 60; 3.0 s × 5/3 at 0.80c; 150 / 0.50; 240 × 50/200; 3.0 × 5.0 / 5.0.
  physics12: [[24, 1.5, 10, 400, 30, 4], [40, 1.25, 5, 300, 60, 3]]
};
const byId = Object.fromEntries(courses.map(course => [course.id, course]));
const ids = Object.fromEntries(courses.map(course => [course.id,
  course.branches.flatMap(branch => branch.topics.flatMap(topic => topic.keyPoints.map(point => point.id)))]));
test('every course has a six-question exam with independent expected answers', () => {
  assert.deepEqual(Object.keys(expected).sort(), courses.map(course => course.id).sort());
});
// The mock exam tests core BC Chemistry 11 skills (docs/chemistry-formulas-review.md).
test('chemistry exam uses only core curriculum skills', () => {
  assert.deepEqual(examQuestions(byId.chemistry).map(q => q.id), ['kp18', 'kp21', 'kp24', 'kp22', 'kp51', 'kp50']);
});
for (const [id, [first, second]] of Object.entries(expected)) {
  const course = byId[id];
  const items = examQuestions(course);
  const retry = examQuestions(course, true);
  test(`${id} exam and retry cover the same six distinct course skills`, () => {
    assert.equal(new Set(items.map(q => q.id)).size, 6);
    assert.deepEqual(items.map(q => q.value), first);
    assert.deepEqual(retry.map(q => q.value), second);
    items.forEach((q, i) => {
      assert.ok(ids[id].includes(q.id));
      assert.equal(q.id, retry[i].id);
      assert.notEqual(q.prompt, retry[i].prompt);
      assert.notEqual(q.value, retry[i].value);
      assert.ok(formulaSheet(course).includes(q.formula));
      assert.ok(!formulaSheet(course).includes(q.work));
    });
  });
  test(`${id} grades exact numeric answers without credit for missing or incorrect values`, () => {
    assert.ok(gradeExam(items, first).every(result => result.correct));
    const answers = [NaN, first[1] + 1, first[2]];
    assert.deepEqual(gradeExam(items, answers).map(result => result.correct), [false, false, true, false, false, false]);
  });
}
