import { arrow, beaker, frame, op, pair, svgId, text } from '../../diagrams.js';

// Original SVG diagrams for this course's formula sheet. Numbers match the cards.
// Potential energy diagram with a catalysed path (card pe-diagram:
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

// Titration curve: 25.0 mL of 0.10 mol/L CH₃COOH with 0.10 mol/L NaOH (Ka = 1.8 × 10⁻⁵).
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

// Zn–Cu electrochemical cell (card cell-voltage: 0.34 − (−0.76) = 1.10 V).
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


export const diagrams = { catalysis, titration, galvanic };
