import { t } from '../../i18n.js';

// Six skills, each with two exact, terminating answers. Keep the prompt, worked
// substitution and formula together so retries use the same conventions.
export function examQuestions(retry = false) {
  const mass = retry ? 33 : 22;
  const hydrogen = retry ? 8 : 6;
  const volume = retry ? 250 : 500;
  // Limiting reactant: the retry switches which reactant runs out.
  const [h2, o2] = retry ? [10, 3] : [4, 3];
  const water = 2 * Math.min(h2 / 2, o2);
  // Mixing: concentrations in tenths of mol/L and volumes in mL keep the arithmetic exact.
  const [naV, naC, caV, caC] = retry ? [100, 2, 300, 2] : [200, 3, 100, 6];
  const molar = tenths => (tenths / 10).toFixed(2);
  const burned = retry ? 5 : 3;
  return [
    {
      id: 'kp18', skill: t('Amount of substance'), unit: 'mol',
      formula: 'n = m / M', note: t('Use mass in g and molar mass in g/mol.'),
      prompt: t('How many moles are in {mass} g of CO₂? Use 44 g/mol.', { mass }),
      value: mass / 44, work: `n = ${mass} g / (44 g/mol)`
    },
    {
      id: 'kp21', skill: t('Mole ratios'), unit: 'mol',
      formula: 'n(B) = n(A) × ν(B) / ν(A)', note: t('ν denotes a coefficient in the balanced equation.'),
      prompt: t('2H₂ + O₂ → 2H₂O. How many moles of O₂ are needed to react with {hydrogen} mol of H₂ completely?', { hydrogen }),
      value: hydrogen / 2, work: `n(O₂) = ${hydrogen} mol × 1/2`
    },
    {
      id: 'kp24', skill: t('Concentration'), unit: 'mol/L',
      formula: 'c = n / V', note: t('Use final solution volume in litres.'),
      prompt: t('A {volume} mL solution contains 0.20 mol of NaCl. Find its molar concentration.', { volume }),
      value: 0.20 / (volume / 1000), work: `c = 0.20 mol / ${volume / 1000} L`
    },
    {
      id: 'kp22', skill: t('Limiting reactant'), unit: 'mol',
      formula: t('Limiting reactant: smallest n ÷ coefficient'), note: t('Then use the limiting reactant in the mole ratio.'),
      prompt: t('2H₂ + O₂ → 2H₂O. {h2} mol of H₂ is mixed with {o2} mol of O₂. What is the maximum amount of H₂O that can form?', { h2, o2 }),
      value: water,
      work: h2 / 2 < o2 ? `${h2}/2 < ${o2}/1 → H₂: n(H₂O) = ${h2} mol × 2/2` : `${o2}/1 < ${h2}/2 → O₂: n(H₂O) = ${o2} mol × 2/1`
    },
    {
      id: 'kp51', skill: t('Ion concentration after mixing'), unit: 'mol/L',
      formula: '[ion] = n(ion, total) / (V₁ + V₂)', note: t('Use the dissociation equation for ions per formula unit. Assume volumes add.'),
      prompt: t('Mix {naV} mL of {na} mol/L NaCl with {caV} mL of {ca} mol/L CaCl₂. No precipitate forms. Find [Cl⁻].', { naV, na: molar(naC), caV, ca: molar(caC) }),
      value: (naC * naV + 2 * caC * caV) / (10 * (naV + caV)),
      work: `[Cl⁻] = (${molar(naC)} × ${naV} + 2 × ${molar(caC)} × ${caV}) mmol / ${naV + caV} mL`
    },
    {
      id: 'kp50', skill: t('Energy from moles'), unit: 'kJ',
      formula: 'q = (n / coefficient) × ΔH', note: t('ΔH applies to the moles in the balanced equation as written.'),
      prompt: t('2H₂(g) + O₂(g) → 2H₂O(l), ΔH = −572 kJ. How many kilojoules of heat are released when {burned} mol of H₂ burns? Enter a positive number.', { burned }),
      value: burned * 572 / 2, work: `q = (${burned} mol / 2) × 572 kJ`
    }
  ];
}
