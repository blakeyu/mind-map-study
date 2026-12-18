import { frame, op, pair, text } from '../../diagrams.js';

// Original SVG diagrams for this course's formula sheet. Numbers match the cards.
// Slope on a grid: y = 3x − 1 through (1, 2) and (4, 11) (cards slope, line-two-points).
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

// Area model: (x + 4)(x + 2) = x² + 6x + 8 (card area-model).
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

// Right triangle: opposite 6, adjacent 8, hypotenuse 10 (cards pythagorean, trig-ratios, missing-angle).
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


export const diagrams = { line, area, triangle };
