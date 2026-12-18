// BC Chemistry 11: https://curriculum.gov.bc.ca/curriculum/science/11/chemistry
// Keep IDs stable: progress is stored by point ID, not by position.
import { unit, topic, point } from '../../course-format.js';

export const chemistry = {
  id: 'chemistry', course: 'Chemistry 11', zh: '十一年级化学', progressKey: 'chem11-progress',
  branches: [
    unit('matter', '⚛️', 'Matter & Atomic Structure', '物质与原子结构', [
      topic('classification', 'Classification of Matter', '物质的分类', [
        point('kp1', 'Pure Substances vs Mixtures', '纯净物与混合物',
          'Pure substances have fixed composition and properties (elements, compounds). Mixtures have variable composition and can be separated physically (homogeneous/solutions, heterogeneous).',
          '纯净物的组成固定，具有特定的性质，包括单质和化合物。混合物的组成可变，各成分可用物理方法分离。混合物可分为均匀混合物（如溶液）和非均匀混合物。'),
        point('kp2', 'Elements vs Compounds', '单质与化合物',
          'Elements contain only one type of atom (cannot be broken down chemically). Compounds contain two or more elements chemically bonded in fixed ratios (can be broken down chemically).',
          '单质只含一种元素，不能用化学方法分解为更简单的物质。化合物由两种或更多元素按固定比例通过化学键结合而成，可用化学方法分解。'),
        point('kp3', 'Physical vs Chemical Properties', '物理性质与化学性质',
          'A physical property can be measured without changing chemical identity (density, colour, melting or boiling point). A chemical property describes how a substance can form new substances, e.g. flammability.',
          '不改变物质的化学组成就能观察或测量的性质，如熔点、沸点、密度和颜色，属于物理性质。化学性质描述物质发生反应、生成新物质的能力，如可燃性。'),
        point('kp4', 'Physical vs Chemical Changes', '物理变化与化学变化',
          'Ask whether new substances form. Breaking glass is physical even though it is hard to undo. Rusting is chemical because iron forms new compounds. Reversibility alone cannot tell you which change occurred.',
          '判断的关键是有没有新物质生成。玻璃破碎虽难复原，却是物理变化。铁生锈时生成了新的化合物，属于化学变化。不能只凭能否逆转来判断。')
      ]),
      topic('atomic-theory', 'Atomic Theory & Structure', '原子理论与结构', [
        point('kp5', 'Historical Atomic Models', '原子模型的演变',
          'Dalton (solid sphere) → Thomson (plum pudding) → Rutherford (nuclear) → Bohr (planetary orbits) → Quantum mechanical (electron clouds/orbitals). Each model explained new experimental evidence.',
          '道尔顿（实心球模型）→ 汤姆孙（葡萄干布丁模型）→ 卢瑟福（核式模型）→ 玻尔（定态轨道模型）→ 量子力学模型（电子云与原子轨道）。每一次修正都是为了更好地解释新的实验现象。'),
        point('kp6', 'Subatomic Particles', '亚原子粒子',
          'Protons (+1) and neutrons (0) are in the nucleus and each have a mass of about 1 u. An electron (−1) has about 1/1836 of a proton’s mass and occupies the surrounding electron cloud. Most of the atom is empty space.',
          '质子带一个单位正电荷，中子不带电，两者都位于原子核内，质量各约为 1 u。电子带一个单位负电荷，质量约为质子的 1/1836，分布在核外。原子内部大部分是空的。'),
        point('kp7', 'Atomic Number, Mass Number, Isotopes', '原子序数、质量数与同位素',
          'Atomic number (Z) = protons = electrons (neutral atom). Mass number (A) = protons + neutrons. Isotopes = same element (same Z), different neutrons (different A). Avg atomic mass = weighted average of isotopes.',
          '原子序数 Z = 质子数，在中性原子中也等于电子数。质量数 A = 质子数 + 中子数。同一元素的不同同位素具有相同的 Z，但中子数和 A 不同。按各同位素的丰度加权平均，可求得平均原子质量。'),
        point('kp8', 'Electron Configuration (Bohr & Quantum)', '电子排布：玻尔模型与量子模型',
          'In a shell model, sodium has 2, 8, 1 electrons. These are occupancies, not shell capacities. The quantum model describes electron states with n, l, mₗ and mₛ. Apply Aufbau, Pauli and Hund’s rules to fill orbitals. Neon: 1s² 2s² 2p⁶.',
          '玻尔模型把电子分层排列，例如钠原子的各层电子数为 2、8、1，这不是各层的容量上限。量子模型用四个量子数（n、l、mₗ、mₛ）描述电子状态。排布时遵循构造原理、泡利不相容原理和洪特规则。例如氖的电子排布为 1s² 2s² 2p⁶。'),
        point('kp9', 'Valence Electrons & Periodic Trends', '价电子与元素周期律',
          'Main-group valence electrons occupy the outer shell. Groups 1 and 2 have 1 and 2; groups 13–18 have 3–8, except helium with 2. Across a period, radius generally decreases while first ionization energy and electronegativity generally increase. Down a group these trends usually reverse.',
          '主族元素的价电子是最外层电子，其数目通常可由族序数的个位数判断（氦除外）。同周期从左到右，原子半径通常减小，第一电离能和电负性通常增大；同族从上到下，趋势大致相反。')
      ])
    ]),
    unit('periodic-table', '📊', 'Periodic Table & Chemical Bonding', '元素周期表与化学键', [
      topic('periodic-organization', 'Periodic Table Organization', '元素周期表的排列规律', [
        point('kp10', 'Groups, Periods, Blocks', '族、周期与分区',
          'Groups (1-18) = vertical columns, similar properties. Periods (1-7) = horizontal rows, increasing atomic number. Blocks (s, p, d, f) = subshell being filled. Metals (left), nonmetals (right), metalloids (staircase).',
          '纵列称为族（第 1–18 族），同族元素性质相似。横行称为周期（第 1–7 周期），原子序数从左到右递增。按正在填充的亚层可分为 s、p、d、f 区。金属大多在左侧，非金属大多在右侧，类金属沿阶梯状分界线分布。'),
        point('kp11', 'Periodic Trends Explained', '如何解释元素性质的周期性变化',
          'Across a period, added protons increase effective nuclear charge because electrons in the same shell shield one another poorly. Radius generally shrinks; first ionization energy and electronegativity tend to rise. Down a group, added shells increase shielding and distance from the nucleus.',
          '同周期从左到右，质子数增加，同层电子间的屏蔽较弱，有效核电荷增大。原子半径通常减小，第一电离能和电负性通常增大。同族向下，电子层数增加，内层电子的屏蔽作用增强，价电子离核更远。')
      ]),
      topic('chemical-bonding', 'Chemical Bonding', '化学键', [
        point('kp12', 'Ionic Bonding', '离子键',
          'Electron transfer between a metal and a nonmetal can form cations and anions. Electrostatic attraction holds opposite ions together. Ionic crystals are typically brittle with high melting points. Mobile ions conduct when molten or dissolved in water. Count formula units, not molecules.',
          '金属与非金属之间常发生电子转移，形成阳离子和阴离子。异号离子靠静电吸引结合。离子晶体通常熔点高、质脆，在熔融状态或溶于水后能导电。用化学式单位而不是分子表示其组成。'),
        point('kp13', 'Covalent Bonding', '共价键',
          'Atoms, often nonmetals, share one, two or three electron pairs in single, double or triple bonds. Electronegativity differences affect bond polarity. Molecular substances often melt easily and conduct poorly. Network solids such as diamond also have covalent bonds but are hard to melt.',
          '非金属原子之间常通过共用电子对形成共价键。共用一对、两对或三对电子分别形成单键、双键或三键。电负性差异影响键的极性。分子化合物通常熔点较低，不易导电。金刚石等共价网络晶体也有共价键，却很难熔化。'),
        point('kp14', 'Metallic Bonding', '金属键',
          'Metal + metal. \'Sea of electrons\' delocalized over cation lattice. Malleable, ductile, conduct heat/electricity, lustrous. Explains alloy properties.',
          '金属晶格中的正离子与能在整个晶格中移动的离域电子相互吸引，形成金属键。“电子海”模型可以解释金属的延展性、导热性、导电性和光泽，也有助于理解合金的性质。'),
        point('kp15', 'Lewis Structures & VSEPR', '路易斯结构与价层电子对互斥理论',
          'Lewis structures show valence electrons; many atoms follow the octet rule. Repulsion between electron domains helps predict shape (linear, bent, trigonal planar, tetrahedral or trigonal pyramidal). Check whether bond dipoles cancel: they do in linear CO₂ but not in bent H₂O.',
          '路易斯结构用点表示价电子，许多原子遵循八隅体规则。根据价层电子对互斥理论（VSEPR），中心原子周围的电子域相互排斥。常见分子构型有直线形、折线形、平面三角形、四面体形和三角锥形。判断分子极性时要看各键的偶极矩能否相互抵消。直线形 CO₂ 中能抵消，折线形 H₂O 中不能。'),
        point('kp16', 'Intermolecular Forces (IMFs)', '分子间作用力',
          'All molecules experience London dispersion forces, usually stronger for larger electron clouds. Polar molecules also have dipole–dipole attractions. H bonded to N, O or F can hydrogen-bond to a nearby lone pair. There is no universal strength ranking. These forces affect boiling, melting, viscosity and surface tension.',
          '所有分子间都存在伦敦色散力，分子越大，色散力通常越强。极性分子间还有偶极–偶极作用。与 N、O 或 F 相连的氢可与邻近原子的孤电子对形成氢键。这些作用力的强弱没有绝对的排序。分子间作用力会影响沸点、熔点、黏度和表面张力。')
      ])
    ]),
    unit('mole-stoich', '⚖️', 'The Mole & Stoichiometry', '摩尔与化学计量', [
      topic('mole-concept', 'The Mole Concept', '摩尔的概念', [
        point('kp17', 'Avogadro\'s Number & Molar Mass', '阿伏伽德罗常数与摩尔质量',
          'One mole contains about 6.022 × 10²³ specified particles. Atomic mass describes one atom (u); molar mass is mass per mole (g/mol). An O atom averages 16.00 u, so M(O) ≈ 16.00 g/mol but M(O₂) ≈ 32.00 g/mol. M(H₂O) ≈ (2 × 1.008 + 16.00) g/mol ≈ 18.02 g/mol.',
          '1 mol 物质含约 6.022 × 10²³ 个指定粒子。原子质量描述单个原子的质量（u），摩尔质量是单位物质的量的质量（g/mol）。氧原子的平均质量约为 16.00 u，所以 M(O) ≈ 16.00 g/mol，而 M(O₂) ≈ 32.00 g/mol。M(H₂O) ≈ (2 × 1.008 + 16.00) g/mol ≈ 18.02 g/mol。'),
        point('kp18', 'Mole Conversions', '物质的量的换算',
          'Divide mass by molar mass to get moles: n = m/M. Multiply by the Avogadro constant for particle count: N = nNₐ. Reverse these operations to convert back. At 0 °C and 101.3 kPa, an ideal gas occupies about 22.4 L/mol.',
          '质量 m 除以摩尔质量 M，得到物质的量 n；再乘以阿伏伽德罗常数 Nₐ，得到粒子数 N。即 n = m/M，N = nNₐ。反向换算时做逆运算。在 0 °C、101.3 kPa 下，理想气体的摩尔体积约为 22.4 L/mol。'),
        point('kp19', 'Percent Composition & Empirical/Molecular Formulas', '质量分数、实验式与分子式',
          'Mass percent = (mass of element / mass of compound) × 100%. The empirical formula gives the simplest whole-number atom ratio. Multiply its subscripts by n to get the molecular formula: n = molecular molar mass / empirical formula molar mass.',
          '元素的质量分数 = 元素质量 ÷ 化合物总质量 × 100%。实验式表示各元素原子数的最简整数比，分子式表示实际原子数。分子式 =（实验式）ₙ，其中 n = 物质的摩尔质量 ÷ 实验式对应的摩尔质量。'),
        point('kp49', 'Factor-Label Method & Significant Figures', '因子标记法与有效数字',
          'Multiply by conversion factors that equal 1 so unwanted units cancel: 36.0 g H₂O × (1 mol / 18.02 g) = 2.00 mol. Significant figures: count non-zero digits, zeros between them and trailing zeros after a decimal point; leading zeros never count. When multiplying or dividing, round to the fewest significant figures; when adding or subtracting, to the fewest decimal places. Exact counts and defined values do not limit precision. Round only the final answer. Scientific notation shows significant figures clearly: 1.20 × 10³ g.',
          '乘以等于 1 的换算因子，使不需要的单位相互约去：36.0 g H₂O × (1 mol / 18.02 g) = 2.00 mol。有效数字：非零数字、非零数字之间的零以及小数点后末尾的零都算；开头的零不算。乘除运算时，结果的有效数字位数与有效数字最少的数据相同；加减运算时，小数位数与小数位最少的数据相同。精确的计数值和定义值不限制精度。只对最终结果取舍。科学记数法能清楚地表示有效数字：1.20 × 10³ g。'),
        point('kp52', 'Measurement Uncertainty & Percent Error', '测量不确定度与百分误差',
          'Every measurement has an uncertainty, often ± half the smallest division on a scale or ± 1 in the last digit of a digital reading. Accuracy is closeness to the accepted value; precision is closeness of repeated measurements. Percent error = |experimental − accepted| / accepted × 100%. For a derived value, adding or subtracting adds absolute uncertainties; multiplying or dividing adds percent uncertainties.',
          '每个测量值都有不确定度，通常取刻度最小分度的一半，或数字读数最后一位的 ±1。准确度指与公认值的接近程度，精密度指重复测量结果之间的接近程度。百分误差 = |实验值 − 公认值| ÷ 公认值 × 100%。计算导出量时，加减运算将绝对不确定度相加，乘除运算将百分不确定度相加。')
      ]),
      topic('stoichiometry', 'Stoichiometry', '化学计量', [
        point('kp20', 'Balancing Chemical Equations', '配平化学方程式',
          'Law of Conservation of Mass. Adjust coefficients (not subscripts) to balance atoms each side. Steps: count atoms, balance metals, nonmetals, H, O, check. States: (s), (l), (g), (aq).',
          '根据质量守恒定律，反应前后每种元素的原子数相等。只能调整化学式前的系数，不能改下标。先数原子，可依次配平金属、其他非金属、氢和氧，最后核对。状态符号：(s) 固态、(l) 液态、(g) 气态、(aq) 水溶液。'),
        point('kp21', 'Mole Ratios & Stoichiometric Calculations', '摩尔比与化学计量计算',
          'Coefficients = mole ratios. Roadmap: given mass → moles → mole ratio → wanted moles → wanted mass/volume/particles. Always use balanced equation.',
          '先配平方程式。各物质的系数之比就是它们参与反应的物质的量之比。将已知质量换算为物质的量，按系数比求出目标物质的量，再换算为所需的质量、体积或粒子数。'),
        point('kp22', 'Limiting Reagent & Percent Yield', '限量反应物与产率',
          'Limiting reagent = reactant used up first (determines product). Excess reagent = left over. Theoretical yield = max possible from limiting reagent. % yield = (actual/theoretical) × 100.',
          '最先耗尽的反应物是限量反应物，它决定最多能生成多少产物；有剩余的反应物是过量反应物。由限量反应物计算得到的最大产量称为理论产量。产率 = 实际产量 ÷ 理论产量 × 100%。')
      ])
    ]),
    unit('solutions', '💧', 'Solutions & Solubility', '溶液与溶解度', [
      topic('solution-properties', 'Solution Properties', '溶液的性质', [
        point('kp23', 'Solubility & Concentration', '溶解度与浓度',
          'Solubility is the equilibrium amount of solute that dissolves in a specified amount of solvent at a given temperature and pressure. A saturated solution is at that limit; an unsaturated one can dissolve more. A supersaturated solution exceeds the limit and may crystallize.',
          '在一定温度和压强下，溶解度表示指定量的溶剂中达到平衡时能溶解多少溶质。饱和溶液达到这一限度，可与未溶溶质保持动态平衡；不饱和溶液还能继续溶解溶质；过饱和溶液超过这一限度，状态不稳定。'),
        point('kp24', 'Concentration Calculations', '浓度计算与稀释',
          'Molarity M = moles of solute / litres of solution. Dilution keeps solute moles constant: M₁V₁ = M₂V₂. By mass, 1 ppm = 1 mg/kg (≈ 1 mg/L in dilute water solutions). Percent m/v gives grams per 100 mL of solution; percent m/m gives grams per 100 g of solution.',
          '物质的量浓度 M = 溶质的物质的量（mol）÷ 溶液体积（L）。稀释时溶质的物质的量不变，因此 M₁V₁ = M₂V₂。按质量计，1 ppm = 1 mg/kg，在稀水溶液中约为 1 mg/L。质量体积百分浓度表示每 100 mL 溶液中溶质的克数，质量百分浓度则按每 100 g 溶液计算。'),
        point('kp25', 'Solution Stoichiometry', '溶液中的化学计量',
          'Find solute moles with n = MV (V in litres). For aA + bB → products, at equivalence M₁V₁/a = M₂V₂/b, where a and b are balanced coefficients. In an acid–base titration, use a standard solution to find an unknown concentration.',
          '用 n = MV 求溶质的物质的量，体积以升计。若两种溶质恰好完全反应，配平系数分别为 a、b，则 M₁V₁/a = M₂V₂/b。酸碱滴定利用中和反应和已知浓度的标准溶液来测定未知浓度。'),
        point('kp51', 'Ion Concentrations & Mixing Solutions', '离子浓度与溶液混合',
          'A dissociation equation shows the ions an ionic compound releases in water: CaCl₂(s) → Ca²⁺(aq) + 2Cl⁻(aq). So 0.10 mol/L CaCl₂ gives [Ca²⁺] = 0.10 mol/L and [Cl⁻] = 0.20 mol/L. When two solutions are mixed and no precipitate forms, each ion\'s moles stay the same but the volume grows: [ion] = total moles of that ion / (V₁ + V₂), assuming volumes add. Add the moles of an ion present in both solutions. Mixing 100 mL of 0.20 mol/L NaCl with 100 mL of 0.10 mol/L CaCl₂ gives [Cl⁻] = (0.020 + 0.020) mol / 0.200 L = 0.20 mol/L.',
          '电离方程式表示离子化合物在水中解离出的离子：CaCl₂(s) → Ca²⁺(aq) + 2Cl⁻(aq)。因此 0.10 mol/L CaCl₂ 溶液中 [Ca²⁺] = 0.10 mol/L，[Cl⁻] = 0.20 mol/L。两种溶液混合且没有沉淀生成时，每种离子的物质的量不变，但体积增大：[离子] = 该离子的总物质的量 ÷ (V₁ + V₂)（假设体积可以相加）。两种溶液含有相同离子时，物质的量相加。将 100 mL 0.20 mol/L NaCl 与 100 mL 0.10 mol/L CaCl₂ 混合，[Cl⁻] = (0.020 + 0.020) mol ÷ 0.200 L = 0.20 mol/L。')
      ]),
      topic('solubility-rules', 'Solubility Rules & Reactions', '溶解性规律与反应', [
        point('kp26', 'Solubility Rules for Ionic Compounds', '离子化合物的溶解性规律',
          'In water, Group 1 and ammonium salts, nitrates and acetates are generally soluble. Most chlorides, bromides and iodides dissolve except salts of Ag⁺, Pb²⁺ and Hg₂²⁺. Ba²⁺, Sr²⁺, Pb²⁺ and Ca²⁺ sulfates have limited solubility. Most carbonates, phosphates, hydroxides and sulfides dissolve poorly; check exceptions in a solubility table.',
          '第 1 族金属盐、铵盐、硝酸盐和醋酸盐一般易溶。氯化物、溴化物和碘化物大多可溶，常见例外有 Ag⁺、Pb²⁺、Hg₂²⁺ 的盐。硫酸盐大多可溶，Ba²⁺、Sr²⁺、Pb²⁺、Ca²⁺ 的盐难溶或微溶。碳酸盐、磷酸盐、氢氧化物和硫化物多难溶，第 1 族金属盐和铵盐通常例外。'),
        point('kp27', 'Precipitation Reactions', '沉淀反应',
          'Double displacement: AB + CD → AD + CB. Predict precipitate using solubility rules. Net ionic: remove spectator ions. Write complete ionic → cancel spectators → net ionic.',
          '复分解反应可表示为 AB + CD → AD + CB。先根据溶解性规律判断是否生成难溶的沉淀。再写出完整离子方程式，消去两边相同的旁观离子，就得到净离子方程式。')
      ])
    ]),
    unit('gases', '🫧', 'Gases & Gas Laws', '气体与气体定律', [
      topic('gas-laws', 'Gas Laws', '气体定律', [
        point('kp28', 'Kinetic Molecular Theory (KMT)', '气体分子运动论',
          'The ideal gas model assumes constant random motion, negligible particle volume, no forces between collisions and elastic collisions. Average translational kinetic energy is proportional to absolute temperature (K).',
          '理想气体模型假设微粒不停地做无规则运动，自身体积可忽略，微粒间没有相互作用力，碰撞为弹性碰撞。微粒的平均平动动能与绝对温度（K）成正比。这些假设可用来解释气体的宏观性质。'),
        point('kp29', 'Boyle\'s, Charles\'s, Gay-Lussac\'s Laws', '玻意耳、查理与盖–吕萨克定律',
          'Boyle: P₁V₁ = P₂V₂ (T,n constant). Charles: V₁/T₁ = V₂/T₂ (P,n constant). Gay-Lussac: P₁/T₁ = P₂/T₂ (V,n constant). T must be Kelvin.',
          '对一定量的气体：玻意耳定律（恒温）P₁V₁ = P₂V₂；查理定律（恒压）V₁/T₁ = V₂/T₂；盖–吕萨克定律（恒容）P₁/T₁ = P₂/T₂。温度必须用开尔文（K）表示。'),
        point('kp30', 'Combined & Ideal Gas Law', '综合气体定律与理想气体方程',
          'For a fixed amount of ideal gas, P₁V₁/T₁ = P₂V₂/T₂. Use absolute pressure and kelvin in PV = nRT. Match units: R ≈ 8.314 kPa·L/(mol·K) or 0.0821 atm·L/(mol·K). Real gases deviate most at high pressure or low temperature.',
          '一定量理想气体满足综合气体定律 P₁V₁/T₁ = P₂V₂/T₂。理想气体方程为 PV = nRT。使用绝对压强和开尔文温度。根据压强单位选择 R = 8.314 kPa·L/(mol·K) 或 0.0821 atm·L/(mol·K)。真实气体在高压、低温下偏离理想状态较明显。'),
        point('kp31', 'Dalton\'s Law & Gas Stoichiometry', '道尔顿分压定律与气体计量',
          'For an ideal gas mixture, total pressure is the sum of partial pressures. One mole of ideal gas occupies about 22.4 L at STP (here 0 °C, 101.3 kPa) or 24.8 L at SATP (25 °C, 100 kPa). Use PV = nRT at other conditions.',
          '混合理想气体的总压等于各组分分压之和：P总 = P₁ + P₂ + …。1 mol 理想气体在 STP（0 °C、101.3 kPa）下约占 22.4 L，在 SATP（25 °C、100 kPa）下约占 24.8 L。其他条件下可用 PV = nRT 计算。')
      ])
    ]),
    unit('reactions', '🔥', 'Chemical Reactions & Energy', '化学反应与能量', [
      topic('reaction-types', 'Types of Chemical Reactions', '化学反应的类型', [
        point('kp32', 'Synthesis, Decomposition, Combustion', '化合、分解与燃烧反应',
          'Synthesis: A + B → AB. Decomposition: AB → A + B. Complete combustion of a hydrocarbon forms CO₂ and H₂O. With limited oxygen, incomplete combustion may also produce CO or soot.',
          '化合反应：A + B → AB。分解反应：AB → A + B。烃与氧气完全燃烧生成 CO₂ 和 H₂O；氧气不足时可能发生不完全燃烧，生成 CO 或碳等产物。'),
        point('kp33', 'Single & Double Displacement', '置换与复分解反应',
          'Single: A + BC → AC + B (metal replaces metal, nonmetal replaces nonmetal). Activity series predicts. Double: AB + CD → AD + CB (precipitation, acid-base, gas evolution).',
          '置换反应：A + BC → AC + B。金属可置换另一种金属，非金属也可置换另一种非金属，可根据活动性顺序判断。复分解反应：AB + CD → AD + CB，常伴随沉淀生成、酸碱中和或气体逸出。'),
        point('kp34', 'Redox Reactions (Intro)', '氧化还原反应入门',
          'Oxidation = loss of e⁻ (LEO), Reduction = gain of e⁻ (GER). OIL RIG. Oxidation numbers track e⁻ transfer. Oxidizing agent = reduced, Reducing agent = oxidized.',
          '失去电子是氧化，得到电子是还原（英文口诀 OIL RIG）。可利用氧化数的变化判断电子转移。氧化剂得到电子，自身被还原；还原剂失去电子，自身被氧化。')
      ]),
      topic('thermochemistry', 'Thermochemistry', '热化学', [
        point('kp35', 'Energy in Reactions', '反应中的能量变化',
          'At constant pressure with only expansion work, heat transferred to the system equals ΔH. Exothermic reactions release heat (ΔH negative, e.g. combustion); endothermic ones absorb it (ΔH positive, e.g. thermal decomposition of CaCO₃). On a one-step energy diagram, forward activation energy is the rise from reactants to the peak.',
          '恒压且只做体积功时，体系吸收的热量等于 ΔH。放热反应（如燃烧）向环境放热，ΔH 为负；吸热反应（如碳酸钙受热分解）吸热，ΔH 为正。在基元反应的能量图上，反应物到峰顶的能量差是正反应的活化能。'),
        point('kp36', 'Enthalpy & Hess\'s Law', '焓与盖斯定律',
          'ΔH = H(products) − H(reactants). Standard enthalpy of formation is written ΔH°f. Hess’s law: add the enthalpy changes of the steps. Breaking bonds costs energy; forming bonds releases it. For gases, estimate ΔH by subtracting the sum of bond energies for bonds formed from the sum for bonds broken.',
          'ΔH = 生成物的总焓 − 反应物的总焓。标准生成焓记为 ΔH°f。根据盖斯定律，总反应的焓变等于各步焓变之和，与反应路径无关。断键吸热，成键放热，对气相反应，可估算 ΔH ≈ 断裂的键的键能之和 − 形成的键的键能之和。'),
        point('kp50', 'Energy in Stoichiometry', '化学计量中的能量变化',
          'A thermochemical equation gives ΔH for the moles shown by its coefficients. Heat scales with amount: q = (n / coefficient) × ΔH. For CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l), ΔH = −890 kJ, so burning 2.00 mol CH₄ releases 1.78 × 10³ kJ. Reversing an equation changes the sign of ΔH; doubling its coefficients doubles ΔH.',
          '热化学方程式中的 ΔH 对应方程式系数所表示的物质的量。热量与物质的量成正比：q = (n ÷ 系数) × ΔH。对于 CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)，ΔH = −890 kJ，因此燃烧 2.00 mol CH₄ 放出 1.78 × 10³ kJ 热量。将方程式反写，ΔH 变号；系数加倍，ΔH 也加倍。'),
        point('kp37', 'Calorimetry (q = mcΔT)', '量热法（q = mcΔT）',
          'Without a phase change, q = mcΔT for constant specific heat c. Use mass in g and ΔT = final minus initial temperature in °C. For water c ≈ 4.184 J/(g·°C), so q is in J. Heat lost equals heat gained. Coffee-cup calorimeters operate at constant pressure; bomb calorimeters at constant volume.',
          '物态和比热容不变时，q = mcΔT。q 为热量（J），m 为质量（g），c 为比热容，ΔT 为末温减初温。水的比热容约为 4.184 J/(g·°C)。体系与环境交换的热量大小相等、符号相反。咖啡杯量热计在恒压下工作，氧弹量热计在恒容下工作。')
      ])
    ]),
    unit('organic', '🧬', 'Organic Chemistry Intro', '有机化学入门', [
      topic('organic-basics', 'Organic Chemistry Basics', '有机化学基础', [
        point('kp38', 'Carbon\'s Unique Bonding', '碳原子的成键特点',
          'Carbon typically forms four covalent bonds and can bond to itself in chains and rings, allowing many isomers. Most carbon compounds are organic; carbon oxides, carbonates and simple cyanide salts are usually classified as inorganic. Functional groups strongly influence reactivity.',
          '碳通常形成四个共价键，碳原子之间还可以相互连接成链或环，形成多种异构体。大多数含碳化合物属于有机物，但碳的氧化物、碳酸盐和简单氰化物等通常归为无机物。官能团在很大程度上决定有机物的反应性质。'),
        point('kp39', 'Naming Alkanes (IUPAC)', '烷烃的系统命名（IUPAC）',
          'Choose the longest carbon chain. Roots for 1–10 carbons: meth, eth, prop, but, pent, hex, hept, oct, non, dec. Add -ane. Number for the lowest substituent positions at the first difference. List substituents alphabetically, ignoring di-, tri- and tetra-.',
          '选最长碳链作主链。含 1 至 10 个碳的主链依次对应甲、乙、丙、丁、戊、己、庚、辛、壬、癸，英文词根为 meth、eth、prop、but、pent、hex、hept、oct、non、dec，烷烃后缀为 -ane。编号时让取代基位次尽可能小。英文命名按取代基名称的字母顺序排列，忽略 di、tri、tetra 等倍数前缀。'),
        point('kp40', 'Structural Isomers & Cycloalkanes', '构造异构体与环烷烃',
          'Structural isomers have the same molecular formula but different connectivity (e.g. chain or position isomers). Single-ring cycloalkanes have formula CₙH₂ₙ. Use cyclo- and number substituents as needed.',
          '分子式相同但原子连接方式不同的化合物互为构造异构体，例如碳链异构体和位置异构体。单环环烷烃的通式为 CₙH₂ₙ。命名时加“环”（cyclo-），并标明取代基的位置。')
      ]),
      topic('organic-reactions', 'Organic Reactions', '有机反应', [
        point('kp41', 'Alkenes & Alkynes', '烯烃与炔烃',
          'For open chains with just one multiple bond: alkenes have C=C, CₙH₂ₙ and suffix -ene; alkynes have C≡C, CₙH₂ₙ₋₂ and suffix -yne. Give the multiple bond the lowest position. Some alkenes have geometric isomers described by E/Z or, in simple cases, cis/trans.',
          '含一个碳碳双键（C=C）的链状烯烃通式为 CₙH₂ₙ，英文后缀为 -ene。含一个碳碳三键（C≡C）的链状炔烃通式为 CₙH₂ₙ₋₂，英文后缀为 -yne。编号时让多重键位次尽可能小。部分烯烃存在几何异构，可用 E/Z 标记，简单情况也可用顺/反表示。'),
        point('kp42', 'Functional Groups: Alcohols, Ethers, Aldehydes, Ketones, Acids, Esters', '官能团：醇、醚、醛、酮、羧酸与酯',
          'Alcohol: –OH (-ol). Ether: –O– (alkoxy prefix). Aldehyde: –CHO (-al). Ketone: –C(=O)– (-one). Carboxylic acid: –COOH (-oic acid). Ester: –C(=O)O– (e.g. ethyl ethanoate). For example, a carboxylic acid takes suffix priority over an alcohol: HOCH₂COOH is 2-hydroxyethanoic acid.',
          '醇：–OH（-ol）；醚：–O–（烷氧基前缀）；醛：–CHO（-al）；酮：–C(=O)–（-one）；羧酸：–COOH（-oic acid）；酯：–C(=O)O–（如乙酸乙酯 ethyl ethanoate）。命名时羧酸比醇优先用后缀表示，如 HOCH₂COOH 为 2-羟基乙酸（2-hydroxyethanoic acid）。'),
        point('kp43', 'Common Organic Reactions', '常见有机反应',
          'Many organic compounds burn. Alkenes and alkynes can add H₂, HX, X₂ or H₂O. Alkanes can undergo substitution with halogens under UV light. Oxidation: primary alcohol → aldehyde → acid; secondary alcohol → ketone. Esterification: carboxylic acid + alcohol ⇌ ester + water.',
          '许多有机物可燃烧。烯烃、炔烃可与 H₂、HX、X₂ 或 H₂O 发生加成反应。烷烃与卤素在紫外光下可发生取代反应。伯醇可氧化为醛，再氧化为羧酸；仲醇可氧化为酮。酯化反应：羧酸 + 醇 ⇌ 酯 + 水。'),
        point('kp47', 'Polymers: Addition & Condensation', '聚合物：加成与缩聚',
          'Addition: ethene molecules join without losing atoms; the repeating unit of polyethene is –CH₂–CH₂–. Condensation: a diacid and a diol can form a polyester, releasing water as each ester link forms. A repeat can contain parts of both monomers. A diacid and a diamine can similarly form a polyamide.',
          '加聚：乙烯分子结合时不损失原子，聚乙烯的重复单元是 –CH₂–CH₂–。缩聚：二元羧酸和二元醇可形成聚酯，每形成一个酯键就脱去一分子水。一个重复单元可包含两种单体各自的一部分。类似地，二元羧酸和二胺可形成聚酰胺。'),
        point('kp48', 'Physical Property Trends in Organics', '有机化合物的物理性质趋势',
          'At fixed pressure, longer straight-chain alkanes generally boil higher because dispersion forces increase. Among isomeric alkanes, branching often reduces surface contact and lowers boiling point. Alcohols and carboxylic acids hydrogen-bond to one another; simple ethers and esters lack an O–H donor. Ethanol boils higher than dimethyl ether. Water solubility generally decreases as an alcohol’s carbon chain grows.',
          '压强相同时，直链烷烃的碳链越长，色散力通常越强，沸点越高。在互为异构体的烷烃中，支链增多往往减小分子间接触面积，使沸点降低。醇和羧酸分子间能形成氢键，简单的醚和酯没有能提供氢键的 O–H 键。乙醇的沸点比二甲醚高。醇的碳链越长，在水中的溶解度通常越小。')
      ])
    ]),
    unit('acids-bases', '🧪', 'Acids, Bases & Equilibrium', '酸、碱与化学平衡', [
      topic('acid-base-theory', 'Acid-Base Theories', '酸碱理论', [
        point('kp44', 'Arrhenius, Brønsted-Lowry, Lewis', '阿伦尼乌斯、布朗斯特–劳里与路易斯理论',
          'Arrhenius acids increase H⁺ in water; bases increase OH⁻. Brønsted–Lowry acids donate H⁺ and bases accept it. Conjugate pairs differ by one H⁺. Water can do either (amphiprotic). Lewis acids accept an electron pair; Lewis bases donate one.',
          '阿伦尼乌斯理论：酸使水溶液中 H⁺ 浓度增大，碱使 OH⁻ 浓度增大。布朗斯特–劳里理论：酸提供质子，碱接受质子；共轭酸碱对相差一个 H⁺。水既能提供也能接受质子。路易斯理论：酸接受电子对，碱提供电子对。'),
        point('kp45', 'Strong vs Weak Acids/Bases, pH, pOH', '酸碱的强弱、pH 与 pOH',
          'In dilute water solutions, strong acids and bases such as HCl, HNO₃, NaOH and KOH ionize or dissociate almost completely. Only the first step of H₂SO₄ does so. CH₃COOH and NH₃ react only partly with water. With concentrations in mol/L, pH ≈ −log₁₀[H⁺], pOH ≈ −log₁₀[OH⁻] and [H⁺] ≈ 10⁻ᵖᴴ mol/L. At 25 °C, pH + pOH ≈ 14 and neutral pH ≈ 7.',
          '强酸和强碱在稀水溶液中几乎完全电离或解离，如 HCl、HNO₃、NaOH 和 KOH。H₂SO₄ 的第一步电离也近乎完全。弱酸和弱碱（如 CH₃COOH、NH₃）仅部分电离或与水反应。稀溶液中 pH ≈ −log[H⁺]，pOH ≈ −log[OH⁻]，[H⁺] ≈ 10⁻ᵖᴴ mol/L。25 °C 时 pH + pOH = 14，中性溶液的 pH 为 7。')
      ]),
      topic('equilibrium', 'Chemical Equilibrium', '化学平衡', [
        point('kp46', 'Equilibrium Concept & K', '动态平衡与平衡常数',
          'At dynamic equilibrium, forward and reverse rates match. Concentrations stay constant but need not be equal. For aA + bB ⇌ cC + dD, Kc = [C]ᶜ[D]ᵈ / ([A]ᵃ[B]ᵇ) using equilibrium concentrations. Omit pure solids and pure liquids. K above 1 favours products; K below 1 favours reactants.',
          '达到动态平衡时，正、逆反应速率相等，各物质的浓度保持不变，但不一定彼此相等。对 aA + bB ⇌ cC + dD，Kc = [C]ᶜ[D]ᵈ / ([A]ᵃ[B]ᵇ)，使用平衡浓度，不列入纯固体和纯液体。K > 1 时平衡偏向生成物，K < 1 时偏向反应物。')
      ])
    ])
  ]
};
