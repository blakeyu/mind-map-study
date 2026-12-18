import { t, sheetName } from './i18n.js';
import { diagramFigure, startDiagramTask } from './diagrams.js';

// Formula sheet engine. Each course lists its formulas in courses/<id>/formulas.js,
// grouped by level as its curriculum review assigns them (see docs/):
// core = named by the curriculum, support = commonly taught alongside,
// extension = taught in the app but beyond the course content list.
// Headings use the course's short sheet name and its region code (BC, ...).
// Each level gives a heading and an intro for a course (its localized sheet name) and region code.
export const levels = {
  core: (course, region) => [t('Core {region} {course}', { course, region }), t('Named in the {region} {course} curriculum.', { course, region })],
  support: () => [t('Also useful'), t('Commonly taught alongside the core formulas.')],
  extension: course => [t('Beyond {course}', { course }), t('Taught in this app but not on the {course} content list. Check with your teacher.', { course })]
};

// One formula: id, level, the card id that teaches it, then [English, Chinese] pairs.
export const f = (id, level, point, name, formula, symbols, use, mistake) => ({ id, level, point, name, formula, symbols, use, mistake });


// Formula text uses < and >, so escape it before building HTML.
const esc = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pair = text => esc(t(text));

// Reference view: every formula grouped by level, with a link to its key point.
// A course's diagrams appear at the top (diagramTop) or after the formula they explain
// (diagramAfter: formula id → diagram id).
function sheet(course, pointTitle) {
  const after = course.diagramAfter ?? {};
  return Object.entries(levels).map(([level, text]) => {
    const group = course.formulas.filter(item => item.level === level);
    if (!group.length) return '';
    const [heading, intro] = text(sheetName(course), course.region.code);
    return `<section class="formula-group formula-${level}"><h3>${esc(heading)}</h3><p>${esc(intro)}</p>
      ${group.map(item => `<article class="formula-card">
        <h4>${pair(item.name)}</h4>
        <p class="formula-expression" lang="en">${esc(item.formula)}</p>
        <p>${pair(item.symbols)}</p>
        <p><strong>${t('Use when')}:</strong> ${pair(item.use)}</p>
        <p><strong>${t('Watch out')}:</strong> ${pair(item.mistake)}</p>
        <button type="button" class="btn btn-secondary btn-sm" data-point="${item.point}">${t('Study card')} · ${pointTitle(item.point)}</button>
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
      <h2 id="formula-heading" tabindex="-1">${t('Formula sheet')}</h2>
      <p>${t('Try to write each formula before you read it, then test yourself. Formulas are grouped by what the {region} course requires.', { region })}</p>
      <div class="card-actions formula-actions">
        <button type="button" class="btn btn-primary" data-test="core">${t('Test core formulas')}</button>
        <button type="button" class="btn btn-secondary" data-test="all">${t('Test all formulas')}</button>
        <button type="button" class="btn btn-secondary" id="print-formulas">${t('Print')}</button>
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
        card.innerHTML = `<h2 id="question" tabindex="-1">${t('Formula self-test')} · ${queue.length - missed.length} / ${queue.length}</h2>
          <p>${t('This session only. Ratings and reviews are unchanged.')}</p>
          <div class="card-actions">
            ${missed.length ? `<button type="button" class="btn btn-primary" id="formula-retry">${t('Retry missed formulas')} · ${missed.length}</button>` : ''}
            <button type="button" class="btn btn-secondary" id="formula-done">${t('Back to formulas')}</button>
          </div>`;
        if (missed.length) find('#formula-retry').onclick = () => quiz(missed);
        find('#formula-done').onclick = () => dialog.close();
        find('#question').focus();
        return;
      }
      card.innerHTML = `<small>${t('Formula self-test')} · ${index + 1} / ${queue.length}</small>
        <h2 id="question" tabindex="-1">${pair(item.name)}</h2>
        <p>${t('Use when')}: ${pair(item.use)}</p>
        <label class="formula-attempt">${t('Write the formula (not graded)')}
          <textarea rows="2" autocomplete="off" spellcheck="false"></textarea></label>
        <div class="card-actions"><button type="button" class="btn btn-primary">${t('Reveal formula')}</button></div>`;
      const attempt = find('textarea');
      find('.card-actions button').onclick = () => {
        const written = attempt.value.trim();
        attempt.closest('label').remove();
        const answer = document.createElement('div');
        answer.className = 'formula-answer';
        answer.innerHTML = `<p class="formula-expression" lang="en">${esc(item.formula)}</p><p>${pair(item.symbols)}</p>
          <p><strong>${t('Watch out')}:</strong> ${pair(item.mistake)}</p>`;
        if (written) {
          // Student text is shown with textContent, never parsed as HTML.
          const mine = document.createElement('p');
          mine.className = 'formula-mine';
          mine.textContent = `${t('You wrote')}: ${written}`;
          answer.prepend(mine);
        }
        find('.card-actions').before(answer);
        find('.card-actions').innerHTML = `<button type="button" class="btn btn-secondary" data-got="no">${t('Not yet')}</button>
          <button type="button" class="btn btn-primary" data-got="yes">${t('Got it')}</button>`;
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
