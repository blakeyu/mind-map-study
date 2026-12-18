import { t } from '../../i18n.js';

// Six skills, each with two exact, terminating answers. Keep the prompt, worked
// substitution and formula together so retries use the same conventions.
export function examQuestions(retry = false) {
  // Integer arithmetic, divided once, so each value equals the decimal a student types.
  const [gas, minutes] = retry ? [45, 3] : [48, 2];
  // ICE in hundredths of mol/L: start H₂ and I₂, then HI at equilibrium.
  const [start, hi] = retry ? [60, 100] : [50, 80];
  const left = start - hi / 2;
  const ksp = retry ? 9 : 4;
  // Weak acid: Ka = 1.0 × 10^−ka and c = 1.0 × 10^−c, so pH = (ka + c) / 2.
  const [ka, c] = retry ? [6, 2] : [5, 1];
  const power = n => `10⁻${'⁰¹²³⁴⁵⁶⁷⁸⁹'[n]}`;
  const acid = retry ? '0.010' : '0.10';
  // Titration: acid mL, base mL, base concentration in mmol/L.
  const [acidMl, baseMl, base] = retry ? [20, 15, 200] : [25, 18, 100];
  const decimal = (value, places) => (value / 10 ** places).toFixed(places);
  // Cell: reduction potentials in hundredths of a volt; the zinc anode is shared.
  const [metal, cathode] = retry ? ['Ag⁺/Ag', 80] : ['Cu²⁺/Cu', 34];
  return [
    {
      id: 'rate-measure', skill: t('Reaction rate'), unit: 'mL/min',
      formula: 'rate = Δ(quantity) / Δt', note: t('Average rate over the time interval.'),
      prompt: t('Zinc reacts with hydrochloric acid and {gas} mL of H₂ is collected in {minutes}.0 min. Find the average rate of H₂ production.', { gas, minutes }),
      value: gas / minutes, work: `rate = ${gas} mL / ${minutes}.0 min`
    },
    {
      id: 'ice', skill: t('Equilibrium constant'), unit: '',
      formula: 'Keq = [products]^coefficients / [reactants]^coefficients', note: t('Use equilibrium concentrations from an ICE table. Leave out solids and liquids.'),
      prompt: t('H₂(g) + I₂(g) ⇌ 2HI(g). A flask starts with {start} mol/L of H₂ and of I₂ and no HI. At equilibrium [HI] = {hi} mol/L. Find Keq.', { start: decimal(start, 2), hi: decimal(hi, 2) }),
      value: hi ** 2 / left ** 2, work: `[H₂] = [I₂] = ${decimal(start, 2)} − ${decimal(hi / 2, 2)} = ${decimal(left, 2)} mol/L; Keq = ${decimal(hi, 2)}² / (${decimal(left, 2)} × ${decimal(left, 2)})`
    },
    {
      id: 'solubility-from-ksp', skill: t('Solubility from Ksp'), unit: '× 10⁻⁵ mol/L',
      formula: 'Ksp = [ions]^coefficients; for AB, Ksp = s²', note: t('s is the molar solubility of the solid.'),
      prompt: t('A salt AB(s) ⇌ A⁺ + B⁻ has Ksp = {ksp}.0 × 10⁻¹⁰. Find its molar solubility s. Enter the number in front of × 10⁻⁵ mol/L.', { ksp }),
      value: Math.sqrt(ksp), work: `s = √(${ksp}.0 × 10⁻¹⁰) = ${Math.sqrt(ksp)}.0 × 10⁻⁵ mol/L`
    },
    {
      id: 'ka', skill: t('pH of a weak acid'), unit: '',
      formula: 'Ka = [H₃O⁺][A⁻] / [HA]; pH = −log[H₃O⁺]', note: t('Assume [HA] at equilibrium is close to its initial concentration.'),
      prompt: t('A weak acid HA has Ka = 1.0 × {ka}. Find the pH of a {acid} mol/L solution.', { ka: power(ka), acid }),
      value: (ka + c) / 2, work: `[H₃O⁺] = √(1.0 × ${power(ka)} × ${acid}) = 1.0 × ${power((ka + c) / 2)} mol/L; pH`
    },
    {
      id: 'titration-calc', skill: t('Titration'), unit: 'mol/L',
      formula: 'n = cV; n(acid) : n(base) from the equation', note: t('Use volumes in litres. HCl and NaOH react 1:1.'),
      prompt: t('{acidMl}.0 mL of HCl is titrated to the equivalence point with {baseMl}.0 mL of {base} mol/L NaOH. Find [HCl].', { acidMl, baseMl, base: decimal(base, 3) }),
      value: base * baseMl / (acidMl * 1000), work: `[HCl] = ${decimal(base, 3)} mol/L × ${baseMl}.0 mL / ${acidMl}.0 mL`
    },
    {
      id: 'cell-voltage', skill: t('Standard cell voltage'), unit: 'V',
      formula: 'E°cell = E°(cathode) − E°(anode)', note: t('Use reduction potentials from the table.'),
      prompt: t('A cell is made from Zn²⁺/Zn (E° = −0.76 V) and {metal} (E° = {cathode} V). Find E°cell.', { metal, cathode: decimal(cathode, 2) }),
      value: (cathode + 76) / 100, work: `E°cell = ${decimal(cathode, 2)} V − (−0.76 V)`
    }
  ];
}
