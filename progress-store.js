import { readReviews } from './review.js';

// Saves one card at a time. Each save re-reads storage, changes only that card and
// writes the result, so two open tabs (and, later, devices) never overwrite each
// other's work with a stale copy. Reset and backup restore still replace a whole
// course on purpose. Storage is passed in, so these functions run in Node tests.
// See docs/cross-device-progress-review.md.

// The saved ID → rating object for a course. Throws if the stored text is not valid JSON.
export function readRatings(storage, key) {
  const saved = JSON.parse(storage.getItem(key) ?? '{}');
  return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
}

// Set one card's rating. `fallback` is used when stored ratings are unreadable,
// so a corrupt value is replaced rather than blocking every save.
export function saveRating(storage, key, id, rating, fallback = {}) {
  let ratings;
  try {
    ratings = readRatings(storage, key);
  } catch {
    ratings = { ...fallback };
  }
  ratings[id] = rating;
  storage.setItem(key, JSON.stringify(ratings));
  return ratings;
}

// Apply `update(previous)` to one card's review record in `mode` ('recall' or
// 'checked'), starting from the stored record rather than an in-memory copy.
export function saveReview(storage, key, mode, id, update, fallback = readReviews(null)) {
  let reviews;
  try {
    reviews = readReviews(storage.getItem(key));
  } catch {
    reviews = { recall: { ...fallback.recall }, checked: { ...fallback.checked } };
  }
  reviews[mode][id] = update(reviews[mode][id]);
  storage.setItem(key, JSON.stringify(reviews));
  return reviews;
}
