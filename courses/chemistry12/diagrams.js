import { arrow, beaker, frame, op, pair, svgId, text } from '../../diagrams.js';

// Original SVG diagrams for this course's formula sheet. Numbers match the cards.
// Potential energy diagram with a catalysed path (card pe-diagram:
// reactants 50 kJ, activated complex 120 kJ, products 20 kJ; the catalyst lowers the peak to 80 kJ).
const pe = value => 230 - value * 1.4;
const catalysis = {
  id: 'catalysis',
  title: 'Potential energy diagram with a catalyst',
  caption: 'Measure Ea from the reactants up to the peak and ΔH from reactants to products. A catalyst lowers the peak but leaves ΔH unchanged.',
  description: 'Potential energy against reaction progress. Reactants at 50 kJ, the activated complex at 120 kJ and products at 20 kJ: an exothermic reaction. Ea = 70 kJ, ΔH = −30 kJ and the reverse activation energy is 100 kJ. A dashed catalysed path peaks at 80 kJ, so its Ea is 30 kJ.',
  steps: [
    { id: 'type', prompt: 'Type of reaction', answer: 'Exothermic' },
    { id: 'peak', prompt: 'Top of the solid curve', answer: 'Activated complex' },
    { id: 'cat', prompt: 'Dashed curve', answer: 'Catalysed path' },
    { id: 'ea', prompt: 'Activation energy', answer: '70 kJ' },
    { id: 'dh', prompt: 'Enthalpy change', answer: '−30 kJ' },
    { id: 'ea-rev', prompt: 'Reverse activation energy', answer: '100 kJ' },
    { id: 'ea-cat', prompt: 'Activation energy with the catalyst', answer: '30 kJ' }
  ],
  distractors: ['+30 kJ', '50 kJ', '120 kJ', 'Endothermic', 'Intermediate'],
  render(blanks) {
    const o = id => op(this, id, blanks);
    const d = svgId(this, blanks);
    const [r, top, cat, p] = [pe(50), pe(120), pe(80), pe(20)];
    const tick = value => `<path class="grid" d="M46 ${pe(value)}H52"/>${text(42, pe(value) + 4, 'end', String(value), 'note')}`;
    return frame(this, '0 0 460 320', blanks, `
      ${text(250, 16, 'middle', o('type'), 'section')}
      <path class="axis" d="M50 26V230H450"/>
      ${text(16, 130, 'middle', pair('PE (kJ)'), 'note vertical')}
      ${text(250, 248, 'middle', pair('Reaction progress'), 'note')}
      ${[0, 20, 50, 80, 120].map(tick).join('')}
      <path class="level" d="M60 ${r}H440M90 ${top}H400M150 ${cat}H270"/>
      <path class="curve" d="M60 ${r}H180C215 ${r} 235 ${top} 270 ${top}C305 ${top} 325 ${p} 360 ${p}H440"/>
      <path class="curve cat" d="M180 ${r}C215 ${r} 235 ${cat} 270 ${cat}C305 ${cat} 325 ${p} 360 ${p}"/>
      ${text(270, top - 10, 'middle', o('peak'))}
      <path class="curve cat" d="M62 36H90"/>${text(96, 40, 'start', o('cat'))}
      ${text(62, r + 16, 'start', pair('Reactants'), 'note')}
      ${text(440, p + 16, 'end', pair('Products'), 'note')}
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
  title: 'Titration curve: weak acid with strong base',
  caption: 'At half-equivalence pH = pKa. The equivalence point of a weak acid with a strong base is above pH 7, so choose an indicator that changes colour there.',
  description: 'pH against volume of 0.10 mol/L NaOH added to 25.0 mL of 0.10 mol/L acetic acid. The pH starts at 2.87 and rises slowly through the buffer region. At 12.5 mL, half-equivalence, pH = pKa = 4.74. At 25.0 mL, the equivalence point, pH = 8.72, inside the phenolphthalein range of 8.2 to 10.0. Then the pH levels off near 12.5.',
  steps: [
    { id: 'start', prompt: 'Starting pH', answer: '2.87' },
    { id: 'buffer', prompt: 'Flat region before equivalence', answer: 'Buffer region' },
    { id: 'half', prompt: 'Half-equivalence volume', answer: '12.5 mL' },
    { id: 'pka', prompt: 'pH at half-equivalence (pKa)', answer: '4.74' },
    { id: 'eq-v', prompt: 'Equivalence volume', answer: '25.0 mL' },
    { id: 'eq-ph', prompt: 'pH at the equivalence point', answer: '8.72' },
    { id: 'indicator', prompt: 'Indicator whose range is shaded', answer: 'Phenolphthalein' }
  ],
  distractors: ['7.00', '1.00', '50.0 mL', 'Methyl orange', 'Equivalence point'],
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
      ${text(245, 276, 'middle', pair('Volume of NaOH added (mL)'), 'note')}
      ${[0, 7, 14].map(tick).join('')}${[0, 10, 20, 30, 40, 50].map(vtick).join('')}
      <path class="level" d="M52 ${ty(7)}H438M${half[0]} ${half[1]}V240M50 ${half[1]}H${half[0]}M${eq[0]} ${eq[1]}V240M50 ${eq[1]}H${eq[0]}"/>
      <path class="curve" d="${curve}"/>
      <circle class="point" cx="${half[0]}" cy="${half[1]}" r="4"/><circle class="point" cx="${eq[0]}" cy="${eq[1]}" r="4"/>
      ${text(half[0], half[1] - 22, 'middle', o('buffer'))}
      ${text(60, ty(titrationPH(0)) + 20, 'start', `${pair('start pH')} ${o('start')}`, 'note')}
      ${text(56, half[1] - 6, 'start', `pKa = ${o('pka')}`, 'note')}
      ${text(eq[0] + 8, eq[1] + 22, 'start', `pH ${o('eq-ph')}`, 'note')}
      ${text(half[0], 296, 'middle', `${pair('half')} ${o('half')}`, 'note')}
      ${text(eq[0] + 30, 296, 'middle', `${pair('equivalence')} ${o('eq-v')}`, 'note')}
      ${text(230, 316, 'middle', pair('25.0 mL of 0.10 mol/L CH₃COOH titrated with 0.10 mol/L NaOH'), 'note')}`);
  }
};

// Zn–Cu electrochemical cell (card cell-voltage: 0.34 − (−0.76) = 1.10 V).
const galvanic = {
  id: 'galvanic',
  title: 'Electrochemical cell',
  caption: 'Oxidation at the anode, reduction at the cathode. Electrons flow through the wire from anode to cathode; ions move through the salt bridge.',
  description: 'A zinc electrode in Zn²⁺ solution and a copper electrode in Cu²⁺ solution, joined by a wire through a voltmeter and by a salt bridge. Zinc is the anode (−): Zn → Zn²⁺ + 2e⁻, so it loses mass. Copper is the cathode (+): Cu²⁺ + 2e⁻ → Cu, so it gains mass. Electrons flow from Zn to Cu through the wire. E°cell = 0.34 − (−0.76) = 1.10 V.',
  steps: [
    { id: 'anode', prompt: 'Zinc electrode', answer: 'Anode (−)' },
    { id: 'cathode', prompt: 'Copper electrode', answer: 'Cathode (+)' },
    { id: 'ox', prompt: 'Half-reaction at zinc', answer: 'Zn → Zn²⁺ + 2e⁻' },
    { id: 'red', prompt: 'Half-reaction at copper', answer: 'Cu²⁺ + 2e⁻ → Cu' },
    { id: 'flow', prompt: 'Electron flow in the wire', answer: 'from Zn to Cu' },
    { id: 'zn-mass', prompt: 'Zinc electrode over time', answer: 'loses mass' },
    { id: 'cu-mass', prompt: 'Copper electrode over time', answer: 'gains mass' },
    { id: 'voltage', prompt: 'Standard cell voltage', answer: '1.10 V' }
  ],
  distractors: ['Zn²⁺ + 2e⁻ → Zn', 'Cu → Cu²⁺ + 2e⁻', 'from Cu to Zn', '0.42 V', '−1.10 V'],
  render(blanks) {
    const o = id => op(this, id, blanks);
    const d = svgId(this, blanks);
    return frame(this, '0 0 460 330', blanks, `
      ${beaker(40, 130, 140, 110, 0.75)}${beaker(280, 130, 140, 110, 0.75)}
      <path class="bridge" d="M150 175V104H310V175"/>
      ${text(230, 124, 'middle', pair('Salt bridge'), 'note')}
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
      ${text(230, 326, 'middle', `${pair('Electrons in the wire flow')} ${o('flow')}`, 'note')}`);
  }
};


export const diagrams = { catalysis, titration, galvanic };
