import { t } from './i18n.js';
import { diagramFigure, startDiagramTask } from './diagrams.js';

// Formula sheet engine. Each course lists its formulas in courses/<id>/formulas.js,
// grouped by level as its curriculum review assigns them (see docs/):
// core = named by the curriculum, support = commonly taught alongside,
// extension = taught in the app but beyond the course content list.
// Headings use the course's short sheet name and its region code (BC, ...).
export const levels = {
  core: ([en, zh], region) => [[`Core ${region} ${en}`, `${region} ${zh} 核心公式`], [`Named in the ${region} ${en} curriculum.`, `${region} ${zh} 课程明确要求。`]],
  support: () => [['Also useful', '常用补充公式'], ['Commonly taught alongside the core formulas.', '课堂上通常与核心公式一起学习。']],
  extension: ([en, zh]) => [[`Beyond ${en}`, `超出${zh}范围`], [`Taught in this app but not on the ${en} content list. Check with your teacher.`, `本应用涉及，但不在${zh}内容清单中。请向老师确认是否需要掌握。`]]
};

// One formula: id, level, the card id that teaches it, then [English, Chinese] pairs.
export const f = (id, level, point, name, formula, symbols, use, mistake) => ({ id, level, point, name, formula, symbols, use, mistake });


// Formula text uses < and >, so escape it before building HTML.
const esc = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pair = text => esc(t(...text));

// Reference view: every formula grouped by level, with a link to its key point.
// A course's diagrams appear at the top (diagramTop) or after the formula they explain
// (diagramAfter: formula id → diagram id).
function sheet(course, pointTitle) {
  const after = course.diagramAfter ?? {};
  return Object.entries(levels).map(([level, text]) => {
    const group = course.formulas.filter(item => item.level === level);
    if (!group.length) return '';
    const [heading, intro] = text(course.sheetName, course.region.code);
    return `<section class="formula-group formula-${level}"><h3>${pair(heading)}</h3><p>${pair(intro)}</p>
      ${group.map(item => `<article class="formula-card">
        <h4>${pair(item.name)}</h4>
        <p class="formula-expression" lang="en">${esc(item.formula)}</p>
        <p>${pair(item.symbols)}</p>
        <p><strong>${t('Use when', '何时使用')}:</strong> ${pair(item.use)}</p>
        <p><strong>${t('Watch out', '注意')}:</strong> ${pair(item.mistake)}</p>
        <button type="button" class="btn btn-secondary btn-sm" data-point="${item.point}">${t('Study card', '查看知识点')} · ${pointTitle(item.point)}</button>
      </article>${after[item.id] ? diagramFigure(course.diagrams[after[item.id]]) : ''}`).join('')}</section>`;
  }).join('');
}

// Full page in the Formulas tab. Self-tests and diagram tasks open in the shared
// practice dialog. Session-only: nothing here writes ratings or reviews.
export function renderFormulaPage(page, dialog, card, course, { pointTitle, openPoint }) {
  const items = course.formulas;
  const region = course.region.code;
  const find = selector => card.querySelector(selector);
  const open = () => { if (!dialog.open) dialog.showModal(); };

  page.innerHTML = `<div class="formula-page">
    <header class="formula-header">
      <h2 id="formula-heading" tabindex="-1">${t('Formula sheet', '公式表')}</h2>
      <p>${t(`Try to write each formula before you read it, then test yourself. Formulas are grouped by what the ${region} course requires.`, `先试着写出公式再看，然后自测。公式按 ${region} 课程要求分组。`)}</p>
      <div class="card-actions formula-actions">
        <button type="button" class="btn btn-primary" data-test="core">${t('Test core formulas', '自测核心公式')}</button>
        <button type="button" class="btn btn-secondary" data-test="all">${t('Test all formulas', '自测全部公式')}</button>
        <button type="button" class="btn btn-secondary" id="print-formulas">${t('Print', '打印')}</button>
      </div>
    </header>
    ${course.diagramTop ? diagramFigure(course.diagrams[course.diagramTop]) : ''}
    ${sheet(course, pointTitle)}
  </div>`;
  page.querySelectorAll('[data-test]').forEach(button => {
    button.onclick = () => { open(); quiz(button.dataset.test === 'core' ? items.filter(item => item.level === 'core') : items); };
  });
  page.querySelectorAll('[data-point]').forEach(button => {
    button.onclick = () => openPoint(button.dataset.point);
  });
  page.querySelectorAll('[data-diagram]').forEach(button => {
    button.onclick = () => { open(); startDiagramTask(card, course.diagrams[button.dataset.diagram], () => dialog.close()); };
  });
  // The print stylesheet prints the Formulas tab in full while it is selected.
  page.querySelector('#print-formulas').onclick = () => window.print();

  // Recall the formula from its name and cue, then compare and self-rate.
  function quiz(queue) {
    const missed = [];
    let index = 0;
    function next() {
      const item = queue[index];
      if (!item) {
        card.innerHTML = `<h2 id="question" tabindex="-1">${t('Formula self-test', '公式自测')} · ${queue.length - missed.length} / ${queue.length}</h2>
          <p>${t('This session only. Ratings and reviews are unchanged.', '仅限本次练习，不影响自评或复习安排。')}</p>
          <div class="card-actions">
            ${missed.length ? `<button type="button" class="btn btn-primary" id="formula-retry">${t('Retry missed formulas', '重练没记住的公式')} · ${missed.length}</button>` : ''}
            <button type="button" class="btn btn-secondary" id="formula-done">${t('Back to formulas', '返回公式表')}</button>
          </div>`;
        if (missed.length) find('#formula-retry').onclick = () => quiz(missed);
        find('#formula-done').onclick = () => dialog.close();
        find('#question').focus();
        return;
      }
      card.innerHTML = `<small>${t('Formula self-test', '公式自测')} · ${index + 1} / ${queue.length}</small>
        <h2 id="question" tabindex="-1">${pair(item.name)}</h2>
        <p>${t('Use when', '何时使用')}: ${pair(item.use)}</p>
        <label class="formula-attempt">${t('Write the formula (not graded)', '写出公式（不评分）')}
          <textarea rows="2" autocomplete="off" spellcheck="false"></textarea></label>
        <div class="card-actions"><button type="button" class="btn btn-primary">${t('Reveal formula', '查看公式')}</button></div>`;
      const attempt = find('textarea');
      find('.card-actions button').onclick = () => {
        const written = attempt.value.trim();
        attempt.closest('label').remove();
        const answer = document.createElement('div');
        answer.className = 'formula-answer';
        answer.innerHTML = `<p class="formula-expression" lang="en">${esc(item.formula)}</p><p>${pair(item.symbols)}</p>
          <p><strong>${t('Watch out', '注意')}:</strong> ${pair(item.mistake)}</p>`;
        if (written) {
          // Student text is shown with textContent, never parsed as HTML.
          const mine = document.createElement('p');
          mine.className = 'formula-mine';
          mine.textContent = `${t('You wrote', '你写的是')}: ${written}`;
          answer.prepend(mine);
        }
        find('.card-actions').before(answer);
        find('.card-actions').innerHTML = `<button type="button" class="btn btn-secondary" data-got="no">${t('Not yet', '还没记住')}</button>
          <button type="button" class="btn btn-primary" data-got="yes">${t('Got it', '记住了')}</button>`;
        card.querySelectorAll('[data-got]').forEach(button => button.onclick = () => {
          if (button.dataset.got === 'no') missed.push(item);
          index++;
          next();
        });
        find('[data-got="yes"]').focus();
      };
      attempt.focus();
    }
    next();
  }
}
