/**
 * Mind Map Study Tool: course selection, tabs, topics list, practice and progress.
 * Courses live in courses/<id>/ and are listed in courses/index.js; this file
 * reads only the course object, never a specific course.
 */

// ========================================
// State Management
// ========================================

import { t, title, answer, score, setupLanguage } from './i18n.js';
import { dayLabel, localDay, readReviews, record, reviewQueue } from './review.js';
import { startCheckedPractice } from './checked-practice.js';
import { formulaSheet, startExam } from './exam.js';
import { startEnglish, termPair } from './english.js';
import { startRebuild } from './rebuild.js';
import { courses, defaultCourse } from './courses/index.js';
import { createMap } from './map.js';
import { renderFormulaPage } from './formulas.js';
import { applyProgress, exportProgress, parseProgressFile, progressFileName, MAX_BYTES } from './progress-file.js';

const byId = id => document.getElementById(id);
// The URL identifies the course, so bookmarks and browser history work without storage.
const courseSelect = byId('course');
const courseId = new URL(location.href).searchParams.get('course');
const COURSE_DATA = courses.find(course => course.id === courseId) ?? defaultCourse;
// The menu lists every registered course, grouped by region once there is more than one.
function renderCourseMenu() {
  const option = course => `<option value="${course.id}">${t(course.course, course.zh)}</option>`;
  const regions = [...new Set(courses.map(course => course.region))];
  courseSelect.innerHTML = regions.length === 1 ? courses.map(option).join('') : regions.map(region =>
    `<optgroup label="${t(...region.name)}">${courses.filter(course => course.region === region).map(option).join('')}</optgroup>`).join('');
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

// Load progress from localStorage
function loadProgress() {
  try {
    const saved = localStorage.getItem(COURSE_DATA.progressKey);
    if (saved) {
      state.progress = JSON.parse(saved) || {};
    }
  } catch (e) {
    console.warn('Could not load progress:', e);
  }
}

// Save progress to localStorage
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

    const completedCount = branch.topics.reduce((sum, topic) => {
      return sum + topic.keyPoints.filter(kp => state.progress[kp.id] === 'known').length;
    }, 0);
    const totalKeyPoints = branch.topics.reduce((sum, topic) => sum + topic.keyPoints.length, 0);

    html += `
      <div class="nav-section">
        <div class="nav-branch">
          <button aria-expanded="false" class="nav-branch-header" data-branch="${branch.id}">
            <span class="nav-branch-icon">${branch.icon}</span>
            <span class="nav-branch-title">${title(branch)}</span>
            <span class="nav-branch-count">${completedCount}/${totalKeyPoints}</span>
          </button>
          <ul class="nav-topics" id="topics-${branch.id}">
    `;

    branch.topics.forEach(topic => {
      const kpTotal = topic.keyPoints.length;
      const kpKnown = topic.keyPoints.filter(kp => state.progress[kp.id] === 'known').length;
      const isActive = state.currentTopic === topic.id;

      html += `
        <li><button class="nav-topic ${isActive ? 'active' : ''}" data-topic="${topic.id}" data-branch="${branch.id}">
          <span>${title(topic)}</span>
          <span class="nav-topic-progress ${kpKnown === kpTotal && kpTotal > 0 ? 'complete' : ''}">${kpKnown}/${kpTotal}</span>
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
          <span class="key-point-number">${t('KP', '知识点')} ${index + 1}</span>
          <h3 class="key-point-title">${title(kp)}</h3>
        </div>
        <p class="key-point-preview">${answer(kp)}</p>
        <button class="btn btn-primary btn-sm" data-keypoint="${kp.id}">${t('View Details', '查看详情')}</button>
      </article>`;
  });
  elements.keyPoints.innerHTML = html;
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
    <div class="answer">${answer(kp)}</div>
  `;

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

const known = items => items.filter(p => state.progress[p.id] === 'known').length;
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

function recordReview(mode, id, outcome) {
  const records = reviews[mode];
  records[id] = record(records[id], outcome);
  saveReviews();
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
    ['unknown', t('Needs review', '待复习')], ['miss', t('Missed', '答错')],
    ['hinted', t('Used a hint', '使用了提示')], ['retry', t('Retried', '重试后答对')],
    ['shown', t('Viewed solution', '查看了解析')], ['known', t('Rated known', '自评记得')],
    ['first', t('Correct without help', '独立答对')]
  ]);
  function section(mode, items, ratings, start) {
    const records = reviews[mode];
    const { scheduled, due, upcoming, attempts, successes, returns, retained } = reviewQueue(items, records, ratings, today);
    const self = mode === 'recall';
    const name = self ? t('Self-recall', '自评回忆') : t('Checked · Newton’s second law', '自动批改 · 牛顿第二定律');
    const measure = self ? t('Rated “Knew it”', '自评记得') : t('Correct without help', '首次独立答对');
    const later = self ? t('Self-rated retention', '自评保持情况') : t('Checked retention', '独立答对保持情况');
    const empty = self ? t('Rate a topic to schedule reviews.', '练习主题并自评后即可安排复习。') : t('Start checked practice below to schedule reviews.', '完成下方自动批改练习后即可安排复习。');
    dueCount += due.length;
    const row = document.createElement('section');
    row.className = 'review-group';
    row.innerHTML = `<h3>${name}</h3>
      ${due.length ? `<button class="btn btn-primary">${self ? t('Review cards', '复习卡片') : t('Review questions', '复习习题')} · ${due.length} ${t('due', '项到期')}</button>` :
        `<p>${upcoming === Infinity ? empty : t(`All caught up · Next review ${date(upcoming)}`, `已完成 · 下次复习：${date(upcoming)}`)}</p>`}
      ${scheduled.length ? `<dl>
        <div><dt>${measure}</dt><dd>${attempts ? `${successes} / ${attempts}` : '—'}</dd></div>
        <div><dt>${later}</dt><dd>${returns ? `${retained} / ${returns}` : t('Not tested yet', '尚未复测')}</dd></div>
      </dl><details><summary>${t('Review schedule', '复习安排')}</summary><ul></ul></details>` : ''}`;
    if (due.length) row.querySelector('button').onclick = () => {
      // Answering can remove the launching button from the queue.
      dialog.addEventListener('close', () => byId('review-title').focus(), { once: true });
      start(due);
    };
    for (const item of scheduled) {
      const entry = records[item.id];
      const when = !entry || entry.due <= today ? t('Due now', '已到期') : date(entry.due);
      const reason = entry ? reasons.get(entry.outcome) : t('Earlier rating without a date', '以前的自评没有日期');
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
  byId('due-count').title = t('Reviews due', '到期复习');
  byId('review-warning').textContent = reviewWarning ? t('Review data may not be saved in this browser.', '此浏览器可能无法保存复习数据。') : '';
}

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
  const name = t(COURSE_DATA.course, COURSE_DATA.zh);
  byId('exam-reference').innerHTML = formulaSheet(COURSE_DATA);
  const region = COURSE_DATA.region;
  renderCourseMenu();
  byId('region-badge').textContent = region.code;
  byId('region-badge').title = t(...region.name);
  document.title = t(`${name} Mind Map Study Tool (${region.code})`, `${region.name[1]}${name}思维导图`);
  byId('course-heading').textContent = t(`${name} — ${region.code} Curriculum`, `${region.name[1]}${name}课程`);
  byId('disclaimer').textContent = t(`⚠️ Prototype from public ${region.code} outlines. Content needs teacher review against official curriculum.`,
    `⚠️ 本工具依据 ${region.name[1]}公开课程大纲编写，内容仍需教师对照正式课程标准审核。`);
  if (COURSE_DATA.checked) {
    byId('checked-title').textContent = t(...COURSE_DATA.checked.title);
    byId('checked-intro').textContent = t(...COURSE_DATA.checked.intro);
  }
  byId('graph-container').setAttribute('aria-label', t(`${name} concept map`, `${name}思维导图`));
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
  weakButton.textContent = weakCount ? t(`Practise flagged cards · ${weakCount}`, `重练待复习卡片 · ${weakCount}`) : t('No cards flagged', '暂无待复习卡片');
  const count = known(points);
  const ratio = count / points.length;
  byId('progress-ring-fill').style.strokeDashoffset = 125.66 * (1 - ratio);
  byId('progress-ring-text').textContent = `${Math.round(ratio * 100)}%`;
  const ring = document.querySelector('.progress-ring');
  ring.setAttribute('aria-valuenow', count);
  ring.setAttribute('aria-valuemax', points.length);
  byId('known-count').textContent = score(count, points.length);
  byId('stat-mastered').textContent = count;
  renderSidebar();
  topics.forEach(topic => {
    byId(`score-${topic.id}`).textContent = `${known(topic.keyPoints)}/${topic.keyPoints.length}`;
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
        <div class="card-actions">${missed.length ? `<button class="btn btn-secondary" id="retry">${t('Review missed points', '重练待复习的知识点')}</button>` : ''}
        <button class="btn btn-primary" id="done">${t('Back to study', '返回学习')}</button></div>`;
      if (missed.length) byId('retry').onclick = () => practice(missed);
      byId('done').onclick = () => dialog.close();
    } else {
      const topic = topics.find(t => t.keyPoints.includes(point));
      card.innerHTML = `<small>${title(topic)} · ${index + 1} / ${items.length}</small>
        <h2 id="question">${title(point)}</h2><p>${t('Explain this in your own words before you check.', '先用自己的话解释这个知识点，再核对答案。')}</p>
        <div class="card-actions"><button class="btn btn-primary">${t('Reveal answer', '查看答案')}</button></div>`;
      card.querySelector('button').onclick = () => {
        card.querySelector('p').textContent = answer(point);
        card.querySelector('.card-actions').innerHTML = `<button class="btn btn-secondary" data-score="unknown">${t('Needs review', '待复习')}</button>
          <button class="btn btn-primary" data-score="known">${t('Knew it', '记得')}</button>`;
        card.querySelectorAll('[data-score]').forEach(btn => btn.onclick = () => {
          state.progress[point.id] = btn.dataset.score;
          if (btn.dataset.score === 'unknown') missed.push(point);
          recordReview('recall', point.id, btn.dataset.score);
          saveProgress();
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
  if (!confirm(t(`Reset ${COURSE_DATA.course} ratings, review schedule and performance? This cannot be undone.`, `确定要重置${COURSE_DATA.zh}的自评、复习安排和练习成绩吗？此操作无法撤销。`))) return;
  state.progress = {};
  reviews = readReviews(null);
  saveReviews();
  saveProgress();
  updateProgress();
};

// Progress backup: one JSON file for every course. Loading validates every entry
// (progress-file.js) and replaces only the courses in the file, after confirmation.
const backupCourses = courses.map(course => ({
  id: course.id,
  progressKey: course.progressKey,
  label: [course.course, course.zh],
  recall: new Set(course.branches.flatMap(branch => branch.topics.flatMap(topic => topic.keyPoints.map(point => point.id)))),
  checked: new Set(course.checked ? course.checked.questions().map(question => question.id) : [])
}));
const backupStatus = byId('backup-status');
const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`;
// Messages are [English, Chinese] pairs so a language switch can redraw them.
let backupMessage = null;
function showBackupStatus(message, error = false) {
  backupMessage = message;
  backupStatus.classList.toggle('error', error);
  renderBackupStatus();
}
function renderBackupStatus() {
  backupStatus.textContent = backupMessage ? t(...backupMessage) : '';
}
byId('export-progress').onclick = () => {
  const now = new Date();
  const name = progressFileName(now);
  const progress = exportProgress(backupCourses, localStorage, now);
  const saved = backupCourses.filter(course => course.id in progress.courses);
  if (!saved.length) {
    showBackupStatus(['Nothing to save yet. Rate some cards first.', '暂无可保存的进度。请先练习并自评一些卡片。'], true);
    return;
  }
  const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
  const link = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: name });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  const list = language => saved.map(course => course.label[language]).join(language ? '、' : ', ');
  showBackupStatus([`Saved ${name} (${list(0)}). Keep it somewhere safe, such as your school drive.`, `已保存 ${name}（${list(1)}）。请把文件存放在安全的地方，例如学校网盘。`]);
};
const importFile = byId('import-file');
byId('import-progress').onclick = () => importFile.click();
importFile.onchange = async () => {
  const file = importFile.files[0];
  importFile.value = '';
  if (!file) return;
  const notBackup = ['This file is not a progress backup. Choose a file saved with “Save to file”.', '这不是学习进度备份文件。请选择用“保存到文件”保存的文件。'];
  const problems = {
    'too-large': ['This file is too large to be a progress backup.', '文件太大，不是学习进度备份。'],
    'not-json': notBackup,
    'not-progress': notBackup,
    'newer-format': ['This file was saved by a newer version of the app. Reload the page and try again.', '此文件由较新版本的应用保存。请刷新页面后再试。'],
    'no-courses': ['This file has no progress for any course in this app.', '此文件中没有本应用任何课程的学习进度。']
  };
  let parsed;
  try {
    if (file.size > MAX_BYTES) throw Object.assign(new Error(), { code: 'too-large' });
    parsed = parseProgressFile(await file.text(), backupCourses);
  } catch (error) {
    showBackupStatus(problems[error.code] ?? notBackup, true);
    return;
  }
  const lines = backupCourses.filter(course => parsed.courses[course.id]).map(course => {
    const entry = parsed.courses[course.id];
    return t(`${course.label[0]}: ${plural(entry.rated, 'card')} rated (${entry.known} Knew it), ${plural(entry.scheduled, 'review record')}`,
      `${course.label[1]}：已自评 ${entry.rated} 张卡片（记得 ${entry.known} 张），复习记录 ${entry.scheduled} 条`);
  });
  const when = parsed.saved ? parsed.saved.toLocaleString(t('en-CA', 'zh-CN'), { dateStyle: 'medium', timeStyle: 'short' }) : t('an unknown date', '未知日期');
  if (!confirm(t(`Load progress saved on ${when}?\n\n${lines.join('\n')}\n\nThis replaces the progress for these courses in this browser. It cannot be undone.`,
    `载入 ${when} 保存的学习进度？\n\n${lines.join('\n')}\n\n这会替换本浏览器中这些课程的学习进度，且无法撤销。`))) return;
  try {
    applyProgress(parsed, backupCourses, localStorage);
  } catch {
    showBackupStatus(['This browser could not save the progress. Check that site storage is allowed.', '浏览器无法保存学习进度。请检查是否允许网站存储数据。'], true);
    return;
  }
  loadProgress();
  loadReviews();
  updateProgress();
  const skipped = Object.values(parsed.courses).reduce((sum, entry) => sum + entry.skipped, 0);
  showBackupStatus([`Progress loaded.${skipped ? ` Skipped ${skipped} invalid or outdated ${skipped === 1 ? 'entry' : 'entries'}.` : ''}`,
    `学习进度已载入。${skipped ? `已跳过 ${skipped} 条无效或已过时的记录。` : ''}`]);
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
