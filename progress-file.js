import { readReviews } from './review.js';

// Progress backup files. Progress lives only in localStorage, so students can
// save it to a JSON file and load it back after clearing browser data or on
// another device. One file holds every course. Loading validates every entry
// against the current course data and replaces only the courses in the file.
//
// A course definition is { id, progressKey, recall: Set of point IDs,
// checked: Set of checked question IDs }. Storage is localStorage or a stand-in.

export const APP = 'bc-grade11-science-study';
export const FORMAT = 1;
export const MAX_BYTES = 1024 * 1024;
const RATINGS = ['known', 'unknown'];

export class ProgressFileError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
  }
}

const reviewKey = course => `${course.progressKey}-review-v1`;
const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);

// Keep only ratings for cards that exist and use a known value.
function cleanRatings(saved, course) {
  const ratings = {};
  let skipped = 0;
  for (const [id, rating] of Object.entries(isObject(saved) ? saved : {})) {
    if (course.recall.has(id) && RATINGS.includes(rating)) ratings[id] = rating;
    else skipped++;
  }
  return { ratings, skipped };
}

// readReviews() applies the same rules as loading from localStorage; then drop
// records for cards or questions that no longer exist.
function cleanReviews(saved, course) {
  const all = Object.keys(saved?.recall ?? {}).length + Object.keys(saved?.checked ?? {}).length;
  const valid = readReviews(JSON.stringify(isObject(saved) ? saved : {}));
  const reviews = { recall: {}, checked: {} };
  let kept = 0;
  for (const mode of ['recall', 'checked']) {
    for (const [id, entry] of Object.entries(valid[mode])) {
      if (!course[mode].has(id)) continue;
      reviews[mode][id] = entry;
      kept++;
    }
  }
  return { reviews, skipped: all - kept };
}

function read(storage, key) {
  try {
    return JSON.parse(storage.getItem(key));
  } catch {
    return null;
  }
}

export function exportProgress(courses, storage, now = new Date()) {
  const file = { app: APP, format: FORMAT, saved: now.toISOString(), courses: {} };
  // Courses with no progress are left out: loading a file replaces every course in it,
  // so an empty entry would only erase progress made in another browser.
  for (const course of courses) {
    const ratings = cleanRatings(read(storage, course.progressKey), course).ratings;
    const reviews = cleanReviews(read(storage, reviewKey(course)), course).reviews;
    const empty = !Object.keys(ratings).length && !Object.keys(reviews.recall).length && !Object.keys(reviews.checked).length;
    if (!empty) file.courses[course.id] = { ratings, reviews };
  }
  return file;
}

export function progressFileName(now = new Date()) {
  const pad = number => String(number).padStart(2, '0');
  return `grade11-science-progress-${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}.json`;
}

// Check a file's text. Throws ProgressFileError with a code the UI explains:
// too-large, not-json, not-progress, newer-format or no-courses.
export function parseProgressFile(text, courses) {
  if (text.length > MAX_BYTES) throw new ProgressFileError('too-large');
  let file;
  try {
    file = JSON.parse(text);
  } catch {
    throw new ProgressFileError('not-json');
  }
  if (!isObject(file) || file.app !== APP || !Number.isSafeInteger(file.format) || !isObject(file.courses)) {
    throw new ProgressFileError('not-progress');
  }
  if (file.format > FORMAT) throw new ProgressFileError('newer-format');
  const saved = typeof file.saved === 'string' && !Number.isNaN(Date.parse(file.saved)) ? new Date(file.saved) : null;
  const result = { saved, courses: {} };
  for (const course of courses) {
    const entry = file.courses[course.id];
    if (!isObject(entry)) continue;
    const { ratings, skipped: badRatings } = cleanRatings(entry.ratings, course);
    const { reviews, skipped: badReviews } = cleanReviews(entry.reviews, course);
    const values = Object.values(ratings);
    result.courses[course.id] = {
      ratings,
      reviews,
      rated: values.length,
      known: values.filter(rating => rating === 'known').length,
      scheduled: Object.keys(reviews.recall).length + Object.keys(reviews.checked).length,
      skipped: badRatings + badReviews
    };
  }
  if (!Object.keys(result.courses).length) throw new ProgressFileError('no-courses');
  return result;
}

// Replace the saved progress of each course in the parsed file. Other courses are unchanged.
export function applyProgress(parsed, courses, storage) {
  for (const course of courses) {
    const entry = parsed.courses[course.id];
    if (!entry) continue;
    storage.setItem(course.progressKey, JSON.stringify(entry.ratings));
    storage.setItem(reviewKey(course), JSON.stringify(entry.reviews));
  }
}
