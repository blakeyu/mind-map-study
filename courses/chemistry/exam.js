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
      id: 'kp18', skill: t('Amount of substance', '物质的量'), unit: 'mol',
      formula: 'n = m / M', note: t('Use mass in g and molar mass in g/mol.', '质量用 g，摩尔质量用 g/mol。'),
      prompt: t(`How many moles are in ${mass} g of CO₂? Use 44 g/mol.`, `${mass} g CO₂ 的物质的量是多少？摩尔质量取 44 g/mol。`),
      value: mass / 44, work: `n = ${mass} g / (44 g/mol)`
    },
    {
      id: 'kp21', skill: t('Mole ratios', '摩尔比'), unit: 'mol',
      formula: 'n(B) = n(A) × ν(B) / ν(A)', note: t('ν denotes a coefficient in the balanced equation.', 'ν 表示配平后的化学计量系数。'),
      prompt: t(`2H₂ + O₂ → 2H₂O. How many moles of O₂ are needed to react with ${hydrogen} mol of H₂ completely?`, `2H₂ + O₂ → 2H₂O。让 ${hydrogen} mol H₂ 完全反应需要多少摩尔 O₂？`),
      value: hydrogen / 2, work: `n(O₂) = ${hydrogen} mol × 1/2`
    },
    {
      id: 'kp24', skill: t('Concentration', '物质的量浓度'), unit: 'mol/L',
      formula: 'c = n / V', note: t('Use final solution volume in litres.', '用升表示溶液的最终体积。'),
      prompt: t(`A ${volume} mL solution contains 0.20 mol of NaCl. Find its molar concentration.`, `${volume} mL 溶液含有 0.20 mol NaCl。求其物质的量浓度。`),
      value: 0.20 / (volume / 1000), work: `c = 0.20 mol / ${volume / 1000} L`
    },
    {
      id: 'kp22', skill: t('Limiting reactant', '限量反应物'), unit: 'mol',
      formula: t('Limiting reactant: smallest n ÷ coefficient', '限量反应物：n ÷ 系数最小者'), note: t('Then use the limiting reactant in the mole ratio.', '再用限量反应物的物质的量按摩尔比计算。'),
      prompt: t(`2H₂ + O₂ → 2H₂O. ${h2} mol of H₂ is mixed with ${o2} mol of O₂. What is the maximum amount of H₂O that can form?`, `2H₂ + O₂ → 2H₂O。将 ${h2} mol H₂ 与 ${o2} mol O₂ 混合，最多能生成多少摩尔 H₂O？`),
      value: water,
      work: h2 / 2 < o2 ? `${h2}/2 < ${o2}/1 → H₂: n(H₂O) = ${h2} mol × 2/2` : `${o2}/1 < ${h2}/2 → O₂: n(H₂O) = ${o2} mol × 2/1`
    },
    {
      id: 'kp51', skill: t('Ion concentration after mixing', '混合后的离子浓度'), unit: 'mol/L',
      formula: '[ion] = n(ion, total) / (V₁ + V₂)', note: t('Use the dissociation equation for ions per formula unit. Assume volumes add.', '用电离方程式确定每个化学式单位的离子数。假设体积可以相加。'),
      prompt: t(`Mix ${naV} mL of ${molar(naC)} mol/L NaCl with ${caV} mL of ${molar(caC)} mol/L CaCl₂. No precipitate forms. Find [Cl⁻].`, `将 ${naV} mL ${molar(naC)} mol/L NaCl 与 ${caV} mL ${molar(caC)} mol/L CaCl₂ 混合，无沉淀生成。求 [Cl⁻]。`),
      value: (naC * naV + 2 * caC * caV) / (10 * (naV + caV)),
      work: `[Cl⁻] = (${molar(naC)} × ${naV} + 2 × ${molar(caC)} × ${caV}) mmol / ${naV + caV} mL`
    },
    {
      id: 'kp50', skill: t('Energy from moles', '由物质的量求热量'), unit: 'kJ',
      formula: 'q = (n / coefficient) × ΔH', note: t('ΔH applies to the moles in the balanced equation as written.', 'ΔH 对应所写配平方程式中的物质的量。'),
      prompt: t(`2H₂(g) + O₂(g) → 2H₂O(l), ΔH = −572 kJ. How many kilojoules of heat are released when ${burned} mol of H₂ burns? Enter a positive number.`, `2H₂(g) + O₂(g) → 2H₂O(l)，ΔH = −572 kJ。${burned} mol H₂ 燃烧放出多少千焦热量？请填写正数。`),
      value: burned * 572 / 2, work: `q = (${burned} mol / 2) × 572 kJ`
    }
  ];
}
