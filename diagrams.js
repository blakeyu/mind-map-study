import { t } from './i18n.js';

// Shared kit for the formula-sheet diagrams in courses/<id>/diagrams.js: SVG helpers,
// rendering and the fill-in task. Diagrams are original inline SVG so they scale,
// follow the theme and switch language. Each has numbered steps (at most 9) that the
// fill-in task can hide. Labels are trusted plain text and are escaped.

export const esc = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const pair = text => esc(t(...text));
const marks = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨'];
// An answer is either language-neutral text or an [English, Chinese] pair; English is the key.
const key = answer => typeof answer === 'string' ? answer : answer[0];
const shown = answer => typeof answer === 'string' ? answer : t(...answer);

// One answer slot: its text, or a numbered blank in the fill-in task.
export function op(diagram, id, blanks) {
  const index = diagram.steps.findIndex(step => step.id === id);
  const text = blanks ? marks[index] : shown(diagram.steps[index].answer);
  return `<tspan class="op${blanks ? ' blank' : ''}" data-step="${id}">${esc(text)}</tspan>`;
}
export const text = (x, y, anchor, body, cls = '') => `<text x="${x}" y="${y}" text-anchor="${anchor}"${cls ? ` class="${cls}"` : ''}>${body}</text>`;
export const arrow = (d, x1, y1, x2, y2, cls = '') => `<line${cls ? ` class="${cls}"` : ''} x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#${d}-head)"/>`;

export function box(x, y, w, h, title, detail, kind = '') {
  return `<g class="node ${kind}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>
    ${text(x + w / 2, y + 21, 'middle', pair(title), 'node-title')}
    ${text(x + w / 2, y + 40, 'middle', esc(detail), 'node-detail')}</g>`;
}

// A beaker filled to a fraction of its height (dilution, mixing, electrochemical cells).
export const beaker = (x, y, w, h, fill) => `<g class="beaker">
  <rect class="liquid" x="${x + 2}" y="${y + h * (1 - fill)}" width="${w - 4}" height="${h * fill - 2}" rx="3"/>
  <path d="M${x} ${y}V${y + h - 4}Q${x} ${y + h} ${x + 4} ${y + h}H${x + w - 4}Q${x + w} ${y + h} ${x + w} ${y + h - 4}V${y}"/></g>`;

// The page and the fill-in task can show the same diagram at once, so the blank
// copy needs its own ids: otherwise aria-labelledby could read the page's answers.
export const svgId = (d, blanks) => blanks ? `${d.id}-blank` : d.id;

export function frame(d, viewBox, blanks, body) {
  const id = svgId(d, blanks);
  return `<svg class="diagram ${d.id}" viewBox="${viewBox}" role="img" aria-labelledby="${id}-title ${id}-desc">
    <title id="${id}-title">${pair(d.title)}</title>
    <desc id="${id}-desc">${blanks ? esc(t('Some labels are replaced by numbered blanks.', '部分标签换成了编号空格。')) : pair(d.description)}</desc>
    <defs><marker id="${id}-head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z"/></marker></defs>
    ${body}</svg>`;
}

export function renderDiagram(diagram, { blanks = false } = {}) {
  return diagram.render(blanks);
}

// A figure for the formula sheet, with a button that opens its fill-in task.
export function diagramFigure(diagram) {
  return `<figure class="formula-diagram">${renderDiagram(diagram)}
    <figcaption>${pair(diagram.caption)}</figcaption>
    <button type="button" class="btn btn-secondary btn-sm" data-diagram="${diagram.id}">${t('Fill in this diagram', '填写此图')}</button></figure>`;
}

export function answerChoices(diagram) {
  return [...new Set([...diagram.steps.map(step => step.answer), ...(diagram.distractors ?? [])].map(key))].sort();
}

// Fill-in task: choose the label for each numbered blank. Session only.
export function startDiagramTask(container, diagram, onBack) {
  const choices = answerChoices(diagram);
  const display = value => shown([...diagram.steps.map(step => step.answer), ...(diagram.distractors ?? [])].find(answer => key(answer) === value) ?? value);
  let firstTry = null;
  container.innerHTML = `<h2 id="question" tabindex="-1">${t('Fill in', '填写')}: ${pair(diagram.title)}</h2>
    <p>${t('Choose the label for each numbered blank, then check.', '为每个编号空格选择标签，然后核对。')}</p>
    <figure class="formula-diagram">${renderDiagram(diagram, { blanks: true })}</figure>
    <form class="diagram-task">
      ${diagram.steps.map((step, i) => `<label>${marks[i]} ${pair(step.prompt)}
        <select name="${step.id}" required><option value="">${t('Choose', '选择')}</option>
        ${choices.map(value => `<option value="${esc(value)}">${esc(display(value))}</option>`).join('')}</select></label>`).join('')}
      <p role="status" class="diagram-status"></p>
      <div class="card-actions">
        <button class="btn btn-primary">${t('Check', '核对')}</button>
        <button type="button" class="btn btn-secondary" id="diagram-show" hidden>${t('Show answers', '查看答案')}</button>
        <button type="button" class="btn btn-secondary" id="diagram-back">${t('Back to formula sheet', '返回公式表')}</button>
      </div>
    </form>`;
  const form = container.querySelector('form');
  const status = form.querySelector('.diagram-status');
  const show = form.querySelector('#diagram-show');

  // Put a chosen or revealed answer on the diagram, marked right or wrong (colour and ✗).
  function mark(step, label, correct) {
    const node = container.querySelector(`.op[data-step="${step.id}"]`);
    node.textContent = label;
    node.classList.toggle('right', correct);
    node.classList.toggle('wrong', !correct);
  }

  form.onsubmit = event => {
    event.preventDefault();
    let right = 0;
    diagram.steps.forEach((step, i) => {
      const select = form.elements[step.id];
      const correct = select.value === key(step.answer);
      if (correct) right++;
      select.setAttribute('aria-invalid', String(!correct));
      mark(step, correct ? shown(step.answer) : `${marks[i]} ✗`, correct);
    });
    const total = diagram.steps.length;
    firstTry ??= right;
    status.textContent = right === total
      ? t(`All ${right} correct. First try: ${firstTry} / ${total}.`, `全部 ${right} 个正确。首次核对：${firstTry} / ${total}。`)
      : t(`${right} / ${total} correct. Change the marked choices and check again.`, `答对 ${right} / ${total}。修改标记的选项后再次核对。`);
    show.hidden = right === total;
  };
  show.onclick = () => {
    for (const step of diagram.steps) {
      form.elements[step.id].value = key(step.answer);
      form.elements[step.id].removeAttribute('aria-invalid');
      mark(step, shown(step.answer), true);
    }
    status.textContent = t('Answers shown. Explain each label aloud before you go back.', '已显示答案。返回前请口头解释每个标签。');
    show.hidden = true;
  };
  form.querySelector('#diagram-back').onclick = onBack;
  form.querySelector('select').focus();
}
