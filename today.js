import { t, plural, title, answer, language } from './i18n.js';
import { reviewQueue } from './review.js';

// Today: one short daily session that mixes due cards, cards marked "Needs review"
// and a few new cards, across topics. Each card asks for a typed answer before
// Reveal; the model answer then shows as 1 to 4 key ideas the student ticks against
// what they wrote before rating. A card rated "Needs review" comes back a few cards
// later in the same session until it is rated "Knew it" once.
// See docs/mind-maps-research.md (ideas 1 and 2). The set builder, key ideas and
// session queue are pure functions, tested in tests/today.test.mjs.

export const TODAY_SIZE = 15;
export const NEW_PER_DAY = 5;
// A missed card is shown again after this many other cards (fewer near the end).
export const RETURN_GAP = 3;
const MAX_IDEAS = 4;

// Every card with its topic and unit, in course order.
export function courseCards(branches) {
  return branches.flatMap(unit => unit.topics.flatMap(topic => topic.keyPoints.map(point => ({ point, topic, unit }))));
}

// A card first studied today: one dated attempt, made today. Counts every mode,
// so cards met in topic practice today also use up today's new cards.
const firstStudiedToday = (entry, today) => entry?.attempts === 1 && entry.last === today;

// Build today's set: due cards (overdue first), then cards marked "Needs review"
// that are not due yet (missed earlier today), then new cards until `newPerDay`
// cards have been started today. New cards come from the unit studied most
// recently, then the units after it, so the student never has to pick a topic.
export function todaySet(branches, records, ratings, today, { size = TODAY_SIZE, newPerDay = NEW_PER_DAY } = {}) {
  const cards = courseCards(branches);
  const byId = new Map(cards.map(card => [card.point.id, card]));
  const { due } = reviewQueue(cards.map(card => card.point), records, ratings, today);
  const dueIds = new Set(due.map(point => point.id));
  const again = cards.filter(card => ratings[card.point.id] === 'unknown' && !dueIds.has(card.point.id));
  const unstudied = cards.filter(card => !records[card.point.id] && !ratings[card.point.id]);
  const startedToday = cards.filter(card => firstStudiedToday(records[card.point.id], today)).length;

  // The current unit: where the most recent dated study happened, else the first.
  let current = 0;
  let latest = -Infinity;
  cards.forEach(card => {
    const last = records[card.point.id]?.last;
    if (last > latest) {
      latest = last;
      current = branches.indexOf(card.unit);
    }
  });
  const unitIndex = card => (branches.indexOf(card.unit) - current + branches.length) % branches.length;
  const fresh = [...unstudied].sort((a, b) => unitIndex(a) - unitIndex(b));

  const picked = [];
  const take = (list, kind, limit) => {
    for (const card of list) {
      if (picked.length >= size || limit <= 0) break;
      picked.push({ ...card, kind });
      limit--;
    }
  };
  take(due.map(point => byId.get(point.id)), 'due', Infinity);
  take(again, 'again', Infinity);
  const newLeft = Math.max(0, newPerDay - startedToday);
  take(fresh, 'new', newLeft);
  return {
    cards: mixTopics(picked),
    due: due.length,
    again: again.length,
    unstudied: unstudied.length,
    newLeft,
    startedToday
  };
}

// Keep the priority order, but avoid two cards from the same topic in a row
// when another card is waiting, so the set mixes topics.
export function mixTopics(cards) {
  const waiting = [...cards];
  const mixed = [];
  while (waiting.length) {
    const previous = mixed.at(-1)?.topic;
    const index = Math.max(0, waiting.findIndex(card => card.topic !== previous));
    mixed.push(...waiting.splice(index, 1));
  }
  return mixed;
}

// Split a model answer into 1 to 4 key ideas, one or more whole sentences each.
// Joining the ideas with spaces gives the answer back (Chinese joins without them).
const abbreviations = /(?:\be\.g|\bi\.e|\bvs|\betc|\bapprox)\.$/i;
export function keyIdeas(text, max = MAX_IDEAS) {
  const sentences = [];
  // English sentences end with . ! or ? and a space (so "9.8" stays whole); Chinese ones with 。！？.
  for (const part of text.trim().split(/(?<=[.!?])\s+|(?<=[。！？])\s*/u)) {
    if (!part) continue;
    const previous = sentences.at(-1);
    if (previous && abbreviations.test(previous)) sentences[sentences.length - 1] = join(previous, part);
    else sentences.push(part);
  }
  // Fold very short sentences into the next one.
  for (let i = sentences.length - 2; i >= 0; i--) {
    if (width(sentences[i]) < 12) sentences.splice(i, 2, join(sentences[i], sentences[i + 1]));
  }
  if (sentences.length <= max) return sentences;
  // Group neighbouring sentences into `max` ideas of nearly equal length.
  const groups = [];
  const total = sentences.reduce((sum, sentence) => sum + sentence.length, 0);
  let used = 0;
  let group = [];
  sentences.forEach((sentence, index) => {
    group.push(sentence);
    used += sentence.length;
    const left = sentences.length - index - 1;
    const slots = max - groups.length - 1;
    if (slots > 0 && (used >= total * (groups.length + 1) / max || left === slots)) {
      groups.push(group.reduce(join));
      group = [];
    }
  });
  if (group.length) groups.push(group.reduce(join));
  return groups;
}
// Chinese characters count double, as they carry more than a letter each.
const width = text => text.replace(/\p{Script=Han}/gu, '..').length;
const join = (a, b) => /[。！？]$/u.test(a) ? a + b : `${a} ${b}`;

// The session queue. `rate('unknown')` puts the card back `gap` cards later;
// `rate('known')` finishes it. First-try results are kept for the summary.
export function todaySession(cards, gap = RETURN_GAP) {
  const queue = [...cards];
  const first = new Map();
  const tries = new Map();
  return {
    get current() { return queue[0]; },
    get left() { return queue.length; },
    // How many times the current card has been shown before in this session.
    get returns() { return queue[0] ? tries.get(queue[0].point.id) ?? 0 : 0; },
    rate(rating) {
      const card = queue.shift();
      const id = card.point.id;
      if (!first.has(id)) first.set(id, rating);
      tries.set(id, (tries.get(id) ?? 0) + 1);
      if (rating === 'unknown') queue.splice(Math.min(gap, queue.length), 0, card);
      return card;
    },
    summary() {
      const results = [...first.values()];
      return {
        total: results.length,
        firstTry: results.filter(rating => rating === 'known').length,
        relearned: results.filter(rating => rating === 'unknown').length
      };
    }
  };
}

const kinds = () => ({ due: t('Due'), again: t('Review again'), new: t('New') });

// The dialog. `onRate(point, rating)` saves each rating as it is made, so
// closing the dialog early keeps every answer given so far.
export function startToday(dialog, card, cards, onRate) {
  const session = todaySession(cards);
  const find = selector => card.querySelector(selector);
  if (!dialog.open) dialog.showModal();

  function finish() {
    const { total, firstTry, relearned } = session.summary();
    card.innerHTML = `<h2 id="question">${t('Today is done')}</h2>
      <p>${t('{count} of {total} right the first time.', { count: firstTry, total })}</p>
      ${relearned ? `<p>${plural(relearned, '{count} card came back until you knew it. It returns tomorrow.', '{count} cards came back until you knew them. They return tomorrow.')}</p>` : ''}
      <div class="card-actions"><button class="btn btn-primary" id="done">${t('Back to study')}</button></div>`;
    find('#done').onclick = () => dialog.close();
    find('#done').focus();
  }

  function show() {
    const item = session.current;
    if (!item) return finish();
    const { point, topic, kind } = item;
    const tag = session.returns ? t('Back again') : kinds()[kind];
    card.innerHTML = `<small><span class="today-tag">${tag}</span> ${title(topic)} · ${t('{count} left', { count: session.left })}</small>
      <h2 id="question">${title(point)}</h2>
      <label class="today-attempt">${t('Write your answer first')}
        <textarea rows="4" autocomplete="off"></textarea></label>
      <div class="card-actions"><button type="button" class="btn btn-primary">${t('Reveal answer')}</button></div>`;
    const attempt = find('textarea');
    attempt.lang = language();
    find('.card-actions button').onclick = () => reveal(point, attempt.value.trim());
    attempt.focus();
  }

  function reveal(point, written) {
    const ideas = keyIdeas(answer(point));
    find('.today-attempt').remove();
    const box = document.createElement('div');
    box.className = 'today-check';
    if (written) {
      // Student text is shown with textContent, never parsed as HTML.
      const mine = document.createElement('p');
      mine.className = 'today-mine';
      mine.textContent = `${t('You wrote')}: ${written}`;
      box.append(mine);
    }
    const legend = ideas.length > 1 ? t('Tick each key idea you wrote') : t('Tick the key idea if you wrote it');
    box.insertAdjacentHTML('beforeend', `<fieldset class="key-ideas"><legend>${legend}</legend>
      ${ideas.map(idea => `<label><input type="checkbox"> <span>${idea}</span></label>`).join('')}</fieldset>
      <p class="today-count" aria-live="polite"></p>`);
    find('.card-actions').before(box);
    const boxes = [...box.querySelectorAll('input')];
    const count = () => {
      box.querySelector('.today-count').textContent = t('{count} of {total} key ideas', { count: boxes.filter(input => input.checked).length, total: boxes.length });
    };
    boxes.forEach(input => input.onchange = count);
    count();
    find('.card-actions').innerHTML = `<button type="button" class="btn btn-secondary" data-score="unknown">${t('Needs review')}</button>
      <button type="button" class="btn btn-primary" data-score="known">${t('Knew it')}</button>`;
    card.querySelectorAll('[data-score]').forEach(button => button.onclick = () => {
      onRate(point, button.dataset.score);
      session.rate(button.dataset.score);
      show();
    });
    boxes[0]?.focus();
  }

  show();
}
