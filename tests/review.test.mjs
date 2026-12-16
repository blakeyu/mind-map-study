import test from 'node:test';
import assert from 'node:assert/strict';
import { localDay, readReviews, record, reviewQueue } from '../review.js';

const items = ['a', 'b', 'c'].map(id => ({ id }));

test('calendar days change at local midnight, including DST and year boundaries', () => {
  for (const date of [new Date(2026, 2, 8), new Date(2026, 10, 1), new Date(2026, 11, 31)]) {
    const tomorrow = new Date(date);
    tomorrow.setDate(date.getDate() + 1);
    assert.equal(localDay(tomorrow), localDay(date) + 1);
    assert.equal(localDay(new Date(tomorrow - 1)), localDay(date));
  }
});

test('success intervals advance on due days only and cap at 30 days', () => {
  for (const success of ['first', 'known']) {
    let entry = record(null, success, 10);
    for (const gap of [3, 7, 14, 30, 30]) {
      assert.equal(entry.due - entry.last, gap);
      assert.equal(record(entry, success, entry.last + 1).due, entry.due);
      entry = record(entry, success, entry.due);
    }
    assert.equal(entry.retained, 5);
    assert.equal(entry.returns, 5);
  }
});

test('misses, help and retries return tomorrow without inflating first attempts', () => {
  for (const outcome of ['unknown', 'miss', 'hinted', 'retry', 'shown']) {
    const entry = record(record(null, 'first', 10), outcome, 16);
    assert.equal(entry.due, 17);
    assert.deepEqual(record(entry, 'first', 16), entry);
    const recovered = record(entry, 'first', 17);
    assert.equal(recovered.due, 20);
    assert.equal(recovered.retained, 0);
    assert.equal(recovered.returns, 1);
    assert.equal(recovered.attempts, 3);
    assert.equal(recovered.successes, 2);
  }
});

test('same-day repeat cannot advance; later miss still brings the item back tomorrow', () => {
  const first = record(null, 'known', 10);
  assert.deepEqual(record(first, 'known', 10), first);
  const missed = record(first, 'unknown', 10);
  assert.equal(missed.due, 11);
  assert.equal(missed.attempts, 1);
  assert.equal(missed.successes, 1);
  assert.equal(missed.returns, 0);
});

test('undated ratings are due for baseline but do not supply dated performance', () => {
  const queue = reviewQueue(items, {}, { a: 'known', b: 'unknown' }, 10);
  assert.deepEqual(queue.due, items.slice(0, 2));
  assert.equal(queue.attempts, 0);
  assert.equal(queue.returns, 0);
});

test('only current items contribute, overdue first, next future date preserved', () => {
  const records = { a: record(null, 'first', 7), b: record(null, 'miss', 2),
    c: record(null, 'first', 10), removed: record(null, 'first', 1) };
  const queue = reviewQueue(items, records, {}, 10);
  assert.deepEqual(queue.due, [items[1], items[0]]);
  assert.equal(queue.upcoming, 13);
  assert.equal(queue.attempts, 3);
  assert.equal(queue.successes, 2);
});

test('storage round trip keeps modes separate and skips malformed records', () => {
  const recall = { a: record(null, 'known', 10) };
  const checked = { a: record(null, 'hinted', 10) };
  const raw = JSON.stringify({ recall, checked: { ...checked, broken: { due: 'no' }, corrupt: null } });
  assert.deepEqual(readReviews(raw), { recall, checked });
});

test('a hint followed by closing and restarting cannot earn independent credit', () => {
  const hinted = record(null, 'hinted', 10);
  const saved = readReviews(JSON.stringify({ checked: { a: hinted } }));
  const result = record(saved.checked.a, 'first', 10);
  assert.equal(result.successes, 0);
  assert.equal(result.attempts, 1);
  assert.equal(result.due, 11);
});

test('a checked outcome cannot masquerade as a self-rating in saved data', () => {
  const raw = JSON.stringify({ recall: { a: record(null, 'first', 10) } });
  assert.deepEqual(readReviews(raw).recall, {});
});
