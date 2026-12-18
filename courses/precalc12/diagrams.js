import { frame, op, pair, text } from '../../diagrams.js';

// Original SVG diagrams for this course's formula sheet. Numbers match the cards.
const path = (points) => 'M' + points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');
const sample = (from, to, n, fn) => Array.from({ length: n + 1 }, (_, i) => from + (to - from) * i / n).map(x => [x, fn(x)]);

// Unit circle: special angles in quadrant I and 5π/6 (cards unit-circle-point, special-angles, standard-position).
const cx = 160, cy = 180, R = 120;
const at = angle => [cx + R * Math.cos(angle), cy - R * Math.sin(angle)];
const unitcircle = {
  id: 'unitcircle',
  title: 'Special angles on the unit circle',
  caption: 'The terminal arm of θ meets the unit circle at P(θ) = (cos θ, sin θ). Reference angles carry the exact values into other quadrants.',
  description: 'A circle of radius 1 centred at the origin. Points are marked at π/6 (√3/2, 1/2), π/4 (√2/2, √2/2), π/3 (1/2, √3/2) and π/2 (0, 1). The point at 5π/6 is (−√3/2, 1/2): its reference angle is π/6, so it has the same y-coordinate as P(π/6) and the opposite x-coordinate.',
  steps: [
    { id: 'p30', prompt: 'Coordinates of P(π/6)', answer: '(√3/2, 1/2)' },
    { id: 'p45', prompt: 'Coordinates of P(π/4)', answer: '(√2/2, √2/2)' },
    { id: 'p60', prompt: 'Coordinates of P(π/3)', answer: '(1/2, √3/2)' },
    { id: 'p90', prompt: 'Coordinates of P(π/2)', answer: '(0, 1)' },
    { id: 'p150', prompt: 'Coordinates of P(5π/6)', answer: '(−√3/2, 1/2)' },
    { id: 'ref', prompt: 'Reference angle of 5π/6', answer: 'π/6' },
    { id: 'equation', prompt: 'Equation of the unit circle', answer: 'x² + y² = 1' },
    { id: 'cos', prompt: 'Which coordinate of P(θ) is cos θ?', answer: 'The x-coordinate' }
  ],
  distractors: ['(√3/2, −1/2)', '(1, 0)', 'π/3', 'x + y = 1', 'The y-coordinate'],
  render(blanks) {
    const o = id => op(this, id, blanks);
    const marks = [Math.PI / 6, Math.PI / 4, Math.PI / 3, Math.PI / 2, 5 * Math.PI / 6].map(at);
    const arms = marks.map(([x, y]) => `M${cx} ${cy}L${x.toFixed(1)} ${y.toFixed(1)}`).join('');
    const dots = marks.map(([x, y]) => `<circle class="point" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4"/>`).join('');
    const [[x30, y30], [x45, y45], [x60, y60], [x90, y90], [x150, y150]] = marks;
    return frame(this, '0 0 500 330', blanks, `
      <path class="axis" d="M${cx - R - 20} ${cy}H${cx + R + 20}M${cx} ${cy + R + 20}V${cy - R - 20}"/>
      <circle class="axis" cx="${cx}" cy="${cy}" r="${R}"/>
      <path class="level" d="${arms}"/>
      <path class="curve cat" d="M${cx - 70} ${cy}A70 70 0 0 1 ${(cx + 70 * Math.cos(5 * Math.PI / 6)).toFixed(1)} ${(cy - 70 * Math.sin(5 * Math.PI / 6)).toFixed(1)}"/>
      ${text(cx - 82, cy - 8, 'end', 'π/6', 'note')}
      ${dots}
      ${text(cx + R + 6, cy + 16, 'start', '1', 'note')}${text(cx - R - 6, cy + 16, 'end', '−1', 'note')}
      ${text(x30 + 8, y30 + 5, 'start', `π/6: ${o('p30')}`, 'note')}
      ${text(x45 + 8, y45 - 2, 'start', `π/4: ${o('p45')}`, 'note')}
      ${text(x60 + 8, y60 - 8, 'start', `π/3: ${o('p60')}`, 'note')}
      ${text(x90 - 8, y90 - 8, 'end', `π/2: ${o('p90')}`, 'note')}
      ${text(x150 - 6, y150 - 10, 'end', '5π/6', 'note strong')}
      ${text(310, 210, 'start', `P(5π/6) = ${o('p150')}`, 'note')}
      ${text(310, 236, 'start', `${pair('reference angle:')} ${o('ref')}`, 'note')}
      ${text(310, 262, 'start', o('equation'), 'note')}
      ${text(310, 288, 'start', `cos θ: ${o('cos')}`, 'note')}`);
  }
};

// y = 2ˣ and its inverse y = log₂ x, reflected in y = x (cards inverse-graph, log-function-graph).
const ex = x => 90 + x * 26;
const ey = y => 270 - y * 26;
const plot = points => path(points.map(([x, y]) => [ex(x), ey(y)]));
const explog = {
  id: 'exp-log',
  title: 'An exponential function and its inverse',
  caption: 'y = log₂ x is the reflection of y = 2ˣ in the line y = x: every point (a, b) becomes (b, a).',
  description: 'The curve y = 2ˣ passes through (0, 1) and (3, 8) and approaches the x-axis on the left. Its reflection in the dashed line y = x is y = log₂ x, which passes through (1, 0) and (8, 3) and approaches the y-axis from the right. The horizontal asymptote y = 0 becomes the vertical asymptote x = 0, and the domain of y = log₂ x is x > 0.',
  steps: [
    { id: 'mirror', prompt: 'Line of reflection', answer: 'y = x' },
    { id: 'image', prompt: 'Image of (3, 8) on the inverse', answer: '(8, 3)' },
    { id: 'yint', prompt: 'y-intercept of y = 2ˣ', answer: '(0, 1)' },
    { id: 'xint', prompt: 'x-intercept of y = log₂ x', answer: '(1, 0)' },
    { id: 'hasym', prompt: 'Asymptote of y = 2ˣ', answer: 'y = 0' },
    { id: 'vasym', prompt: 'Asymptote of y = log₂ x', answer: 'x = 0' },
    { id: 'domain', prompt: 'Domain of y = log₂ x', answer: 'x > 0' },
    { id: 'log8', prompt: 'Value of log₂ 8', answer: '3' }
  ],
  distractors: ['y = −x', '(3, 8)', '(0, 0)', 'x > 1', 'y = 1', '8'],
  render(blanks) {
    const o = id => op(this, id, blanks);
    const grid = Array.from({ length: 12 }, (_, i) => i - 2)
      .map(v => `M${ex(v)} ${ey(-2)}V${ey(9)}M${ex(-2)} ${ey(v)}H${ex(9)}`).join('');
    const dot = (x, y) => `<circle class="point" cx="${ex(x)}" cy="${ey(y)}" r="4"/>`;
    return frame(this, '0 0 500 340', blanks, `
      <path class="grid" d="${grid}"/>
      <path class="axis" d="M${ex(-2)} ${ey(0)}H${ex(9)}M${ex(0)} ${ey(-2)}V${ey(9)}"/>
      <path class="level" d="M${ex(-2)} ${ey(-2)}L${ex(9)} ${ey(9)}"/>
      <path class="curve" d="${plot(sample(-2, Math.log2(9), 40, x => 2 ** x))}"/>
      <path class="curve cat" d="${plot(sample(0.25, 9, 60, x => Math.log2(x)))}"/>
      ${dot(0, 1)}${dot(3, 8)}${dot(1, 0)}${dot(8, 3)}
      ${text(ex(3) + 8, ey(8) + 4, 'start', '(3, 8)', 'note strong')}
      ${text(ex(8), ey(3) - 10, 'middle', o('image'), 'note strong')}
      ${text(ex(0) - 6, ey(1) - 6, 'end', o('yint'), 'note')}
      ${text(ex(1) + 4, ey(0) + 16, 'start', o('xint'), 'note')}
      ${text(ex(1.6), ey(5.5), 'end', 'y = 2ˣ', 'formula')}
      ${text(ex(6), ey(1.6), 'middle', 'y = log₂ x', 'formula')}
      ${text(ex(9), ey(9) + 16, 'end', o('mirror'), 'note')}
      ${text(350, 60, 'start', pair('asymptote of y = 2ˣ:'), 'note')}${text(350, 80, 'start', o('hasym'), 'note')}
      ${text(350, 110, 'start', pair('asymptote of y = log₂ x:'), 'note')}${text(350, 130, 'start', o('vasym'), 'note')}
      ${text(350, 160, 'start', pair('domain of y = log₂ x:'), 'note')}${text(350, 180, 'start', o('domain'), 'note')}
      ${text(350, 210, 'start', `log₂ 8 = ${o('log8')}`, 'note')}`);
  }
};

// y = 3 sin(2(x − π/4)) + 1 over one period (card sinusoidal-transformations).
const q = Math.PI / 4;
const sx = x => 60 + x / q * 60;
const sy = y => 190 - y * 24;
const sinusoid = {
  id: 'sinusoid',
  title: 'Reading a transformed sine graph',
  caption: 'y = a sin(b(x − c)) + d: the midline is y = d, the amplitude is |a|, the period is 2π/|b| and the cycle starts at x = c.',
  description: 'The graph of y = 3 sin(2(x − π/4)) + 1. A dashed midline at y = 1. One cycle starts on the midline at x = π/4, rises to a maximum of 4 at x = π/2, returns to the midline at 3π/4, falls to a minimum of −2 at x = π and ends on the midline at 5π/4. The amplitude is 3 and the period is π.',
  steps: [
    { id: 'midline', prompt: 'Midline', answer: 'y = 1' },
    { id: 'amplitude', prompt: 'Amplitude', answer: '3' },
    { id: 'max', prompt: 'Maximum value', answer: '4' },
    { id: 'min', prompt: 'Minimum value', answer: '−2' },
    { id: 'period', prompt: 'Period: 2π ÷ 2', answer: 'π' },
    { id: 'shift', prompt: 'Phase shift', answer: 'π/4 to the right' },
    { id: 'peak', prompt: 'x-value of the maximum', answer: 'π/2' },
    { id: 'end', prompt: 'End of the cycle that starts at π/4', answer: '5π/4' }
  ],
  distractors: ['2π', 'y = 3', '5', '−3', 'π/4 to the left', '3π/4'],
  render(blanks) {
    const o = id => op(this, id, blanks);
    const fn = x => 3 * Math.sin(2 * (x - q)) + 1;
    const ticks = ['π/4', 'π/2', '3π/4', 'π', '5π/4', '3π/2'];
    const grid = [1, 2, 3, 4, 5, 6].map(i => `M${sx(i * q)} ${sy(-3)}V${sy(5)}`).join('') +
      [-2, -1, 1, 2, 3, 4].map(y => `M${sx(0)} ${sy(y)}H${sx(6 * q)}`).join('');
    return frame(this, '0 0 480 340', blanks, `
      <path class="grid" d="${grid}"/>
      <path class="axis" d="M${sx(0)} ${sy(0)}H${sx(6 * q) + 10}M${sx(0)} ${sy(-3)}V${sy(5)}"/>
      ${ticks.map((label, i) => text(sx((i + 1) * q), sy(0) + 16, 'middle', label, 'note')).join('')}
      ${[-2, 1, 4].map(y => text(sx(0) - 6, sy(y) + 4, 'end', String(y).replace('-', '−'), 'note')).join('')}
      <path class="level" d="M${sx(0)} ${sy(1)}H${sx(6 * q)}"/>
      <path class="curve" d="${path(sample(0, 6 * q, 90, fn).map(([x, y]) => [sx(x), sy(y)]))}"/>
      <path class="curve cat" d="${path(sample(q, 5 * q, 60, fn).map(([x, y]) => [sx(x), sy(y)]))}"/>
      <circle class="point" cx="${sx(2 * q)}" cy="${sy(4)}" r="4"/><circle class="point" cx="${sx(4 * q)}" cy="${sy(-2)}" r="4"/>
      ${text(sx(2 * q), sy(4) - 10, 'middle', `${pair('maximum')} ${o('max')}`, 'note')}
      ${text(sx(4 * q), sy(-2) + 26, 'middle', `${pair('minimum')} ${o('min')}`, 'note')}
      ${text(20, 282, 'start', `y = 3 sin(2(x − π/4)) + 1`, 'formula')}
      ${text(20, 304, 'start', `${pair('midline')} ${o('midline')} · ${pair('amplitude')} ${o('amplitude')} · ${pair('period')} ${o('period')} · ${pair('phase shift')} ${o('shift')}`, 'note')}
      ${text(20, 326, 'start', `${pair('maximum at')} x = ${o('peak')} · ${pair('cycle ends at')} x = ${o('end')}`, 'note')}`);
  }
};

export const diagrams = { unitcircle, 'exp-log': explog, sinusoid };
