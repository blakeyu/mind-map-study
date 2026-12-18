import { t } from './i18n.js';

// Original diagrams for the formula sheet, drawn as inline SVG so they scale,
// follow the theme and switch language. Each diagram has numbered steps that the
// fill-in task can hide. Labels are trusted plain text and are escaped.

const esc = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pair = text => esc(t(...text));
const marks = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨'];
// An answer is either language-neutral text or an [English, Chinese] pair; English is the key.
const key = answer => typeof answer === 'string' ? answer : answer[0];
const shown = answer => typeof answer === 'string' ? answer : t(...answer);

// One answer slot: its text, or a numbered blank in the fill-in task.
function op(diagram, id, blanks) {
  const index = diagram.steps.findIndex(step => step.id === id);
  const text = blanks ? marks[index] : shown(diagram.steps[index].answer);
  return `<tspan class="op${blanks ? ' blank' : ''}" data-step="${id}">${esc(text)}</tspan>`;
}
const text = (x, y, anchor, body, cls = '') => `<text x="${x}" y="${y}" text-anchor="${anchor}"${cls ? ` class="${cls}"` : ''}>${body}</text>`;
const arrow = (d, x1, y1, x2, y2, cls = '') => `<line${cls ? ` class="${cls}"` : ''} x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#${d}-head)"/>`;

function box(x, y, w, h, title, detail, kind = '') {
  return `<g class="node ${kind}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>
    ${text(x + w / 2, y + 21, 'middle', pair(title), 'node-title')}
    ${text(x + w / 2, y + 40, 'middle', esc(detail), 'node-detail')}</g>`;
}

// The page and the fill-in task can show the same diagram at once, so the blank
// copy needs its own ids: otherwise aria-labelledby could read the page's answers.
const svgId = (d, blanks) => blanks ? `${d.id}-blank` : d.id;

function frame(d, viewBox, blanks, body) {
  const id = svgId(d, blanks);
  return `<svg class="diagram ${d.id}" viewBox="${viewBox}" role="img" aria-labelledby="${id}-title ${id}-desc">
    <title id="${id}-title">${pair(d.title)}</title>
    <desc id="${id}-desc">${blanks ? esc(t('Some labels are replaced by numbered blanks.', '部分标签换成了编号空格。')) : pair(d.description)}</desc>
    <defs><marker id="${id}-head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z"/></marker></defs>
    ${body}</svg>`;
}

// 1. Mole roadmap: every conversion goes through moles.
const roadmap = {
  id: 'roadmap',
  title: ['Mole roadmap', '物质的量换算路线图'],
  caption: ['Every mole calculation passes through n. Cover the arrows and say each operation before you look.', '所有物质的量计算都经过 n。遮住箭头，先说出每一步运算再看。'],
  description: ['Moles are in the centre. Mass to moles: divide by M; moles to mass: multiply by M. Particles: divide or multiply by Nₐ. Gas volume at STP: divide or multiply by 22.4 L/mol. Solution: moles = c × V, c = n ÷ V. To change substance, multiply moles of A by b / a from the balanced equation.',
    '物质的量位于中心。质量换算成物质的量：除以 M；反之乘以 M。粒子数：除以或乘以 Nₐ。标准状况下气体体积：除以或乘以 22.4 L/mol。溶液：n = c × V，c = n ÷ V。换算到另一种物质时，用配平方程式中的系数，A 的物质的量乘以 b / a。'],
  steps: [
    { id: 'mass-in', prompt: ['Mass → Moles', '质量 → 物质的量'], answer: '÷ M' },
    { id: 'mass-out', prompt: ['Moles → Mass', '物质的量 → 质量'], answer: '× M' },
    { id: 'particles-in', prompt: ['Particles → Moles', '粒子数 → 物质的量'], answer: '÷ Nₐ' },
    { id: 'particles-out', prompt: ['Moles → Particles', '物质的量 → 粒子数'], answer: '× Nₐ' },
    { id: 'gas-in', prompt: ['Gas volume at STP → Moles', '标准状况下气体体积 → 物质的量'], answer: '÷ 22.4 L/mol' },
    { id: 'gas-out', prompt: ['Moles → Gas volume at STP', '物质的量 → 标准状况下气体体积'], answer: '× 22.4 L/mol' },
    { id: 'solution-in', prompt: ['Solution concentration → Moles', '溶液浓度 → 物质的量'], answer: '× V' },
    { id: 'solution-out', prompt: ['Moles → Solution concentration', '物质的量 → 溶液浓度'], answer: '÷ V' },
    { id: 'ratio', prompt: ['Moles of A → Moles of B', 'A 的物质的量 → B 的物质的量'], answer: '× b / a' }
  ],
  render(blanks) {
    const o = id => op(this, id, blanks);
    return frame(this, '0 0 400 448', blanks, `
      ${box(140, 18, 120, 52, ['Particles', '粒子数'], 'N')}
      ${box(4, 144, 100, 52, ['Mass', '质量'], 'm (g)')}
      ${box(160, 144, 80, 52, ['Moles', '物质的量'], 'n (mol)', 'hub')}
      ${box(296, 144, 100, 52, ['Solution', '溶液'], 'c (mol/L), V (L)')}
      ${box(132, 270, 136, 52, ['Gas at STP', '标准状况气体'], 'V (L)')}
      <g class="arrows">
        ${arrow(svgId(this, blanks), 188, 72, 188, 140)}${arrow(svgId(this, blanks), 212, 140, 212, 72)}
        ${arrow(svgId(this, blanks), 188, 266, 188, 200)}${arrow(svgId(this, blanks), 212, 200, 212, 266)}
        ${arrow(svgId(this, blanks), 106, 160, 156, 160)}${arrow(svgId(this, blanks), 156, 182, 106, 182)}
        ${arrow(svgId(this, blanks), 294, 160, 244, 160)}${arrow(svgId(this, blanks), 244, 182, 294, 182)}
        ${arrow(svgId(this, blanks), 150, 396, 246, 396)}
      </g>
      ${text(182, 112, 'end', o('particles-in'))}${text(218, 112, 'start', o('particles-out'))}
      ${text(182, 238, 'end', o('gas-in'))}${text(218, 238, 'start', o('gas-out'))}
      ${text(131, 153, 'middle', o('mass-in'))}${text(131, 202, 'middle', o('mass-out'))}
      ${text(269, 153, 'middle', o('solution-in'))}${text(269, 202, 'middle', o('solution-out'))}
      ${text(200, 356, 'middle', pair(['Change substance with the balanced equation aA → bB', '用配平方程式 aA → bB 换算到另一种物质']), 'section')}
      ${box(54, 372, 92, 48, ['Moles of A', 'A 的物质的量'], 'n(A)', 'hub')}
      ${box(250, 372, 92, 48, ['Moles of B', 'B 的物质的量'], 'n(B)', 'hub')}
      ${text(198, 388, 'middle', o('ratio'))}
      ${text(200, 440, 'middle', pair(['a, b: coefficients in the balanced equation', 'a、b：配平方程式中的系数']), 'note')}`);
  }
};

// 2. Enthalpy diagrams: the sign of ΔH comes from products minus reactants.
const energy = {
  id: 'energy',
  title: ['Energy diagrams for ΔH', '焓变能量图'],
  caption: ['ΔH = H(products) − H(reactants). Products lower: heat released, ΔH negative. Products higher: heat absorbed, ΔH positive.', 'ΔH = H(生成物) − H(反应物)。生成物能量较低：放热，ΔH 为负；生成物能量较高：吸热，ΔH 为正。'],
  description: ['Two energy diagrams. Left, exothermic: products are lower than reactants, ΔH is negative. Right, endothermic: products are higher, ΔH is positive. In both, activation energy Ea is the rise from reactants to the peak.',
    '两幅能量图。左图为放热反应：生成物能量低于反应物，ΔH 为负。右图为吸热反应：生成物能量较高，ΔH 为正。两图中活化能 Ea 都是从反应物到峰顶的能量差。'],
  steps: [
    { id: 'left-type', prompt: ['Left graph: type of reaction', '左图：反应类型'], answer: ['Exothermic', '放热反应'] },
    { id: 'left-dh', prompt: ['Left graph: ΔH arrow', '左图：ΔH 箭头'], answer: 'ΔH < 0' },
    { id: 'left-ea', prompt: ['Left graph: rise to the peak', '左图：到峰顶的能量差'], answer: 'Ea' },
    { id: 'right-type', prompt: ['Right graph: type of reaction', '右图：反应类型'], answer: ['Endothermic', '吸热反应'] },
    { id: 'right-dh', prompt: ['Right graph: ΔH arrow', '右图：ΔH 箭头'], answer: 'ΔH > 0' },
    { id: 'right-ea', prompt: ['Right graph: rise to the peak', '右图：到峰顶的能量差'], answer: 'Ea' }
  ],
  render(blanks) {
    const o = id => op(this, id, blanks);
    const panel = (x, side, start, end) => {
      const peak = 52;
      return `<g class="panel">
        ${text(x + 105, 18, 'middle', o(`${side}-type`), 'section')}
        <path class="axis" d="M${x + 22} 34V226H${x + 196}"/>
        ${text(x + 14, 130, 'middle', pair(['Energy', '能量']), 'note vertical')}
        ${text(x + 110, 244, 'middle', pair(['Reaction progress', '反应进程']), 'note')}
        <path class="level" d="M${x + 30} ${start}H${x + 186}"/>
        <path class="curve" d="M${x + 30} ${start}H${x + 62}C${x + 84} ${start} ${x + 84} ${peak} ${x + 100} ${peak}C${x + 116} ${peak} ${x + 116} ${end} ${x + 138} ${end}H${x + 186}"/>
        ${text(x + 28, start + 16, 'start', pair(['Reactants', '反应物']), 'note')}
        ${text(x + 196, end > start ? end + 16 : end - 7, 'end', pair(['Products', '生成物']), 'note')}
        <g class="arrows">${arrow(svgId(this, blanks), x + 100, start - 2, x + 100, peak + 4)}${arrow(svgId(this, blanks), x + 150, start, x + 150, end + (end > start ? -3 : 3), 'dh')}</g>
        ${text(x + 94, start - 8, 'end', o(`${side}-ea`))}
        ${text(x + 156, (start + end) / 2 + 4, 'start', o(`${side}-dh`))}
        ${blanks ? '' : text(x + 110, 262, 'middle', pair(side === 'left' ? ['heat released', '放出热量'] : ['heat absorbed', '吸收热量']), 'note strong')}
      </g>`;
    };
    return frame(this, '0 0 420 270', blanks, panel(0, 'left', 110, 190) + panel(212, 'right', 190, 112));
  }
};

// 3. Dilution and mixing: moles of each ion stay the same, volume changes.
const beaker = (x, y, w, h, fill) => `<g class="beaker">
  <rect class="liquid" x="${x + 2}" y="${y + h * (1 - fill)}" width="${w - 4}" height="${h * fill - 2}" rx="3"/>
  <path d="M${x} ${y}V${y + h - 4}Q${x} ${y + h} ${x + 4} ${y + h}H${x + w - 4}Q${x + w} ${y + h} ${x + w} ${y + h - 4}V${y}"/></g>`;
const dots = (cls, points) => points.map(([x, y]) => `<circle class="ion ${cls}" cx="${x}" cy="${y}" r="4"/>`).join('');

const solutions = {
  id: 'solutions',
  title: ['Dilution and mixing', '稀释与混合'],
  caption: ['Adding water or another solution keeps the moles of each ion. Only the volume changes, so divide by the new total volume.', '加水或加入另一种溶液时，每种离子的物质的量不变，只有体积改变，所以要除以新的总体积。'],
  description: ['Top: 100 mL of 0.20 mol/L solution holds 0.020 mol of solute. Adding water to 200 mL keeps 0.020 mol, so the concentration halves to 0.10 mol/L. Bottom: 100 mL of 0.20 mol/L NaCl mixed with 100 mL of 0.10 mol/L CaCl₂ gives 200 mL with 0.10 mol/L Na⁺, 0.050 mol/L Ca²⁺ and 0.20 mol/L Cl⁻.',
    '上图：100 mL 0.20 mol/L 溶液含 0.020 mol 溶质。加水到 200 mL，溶质仍为 0.020 mol，浓度减半为 0.10 mol/L。下图：100 mL 0.20 mol/L NaCl 与 100 mL 0.10 mol/L CaCl₂ 混合，得到 200 mL 溶液，其中 Na⁺ 为 0.10 mol/L，Ca²⁺ 为 0.050 mol/L，Cl⁻ 为 0.20 mol/L。'],
  steps: [
    { id: 'dilute-n', prompt: ['Dilution: moles of solute after adding water', '稀释：加水后溶质的物质的量'], answer: '0.020 mol' },
    { id: 'dilute-c', prompt: ['Dilution: concentration after adding water', '稀释：加水后的浓度'], answer: '0.10 mol/L' },
    { id: 'mix-v', prompt: ['Mixing: total volume', '混合：总体积'], answer: '200 mL' },
    { id: 'mix-cl', prompt: ['Mixing: [Cl⁻]', '混合：[Cl⁻]'], answer: '0.20 mol/L' },
    { id: 'mix-na', prompt: ['Mixing: [Na⁺]', '混合：[Na⁺]'], answer: '0.10 mol/L' },
    { id: 'mix-ca', prompt: ['Mixing: [Ca²⁺]', '混合：[Ca²⁺]'], answer: '0.050 mol/L' }
  ],
  distractors: ['0.010 mol', '0.040 mol', '0.30 mol/L', '0.40 mol/L', '100 mL'],
  render(blanks) {
    const o = id => op(this, id, blanks);
    const solute = [[30, 98], [46, 108], [62, 96], [36, 112], [56, 112], [70, 106]];
    const spread = [[168, 64], [196, 80], [222, 66], [176, 98], [206, 104], [226, 92]];
    return frame(this, '0 0 400 344', blanks, `
      ${text(8, 18, 'start', pair(['Dilution: add water', '稀释：加水']), 'section')}
      ${beaker(20, 46, 64, 74, 0.45)}${dots('solute', solute)}
      <g class="arrows">${arrow(svgId(this, blanks), 98, 92, 146, 92)}</g>
      ${text(122, 84, 'middle', pair(['+ water', '+ 水']), 'note')}
      ${beaker(160, 46, 76, 74, 0.9)}${dots('solute', spread)}
      ${text(52, 138, 'middle', '100 mL', 'note')}${text(52, 152, 'middle', '0.20 mol/L', 'note')}${text(52, 166, 'middle', 'n = 0.020 mol', 'note')}
      ${text(198, 138, 'middle', '200 mL', 'note')}${text(198, 152, 'middle', `n = ${o('dilute-n')}`, 'note')}${text(198, 166, 'middle', `c = ${o('dilute-c')}`, 'note')}
      ${text(325, 90, 'middle', 'C₁V₁ = C₂V₂', 'formula')}
      ${text(325, 110, 'middle', pair(['V₂ = final volume', 'V₂ = 最终体积']), 'note')}
      ${text(8, 196, 'start', pair(['Mixing two solutions (no precipitate)', '两种溶液混合（无沉淀）']), 'section')}
      ${beaker(10, 212, 50, 54, 0.5)}${dots('na', [[22, 252], [46, 258]])}${dots('cl', [[32, 258], [50, 248]])}
      ${text(73, 246, 'middle', '+', 'section')}
      ${beaker(86, 212, 50, 54, 0.5)}${dots('ca', [[108, 252]])}${dots('cl', [[96, 256], [126, 254]])}
      <g class="arrows">${arrow(svgId(this, blanks), 146, 240, 178, 240)}</g>
      ${beaker(188, 206, 64, 62, 0.92)}${dots('na', [[200, 230], [238, 246]])}${dots('ca', [[218, 254]])}${dots('cl', [[206, 250], [228, 226], [242, 232], [198, 258]])}
      ${text(35, 284, 'middle', 'NaCl', 'note strong')}${text(35, 298, 'middle', '100 mL', 'note')}${text(35, 312, 'middle', '0.20 mol/L', 'note')}
      ${text(111, 284, 'middle', 'CaCl₂', 'note strong')}${text(111, 298, 'middle', '100 mL', 'note')}${text(111, 312, 'middle', '0.10 mol/L', 'note')}
      ${text(262, 220, 'start', `V = ${o('mix-v')}`, 'note')}
      ${text(262, 238, 'start', `[Cl⁻] = ${o('mix-cl')}`, 'note')}
      ${text(262, 256, 'start', `[Na⁺] = ${o('mix-na')}`, 'note')}
      ${text(262, 274, 'start', `[Ca²⁺] = ${o('mix-ca')}`, 'note')}
      <g class="legend">${dots('na', [[266, 298]])}${text(274, 302, 'start', 'Na⁺', 'note')}${dots('ca', [[306, 298]])}${text(314, 302, 'start', 'Ca²⁺', 'note')}${dots('cl', [[352, 298]])}${text(360, 302, 'start', 'Cl⁻', 'note')}</g>
      ${text(200, 336, 'middle', pair(['[ion] = total moles of that ion ÷ (V₁ + V₂)', '[离子] = 该离子总物质的量 ÷ (V₁ + V₂)']), 'note')}`);
  }
};

// 4. Motion graph (Physics): on a velocity–time graph, slope is acceleration and
// signed area is displacement. Numbers: 0 → 6.0 m/s in 3.0 s, then 6.0 m/s for 2.0 s.
const motion = {
  id: 'motion',
  title: ['Velocity–time graph', '速度–时间图'],
  caption: ['On a v–t graph the slope gives acceleration and the area under the line gives displacement. Split the area into simple shapes.', 'v–t 图中，斜率表示加速度，图线下的面积表示位移。把面积分成简单的图形来计算。'],
  description: ['A velocity–time graph. From 0 to 3.0 s the velocity rises steadily from 0 to 6.0 m/s: slope 2.0 m/s², triangle area 9.0 m. From 3.0 to 5.0 s the velocity stays at 6.0 m/s: slope 0, rectangle area 12 m. Total displacement 21 m.',
    '速度–时间图。0 到 3.0 s 内速度从 0 均匀增加到 6.0 m/s：斜率 2.0 m/s²，三角形面积 9.0 m。3.0 s 到 5.0 s 内速度保持 6.0 m/s：斜率为 0，矩形面积 12 m。总位移 21 m。'],
  steps: [
    { id: 'slope-a', prompt: ['0–3.0 s: acceleration (slope)', '0–3.0 s：加速度（斜率）'], answer: '2.0 m/s²' },
    { id: 'slope-b', prompt: ['3.0–5.0 s: acceleration (slope)', '3.0–5.0 s：加速度（斜率）'], answer: '0 m/s²' },
    { id: 'area-a', prompt: ['0–3.0 s: displacement (triangle area)', '0–3.0 s：位移（三角形面积）'], answer: '9.0 m' },
    { id: 'area-b', prompt: ['3.0–5.0 s: displacement (rectangle area)', '3.0–5.0 s：位移（矩形面积）'], answer: '12 m' },
    { id: 'total', prompt: ['Total displacement, 0–5.0 s', '0–5.0 s 的总位移'], answer: '21 m' },
    { id: 'slope-means', prompt: ['The slope of a v–t graph gives…', 'v–t 图的斜率表示……'], answer: ['acceleration', '加速度'] },
    { id: 'area-means', prompt: ['The area under a v–t graph gives…', 'v–t 图下的面积表示……'], answer: ['displacement', '位移'] }
  ],
  distractors: ['3.0 m/s²', '18 m', '30 m', ['velocity', '速度'], ['work', '功']],
  render(blanks) {
    const o = id => op(this, id, blanks);
    const x = time => 56 + time * 50, y = speed => 220 - speed * 20;
    const ticks = [0, 1, 2, 3, 4, 5, 6].map(time => `<path class="grid" d="M${x(time)} ${y(0)}V${y(8)}"/>${text(x(time), y(0) + 16, 'middle', String(time), 'note')}`).join('')
      + [2, 4, 6, 8].map(speed => `<path class="grid" d="M${x(0)} ${y(speed)}H${x(6)}"/>${text(x(0) - 8, y(speed) + 4, 'end', String(speed), 'note')}`).join('');
    return frame(this, '0 0 420 330', blanks, `
      ${ticks}
      <path class="area a" d="M${x(0)} ${y(0)}L${x(3)} ${y(6)}V${y(0)}z"/>
      <path class="area b" d="M${x(3)} ${y(0)}V${y(6)}H${x(5)}V${y(0)}z"/>
      <path class="axis" d="M${x(0)} ${y(8.6)}V${y(0)}H${x(6.4)}"/>
      <path class="curve" d="M${x(0)} ${y(0)}L${x(3)} ${y(6)}H${x(5)}"/>
      ${text(x(0), y(8.6) - 8, 'middle', 'v (m/s)', 'note strong')}
      ${text(x(6.4) + 6, y(0) + 4, 'start', 't (s)', 'note strong')}
      ${text(x(0.2), y(6.6), 'start', `a = ${o('slope-a')}`, 'note')}
      ${text(x(4), y(6) - 10, 'middle', `a = ${o('slope-b')}`, 'note')}
      ${text(x(2.15), y(1.3), 'middle', o('area-a'))}
      ${text(x(4), y(3), 'middle', o('area-b'))}
      ${text(16, 270, 'start', `${pair(['Slope of a v–t graph', 'v–t 图的斜率'])} = ${o('slope-means')}`, 'note')}
      ${text(16, 292, 'start', `${pair(['Area under a v–t graph', 'v–t 图下的面积'])} = ${o('area-means')}`, 'note')}
      ${text(16, 314, 'start', `${pair(['Total displacement, 0–5.0 s', '0–5.0 s 的总位移'])} = ${o('total')}`, 'note')}`);
  }
};

// 5. Free-body diagram on a ramp (Physics): a block at rest or sliding on a 30° slope.
const incline = {
  id: 'incline',
  title: ['Forces on a ramp', '斜面上的受力'],
  caption: ['Tilt the axes to the slope. Gravity splits into mg sin θ down the slope and mg cos θ into the ramp; the normal force balances only mg cos θ.', '把坐标轴转到与斜面平行。重力分解为沿斜面向下的 mg sin θ 和垂直压向斜面的 mg cos θ；支持力只与 mg cos θ 平衡。'],
  description: ['A block on a ramp at angle θ. Gravity mg points straight down. The normal force N points out of the surface, perpendicular to it. Friction F_f points up the slope. Dashed components of gravity: mg sin θ down the slope and mg cos θ into the ramp. Perpendicular to the slope N = mg cos θ; along the slope ma = mg sin θ − F_f.',
    '斜面倾角为 θ，上面有一个木块。重力 mg 竖直向下。支持力 N 垂直于斜面向外。摩擦力 F_f 沿斜面向上。虚线为重力的分量：沿斜面向下的 mg sin θ 和垂直压向斜面的 mg cos θ。垂直斜面方向 N = mg cos θ；沿斜面方向 ma = mg sin θ − F_f。'],
  steps: [
    { id: 'gravity', prompt: ['Arrow straight down', '竖直向下的箭头'], answer: 'F_g = mg' },
    { id: 'normal', prompt: ['Arrow out of the surface', '垂直斜面向外的箭头'], answer: 'N' },
    { id: 'friction', prompt: ['Arrow up the slope', '沿斜面向上的箭头'], answer: 'F_f' },
    { id: 'parallel', prompt: ['Dashed: component down the slope', '虚线：沿斜面向下的分量'], answer: 'mg sin θ' },
    { id: 'perpendicular', prompt: ['Dashed: component into the ramp', '虚线：垂直压向斜面的分量'], answer: 'mg cos θ' },
    { id: 'balance', prompt: ['Perpendicular to the slope', '垂直斜面方向'], answer: 'N = mg cos θ' },
    { id: 'net', prompt: ['Along the slope (down positive)', '沿斜面方向（向下为正）'], answer: 'ma = mg sin θ − F_f' }
  ],
  distractors: ['mg tan θ', 'N = mg', 'ma = mg − F_f'],
  render(blanks) {
    const o = id => op(this, id, blanks);
    const id = svgId(this, blanks);
    // Slope rises to the right at 30°: u points up the slope, n out of the surface.
    const [ux, uy, nx, ny] = [0.866, -0.5, -0.5, -0.866];
    const [cx, cy] = [40 + 170 * ux + 20 * nx, 250 + 170 * uy + 20 * ny];
    const to = (dx, dy) => [cx + dx, cy + dy].map(v => Math.round(v));
    const [gx, gy] = to(0, 96), [nX, nY] = to(80 * nx, 80 * ny), [fx, fy] = to(80 * ux, 80 * uy);
    const [px, py] = to(-48 * ux, -48 * uy), [qx, qy] = to(-83 * nx, -83 * ny);
    return frame(this, '0 0 400 340', blanks, `
      <path class="ramp" d="M40 250H340V77z"/>
      <path class="axis" d="M86 250A46 46 0 0 0 80 227"/>${text(92, 242, 'start', 'θ', 'note strong')}
      <rect class="block" x="${Math.round(cx - 26)}" y="${Math.round(cy - 18)}" width="52" height="36" rx="3" transform="rotate(-30 ${Math.round(cx)} ${Math.round(cy)})"/>
      <g class="arrows comp">${arrow(id, Math.round(cx), Math.round(cy), px, py)}${arrow(id, Math.round(cx), Math.round(cy), qx, qy)}</g>
      <g class="arrows force">${arrow(id, Math.round(cx), Math.round(cy), gx, gy)}${arrow(id, Math.round(cx), Math.round(cy), nX, nY)}${arrow(id, Math.round(cx), Math.round(cy), fx, fy)}</g>
      ${text(gx + 8, gy - 2, 'start', o('gravity'))}
      ${text(nX - 6, nY - 2, 'end', o('normal'))}
      ${text(fx + 6, fy - 2, 'start', o('friction'))}
      ${text(px - 6, py + 12, 'end', o('parallel'))}
      ${text(qx + 10, qy - 4, 'start', o('perpendicular'))}
      ${text(200, 284, 'middle', pair(['θ = ramp angle · F_f opposes sliding', 'θ = 斜面倾角 · F_f 阻碍滑动']), 'note')}
      ${text(16, 308, 'start', `${pair(['Perpendicular to the slope', '垂直斜面方向'])}: ${o('balance')}`, 'note')}
      ${text(16, 330, 'start', `${pair(['Along the slope', '沿斜面方向'])}: ${o('net')}`, 'note')}`);
  }
};

// 6. Series and parallel circuits (Physics): the numbers match the series and parallel cards.
const zigzag = (x, y, length, vertical) => {
  const step = length / 8;
  const points = Array.from({ length: 9 }, (_, i) => {
    const offset = i === 0 || i === 8 ? 0 : (i % 2 ? -6 : 6);
    return vertical ? `${x + offset} ${y + i * step}` : `${x + i * step} ${y + offset}`;
  });
  return `<path class="resistor" d="M${points.join('L')}"/>`;
};
const cell = (x, y) => `<path class="cell" d="M${x - 12} ${y - 4}H${x + 12}M${x - 6} ${y + 4}H${x + 6}"/>`;

const circuits = {
  id: 'circuits',
  title: ['Series and parallel circuits', '串联与并联电路'],
  caption: ['Series: one current, voltages add. Parallel: one voltage, currents add. Find the total resistance first, then use V = IR for each part.', '串联：电流相同，电压相加。并联：电压相同，电流相加。先求总电阻，再对每个部分用 V = IR。'],
  description: ['Left: a 12 V source with 2.0 Ω and 4.0 Ω in series. Total resistance 6.0 Ω, current 2.0 A, voltage drops 4.0 V and 8.0 V. Right: a 12 V source with 6.0 Ω and 3.0 Ω in parallel. Branch currents 2.0 A and 4.0 A, total current 6.0 A, equivalent resistance 2.0 Ω.',
    '左图：12 V 电源与 2.0 Ω、4.0 Ω 串联。总电阻 6.0 Ω，电流 2.0 A，电压降分别为 4.0 V 和 8.0 V。右图：12 V 电源与 6.0 Ω、3.0 Ω 并联。支路电流分别为 2.0 A 和 4.0 A，总电流 6.0 A，等效电阻 2.0 Ω。'],
  steps: [
    { id: 's-r', prompt: ['Series: total resistance', '串联：总电阻'], answer: '6.0 Ω' },
    { id: 's-i', prompt: ['Series: current', '串联：电流'], answer: '2.0 A' },
    { id: 's-v1', prompt: ['Series: voltage across 2.0 Ω', '串联：2.0 Ω 两端电压'], answer: '4.0 V' },
    { id: 's-v2', prompt: ['Series: voltage across 4.0 Ω', '串联：4.0 Ω 两端电压'], answer: '8.0 V' },
    { id: 'p-i1', prompt: ['Parallel: current in 6.0 Ω', '并联：6.0 Ω 中的电流'], answer: '2.0 A' },
    { id: 'p-i2', prompt: ['Parallel: current in 3.0 Ω', '并联：3.0 Ω 中的电流'], answer: '4.0 A' },
    { id: 'p-i', prompt: ['Parallel: total current', '并联：总电流'], answer: '6.0 A' },
    { id: 'p-r', prompt: ['Parallel: equivalent resistance', '并联：等效电阻'], answer: '2.0 Ω' }
  ],
  distractors: ['9.0 Ω', '3.0 A', '12 V', '0.50 A'],
  render(blanks) {
    const o = id => op(this, id, blanks);
    return frame(this, '0 0 430 344', blanks, `
      ${text(105, 18, 'middle', pair(['Series', '串联']), 'section')}
      <path class="wire" d="M30 92V44H52M92 44H116M156 44H180V176H30V108"/>
      ${zigzag(52, 44, 40)}${zigzag(116, 44, 40)}${cell(30, 100)}
      ${text(72, 34, 'middle', '2.0 Ω', 'note strong')}${text(136, 34, 'middle', '4.0 Ω', 'note strong')}
      ${text(42, 104, 'start', '12 V', 'note strong')}
      <g class="arrows">${arrow(svgId(this, blanks), 120, 176, 90, 176)}</g>${text(105, 194, 'middle', 'I', 'note strong')}
      ${text(12, 224, 'start', `R = 2.0 + 4.0 = ${o('s-r')}`, 'note')}
      ${text(12, 246, 'start', `I = V / R = ${o('s-i')}`, 'note')}
      ${text(12, 268, 'start', `V₁ (2.0 Ω) = ${o('s-v1')}`, 'note')}
      ${text(12, 290, 'start', `V₂ (4.0 Ω) = ${o('s-v2')}`, 'note')}
      ${text(315, 18, 'middle', pair(['Parallel', '并联']), 'section')}
      <path class="wire" d="M232 92V44H372V80M372 140V176H232V108M304 44V80M304 140V176"/>
      ${zigzag(304, 80, 60, true)}${zigzag(372, 80, 60, true)}${cell(232, 100)}
      ${text(314, 114, 'start', '6.0 Ω', 'note strong')}${text(382, 114, 'start', '3.0 Ω', 'note strong')}
      ${text(244, 104, 'start', '12 V', 'note strong')}
      <g class="arrows">${arrow(svgId(this, blanks), 296, 176, 262, 176)}</g>${text(279, 194, 'middle', 'I', 'note strong')}
      ${text(216, 224, 'start', `I₁ (6.0 Ω) = ${o('p-i1')}`, 'note')}
      ${text(216, 246, 'start', `I₂ (3.0 Ω) = ${o('p-i2')}`, 'note')}
      ${text(216, 268, 'start', `I = I₁ + I₂ = ${o('p-i')}`, 'note')}
      ${text(216, 290, 'start', `R = V / I = ${o('p-r')}`, 'note')}
      ${text(215, 318, 'middle', pair(['Kirchhoff: voltage changes around a loop sum to zero;', '基尔霍夫：沿回路的电压变化之和为零；']), 'note')}
      ${text(215, 336, 'middle', pair(['current into a junction equals current out.', '流入节点的电流等于流出的电流。']), 'note')}`);
  }
};

// Chemistry 12: 7. Potential energy diagram with a catalysed path (card pe-diagram:
// reactants 50 kJ, activated complex 120 kJ, products 20 kJ; the catalyst lowers the peak to 80 kJ).
const pe = value => 230 - value * 1.4;
const catalysis = {
  id: 'catalysis',
  title: ['Potential energy diagram with a catalyst', '含催化剂的势能图'],
  caption: ['Measure Ea from the reactants up to the peak and ΔH from reactants to products. A catalyst lowers the peak but leaves ΔH unchanged.', 'Ea 从反应物量到峰顶，ΔH 从反应物量到生成物。催化剂降低峰顶，但 ΔH 不变。'],
  description: ['Potential energy against reaction progress. Reactants at 50 kJ, the activated complex at 120 kJ and products at 20 kJ: an exothermic reaction. Ea = 70 kJ, ΔH = −30 kJ and the reverse activation energy is 100 kJ. A dashed catalysed path peaks at 80 kJ, so its Ea is 30 kJ.',
    '势能随反应进程变化。反应物为 50 kJ，活化络合物为 120 kJ，生成物为 20 kJ：放热反应。Ea = 70 kJ，ΔH = −30 kJ，逆反应活化能为 100 kJ。虚线表示催化途径，峰顶为 80 kJ，其 Ea 为 30 kJ。'],
  steps: [
    { id: 'type', prompt: ['Type of reaction', '反应类型'], answer: ['Exothermic', '放热反应'] },
    { id: 'peak', prompt: ['Top of the solid curve', '实线的峰顶'], answer: ['Activated complex', '活化络合物'] },
    { id: 'cat', prompt: ['Dashed curve', '虚线'], answer: ['Catalysed path', '催化途径'] },
    { id: 'ea', prompt: ['Activation energy', '活化能'], answer: '70 kJ' },
    { id: 'dh', prompt: ['Enthalpy change', '焓变'], answer: '−30 kJ' },
    { id: 'ea-rev', prompt: ['Reverse activation energy', '逆反应活化能'], answer: '100 kJ' },
    { id: 'ea-cat', prompt: ['Activation energy with the catalyst', '加入催化剂后的活化能'], answer: '30 kJ' }
  ],
  distractors: ['+30 kJ', '50 kJ', '120 kJ', ['Endothermic', '吸热反应'], ['Intermediate', '中间体']],
  render(blanks) {
    const o = id => op(this, id, blanks);
    const d = svgId(this, blanks);
    const [r, top, cat, p] = [pe(50), pe(120), pe(80), pe(20)];
    const tick = value => `<path class="grid" d="M46 ${pe(value)}H52"/>${text(42, pe(value) + 4, 'end', String(value), 'note')}`;
    return frame(this, '0 0 460 320', blanks, `
      ${text(250, 16, 'middle', o('type'), 'section')}
      <path class="axis" d="M50 26V230H450"/>
      ${text(16, 130, 'middle', pair(['PE (kJ)', '势能 (kJ)']), 'note vertical')}
      ${text(250, 248, 'middle', pair(['Reaction progress', '反应进程']), 'note')}
      ${[0, 20, 50, 80, 120].map(tick).join('')}
      <path class="level" d="M60 ${r}H440M90 ${top}H400M150 ${cat}H270"/>
      <path class="curve" d="M60 ${r}H180C215 ${r} 235 ${top} 270 ${top}C305 ${top} 325 ${p} 360 ${p}H440"/>
      <path class="curve cat" d="M180 ${r}C215 ${r} 235 ${cat} 270 ${cat}C305 ${cat} 325 ${p} 360 ${p}"/>
      ${text(270, top - 10, 'middle', o('peak'))}
      <path class="curve cat" d="M62 36H90"/>${text(96, 40, 'start', o('cat'))}
      ${text(62, r + 16, 'start', pair(['Reactants', '反应物']), 'note')}
      ${text(440, p + 16, 'end', pair(['Products', '生成物']), 'note')}
      <g class="arrows">${arrow(d, 90, r, 90, top + 3)}${arrow(d, 150, r, 150, cat + 3)}${arrow(d, 395, p, 395, top + 3)}${arrow(d, 430, r, 430, p - 3, 'dh')}</g>
      ${text(96, 110, 'start', 'Ea', 'note strong')}
      ${text(156, 146, 'start', 'Ea(cat)', 'note strong')}
      ${text(389, 120, 'end', 'Ea(rev)', 'note strong')}
      ${text(424, 186, 'end', 'ΔH', 'note strong')}
      ${text(12, 274, 'start', `Ea = 120 − 50 = ${o('ea')}`, 'note')}
      ${text(12, 298, 'start', `ΔH = 20 − 50 = ${o('dh')}`, 'note')}
      ${text(240, 274, 'start', `Ea(rev) = Ea − ΔH = ${o('ea-rev')}`, 'note')}
      ${text(240, 298, 'start', `Ea(cat) = 80 − 50 = ${o('ea-cat')}`, 'note')}`);
  }
};

// 8. Titration curve: 25.0 mL of 0.10 mol/L CH₃COOH with 0.10 mol/L NaOH (Ka = 1.8 × 10⁻⁵).
export function titrationPH(volume) {
  const pKa = -Math.log10(1.8e-5);
  if (volume === 0) return -Math.log10(Math.sqrt(1.8e-5 * 0.10));
  if (volume < 25) return pKa + Math.log10(volume / (25 - volume));
  if (volume === 25) return 14 + Math.log10(Math.sqrt(1e-14 / 1.8e-5 * 0.0025 / 0.050));
  return 14 + Math.log10(0.10 * (volume - 25) / (25 + volume));
}
const tx = volume => 50 + volume * 7.6;
const ty = pH => 240 - pH * 15;
const titration = {
  id: 'titration',
  title: ['Titration curve: weak acid with strong base', '滴定曲线：强碱滴定弱酸'],
  caption: ['At half-equivalence pH = pKa. The equivalence point of a weak acid with a strong base is above pH 7, so choose an indicator that changes colour there.', '半中和点时 pH = pKa。强碱滴定弱酸的化学计量点 pH 大于 7，所以要选择在该处变色的指示剂。'],
  description: ['pH against volume of 0.10 mol/L NaOH added to 25.0 mL of 0.10 mol/L acetic acid. The pH starts at 2.87 and rises slowly through the buffer region. At 12.5 mL, half-equivalence, pH = pKa = 4.74. At 25.0 mL, the equivalence point, pH = 8.72, inside the phenolphthalein range of 8.2 to 10.0. Then the pH levels off near 12.5.',
    '向 25.0 mL 0.10 mol/L 醋酸中加入 0.10 mol/L NaOH 时 pH 随体积的变化。pH 从 2.87 开始，在缓冲区缓慢上升。加入 12.5 mL（半中和点）时 pH = pKa = 4.74。加入 25.0 mL（化学计量点）时 pH = 8.72，位于酚酞的变色范围 8.2 至 10.0 之内。之后 pH 在 12.5 左右趋于平缓。'],
  steps: [
    { id: 'start', prompt: ['Starting pH', '起始 pH'], answer: '2.87' },
    { id: 'buffer', prompt: ['Flat region before equivalence', '化学计量点前的平缓区域'], answer: ['Buffer region', '缓冲区'] },
    { id: 'half', prompt: ['Half-equivalence volume', '半中和点体积'], answer: '12.5 mL' },
    { id: 'pka', prompt: ['pH at half-equivalence (pKa)', '半中和点的 pH（pKa）'], answer: '4.74' },
    { id: 'eq-v', prompt: ['Equivalence volume', '化学计量点体积'], answer: '25.0 mL' },
    { id: 'eq-ph', prompt: ['pH at the equivalence point', '化学计量点的 pH'], answer: '8.72' },
    { id: 'indicator', prompt: ['Indicator whose range is shaded', '阴影所示变色范围的指示剂'], answer: ['Phenolphthalein', '酚酞'] }
  ],
  distractors: ['7.00', '1.00', '50.0 mL', ['Methyl orange', '甲基橙'], ['Equivalence point', '化学计量点']],
  render(blanks) {
    const o = id => op(this, id, blanks);
    const volumes = [0, ...Array.from({ length: 48 }, (_, i) => (i + 1) / 2), 24.6, 24.8, 24.9, 25, 25.1, 25.2, 25.4,
      ...Array.from({ length: 49 }, (_, i) => 25.5 + i / 2)];
    const curve = volumes.map((volume, i) => `${i ? 'L' : 'M'}${tx(volume).toFixed(1)} ${ty(titrationPH(volume)).toFixed(1)}`).join('');
    const [half, eq] = [[tx(12.5), ty(titrationPH(12.5))], [tx(25), ty(titrationPH(25))]];
    const tick = pH => `<path class="grid" d="M46 ${ty(pH)}H52"/>${text(42, ty(pH) + 4, 'end', String(pH), 'note')}`;
    const vtick = volume => `<path class="grid" d="M${tx(volume)} 240V246"/>${text(tx(volume), 258, 'middle', String(volume), 'note')}`;
    return frame(this, '0 0 460 320', blanks, `
      <rect class="area b" x="52" y="${ty(10)}" width="386" height="${ty(8.2) - ty(10)}"/>
      ${text(436, ty(8.2) - 6, 'end', o('indicator'))}
      <path class="axis" d="M50 24V240H440"/>
      ${text(16, 132, 'middle', 'pH', 'note vertical')}
      ${text(245, 276, 'middle', pair(['Volume of NaOH added (mL)', '加入 NaOH 的体积 (mL)']), 'note')}
      ${[0, 7, 14].map(tick).join('')}${[0, 10, 20, 30, 40, 50].map(vtick).join('')}
      <path class="level" d="M52 ${ty(7)}H438M${half[0]} ${half[1]}V240M50 ${half[1]}H${half[0]}M${eq[0]} ${eq[1]}V240M50 ${eq[1]}H${eq[0]}"/>
      <path class="curve" d="${curve}"/>
      <circle class="point" cx="${half[0]}" cy="${half[1]}" r="4"/><circle class="point" cx="${eq[0]}" cy="${eq[1]}" r="4"/>
      ${text(half[0], half[1] - 22, 'middle', o('buffer'))}
      ${text(60, ty(titrationPH(0)) + 20, 'start', `${pair(['start pH', '起始 pH'])} ${o('start')}`, 'note')}
      ${text(56, half[1] - 6, 'start', `pKa = ${o('pka')}`, 'note')}
      ${text(eq[0] + 8, eq[1] + 22, 'start', `pH ${o('eq-ph')}`, 'note')}
      ${text(half[0], 296, 'middle', `${pair(['half', '半中和'])} ${o('half')}`, 'note')}
      ${text(eq[0] + 30, 296, 'middle', `${pair(['equivalence', '计量点'])} ${o('eq-v')}`, 'note')}
      ${text(230, 316, 'middle', pair(['25.0 mL of 0.10 mol/L CH₃COOH titrated with 0.10 mol/L NaOH', '用 0.10 mol/L NaOH 滴定 25.0 mL 0.10 mol/L CH₃COOH']), 'note')}`);
  }
};

// 9. Zn–Cu electrochemical cell (card cell-voltage: 0.34 − (−0.76) = 1.10 V).
const galvanic = {
  id: 'galvanic',
  title: ['Electrochemical cell', '原电池'],
  caption: ['Oxidation at the anode, reduction at the cathode. Electrons flow through the wire from anode to cathode; ions move through the salt bridge.', '阳极发生氧化，阴极发生还原。电子经导线从阳极流向阴极；离子经盐桥移动。'],
  description: ['A zinc electrode in Zn²⁺ solution and a copper electrode in Cu²⁺ solution, joined by a wire through a voltmeter and by a salt bridge. Zinc is the anode (−): Zn → Zn²⁺ + 2e⁻, so it loses mass. Copper is the cathode (+): Cu²⁺ + 2e⁻ → Cu, so it gains mass. Electrons flow from Zn to Cu through the wire. E°cell = 0.34 − (−0.76) = 1.10 V.',
    '锌电极插在 Zn²⁺ 溶液中，铜电极插在 Cu²⁺ 溶液中，两者通过连接电压表的导线和盐桥相连。锌为阳极（−）：Zn → Zn²⁺ + 2e⁻，质量减少。铜为阴极（+）：Cu²⁺ + 2e⁻ → Cu，质量增加。电子经导线从 Zn 流向 Cu。E°电池 = 0.34 − (−0.76) = 1.10 V。'],
  steps: [
    { id: 'anode', prompt: ['Zinc electrode', '锌电极'], answer: ['Anode (−)', '阳极（−）'] },
    { id: 'cathode', prompt: ['Copper electrode', '铜电极'], answer: ['Cathode (+)', '阴极（+）'] },
    { id: 'ox', prompt: ['Half-reaction at zinc', '锌电极上的半反应'], answer: 'Zn → Zn²⁺ + 2e⁻' },
    { id: 'red', prompt: ['Half-reaction at copper', '铜电极上的半反应'], answer: 'Cu²⁺ + 2e⁻ → Cu' },
    { id: 'flow', prompt: ['Electron flow in the wire', '导线中的电子流向'], answer: ['from Zn to Cu', '从 Zn 流向 Cu'] },
    { id: 'zn-mass', prompt: ['Zinc electrode over time', '锌电极随时间的变化'], answer: ['loses mass', '质量减少'] },
    { id: 'cu-mass', prompt: ['Copper electrode over time', '铜电极随时间的变化'], answer: ['gains mass', '质量增加'] },
    { id: 'voltage', prompt: ['Standard cell voltage', '标准电池电压'], answer: '1.10 V' }
  ],
  distractors: ['Zn²⁺ + 2e⁻ → Zn', 'Cu → Cu²⁺ + 2e⁻', ['from Cu to Zn', '从 Cu 流向 Zn'], '0.42 V', '−1.10 V'],
  render(blanks) {
    const o = id => op(this, id, blanks);
    const d = svgId(this, blanks);
    return frame(this, '0 0 460 330', blanks, `
      ${beaker(40, 130, 140, 110, 0.75)}${beaker(280, 130, 140, 110, 0.75)}
      <path class="bridge" d="M150 175V104H310V175"/>
      ${text(230, 124, 'middle', pair(['Salt bridge', '盐桥']), 'note')}
      <path class="wire" d="M108 96V44H212M248 44H352V96"/>
      <circle class="meter" cx="230" cy="44" r="18"/>${text(230, 49, 'middle', 'V', 'note strong')}
      ${text(230, 84, 'middle', `E°cell = ${o('voltage')}`, 'note')}
      <g class="arrows">${arrow(d, 126, 30, 196, 30)}</g>${text(161, 22, 'middle', 'e⁻', 'note strong')}
      <rect class="electrode zn" x="100" y="96" width="16" height="122"/><rect class="electrode cu" x="344" y="96" width="16" height="122"/>
      ${text(94, 112, 'end', 'Zn', 'note strong')}${text(366, 112, 'start', 'Cu', 'note strong')}
      ${text(110, 232, 'middle', 'Zn²⁺(aq)', 'note')}${text(350, 232, 'middle', 'Cu²⁺(aq)', 'note')}
      ${text(110, 260, 'middle', o('anode'), 'section')}${text(350, 260, 'middle', o('cathode'), 'section')}
      ${text(110, 282, 'middle', o('ox'))}${text(350, 282, 'middle', o('red'))}
      ${text(110, 304, 'middle', o('zn-mass'), 'note')}${text(350, 304, 'middle', o('cu-mass'), 'note')}
      ${text(230, 326, 'middle', `${pair(['Electrons in the wire flow', '导线中的电子'])} ${o('flow')}`, 'note')}`);
  }
};

// Math 10: 10. Slope on a grid: y = 3x − 1 through (1, 2) and (4, 11) (cards slope, line-two-points).
const gx = x => 100 + x * 40;
const gy = y => 224 - y * 18;
const line = {
  id: 'line',
  title: ['Slope and the equation of a line', '斜率与直线方程'],
  caption: ['Slope = rise ÷ run between any two points. Read b where the line crosses the y-axis, then write y = mx + b.', '任意两点之间：斜率 = 竖直变化 ÷ 水平变化。在直线与 y 轴的交点读出 b，再写出 y = mx + b。'],
  description: ['A line through (1, 2) and (4, 11). From (1, 2) the run is 3 to the right and the rise is 9 up, so the slope is 3. It crosses the y-axis at −1, so y = 3x − 1. A dashed parallel line through the origin is y = 3x. A perpendicular line would have slope −1/3.',
    '一条经过 (1, 2) 和 (4, 11) 的直线。从 (1, 2) 出发，水平向右 3，竖直向上 9，所以斜率为 3。它与 y 轴交于 −1，所以 y = 3x − 1。经过原点的虚线平行线是 y = 3x。与它垂直的直线斜率为 −1/3。'],
  steps: [
    { id: 'run', prompt: ['Run from (1, 2) to (4, 11)', '从 (1, 2) 到 (4, 11) 的水平变化'], answer: '3' },
    { id: 'rise', prompt: ['Rise from (1, 2) to (4, 11)', '从 (1, 2) 到 (4, 11) 的竖直变化'], answer: '9' },
    { id: 'slope', prompt: ['Slope', '斜率'], answer: 'm = 3' },
    { id: 'intercept', prompt: ['y-intercept', 'y 轴截距'], answer: 'b = −1' },
    { id: 'equation', prompt: ['Equation of the line', '直线方程'], answer: 'y = 3x − 1' },
    { id: 'parallel', prompt: ['Dashed parallel line through the origin', '经过原点的虚线平行线'], answer: 'y = 3x' },
    { id: 'perpendicular', prompt: ['Slope of a perpendicular line', '垂直线的斜率'], answer: '−1/3' }
  ],
  distractors: ['m = 1/3', 'b = 2', 'y = 3x + 1', 'y = −3x', '1/3', '12'],
  render(blanks) {
    const o = id => op(this, id, blanks);
    const xs = [-1, 0, 1, 2, 3, 4, 5];
    const ys = Array.from({ length: 15 }, (_, i) => i - 2);
    const grid = xs.map(x => `M${gx(x)} ${gy(-2)}V${gy(12)}`).join('') + ys.map(y => `M${gx(-1)} ${gy(y)}H${gx(5)}`).join('');
    const dot = (x, y) => `<circle class="point" cx="${gx(x)}" cy="${gy(y)}" r="4"/>`;
    return frame(this, '0 0 470 290', blanks, `
      <path class="grid" d="${grid}"/>
      <path class="axis" d="M${gx(-1)} ${gy(0)}H${gx(5)}M${gx(0)} ${gy(-2)}V${gy(12)}"/>
      ${[2, 4, 6, 8, 10].map(y => text(gx(0) - 6, gy(y) + 4, 'end', String(y), 'note')).join('')}
      ${[1, 2, 3, 4].map(x => text(gx(x), gy(0) + 15, 'middle', String(x), 'note')).join('')}
      <path class="curve cat" d="M${gx(-0.5)} ${gy(-1.5)}L${gx(4)} ${gy(12)}"/>
      <path class="curve" d="M${gx(-1 / 3)} ${gy(-2)}L${gx(13 / 3)} ${gy(12)}"/>
      <path class="level" d="M${gx(1)} ${gy(2)}H${gx(4)}V${gy(11)}"/>
      ${dot(1, 2)}${dot(4, 11)}${dot(0, -1)}
      ${text(gx(1) + 8, gy(2) + 4, 'start', '(1, 2)', 'note strong')}${text(gx(4) + 8, gy(11) + 4, 'start', '(4, 11)', 'note strong')}
      ${text(gx(2.5), gy(2) + 18, 'middle', `run ${o('run')}`, 'note')}
      ${text(gx(4) + 8, gy(6.5), 'start', `rise ${o('rise')}`, 'note')}
      ${text(330, 40, 'start', `${pair(['slope', '斜率'])}: ${o('slope')}`, 'note')}
      ${text(330, 70, 'start', `${pair(['y-intercept', 'y 轴截距'])}: ${o('intercept')}`, 'note')}
      ${text(330, 100, 'start', o('equation'), 'note')}
      ${text(330, 140, 'start', pair(['dashed parallel line:', '虚线平行线：']), 'note')}
      ${text(330, 160, 'start', o('parallel'), 'note')}
      ${text(330, 200, 'start', pair(['perpendicular slope:', '垂直线斜率：']), 'note')}
      ${text(330, 220, 'start', o('perpendicular'), 'note')}`);
  }
};

// 11. Area model: (x + 4)(x + 2) = x² + 6x + 8 (card area-model).
const area = {
  id: 'area',
  title: ['Area model for multiplying binomials', '二项式乘法的面积模型'],
  caption: ['Each part of the rectangle is one product. Add the parts and collect like terms.', '长方形的每一部分是一个乘积。把各部分相加，再合并同类项。'],
  description: ['A rectangle with sides x + 4 across the top and x + 2 down the side, split into four parts: x times x is x², x times 4 is 4x, 2 times x is 2x and 2 times 4 is 8. The middle terms add to 6x, so (x + 4)(x + 2) = x² + 6x + 8.',
    '一个长方形，上边长为 x + 4，侧边长为 x + 2，分成四部分：x 乘 x 得 x²，x 乘 4 得 4x，2 乘 x 得 2x，2 乘 4 得 8。中间两项相加得 6x，所以 (x + 4)(x + 2) = x² + 6x + 8。'],
  steps: [
    { id: 'xx', prompt: ['Top-left part: x × x', '左上部分：x × x'], answer: 'x²' },
    { id: 'x4', prompt: ['Top-right part: x × 4', '右上部分：x × 4'], answer: '4x' },
    { id: 'x2', prompt: ['Bottom-left part: 2 × x', '左下部分：2 × x'], answer: '2x' },
    { id: 'c', prompt: ['Bottom-right part: 2 × 4', '右下部分：2 × 4'], answer: '8' },
    { id: 'middle', prompt: ['Like terms added', '同类项相加'], answer: '6x' },
    { id: 'product', prompt: ['The product', '乘积'], answer: 'x² + 6x + 8' }
  ],
  distractors: ['2x²', '6', 'x² + 8', 'x² + 8x + 6', '8x'],
  render(blanks) {
    const o = id => op(this, id, blanks);
    const [x0, y0, big, top, side] = [110, 50, 160, 80, 56];
    return frame(this, '0 0 420 330', blanks, `
      <rect class="area a" x="${x0}" y="${y0}" width="${big}" height="${big}"/>
      <rect class="area b" x="${x0 + big}" y="${y0 + big}" width="${top}" height="${side}"/>
      <path class="axis" d="M${x0} ${y0}h${big + top}v${big + side}h-${big + top}zM${x0 + big} ${y0}v${big + side}M${x0} ${y0 + big}h${big + top}"/>
      ${text(x0 + big / 2, y0 - 12, 'middle', 'x', 'formula')}${text(x0 + big + top / 2, y0 - 12, 'middle', '4', 'formula')}
      ${text(x0 - 14, y0 + big / 2 + 5, 'end', 'x', 'formula')}${text(x0 - 14, y0 + big + side / 2 + 5, 'end', '2', 'formula')}
      ${text(x0 + big / 2, y0 + big / 2 + 5, 'middle', o('xx'))}${text(x0 + big + top / 2, y0 + big / 2 + 5, 'middle', o('x4'))}
      ${text(x0 + big / 2, y0 + big + side / 2 + 5, 'middle', o('x2'))}${text(x0 + big + top / 2, y0 + big + side / 2 + 5, 'middle', o('c'))}
      ${text(210, 300, 'middle', `4x + 2x = ${o('middle')}`, 'note')}
      ${text(210, 322, 'middle', `(x + 4)(x + 2) = ${o('product')}`, 'note')}`);
  }
};

// 12. Right triangle: opposite 6, adjacent 8, hypotenuse 10 (cards pythagorean, trig-ratios, missing-angle).
const triangle = {
  id: 'triangle',
  title: ['Sides and ratios of a right triangle', '直角三角形的边与三角比'],
  caption: ['Name the sides from the angle θ: opposite, adjacent, hypotenuse. SOH CAH TOA.', '从角 θ 出发命名各边：对边、邻边、斜边。SOH CAH TOA。'],
  description: ['A right triangle with angle θ at the left. The side across from θ is the opposite, 6. The side next to θ is the adjacent, 8. The side across from the right angle is the hypotenuse, 10, from the Pythagorean theorem. sin θ = 0.6, cos θ = 0.8, tan θ = 0.75 and θ ≈ 36.9°.',
    '一个直角三角形，角 θ 在左侧。θ 所对的边是对边，长 6。与 θ 相邻的直角边是邻边，长 8。直角所对的边是斜边，由勾股定理得 10。sin θ = 0.6，cos θ = 0.8，tan θ = 0.75，θ ≈ 36.9°。'],
  steps: [
    { id: 'hyp', prompt: ['Longest side, across from the right angle', '直角所对的最长边'], answer: ['Hypotenuse', '斜边'] },
    { id: 'opp', prompt: ['Side across from θ', 'θ 所对的边'], answer: ['Opposite', '对边'] },
    { id: 'adj', prompt: ['Side next to θ (not the hypotenuse)', '与 θ 相邻的直角边'], answer: ['Adjacent', '邻边'] },
    { id: 'c', prompt: ['Length of the hypotenuse', '斜边长度'], answer: '10' },
    { id: 'sin', prompt: ['Value of sin θ', 'sin θ 的值'], answer: '0.6' },
    { id: 'cos', prompt: ['Value of cos θ', 'cos θ 的值'], answer: '0.8' },
    { id: 'tan', prompt: ['Value of tan θ', 'tan θ 的值'], answer: '0.75' },
    { id: 'theta', prompt: ['θ to the nearest tenth of a degree', 'θ（精确到 0.1°）'], answer: '36.9°' }
  ],
  distractors: ['14', '1.33', '53.1°', '0.5'],
  render(blanks) {
    const o = id => op(this, id, blanks);
    return frame(this, '0 0 460 310', blanks, `
      <path class="block" d="M50 200H290V20Z"/>
      <path class="axis" d="M278 200V188H290"/>
      <path class="axis" d="M90 200A40 40 0 0 0 82 176"/>${text(98, 194, 'start', 'θ', 'formula')}
      ${text(160, 100, 'end', `${o('hyp')} = ${o('c')}`, 'note')}
      ${text(298, 115, 'start', `${o('opp')} = 6`, 'note')}
      ${text(170, 222, 'middle', `${o('adj')} = 8`, 'note')}
      ${text(20, 256, 'start', `sin θ = opp / hyp = ${o('sin')}`, 'note')}
      ${text(250, 256, 'start', `cos θ = adj / hyp = ${o('cos')}`, 'note')}
      ${text(20, 284, 'start', `tan θ = opp / adj = ${o('tan')}`, 'note')}
      ${text(250, 284, 'start', `θ = tan⁻¹(6 / 8) ≈ ${o('theta')}`, 'note')}`);
  }
};

export const diagrams = { roadmap, energy, solutions, motion, incline, circuits, catalysis, titration, galvanic, line, area, triangle };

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
