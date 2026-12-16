// Integer local calendar days: daylight-saving changes do not shorten an interval.
const DAY = 86400000;
const intervals = [1, 3, 7, 14, 30];
const outcomes = {
  recall: ['known', 'unknown'],
  checked: ['first', 'miss', 'hinted', 'retry', 'shown']
};

export function localDay(date = new Date()) {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY;
}

export function dayLabel(day, locale) {
  return new Date(day * DAY).toLocaleDateString(locale, { timeZone: 'UTC', month: 'short', day: 'numeric' });
}

// One observation per item per day. A later miss can shorten the interval,
// but an immediate retry cannot erase a miss or count as delayed recall.
export function record(previous, outcome, today = localDay()) {
  const success = outcome === 'known' || outcome === 'first';
  const item = previous ?? { step: 0, attempts: 0, successes: 0, returns: 0, retained: 0 };
  const next = { ...item, last: today };
  const due = previous && today >= item.due;
  if (item.last !== today) {
    next.attempts++;
    if (success) next.successes++;
    if (due && item.step > 0) {
      next.returns++;
      if (success) next.retained++;
    }
  }
  if (success && previous && !due) return next;
  next.step = success ? Math.min(item.step + 1, intervals.length - 1) : 0;
  next.due = today + intervals[next.step];
  next.outcome = outcome;
  return next;
}

// Older ratings have no dates: offer a baseline review without inventing history.
export function reviewQueue(items, records, ratings, today = localDay()) {
  const scheduled = [];
  let upcoming = Infinity;
  const totals = { attempts: 0, successes: 0, returns: 0, retained: 0 };
  for (const item of items) {
    const entry = records[item.id];
    if (!entry) {
      if (['known', 'unknown'].includes(ratings[item.id])) scheduled.push(item);
      continue;
    }
    for (const key of Object.keys(totals)) totals[key] += entry[key];
    scheduled.push(item);
    if (entry.due > today) upcoming = Math.min(upcoming, entry.due);
  }
  const dueDate = item => records[item.id]?.due ?? today;
  scheduled.sort((a, b) => dueDate(a) - dueDate(b));
  const due = scheduled.filter(item => dueDate(item) <= today);
  return { scheduled, due, upcoming, ...totals };
}

// Keep the saved schema separate from the historical ID → rating object.
export function readReviews(raw) {
  const saved = JSON.parse(raw);
  const reviews = { recall: {}, checked: {} };
  for (const mode of Object.keys(reviews)) {
    for (const [id, entry] of Object.entries(saved?.[mode] ?? {})) {
      if (!outcomes[mode].includes(entry?.outcome)) continue;
      if (!['step', 'due', 'last', 'attempts', 'successes', 'returns', 'retained']
        .every(key => Number.isSafeInteger(entry?.[key]) && entry[key] >= 0)) continue;
      if (entry.step >= intervals.length || entry.due > entry.last + intervals[entry.step]) continue;
      if (entry.due <= entry.last || entry.due > 100000000 || entry.successes > entry.attempts ||
          entry.retained > entry.returns || entry.returns > entry.attempts) continue;
      reviews[mode][id] = entry;
    }
  }
  return reviews;
}
