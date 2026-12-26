/**
 * Mind Map Study Tool: course selection, tabs, topics list, practice and progress.
 * Courses live in courses/<id>/ and are listed in courses/index.js; this file
 * reads only the course object, never a specific course.
 */

// ========================================
// State Management
// ========================================

import { t, title, answer, score, setupLanguage, courseName, plural, locale, useCourse } from './i18n.js';
import { dayLabel, localDay, readReviews, record, reviewQueue } from './review.js';
import { startCheckedPractice } from './checked-practice.js';
import { formulaSheet, startExam } from './exam.js';
import { startEnglish, termPair } from './english.js';
import { startRebuild } from './rebuild.js';
import { LEVELS, cardLevel, confidence, countLevels, levelNames, levelScore, levelStops, levelText, nextStep } from './levels.js';
import { startToday, todaySet, TODAY_SIZE, NEW_PER_DAY } from './today.js';
import { courses, defaultCourse } from './courses/index.js';
import { createMap } from './map.js';
import { renderFormulaPage } from './formulas.js';
import { readRatings, saveRating, saveReview } from './progress-store.js';
import { applyProgress, exportProgress, parseProgressFile, progressFileName, MAX_BYTES } from './progress-file.js';

const byId = id => document.getElementById(id);
// The URL identifies the course, so bookmarks and browser history work without storage.
const courseSelect = byId('course');
const courseId = new URL(location.href).searchParams.get('course');
const COURSE_DATA = courses.find(course => course.id === courseId) ?? defaultCourse;
useCourse(COURSE_DATA);
// The menu lists every registered course, grouped by region once there is more than one.
function renderCourseMenu() {
  const option = course => `<option value="${course.id}">${courseName(course)}</option>`;
  const regions = [...new Set(courses.map(course => course.region))];
  courseSelect.innerHTML = regions.length === 1 ? courses.map(option).join('') : regions.map(region =>
    `<optgroup label="${t(region.name)}">${courses.filter(course => course.region === region).map(option).join('')}</optgroup>`).join('');
  courseSelect.value = COURSE_DATA.id;
}
renderCourseMenu();
window.addEventListener('pageshow', () => { courseSelect.value = COURSE_DATA.id; });
courseSelect.onchange = () => {
  const url = new URL(location.href);
  if (courseSelect.value !== defaultCourse.id) url.searchParams.set('course', courseSelect.value);
  else url.searchParams.delete('course');
  location.assign(url);
};

const topics = COURSE_DATA.branches.flatMap(branch => branch.topics);
const points = topics.flatMap(topic => topic.keyPoints);
const state = { currentTopic: null, currentBranch: null, progress: {} };
// A card's progress level comes from its review record, not from its latest rating alone.
state.levelOf = id => cardLevel(reviews.recall[id], state.progress[id]);
const levelsOf = items => countLevels(items, state.levelOf);

// Load progress from localStorage
function loadProgress() {
  try {
    state.progress = readRatings(localStorage, COURSE_DATA.progressKey);
  } catch (e) {
    console.warn('Could not load progress:', e);
  }
}

// Set one card's rating without overwriting cards another tab has rated since this one loaded.
function saveCardRating(id, rating) {
  try {
    state.progress = saveRating(localStorage, COURSE_DATA.progressKey, id, rating, state.progress);
  } catch (e) {
    state.progress[id] = rating;
    console.warn('Could not save progress:', e);
  }
}

// Replace the whole course's ratings (reset only).
function saveProgress() {
  try {
    localStorage.setItem(COURSE_DATA.progressKey, JSON.stringify(state.progress));
  } catch (e) {
    console.warn('Could not save progress:', e);
  }
}

// ========================================
// DOM Elements
// ========================================

const elements = {
  mindMapNav: document.getElementById('mind-map-nav'),
  welcomeScreen: document.getElementById('welcome-screen'),
  topicView: document.getElementById('topic-view'),
  topicTitle: document.getElementById('topic-title'),
  keyPoints: document.getElementById('key-points'),
  keyPointDetail: document.getElementById('key-point-detail'),
  detailContent: document.getElementById('detail-content'),
  backBtn: document.getElementById('back-btn'),
  detailBackBtn: document.getElementById('detail-back-btn'),
  app: document.querySelector('.app')
};

// ========================================
// Render Functions
// ========================================

function renderSidebar() {
  const branches = COURSE_DATA.branches;
  const expanded = new Set([...document.querySelectorAll('.nav-topics.open')].map(el => el.id));
  let html = '';

  branches.forEach(branch => {
    html += `
      <div class="nav-section">
        <div class="nav-branch">
          <button aria-expanded="false" class="nav-branch-header" data-branch="${branch.id}">
            <span class="nav-branch-icon">${branch.icon}</span>
            <span class="nav-branch-title">${title(branch)}</span>
            <span class="nav-branch-count">${levelScore(levelsOf(branch.topics.flatMap(topic => topic.keyPoints)))}</span>
          </button>
          <ul class="nav-topics" id="topics-${branch.id}">
    `;

    branch.topics.forEach(topic => {
      const counts = levelsOf(topic.keyPoints);
      const isActive = state.currentTopic === topic.id;

      html += `
        <li><button class="nav-topic ${isActive ? 'active' : ''}" data-topic="${topic.id}" data-branch="${branch.id}">
          <span>${title(topic)}</span>
          <span class="nav-topic-progress ${counts.mastered === counts.total ? 'complete' : ''}">${levelScore(counts)}</span>
        </button></li>
      `;
    });

    html += `
          </ul>
        </div>
      </div>
    `;
  });

  elements.mindMapNav.innerHTML = html;
  attachSidebarListeners();
  expanded.forEach(id => byId(id).previousElementSibling.click());
}

function attachSidebarListeners() {
  // Branch toggles
  document.querySelectorAll('.nav-branch-header').forEach(header => {
    header.addEventListener('click', () => {
      const branchId = header.dataset.branch;
      const topicsList = document.getElementById(`topics-${branchId}`);
      const icon = header.querySelector('.nav-branch-icon');

      topicsList.classList.toggle('open');
      header.setAttribute('aria-expanded', topicsList.classList.contains('open'));
      icon.classList.toggle('open');
      header.classList.toggle('active');
    });
  });

  // Topic clicks
  document.querySelectorAll('.nav-topic').forEach(topic => {
    topic.addEventListener('click', () => {
      const branchId = topic.dataset.branch;
      const topicId = topic.dataset.topic;
      showTopic(branchId, topicId);
    });
  });
}

function showTopic(branchId, topicId) {
  state.currentBranch = branchId;
  state.currentTopic = topicId;
  state.currentKeyPoint = null;

  const branch = COURSE_DATA.branches.find(b => b.id === branchId);
  const topic = branch.topics.find(t => t.id === topicId);

  // Update sidebar active states
  document.querySelectorAll('.nav-topic').forEach(el => el.classList.remove('active'));
  document.querySelector(`.nav-topic[data-topic="${topicId}"]`)?.classList.add('active');

  // Render topic view
  elements.topicTitle.textContent = title(topic);
  renderKeyPoints(topic);

  // Switch views
  elements.welcomeScreen.classList.add('hidden');
  elements.topicView.classList.remove('hidden');
  elements.keyPointDetail.classList.add('hidden');
}

function renderKeyPoints(topic) {
  const keyPoints = topic.keyPoints;
  let html = '';

  keyPoints.forEach((kp, index) => {
    html += `
      <article class="key-point-card">
        <div class="key-point-header">
          <span class="key-point-number">${t('KP')} ${index + 1}</span>
          <h3 class="key-point-title">${title(kp)}</h3>
          <span class="level-chip" data-card-level="${kp.id}"></span>
        </div>
        <p class="key-point-preview">${answer(kp)}</p>
        <button class="btn btn-primary btn-sm" data-keypoint="${kp.id}">${t('View Details')}</button>
      </article>`;
  });
  elements.keyPoints.innerHTML = html;
  renderCardLevels();
  elements.keyPoints.querySelectorAll('button').forEach(btn => {
    btn.onclick = () => showKeyPointDetail(btn.dataset.keypoint);
  });
}

function findKeyPoint(kpId) {
  for (const branch of COURSE_DATA.branches) {
    for (const topic of branch.topics) {
      const kp = topic.keyPoints.find(k => k.id === kpId);
      if (kp) return kp;
    }
  }
  return null;
}

function findTopic(branchId, topicId) {
  const branch = COURSE_DATA.branches.find(b => b.id === branchId);
  return branch?.topics.find(t => t.id === topicId);
}

function showKeyPointDetail(kpId) {
  const kp = findKeyPoint(kpId);
  if (!kp) return;

  state.currentKeyPoint = kpId;

  elements.detailContent.innerHTML = `
    <h3>${title(kp)}</h3>
    ${termPair(COURSE_DATA, kp)}
    <dl class="card-progress">
      <div><dt>${t('Your last rating')}</dt><dd id="card-rating"></dd></div>
      <div><dt>${t('Level')}</dt><dd><span class="level-chip" data-card-level="${kp.id}"></span></dd></div>
    </dl>
    <p class="card-next" id="card-next"></p>
    <div class="answer">${answer(kp)}</div>
  `;
  renderCardLevels();

  elements.topicView.classList.add('hidden');
  elements.keyPointDetail.classList.remove('hidden');
}

function showWelcome() {
  state.currentBranch = null;
  state.currentTopic = null;
  state.currentKeyPoint = null;

  elements.welcomeScreen.classList.remove('hidden');
  elements.topicView.classList.add('hidden');
  elements.keyPointDetail.classList.add('hidden');

  document.querySelectorAll('.nav-topic').forEach(el => el.classList.remove('active'));
}

const dialog = byId('practice');
const card = byId('card-body');
const reviewKey = `${COURSE_DATA.progressKey}-review-v1`;
let reviewWarning = false;
let reviews = readReviews(null);
function loadReviews() {
  try {
    reviews = readReviews(localStorage.getItem(reviewKey));
    reviewWarning = false;
  } catch {
    reviewWarning = true;
  }
}

function saveReviews() {
  try {
    localStorage.setItem(reviewKey, JSON.stringify(reviews));
    reviewWarning = false;
  } catch {
    reviewWarning = true;
  }
}

// Update one review record from the stored copy, so another tab's work is kept.
function recordReview(mode, id, outcome) {
  try {
    reviews = saveReview(localStorage, reviewKey, mode, id, previous => record(previous, outcome), reviews);
    reviewWarning = false;
  } catch {
    reviews[mode][id] = record(reviews[mode][id], outcome);
    reviewWarning = true;
  }
}

function checkedPractice(items) {
  startCheckedPractice(dialog, card, items, (id, outcome) => {
    recordReview('checked', id, outcome);
    renderReviews();
  });
}

function renderReviews() {
  const today = localDay();
  const date = day => dayLabel(day, document.documentElement.lang);
  const queues = byId('review-queues');
  let dueCount = 0;
  const reasons = new Map([
    ['unknown', t('Needs review')], ['miss', t('Missed')],
    ['hinted', t('Used a hint')], ['retry', t('Retried')],
    ['shown', t('Viewed solution')], ['known', t('Rated known')],
    ['first', t('Correct without help')]
  ]);
  function section(mode, items, ratings, start) {
    const records = reviews[mode];
    const { scheduled, due, upcoming, attempts, successes, returns, retained } = reviewQueue(items, records, ratings, today);
    const self = mode === 'recall';
    const name = self ? t('Self-recall') : t('Checked · Newton’s second law');
    const measure = self ? t('Rated “Knew it”') : t('Correct without help');
    const later = self ? t('Self-rated retention') : t('Checked retention');
    const empty = self ? t('Rate a topic to schedule reviews.') : t('Start checked practice below to schedule reviews.');
    dueCount += due.length;
    const row = document.createElement('section');
    row.className = 'review-group';
    row.innerHTML = `<h3>${name}</h3>
      ${due.length ? `<button class="btn btn-primary">${self ? t('Review cards') : t('Review questions')} · ${due.length} ${t('due')}</button>` :
        `<p>${upcoming === Infinity ? empty : t('All caught up · Next review {date}', { date: date(upcoming) })}</p>`}
      ${scheduled.length ? `<dl>
        <div><dt>${measure}</dt><dd>${attempts ? `${successes} / ${attempts}` : '—'}</dd></div>
        <div><dt>${later}</dt><dd>${returns ? `${retained} / ${returns}` : t('Not tested yet')}</dd></div>
      </dl><details><summary>${t('Review schedule')}</summary><ul></ul></details>` : ''}`;
    if (due.length) row.querySelector('button').onclick = () => {
      // Answering can remove the launching button from the queue.
      dialog.addEventListener('close', () => byId('review-title').focus(), { once: true });
      start(due);
    };
    for (const item of scheduled) {
      const entry = records[item.id];
      const when = !entry || entry.due <= today ? t('Due now') : date(entry.due);
      const reason = entry ? reasons.get(entry.outcome) : t('Earlier rating without a date');
      const li = document.createElement('li');
      li.textContent = `${self ? title(item) : item.level} · ${when} · ${reason}`;
      row.querySelector('ul').append(li);
    }
    queues.append(row);
  }
  queues.replaceChildren();
  section('recall', points, state.progress, practice);
  if (COURSE_DATA.checked) section('checked', COURSE_DATA.checked.questions(), {}, checkedPractice);
  byId('due-count').textContent = dueCount || '';
  byId('due-count').title = t('Reviews due');
  byId('review-warning').textContent = reviewWarning ? t('Review data may not be saved in this browser.') : '';
  renderToday();
  renderLevels();
  renderCardLevels();
}

// Progress levels (levels.js): the course total, and confidence beside result.
function renderLevels() {
  const counts = levelsOf(points);
  const names = levelNames();
  const meanings = {
    mastered: t('Known on a review day at least 7 days after you first knew it.'),
    developing: t('Known again on a later review day, at least 3 days after you first knew it.'),
    learning: t('Started, but not known again on a later review day yet, or missed last time.'),
    new: t('Not studied yet.')
  };
  const bar = byId('levels-bar');
  for (const [name, stop] of Object.entries(levelStops(counts))) bar.style.setProperty(name, stop);
  bar.setAttribute('aria-label', levelText(counts));
  byId('levels-list').innerHTML = [...LEVELS].reverse().map(level => `<li><span class="level-chip" data-level="${level}">${names[level]}</span>
    <strong>${counts[level]}</strong><span>${meanings[level]}</span></li>`).join('');
  const { known, held, untested, returns, retained } = confidence(points, reviews.recall, state.progress);
  const row = (label, count) => `<div><dt>${label}</dt><dd>${count} / ${points.length}</dd><dd class="level-meter" aria-hidden="true"><span style="width:${count / points.length * 100}%"></span></dd></div>`;
  byId('levels-confidence').innerHTML = row(t('Confidence: last rated “Knew it”'), known) + row(t('Result: known again on a later review day'), held);
  byId('levels-gap').textContent = [
    untested ? plural(untested, '{count} card you rated “Knew it” hasn’t passed a later review day yet.', '{count} cards you rated “Knew it” haven’t passed a later review day yet.') : '',
    returns ? t('When a card you knew came due again, you still knew it {retained} of {returns} times.', { retained, returns }) : ''
  ].filter(Boolean).join(' ');
}
// Fill in the level of every card on show in the Topics List.
function renderCardLevels() {
  const names = levelNames();
  document.querySelectorAll('[data-card-level]').forEach(chip => {
    chip.dataset.level = state.levelOf(chip.dataset.cardLevel);
    chip.textContent = names[chip.dataset.level];
  });
  const id = state.currentKeyPoint;
  if (!id) return;
  const ratings = { known: t('Knew it'), unknown: t('Needs review') };
  byId('card-rating').textContent = ratings[state.progress[id]] ?? t('Not rated yet');
  byId('card-next').textContent = nextStep(reviews.recall[id], state.levelOf(id), localDay(), day => dayLabel(day, document.documentElement.lang));
}

// Today: one daily set of due, missed and new cards (today.js). No topic to pick first.
const todayButton = byId('start-today');
function todayCards() {
  return todaySet(COURSE_DATA.branches, reviews.recall, state.progress, localDay());
}
function renderToday() {
  const set = todayCards();
  const count = kind => set.cards.filter(card => card.kind === kind).length;
  todayButton.hidden = !set.cards.length;
  todayButton.textContent = plural(set.cards.length, 'Start Today · {count} card', 'Start Today · {count} cards');
  byId('today-summary').textContent = set.cards.length
    ? t('Due {due} · Review again {again} · New {fresh}', { due: count('due'), again: count('again'), fresh: count('new') })
    : set.unstudied ? t('You’ve finished Today. New cards are limited to {count} a day, so more come tomorrow.', { count: NEW_PER_DAY })
      : t('You’ve finished Today. Every card in this course has been started; due cards come back on their review days.');
  byId('today-how').textContent = t('Up to {size} cards a day: cards due for review first, then cards marked “Needs review”, then up to {count} new cards from the unit you studied last. Write your answer, reveal the model answer, tick the key ideas you wrote, then rate yourself. A card you rate “Needs review” comes back a few cards later until you know it, and again tomorrow.', { size: TODAY_SIZE, count: NEW_PER_DAY });
}
todayButton.onclick = () => {
  dialog.addEventListener('close', () => byId('today-title').focus(), { once: true });
  startToday(dialog, card, todayCards().cards, (point, rating) => {
    saveCardRating(point.id, rating);
    recordReview('recall', point.id, rating);
    updateProgress();
  });
};

// Keep an open tab current across local midnight, including after sleep.
let midnightTimer;
let displayedDay;
function refreshDay() {
  clearTimeout(midnightTimer);
  if (displayedDay !== localDay()) {
    displayedDay = localDay();
    renderReviews();
  }
  const midnight = new Date();
  midnight.setHours(24, 0, 0, 0);
  midnightTimer = setTimeout(refreshDay, midnight - Date.now() + 100);
}
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) refreshDay();
});

function renderCourse() {
  const name = courseName(COURSE_DATA);
  byId('exam-reference').innerHTML = formulaSheet(COURSE_DATA);
  const region = COURSE_DATA.region;
  renderCourseMenu();
  byId('region-badge').textContent = region.code;
  // English shows the region code (BC); a translation may use a longer form.
  const where = { course: name, region: t(region.code) };
  byId('region-badge').title = t(region.name);
  document.title = t('{course} Mind Map Study Tool ({region})', where);
  byId('course-heading').textContent = t('{course} — {region} Curriculum', where);
  byId('disclaimer').textContent = t('⚠️ Prototype from public {region} outlines. Content needs teacher review against official curriculum.', where);
  if (COURSE_DATA.checked) {
    byId('checked-title').textContent = t(COURSE_DATA.checked.title);
    byId('checked-intro').textContent = t(COURSE_DATA.checked.intro);
  }
  byId('graph-container').setAttribute('aria-label', t('{name} concept map', { name }));
}

byId('stat-branches').textContent = COURSE_DATA.branches.length;
byId('stat-topics').textContent = topics.length;
byId('stat-keypoints').textContent = points.length;
loadProgress();
loadReviews();
renderCourse();
setupLanguage(() => {
  renderCourse();
  const { currentBranch, currentTopic, currentKeyPoint } = state;
  if (currentTopic) showTopic(currentBranch, currentTopic);
  if (currentKeyPoint) showKeyPointDetail(currentKeyPoint);
  renderRecallTopics();
  renderFormulas();
  renderBackupStatus();
  map.translate();
  updateProgress();
});
const map = createMap(COURSE_DATA, state, practice);

const weakButton = byId('start-weak');
const weakCards = () => points.filter(point => state.progress[point.id] === 'unknown');
weakButton.onclick = () => {
  dialog.addEventListener('close', () => {
    if (weakButton.disabled) byId('weak-heading').focus();
  }, { once: true });
  practice(weakCards());
};
byId('start-exam').onclick = () => startExam(dialog, card, COURSE_DATA);

function updateProgress() {
  const weakCount = weakCards().length;
  weakButton.disabled = !weakCount;
  weakButton.textContent = weakCount ? t('Practise flagged cards · {weakCount}', { weakCount }) : t('No cards flagged');
  const counts = levelsOf(points);
  // Ring segments, clockwise from the top: mastered, developing, learning. The rest is not started.
  let start = 0;
  for (const level of ['mastered', 'developing', 'learning']) {
    const length = 125.66 * counts[level] / points.length;
    const segment = byId(`ring-${level}`);
    segment.style.strokeDasharray = `${length} 125.66`;
    segment.style.strokeDashoffset = -start;
    start += length;
  }
  byId('progress-ring-text').textContent = `${Math.round(counts.mastered / points.length * 100)}%`;
  const ring = byId('progress-ring');
  ring.setAttribute('aria-label', t('Progress levels: {levels}', { levels: levelText(counts) }));
  ring.title = levelText(counts);
  byId('mastered-count').textContent = t('{count} / {total} mastered', { count: counts.mastered, total: points.length });
  byId('stat-mastered').textContent = counts.mastered;
  renderSidebar();
  topics.forEach(topic => {
    byId(`score-${topic.id}`).innerHTML = levelScore(levelsOf(topic.keyPoints));
  });
  map.refresh();
  renderReviews();
}

// The map and Recall tab share a session. Saved scores never expose the answer.
function practice(items) {
  let index = 0;
  const missed = [];
  if (!dialog.open) dialog.showModal();
  function next() {
    const point = items[index];
    if (!point) {
      card.innerHTML = `<h2 id="question">${score(items.length - missed.length, items.length)}</h2>
        <div class="card-actions">${missed.length ? `<button class="btn btn-secondary" id="retry">${t('Review missed points')}</button>` : ''}
        <button class="btn btn-primary" id="done">${t('Back to study')}</button></div>`;
      if (missed.length) byId('retry').onclick = () => practice(missed);
      byId('done').onclick = () => dialog.close();
    } else {
      const topic = topics.find(t => t.keyPoints.includes(point));
      card.innerHTML = `<small>${title(topic)} · ${index + 1} / ${items.length}</small>
        <h2 id="question">${title(point)}</h2><p>${t('Explain this in your own words before you check.')}</p>
        <div class="card-actions"><button class="btn btn-primary">${t('Reveal answer')}</button></div>`;
      card.querySelector('button').onclick = () => {
        card.querySelector('p').textContent = answer(point);
        card.querySelector('.card-actions').innerHTML = `<button class="btn btn-secondary" data-score="unknown">${t('Needs review')}</button>
          <button class="btn btn-primary" data-score="known">${t('Knew it')}</button>`;
        card.querySelectorAll('[data-score]').forEach(btn => btn.onclick = () => {
          saveCardRating(point.id, btn.dataset.score);
          if (btn.dataset.score === 'unknown') missed.push(point);
          recordReview('recall', point.id, btn.dataset.score);
          updateProgress();
          index++;
          next();
        });
        card.querySelector('button').focus();
      };
    }
    card.querySelector('button').focus();
  }
  next();
}

if (COURSE_DATA.checked) {
  byId('force-check').hidden = false;
  byId('start-force-check').onclick = () => checkedPractice(COURSE_DATA.checked.questions());
}
// The formula sheet links each formula to the card that teaches it.
function openPoint(id) {
  const branch = COURSE_DATA.branches.find(b => b.topics.some(topic => topic.keyPoints.some(kp => kp.id === id)));
  const topic = branch.topics.find(item => item.keyPoints.some(kp => kp.id === id));
  byId('tab-list').click();
  if (!byId(`topics-${branch.id}`).classList.contains('open')) byId(`topics-${branch.id}`).previousElementSibling.click();
  showTopic(branch.id, topic.id);
  showKeyPointDetail(id);
  elements.detailBackBtn.focus();
}
// The Formulas tab appears only for courses with a formula sheet.
const hasFormulas = Boolean(COURSE_DATA.formulas?.length);
function renderFormulas() {
  if (!hasFormulas) return;
  renderFormulaPage(byId('panel-formulas'), dialog, card, COURSE_DATA, {
    pointTitle: id => title(findKeyPoint(id)),
    openPoint
  });
}
if (hasFormulas) {
  byId('tab-formulas').hidden = false;
  byId('formula-link').hidden = false;
  byId('open-formulas').onclick = () => byId('tab-formulas').click();
  renderFormulas();
}
document.querySelectorAll('[data-rebuild]').forEach(button => {
  button.onclick = () => startRebuild(dialog, card, COURSE_DATA);
});
byId('close-card').onclick = () => dialog.close();
byId('reset-btn').onclick = () => {
  if (!confirm(t('Reset {course} ratings, review schedule and performance? This cannot be undone.', { course: courseName(COURSE_DATA) }))) return;
  state.progress = {};
  reviews = readReviews(null);
  saveReviews();
  saveProgress();
  updateProgress();
};

// Another tab saved, reset or restored this course: show its work here too.
// (A null key means the other tab cleared all site storage.)
window.addEventListener('storage', event => {
  if (event.key !== null && event.key !== COURSE_DATA.progressKey && event.key !== reviewKey) return;
  loadProgress();
  loadReviews();
  updateProgress();
});

// Progress backup: one JSON file for every course. Loading validates every entry
// (progress-file.js) and replaces only the courses in the file, after confirmation.
const backupCourses = courses.map(course => ({
  id: course.id,
  progressKey: course.progressKey,
  course,
  recall: new Set(course.branches.flatMap(branch => branch.topics.flatMap(topic => topic.keyPoints.map(point => point.id)))),
  checked: new Set(course.checked ? course.checked.questions().map(question => question.id) : [])
}));
const backupStatus = byId('backup-status');
// Messages are functions so a language switch can redraw them in the new language.
let backupMessage = null;
function showBackupStatus(message, error = false) {
  backupMessage = message;
  backupStatus.classList.toggle('error', error);
  renderBackupStatus();
}
function renderBackupStatus() {
  backupStatus.textContent = backupMessage ? backupMessage() : '';
}
byId('export-progress').onclick = () => {
  const now = new Date();
  const name = progressFileName(now);
  const progress = exportProgress(backupCourses, localStorage, now);
  const saved = backupCourses.filter(course => course.id in progress.courses);
  if (!saved.length) {
    showBackupStatus(() => t('Nothing to save yet. Rate some cards first.'), true);
    return;
  }
  const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
  const link = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: name });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  showBackupStatus(() => t('Saved {file} ({courses}). Keep it somewhere safe, such as your school drive.',
    { file: name, courses: saved.map(course => courseName(course.course)).join(t(', ')) }));
};
const importFile = byId('import-file');
byId('import-progress').onclick = () => importFile.click();
importFile.onchange = async () => {
  const file = importFile.files[0];
  importFile.value = '';
  if (!file) return;
  const notBackup = 'This file is not a progress backup. Choose a file saved with “Save to file”.';
  const problems = {
    'too-large': 'This file is too large to be a progress backup.',
    'not-json': notBackup,
    'not-progress': notBackup,
    'newer-format': 'This file was saved by a newer version of the app. Reload the page and try again.',
    'no-courses': 'This file has no progress for any course in this app.'
  };
  let parsed;
  try {
    if (file.size > MAX_BYTES) throw Object.assign(new Error(), { code: 'too-large' });
    parsed = parseProgressFile(await file.text(), backupCourses);
  } catch (error) {
    showBackupStatus(() => t(problems[error.code] ?? notBackup), true);
    return;
  }
  const lines = backupCourses.filter(course => parsed.courses[course.id]).map(course => {
    const entry = parsed.courses[course.id];
    return t('{course}: {cards} rated ({known} Knew it), {records}', {
      course: courseName(course.course), known: entry.known,
      cards: plural(entry.rated, '{count} card', '{count} cards'),
      records: plural(entry.scheduled, '{count} review record', '{count} review records')
    });
  });
  const when = parsed.saved ? parsed.saved.toLocaleString(locale(), { dateStyle: 'medium', timeStyle: 'short' }) : t('an unknown date');
  if (!confirm(t('Load progress saved on {when}?\n\n{lines}\n\nThis replaces the progress for these courses in this browser. It cannot be undone.', { when, lines: lines.join('\n') }))) return;
  try {
    applyProgress(parsed, backupCourses, localStorage);
  } catch {
    showBackupStatus(() => t('This browser could not save the progress. Check that site storage is allowed.'), true);
    return;
  }
  loadProgress();
  loadReviews();
  updateProgress();
  const skipped = Object.values(parsed.courses).reduce((sum, entry) => sum + entry.skipped, 0);
  showBackupStatus(() => skipped ? plural(skipped, 'Progress loaded. Skipped {count} invalid or outdated entry.', 'Progress loaded. Skipped {count} invalid or outdated entries.') : t('Progress loaded.'));
};
const englishTopic = byId('english-topic');
byId('start-english').onclick = () => {
  const topic = topics.find(item => item.id === englishTopic.value);
  startEnglish(dialog, card, COURSE_DATA, topic, byId('allow-hints').checked);
};
function renderRecallTopics() {
  const selected = englishTopic.value;
  englishTopic.replaceChildren(...topics.map(topic => new Option(title(topic), topic.id)));
  if (selected) englishTopic.value = selected;
  byId('recall-nav').replaceChildren();
  topics.forEach(topic => {
    const btn = document.createElement('button');
    btn.className = 'recall-topic-header';
    btn.innerHTML = `${title(topic)}<span id="score-${topic.id}"></span>`;
    btn.onclick = () => practice(topic.keyPoints);
    byId('recall-nav').append(btn);
  });
}
renderRecallTopics();
byId('recall-shuffle').onclick = () => {
  const shuffled = [...points];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  practice(shuffled);
};
const tabs = [...document.querySelectorAll('.tab-btn')];
tabs.forEach(tab => tab.onclick = () => {
  tabs.forEach(t => {
    t.classList.toggle('active', t === tab);
    t.setAttribute('aria-selected', t === tab);
    byId(t.getAttribute('aria-controls')).classList.toggle('hidden', t !== tab);
  });
  // #formulas links straight to the formula sheet; other tabs drop the hash.
  const url = new URL(location);
  url.hash = tab.id === 'tab-formulas' ? 'formulas' : '';
  history.replaceState(history.state, '', url);
});
elements.backBtn.onclick = showWelcome;
elements.detailBackBtn.onclick = () => showTopic(state.currentBranch, state.currentTopic);
document.addEventListener('keydown', e => {
  if (dialog.open || e.key !== 'Escape' || byId('panel-list').classList.contains('hidden')) return;
  if (elements.keyPointDetail.classList.contains('hidden')) showWelcome();
  else elements.detailBackBtn.click();
});
updateProgress();
refreshDay();
document.querySelector('.nav-branch-header').click();
if (location.hash === '#formulas' && hasFormulas) byId('tab-formulas').click();
