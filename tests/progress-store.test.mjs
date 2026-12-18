import test from 'node:test';
import assert from 'node:assert/strict';
import { readRatings, saveRating, saveReview } from '../progress-store.js';
import { readReviews, record } from '../review.js';

const memory = (initial = {}) => {
  const data = { ...initial };
  return { getItem: key => data[key] ?? null, setItem: (key, value) => { data[key] = String(value); }, data };
};
const key = 'math10-progress';
const reviewKey = `${key}-review-v1`;

// docs/cross-device-progress-review.md: tab B was opened before tab A rated a card.
test('two tabs rating different cards keep both ratings and review records', () => {
  const storage = memory();
  const staleB = readRatings(storage, key);
  saveRating(storage, key, 'exponent-laws', 'known');
  saveReview(storage, reviewKey, 'recall', 'exponent-laws', previous => record(previous, 'known', 100));
  saveRating(storage, key, 'prime-factorization', 'unknown', staleB);
  saveReview(storage, reviewKey, 'recall', 'prime-factorization', previous => record(previous, 'unknown', 100));
  assert.deepEqual(readRatings(storage, key), { 'exponent-laws': 'known', 'prime-factorization': 'unknown' });
  assert.deepEqual(Object.keys(readReviews(storage.getItem(reviewKey)).recall).sort(), ['exponent-laws', 'prime-factorization']);
});

test('a review update starts from the stored record, not a stale copy', () => {
  const storage = memory();
  // Tab A records a success on day 100; tab B, still holding no record, records a miss the same day.
  saveReview(storage, reviewKey, 'recall', 'slope', previous => record(previous, 'known', 100));
  const reviews = saveReview(storage, reviewKey, 'recall', 'slope', previous => record(previous, 'unknown', 100));
  const entry = reviews.recall.slope;
  assert.equal(entry.attempts, 1, 'one observation per card per day, across tabs');
  assert.equal(entry.outcome, 'unknown', 'a later miss the same day still shortens the interval');
  assert.equal(entry.due, 101);
});

test('checked and recall records stay separate', () => {
  const storage = memory();
  saveReview(storage, reviewKey, 'checked', 'net-cart', previous => record(previous, 'first', 100));
  saveReview(storage, reviewKey, 'recall', 'net', previous => record(previous, 'known', 100));
  const reviews = readReviews(storage.getItem(reviewKey));
  assert.deepEqual([Object.keys(reviews.checked), Object.keys(reviews.recall)], [['net-cart'], ['net']]);
});

test('other courses are never touched', () => {
  const storage = memory({ 'chem11-progress': '{"kp1":"known"}' });
  saveRating(storage, key, 'slope', 'known');
  assert.equal(storage.data['chem11-progress'], '{"kp1":"known"}');
});

test('unreadable stored data is replaced by the in-memory copy plus the new change', () => {
  const storage = memory({ [key]: '{broken', [reviewKey]: 'not json' });
  assert.throws(() => readRatings(storage, key));
  saveRating(storage, key, 'slope', 'known', { 'general-term': 'unknown' });
  assert.deepEqual(readRatings(storage, key), { 'general-term': 'unknown', slope: 'known' });
  const fallback = { recall: { slope: record(undefined, 'known', 99) }, checked: {} };
  const reviews = saveReview(storage, reviewKey, 'recall', 'series', previous => record(previous, 'known', 100), fallback);
  assert.deepEqual(Object.keys(reviews.recall).sort(), ['series', 'slope']);
  assert.equal(readRatings(memory({ [key]: '[1,2]' }), key).constructor, Object, 'a non-object is treated as no ratings');
});
