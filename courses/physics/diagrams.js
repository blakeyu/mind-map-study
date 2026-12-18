import { arrow, frame, op, pair, svgId, text } from '../../diagrams.js';

// Original SVG diagrams for this course's formula sheet. Numbers match the cards.
// Motion graph: on a velocity–time graph, slope is acceleration and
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

// Free-body diagram on a ramp: a block at rest or sliding on a 30° slope.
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

// Series and parallel circuits: the numbers match the series and parallel cards.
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


export const diagrams = { motion, incline, circuits };
