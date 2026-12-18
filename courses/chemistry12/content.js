// BC Chemistry 12: https://curriculum.gov.bc.ca/curriculum/science/12/chemistry
// Coverage: docs/chemistry12-curriculum-review.md. Keep IDs stable: progress is stored by point ID.
// Constants follow common BC data tables at 25 °C: Kw = 1.00 × 10⁻¹⁴, Ka(CH₃COOH) = 1.8 × 10⁻⁵,
// Ka(NH₄⁺) = 5.6 × 10⁻¹⁰, Ksp(AgCl) = 1.8 × 10⁻¹⁰. Teachers may use slightly different table values.
import { unit, topic, point } from '../../course-format.js';

export const chemistry12 = {
  id: 'chemistry12', course: 'Chemistry 12', zh: '十二年级化学', progressKey: 'chem12-progress',
  branches: [
    unit('kinetics', '⏱️', 'Reaction Kinetics', '化学反应速率', [
      topic('rate', 'Reaction Rate', '反应速率', [
        point('rate-measure', 'How is reaction rate measured?', '如何测量反应速率？',
          'Rate is the change in an observable quantity divided by time: gas volume, mass, colour, pressure, pH or conductivity. If 48 mL of CO₂ forms in 2.0 min, the average rate is 24 mL/min. Rates usually slow down as reactants are used up.',
          '反应速率是某个可观测量的变化除以时间，可观测量包括气体体积、质量、颜色、压强、pH 或电导率。如果 2.0 min 内生成 48 mL CO₂，平均速率为 24 mL/min。随着反应物被消耗，反应速率通常会减慢。'),
        point('rate-factors', 'What factors change reaction rate?', '哪些因素会改变反应速率？',
          'The nature of the reactants, concentration (or pressure for gases), temperature, surface area and a catalyst. Raising concentration increases collision frequency. Raising temperature increases both collision frequency and the fraction of energetic collisions; many reactions roughly double in rate for a 10 °C rise.',
          '反应物的性质、浓度（气体为压强）、温度、表面积和催化剂。提高浓度会增加碰撞频率。升高温度既增加碰撞频率，又增加高能碰撞所占的比例；许多反应温度每升高 10 °C，速率约增加一倍。'),
        point('heterogeneous', 'Homogeneous vs heterogeneous reactions', '均相反应与非均相反应',
          'In a homogeneous reaction all reactants are in one phase, such as two gases or two aqueous ions. In a heterogeneous reaction they are in different phases and react only where they meet, so surface area matters. Powdered zinc reacts with hydrochloric acid faster than a lump of the same mass.',
          '均相反应中所有反应物处于同一相，例如两种气体或两种水溶液中的离子。非均相反应中反应物处于不同的相，只在接触面上反应，因此表面积很重要。等质量的锌粉与盐酸反应比锌块快。'),
        point('rate-control', 'Controlling reaction rate', '如何控制反应速率？',
          'We speed up useful reactions and slow down harmful ones. Refrigeration slows food spoilage. Grain dust and flour can explode because the huge surface area lets combustion happen almost at once. Industry uses heat, pressure and catalysts to make products quickly.',
          '人们会加快有用的反应，减慢有害的反应。冷藏可减缓食物变质。粮食粉尘和面粉可能爆炸，因为极大的表面积使燃烧几乎瞬间完成。工业上用加热、加压和催化剂来快速制造产品。')
      ]),
      topic('collisions', 'Collision Theory & Energy', '碰撞理论与能量', [
        point('collision-theory', 'What makes a collision successful?', '什么样的碰撞是有效碰撞？',
          'Particles must collide with at least the activation energy and with a suitable orientation (collision geometry). Only a small fraction of collisions succeed. Rate depends on the number of successful collisions per second, not on all collisions.',
          '粒子碰撞时必须具有不低于活化能的能量，并且取向合适（碰撞几何）。只有很小一部分碰撞是有效碰撞。反应速率取决于每秒有效碰撞的次数，而不是全部碰撞次数。'),
        point('ke-distribution', 'Why does temperature raise the rate so much?', '为什么温度对反应速率影响这么大？',
          'A kinetic energy distribution curve shows how many particles have each energy. At a higher temperature the curve flattens and shifts right, so the fraction of particles with energy at or above Ea grows much more than the collision frequency does. A catalyst lowers the Ea threshold instead.',
          '动能分布曲线表示具有各种能量的粒子数。温度升高时，曲线变得平缓并向右移，能量不低于 Ea 的粒子所占比例的增加远大于碰撞频率的增加。催化剂则是降低 Ea 这一门槛。'),
        point('pe-diagram', 'Read a potential energy diagram', '如何读势能图？',
          'The activated complex sits at the peak. Ea(forward) = PE(activated complex) − PE(reactants); ΔH = PE(products) − PE(reactants); Ea(reverse) = Ea(forward) − ΔH. With reactants at 50 kJ, the peak at 120 kJ and products at 20 kJ: Ea = 70 kJ, ΔH = −30 kJ and Ea(reverse) = 100 kJ.',
          '活化络合物位于峰顶。Ea(正) = PE(活化络合物) − PE(反应物)；ΔH = PE(生成物) − PE(反应物)；Ea(逆) = Ea(正) − ΔH。若反应物为 50 kJ、峰顶为 120 kJ、生成物为 20 kJ，则 Ea = 70 kJ，ΔH = −30 kJ，Ea(逆) = 100 kJ。'),
        point('energy-change', 'KE and PE during a collision', '碰撞过程中的动能与势能',
          'As particles approach, repulsion slows them: kinetic energy becomes potential energy, reaching a maximum at the activated complex. As products separate, potential energy becomes kinetic energy. Total energy is conserved. In an exothermic reaction the products have less PE, so their KE and the temperature rise.',
          '粒子靠近时互相排斥而减速，动能转化为势能，在活化络合物处势能最大。生成物分开时，势能又转化为动能。总能量守恒。放热反应中生成物的势能较低，所以动能增加，温度升高。')
      ]),
      topic('mechanisms', 'Mechanisms & Catalysts', '反应机理与催化剂', [
        point('mechanism', 'What is a reaction mechanism?', '什么是反应机理？',
          'A series of simple steps, each usually a collision of two particles, that add up to the overall reaction. Intermediates form in one step and are used up in a later one. For NO₂ + CO → NO + CO₂: step 1, NO₂ + NO₂ → NO₃ + NO; step 2, NO₃ + CO → NO₂ + CO₂. NO₃ is an intermediate.',
          '反应机理是一系列简单步骤，每一步通常是两个粒子的碰撞，各步相加得到总反应。中间体在某一步生成，在后面的步骤中被消耗。对于 NO₂ + CO → NO + CO₂：第一步 NO₂ + NO₂ → NO₃ + NO；第二步 NO₃ + CO → NO₂ + CO₂。NO₃ 是中间体。'),
        point('rate-step', 'The rate-determining step', '决速步骤',
          'The slowest step, with the highest activation energy, limits the overall rate, like the narrowest point of a funnel. Speeding up a fast step barely changes the rate. In the NO₂ + CO mechanism, step 1 is slow, so adding more CO has little effect on the rate.',
          '最慢的步骤（活化能最高）决定总反应速率，就像漏斗最窄处。加快快速步骤几乎不改变速率。在 NO₂ + CO 的反应机理中，第一步很慢，所以增加 CO 的浓度对速率影响很小。'),
        point('catalyst', 'How does a catalyst work?', '催化剂如何起作用？',
          'A catalyst provides a different mechanism with a lower activation energy. It speeds up the forward and reverse reactions equally and is regenerated at the end. On a PE diagram the peak is lower, but the reactant and product energies, and so ΔH, do not change.',
          '催化剂提供一条活化能较低的不同反应机理。它同等程度地加快正反应和逆反应，反应结束时重新生成。在势能图上峰顶降低，但反应物和生成物的能量不变，所以 ΔH 不变。'),
        point('catalyst-uses', 'Catalysts in cars, the body and the atmosphere', '汽车、人体和大气中的催化剂',
          'Platinum, palladium and rhodium in catalytic converters change CO, NO and unburned fuel into CO₂, N₂ and H₂O. Enzymes catalyse reactions in the body at body temperature, such as catalase breaking down H₂O₂. Chlorine atoms from CFCs catalyse ozone destruction: Cl + O₃ → ClO + O₂, then ClO + O → Cl + O₂, so one Cl atom can destroy many O₃ molecules.',
          '汽车催化转化器中的铂、钯和铑把 CO、NO 和未燃烧的燃料转化为 CO₂、N₂ 和 H₂O。酶在体温下催化体内反应，例如过氧化氢酶分解 H₂O₂。CFC 释放的氯原子催化臭氧分解：Cl + O₃ → ClO + O₂，再由 ClO + O → Cl + O₂，所以一个 Cl 原子能破坏许多 O₃ 分子。')
      ])
    ]),
    unit('equilibrium', '⚖️', 'Chemical Equilibrium', '化学平衡', [
      topic('dynamic', 'Dynamic Equilibrium', '动态平衡', [
        point('reversible', 'What is dynamic equilibrium?', '什么是动态平衡？',
          'In a closed system, a reversible reaction reaches equilibrium when the forward and reverse rates are equal. Both reactions continue, but concentrations and observable properties such as colour stay constant. The concentrations are constant, not necessarily equal. Sealed N₂O₄ ⇌ 2NO₂ keeps a steady brown colour.',
          '在封闭体系中，当正反应速率等于逆反应速率时，可逆反应达到平衡。两个反应都在继续，但浓度和颜色等可观测性质保持不变。各物质浓度不变，但不一定相等。密封的 N₂O₄ ⇌ 2NO₂ 保持稳定的棕色。'),
        point('equilibrium-conditions', 'When can a system reach equilibrium?', '体系在什么条件下能达到平衡？',
          'It needs a closed system at constant temperature, and a reaction whose reverse activation energy is not too high to occur. Equilibrium can be reached from either direction: starting with only reactants or only products gives the same equilibrium at the same temperature.',
          '需要封闭体系、温度恒定，并且逆反应的活化能不能太高，以致逆反应无法进行。平衡可以从任一方向达到：同一温度下，只加反应物或只加生成物，最终得到相同的平衡。'),
        point('enthalpy-entropy', 'Enthalpy and entropy tendencies', '焓与熵的趋势',
          'Reactions tend toward minimum enthalpy (lower energy) and maximum entropy (more randomness, such as more gas particles). If both favour products, the reaction goes to completion; if both favour reactants, it does not occur. If they oppose each other, equilibrium results.',
          '反应倾向于焓最小（能量更低）和熵最大（更无序，例如气体粒子更多）。若两者都有利于生成物，反应进行到底；若都有利于反应物，反应不发生。若两者相反，则形成平衡。')
      ]),
      topic('le-chatelier', 'Le Châtelier’s Principle', '勒夏特列原理', [
        point('shift-concentration', 'Changing a concentration', '改变浓度',
          'When a stress is applied, the equilibrium shifts to partly undo it. Adding a reactant or removing a product shifts it right. For Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺ (red), adding SCN⁻ makes the solution redder. Keq does not change.',
          '对平衡施加影响时，平衡会向部分抵消这种影响的方向移动。加入反应物或移走生成物，平衡向右移动。对于 Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺（红色），加入 SCN⁻ 后溶液更红。Keq 不变。'),
        point('shift-temperature', 'Changing temperature', '改变温度',
          'Treat heat as a reactant (endothermic) or a product (exothermic). Heating shifts an equilibrium in the endothermic direction. For N₂O₄ + heat ⇌ 2NO₂, heating makes the gas browner. Temperature is the only change that alters the value of Keq.',
          '把热量看作反应物（吸热反应）或生成物（放热反应）。加热使平衡向吸热方向移动。对于 N₂O₄ + 热 ⇌ 2NO₂，加热后气体颜色变深。温度是唯一能改变 Keq 数值的因素。'),
        point('shift-pressure', 'Changing volume or pressure', '改变体积或压强',
          'Decreasing the volume raises the pressure and shifts the equilibrium toward the side with fewer gas molecules. For N₂ + 3H₂ ⇌ 2NH₃ (4 gas molecules → 2), compression favours NH₃. If both sides have equal gas moles, there is no shift. Adding an inert gas at constant volume causes no shift.',
          '减小体积会增大压强，使平衡向气体分子数较少的一侧移动。对于 N₂ + 3H₂ ⇌ 2NH₃（4 个气体分子 → 2 个），压缩有利于生成 NH₃。若两侧气体物质的量相等，平衡不移动。在体积不变时加入惰性气体，平衡也不移动。'),
        point('shift-catalyst', 'Do a catalyst or surface area shift equilibrium?', '催化剂或表面积会使平衡移动吗？',
          'No. A catalyst speeds up the forward and reverse reactions equally, and more surface area does the same for a heterogeneous reaction. Equilibrium is reached sooner, but the equilibrium position and Keq are unchanged.',
          '不会。催化剂同等程度地加快正反应和逆反应，增大非均相反应的表面积也是如此。达到平衡的时间缩短，但平衡位置和 Keq 不变。'),
        point('haber', 'Haber process and hemoglobin', '哈伯法与血红蛋白',
          'N₂ + 3H₂ ⇌ 2NH₃, ΔH = −92 kJ. High pressure favours NH₃. Low temperature favours the yield but is too slow, so industry compromises at about 450 °C with an iron catalyst and removes NH₃ as it forms. In blood, Hb + O₂ ⇌ HbO₂: high O₂ in the lungs shifts it right; low O₂ in tissues shifts it left and releases oxygen.',
          'N₂ + 3H₂ ⇌ 2NH₃，ΔH = −92 kJ。高压有利于生成 NH₃。低温有利于提高产率，但反应太慢，所以工业上折中采用约 450 °C 和铁催化剂，并及时移走生成的 NH₃。血液中 Hb + O₂ ⇌ HbO₂：肺部 O₂ 浓度高，平衡右移；组织中 O₂ 浓度低，平衡左移，释放氧气。')
      ]),
      topic('keq', 'Equilibrium Constant', '平衡常数', [
        point('keq-expression', 'Write a Keq expression', '如何写 Keq 表达式？',
          'Keq = [products]^coefficients ÷ [reactants]^coefficients, using equilibrium concentrations. Leave out pure solids and liquids, whose concentrations do not change. For 2SO₂ + O₂ ⇌ 2SO₃, Keq = [SO₃]² / ([SO₂]²[O₂]). For CaCO₃(s) ⇌ CaO(s) + CO₂(g), Keq = [CO₂].',
          'Keq = [生成物]^系数 ÷ [反应物]^系数，使用平衡浓度。纯固体和纯液体的浓度不变，不写入表达式。对于 2SO₂ + O₂ ⇌ 2SO₃，Keq = [SO₃]² / ([SO₂]²[O₂])。对于 CaCO₃(s) ⇌ CaO(s) + CO₂(g)，Keq = [CO₂]。'),
        point('keq-meaning', 'What does the size of Keq tell you?', 'Keq 的大小说明什么？',
          'A large Keq (much greater than 1) means products are favoured at equilibrium; a small Keq means reactants are favoured. Calculate the trial value Q with current concentrations: if Q < Keq, the reaction shifts right; if Q > Keq, it shifts left; if Q = Keq, it is at equilibrium.',
          'Keq 很大（远大于 1）表示平衡时生成物占优势；Keq 很小表示反应物占优势。用当前浓度计算试验值 Q：若 Q < Keq，反应向右进行；若 Q > Keq，向左进行；若 Q = Keq，体系处于平衡。'),
        point('ice', 'Calculate Keq with an ICE table', '用 ICE 表计算 Keq',
          'List Initial, Change and Equilibrium concentrations, using the coefficients for the changes. For H₂ + I₂ ⇌ 2HI starting at 0.50 mol/L H₂ and I₂, with 0.80 mol/L HI at equilibrium: HI rose by 0.80, so H₂ and I₂ each fell by 0.40 to 0.10 mol/L. Keq = 0.80² / (0.10 × 0.10) = 64.',
          '列出起始（I）、变化（C）和平衡（E）浓度，变化量按系数比计算。对于 H₂ + I₂ ⇌ 2HI，起始 H₂ 和 I₂ 均为 0.50 mol/L，平衡时 HI 为 0.80 mol/L：HI 增加 0.80，所以 H₂ 和 I₂ 各减少 0.40，均为 0.10 mol/L。Keq = 0.80² / (0.10 × 0.10) = 64。'),
        point('keq-temperature', 'What changes the value of Keq?', '什么会改变 Keq 的数值？',
          'Only temperature. Changing concentration, pressure, volume, surface area or adding a catalyst can change the position or the rate, but not Keq. For an exothermic reaction, raising the temperature decreases Keq; for an endothermic reaction it increases Keq.',
          '只有温度。改变浓度、压强、体积、表面积或加入催化剂，可能改变平衡位置或速率，但不改变 Keq。对于放热反应，升高温度使 Keq 减小；对于吸热反应，升高温度使 Keq 增大。')
      ])
    ]),
    unit('solubility', '🧂', 'Solubility Equilibrium', '溶解平衡', [
      topic('ksp', 'Saturated Solutions & Ksp', '饱和溶液与溶度积', [
        point('saturated', 'A saturated solution is an equilibrium', '饱和溶液是一种平衡',
          'In a saturated solution with undissolved solid, dissolving and crystallizing happen at equal rates: AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq). The ion concentrations stay constant at a given temperature. Ionic compounds with solubility below about 0.1 mol/L are described as having low solubility.',
          '在有未溶固体的饱和溶液中，溶解和结晶的速率相等：AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)。在一定温度下，离子浓度保持不变。溶解度低于约 0.1 mol/L 的离子化合物称为低溶解度物质。'),
        point('ksp-expression', 'Write a Ksp expression', '如何写 Ksp 表达式？',
          'Ksp is a Keq for a dissolving solid, so the solid is left out: it is the product of the ion concentrations raised to their coefficients. For PbI₂(s) ⇌ Pb²⁺ + 2I⁻, Ksp = [Pb²⁺][I⁻]². A smaller Ksp usually means lower solubility for salts of the same ion ratio.',
          'Ksp 是固体溶解的 Keq，所以不写固体：Ksp 等于各离子浓度以系数为幂的乘积。对于 PbI₂(s) ⇌ Pb²⁺ + 2I⁻，Ksp = [Pb²⁺][I⁻]²。离子比相同的盐，Ksp 越小通常溶解度越低。'),
        point('ksp-from-solubility', 'Calculate Ksp from solubility', '由溶解度计算 Ksp',
          'Write the ion concentrations from the molar solubility s and the formula. For a salt AB₂, [A²⁺] = s and [B⁻] = 2s, so Ksp = s(2s)² = 4s³. If s = 2.0 × 10⁻³ mol/L, Ksp = 4(2.0 × 10⁻³)³ = 3.2 × 10⁻⁸. For a 1:1 salt with s = 2.0 × 10⁻⁴ mol/L, Ksp = s² = 4.0 × 10⁻⁸.',
          '根据摩尔溶解度 s 和化学式写出离子浓度。对于 AB₂ 型盐，[A²⁺] = s，[B⁻] = 2s，所以 Ksp = s(2s)² = 4s³。若 s = 2.0 × 10⁻³ mol/L，Ksp = 4(2.0 × 10⁻³)³ = 3.2 × 10⁻⁸。对于 1:1 型盐，若 s = 2.0 × 10⁻⁴ mol/L，Ksp = s² = 4.0 × 10⁻⁸。'),
        point('solubility-from-ksp', 'Calculate solubility from Ksp', '由 Ksp 计算溶解度',
          'Let s be the molar solubility and substitute into Ksp. For AgCl, Ksp = s² = 1.8 × 10⁻¹⁰, so s = √(1.8 × 10⁻¹⁰) = 1.3 × 10⁻⁵ mol/L. Multiply by molar mass to get grams per litre.',
          '设摩尔溶解度为 s，代入 Ksp。对于 AgCl，Ksp = s² = 1.8 × 10⁻¹⁰，所以 s = √(1.8 × 10⁻¹⁰) = 1.3 × 10⁻⁵ mol/L。再乘以摩尔质量即得每升克数。')
      ]),
      topic('precipitation', 'Precipitation', '沉淀', [
        point('trial-ksp', 'Will a precipitate form?', '会生成沉淀吗？',
          'Find the ion concentrations after mixing (volumes add, so each is diluted), then calculate the trial ion product. If it exceeds Ksp, a precipitate forms. Mixing equal volumes of 2.0 × 10⁻⁴ mol/L AgNO₃ and NaCl gives 1.0 × 10⁻⁴ mol/L of each ion; trial product 1.0 × 10⁻⁸ > 1.8 × 10⁻¹⁰, so AgCl precipitates.',
          '先求混合后的离子浓度（体积相加，各离子都被稀释），再计算试验离子积。若大于 Ksp，就会生成沉淀。将等体积 2.0 × 10⁻⁴ mol/L 的 AgNO₃ 和 NaCl 混合，每种离子浓度变为 1.0 × 10⁻⁴ mol/L；试验离子积 1.0 × 10⁻⁸ > 1.8 × 10⁻¹⁰，所以生成 AgCl 沉淀。'),
        point('max-concentration', 'Maximum ion concentration before precipitation', '沉淀前离子的最大浓度',
          'Rearrange Ksp for the unknown ion. With [Ag⁺] = 0.010 mol/L, the largest [Cl⁻] that stays dissolved is Ksp / [Ag⁺] = 1.8 × 10⁻¹⁰ / 0.010 = 1.8 × 10⁻⁸ mol/L. Any more chloride starts precipitation.',
          '把 Ksp 变形求未知离子浓度。当 [Ag⁺] = 0.010 mol/L 时，能保持溶解的最大 [Cl⁻] = Ksp / [Ag⁺] = 1.8 × 10⁻¹⁰ / 0.010 = 1.8 × 10⁻⁸ mol/L。氯离子再多就会开始沉淀。'),
        point('common-ion', 'The common ion effect', '同离子效应',
          'Adding an ion that is already in the equilibrium shifts it left, so less solid dissolves. AgCl is less soluble in 0.10 mol/L NaCl than in pure water: s = 1.8 × 10⁻¹⁰ / 0.10 = 1.8 × 10⁻⁹ mol/L instead of 1.3 × 10⁻⁵ mol/L.',
          '加入平衡中已有的离子会使平衡左移，溶解的固体减少。AgCl 在 0.10 mol/L NaCl 中比在纯水中更难溶：s = 1.8 × 10⁻¹⁰ / 0.10 = 1.8 × 10⁻⁹ mol/L，而在纯水中为 1.3 × 10⁻⁵ mol/L。'),
        point('remove-ions', 'Removing and measuring ions', '除去和测定离子',
          'Precipitation can remove unwanted ions. Hard water contains Ca²⁺ and Mg²⁺; adding carbonate (washing soda) precipitates CaCO₃ and MgCO₃. To measure chloride, titrate with Ag⁺ until all Cl⁻ has precipitated as AgCl, or weigh the dried precipitate (gravimetric analysis).',
          '沉淀可以除去不需要的离子。硬水含 Ca²⁺ 和 Mg²⁺；加入碳酸根（洗涤碱）可生成 CaCO₃ 和 MgCO₃ 沉淀。测定氯离子时，可用 Ag⁺ 滴定，直到 Cl⁻ 全部沉淀为 AgCl，或称量干燥后的沉淀（重量分析法）。')
      ])
    ]),
    unit('acids-bases', '🧪', 'Acids & Bases', '酸与碱', [
      topic('acid-base-theory', 'Acid–Base Theory', '酸碱理论', [
        point('bronsted', 'Brønsted–Lowry acids and bases', '布朗斯特–劳里酸碱',
          'An acid donates a proton (H⁺); a base accepts one. A conjugate pair differs by one proton. In HF + H₂O ⇌ F⁻ + H₃O⁺, the pairs are HF/F⁻ and H₃O⁺/H₂O.',
          '酸是给出质子（H⁺）的物质，碱是接受质子的物质。共轭酸碱对相差一个质子。在 HF + H₂O ⇌ F⁻ + H₃O⁺ 中，共轭酸碱对为 HF/F⁻ 和 H₃O⁺/H₂O。'),
        point('amphiprotic', 'Amphiprotic substances', '两性物质',
          'An amphiprotic substance can donate or accept a proton: H₂O, HCO₃⁻, H₂PO₄⁻ and HPO₄²⁻. HCO₃⁻ + H₃O⁺ → H₂CO₃ + H₂O (acting as a base); HCO₃⁻ + OH⁻ → CO₃²⁻ + H₂O (acting as an acid).',
          '两性物质既能给出质子也能接受质子，例如 H₂O、HCO₃⁻、H₂PO₄⁻ 和 HPO₄²⁻。HCO₃⁻ + H₃O⁺ → H₂CO₃ + H₂O（作碱）；HCO₃⁻ + OH⁻ → CO₃²⁻ + H₂O（作酸）。'),
        point('strength', 'Strong vs weak acids', '强酸与弱酸',
          'A strong acid ionizes almost completely in water (HCl, HBr, HI, HNO₃, HClO₄, H₂SO₄ for its first proton); a weak acid only partly. Strength is not concentration: 0.10 mol/L acetic acid is weak but not dilute. At equal concentrations a strong acid conducts electricity better because it makes more ions.',
          '强酸在水中几乎完全电离（HCl、HBr、HI、HNO₃、HClO₄，以及 H₂SO₄ 的第一个质子），弱酸只部分电离。强弱不等于浓稀：0.10 mol/L 醋酸是弱酸，但并不稀。浓度相同时，强酸产生的离子更多，导电性更好。'),
        point('acid-table', 'Use the table of relative acid strength', '如何使用酸强度相对表',
          'Stronger acids are higher on the left; their conjugate bases are weaker. An acid–base equilibrium favours the side with the weaker acid and weaker base. HF + NH₃ ⇌ F⁻ + NH₄⁺ favours products because HF is a stronger acid than NH₄⁺. In water no acid is stronger than H₃O⁺, and no base is stronger than OH⁻.',
          '表中左侧越靠上的酸越强，其共轭碱越弱。酸碱平衡偏向较弱的酸和较弱的碱一侧。HF + NH₃ ⇌ F⁻ + NH₄⁺ 偏向生成物，因为 HF 的酸性强于 NH₄⁺。在水中，没有比 H₃O⁺ 更强的酸，也没有比 OH⁻ 更强的碱。')
      ]),
      topic('water', 'Water & pH', '水与 pH', [
        point('kw', 'Water as an equilibrium system', '水是一个平衡体系',
          '2H₂O ⇌ H₃O⁺ + OH⁻, with Kw = [H₃O⁺][OH⁻] = 1.00 × 10⁻¹⁴ at 25 °C. In neutral water both are 1.00 × 10⁻⁷ mol/L. The reaction is endothermic, so Kw increases with temperature; hot neutral water has pH below 7 but is still neutral.',
          '2H₂O ⇌ H₃O⁺ + OH⁻，25 °C 时 Kw = [H₃O⁺][OH⁻] = 1.00 × 10⁻¹⁴。中性水中两者都是 1.00 × 10⁻⁷ mol/L。该反应吸热，所以 Kw 随温度升高而增大；热的中性水 pH 低于 7，但仍是中性的。'),
        point('ph', 'pH and pOH', 'pH 与 pOH',
          'pH = −log[H₃O⁺] and pOH = −log[OH⁻]; at 25 °C, pH + pOH = 14.00. [H₃O⁺] = 10^−pH. Each pH unit is a tenfold change. The number of decimal places in a pH equals the number of significant figures in the concentration: [H₃O⁺] = 1.0 × 10⁻³ mol/L gives pH 3.00.',
          'pH = −log[H₃O⁺]，pOH = −log[OH⁻]；25 °C 时 pH + pOH = 14.00。[H₃O⁺] = 10^−pH。pH 每相差 1，浓度相差 10 倍。pH 的小数位数等于浓度的有效数字位数：[H₃O⁺] = 1.0 × 10⁻³ mol/L 时 pH 为 3.00。'),
        point('strong-ph', 'pH of strong acid and base solutions', '强酸和强碱溶液的 pH',
          'Strong acids and bases ionize completely, so use the ion concentration directly. 0.020 mol/L HCl: [H₃O⁺] = 0.020, pH = 1.70. 0.010 mol/L Ba(OH)₂ gives two OH⁻ per formula unit: [OH⁻] = 0.020, pOH = 1.70, pH = 12.30.',
          '强酸和强碱完全电离，可直接用离子浓度计算。0.020 mol/L HCl：[H₃O⁺] = 0.020，pH = 1.70。0.010 mol/L Ba(OH)₂ 每个化学式单位产生两个 OH⁻：[OH⁻] = 0.020，pOH = 1.70，pH = 12.30。')
      ]),
      topic('weak', 'Weak Acids & Bases', '弱酸与弱碱', [
        point('ka', 'Ka and the pH of a weak acid', 'Ka 与弱酸的 pH',
          'For HA + H₂O ⇌ H₃O⁺ + A⁻, Ka = [H₃O⁺][A⁻] / [HA]. Because ionization is small, assume [HA] at equilibrium ≈ its initial concentration. For 0.10 mol/L CH₃COOH (Ka = 1.8 × 10⁻⁵): [H₃O⁺] = √(1.8 × 10⁻⁵ × 0.10) = 1.3 × 10⁻³ mol/L, pH = 2.87.',
          '对于 HA + H₂O ⇌ H₃O⁺ + A⁻，Ka = [H₃O⁺][A⁻] / [HA]。由于电离程度很小，可近似认为平衡时 [HA] ≈ 起始浓度。0.10 mol/L CH₃COOH（Ka = 1.8 × 10⁻⁵）：[H₃O⁺] = √(1.8 × 10⁻⁵ × 0.10) = 1.3 × 10⁻³ mol/L，pH = 2.87。'),
        point('ka-from-ph', 'Find Ka from a measured pH', '由测得的 pH 求 Ka',
          'Measured pH gives [H₃O⁺], which also equals [A⁻]. A 0.10 mol/L weak acid with pH 3.00 has [H₃O⁺] = 1.0 × 10⁻³ mol/L, so Ka = (1.0 × 10⁻³)² / (0.10 − 0.0010) = 1.0 × 10⁻⁵. Only 1.0% of the acid is ionized.',
          '由测得的 pH 求出 [H₃O⁺]，它也等于 [A⁻]。0.10 mol/L 弱酸的 pH 为 3.00，则 [H₃O⁺] = 1.0 × 10⁻³ mol/L，Ka = (1.0 × 10⁻³)² / (0.10 − 0.0010) = 1.0 × 10⁻⁵。只有 1.0% 的酸发生电离。'),
        point('kb', 'Kb and conjugate pairs', 'Kb 与共轭酸碱对',
          'For a weak base B + H₂O ⇌ HB⁺ + OH⁻, Kb = [HB⁺][OH⁻] / [B]. For a conjugate pair, Ka × Kb = Kw. NH₄⁺ has Ka = 5.6 × 10⁻¹⁰, so NH₃ has Kb = 1.00 × 10⁻¹⁴ / 5.6 × 10⁻¹⁰ = 1.8 × 10⁻⁵. The weaker the acid, the stronger its conjugate base.',
          '对于弱碱 B + H₂O ⇌ HB⁺ + OH⁻，Kb = [HB⁺][OH⁻] / [B]。共轭酸碱对满足 Ka × Kb = Kw。NH₄⁺ 的 Ka = 5.6 × 10⁻¹⁰，所以 NH₃ 的 Kb = 1.00 × 10⁻¹⁴ / 5.6 × 10⁻¹⁰ = 1.8 × 10⁻⁵。酸越弱，其共轭碱越强。')
      ])
    ]),
    unit('titration', '⚗️', 'Titration & Salts', '滴定与盐', [
      topic('titrations', 'Titration', '滴定', [
        point('equivalence', 'Equivalence point vs end point', '化学计量点与终点',
          'At the equivalence point the moles of acid and base match the balanced equation. The end point is where the indicator changes colour. Choose an indicator whose colour change happens near the equivalence pH, and use a standard solution of accurately known concentration in the burette.',
          '在化学计量点，酸和碱的物质的量符合配平方程式的比例。终点是指示剂变色的点。应选择变色点接近化学计量点 pH 的指示剂，并在滴定管中使用浓度准确已知的标准溶液。'),
        point('titration-calc', 'Titration calculations', '滴定计算',
          'Find the moles of the standard solution, use the mole ratio, then divide by the sample volume. 25.0 mL of HCl needs 18.0 mL of 0.100 mol/L NaOH: n(NaOH) = 1.80 × 10⁻³ mol = n(HCl), so [HCl] = 1.80 × 10⁻³ / 0.0250 L = 0.0720 mol/L. For H₂SO₄, n(acid) = ½ n(NaOH).',
          '先求标准溶液的物质的量，按摩尔比换算，再除以样品体积。25.0 mL HCl 需要 18.0 mL 0.100 mol/L NaOH：n(NaOH) = 1.80 × 10⁻³ mol = n(HCl)，所以 [HCl] = 1.80 × 10⁻³ / 0.0250 L = 0.0720 mol/L。对于 H₂SO₄，n(酸) = ½ n(NaOH)。'),
        point('titration-curves', 'Read a titration curve', '如何读滴定曲线',
          'Strong acid + strong base: equivalence at pH 7. Weak acid + strong base: equivalence above 7, because the conjugate base is basic; the flatter buffer region comes before it, and at half-equivalence pH = pKa. Strong acid + weak base: equivalence below 7. The steep vertical section is where the indicator must change colour.',
          '强酸 + 强碱：化学计量点 pH = 7。弱酸 + 强碱：化学计量点 pH 大于 7，因为共轭碱显碱性；在此之前有较平缓的缓冲区，半中和点时 pH = pKa。强酸 + 弱碱：化学计量点 pH 小于 7。指示剂必须在曲线陡峭的垂直段内变色。'),
        point('indicator', 'How indicators work', '指示剂的原理',
          'An indicator is a weak acid whose two forms have different colours: HInd ⇌ H⁺ + Ind⁻. It changes colour when [HInd] = [Ind⁻], so at the transition point Ka(indicator) = [H₃O⁺]. An indicator that changes at pH 4.0 has Ka = 1 × 10⁻⁴. Phenolphthalein (about pH 8.2–10) suits weak acid–strong base titrations; methyl orange (about 3.2–4.4) suits strong acid–weak base.',
          '指示剂是一种弱酸，其两种形式颜色不同：HInd ⇌ H⁺ + Ind⁻。当 [HInd] = [Ind⁻] 时指示剂变色，所以在变色点 Ka(指示剂) = [H₃O⁺]。在 pH 4.0 变色的指示剂，Ka = 1 × 10⁻⁴。酚酞（约 pH 8.2–10）适用于弱酸–强碱滴定；甲基橙（约 3.2–4.4）适用于强酸–弱碱滴定。')
      ]),
      topic('salts', 'Salts & Buffers', '盐与缓冲溶液', [
        point('hydrolysis', 'Is a salt solution acidic, basic or neutral?', '盐溶液呈酸性、碱性还是中性？',
          'Look at each ion. Ions from strong acids and bases (Na⁺, K⁺, Cl⁻, NO₃⁻) are spectators. The conjugate base of a weak acid (F⁻, CH₃COO⁻, CO₃²⁻) makes the solution basic; the conjugate acid of a weak base (NH₄⁺) and small, highly charged metal ions (Al³⁺, Fe³⁺) make it acidic. For an amphiprotic ion compare Ka and Kb: HCO₃⁻ has Kb 2.3 × 10⁻⁸ > Ka 5.6 × 10⁻¹¹, so it is basic.',
          '逐个分析离子。来自强酸和强碱的离子（Na⁺、K⁺、Cl⁻、NO₃⁻）不水解。弱酸的共轭碱（F⁻、CH₃COO⁻、CO₃²⁻）使溶液呈碱性；弱碱的共轭酸（NH₄⁺）以及半径小、电荷高的金属离子（Al³⁺、Fe³⁺）使溶液呈酸性。两性离子要比较 Ka 和 Kb：HCO₃⁻ 的 Kb 为 2.3 × 10⁻⁸，大于 Ka 5.6 × 10⁻¹¹，所以显碱性。'),
        point('salt-ph', 'pH of a salt solution', '盐溶液的 pH',
          'Treat the hydrolysing ion as a weak base or acid, finding Kb or Ka from Ka × Kb = Kw. 0.10 mol/L CH₃COONa: Kb = 1.00 × 10⁻¹⁴ / 1.8 × 10⁻⁵ = 5.6 × 10⁻¹⁰; [OH⁻] = √(5.6 × 10⁻¹⁰ × 0.10) = 7.5 × 10⁻⁶ mol/L; pOH = 5.13, pH = 8.87.',
          '把发生水解的离子看作弱碱或弱酸，用 Ka × Kb = Kw 求出 Kb 或 Ka。0.10 mol/L CH₃COONa：Kb = 1.00 × 10⁻¹⁴ / 1.8 × 10⁻⁵ = 5.6 × 10⁻¹⁰；[OH⁻] = √(5.6 × 10⁻¹⁰ × 0.10) = 7.5 × 10⁻⁶ mol/L；pOH = 5.13，pH = 8.87。'),
        point('buffer', 'How does a buffer resist pH change?', '缓冲溶液如何抵抗 pH 变化？',
          'A buffer contains similar amounts of a weak acid and its conjugate base, such as CH₃COOH and CH₃COO⁻. Added H₃O⁺ reacts with the base and added OH⁻ reacts with the acid, so the pH changes only slightly until one component runs out. Blood uses H₂CO₃ and HCO₃⁻ to stay near pH 7.4.',
          '缓冲溶液含有数量相近的弱酸及其共轭碱，例如 CH₃COOH 和 CH₃COO⁻。加入的 H₃O⁺ 与碱反应，加入的 OH⁻ 与酸反应，所以在某一组分耗尽之前，pH 只略有变化。血液靠 H₂CO₃ 和 HCO₃⁻ 维持在 pH 7.4 左右。'),
        point('oxides', 'Oxides in water and acid rain', '氧化物与水、酸雨',
          'Non-metal oxides form acids: CO₂ + H₂O → H₂CO₃, SO₃ + H₂O → H₂SO₄. Emissions from burning fossil fuels and from smelting produce acid rain, which lowers the pH of lakes, harms fish and forests and dissolves limestone. Metal oxides form bases: CaO + H₂O → Ca(OH)₂, which is why lime can neutralize acidic lakes and soils.',
          '非金属氧化物与水生成酸：CO₂ + H₂O → H₂CO₃，SO₃ + H₂O → H₂SO₄。燃烧化石燃料和金属冶炼的排放会形成酸雨，降低湖泊的 pH，危害鱼类和森林，并溶解石灰岩。金属氧化物与水生成碱：CaO + H₂O → Ca(OH)₂，所以石灰可以中和酸化的湖泊和土壤。')
      ])
    ]),
    unit('electrochemistry', '🔋', 'Electrochemistry', '电化学', [
      topic('redox', 'Oxidation & Reduction', '氧化与还原', [
        point('oxidation-number', 'Assign oxidation numbers', '如何确定氧化数？',
          'Elements are 0; a monatomic ion equals its charge; O is −2 (−1 in peroxides); H is +1 (−1 in metal hydrides); the numbers add up to the overall charge. For Cr in Cr₂O₇²⁻: 2x + 7(−2) = −2, so x = +6.',
          '单质为 0；单原子离子等于其电荷；O 为 −2（过氧化物中为 −1）；H 为 +1（金属氢化物中为 −1）；各氧化数之和等于总电荷。Cr₂O₇²⁻ 中的 Cr：2x + 7(−2) = −2，所以 x = +6。'),
        point('agents', 'Oxidation, reduction and their agents', '氧化、还原与氧化剂、还原剂',
          'Oxidation is loss of electrons (oxidation number rises); reduction is gain (it falls). The oxidizing agent is reduced and the reducing agent is oxidized. In Zn + Cu²⁺ → Zn²⁺ + Cu, Zn is oxidized and is the reducing agent; Cu²⁺ is reduced and is the oxidizing agent.',
          '氧化是失去电子（氧化数升高），还原是得到电子（氧化数降低）。氧化剂被还原，还原剂被氧化。在 Zn + Cu²⁺ → Zn²⁺ + Cu 中，Zn 被氧化，是还原剂；Cu²⁺ 被还原，是氧化剂。'),
        point('balancing-redox', 'Balance a redox equation', '如何配平氧化还原方程式',
          'Use half-reactions: balance atoms other than O and H, add H₂O for O, H⁺ for H and electrons for charge. Multiply so the electrons cancel, then add. In basic solution, add OH⁻ to both sides to turn H⁺ into H₂O. Example: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O.',
          '用半反应法：先配平除 O 和 H 以外的原子，用 H₂O 配平 O，用 H⁺ 配平 H，用电子配平电荷。乘以适当倍数使电子数相等后相加。在碱性溶液中，两边加 OH⁻ 把 H⁺ 变为 H₂O。例如：MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O。'),
        point('spontaneous', 'Predict whether a redox reaction occurs', '如何判断氧化还原反应能否自发进行',
          'On the table of standard reduction potentials, stronger oxidizing agents are higher on the left and stronger reducing agents lower on the right. A reaction is spontaneous when the oxidizing agent is above the reducing agent. Cu²⁺ (0.34 V) reacts with Zn, but Zn²⁺ (−0.76 V) does not react with Cu.',
          '在标准还原电势表中，左侧越靠上的氧化剂越强，右侧越靠下的还原剂越强。当氧化剂位于还原剂之上时，反应能自发进行。Cu²⁺（0.34 V）能与 Zn 反应，而 Zn²⁺（−0.76 V）不能与 Cu 反应。'),
        point('redox-titration', 'Redox titration', '氧化还原滴定',
          'Acidified KMnO₄ is self-indicating: purple MnO₄⁻ becomes colourless Mn²⁺ until the end point. MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O. If 20.0 mL of Fe²⁺ needs 12.0 mL of 0.0200 mol/L KMnO₄: n(MnO₄⁻) = 2.40 × 10⁻⁴ mol, n(Fe²⁺) = 5 × 2.40 × 10⁻⁴ = 1.20 × 10⁻³ mol, [Fe²⁺] = 0.0600 mol/L.',
          '酸性 KMnO₄ 可自身指示终点：紫色的 MnO₄⁻ 变为无色的 Mn²⁺，直到终点。MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O。若 20.0 mL Fe²⁺ 溶液需要 12.0 mL 0.0200 mol/L KMnO₄：n(MnO₄⁻) = 2.40 × 10⁻⁴ mol，n(Fe²⁺) = 5 × 2.40 × 10⁻⁴ = 1.20 × 10⁻³ mol，[Fe²⁺] = 0.0600 mol/L。')
      ]),
      topic('galvanic', 'Electrochemical Cells', '原电池', [
        point('cell-parts', 'Parts of an electrochemical cell', '原电池的组成',
          'Two half-cells are joined by a wire and a salt bridge. Oxidation happens at the anode (negative) and reduction at the cathode (positive). Electrons flow through the wire from anode to cathode; in the salt bridge, anions move toward the anode and cations toward the cathode. In a Zn–Cu cell the zinc anode loses mass and copper plates onto the cathode.',
          '两个半电池由导线和盐桥连接。阳极（负极）发生氧化，阴极（正极）发生还原。电子经导线从阳极流向阴极；盐桥中阴离子移向阳极，阳离子移向阴极。在锌铜电池中，锌阳极质量减少，铜在阴极析出。'),
        point('cell-voltage', 'Calculate a standard cell voltage', '如何计算标准电池电压',
          'E°cell = E°(cathode) − E°(anode), using reduction potentials measured against the hydrogen electrode (0.00 V) at 1.0 mol/L, 25 °C and 101.3 kPa. Zn–Cu: 0.34 − (−0.76) = 1.10 V. A positive E°cell means the reaction is spontaneous. The voltage falls as the cell runs and reaches 0 V at equilibrium: a dead battery.',
          'E°电池 = E°(阴极) − E°(阳极)，使用以氢电极（0.00 V）为标准、在 1.0 mol/L、25 °C 和 101.3 kPa 下测得的还原电势。锌铜电池：0.34 − (−0.76) = 1.10 V。E°电池为正表示反应自发进行。电池工作时电压逐渐下降，达到平衡时为 0 V，即电池没电了。'),
        point('batteries', 'Batteries and fuel cells', '电池与燃料电池',
          'A lead-acid battery has Pb and PbO₂ electrodes in H₂SO₄, is rechargeable and uses six 2 V cells for 12 V. An alkaline cell has a zinc anode and an MnO₂ cathode in KOH, giving about 1.5 V. A hydrogen–oxygen fuel cell runs 2H₂ + O₂ → 2H₂O continuously as long as fuel is supplied, at about 1.23 V per cell.',
          '铅酸蓄电池以 Pb 和 PbO₂ 为电极，电解质为 H₂SO₄，可充电，由六个 2 V 电池组成 12 V。碱性电池以锌为阳极、MnO₂ 为阴极，电解质为 KOH，电压约 1.5 V。氢氧燃料电池只要持续供给燃料，就能持续进行 2H₂ + O₂ → 2H₂O，每个电池电压约 1.23 V。'),
        point('corrosion', 'Corrosion and cathodic protection', '腐蚀与阴极保护',
          'Rusting is an electrochemical cell: iron is oxidized at anode areas (Fe → Fe²⁺ + 2e⁻) while O₂ + 2H₂O + 4e⁻ → 4OH⁻ at cathode areas. Paint and oil block water and air. Galvanizing coats iron with zinc. Cathodic protection makes the iron a cathode, by attaching a more reactive sacrificial metal such as Mg or Zn, or by applying a small voltage, as on ship hulls and pipelines.',
          '生锈是一种电化学电池：铁在阳极区被氧化（Fe → Fe²⁺ + 2e⁻），阴极区发生 O₂ + 2H₂O + 4e⁻ → 4OH⁻。油漆和油可隔绝水和空气。镀锌是在铁表面镀一层锌。阴极保护是让铁成为阴极，方法是连接更活泼的牺牲金属（如 Mg 或 Zn），或施加小电压，例如用于船体和管道。')
      ]),
      topic('electrolytic', 'Electrolytic Cells', '电解池', [
        point('electrolysis', 'How does an electrolytic cell work?', '电解池如何工作？',
          'An external power supply forces a non-spontaneous redox reaction. Oxidation still happens at the anode, now connected to the positive terminal, and reduction at the cathode, connected to the negative terminal. In molten NaCl, Na⁺ is reduced to sodium metal at the cathode and Cl⁻ is oxidized to Cl₂ gas at the anode.',
          '外加电源驱动非自发的氧化还原反应。阳极仍发生氧化，此时接电源正极；阴极仍发生还原，接电源负极。电解熔融 NaCl 时，Na⁺ 在阴极被还原为金属钠，Cl⁻ 在阳极被氧化为氯气。'),
        point('min-voltage', 'Minimum voltage for electrolysis', '电解所需的最低电压',
          'The minimum voltage equals the size of the negative E° for the reaction being forced. For molten NaCl: E° = E°(Na⁺/Na) − E°(Cl₂/Cl⁻) = −2.71 − 1.36 = −4.07 V, so at least 4.07 V is needed. In aqueous solutions, water may be oxidized or reduced instead of the ions, so check its half-reactions too.',
          '最低电压等于被驱动反应的负 E° 的绝对值。电解熔融 NaCl：E° = E°(Na⁺/Na) − E°(Cl₂/Cl⁻) = −2.71 − 1.36 = −4.07 V，所以至少需要 4.07 V。在水溶液中，被氧化或还原的可能是水而不是离子，所以也要考虑水的半反应。'),
        point('refining', 'Refining metals and electroplating', '金属精炼与电镀',
          'In electrolytic refining, the impure metal is the anode and dissolves; pure metal plates onto the cathode. Zinc is produced by electrolysis of zinc sulfate solution, as at the refinery in Trail, BC. Aluminum is made by electrolysing alumina dissolved in molten cryolite, as at the smelter in Kitimat, BC. Electroplating uses the same idea to coat objects with silver, chromium or nickel.',
          '电解精炼时，粗金属作阳极并溶解，纯金属在阴极析出。锌通过电解硫酸锌溶液制得，例如卑诗省 Trail 的冶炼厂。铝是电解溶于熔融冰晶石中的氧化铝制得，例如卑诗省 Kitimat 的冶炼厂。电镀用同样的原理在物体表面镀上银、铬或镍。')
      ])
    ])
  ]
};
