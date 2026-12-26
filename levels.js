import { t } from './i18n.js';
import { successSpan } from './review.js';

// Progress levels: what a card's saved review record can prove, not how sure the
// student felt. Only success on a due review day raises a level, a miss starts the
// card again, and a rating or record that cannot prove more stays at the lower level.
//   new         nothing saved yet
//   learning    studied, but no success on a later review day since the last miss
//   developing  known again on a review day, 3 or more days after it was first known
//   mastered    known on a review day at least MASTERED_DAYS after it was first known
// See docs/mind-maps-research.md (idea 4). Tests: tests/levels.test.mjs.

export const LEVELS = ['new', 'learning', 'developing', 'mastered'];
export const MASTERED_DAYS = 7;

export function cardLevel(entry, rating) {
  // A latest rating of "Needs review" outranks the record, if one of the two was not saved.
  if (!entry || rating === 'unknown') return entry || rating ? 'learning' : 'new';
  if (entry.step < 2) return 'learning';
  return successSpan(entry) >= MASTERED_DAYS ? 'mastered' : 'developing';
}

// How many cards are at each level. `levelOf` maps a card ID to its level.
export function countLevels(points, levelOf) {
  const counts = { new: 0, learning: 0, developing: 0, mastered: 0, total: points.length };
  for (const point of points) counts[levelOf(point.id)]++;
  return counts;
}

// Confidence beside result. `known`: cards last rated "Knew it". `held`: cards known
// again on a later review day, with no miss since. `returns` and `retained`: every time
// a card the student had known came due, and how often they still knew it.
export function confidence(points, records, ratings) {
  const result = { known: 0, held: 0, untested: 0, returns: 0, retained: 0 };
  for (const { id } of points) {
    const level = cardLevel(records[id], ratings[id]);
    const held = level === 'developing' || level === 'mastered';
    if (held) result.held++;
    if (ratings[id] === 'known') {
      result.known++;
      if (!held) result.untested++;
    }
    result.returns += records[id]?.returns ?? 0;
    result.retained += records[id]?.retained ?? 0;
  }
  return result;
}

export const levelNames = () => ({
  new: t('Not started'), learning: t('Learning'), developing: t('Developing'), mastered: t('Mastered')
});

// "Mastered 1 · Developing 2 · Learning 3 · Not started 4", highest level first.
export function levelText(counts) {
  const names = levelNames();
  return [...LEVELS].reverse().map(level => `${names[level]} ${counts[level]}`).join(' · ');
}

// Where each colour stops, in percent, for the pies and bars in styles.css.
export function levelStops({ mastered, developing, learning, total }) {
  const percent = count => `${Math.round(count / total * 10000) / 100}%`;
  return { '--mastered': percent(mastered), '--developing': percent(mastered + developing), '--learning': percent(mastered + developing + learning) };
}

// A small pie of the levels, then how many cards are mastered.
export function levelScore(counts) {
  const style = Object.entries(levelStops(counts)).map(([name, stop]) => `${name}:${stop}`).join(';');
  const text = levelText(counts);
  return `<span class="level-score" title="${text}"><span class="level-pie" role="img" aria-label="${text}" style="${style}"></span><span aria-hidden="true">${counts.mastered}/${counts.total}</span></span>`;
}

// What moves this card up, or keeps it where it is. `date` formats a local day.
export function nextStep(entry, level, today, date) {
  if (level === 'new') return t('Study it in Recall Mode to start.');
  if (level === 'mastered') {
    return entry.due <= today ? t('Due for a check now. A miss moves it back to Learning.')
      : t('Next check {date}. A miss moves it back to Learning.', { date: date(entry.due) });
  }
  // After a miss, or with only an undated rating, the card needs a first dated success.
  if (!entry || entry.step === 0) return t('To move up: know it on a review day, then again at least 3 days later.');
  return entry.due <= today ? t('Due now. Know it again to move up.')
    : t('To move up: know it again on or after {date}, its next review day.', { date: date(entry.due) });
}
