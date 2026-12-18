import { frame, op, pair, text } from '../../diagrams.js';

// Original SVG diagrams for this course's formula sheet. Numbers match the cards.
const path = (points) => 'M' + points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');
const D = Math.PI / 180;

// y = x² − 4x − 5 in three forms (cards parabola-features, quadratic-forms, roots-zeros).
const px = x => 60 + (x + 2) * 28;
const py = y => 24 + (8 - y) * 14;
const parabola = {
  id: 'parabola',
  title: 'One parabola in three forms',
  caption: 'Standard form shows the y-intercept, vertex form the vertex and factored form the x-intercepts.',
  description: 'The graph of y = x² − 4x − 5 opens up. Its vertex is (2, −9) on the axis of symmetry x = 2. It crosses the x-axis at −1 and 5 and the y-axis at (0, −5). The range is y ≥ −9. In vertex form it is y = (x − 2)² − 9, and in factored form y = (x − 5)(x + 1).',
  steps: [
    { id: 'vertex', prompt: 'Vertex', answer: '(2, −9)' },
    { id: 'axis', prompt: 'Axis of symmetry', answer: 'x = 2' },
    { id: 'zeros', prompt: 'x-intercepts', answer: 'x = −1, x = 5' },
    { id: 'yint', prompt: 'y-intercept', answer: '(0, −5)' },
    { id: 'range', prompt: 'Range', answer: 'y ≥ −9' },
    { id: 'vform', prompt: 'Vertex form', answer: 'y = (x − 2)² − 9' },
    { id: 'fform', prompt: 'Factored form', answer: 'y = (x − 5)(x + 1)' }
  ],
  distractors: ['(−2, −9)', 'x = −2', 'x = 1, x = −5', 'y ≤ −9', 'y = (x + 2)² − 9', 'y = (x + 5)(x − 1)'],
  render(blanks) {
    const o = id => op(this, id, blanks);
    const grid = Array.from({ length: 9 }, (_, i) => `M${px(i - 2)} ${py(-10)}V${py(8)}`).join('')
      + Array.from({ length: 10 }, (_, i) => `M${px(-2)} ${py(i * 2 - 10)}H${px(6)}`).join('');
    const curve = path(Array.from({ length: 41 }, (_, i) => -1.8 + i * 7.6 / 40).map(x => [px(x), py(x * x - 4 * x - 5)]));
    const dot = (x, y) => `<circle class="point" cx="${px(x)}" cy="${py(y)}" r="4"/>`;
    return frame(this, '0 0 520 300', blanks, `
      <path class="grid" d="${grid}"/>
      <path class="axis" d="M${px(-2)} ${py(0)}H${px(6)}M${px(0)} ${py(-10)}V${py(8)}"/>
      <path class="level" d="M${px(2)} ${py(-10)}V${py(8)}"/>
      <path class="curve" d="${curve}"/>
      ${dot(2, -9)}${dot(-1, 0)}${dot(5, 0)}${dot(0, -5)}
      ${text(px(2) + 12, py(-9) + 16, 'start', o('vertex'), 'note')}
      ${text(px(2) + 6, py(7), 'start', o('axis'), 'note')}
      ${text(px(0) - 6, py(-5) + 4, 'end', o('yint'), 'note')}
      ${text(px(-1) - 6, py(0) + 16, 'end', '−1', 'note')}${text(px(5) + 8, py(0) + 16, 'start', '5', 'note')}
      ${text(330, 40, 'start', 'y = x² − 4x − 5', 'note strong')}
      ${text(330, 74, 'start', pair('x-intercepts:'), 'note strong')}${text(330, 94, 'start', o('zeros'), 'note')}
      ${text(330, 128, 'start', pair('range:'), 'note strong')}${text(330, 148, 'start', o('range'), 'note')}
      ${text(330, 182, 'start', pair('vertex form:'), 'note strong')}${text(330, 202, 'start', o('vform'), 'note')}
      ${text(330, 236, 'start', pair('factored form:'), 'note strong')}${text(330, 256, 'start', o('fform'), 'note')}`);
  }
};

// Triangle with a = 5, b = 8, C = 60°: cosine law for c, then sine law for A (cards cosine-law, sine-law).
const oblique = {
  id: 'oblique',
  title: 'Solving a triangle with both laws',
  caption: 'Two sides and the angle between them call for the cosine law. Once a side and its opposite angle are known, the sine law is quicker.',
  description: 'Triangle ABC has a = 5, b = 8 and C = 60° between them. The cosine law gives c² = 25 + 64 − 2 × 5 × 8 × cos 60° = 49, so c = 7. Then the sine law gives sin A = 5 sin 60° / 7 ≈ 0.619, so A ≈ 38.2°, and B = 180° − 60° − 38.2° = 81.8°.',
  steps: [
    { id: 'law1', prompt: 'Law to find side c', answer: 'Cosine law' },
    { id: 'csq', prompt: 'Value of c²', answer: '49' },
    { id: 'c', prompt: 'Length of side c', answer: '7' },
    { id: 'law2', prompt: 'Law to find angle A once c is known', answer: 'Sine law' },
    { id: 'A', prompt: 'Angle A', answer: '38.2°' },
    { id: 'B', prompt: 'Angle B', answer: '81.8°' },
    { id: 'sum', prompt: 'Sum of the angles', answer: '180°' }
  ],
  distractors: ['Pythagorean theorem', '89', '9.4', '51.8°', '90°', '360°'],
  render(blanks) {
    const o = id => op(this, id, blanks);
    const s = 30, C = [60, 250], A = [60 + 8 * s, 250], B = [60 + 5 * s * Math.cos(60 * D), 250 - 5 * s * Math.sin(60 * D)];
    const tri = path([C, A, B]) + 'Z';
    return frame(this, '0 0 520 300', blanks, `
      <path class="block" d="${tri}"/>
      <path class="axis" d="M${C[0] + 30} ${C[1]}A30 30 0 0 0 ${(C[0] + 30 * Math.cos(60 * D)).toFixed(1)} ${(C[1] - 30 * Math.sin(60 * D)).toFixed(1)}"/>
      ${text(C[0] - 8, C[1] + 18, 'middle', 'C', 'note strong')}${text(A[0] + 8, A[1] + 18, 'middle', 'A', 'note strong')}${text(B[0], B[1] - 10, 'middle', 'B', 'note strong')}
      ${text(C[0] + 36, C[1] - 8, 'start', '60°', 'note')}
      ${text((C[0] + A[0]) / 2, C[1] + 20, 'middle', 'b = 8', 'note')}
      ${text((C[0] + B[0]) / 2 - 10, (C[1] + B[1]) / 2, 'end', 'a = 5', 'note')}
      ${text((A[0] + B[0]) / 2 + 12, (A[1] + B[1]) / 2 - 6, 'start', `c = ${o('c')}`, 'note')}
      ${text(A[0] - 50, A[1] - 10, 'end', `A ≈ ${o('A')}`, 'note')}
      ${text(B[0] + 16, B[1] - 6, 'start', `B ≈ ${o('B')}`, 'note')}
      ${text(330, 40, 'start', pair('side c:'), 'note strong')}${text(330, 60, 'start', o('law1'), 'note')}
      ${text(330, 84, 'start', `c² = 25 + 64 − 40 = ${o('csq')}`, 'note')}
      ${text(330, 124, 'start', pair('angle A:'), 'note strong')}${text(330, 144, 'start', o('law2'), 'note')}
      ${text(330, 168, 'start', 'sin A = 5 sin 60° / 7', 'note')}
      ${text(330, 208, 'start', `A + B + C = ${o('sum')}`, 'note')}`);
  }
};

// Angle in standard position through P(−3, 4) (cards terminal-arm, reference-angle, coterminal-angles).
const tx = x => 170 + x * 34, ty = y => 190 - y * 34;
const terminal = {
  id: 'terminal',
  title: 'An angle through P(−3, 4)',
  caption: 'r = √(x² + y²) is always positive; the signs of x and y give the signs of the ratios.',
  description: 'The terminal arm passes through P(−3, 4) in quadrant II. r = √(9 + 16) = 5, so sin θ = 4/5, cos θ = −3/5 and tan θ = −4/3. The reference angle, between the arm and the negative x-axis, is about 53.1°, so θ ≈ 180° − 53.1° = 126.9°. A coterminal angle is 126.9° − 360° = −233.1°.',
  steps: [
    { id: 'r', prompt: 'Distance r from the origin to P', answer: '5' },
    { id: 'sin', prompt: 'sin θ', answer: '4/5' },
    { id: 'cos', prompt: 'cos θ', answer: '−3/5' },
    { id: 'tan', prompt: 'tan θ', answer: '−4/3' },
    { id: 'quadrant', prompt: 'Quadrant of the terminal arm', answer: 'II' },
    { id: 'ref', prompt: 'Reference angle', answer: '53.1°' },
    { id: 'theta', prompt: 'Angle θ in standard position', answer: '126.9°' },
    { id: 'coterminal', prompt: 'Negative coterminal angle', answer: '−233.1°' }
  ],
  distractors: ['7', '3/5', '4/3', 'III', '36.9°', '233.1°'],
  render(blanks) {
    const o = id => op(this, id, blanks);
    const [x, y] = [tx(-3), ty(4)];
    const ref = 53.13 * D, th = 126.87 * D;
    return frame(this, '0 0 520 290', blanks, `
      <path class="axis" d="M${tx(-4.5)} ${ty(0)}H${tx(4)}M${tx(0)} ${ty(-2)}V${ty(5.2)}"/>
      <path class="curve" d="M${tx(0)} ${ty(0)}L${x} ${y}"/>
      <path class="level" d="M${x} ${y}V${ty(0)}"/>
      <path class="axis" d="M${tx(0) + 26} ${ty(0)}A26 26 0 0 0 ${(tx(0) + 26 * Math.cos(th)).toFixed(1)} ${(ty(0) - 26 * Math.sin(th)).toFixed(1)}"/>
      <path class="curve cat" d="M${tx(0) - 46} ${ty(0)}A46 46 0 0 1 ${(tx(0) - 46 * Math.cos(ref)).toFixed(1)} ${(ty(0) - 46 * Math.sin(ref)).toFixed(1)}"/>
      <circle class="point" cx="${x}" cy="${y}" r="5"/>
      ${text(x - 8, y - 10, 'end', 'P(−3, 4)', 'note strong')}
      ${text((tx(0) + x) / 2 + 10, (ty(0) + y) / 2 - 6, 'start', `r = ${o('r')}`, 'note')}
      ${text(x - 6, (ty(0) + y) / 2, 'end', 'y = 4', 'note')}${text((tx(0) + x) / 2, ty(0) + 18, 'middle', 'x = −3', 'note')}
      ${text(tx(0) - 50, ty(0) - 20, 'end', o('ref'), 'note')}
      ${text(tx(0) + 30, ty(0) - 26, 'start', `θ ≈ ${o('theta')}`, 'note')}
      ${text(340, 50, 'start', `sin θ = ${o('sin')}`, 'note')}
      ${text(340, 80, 'start', `cos θ = ${o('cos')}`, 'note')}
      ${text(340, 110, 'start', `tan θ = ${o('tan')}`, 'note')}
      ${text(340, 150, 'start', `${pair('quadrant:')} ${o('quadrant')}`, 'note')}
      ${text(340, 190, 'start', pair('coterminal:'), 'note strong')}${text(340, 210, 'start', o('coterminal'), 'note')}`);
  }
};

export const diagrams = { parabola, oblique, terminal };
