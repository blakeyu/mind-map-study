import { arrow, beaker, box, frame, op, pair, svgId, text } from '../../diagrams.js';

// Original SVG diagrams for this course's formula sheet. Numbers match the cards.
// Mole roadmap: every conversion goes through moles.
const roadmap = {
  id: 'roadmap',
  title: 'Mole roadmap',
  caption: 'Every mole calculation passes through n. Cover the arrows and say each operation before you look.',
  description: 'Moles are in the centre. Mass to moles: divide by M; moles to mass: multiply by M. Particles: divide or multiply by Nₐ. Gas volume at STP: divide or multiply by 22.4 L/mol. Solution: moles = c × V, c = n ÷ V. To change substance, multiply moles of A by b / a from the balanced equation.',
  steps: [
    { id: 'mass-in', prompt: 'Mass → Moles', answer: '÷ M' },
    { id: 'mass-out', prompt: 'Moles → Mass', answer: '× M' },
    { id: 'particles-in', prompt: 'Particles → Moles', answer: '÷ Nₐ' },
    { id: 'particles-out', prompt: 'Moles → Particles', answer: '× Nₐ' },
    { id: 'gas-in', prompt: 'Gas volume at STP → Moles', answer: '÷ 22.4 L/mol' },
    { id: 'gas-out', prompt: 'Moles → Gas volume at STP', answer: '× 22.4 L/mol' },
    { id: 'solution-in', prompt: 'Solution concentration → Moles', answer: '× V' },
    { id: 'solution-out', prompt: 'Moles → Solution concentration', answer: '÷ V' },
    { id: 'ratio', prompt: 'Moles of A → Moles of B', answer: '× b / a' }
  ],
  render(blanks) {
    const o = id => op(this, id, blanks);
    return frame(this, '0 0 400 448', blanks, `
      ${box(140, 18, 120, 52, 'Particles', 'N')}
      ${box(4, 144, 100, 52, 'Mass', 'm (g)')}
      ${box(160, 144, 80, 52, 'Moles', 'n (mol)', 'hub')}
      ${box(296, 144, 100, 52, 'Solution', 'c (mol/L), V (L)')}
      ${box(132, 270, 136, 52, 'Gas at STP', 'V (L)')}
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
      ${text(200, 356, 'middle', pair('Change substance with the balanced equation aA → bB'), 'section')}
      ${box(54, 372, 92, 48, 'Moles of A', 'n(A)', 'hub')}
      ${box(250, 372, 92, 48, 'Moles of B', 'n(B)', 'hub')}
      ${text(198, 388, 'middle', o('ratio'))}
      ${text(200, 440, 'middle', pair('a, b: coefficients in the balanced equation'), 'note')}`);
  }
};

// Enthalpy diagrams: the sign of ΔH comes from products minus reactants.
const energy = {
  id: 'energy',
  title: 'Energy diagrams for ΔH',
  caption: 'ΔH = H(products) − H(reactants). Products lower: heat released, ΔH negative. Products higher: heat absorbed, ΔH positive.',
  description: 'Two energy diagrams. Left, exothermic: products are lower than reactants, ΔH is negative. Right, endothermic: products are higher, ΔH is positive. In both, activation energy Ea is the rise from reactants to the peak.',
  steps: [
    { id: 'left-type', prompt: 'Left graph: type of reaction', answer: 'Exothermic' },
    { id: 'left-dh', prompt: 'Left graph: ΔH arrow', answer: 'ΔH < 0' },
    { id: 'left-ea', prompt: 'Left graph: rise to the peak', answer: 'Ea' },
    { id: 'right-type', prompt: 'Right graph: type of reaction', answer: 'Endothermic' },
    { id: 'right-dh', prompt: 'Right graph: ΔH arrow', answer: 'ΔH > 0' },
    { id: 'right-ea', prompt: 'Right graph: rise to the peak', answer: 'Ea' }
  ],
  render(blanks) {
    const o = id => op(this, id, blanks);
    const panel = (x, side, start, end) => {
      const peak = 52;
      return `<g class="panel">
        ${text(x + 105, 18, 'middle', o(`${side}-type`), 'section')}
        <path class="axis" d="M${x + 22} 34V226H${x + 196}"/>
        ${text(x + 14, 130, 'middle', pair('Energy'), 'note vertical')}
        ${text(x + 110, 244, 'middle', pair('Reaction progress'), 'note')}
        <path class="level" d="M${x + 30} ${start}H${x + 186}"/>
        <path class="curve" d="M${x + 30} ${start}H${x + 62}C${x + 84} ${start} ${x + 84} ${peak} ${x + 100} ${peak}C${x + 116} ${peak} ${x + 116} ${end} ${x + 138} ${end}H${x + 186}"/>
        ${text(x + 28, start + 16, 'start', pair('Reactants'), 'note')}
        ${text(x + 196, end > start ? end + 16 : end - 7, 'end', pair('Products'), 'note')}
        <g class="arrows">${arrow(svgId(this, blanks), x + 100, start - 2, x + 100, peak + 4)}${arrow(svgId(this, blanks), x + 150, start, x + 150, end + (end > start ? -3 : 3), 'dh')}</g>
        ${text(x + 94, start - 8, 'end', o(`${side}-ea`))}
        ${text(x + 156, (start + end) / 2 + 4, 'start', o(`${side}-dh`))}
        ${blanks ? '' : text(x + 110, 262, 'middle', pair(side === 'left' ? 'heat released' : 'heat absorbed'), 'note strong')}
      </g>`;
    };
    return frame(this, '0 0 420 270', blanks, panel(0, 'left', 110, 190) + panel(212, 'right', 190, 112));
  }
};

// Dilution and mixing: moles of each ion stay the same, volume changes.
const dots = (cls, points) => points.map(([x, y]) => `<circle class="ion ${cls}" cx="${x}" cy="${y}" r="4"/>`).join('');

const solutions = {
  id: 'solutions',
  title: 'Dilution and mixing',
  caption: 'Adding water or another solution keeps the moles of each ion. Only the volume changes, so divide by the new total volume.',
  description: 'Top: 100 mL of 0.20 mol/L solution holds 0.020 mol of solute. Adding water to 200 mL keeps 0.020 mol, so the concentration halves to 0.10 mol/L. Bottom: 100 mL of 0.20 mol/L NaCl mixed with 100 mL of 0.10 mol/L CaCl₂ gives 200 mL with 0.10 mol/L Na⁺, 0.050 mol/L Ca²⁺ and 0.20 mol/L Cl⁻.',
  steps: [
    { id: 'dilute-n', prompt: 'Dilution: moles of solute after adding water', answer: '0.020 mol' },
    { id: 'dilute-c', prompt: 'Dilution: concentration after adding water', answer: '0.10 mol/L' },
    { id: 'mix-v', prompt: 'Mixing: total volume', answer: '200 mL' },
    { id: 'mix-cl', prompt: 'Mixing: [Cl⁻]', answer: '0.20 mol/L' },
    { id: 'mix-na', prompt: 'Mixing: [Na⁺]', answer: '0.10 mol/L' },
    { id: 'mix-ca', prompt: 'Mixing: [Ca²⁺]', answer: '0.050 mol/L' }
  ],
  distractors: ['0.010 mol', '0.040 mol', '0.30 mol/L', '0.40 mol/L', '100 mL'],
  render(blanks) {
    const o = id => op(this, id, blanks);
    const solute = [[30, 98], [46, 108], [62, 96], [36, 112], [56, 112], [70, 106]];
    const spread = [[168, 64], [196, 80], [222, 66], [176, 98], [206, 104], [226, 92]];
    return frame(this, '0 0 400 344', blanks, `
      ${text(8, 18, 'start', pair('Dilution: add water'), 'section')}
      ${beaker(20, 46, 64, 74, 0.45)}${dots('solute', solute)}
      <g class="arrows">${arrow(svgId(this, blanks), 98, 92, 146, 92)}</g>
      ${text(122, 84, 'middle', pair('+ water'), 'note')}
      ${beaker(160, 46, 76, 74, 0.9)}${dots('solute', spread)}
      ${text(52, 138, 'middle', '100 mL', 'note')}${text(52, 152, 'middle', '0.20 mol/L', 'note')}${text(52, 166, 'middle', 'n = 0.020 mol', 'note')}
      ${text(198, 138, 'middle', '200 mL', 'note')}${text(198, 152, 'middle', `n = ${o('dilute-n')}`, 'note')}${text(198, 166, 'middle', `c = ${o('dilute-c')}`, 'note')}
      ${text(325, 90, 'middle', 'C₁V₁ = C₂V₂', 'formula')}
      ${text(325, 110, 'middle', pair('V₂ = final volume'), 'note')}
      ${text(8, 196, 'start', pair('Mixing two solutions (no precipitate)'), 'section')}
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
      ${text(200, 336, 'middle', pair('[ion] = total moles of that ion ÷ (V₁ + V₂)'), 'note')}`);
  }
};


export const diagrams = { roadmap, energy, solutions };
