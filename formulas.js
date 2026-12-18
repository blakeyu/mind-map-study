import { t } from './i18n.js';
import { diagrams, diagramFigure, startDiagramTask } from './diagrams.js';

// Formulas grouped by docs/chemistry-formulas-review.md, docs/chemistry12-curriculum-review.md
// docs/physics-formulas-review.md and docs/math10-curriculum-review.md:
// core = named by the BC curriculum, support = commonly taught alongside,
// extension = taught in the app but beyond the course content list.
// Each entry links to the key point that teaches it. Text pairs are [English, Chinese].
const courseNames = { chemistry: ['Chemistry 11', '化学 11'], chemistry12: ['Chemistry 12', '化学 12'], physics: ['Physics 11', '物理 11'], math10: ['Math 10', '数学 10'] };
export const levels = {
  core: ([en, zh]) => [[`Core BC ${en}`, `BC ${zh} 核心公式`], [`Named in the BC ${en} curriculum.`, `BC ${zh} 课程明确要求。`]],
  support: () => [['Also useful', '常用补充公式'], ['Commonly taught alongside the core formulas.', '课堂上通常与核心公式一起学习。']],
  extension: ([en, zh]) => [[`Beyond ${en}`, `超出${zh}范围`], [`Taught in this app but not on the ${en} content list. Check with your teacher.`, `本应用涉及，但不在${zh}内容清单中。请向老师确认是否需要掌握。`]]
};

const f = (id, level, point, name, formula, symbols, use, mistake) => ({ id, level, point, name, formula, symbols, use, mistake });

export const formulas = {
  chemistry: [
    f('molar-mass', 'core', 'kp17', ['Molar mass', '摩尔质量'], 'M = Σ (number of atoms × atomic molar mass)',
      ['M(H₂O) = 2 × 1.008 + 16.00 = 18.02 g/mol', 'M(H₂O) = 2 × 1.008 + 16.00 = 18.02 g/mol'],
      ['Find M from a chemical formula before converting mass and moles.', '在质量与物质的量换算前，先由化学式求 M。'],
      ['Count every atom: Ca(OH)₂ has 2 O and 2 H.', '每个原子都要计入：Ca(OH)₂ 含 2 个 O 和 2 个 H。']),
    f('moles-mass', 'core', 'kp18', ['Moles from mass', '由质量求物质的量'], 'n = m / M',
      ['n amount (mol) · m mass (g) · M molar mass (g/mol)', 'n 物质的量（mol）· m 质量（g）· M 摩尔质量（g/mol）'],
      ['Convert between grams and moles.', '克与摩尔之间的换算。'],
      ['Use the molar mass of the actual particle: O₂ is 32.00 g/mol, not 16.00.', '用实际粒子的摩尔质量：O₂ 是 32.00 g/mol，不是 16.00。']),
    f('particles', 'core', 'kp18', ['Number of particles', '粒子数'], 'N = n × Nₐ',
      ['N particles · n amount (mol) · Nₐ = 6.022 × 10²³ mol⁻¹', 'N 粒子数 · n 物质的量（mol）· Nₐ = 6.022 × 10²³ mol⁻¹'],
      ['Count atoms, molecules or ions.', '计算原子、分子或离子的个数。'],
      ['Say which particle: 1 mol O₂ contains 2 mol O atoms.', '说明是哪种粒子：1 mol O₂ 含 2 mol O 原子。']),
    f('gas-volume', 'core', 'kp31', ['Gas volume at STP', '标准状况下的气体体积'], 'V = n × 22.4 L/mol',
      ['V volume (L) · n amount (mol) · 22.4 L/mol at 0 °C and 101.3 kPa', 'V 体积（L）· n 物质的量（mol）· 0 °C、101.3 kPa 时为 22.4 L/mol'],
      ['Gas volumes in stoichiometry at STP.', '在标准状况下进行气体体积的化学计量计算。'],
      ['Only at STP. At 25 °C and 100 kPa one mole occupies about 24.8 L. Your class may use 22.7 L/mol at 100 kPa.', '只适用于标准状况。25 °C、100 kPa 时约为 24.8 L/mol。有的课堂采用 100 kPa 下的 22.7 L/mol。']),
    f('mole-ratio', 'core', 'kp21', ['Mole ratio', '摩尔比'], 'n(B) = n(A) × b / a',
      ['a, b coefficients of A and B in the balanced equation', 'a、b 为配平方程式中 A 和 B 的系数'],
      ['Go from the moles of one substance to another in a reaction.', '在反应中由一种物质的物质的量求另一种物质。'],
      ['Balance the equation first, and convert to moles: masses are not in the ratio.', '先配平方程式，再换算成物质的量：质量之比不等于系数之比。']),
    f('limiting', 'core', 'kp22', ['Limiting reactant', '限量反应物'], 'Limiting reactant: smallest n ÷ coefficient',
      ['n moles available · coefficient from the balanced equation', 'n 可用的物质的量 · 系数取自配平方程式'],
      ['Two or more reactant amounts are given.', '题目给出两种或以上反应物的量时。'],
      ['Divide by the coefficient before comparing. The smallest mass is not always limiting.', '比较前先除以系数。质量最小的不一定是限量反应物。']),
    f('factor-label', 'core', 'kp49', ['Factor-label method', '因子标记法'], 'given × (wanted unit / given unit) = wanted',
      ['Each conversion factor equals 1, e.g. 1 mol / 18.02 g', '每个换算因子都等于 1，例如 1 mol / 18.02 g'],
      ['Any unit conversion or multi-step calculation.', '任何单位换算或多步计算。'],
      ['Write units on every number. If they do not cancel, the factor is upside down.', '每个数都写单位。单位约不掉，说明换算因子写反了。']),
    f('sig-figs', 'core', 'kp49', ['Significant figures', '有效数字'], '× ÷ → fewest sig figs · + − → fewest decimal places',
      ['Exact counts and defined values do not limit precision', '精确的计数值和定义值不限制精度'],
      ['Reporting every calculated answer.', '报告每一个计算结果时。'],
      ['Keep extra digits during the calculation and round only the final answer.', '计算过程中多保留几位，只对最终结果取舍。']),
    f('enthalpy', 'core', 'kp36', ['Enthalpy change', '焓变'], 'ΔH = H(products) − H(reactants)',
      ['ΔH < 0 exothermic (releases heat) · ΔH > 0 endothermic (absorbs heat)', 'ΔH < 0 放热 · ΔH > 0 吸热'],
      ['Decide whether a reaction releases or absorbs energy.', '判断反应放热还是吸热。'],
      ['Exothermic means ΔH is negative, even though heat is given off.', '放热反应的 ΔH 为负值，虽然体系放出热量。']),
    f('heat-moles', 'core', 'kp50', ['Heat from moles', '由物质的量求热量'], 'q = (n / coefficient) × ΔH',
      ['ΔH for the equation as written · n moles of a substance in it', 'ΔH 对应所写方程式 · n 为其中某物质的物质的量'],
      ['Energy released or absorbed by a given amount of reactant or product.', '一定量反应物或生成物放出或吸收的能量。'],
      ['Divide by that substance’s coefficient; reversing the equation changes the sign of ΔH.', '要除以该物质的系数；方程式反写时 ΔH 变号。']),
    f('molarity', 'core', 'kp24', ['Molar concentration', '物质的量浓度'], 'c = n / V',
      ['c concentration (mol/L) · n solute (mol) · V solution (L)', 'c 浓度（mol/L）· n 溶质（mol）· V 溶液体积（L）'],
      ['Moles, concentration or volume of a solution.', '求溶液的物质的量、浓度或体积。'],
      ['Convert mL to L, and use the volume of solution, not solvent.', '把 mL 换算成 L，并用溶液体积而不是溶剂体积。']),
    f('dilution', 'core', 'kp24', ['Dilution', '稀释'], 'C₁V₁ = C₂V₂',
      ['1 before dilution · 2 after dilution', '1 为稀释前 · 2 为稀释后'],
      ['Adding solvent to a solution: solute moles stay the same.', '向溶液中加溶剂：溶质的物质的量不变。'],
      ['V₂ is the final total volume, not the volume of water added.', 'V₂ 是稀释后的总体积，不是加入水的体积。']),
    f('ion-conc', 'core', 'kp51', ['Ion concentration', '离子浓度'], '[ion] = c(compound) × ions per formula unit',
      ['From the dissociation equation, e.g. CaCl₂ → Ca²⁺ + 2Cl⁻', '由电离方程式得出，例如 CaCl₂ → Ca²⁺ + 2Cl⁻'],
      ['Concentration of one ion in a solution of an ionic compound.', '求离子化合物溶液中某种离子的浓度。'],
      ['Use the coefficient: 0.10 mol/L CaCl₂ gives 0.20 mol/L Cl⁻.', '要乘以系数：0.10 mol/L CaCl₂ 中 Cl⁻ 为 0.20 mol/L。']),
    f('mixing', 'core', 'kp51', ['Mixing two solutions', '两种溶液混合'], '[ion] = n(ion, total) / (V₁ + V₂)',
      ['Add the moles of an ion from both solutions; assume volumes add', '把两种溶液中同种离子的物质的量相加；假设体积可以相加'],
      ['Ion concentrations after mixing, with no precipitate.', '混合后且没有沉淀时的离子浓度。'],
      ['Divide by the total volume, not the volume of one solution.', '要除以总体积，而不是其中一种溶液的体积。']),
    f('percent-error', 'core', 'kp52', ['Percent error', '百分误差'], '% error = |experimental − accepted| / accepted × 100%',
      ['accepted: reference value · experimental: your result', '公认值：参考值 · 实验值：你的结果'],
      ['Judge the accuracy of a lab result.', '评价实验结果的准确度。'],
      ['Divide by the accepted value, not the experimental one.', '除以公认值，而不是实验值。']),
    f('uncertainty', 'core', 'kp52', ['Uncertainty in derived values', '导出量的不确定度'], '+ − → add absolute uncertainties · × ÷ → add percent uncertainties',
      ['e.g. 10.0 ± 0.1 mL has a 1% uncertainty', '例如 10.0 ± 0.1 mL 的百分不确定度为 1%'],
      ['Estimate how uncertain a calculated result is.', '估计计算结果的不确定程度。'],
      ['Convert to percent uncertainty before multiplying or dividing.', '乘除之前先换算成百分不确定度。']),

    f('percent-comp', 'support', 'kp19', ['Percent composition', '质量分数'], '% element = mass of element / mass of compound × 100%',
      ['Use molar masses for one mole of the compound', '可按 1 mol 化合物的摩尔质量计算'],
      ['Composition of a compound by mass.', '求化合物中各元素的质量组成。'],
      ['Multiply the atomic molar mass by the number of those atoms.', '原子摩尔质量要乘以该原子的个数。']),
    f('empirical', 'support', 'kp19', ['Molecular formula multiplier', '分子式倍数'], 'multiplier = M(molecular) / M(empirical)',
      ['Multiply each empirical subscript by the multiplier', '把最简式中的每个下标乘以倍数'],
      ['Find a molecular formula from an empirical formula and molar mass.', '由最简式和摩尔质量求分子式。'],
      ['Find the simplest whole-number mole ratio first; do not round 1.5 to 2.', '先求最简整数摩尔比；不要把 1.5 四舍五入成 2。']),
    f('percent-yield', 'support', 'kp22', ['Percent yield', '产率'], '% yield = actual / theoretical × 100%',
      ['theoretical yield from the limiting reactant', '理论产量由限量反应物计算'],
      ['Compare a lab result with the maximum possible product.', '把实验产量与最大可能产量比较。'],
      ['Base the theoretical yield on the limiting reactant, in the same units as the actual yield.', '理论产量按限量反应物计算，单位与实际产量相同。']),
    f('titration', 'support', 'kp25', ['Titration at equivalence', '滴定终点'], 'c₁V₁ / a = c₂V₂ / b',
      ['a, b coefficients from the balanced equation', 'a、b 为配平方程式中的系数'],
      ['Find an unknown concentration with a standard solution.', '用标准溶液求未知浓度。'],
      ['Include the coefficients: H₂SO₄ needs 2 NaOH.', '要考虑系数：1 个 H₂SO₄ 需要 2 个 NaOH。']),
    f('ppm', 'support', 'kp24', ['Parts per million', '百万分比浓度（ppm）'], 'ppm = mg solute / kg solution',
      ['≈ mg/L in dilute water solutions', '稀水溶液中约等于 mg/L'],
      ['Low concentrations in water testing, e.g. dissolved oxygen or nitrates.', '水质检测中的低浓度，例如溶解氧或硝酸盐。'],
      ['mg/L ≈ ppm only for dilute water solutions.', '只有稀水溶液中 mg/L 才约等于 ppm。']),
    f('density', 'support', 'kp3', ['Density', '密度'], 'd = m / V',
      ['d density (g/mL) · m mass (g) · V volume (mL)', 'd 密度（g/mL）· m 质量（g）· V 体积（mL）'],
      ['Convert the volume of a liquid to mass, then to moles.', '把液体体积换算成质量，再换算成物质的量。'],
      ['Check whether volume is in mL or L.', '注意体积单位是 mL 还是 L。']),
    f('atomic-mass', 'support', 'kp7', ['Average atomic mass', '平均原子质量'], 'average = Σ (isotope mass × fractional abundance)',
      ['Abundance as a decimal: 75% → 0.75', '丰度写成小数：75% → 0.75'],
      ['Atomic mass from isotope data.', '由同位素数据求原子质量。'],
      ['Convert percentages to decimals, and check that abundances add to 1.', '把百分数换成小数，并检查丰度之和为 1。']),

    f('combined-gas', 'extension', 'kp30', ['Combined gas law', '综合气体定律'], 'P₁V₁ / T₁ = P₂V₂ / T₂',
      ['Fixed amount of gas · T in kelvin · Boyle, Charles and Gay-Lussac are special cases', '气体的量不变 · T 用开尔文 · 波义耳、查理和盖-吕萨克定律都是特例'],
      ['A gas changes conditions.', '气体状态发生变化时。'],
      ['Convert °C to K: T = °C + 273.15.', '把 °C 换算成 K：T = °C + 273.15。']),
    f('ideal-gas', 'extension', 'kp30', ['Ideal gas law', '理想气体状态方程'], 'PV = nRT',
      ['R = 8.314 kPa·L/(mol·K) · P in kPa · V in L · T in K', 'R = 8.314 kPa·L/(mol·K) · P 用 kPa · V 用 L · T 用 K'],
      ['Gas amount or volume at any conditions.', '任意条件下的气体的量或体积。'],
      ['Match the units of R to P and V.', 'R 的单位要与 P 和 V 的单位一致。']),
    f('dalton', 'extension', 'kp31', ['Dalton’s law', '道尔顿分压定律'], 'P(total) = P₁ + P₂ + …',
      ['Partial pressure of each gas in a mixture', '混合气体中各气体的分压'],
      ['Gas mixtures, e.g. a gas collected over water.', '混合气体，例如排水法收集的气体。'],
      ['Subtract water vapour pressure for a gas collected over water.', '排水法收集气体时要减去水蒸气压。']),
    f('calorimetry', 'extension', 'kp37', ['Calorimetry', '量热法'], 'q = mcΔT',
      ['m mass (g) · c specific heat, water 4.184 J/(g·°C) · ΔT = final − initial', 'm 质量（g）· c 比热容，水为 4.184 J/(g·°C) · ΔT = 末温 − 初温'],
      ['Heat gained or lost by water or another substance. Also in Physics 11.', '水或其他物质吸收或放出的热量。物理 11 也会学习。'],
      ['Use the mass of the substance whose temperature changes.', '用温度发生变化的那种物质的质量。']),
    f('ph', 'extension', 'kp45', ['pH and pOH', 'pH 与 pOH'], 'pH = −log[H⁺] · pOH = −log[OH⁻] · pH + pOH = 14 (25 °C)',
      ['[H⁺] in mol/L · [H⁺] = 10⁻ᵖᴴ', '[H⁺] 单位为 mol/L · [H⁺] = 10⁻ᵖᴴ'],
      ['Acidity of a dilute solution. Usually taught in Chemistry 12.', '稀溶液的酸碱度。通常在化学 12 学习。'],
      ['A change of 1 pH unit is a tenfold change in [H⁺].', 'pH 变化 1，[H⁺] 变化 10 倍。']),
    f('kc', 'extension', 'kp46', ['Equilibrium constant', '平衡常数'], 'Kc = [C]ᶜ[D]ᵈ / ([A]ᵃ[B]ᵇ)',
      ['For aA + bB ⇌ cC + dD, at equilibrium', '对于 aA + bB ⇌ cC + dD，用平衡浓度'],
      ['Describe the position of an equilibrium. Usually taught in Chemistry 12.', '描述平衡的位置。通常在化学 12 学习。'],
      ['Leave out pure solids and liquids.', '不列入纯固体和纯液体。']),
    f('hess', 'extension', 'kp36', ['Hess’s law', '盖斯定律'], 'ΔH(total) = ΔH₁ + ΔH₂ + …',
      ['Steps that add up to the overall equation', '各步反应相加得到总反应'],
      ['ΔH for a reaction that is hard to measure directly.', '求难以直接测量的反应的 ΔH。'],
      ['Reversing a step changes its sign; multiplying a step multiplies its ΔH.', '某步反写时变号；某步乘以倍数时 ΔH 也乘以该倍数。'])
  ],
  chemistry12: [
    f('rate', 'core', 'rate-measure', ['Average reaction rate', '平均反应速率'], 'rate = Δ(quantity) / Δt',
      ['quantity: gas volume, mass, concentration, pressure… · Δt elapsed time', 'quantity 可为气体体积、质量、浓度、压强等 · Δt 经过的时间'],
      ['Calculate a rate from experimental data.', '由实验数据计算反应速率。'],
      ['Always include units, such as mL/min or mol/(L·s). A rate of consumption and a rate of production differ by the mole ratio.', '一定要写单位，例如 mL/min 或 mol/(L·s)。反应物的消耗速率与生成物的生成速率按摩尔比换算。']),
    f('pe-diagram', 'core', 'pe-diagram', ['Activation energy and ΔH', '活化能与 ΔH'], 'Ea = PE(activated complex) − PE(reactants); ΔH = PE(products) − PE(reactants)',
      ['PE potential energy (kJ) read from the diagram', 'PE 从势能图上读出的势能（kJ）'],
      ['Reading a potential energy diagram.', '读势能图时。'],
      ['Ea is measured from the reactants up to the peak, not from zero. ΔH is negative when products are lower.', 'Ea 从反应物量到峰顶，而不是从零开始。生成物较低时 ΔH 为负。']),
    f('ea-reverse', 'support', 'pe-diagram', ['Reverse activation energy', '逆反应活化能'], 'Ea(reverse) = Ea(forward) − ΔH',
      ['Ea(forward) and ΔH in kJ', 'Ea(正) 和 ΔH，单位 kJ'],
      ['Finding the activation energy of the reverse reaction.', '求逆反应的活化能。'],
      ['Keep the sign of ΔH: for ΔH = −30 kJ, Ea(reverse) = Ea + 30 kJ.', '保留 ΔH 的正负号：ΔH = −30 kJ 时，Ea(逆) = Ea + 30 kJ。']),
    f('keq', 'core', 'keq-expression', ['Equilibrium constant', '平衡常数'], 'aA + bB ⇌ cC + dD:  Keq = [C]ᶜ[D]ᵈ / ([A]ᵃ[B]ᵇ)',
      ['[ ] equilibrium concentrations (mol/L) · a, b, c, d coefficients', '[ ] 平衡浓度（mol/L）· a、b、c、d 为系数'],
      ['Writing or calculating an equilibrium constant.', '书写或计算平衡常数。'],
      ['Leave out pure solids and liquids. Only temperature changes the value of Keq.', '纯固体和纯液体不写入。只有温度能改变 Keq 的数值。']),
    f('ice', 'core', 'ice', ['ICE table', 'ICE 表'], 'Equilibrium = Initial + Change;  changes follow the coefficients',
      ['I initial · C change · E equilibrium concentrations (mol/L)', 'I 起始浓度 · C 变化量 · E 平衡浓度（mol/L）'],
      ['Some equilibrium concentrations are missing.', '缺少部分平衡浓度时。'],
      ['Use concentrations, not moles: divide by the volume first. Changes, not equilibrium amounts, are in the mole ratio.', '用浓度而不是物质的量：先除以体积。按摩尔比的是变化量，而不是平衡量。']),
    f('trial-keq', 'support', 'keq-meaning', ['Trial value Q', '试验值 Q'], 'Q < Keq → shifts right;  Q > Keq → shifts left;  Q = Keq → at equilibrium',
      ['Q has the same form as Keq but uses current concentrations', 'Q 与 Keq 的形式相同，但用当前浓度'],
      ['Predict which way a mixture will shift.', '判断混合物向哪个方向移动。'],
      ['Q compares to Keq at the same temperature.', 'Q 要与同一温度下的 Keq 比较。']),
    f('ksp', 'core', 'ksp-expression', ['Solubility product', '溶度积'], 'AₓBᵧ(s) ⇌ xAʸ⁺ + yBˣ⁻:  Ksp = [Aʸ⁺]ˣ[Bˣ⁻]ʸ',
      ['[ ] ion concentrations in a saturated solution (mol/L)', '[ ] 饱和溶液中的离子浓度（mol/L）'],
      ['Any solubility equilibrium.', '任何溶解平衡。'],
      ['The solid is not in the expression. Raise each ion to its coefficient.', '固体不写入表达式。每个离子以其系数为幂。']),
    f('ksp-solubility', 'core', 'ksp-from-solubility', ['Ksp and molar solubility', 'Ksp 与摩尔溶解度'], 'AB: Ksp = s²;  AB₂ or A₂B: Ksp = 4s³',
      ['s molar solubility (mol/L)', 's 摩尔溶解度（mol/L）'],
      ['Convert between solubility and Ksp.', '溶解度与 Ksp 之间的换算。'],
      ['For AB₂, [B⁻] = 2s and it is squared: (2s)² = 4s². Convert g/L to mol/L first.', '对于 AB₂，[B⁻] = 2s，且要平方：(2s)² = 4s²。先把 g/L 换算成 mol/L。']),
    f('trial-ksp', 'core', 'trial-ksp', ['Predicting a precipitate', '判断是否生成沉淀'], 'Trial ion product > Ksp → precipitate forms',
      ['Trial ion product uses the concentrations after mixing', '试验离子积用混合后的浓度计算'],
      ['Two solutions are mixed.', '两种溶液混合时。'],
      ['Dilute each ion for the total volume before multiplying.', '相乘之前先按总体积稀释每种离子。']),
    f('max-ion', 'core', 'max-concentration', ['Maximum ion concentration', '最大离子浓度'], '[Cl⁻]max = Ksp / [Ag⁺]',
      ['Rearranged Ksp for the unknown ion', '把 Ksp 变形求未知离子浓度'],
      ['How much of an ion can be present before precipitation starts.', '求开始沉淀前某离子的最大浓度。'],
      ['For a 1:2 salt take a square root: [I⁻]max = √(Ksp / [Pb²⁺]).', '对于 1:2 型盐要开平方：[I⁻]max = √(Ksp / [Pb²⁺])。']),
    f('kw', 'core', 'kw', ['Ion product of water', '水的离子积'], 'Kw = [H₃O⁺][OH⁻] = 1.00 × 10⁻¹⁴ at 25 °C',
      ['[H₃O⁺], [OH⁻] in mol/L', '[H₃O⁺]、[OH⁻] 单位 mol/L'],
      ['Convert between [H₃O⁺] and [OH⁻].', '[H₃O⁺] 与 [OH⁻] 之间的换算。'],
      ['The value 1.00 × 10⁻¹⁴ applies only at 25 °C.', '1.00 × 10⁻¹⁴ 只适用于 25 °C。']),
    f('ph', 'core', 'ph', ['pH and pOH', 'pH 与 pOH'], 'pH = −log[H₃O⁺];  pOH = −log[OH⁻];  pH + pOH = 14.00',
      ['log base 10 · at 25 °C', '以 10 为底的对数 · 25 °C'],
      ['Any acid or base concentration problem.', '任何酸碱浓度问题。'],
      ['Decimal places in pH = significant figures in the concentration.', 'pH 的小数位数 = 浓度的有效数字位数。']),
    f('h3o-from-ph', 'core', 'ph', ['Concentration from pH', '由 pH 求浓度'], '[H₃O⁺] = 10^(−pH);  [OH⁻] = 10^(−pOH)',
      ['pH, pOH dimensionless · concentrations in mol/L', 'pH、pOH 无单位 · 浓度单位 mol/L'],
      ['A pH is given and you need a concentration.', '已知 pH，求浓度。'],
      ['Use the negative sign: pH 3.00 gives 1.0 × 10⁻³, not 1000.', '注意负号：pH 3.00 对应 1.0 × 10⁻³，而不是 1000。']),
    f('ka', 'core', 'ka', ['Acid ionization constant', '酸电离常数'], 'Ka = [H₃O⁺][A⁻] / [HA]',
      ['HA weak acid · A⁻ conjugate base · concentrations at equilibrium', 'HA 弱酸 · A⁻ 共轭碱 · 平衡浓度'],
      ['pH of a weak acid, or Ka from a measured pH.', '求弱酸的 pH，或由测得的 pH 求 Ka。'],
      ['Water is left out. For a strong acid, do not use Ka: it ionizes completely.', '水不写入。强酸完全电离，不用 Ka。']),
    f('weak-approx', 'support', 'ka', ['Weak acid approximation', '弱酸近似'], '[H₃O⁺] ≈ √(Ka × c₀)',
      ['c₀ initial acid concentration (mol/L)', 'c₀ 酸的起始浓度（mol/L）'],
      ['Quick pH of a weak acid when ionization is small.', '电离程度很小时快速求弱酸的 pH。'],
      ['Valid when only a few percent ionizes. Use the same idea with Kb for weak bases.', '只在电离百分率很小时适用。弱碱用 Kb 同理计算。']),
    f('percent-ionization', 'support', 'ka-from-ph', ['Percent ionization', '电离百分率'], '% ionization = [H₃O⁺] / c₀ × 100%',
      ['[H₃O⁺] at equilibrium · c₀ initial acid concentration', '[H₃O⁺] 为平衡浓度 · c₀ 为酸的起始浓度'],
      ['Compare how much weak acids ionize.', '比较弱酸的电离程度。'],
      ['Divide by the initial concentration, not the equilibrium one.', '除以起始浓度，而不是平衡浓度。']),
    f('kb', 'core', 'kb', ['Base ionization constant', '碱电离常数'], 'Kb = [HB⁺][OH⁻] / [B]',
      ['B weak base · HB⁺ conjugate acid', 'B 弱碱 · HB⁺ 共轭酸'],
      ['pH of a weak base or of a basic salt.', '求弱碱或碱性盐溶液的 pH。'],
      ['Kb gives [OH⁻]: find pOH first, then pH = 14.00 − pOH.', '由 Kb 求出的是 [OH⁻]：先求 pOH，再用 pH = 14.00 − pOH。']),
    f('ka-kb', 'core', 'kb', ['Conjugate pair constants', '共轭酸碱对常数'], 'Ka × Kb = Kw',
      ['Ka of the acid and Kb of its conjugate base', '酸的 Ka 与其共轭碱的 Kb'],
      ['The table gives Ka, but you need Kb for its conjugate base.', '表中给出 Ka，但需要其共轭碱的 Kb 时。'],
      ['Use the Ka of the conjugate acid: for F⁻, use Ka of HF.', '要用共轭酸的 Ka：求 F⁻ 时用 HF 的 Ka。']),
    f('titration', 'core', 'titration-calc', ['Titration', '滴定'], 'n = cV;  n(acid) / n(base) = coefficient ratio',
      ['c concentration (mol/L) · V volume (L)', 'c 浓度（mol/L）· V 体积（L）'],
      ['Find an unknown concentration at the equivalence point.', '在化学计量点求未知浓度。'],
      ['Use the balanced equation: H₂SO₄ needs 2 NaOH. Convert mL to L.', '要用配平方程式：H₂SO₄ 需要 2 个 NaOH。把 mL 换算成 L。']),
    f('indicator', 'core', 'indicator', ['Indicator transition point', '指示剂变色点'], 'At the transition point [HInd] = [Ind⁻], so Ka(indicator) = [H₃O⁺]',
      ['HInd and Ind⁻ the two coloured forms', 'HInd 和 Ind⁻ 为两种颜色的形式'],
      ['Find Ka of an indicator, or choose an indicator for a titration.', '求指示剂的 Ka，或为滴定选择指示剂。'],
      ['The transition pH should fall in the steep part of the titration curve.', '变色点 pH 应落在滴定曲线的陡峭部分。']),
    f('redox-ratio', 'core', 'redox-titration', ['Redox titration', '氧化还原滴定'], 'n(analyte) = n(titrant) × electron-balanced coefficient ratio',
      ['MnO₄⁻ + 5Fe²⁺ → Mn²⁺ + 5Fe³⁺: n(Fe²⁺) = 5 × n(MnO₄⁻)', 'MnO₄⁻ + 5Fe²⁺ → Mn²⁺ + 5Fe³⁺：n(Fe²⁺) = 5 × n(MnO₄⁻)'],
      ['Find grams, moles or concentration from a redox titration.', '由氧化还原滴定求克数、物质的量或浓度。'],
      ['Balance the redox equation first; the ratio is rarely 1:1.', '先配平氧化还原方程式；比例很少是 1:1。']),
    f('oxidation-sum', 'support', 'oxidation-number', ['Oxidation numbers', '氧化数'], 'Σ oxidation numbers = overall charge',
      ['O usually −2 · H usually +1 · elements 0', 'O 通常为 −2 · H 通常为 +1 · 单质为 0'],
      ['Find the oxidation number of one atom in a formula.', '求化学式中某原子的氧化数。'],
      ['Multiply by the number of atoms: Cr₂O₇²⁻ has 7 O at −2.', '要乘以原子个数：Cr₂O₇²⁻ 中有 7 个 −2 价的 O。']),
    f('cell-voltage', 'core', 'cell-voltage', ['Standard cell voltage', '标准电池电压'], 'E°cell = E°(cathode) − E°(anode)',
      ['E° standard reduction potentials (V) from the table', 'E° 表中的标准还原电势（V）'],
      ['Voltage of an electrochemical cell; positive means spontaneous.', '求原电池的电压；为正表示自发。'],
      ['Do not multiply E° by coefficients when you balance electrons.', '配平电子时，不要把 E° 乘以系数。']),
    f('min-voltage', 'core', 'min-voltage', ['Minimum electrolysis voltage', '电解最低电压'], 'V(min) = −E°cell for the forced reaction',
      ['E°cell negative for a non-spontaneous reaction', '非自发反应的 E°电池为负'],
      ['Predict the voltage an electrolytic cell needs.', '预测电解池所需的电压。'],
      ['In water, check whether water is oxidized or reduced more easily than the ions.', '在水溶液中，要考虑水是否比离子更容易被氧化或还原。'])
  ],
  math10: [
    f('exponent-laws', 'core', 'exponent-laws', ['Exponent laws', '指数运算法则'], 'aᵐ · aⁿ = aᵐ⁺ⁿ;  aᵐ ÷ aⁿ = aᵐ⁻ⁿ;  (aᵐ)ⁿ = aᵐⁿ',
      ['a base · m, n integer exponents', 'a 为底数 · m、n 为整数指数'],
      ['Simplify products, quotients and powers with the same base.', '化简同底数幂的乘、除和乘方。'],
      ['Add exponents when multiplying, not when raising a power to a power: (x³)² = x⁶, not x⁵.', '相乘时指数相加，幂的乘方不是相加：(x³)² = x⁶，而不是 x⁵。']),
    f('power-product', 'core', 'exponent-laws', ['Power of a product or quotient', '积与商的乘方'], '(ab)ⁿ = aⁿbⁿ;  (a / b)ⁿ = aⁿ / bⁿ',
      ['The exponent applies to every factor inside the brackets', '指数作用于括号内的每个因数'],
      ['Brackets with a coefficient and variables, such as (2x)³.', '括号内有系数和字母时，例如 (2x)³。'],
      ['Raise the coefficient too: (2x)³ = 8x³, not 2x³. This does not work for sums: (a + b)² ≠ a² + b².', '系数也要乘方：(2x)³ = 8x³，而不是 2x³。这对和不成立：(a + b)² ≠ a² + b²。']),
    f('zero-negative', 'core', 'zero-negative', ['Zero and negative exponents', '零指数与负指数'], 'a⁰ = 1;  a⁻ⁿ = 1 / aⁿ  (a ≠ 0)',
      ['a nonzero base · n integer', 'a 为非零底数 · n 为整数'],
      ['Rewrite answers with positive exponents.', '把结果写成正指数形式。'],
      ['A negative exponent gives a reciprocal, not a negative number: 2⁻³ = 1/8.', '负指数表示倒数，而不是负数：2⁻³ = 1/8。']),
    f('gcf-lcm', 'core', 'gcf-lcm', ['GCF and LCM from prime factors', '用质因数求最大公因数和最小公倍数'], 'GCF: shared primes, smallest exponents;  LCM: all primes, largest exponents',
      ['72 = 2³ × 3², 120 = 2³ × 3 × 5 → GCF 24, LCM 360', '72 = 2³ × 3²，120 = 2³ × 3 × 5 → 最大公因数 24，最小公倍数 360'],
      ['Grouping into equal sets (GCF) or finding when cycles line up (LCM).', '平均分组（最大公因数），或求周期何时重合（最小公倍数）。'],
      ['Do not mix them up: the LCM is at least as large as both numbers; the GCF is at most the smaller one.', '不要混淆：最小公倍数不小于两个数，最大公因数不大于较小的数。']),
    f('distributive', 'core', 'distributive', ['Distributive property', '分配律'], 'a(b + c) = ab + ac',
      ['a monomial · b, c terms', 'a 为单项式 · b、c 为各项'],
      ['Multiply a monomial by a polynomial.', '单项式乘多项式。'],
      ['Multiply every term, including the last one and its sign.', '每一项都要乘到，包括最后一项及其符号。']),
    f('binomial', 'core', 'binomial-product', ['Product of two binomials', '两个二项式的积'], '(a + b)(c + d) = ac + ad + bc + bd',
      ['Four products, then collect like terms', '四个乘积，再合并同类项'],
      ['Expand (x + 3)(x − 5) and similar products.', '展开 (x + 3)(x − 5) 一类的乘积。'],
      ['Collect the two middle terms: (x + 3)(x − 5) = x² − 2x − 15.', '合并中间两项：(x + 3)(x − 5) = x² − 2x − 15。']),
    f('square-binomial', 'core', 'special-products', ['Square of a binomial', '二项式的平方'], '(a + b)² = a² + 2ab + b²;  (a − b)² = a² − 2ab + b²',
      ['a, b terms of the binomial', 'a、b 为二项式的两项'],
      ['Expand a binomial squared quickly.', '快速展开二项式的平方。'],
      ['Do not forget the middle term 2ab: (x + 5)² = x² + 10x + 25.', '不要漏掉中间项 2ab：(x + 5)² = x² + 10x + 25。']),
    f('common-factor', 'core', 'common-factor', ['Common factor', '提取公因式'], 'ab + ac = a(b + c)',
      ['a greatest common factor of all terms', 'a 为各项的最大公因式'],
      ['The first step of every factoring problem.', '每道因式分解题的第一步。'],
      ['Take out the greatest common factor, including variables: 6x³ − 9x² = 3x²(2x − 3).', '提取最大公因式，包括字母：6x³ − 9x² = 3x²(2x − 3)。']),
    f('trinomial', 'core', 'trinomial', ['Factoring x² + bx + c', '分解 x² + bx + c'], 'x² + bx + c = (x + p)(x + q), where pq = c and p + q = b',
      ['p, q integers', 'p、q 为整数'],
      ['A trinomial with leading coefficient 1.', '首项系数为 1 的三项式。'],
      ['Check the signs: if c is negative, p and q have opposite signs.', '注意符号：c 为负数时，p 和 q 异号。']),
    f('difference-squares', 'core', 'difference-squares', ['Difference of squares', '平方差'], 'a² − b² = (a − b)(a + b)',
      ['a, b square roots of the two terms', 'a、b 为两项的平方根'],
      ['Two perfect squares separated by a minus sign.', '两个完全平方数之间是减号时。'],
      ['A sum of squares, a² + b², does not factor over the integers.', '平方和 a² + b² 在整数范围内不能分解。']),
    f('function-notation', 'core', 'function-notation', ['Function notation', '函数记号'], 'f(a) = the output when x = a',
      ['f name of the function · x input', 'f 为函数名 · x 为输入'],
      ['Evaluate a function, or find the input for a given output.', '求函数值，或由输出求输入。'],
      ['f(x) is not f × x. f(4) = 10 means the point (4, 10) is on the graph.', 'f(x) 不是 f × x。f(4) = 10 表示点 (4, 10) 在图像上。']),
    f('slope', 'core', 'slope', ['Slope', '斜率'], 'm = rise / run = (y₂ − y₁) / (x₂ − x₁)',
      ['(x₁, y₁), (x₂, y₂) two points on the line', '(x₁, y₁)、(x₂, y₂) 为直线上的两点'],
      ['Slope between two points or from a graph.', '求两点间或图像上的斜率。'],
      ['Subtract in the same order top and bottom. A vertical line has undefined slope.', '分子分母按相同顺序相减。竖直线的斜率不存在。']),
    f('slope-intercept', 'core', 'slope-intercept', ['Slope-intercept form', '斜截式'], 'y = mx + b',
      ['m slope · b y-intercept', 'm 为斜率 · b 为 y 轴截距'],
      ['Graph a line or read its slope and intercept.', '画直线，或读出斜率和截距。'],
      ['Solve for y first: in 2x + y = 5, the slope is −2, not 2.', '先解出 y：在 2x + y = 5 中，斜率是 −2，而不是 2。']),
    f('point-slope', 'core', 'point-slope', ['Point-slope form', '点斜式'], 'y − y₁ = m(x − x₁)',
      ['m slope · (x₁, y₁) a point on the line', 'm 为斜率 · (x₁, y₁) 为直线上一点'],
      ['Write a line from a slope and a point, or from two points.', '由斜率和一点，或由两点写出直线方程。'],
      ['Subtracting a negative coordinate gives a plus: through (2, −1), y + 1 = m(x − 2).', '减去负坐标要变成加号：经过 (2, −1) 时，y + 1 = m(x − 2)。']),
    f('general-form', 'core', 'general-form', ['General form', '一般式'], 'Ax + By + C = 0;  m = −A / B',
      ['A, B, C integers, A ≥ 0', 'A、B、C 为整数，A ≥ 0'],
      ['Write a final answer in general form, or find intercepts quickly.', '把结果写成一般式，或快速求截距。'],
      ['Clear fractions and make A positive: y = (2/3)x − 4 becomes 2x − 3y − 12 = 0.', '去分母并使 A 为正：y = (2/3)x − 4 变为 2x − 3y − 12 = 0。']),
    f('parallel-perpendicular', 'core', 'parallel-perpendicular', ['Parallel and perpendicular lines', '平行线与垂直线'], 'parallel: m₁ = m₂;  perpendicular: m₁ × m₂ = −1',
      ['m₁, m₂ slopes of the two lines', 'm₁、m₂ 为两条直线的斜率'],
      ['Write a line parallel or perpendicular to a given line.', '写出与已知直线平行或垂直的直线。'],
      ['Perpendicular: flip and change the sign. 2/3 becomes −3/2, not −2/3.', '垂直：取倒数并变号。2/3 变为 −3/2，而不是 −2/3。']),
    f('horizontal-vertical', 'core', 'horizontal-vertical', ['Horizontal and vertical lines', '水平线与竖直线'], 'horizontal: y = k (m = 0);  vertical: x = k (m undefined)',
      ['k a constant', 'k 为常数'],
      ['A line through a point parallel to an axis.', '经过某点且平行于坐标轴的直线。'],
      ['A horizontal line is y = k, even though it runs along the x direction.', '水平线是 y = k，虽然它沿 x 方向延伸。']),
    f('common-difference', 'core', 'common-difference', ['Common difference', '公差'], 'd = tₙ₊₁ − tₙ',
      ['tₙ any term · tₙ₊₁ the next term', 'tₙ 为任一项 · tₙ₊₁ 为下一项'],
      ['Check whether a sequence is arithmetic.', '判断数列是否为等差数列。'],
      ['Subtract a term from the one after it, so a decreasing sequence has a negative d.', '用后一项减前一项，所以递减数列的 d 为负。']),
    f('general-term', 'core', 'general-term', ['General term', '通项公式'], 'tₙ = t₁ + (n − 1)d',
      ['t₁ first term · d common difference · n term number', 't₁ 为首项 · d 为公差 · n 为项数'],
      ['Find any term, or which term has a given value.', '求任意一项，或某个值是第几项。'],
      ['Use n − 1, not n: t₁ already counts as the first term.', '要用 n − 1，而不是 n：t₁ 已经是第一项。']),
    f('series', 'support', 'series', ['Arithmetic series', '等差数列求和'], 'Sₙ = n(t₁ + tₙ) / 2',
      ['Sₙ sum of the first n terms', 'Sₙ 为前 n 项之和'],
      ['Add many terms of an arithmetic sequence (a curriculum extension).', '求等差数列多项之和（课程拓展内容）。'],
      ['Find tₙ first with the general term.', '先用通项公式求出 tₙ。']),
    f('pythagorean', 'core', 'pythagorean', ['Pythagorean theorem', '勾股定理'], 'a² + b² = c²',
      ['a, b legs · c hypotenuse', 'a、b 为直角边 · c 为斜边'],
      ['A missing side of a right triangle when two sides are known.', '已知直角三角形两边，求第三边。'],
      ['c must be the hypotenuse, the longest side. For a leg, subtract: b² = c² − a².', 'c 必须是斜边，即最长的边。求直角边时要相减：b² = c² − a²。']),
    f('trig-ratios', 'core', 'trig-ratios', ['Primary trigonometric ratios', '基本三角比'], 'sin θ = opp / hyp;  cos θ = adj / hyp;  tan θ = opp / adj',
      ['opp opposite θ · adj adjacent to θ · hyp hypotenuse', 'opp 为 θ 的对边 · adj 为 θ 的邻边 · hyp 为斜边'],
      ['A missing side when one side and an acute angle are known.', '已知一边和一个锐角，求未知边。'],
      ['Label the sides from the angle you are using. Use degree mode.', '根据所用的角标注各边。使用角度模式。']),
    f('inverse-trig', 'core', 'missing-angle', ['Finding an angle', '求角'], 'θ = sin⁻¹(opp / hyp) = cos⁻¹(adj / hyp) = tan⁻¹(opp / adj)',
      ['sin⁻¹, cos⁻¹, tan⁻¹ inverse ratio keys', 'sin⁻¹、cos⁻¹、tan⁻¹ 为反三角函数键'],
      ['A missing angle when two sides are known.', '已知两边，求未知角。'],
      ['sin⁻¹ is not 1 / sin: it gives the angle whose sine is the ratio.', 'sin⁻¹ 不是 1 / sin：它给出正弦值等于该比值的角。']),
    f('angle-sum', 'support', 'missing-angle', ['Acute angles of a right triangle', '直角三角形的两个锐角'], 'A + B = 90°',
      ['A, B the two acute angles', 'A、B 为两个锐角'],
      ['Find the second acute angle without another ratio.', '不用三角比即可求出另一个锐角。'],
      ['Only in a right triangle; all three angles of any triangle add to 180°.', '只适用于直角三角形；任何三角形三个内角之和为 180°。']),
    f('gross-pay', 'core', 'gross-pay', ['Gross pay with overtime', '含加班的税前收入'], 'gross pay = regular hours × rate + overtime hours × 1.5 × rate',
      ['rate hourly wage ($/h) · overtime usually after 8 h/day or 40 h/week in BC', 'rate 为时薪（加元/小时）· 卑诗省一般在每天 8 小时或每周 40 小时后算加班'],
      ['Weekly or biweekly pay for hourly work.', '计算按小时计酬的周薪或双周薪。'],
      ['Count only the extra hours at 1.5 times, not all hours.', '只有超出的小时按 1.5 倍计算，不是全部小时。']),
    f('commission', 'core', 'commission', ['Commission', '佣金'], 'commission = rate × sales;  gross pay = base salary + commission',
      ['rate as a decimal: 5% = 0.05', '佣金率用小数表示：5% = 0.05'],
      ['Sales jobs paid partly or fully on commission.', '部分或全部按佣金计酬的销售工作。'],
      ['Convert the percentage to a decimal before multiplying.', '相乘前先把百分数化为小数。']),
    f('net-pay', 'core', 'net-pay', ['Net pay', '税后收入'], 'net pay = gross pay − (CPP + EI + income tax + other deductions)',
      ['CPP Canada Pension Plan · EI Employment Insurance', 'CPP 为加拿大退休金计划 · EI 为就业保险'],
      ['How much of your pay you actually receive.', '计算实际到手的工资。'],
      ['Deduction amounts change every year; use the pay stub or CRA tables, not a memorized rate.', '扣款金额每年都会变化；以工资单或 CRA 表格为准，不要死记某个比率。']),
    f('tax-brackets', 'support', 'tax-brackets', ['Tax by brackets', '按税级计税'], 'tax = Σ (bracket rate × income within that bracket)',
      ['Each rate applies only to the income inside its bracket', '每个税率只适用于该税级内的收入'],
      ['Estimate income tax with progressive rates.', '用累进税率估算所得税。'],
      ['Do not apply the top rate to all income; that overstates the tax.', '不要把最高税率用于全部收入，否则会高估税款。'])
  ],
  physics: [
    f('components', 'core', 'components', ['Vector components', '矢量分量'], 'Aₓ = A cos θ · Aᵧ = A sin θ',
      ['θ measured from the +x axis', 'θ 从 +x 轴量起'],
      ['Split a force, velocity or displacement into x and y parts.', '把力、速度或位移分解为 x 和 y 分量。'],
      ['Use cos for the side next to the angle; check the angle is measured from the axis you think.', '与角相邻的边用 cos；确认角是从哪条轴量起的。']),
    f('resultant', 'core', 'resultant', ['Resultant vector', '合矢量'], 'R = √(Rₓ² + Rᵧ²) · θ = tan⁻¹(Rᵧ / Rₓ)',
      ['Rₓ, Rᵧ sums of the components', 'Rₓ、Rᵧ 为各分量之和'],
      ['Add vectors that are not in a straight line.', '相加不在同一直线上的矢量。'],
      ['Add components first; 3 m east plus 4 m north is 5 m, not 7 m.', '先把分量相加；向东 3 m 加向北 4 m 是 5 m，不是 7 m。']),
    f('slope', 'core', 'slope', ['Slope of a graph', '图像的斜率'], 'slope = Δy / Δx',
      ['Use two far-apart points on the best-fit line', '在最佳拟合线上取两个相距较远的点'],
      ['Speed from position–time, acceleration from velocity–time, resistance from V–I.', '位置–时间图求速度，速度–时间图求加速度，V–I 图求电阻。'],
      ['Read points from the line, not the data, and keep units.', '从拟合线上读点，而不是从数据点上读，并保留单位。']),
    f('graph-area', 'core', 'area', ['Area under a graph', '图像下的面积'], 'area under v–t = Δx · area under F–d = W',
      ['Area below the axis counts as negative', '轴下方的面积记为负'],
      ['Displacement from a velocity–time graph, work from a force–displacement graph.', '由速度–时间图求位移，由力–位移图求功。'],
      ['Multiply the axis units to check what the area means.', '把两个坐标轴的单位相乘，确认面积的物理意义。']),
    f('velocity', 'core', 'uniform', ['Uniform velocity', '匀速运动'], 'v = Δx / Δt · x = x₀ + vt',
      ['x position (m) · v velocity (m/s) · t time (s)', 'x 位置（m）· v 速度（m/s）· t 时间（s）'],
      ['Constant velocity: a straight position–time graph.', '速度不变：位置–时间图为直线。'],
      ['Velocity has a sign; speed does not.', '速度有正负号，速率没有。']),
    f('acceleration', 'core', 'acceleration', ['Acceleration', '加速度'], 'a = Δv / Δt',
      ['a acceleration (m/s²) · Δv = v − v₀', 'a 加速度（m/s²）· Δv = v − v₀'],
      ['How fast velocity changes.', '速度变化的快慢。'],
      ['Negative acceleration does not always mean slowing down.', '加速度为负不一定表示减速。']),
    f('kin-v', 'core', 'kinematics', ['Velocity–time equation', '速度–时间公式'], 'v = v₀ + at',
      ['Constant acceleration', '加速度恒定'],
      ['Find final velocity or time; no displacement involved.', '求末速度或时间，不涉及位移。'],
      ['Choose a positive direction and keep signs consistent.', '先选定正方向，正负号要一致。']),
    f('kin-x', 'core', 'kinematics', ['Displacement–time equation', '位移–时间公式'], 'Δx = v₀t + ½at²',
      ['Constant acceleration', '加速度恒定'],
      ['Find displacement when time is known.', '已知时间时求位移。'],
      ['Square only t, not the whole term.', '只对 t 平方，不是整项平方。']),
    f('kin-vx', 'core', 'kinematics', ['Velocity–displacement equation', '速度–位移公式'], 'v² = v₀² + 2aΔx',
      ['Constant acceleration', '加速度恒定'],
      ['Time is unknown and not asked for.', '时间未知，也不需要求时间。'],
      ['Take the square root at the end and choose the sign from the situation.', '最后再开平方，并根据情境确定正负。']),
    f('free-fall', 'core', 'vertical', ['Vertical motion under gravity', '竖直方向的重力运动'], 'vᵧ = v₀ᵧ − gt · Δy = v₀ᵧt − ½gt²',
      ['Up positive · g = 9.8 m/s²', '向上为正 · g = 9.8 m/s²'],
      ['Tosses, drops and the vertical part of a projectile.', '竖直上抛、自由落体以及抛体的竖直分运动。'],
      ['At the top vᵧ = 0, but acceleration is still g downward.', '最高点 vᵧ = 0，但加速度仍为向下的 g。']),
    f('horizontal-launch', 'core', 'horizontal', ['Horizontal launch', '平抛运动'], 'Δx = vₓt · t = √(2h / g)',
      ['vₓ stays constant without air resistance', '忽略空气阻力时 vₓ 不变'],
      ['An object leaves a table or cliff horizontally.', '物体从桌边或悬崖水平飞出。'],
      ['Time comes from the vertical motion only.', '时间只由竖直方向的运动决定。']),
    f('launch', 'core', 'angled', ['Angled launch', '斜抛运动'], 'v₀ₓ = v₀ cos θ · v₀ᵧ = v₀ sin θ',
      ['θ above the horizontal', 'θ 为与水平方向的夹角'],
      ['Split the launch velocity, then treat x and y separately.', '先分解初速度，再分别处理 x 和 y 方向。'],
      ['Only vᵧ changes; vₓ stays the same during the flight.', '飞行中只有 vᵧ 改变，vₓ 不变。']),
    f('weight', 'core', 'weight', ['Weight', '重力'], 'F_g = mg',
      ['m mass (kg) · g = 9.8 N/kg near Earth', 'm 质量（kg）· 地面附近 g = 9.8 N/kg'],
      ['Gravitational force on a mass.', '物体受到的重力。'],
      ['Mass is in kg; weight is a force in N.', '质量单位是 kg，重力是力，单位是 N。']),
    f('newton2', 'core', 'net', ['Newton’s second law', '牛顿第二定律'], 'ΣF = ma',
      ['ΣF net force (N) along one axis', 'ΣF 为某一方向的合力（N）'],
      ['Acceleration from all the forces on one object.', '由物体受到的所有力求加速度。'],
      ['Sum forces with signs before dividing by mass.', '先带正负号求合力，再除以质量。']),
    f('friction', 'core', 'friction', ['Friction', '摩擦力'], 'F_f ≤ μₛN (static) · F_f = μₖN (kinetic)',
      ['μ coefficient of friction · N normal force', 'μ 摩擦因数 · N 支持力'],
      ['Surfaces sliding or about to slide.', '接触面滑动或将要滑动时。'],
      ['Static friction only equals μₛN at the point of slipping.', '只有在即将滑动时静摩擦力才等于 μₛN。']),
    f('hooke', 'core', 'spring', ['Hooke’s law', '胡克定律'], 'F = −kx',
      ['k spring constant (N/m) · x change from relaxed length (m)', 'k 劲度系数（N/m）· x 相对原长的形变量（m）'],
      ['Force from a stretched or compressed spring.', '弹簧拉伸或压缩时的弹力。'],
      ['x is the change in length, not the total length.', 'x 是长度的变化量，不是弹簧总长。']),
    f('apparent-weight', 'core', 'elevator', ['Apparent weight', '视重'], 'N − mg = ma',
      ['Up positive · N is the scale reading', '向上为正 · N 为秤的读数'],
      ['Scales in accelerating elevators.', '加速电梯中的秤。'],
      ['Constant velocity gives the normal weight; only acceleration changes the reading.', '匀速时读数等于正常重力；只有加速才会改变读数。']),
    f('equilibrium', 'core', 'equilibrium-force', ['Equilibrium', '平衡'], 'ΣFₓ = 0 · ΣFᵧ = 0',
      ['At rest or constant velocity', '静止或匀速运动'],
      ['Tensions in cables, signs and supports.', '求绳索、吊牌和支架的拉力。'],
      ['Both directions must balance separately.', '两个方向要分别平衡。']),
    f('incline', 'core', 'incline', ['Inclined plane', '斜面'], 'F∥ = mg sin θ · F⊥ = mg cos θ',
      ['θ ramp angle above horizontal', 'θ 为斜面与水平面的夹角'],
      ['Objects on ramps; frictionless a = g sin θ.', '斜面上的物体；无摩擦时 a = g sin θ。'],
      ['The normal force is mg cos θ, not mg.', '支持力是 mg cos θ，不是 mg。']),
    f('angled-force', 'core', 'angled-pull', ['Angled pull', '斜向拉力'], 'Fₓ = F cos θ · N = mg − F sin θ',
      ['θ above the horizontal; no vertical acceleration', 'θ 为与水平方向的夹角；竖直方向无加速度'],
      ['Pulling a sled or suitcase at an angle.', '斜向拉雪橇或行李箱。'],
      ['Lifting reduces the normal force and therefore friction.', '向上拉会减小支持力，从而减小摩擦力。']),
    f('system', 'core', 'two-carts', ['Connected objects', '连接体'], 'a = F_net / (m₁ + m₂)',
      ['Taut, light cord: same acceleration', '绳子拉紧且很轻：加速度相同'],
      ['Carts or blocks pulled together.', '一起被拉动的小车或木块。'],
      ['Find a for the whole system, then isolate one object for tension.', '先对整体求 a，再隔离一个物体求拉力。']),
    f('mech-advantage', 'core', 'machines', ['Mechanical advantage', '机械效益'], 'MA = F_out / F_in',
      ['Output force ÷ input force', '输出力 ÷ 输入力'],
      ['Levers, ramps, wedges, pulleys, screws and wheel-and-axles.', '杠杆、斜面、楔子、滑轮、螺旋和轮轴。'],
      ['A machine trades distance for force; it never creates energy.', '机械以距离换取力，不会产生能量。']),
    f('efficiency', 'core', 'efficiency', ['Efficiency', '效率'], 'efficiency = useful output energy / input energy × 100%',
      ['Also with power: useful output power / input power', '也可用功率：有用输出功率 ÷ 输入功率'],
      ['Machines, motors, kettles and power stations.', '机械、电动机、电水壶和发电站。'],
      ['Efficiency is always below 100%.', '效率总是低于 100%。']),
    f('work', 'core', 'work', ['Work', '功'], 'W = Fd cos θ',
      ['θ between force and displacement · W in J', 'θ 为力与位移的夹角 · W 单位为 J'],
      ['Energy transferred by a force over a distance.', '力在一段位移上传递的能量。'],
      ['A force perpendicular to the motion does no work.', '与运动方向垂直的力不做功。']),
    f('kinetic', 'core', 'kinetic', ['Kinetic energy', '动能'], 'Eₖ = ½mv²',
      ['m mass (kg) · v speed (m/s) · Eₖ in J', 'm 质量（kg）· v 速率（m/s）· Eₖ 单位为 J'],
      ['Energy of a moving object.', '运动物体具有的能量。'],
      ['Square the speed: doubling v makes Eₖ four times larger.', '速度要平方：v 加倍，Eₖ 变为 4 倍。']),
    f('work-energy', 'core', 'kinetic', ['Work–energy theorem', '动能定理'], 'W_net = ΔEₖ',
      ['W_net work done by the net force', 'W_net 为合力做的功'],
      ['Speed changes caused by forces over a distance.', '力在一段距离上引起速度变化时。'],
      ['Use net work, not the work of one force.', '要用合力做的功，而不是某一个力做的功。']),
    f('gravitational-pe', 'core', 'potential', ['Gravitational potential energy', '重力势能'], 'ΔEₚ = mgΔh',
      ['Δh change in height (m)', 'Δh 高度变化（m）'],
      ['Energy changes when height changes.', '高度变化时的能量变化。'],
      ['Only the change in height matters, not the path.', '只与高度变化有关，与路径无关。']),
    f('conservation', 'core', 'conservation', ['Conservation of energy', '能量守恒'], 'Eₖ₁ + Eₚ₁ = Eₖ₂ + Eₚ₂ (+ thermal energy)',
      ['Without friction, mechanical energy is conserved', '无摩擦时机械能守恒'],
      ['Falls, slides and swings.', '下落、滑动和摆动。'],
      ['With friction, part of the energy becomes thermal energy.', '有摩擦时，部分能量转化为内能。']),
    f('power', 'core', 'power', ['Power', '功率'], 'P = W / t = ΔE / Δt',
      ['P in W = J/s', 'P 单位为 W = J/s'],
      ['How fast energy is transferred.', '能量传递的快慢。'],
      ['Power is a rate; energy is an amount.', '功率是快慢，能量是多少。']),
    f('heat', 'core', 'heat', ['Specific heat capacity', '比热容'], 'Q = mcΔT',
      ['m in kg · c water ≈ 4180 J/(kg·°C) · ΔT = final − initial', 'm 单位 kg · 水的 c ≈ 4180 J/(kg·°C) · ΔT = 末温 − 初温'],
      ['Heating or cooling without a change of phase.', '没有物态变化的升温或降温。'],
      ['Physics uses kg here; Chemistry often uses g and 4.184 J/(g·°C).', '物理中质量用 kg；化学中常用 g 和 4.184 J/(g·°C)。']),
    f('thermal-equilibrium', 'core', 'thermal', ['Thermal equilibrium', '热平衡'], 'Q_lost = Q_gained',
      ['Insulated system; final temperatures are equal', '隔热体系；最终温度相同'],
      ['Mixing hot and cold substances in a calorimeter.', '在量热器中混合冷热物质。'],
      ['Write each Q with its own m, c and ΔT; both reach the same final temperature.', '每个 Q 都要用各自的 m、c 和 ΔT；两者末温相同。']),
    f('current', 'core', 'current', ['Electric current', '电流'], 'I = ΔQ / Δt',
      ['I in A = C/s', 'I 单位为 A = C/s'],
      ['Charge passing a point per second.', '每秒通过某处的电荷量。'],
      ['Conventional current is opposite to electron flow.', '规定的电流方向与电子运动方向相反。']),
    f('voltage', 'core', 'voltage', ['Potential difference', '电势差'], 'V = ΔE / Q',
      ['V in V = J/C', 'V 单位为 V = J/C'],
      ['Energy given to or taken from each coulomb of charge.', '每库仑电荷获得或失去的能量。'],
      ['Voltage is across a component; current is through it.', '电压加在元件两端，电流通过元件。']),
    f('ohm', 'core', 'ohm', ['Ohm’s law', '欧姆定律'], 'V = IR',
      ['R resistance (Ω) · V–I graph slope = R', 'R 电阻（Ω）· V–I 图斜率 = R'],
      ['Ohmic resistors at constant temperature.', '温度不变的欧姆电阻。'],
      ['Use the voltage across that resistor, not the whole circuit.', '用该电阻两端的电压，而不是整个电路的电压。']),
    f('series', 'core', 'series', ['Series resistors', '串联电阻'], 'R = R₁ + R₂ + … · same I',
      ['Voltage drops add to the source voltage', '各电压降之和等于电源电压'],
      ['Components in one loop.', '在同一回路中的元件。'],
      ['Adding resistors in series always increases the total resistance.', '串联更多电阻，总电阻一定增大。']),
    f('parallel', 'core', 'parallel', ['Parallel resistors', '并联电阻'], '1/R = 1/R₁ + 1/R₂ + … · same V',
      ['Branch currents add to the total', '各支路电流之和等于总电流'],
      ['Components on separate branches.', '在不同支路上的元件。'],
      ['Invert at the end: the result is smaller than the smallest resistor.', '最后要取倒数：结果比最小的电阻还小。']),
    f('kirchhoff', 'core', 'series', ['Kirchhoff’s laws', '基尔霍夫定律'], 'ΣV around a loop = 0 · ΣI in = ΣI out',
      ['Loop rule: energy · junction rule: charge', '回路定律：能量守恒 · 节点定律：电荷守恒'],
      ['Any circuit with loops and junctions.', '有回路和节点的电路。'],
      ['Count rises as positive and drops as negative around a loop.', '沿回路时，电压升高记为正，降低记为负。']),
    f('emf', 'core', 'emf', ['Terminal voltage', '路端电压'], 'V = ε − Ir',
      ['ε EMF (V) · r internal resistance (Ω)', 'ε 电动势（V）· r 内阻（Ω）'],
      ['A real battery delivering current.', '实际电池输出电流时。'],
      ['Terminal voltage equals ε only when no current flows.', '只有没有电流时，路端电压才等于 ε。']),
    f('electric-power', 'core', 'electric-power', ['Electric power', '电功率'], 'P = VI = I²R = V²/R',
      ['P in W', 'P 单位为 W'],
      ['Power used by a device or resistor.', '用电器或电阻消耗的功率。'],
      ['Use I²R or V²/R only for resistors.', 'I²R 和 V²/R 只适用于电阻。']),
    f('energy-use', 'core', 'electric-power', ['Electrical energy', '电能'], 'E = Pt',
      ['P in kW and t in h gives kWh', 'P 用 kW、t 用 h 时 E 的单位为 kWh'],
      ['Energy bills and appliance use.', '电费和用电器耗电。'],
      ['A kWh is energy, not power: 1 kWh = 3.6 × 10⁶ J.', 'kWh 是能量单位，不是功率：1 kWh = 3.6 × 10⁶ J。']),
    f('frequency', 'core', 'period', ['Frequency and period', '频率与周期'], 'f = 1 / T',
      ['f in Hz · T in s', 'f 单位 Hz · T 单位 s'],
      ['Convert between cycles per second and time per cycle.', '在每秒周期数与每周期时间之间换算。'],
      ['Convert ms to s before dividing.', '先把 ms 换算成 s 再计算。']),
    f('wave-speed', 'core', 'wave-speed', ['Wave equation', '波速公式'], 'v = fλ',
      ['v speed (m/s) · λ wavelength (m)', 'v 波速（m/s）· λ 波长（m）'],
      ['Any periodic wave, including sound.', '任何周期波，包括声波。'],
      ['The medium sets the speed; changing f changes λ, not v.', '波速由介质决定；改变 f 会改变 λ，而不是 v。']),
    f('reflection', 'core', 'reflection', ['Law of reflection', '反射定律'], 'θᵢ = θᵣ',
      ['Angles measured from the normal', '角度从法线量起'],
      ['Waves bouncing off a boundary.', '波在界面上反射。'],
      ['Measure from the normal, not the surface.', '从法线量角，而不是从界面量角。']),
    f('echo', 'core', 'medium', ['Echo distance', '回声距离'], 'd = vt / 2',
      ['v ≈ 343 m/s in air at 20 °C', '20 °C 空气中 v ≈ 343 m/s'],
      ['Distance to a wall or object from an echo time.', '由回声时间求到墙或物体的距离。'],
      ['Sound travels there and back: divide by 2.', '声音一去一回，要除以 2。']),
    f('standing-string', 'core', 'harmonics', ['String or open pipe', '弦或开管'], 'L = nλ / 2 (n = 1, 2, 3, …)',
      ['n harmonic number; n = 1 is the fundamental', 'n 为谐波次数；n = 1 为基频'],
      ['Wavelengths that fit a string fixed at both ends or an open pipe.', '两端固定的弦或两端开口的管能容纳的波长。'],
      ['Combine with v = fλ to find the frequency.', '再结合 v = fλ 求频率。']),
    f('standing-closed', 'core', 'harmonics', ['Closed pipe', '闭管'], 'L = nλ / 4 (n = 1, 3, 5, …)',
      ['Closed at one end: odd harmonics only', '一端封闭：只有奇次谐波'],
      ['Wavelengths that fit a pipe closed at one end.', '一端封闭的管能容纳的波长。'],
      ['Only odd n are allowed.', '只能取奇数 n。']),
    f('beats', 'core', 'driving', ['Beat frequency', '拍频'], 'f_beat = |f₁ − f₂|',
      ['Two close frequencies', '两个相近的频率'],
      ['Tuning instruments by listening for beats.', '通过听拍音来调音。'],
      ['Beats are not resonance.', '拍不是共振。']),
    f('percent-error', 'core', 'error', ['Percent error', '百分误差'], '% error = |experimental − accepted| / accepted × 100%',
      ['accepted: reference or theoretical value', '公认值：参考值或理论值'],
      ['Compare a lab result such as g with the accepted value.', '把实验结果（例如 g）与公认值比较。'],
      ['Divide by the accepted value.', '要除以公认值。']),
    f('sig-figs', 'core', 'error', ['Significant figures', '有效数字'], '× ÷ → fewest sig figs · + − → fewest decimal places',
      ['Also for a slope with units', '计算斜率时同样适用，并写单位'],
      ['Reporting every measured or calculated value.', '报告每一个测量值或计算值。'],
      ['Round only the final answer.', '只对最终结果取舍。']),

    f('percent-difference', 'support', 'error', ['Percent difference', '百分差'], '% difference = |a − b| / ((a + b) / 2) × 100%',
      ['a, b two measured values', 'a、b 为两个测量值'],
      ['Compare two measurements when there is no accepted value.', '没有公认值时比较两个测量值。'],
      ['Divide by the average of the two values.', '要除以两个值的平均值。']),
    f('elastic-pe', 'support', 'potential', ['Elastic potential energy', '弹性势能'], 'Eₚ = ½kx²',
      ['k spring constant (N/m) · x stretch (m)', 'k 劲度系数（N/m）· x 形变量（m）'],
      ['Energy stored in a spring.', '弹簧储存的能量。'],
      ['Doubling the stretch stores four times the energy.', '形变量加倍，储存的能量变为 4 倍。']),
    f('ima', 'support', 'machines', ['Ideal mechanical advantage', '理想机械效益'], 'IMA = d_in / d_out',
      ['Distances moved by the effort and the load', '动力和阻力移动的距离'],
      ['Ramps, levers and pulleys without friction.', '无摩擦的斜面、杠杆和滑轮。'],
      ['Real MA is lower than IMA because of friction.', '由于摩擦，实际机械效益低于理想值。']),
    f('nodes', 'support', 'nodes', ['Node spacing', '波节间距'], 'node to node = λ / 2 · node to antinode = λ / 4',
      ['Standing waves', '驻波'],
      ['Find λ from measured node positions.', '由测得的波节位置求 λ。'],
      ['Adjacent nodes are half a wavelength apart, not a full one.', '相邻波节相距半个波长，不是一个波长。']),
    f('average-velocity', 'support', 'kinematics', ['Average velocity (constant a)', '平均速度（匀变速）'], 'Δx = ½(v₀ + v)t',
      ['Constant acceleration only', '只适用于匀变速运动'],
      ['Displacement when acceleration is unknown.', '加速度未知时求位移。'],
      ['Not valid if acceleration changes.', '加速度变化时不适用。'])
  ]
};

// Formula text uses < and >, so escape it before building HTML.
const esc = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pair = text => esc(t(...text));

// Diagrams shown on the sheet: one at the top, others after the formula they explain.
// Diagrams shown after a formula card, by course and formula id.
export const diagramAfter = {
  chemistry: { enthalpy: 'energy', mixing: 'solutions' },
  chemistry12: { 'pe-diagram': 'catalysis', indicator: 'titration', 'cell-voltage': 'galvanic' },
  physics: { 'graph-area': 'motion', incline: 'incline', parallel: 'circuits' },
  math10: { 'slope-intercept': 'line', binomial: 'area', 'trig-ratios': 'triangle' }
};

// Reference view: every formula grouped by level, with a link to its key point.
function sheet(items, pointTitle, course) {
  return Object.entries(levels).map(([level, text]) => {
    const group = items.filter(item => item.level === level);
    if (!group.length) return '';
    const [heading, intro] = text(courseNames[course]);
    return `<section class="formula-group formula-${level}"><h3>${pair(heading)}</h3><p>${pair(intro)}</p>
      ${group.map(item => `<article class="formula-card">
        <h4>${pair(item.name)}</h4>
        <p class="formula-expression" lang="en">${esc(item.formula)}</p>
        <p>${pair(item.symbols)}</p>
        <p><strong>${t('Use when', '何时使用')}:</strong> ${pair(item.use)}</p>
        <p><strong>${t('Watch out', '注意')}:</strong> ${pair(item.mistake)}</p>
        <button type="button" class="btn btn-secondary btn-sm" data-point="${item.point}">${t('Study card', '查看知识点')} · ${pointTitle(item.point)}</button>
      </article>${diagramAfter[course]?.[item.id] ? diagramFigure(diagrams[diagramAfter[course][item.id]]) : ''}`).join('')}</section>`;
  }).join('');
}

// Full page in the Formulas tab. Self-tests and diagram tasks open in the shared
// practice dialog. Session-only: nothing here writes ratings or reviews.
export function renderFormulaPage(page, dialog, card, course, { pointTitle, openPoint }) {
  const items = formulas[course] ?? [];
  const find = selector => card.querySelector(selector);
  const open = () => { if (!dialog.open) dialog.showModal(); };

  page.innerHTML = `<div class="formula-page">
    <header class="formula-header">
      <h2 id="formula-heading" tabindex="-1">${t('Formula sheet', '公式表')}</h2>
      <p>${t('Try to write each formula before you read it, then test yourself. Formulas are grouped by what the BC course requires.', '先试着写出公式再看，然后自测。公式按 BC 课程要求分组。')}</p>
      <div class="card-actions formula-actions">
        <button type="button" class="btn btn-primary" data-test="core">${t('Test core formulas', '自测核心公式')}</button>
        <button type="button" class="btn btn-secondary" data-test="all">${t('Test all formulas', '自测全部公式')}</button>
        <button type="button" class="btn btn-secondary" id="print-formulas">${t('Print', '打印')}</button>
      </div>
    </header>
    ${course === 'chemistry' ? diagramFigure(diagrams.roadmap) : ''}
    ${sheet(items, pointTitle, course)}
  </div>`;
  page.querySelectorAll('[data-test]').forEach(button => {
    button.onclick = () => { open(); quiz(button.dataset.test === 'core' ? items.filter(item => item.level === 'core') : items); };
  });
  page.querySelectorAll('[data-point]').forEach(button => {
    button.onclick = () => openPoint(button.dataset.point);
  });
  page.querySelectorAll('[data-diagram]').forEach(button => {
    button.onclick = () => { open(); startDiagramTask(card, diagrams[button.dataset.diagram], () => dialog.close()); };
  });
  // The print stylesheet prints the Formulas tab in full while it is selected.
  page.querySelector('#print-formulas').onclick = () => window.print();

  // Recall the formula from its name and cue, then compare and self-rate.
  function quiz(queue) {
    const missed = [];
    let index = 0;
    function next() {
      const item = queue[index];
      if (!item) {
        card.innerHTML = `<h2 id="question" tabindex="-1">${t('Formula self-test', '公式自测')} · ${queue.length - missed.length} / ${queue.length}</h2>
          <p>${t('This session only. Ratings and reviews are unchanged.', '仅限本次练习，不影响自评或复习安排。')}</p>
          <div class="card-actions">
            ${missed.length ? `<button type="button" class="btn btn-primary" id="formula-retry">${t('Retry missed formulas', '重练没记住的公式')} · ${missed.length}</button>` : ''}
            <button type="button" class="btn btn-secondary" id="formula-done">${t('Back to formulas', '返回公式表')}</button>
          </div>`;
        if (missed.length) find('#formula-retry').onclick = () => quiz(missed);
        find('#formula-done').onclick = () => dialog.close();
        find('#question').focus();
        return;
      }
      card.innerHTML = `<small>${t('Formula self-test', '公式自测')} · ${index + 1} / ${queue.length}</small>
        <h2 id="question" tabindex="-1">${pair(item.name)}</h2>
        <p>${t('Use when', '何时使用')}: ${pair(item.use)}</p>
        <label class="formula-attempt">${t('Write the formula (not graded)', '写出公式（不评分）')}
          <textarea rows="2" autocomplete="off" spellcheck="false"></textarea></label>
        <div class="card-actions"><button type="button" class="btn btn-primary">${t('Reveal formula', '查看公式')}</button></div>`;
      const attempt = find('textarea');
      find('.card-actions button').onclick = () => {
        const written = attempt.value.trim();
        attempt.closest('label').remove();
        const answer = document.createElement('div');
        answer.className = 'formula-answer';
        answer.innerHTML = `<p class="formula-expression" lang="en">${esc(item.formula)}</p><p>${pair(item.symbols)}</p>
          <p><strong>${t('Watch out', '注意')}:</strong> ${pair(item.mistake)}</p>`;
        if (written) {
          // Student text is shown with textContent, never parsed as HTML.
          const mine = document.createElement('p');
          mine.className = 'formula-mine';
          mine.textContent = `${t('You wrote', '你写的是')}: ${written}`;
          answer.prepend(mine);
        }
        find('.card-actions').before(answer);
        find('.card-actions').innerHTML = `<button type="button" class="btn btn-secondary" data-got="no">${t('Not yet', '还没记住')}</button>
          <button type="button" class="btn btn-primary" data-got="yes">${t('Got it', '记住了')}</button>`;
        card.querySelectorAll('[data-got]').forEach(button => button.onclick = () => {
          if (button.dataset.got === 'no') missed.push(item);
          index++;
          next();
        });
        find('[data-got="yes"]').focus();
      };
      attempt.focus();
    }
    next();
  }
}
