import test from 'node:test';
import assert from 'node:assert/strict';
import { readReviews, record, successSpan } from '../review.js';
import { LEVELS, MASTERED_DAYS, cardLevel, confidence, countLevels, levelScore, levelStops, levelText, nextStep } from '../levels.js';
import { exportProgress, parseProgressFile, applyProgress } from '../progress-file.js';

const D = 20000;
// Study one card on the given days: ['known', 0], ['unknown', 3], ...
const study = (...events) => events.reduce((entry, [outcome, day]) => record(entry, outcome, D + day), undefined);
// A record as the app saved it before `since` existed.
const old = entry => { const { since, ...rest } = entry; return rest; };
const level = (entry, rating = 'known') => cardLevel(entry, rating);

test('a card with nothing saved is not started; any first attempt is Learning', () => {
  assert.equal(cardLevel(undefined, undefined), 'new');
  assert.equal(level(study(['known', 0])), 'learning');
  assert.equal(level(study(['unknown', 0]), 'unknown'), 'learning');
});

test('the usual schedule: Learning, then Developing on day 3, then Mastered on day 10', () => {
  assert.equal(level(study(['known', 0], ['known', 3])), 'developing');
  assert.equal(level(study(['known', 0], ['known', 3], ['known', 10])), 'mastered');
});

test('Mastered needs a due success at least 7 days after the first one', () => {
  assert.equal(MASTERED_DAYS, 7);
  assert.equal(level(study(['known', 0], ['known', 6])), 'developing');
  assert.equal(level(study(['known', 0], ['known', 7])), 'mastered');
});

test('practice before the review day never raises a level, however often', () => {
  assert.equal(level(study(['known', 0], ['known', 1], ['known', 2])), 'learning');
  // Known every day: day 3 is the first review day and day 10 the next one.
  const daily = Array.from({ length: 10 }, (_, day) => ['known', day]);
  assert.equal(level(study(...daily)), 'developing');
  assert.equal(level(study(...daily, ['known', 10])), 'mastered');
});

test('a miss returns any card to Learning and the 7 days start again', () => {
  const mastered = [['known', 0], ['known', 3], ['known', 10]];
  const missed = study(...mastered, ['unknown', 24]);
  assert.equal(level(missed, 'unknown'), 'learning');
  assert.equal('since' in missed, false);
  // Relearned the same day: rated known, but nothing new is proven.
  assert.equal(level(record(missed, 'known', D + 24)), 'learning');
  const again = record(missed, 'known', D + 25);
  assert.equal(level(again), 'learning');
  assert.equal(level(record(again, 'known', D + 28)), 'developing');
  assert.equal(level(record(again, 'known', D + 32)), 'mastered');
});

test('undated ratings and mismatched records never count as more than Learning', () => {
  assert.equal(cardLevel(undefined, 'known'), 'learning');
  assert.equal(cardLevel(undefined, 'unknown'), 'learning');
  assert.equal(cardLevel(study(['known', 0], ['known', 3], ['known', 10]), 'unknown'), 'learning');
});

test('records saved before levels: Mastered only when the schedule itself proves it', () => {
  assert.equal(level(old(study(['known', 0]))), 'learning');
  assert.equal(level(old(study(['known', 0], ['known', 3]))), 'developing');
  // This one is 9 days apart, but the old record cannot show it, so it stays Developing.
  assert.equal(level(old(study(['known', 0], ['known', 9]))), 'developing');
  // Three due successes in a row need at least 3 + 7 days.
  assert.equal(level(old(study(['known', 0], ['known', 3], ['known', 10]))), 'mastered');
});

test('an old record keeps working: its next review day settles the level', () => {
  const first = old(study(['known', 0]));
  // One success: the saved due date gives the exact first day.
  assert.equal(record(first, 'known', D + 7).since, D);
  assert.equal(level(record(first, 'known', D + 7)), 'mastered');
  assert.equal(level(record(first, 'known', D + 4)), 'developing');
  const second = old(study(['known', 0], ['known', 9]));
  assert.equal(level(record(second, 'known', D + 16)), 'mastered');
  assert.equal(level(record(second, 'unknown', D + 16), 'unknown'), 'learning');
});

test('against a full history: new records are exact and old ones never claim too much', () => {
  let seed = 7;
  const random = n => (seed = (seed * 1103515245 + 12345) % 2147483648) % n;
  const seen = new Set();
  for (let run = 0; run < 3000; run++) {
    let entry, legacy, first = null, last = null, day = D;
    for (let i = 0; i < 8; i++) {
      const outcome = random(5) ? 'known' : 'unknown';
      const due = !entry || day >= entry.due;
      if (outcome === 'unknown') first = last = null;
      else if (due) { first ??= day; last = day; }
      entry = record(entry, outcome, day);
      legacy = old(record(legacy, outcome, day)); // always saved by the older app
      const span = first === null ? 0 : last - first;
      assert.equal(successSpan(entry), span);
      assert.ok(successSpan(legacy) <= span, `old record claims ${successSpan(legacy)} of ${span} days`);
      const now = level(entry, outcome);
      assert.equal(now === 'mastered', span >= 7);
      assert.equal(now === 'developing', span > 0 && span < 7);
      assert.ok(LEVELS.indexOf(level(legacy, outcome)) <= LEVELS.indexOf(now));
      assert.deepEqual(readReviews(JSON.stringify({ recall: { a: entry } })).recall.a, entry, 'survives a reload');
      seen.add(now);
      day += random(12);
    }
  }
  assert.equal(seen.size, 3);
});

test('loading drops a first day that the schedule contradicts, and keeps the rest', () => {
  const developing = study(['known', 0], ['known', 3]);
  const load = entry => readReviews(JSON.stringify({ recall: { a: entry } })).recall.a;
  for (const since of [D + 1, D + 3, -1, 1.5, 'yesterday', null]) {
    assert.deepEqual(load({ ...developing, since }), old(developing), String(since));
  }
  const missed = study(['unknown', 0]);
  assert.deepEqual(load({ ...missed, since: D - 30 }), missed);
});

const course = { id: 'math10', progressKey: 'math10-progress', recall: new Set(['a', 'b', 'c']), checked: new Set() };
const storage = entries => ({ data: { ...entries }, getItem(key) { return this.data[key] ?? null; }, setItem(key, value) { this.data[key] = value; } });
const reviewsOf = store => readReviews(store.getItem('math10-progress-review-v1')).recall;

test('backups: older files still load, new ones keep the first day', () => {
  const recall = { a: study(['known', 0], ['known', 8]), b: study(['known', 0], ['known', 3], ['known', 10]), c: study(['known', 0]) };
  const ratings = { a: 'known', b: 'known', c: 'known' };
  const roundTrip = saved => {
    const from = storage({ 'math10-progress': JSON.stringify(ratings), 'math10-progress-review-v1': JSON.stringify({ recall: saved, checked: {} }) });
    const parsed = parseProgressFile(JSON.stringify(exportProgress([course], from)), [course]);
    assert.equal(parsed.courses.math10.skipped, 0);
    const to = storage();
    applyProgress(parsed, [course], to);
    return reviewsOf(to);
  };
  assert.deepEqual(roundTrip(recall), recall);
  const older = Object.fromEntries(Object.entries(recall).map(([id, entry]) => [id, old(entry)]));
  const restored = roundTrip(older);
  assert.deepEqual(restored, older);
  assert.deepEqual(['a', 'b', 'c'].map(id => level(restored[id])), ['developing', 'mastered', 'learning']);
});

test('counts, confidence beside result, and the text for them', () => {
  const points = ['a', 'b', 'c', 'd', 'e'].map(id => ({ id }));
  const records = {
    a: study(['known', 0], ['known', 3], ['known', 10]), b: study(['known', 0], ['known', 3]),
    c: study(['known', 0], ['unknown', 3], ['known', 4])
  };
  const ratings = { a: 'known', b: 'known', c: 'known', d: 'known' };
  const counts = countLevels(points, id => cardLevel(records[id], ratings[id]));
  assert.deepEqual(counts, { new: 1, learning: 2, developing: 1, mastered: 1, total: 5 });
  assert.deepEqual(levelStops(counts), { '--mastered': '20%', '--developing': '40%', '--learning': '80%' });
  assert.equal(levelText(counts), 'Mastered 1 · Developing 1 · Learning 2 · Not started 1');
  assert.match(levelScore(counts), />1\/5</);
  assert.deepEqual(confidence(points, records, ratings), { known: 4, held: 2, untested: 2, returns: 4, retained: 3 });
});

test('each card says what moves it up next', () => {
  const next = (entry, rating, day) => nextStep(entry, cardLevel(entry, rating), D + day, due => `day ${due - D}`);
  assert.match(next(undefined, undefined, 0), /to start/);
  assert.match(next(undefined, 'known', 0), /on a review day, then again/);
  assert.match(next(study(['unknown', 0]), 'unknown', 0), /on a review day, then again/);
  assert.match(next(study(['known', 0]), 'known', 1), /on or after day 3/);
  assert.match(next(study(['known', 0]), 'known', 3), /Due now/);
  const mastered = study(['known', 0], ['known', 3], ['known', 10]);
  assert.match(next(mastered, 'known', 11), /Next check day 24/);
  assert.match(next(mastered, 'known', 30), /Due for a check now/);
});
