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
      id: 'rate-measure', skill: t('Reaction rate', '反应速率'), unit: 'mL/min',
      formula: 'rate = Δ(quantity) / Δt', note: t('Average rate over the time interval.', '时间间隔内的平均速率。'),
      prompt: t(`Zinc reacts with hydrochloric acid and ${gas} mL of H₂ is collected in ${minutes}.0 min. Find the average rate of H₂ production.`, `锌与盐酸反应，${minutes}.0 min 内收集到 ${gas} mL H₂。求生成 H₂ 的平均速率。`),
      value: gas / minutes, work: `rate = ${gas} mL / ${minutes}.0 min`
    },
    {
      id: 'ice', skill: t('Equilibrium constant', '平衡常数'), unit: '',
      formula: 'Keq = [products]^coefficients / [reactants]^coefficients', note: t('Use equilibrium concentrations from an ICE table. Leave out solids and liquids.', '用 ICE 表求出平衡浓度。纯固体和纯液体不写入。'),
      prompt: t(`H₂(g) + I₂(g) ⇌ 2HI(g). A flask starts with ${decimal(start, 2)} mol/L of H₂ and of I₂ and no HI. At equilibrium [HI] = ${decimal(hi, 2)} mol/L. Find Keq.`, `H₂(g) + I₂(g) ⇌ 2HI(g)。容器中起始 H₂ 和 I₂ 均为 ${decimal(start, 2)} mol/L，没有 HI。平衡时 [HI] = ${decimal(hi, 2)} mol/L。求 Keq。`),
      value: hi ** 2 / left ** 2, work: `[H₂] = [I₂] = ${decimal(start, 2)} − ${decimal(hi / 2, 2)} = ${decimal(left, 2)} mol/L; Keq = ${decimal(hi, 2)}² / (${decimal(left, 2)} × ${decimal(left, 2)})`
    },
    {
      id: 'solubility-from-ksp', skill: t('Solubility from Ksp', '由 Ksp 求溶解度'), unit: '× 10⁻⁵ mol/L',
      formula: 'Ksp = [ions]^coefficients; for AB, Ksp = s²', note: t('s is the molar solubility of the solid.', 's 为固体的摩尔溶解度。'),
      prompt: t(`A salt AB(s) ⇌ A⁺ + B⁻ has Ksp = ${ksp}.0 × 10⁻¹⁰. Find its molar solubility s. Enter the number in front of × 10⁻⁵ mol/L.`, `某盐 AB(s) ⇌ A⁺ + B⁻ 的 Ksp = ${ksp}.0 × 10⁻¹⁰。求其摩尔溶解度 s。请填写 × 10⁻⁵ mol/L 前面的数字。`),
      value: Math.sqrt(ksp), work: `s = √(${ksp}.0 × 10⁻¹⁰) = ${Math.sqrt(ksp)}.0 × 10⁻⁵ mol/L`
    },
    {
      id: 'ka', skill: t('pH of a weak acid', '弱酸的 pH'), unit: '',
      formula: 'Ka = [H₃O⁺][A⁻] / [HA]; pH = −log[H₃O⁺]', note: t('Assume [HA] at equilibrium is close to its initial concentration.', '可近似认为平衡时 [HA] 约等于起始浓度。'),
      prompt: t(`A weak acid HA has Ka = 1.0 × ${power(ka)}. Find the pH of a ${acid} mol/L solution.`, `弱酸 HA 的 Ka = 1.0 × ${power(ka)}。求 ${acid} mol/L 溶液的 pH。`),
      value: (ka + c) / 2, work: `[H₃O⁺] = √(1.0 × ${power(ka)} × ${acid}) = 1.0 × ${power((ka + c) / 2)} mol/L; pH`
    },
    {
      id: 'titration-calc', skill: t('Titration', '滴定'), unit: 'mol/L',
      formula: 'n = cV; n(acid) : n(base) from the equation', note: t('Use volumes in litres. HCl and NaOH react 1:1.', '体积用升。HCl 与 NaOH 按 1:1 反应。'),
      prompt: t(`${acidMl}.0 mL of HCl is titrated to the equivalence point with ${baseMl}.0 mL of ${decimal(base, 3)} mol/L NaOH. Find [HCl].`, `用 ${decimal(base, 3)} mol/L NaOH 滴定 ${acidMl}.0 mL HCl，到达化学计量点时用去 ${baseMl}.0 mL。求 [HCl]。`),
      value: base * baseMl / (acidMl * 1000), work: `[HCl] = ${decimal(base, 3)} mol/L × ${baseMl}.0 mL / ${acidMl}.0 mL`
    },
    {
      id: 'cell-voltage', skill: t('Standard cell voltage', '标准电池电压'), unit: 'V',
      formula: 'E°cell = E°(cathode) − E°(anode)', note: t('Use reduction potentials from the table.', '使用表中的还原电势。'),
      prompt: t(`A cell is made from Zn²⁺/Zn (E° = −0.76 V) and ${metal} (E° = ${decimal(cathode, 2)} V). Find E°cell.`, `由 Zn²⁺/Zn（E° = −0.76 V）和 ${metal}（E° = ${decimal(cathode, 2)} V）组成原电池。求 E°电池。`),
      value: (cathode + 76) / 100, work: `E°cell = ${decimal(cathode, 2)} V − (−0.76 V)`
    }
  ];
}
