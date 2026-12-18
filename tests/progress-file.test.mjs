import test from 'node:test';
import assert from 'node:assert/strict';
import { APP, FORMAT, MAX_BYTES, applyProgress, exportProgress, parseProgressFile, progressFileName } from '../progress-file.js';
import { record } from '../review.js';

const courses = [
  { id: 'chemistry', progressKey: 'chem11-progress', recall: new Set(['kp1', 'kp2', 'kp3']), checked: new Set() },
  { id: 'physics', progressKey: 'physics11-progress', recall: new Set(['net', 'area']), checked: new Set(['net-equation']) }
];

class Storage {
  constructor(entries = {}) { this.map = new Map(Object.entries(entries)); }
  getItem(key) { return this.map.get(key) ?? null; }
  setItem(key, value) { this.map.set(key, String(value)); }
}

const day = 20000;
const known = record(undefined, 'known', day);
const first = record(undefined, 'first', day);

function sampleStorage() {
  return new Storage({
    'chem11-progress': JSON.stringify({ kp1: 'known', kp2: 'unknown' }),
    'chem11-progress-review-v1': JSON.stringify({ recall: { kp1: known }, checked: {} }),
    'physics11-progress': JSON.stringify({ net: 'known' }),
    'physics11-progress-review-v1': JSON.stringify({ recall: { net: known }, checked: { 'net-equation': first } }),
    'chem11-language': 'zh-Hans'
  });
}

test('export then load restores both courses exactly', () => {
  const now = new Date(2026, 11, 17, 9, 30);
  const file = exportProgress(courses, sampleStorage(), now);
  assert.equal(file.app, APP);
  assert.equal(file.format, FORMAT);
  assert.equal(file.saved, now.toISOString());

  const parsed = parseProgressFile(JSON.stringify(file), courses);
  assert.equal(parsed.saved.toISOString(), now.toISOString());
  assert.deepEqual(parsed.courses.chemistry, {
    ratings: { kp1: 'known', kp2: 'unknown' }, reviews: { recall: { kp1: known }, checked: {} },
    rated: 2, known: 1, scheduled: 1, skipped: 0
  });
  assert.equal(parsed.courses.physics.scheduled, 2);

  const fresh = new Storage();
  applyProgress(parsed, courses, fresh);
  const original = sampleStorage();
  for (const key of ['chem11-progress', 'chem11-progress-review-v1', 'physics11-progress', 'physics11-progress-review-v1']) {
    assert.deepEqual(JSON.parse(fresh.getItem(key)), JSON.parse(original.getItem(key)), key);
  }
  assert.equal(fresh.getItem('chem11-language'), null, 'the language preference is not part of the file');
});

test('export survives missing or corrupt storage and leaves out empty courses', () => {
  const file = exportProgress(courses, new Storage({ 'chem11-progress': '{not json', 'physics11-progress-review-v1': '[]' }));
  assert.deepEqual(file.courses, {});
});

test('a course with no progress is not in the file, so loading leaves it alone', () => {
  const storage = new Storage({ 'chem11-progress': JSON.stringify({ kp1: 'known' }) });
  const file = exportProgress(courses, storage);
  assert.deepEqual(Object.keys(file.courses), ['chemistry']);
  const other = new Storage({ 'physics11-progress': JSON.stringify({ net: 'known' }) });
  applyProgress(parseProgressFile(JSON.stringify(file), courses), courses, other);
  assert.equal(other.getItem('physics11-progress'), JSON.stringify({ net: 'known' }));
  assert.equal(other.getItem('chem11-progress'), JSON.stringify({ kp1: 'known' }));
});

test('loading drops unknown cards, bad ratings and invalid review records', () => {
  const broken = { ...known, successes: 99 };
  const text = JSON.stringify({
    app: APP, format: 1, saved: 'not a date',
    courses: {
      chemistry: {
        ratings: { kp1: 'known', kp9: 'known', kp2: 'maybe', kp3: 'unknown' },
        reviews: { recall: { kp1: known, kp2: broken, gone: known }, checked: { 'net-equation': first } }
      },
      biology: { ratings: { cell: 'known' } }
    }
  });
  const parsed = parseProgressFile(text, courses);
  assert.equal(parsed.saved, null);
  assert.deepEqual(Object.keys(parsed.courses), ['chemistry'], 'unknown courses are ignored');
  const chemistry = parsed.courses.chemistry;
  assert.deepEqual(chemistry.ratings, { kp1: 'known', kp3: 'unknown' });
  assert.deepEqual(chemistry.reviews, { recall: { kp1: known }, checked: {} });
  assert.equal(chemistry.skipped, 2 + 3);
});

test('loading replaces only the courses in the file', () => {
  const storage = sampleStorage();
  const text = JSON.stringify({ app: APP, format: 1, courses: { physics: { ratings: { area: 'unknown' } } } });
  applyProgress(parseProgressFile(text, courses), courses, storage);
  assert.deepEqual(JSON.parse(storage.getItem('physics11-progress')), { area: 'unknown' });
  assert.deepEqual(JSON.parse(storage.getItem('physics11-progress-review-v1')), { recall: {}, checked: {} });
  assert.deepEqual(JSON.parse(storage.getItem('chem11-progress')), { kp1: 'known', kp2: 'unknown' });
});

test('loading rejects files that are not progress backups', () => {
  const error = (text, code) => assert.throws(() => parseProgressFile(text, courses), { code });
  error('hello', 'not-json');
  error('[]', 'not-progress');
  error(JSON.stringify({ app: 'other', format: 1, courses: {} }), 'not-progress');
  error(JSON.stringify({ app: APP, format: '1', courses: {} }), 'not-progress');
  error(JSON.stringify({ app: APP, format: 2, courses: {} }), 'newer-format');
  error(JSON.stringify({ app: APP, format: 1, courses: { biology: {} } }), 'no-courses');
  error(' '.repeat(MAX_BYTES + 1), 'too-large');
});

test('file name uses the local date', () => {
  assert.equal(progressFileName(new Date(2026, 0, 5, 23, 59)), 'grade11-science-progress-2026-01-05.json');
});
