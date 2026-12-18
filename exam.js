import { t } from './i18n.js';

// Mini mock exam engine. Each course writes its six questions in courses/<id>/exam.js
// as examQuestions(retry); the retry version changes the numbers for missed skills.
export const examQuestions = (course, retry = false) => course.exam(retry);

export function gradeExam(items, values) {
  return items.map((item, i) => ({ item, response: values[i], correct: values[i] === item.value }));
}

export function formulaSheet(course) {
  return `<details class="formula-sheet"><summary>${t('Formula sheet', '公式表')}</summary><dl>
    ${examQuestions(course).map(q => `<dt>${q.skill} · ${q.formula}</dt><dd>${q.note}</dd>`).join('')}
    </dl></details>`;
}

export function startExam(dialog, card, course) {
  function show(items, retry) {
    const name = retry ? t('Targeted retry', '针对性重练') : t('Mini mock exam', '小型模拟考试');
    card.innerHTML = `<h2 id="question" tabindex="-1">${name}</h2>
      <p>${t('Enter a number for each question. Check your answers before submitting.', '每题只需填写数字。提交前请核对答案。')}</p>
      ${formulaSheet(course)}
      <form id="exam-form">
      ${items.map((q, i) => `<label class="exam-item">${i + 1}. ${q.prompt}
        <span><input type="number" inputmode="decimal" step="any" required autocomplete="off"> ${q.unit}</span></label>`).join('')}
      <button class="btn btn-primary">${t('Submit exam', '交卷')}</button></form>`;
    const form = card.querySelector('form');
    const sheet = card.querySelector('details');
    let consulted = false;
    sheet.ontoggle = () => { if (sheet.open) consulted = true; };
    form.onsubmit = event => {
      event.preventDefault();
      const values = [...form.querySelectorAll('input')].map(field => field.valueAsNumber);
      const results = gradeExam(items, values);
      const missed = results.filter(r => !r.correct).map(r => r.item.id);
      const score = `${items.length - missed.length} / ${items.length}`;
      card.innerHTML = `<h2 id="question" tabindex="-1">${name} · ${score}</h2>
        <p>${consulted || sheet.open ? t('Formula sheet opened during this attempt.', '本次答题时查看过公式表。') : t('Formula sheet not opened during this attempt.', '本次答题时未查看公式表。')}</p>
        ${results.map(({ item, response, correct }, i) => `<section class="exam-item">
          <h3>${i + 1}. ${item.skill} · ${correct ? t('Correct', '正确') : t('Review', '需复习')}</h3>
          <p>${item.prompt}</p><p>${t('Your answer', '你的答案')}: ${response} ${item.unit}</p>
          <strong>${item.work} = ${item.value} ${item.unit}</strong></section>`).join('')}
        <div class="card-actions">${missed.length && !retry ? `<button class="btn btn-primary" id="exam-retry">${t('Retry missed skills with new numbers', '换数字重练错题')}</button>` : ''}
        <button class="btn btn-secondary" id="exam-done">${t('Back to study', '返回学习')}</button></div>`;
      const again = card.querySelector('#exam-retry');
      if (again) again.onclick = () => show(examQuestions(course, true).filter(q => missed.includes(q.id)), true);
      card.querySelector('#exam-done').onclick = () => dialog.close();
      card.querySelector('#question').focus();
    };
    if (!dialog.open) dialog.showModal();
    card.querySelector('#question').focus();
  }
  show(examQuestions(course), false);
}
