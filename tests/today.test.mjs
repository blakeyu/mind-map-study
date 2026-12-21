import test from 'node:test';
import assert from 'node:assert/strict';
import { courses } from '../courses/index.js';
import { record } from '../review.js';
import { courseCards, keyIdeas, mixTopics, todaySession, todaySet, TODAY_SIZE, NEW_PER_DAY, RETURN_GAP } from '../today.js';

const DAY = 100;
// Two units of two topics with three cards each: a1..a3, b1..b3 (unit A), c1..c3, d1..d3 (unit B).
const topicOf = id => ({ id, title: id, keyPoints: [1, 2, 3].map(n => ({ id: `${id}${n}`, title: `${id}${n}`, answer: 'x' })) });
const small = [{ id: 'A', topics: [topicOf('a'), topicOf('b')] }, { id: 'B', topics: [topicOf('c'), topicOf('d')] }];
const ids = set => set.cards.map(card => card.point.id);

test('the agreed defaults: 15 cards, 5 new a day, missed cards back after 3', () => {
  assert.equal(TODAY_SIZE, 15);
  assert.equal(NEW_PER_DAY, 5);
  assert.equal(RETURN_GAP, 3);
});

test('a first visit starts 5 new cards from the first unit, without picking a topic', () => {
  for (const course of courses) {
    const set = todaySet(course.branches, {}, {}, DAY);
    assert.equal(set.cards.length, NEW_PER_DAY, course.id);
    assert.ok(set.cards.every(card => card.kind === 'new'));
    const first = new Set(courseCards(course.branches).slice(0, NEW_PER_DAY).map(card => card.point.id));
    assert.deepEqual(new Set(ids(set)), first, course.id);
  }
});

test('due cards come first, then cards to review again, then new cards, up to 15', () => {
  const records = {};
  for (const id of ['a1', 'b1', 'c1']) records[id] = record(null, 'known', DAY - 3);
  records.d1 = record(null, 'unknown', DAY); // missed earlier today: due tomorrow
  const ratings = { a1: 'known', b1: 'known', c1: 'known', d1: 'unknown', a2: 'unknown' }; // a2: undated, so due
  const set = todaySet(small, records, ratings, DAY);
  const kinds = Object.fromEntries(set.cards.map(card => [card.point.id, card.kind]));
  assert.deepEqual(kinds, { a1: 'due', b1: 'due', c1: 'due', a2: 'due', d1: 'again', ...kinds });
  assert.equal(set.cards.filter(card => card.kind === 'due').length, 4);
  assert.equal(kinds.d1, 'again');
  // d1 counts as started today, so 4 new cards are left today.
  assert.equal(set.startedToday, 1);
  assert.equal(set.cards.filter(card => card.kind === 'new').length, 4);
  assert.equal(set.cards[0].kind, 'due');
});

test('a full day of due cards leaves no room for new ones', () => {
  const course = courses.find(item => item.id === 'physics');
  const records = {};
  const ratings = {};
  for (const { point } of courseCards(course.branches).slice(0, 20)) {
    records[point.id] = record(null, 'unknown', DAY - 1);
    ratings[point.id] = 'unknown';
  }
  const set = todaySet(course.branches, records, ratings, DAY);
  assert.equal(set.cards.length, TODAY_SIZE);
  assert.ok(set.cards.every(card => card.kind === 'due'));
  assert.equal(set.due, 20);
});

test('new cards per day count every card first studied today', () => {
  const records = { a1: record(null, 'known', DAY), a2: record(null, 'unknown', DAY), a3: record(null, 'known', DAY) };
  const ratings = { a1: 'known', a2: 'unknown', a3: 'known' };
  assert.equal(todaySet(small, records, ratings, DAY).newLeft, 2);
  // A card studied on an earlier day and again today is not new today.
  records.b1 = record(record(null, 'known', DAY - 3), 'known', DAY);
  ratings.b1 = 'known';
  assert.equal(todaySet(small, records, ratings, DAY).newLeft, 2);
  // Tomorrow the limit starts again.
  assert.equal(todaySet(small, records, ratings, DAY + 1).newLeft, NEW_PER_DAY);
});

test('new cards come from the unit studied last, then the units after it', () => {
  const records = { c1: record(null, 'known', DAY - 1) };
  const set = todaySet(small, records, { c1: 'known' }, DAY);
  const fresh = set.cards.filter(card => card.kind === 'new');
  assert.ok(fresh.every(card => card.unit.id === 'B'), ids(set).join());
  // Unit B has 5 cards left; with a bigger allowance the set moves on to unit A.
  const more = todaySet(small, records, { c1: 'known' }, DAY, { newPerDay: 7 });
  assert.deepEqual(more.cards.filter(card => card.kind === 'new').map(card => card.unit.id).sort(), ['A', 'A', 'B', 'B', 'B', 'B', 'B']);
});

test('the set mixes topics: no two cards from one topic in a row when another can go between', () => {
  const course = courses.find(item => item.id === 'chemistry');
  const records = {};
  for (const { point } of courseCards(course.branches).slice(0, 12)) records[point.id] = record(null, 'known', DAY - 3);
  const set = todaySet(course.branches, records, {}, DAY);
  assert.equal(set.cards.length, 15);
  const topics = set.cards.map(card => card.topic.id);
  const repeats = topics.filter((topic, index) => topic === topics[index - 1]).length;
  assert.ok(repeats <= 3, topics.join());
  const cards = ['x', 'x', 'x', 'y', 'y', 'z'].map((topic, index) => ({ topic, n: index }));
  assert.deepEqual(mixTopics(cards).map(card => card.topic), ['x', 'y', 'x', 'y', 'x', 'z']);
});

test('a missed card comes back 3 cards later until it is rated known', () => {
  const cards = ['p', 'q', 'r', 's', 't'].map(id => ({ point: { id } }));
  const session = todaySession(cards);
  const order = [];
  const answers = { p: ['unknown', 'unknown', 'known'], q: ['known'], r: ['known'], s: ['unknown', 'known'], t: ['known'] };
  while (session.current) {
    const id = session.current.point.id;
    order.push(id);
    session.rate(answers[id].shift());
  }
  assert.deepEqual(order, ['p', 'q', 'r', 's', 'p', 't', 's', 'p']);
  assert.deepEqual(session.summary(), { total: 5, firstTry: 3, relearned: 2 });
});

test('near the end a missed card comes straight back', () => {
  const session = todaySession([{ point: { id: 'only' } }]);
  session.rate('unknown');
  assert.equal(session.current.point.id, 'only');
  assert.equal(session.returns, 1);
  session.rate('known');
  assert.equal(session.current, undefined);
  assert.deepEqual(session.summary(), { total: 1, firstTry: 0, relearned: 1 });
});

test('relearning in a session cannot advance the schedule: the card is due tomorrow', () => {
  let entry = record(null, 'known', DAY - 3);
  entry = record(entry, 'unknown', DAY);
  entry = record(entry, 'known', DAY);
  assert.equal(entry.due, DAY + 1);
  assert.equal(entry.attempts, 2);
  const set = todaySet(small, { a1: entry }, { a1: 'known' }, DAY + 1);
  assert.equal(set.cards.find(card => card.point.id === 'a1').kind, 'due');
});

test('key ideas: 1 to 4 whole sentences per card in every course and language', () => {
  for (const course of courses) {
    const messages = course.locales['zh-Hans'].messages;
    for (const { point } of courseCards(course.branches)) {
      for (const [text, glue] of [[point.answer, ' '], [messages[point.answer], '']]) {
        const ideas = keyIdeas(text);
        assert.ok(ideas.length >= 1 && ideas.length <= 4, `${course.id} ${point.id}: ${ideas.length}`);
        assert.equal(ideas.join(glue).replace(/\s+/g, ''), text.replace(/\s+/g, ''), `${course.id} ${point.id}`);
        assert.ok(ideas.every(idea => idea.trim() === idea && idea.length), `${course.id} ${point.id}`);
      }
    }
  }
});

test('key ideas keep decimals, abbreviations and short replies with their sentence', () => {
  assert.deepEqual(keyIdeas('Yes. Average acceleration is Δv/Δt. It is 9.8 m/s² here.'),
    ['Yes. Average acceleration is Δv/Δt.', 'It is 9.8 m/s² here.']);
  assert.deepEqual(keyIdeas('Some heat (e.g. combustion) is released. Others absorb it.'),
    ['Some heat (e.g. combustion) is released.', 'Others absorb it.']);
  // Chinese sentences end with 。！？ and no space (Han characters written as escapes: code holds no Chinese).
  const han = n => '\u5b57'.repeat(n);
  assert.deepEqual(keyIdeas(`${han(1)}\u3002${han(6)}\u3002${han(6)}\uff01`), [`${han(1)}\u3002${han(6)}\u3002`, `${han(6)}\uff01`]);
  assert.equal(keyIdeas('One. Two two two two. Three three three. Four four four four. Five five five five. Six six six.').length, 4);
});
