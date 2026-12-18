import { arrow, beaker, box, frame, op, pair, svgId, text } from '../../diagrams.js';

// Original SVG diagrams for this course's formula sheet. Numbers match the cards.
// Mole roadmap: every conversion goes through moles.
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

// Enthalpy diagrams: the sign of ΔH comes from products minus reactants.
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

// Dilution and mixing: moles of each ion stay the same, volume changes.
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


export const diagrams = { roadmap, energy, solutions };
