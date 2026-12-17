import { t } from './i18n.js';
import { diagrams, diagramFigure, startDiagramTask } from './diagrams.js';

// Chemistry 11 formulas grouped by docs/chemistry-formulas-review.md:
// core = named by the BC curriculum, support = commonly taught alongside,
// extension = taught in the app but beyond the Chemistry 11 content list.
// Each entry links to the key point that teaches it. Text pairs are [English, Chinese].
export const levels = {
  core: [['Core BC Chemistry 11', 'BC 化学 11 核心公式'], ['Named in the BC Chemistry 11 curriculum.', 'BC 化学 11 课程明确要求。']],
  support: [['Also useful', '常用补充公式'], ['Commonly taught alongside the core formulas.', '课堂上通常与核心公式一起学习。']],
  extension: [['Beyond Chemistry 11', '超出化学 11 范围'], ['Taught in this app but not on the Chemistry 11 content list. Check with your teacher.', '本应用涉及，但不在化学 11 内容清单中。请向老师确认是否需要掌握。']]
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
  ]
};

// Formula text uses < and >, so escape it before building HTML.
const esc = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pair = text => esc(t(...text));

// Diagrams shown on the sheet: one at the top, others after the formula they explain.
const diagramAfter = { enthalpy: 'energy', mixing: 'solutions' };

// Reference view: every formula grouped by level, with a link to its key point.
function sheet(items, pointTitle) {
  return Object.entries(levels).map(([level, [heading, intro]]) => {
    const group = items.filter(item => item.level === level);
    return `<section class="formula-group formula-${level}"><h3>${pair(heading)}</h3><p>${pair(intro)}</p>
      ${group.map(item => `<article class="formula-card">
        <h4>${pair(item.name)}</h4>
        <p class="formula-expression" lang="en">${esc(item.formula)}</p>
        <p>${pair(item.symbols)}</p>
        <p><strong>${t('Use when', '何时使用')}:</strong> ${pair(item.use)}</p>
        <p><strong>${t('Watch out', '注意')}:</strong> ${pair(item.mistake)}</p>
        <button type="button" class="btn btn-secondary btn-sm" data-point="${item.point}">${t('Study card', '查看知识点')} · ${pointTitle(item.point)}</button>
      </article>${diagramAfter[item.id] ? diagramFigure(diagrams[diagramAfter[item.id]]) : ''}`).join('')}</section>`;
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
    ${sheet(items, pointTitle)}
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
