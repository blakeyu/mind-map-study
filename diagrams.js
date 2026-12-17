import { t } from './i18n.js';

// Original diagrams for the formula sheet, drawn as inline SVG so they scale,
// follow the theme and switch language. Labels are trusted plain text.

// Each arrow converts to or from moles. `blank` arrows can be hidden in the fill-in task.
// Answers are language-neutral so both languages share one check.
export const roadmapSteps = [
  { id: 'mass-in', from: ['Mass', '质量'], to: ['Moles', '物质的量'], answer: '÷ M' },
  { id: 'mass-out', from: ['Moles', '物质的量'], to: ['Mass', '质量'], answer: '× M' },
  { id: 'particles-in', from: ['Particles', '粒子数'], to: ['Moles', '物质的量'], answer: '÷ Nₐ' },
  { id: 'particles-out', from: ['Moles', '物质的量'], to: ['Particles', '粒子数'], answer: '× Nₐ' },
  { id: 'gas-in', from: ['Gas volume at STP', '标准状况下气体体积'], to: ['Moles', '物质的量'], answer: '÷ 22.4 L/mol' },
  { id: 'gas-out', from: ['Moles', '物质的量'], to: ['Gas volume at STP', '标准状况下气体体积'], answer: '× 22.4 L/mol' },
  { id: 'solution-in', from: ['Solution concentration', '溶液浓度'], to: ['Moles', '物质的量'], answer: '× V' },
  { id: 'solution-out', from: ['Moles', '物质的量'], to: ['Solution concentration', '溶液浓度'], answer: '÷ V' },
  { id: 'ratio', from: ['Moles of A', 'A 的物质的量'], to: ['Moles of B', 'B 的物质的量'], answer: '× b / a' }
];

const esc = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pair = text => esc(t(...text));
const marks = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨'];

// The label for one arrow: its operation, or a numbered blank in the fill-in task.
function label(id, x, y, anchor, blanks) {
  const index = roadmapSteps.findIndex(step => step.id === id);
  const text = blanks ? marks[index] : roadmapSteps[index].answer;
  return `<text class="op${blanks ? ' blank' : ''}" data-step="${id}" x="${x}" y="${y}" text-anchor="${anchor}">${esc(text)}</text>`;
}

function box(x, y, w, h, title, detail, kind = '') {
  return `<g class="node ${kind}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>
    <text x="${x + w / 2}" y="${y + 21}" text-anchor="middle" class="node-title">${pair(title)}</text>
    <text x="${x + w / 2}" y="${y + 40}" text-anchor="middle" class="node-detail">${esc(detail)}</text></g>`;
}

const arrow = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#roadmap-head)"/>`;

export function moleRoadmap({ blanks = false } = {}) {
  const heading = t('Mole roadmap', '物质的量换算路线图');
  const description = t(
    'Moles are in the centre. Mass to moles: divide by M; moles to mass: multiply by M. Particles: divide or multiply by Nₐ. Gas volume at STP: divide or multiply by 22.4 L/mol. Solution: moles = c × V, c = n ÷ V. To change substance, multiply moles of A by b / a from the balanced equation.',
    '物质的量位于中心。质量换算成物质的量：除以 M；反之乘以 M。粒子数：除以或乘以 Nₐ。标准状况下气体体积：除以或乘以 22.4 L/mol。溶液：n = c × V，c = n ÷ V。换算到另一种物质时，用配平方程式中的系数，A 的物质的量乘以 b / a。');
  return `<svg class="roadmap" viewBox="0 0 400 448" role="img" aria-labelledby="roadmap-title roadmap-desc">
    <title id="roadmap-title">${esc(heading)}</title>
    <desc id="roadmap-desc">${blanks ? esc(t('The operations on each arrow are replaced by numbered blanks.', '每个箭头上的运算换成了编号空格。')) : esc(description)}</desc>
    <defs><marker id="roadmap-head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z"/></marker></defs>
    ${box(140, 18, 120, 52, ['Particles', '粒子数'], 'N')}
    ${box(4, 144, 100, 52, ['Mass', '质量'], 'm (g)')}
    ${box(160, 144, 80, 52, ['Moles', '物质的量'], 'n (mol)', 'hub')}
    ${box(296, 144, 100, 52, ['Solution', '溶液'], 'c (mol/L), V (L)')}
    ${box(132, 270, 136, 52, ['Gas at STP', '标准状况气体'], 'V (L)')}
    <g class="arrows">
      ${arrow(188, 72, 188, 140)}${arrow(212, 140, 212, 72)}
      ${arrow(188, 266, 188, 200)}${arrow(212, 200, 212, 266)}
      ${arrow(106, 160, 156, 160)}${arrow(156, 182, 106, 182)}
      ${arrow(294, 160, 244, 160)}${arrow(244, 182, 294, 182)}
      ${arrow(150, 396, 246, 396)}
    </g>
    ${label('particles-in', 182, 112, 'end', blanks)}${label('particles-out', 218, 112, 'start', blanks)}
    ${label('gas-in', 182, 238, 'end', blanks)}${label('gas-out', 218, 238, 'start', blanks)}
    ${label('mass-in', 131, 153, 'middle', blanks)}${label('mass-out', 131, 202, 'middle', blanks)}
    ${label('solution-in', 269, 153, 'middle', blanks)}${label('solution-out', 269, 202, 'middle', blanks)}
    <text class="section" x="200" y="356" text-anchor="middle">${pair(['Change substance with the balanced equation aA → bB', '用配平方程式 aA → bB 换算到另一种物质'])}</text>
    ${box(54, 372, 92, 48, ['Moles of A', 'A 的物质的量'], 'n(A)', 'hub')}
    ${box(250, 372, 92, 48, ['Moles of B', 'B 的物质的量'], 'n(B)', 'hub')}
    ${label('ratio', 198, 388, 'middle', blanks)}
    <text class="note" x="200" y="440" text-anchor="middle">${pair(['a, b: coefficients in the balanced equation', 'a、b：配平方程式中的系数'])}</text>
  </svg>`;
}

// Fill-in task: choose the operation for each numbered arrow. Session only.
export function startRoadmapTask(container, onBack) {
  const options = [...new Set(roadmapSteps.map(step => step.answer))].sort();
  let firstTry = null;
  container.innerHTML = `<h2 id="question" tabindex="-1">${t('Fill in the mole roadmap', '填写物质的量换算路线图')}</h2>
    <p>${t('Choose the operation for each numbered arrow, then check.', '为每个编号箭头选择运算，然后核对。')}</p>
    <figure class="formula-diagram">${moleRoadmap({ blanks: true })}</figure>
    <form class="roadmap-task">
      ${roadmapSteps.map((step, i) => `<label>${marks[i]} ${pair(step.from)} → ${pair(step.to)}
        <select name="${step.id}" required><option value="">${t('Choose', '选择')}</option>
        ${options.map(option => `<option>${esc(option)}</option>`).join('')}</select></label>`).join('')}
      <p role="status" class="roadmap-status"></p>
      <div class="card-actions">
        <button class="btn btn-primary">${t('Check roadmap', '核对路线图')}</button>
        <button type="button" class="btn btn-secondary" id="roadmap-show" hidden>${t('Show answers', '查看答案')}</button>
        <button type="button" class="btn btn-secondary" id="roadmap-back">${t('Back to formula sheet', '返回公式表')}</button>
      </div>
    </form>`;
  const form = container.querySelector('form');
  const status = form.querySelector('.roadmap-status');
  const show = form.querySelector('#roadmap-show');

  // Put a chosen or revealed answer on the diagram, marked right or wrong.
  function mark(step, text, correct) {
    const node = container.querySelector(`.op[data-step="${step.id}"]`);
    node.textContent = text;
    node.classList.toggle('right', correct);
    node.classList.toggle('wrong', !correct);
  }

  form.onsubmit = event => {
    event.preventDefault();
    let right = 0;
    for (const step of roadmapSteps) {
      const select = form.elements[step.id];
      const correct = select.value === step.answer;
      if (correct) right++;
      select.setAttribute('aria-invalid', String(!correct));
      mark(step, correct ? step.answer : `${marks[roadmapSteps.indexOf(step)]} ✗`, correct);
    }
    firstTry ??= right;
    status.textContent = right === roadmapSteps.length
      ? t(`All ${right} correct. First try: ${firstTry} / ${roadmapSteps.length}.`, `全部 ${right} 个正确。首次核对：${firstTry} / ${roadmapSteps.length}。`)
      : t(`${right} / ${roadmapSteps.length} correct. Change the marked choices and check again.`, `答对 ${right} / ${roadmapSteps.length}。修改标记的选项后再次核对。`);
    show.hidden = right === roadmapSteps.length;
  };
  show.onclick = () => {
    for (const step of roadmapSteps) {
      form.elements[step.id].value = step.answer;
      form.elements[step.id].removeAttribute('aria-invalid');
      mark(step, step.answer, true);
    }
    status.textContent = t('Answers shown. Explain each arrow aloud before you go back.', '已显示答案。返回前请口头解释每个箭头。');
    show.hidden = true;
  };
  form.querySelector('#roadmap-back').onclick = onBack;
  form.querySelector('select').focus();
}
