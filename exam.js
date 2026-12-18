import { t } from './i18n.js';

// Each skill has two exact, terminating answers. Keep the prompt, worked
// substitution and formula together so retries use the same conventions.
export function examQuestions(course, retry = false) {
  if (course === 'chemistry') {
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
  if (course === 'chemistry12') {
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
  if (course === 'math10') {
    const [m, n] = retry ? [8, 12] : [12, 18];
    const gcd = (a, b) => b ? gcd(b, a % b) : a;
    const [x1, y1, x2, y2] = retry ? [2, 5, 6, 3] : [1, 2, 4, 11];
    // Sequence: first term, difference and term number.
    const [first, diff, term] = retry ? [50, -3, 15] : [7, 4, 20];
    const listed = [0, 1, 2].map(i => first + i * diff).join(', ');
    // Elimination: the y-terms cancel when the equations are added.
    const [eq1, eq2, sum] = retry ? ['3x + 2y = 16', 'x − 2y = 0', [4, 16]] : ['2x + 3y = 12', '4x − 3y = 6', [6, 18]];
    const hyp = retry ? 18 : 10;
    // Pay in cents: hours, rate and deductions (CPP, EI, income tax).
    const [hours, rate, cpp, ei, tax] = retry ? [35, 20, 3540, 1150, 5810] : [40, 18, 3650, 1180, 6420];
    const money = cents => (cents / 100).toFixed(2);
    return [
      {
        id: 'gcf-lcm', skill: t('Least common multiple', '最小公倍数'), unit: '',
        formula: t('LCM: every prime factor with its largest exponent', '最小公倍数：取所有质因数的最大指数'), note: t('Write each number as a product of prime powers first.', '先把每个数写成质数幂的乘积。'),
        prompt: t(`Find the least common multiple of ${m} and ${n}.`, `求 ${m} 和 ${n} 的最小公倍数。`),
        value: m * n / gcd(m, n), work: `LCM(${m}, ${n}) = ${m} × ${n} / GCF(${m}, ${n}) = ${m * n} / ${gcd(m, n)}`
      },
      {
        id: 'slope', skill: t('Slope', '斜率'), unit: '',
        formula: 'm = (y₂ − y₁) / (x₂ − x₁)', note: t('Subtract in the same order on the top and bottom.', '分子和分母按相同顺序相减。'),
        prompt: t(`Find the slope of the line through (${x1}, ${y1}) and (${x2}, ${y2}). Enter a decimal.`, `求经过 (${x1}, ${y1}) 和 (${x2}, ${y2}) 的直线的斜率。请填写小数。`),
        value: (y2 - y1) / (x2 - x1), work: `m = (${y2} − ${y1}) / (${x2} − ${x1}) = ${y2 - y1} / ${x2 - x1}`
      },
      {
        id: 'general-term', skill: t('Arithmetic sequence', '等差数列'), unit: '',
        formula: 'tₙ = t₁ + (n − 1)d', note: t('d is the common difference; it can be negative.', 'd 为公差，可以是负数。'),
        prompt: t(`Find t${term} of the arithmetic sequence ${listed}, …`, `求等差数列 ${listed}, … 的第 ${term} 项 t${term}。`),
        value: first + (term - 1) * diff, work: `t${term} = ${first} + (${term} − 1)(${String(diff).replace('-', '−')})`
      },
      {
        id: 'elimination', skill: t('Systems of equations', '方程组'), unit: '',
        formula: t('Add or subtract equations to eliminate a variable', '把方程相加或相减，消去一个未知数'), note: t('Check the solution in both equations.', '把解代入两个方程检验。'),
        prompt: t(`Solve the system ${eq1} and ${eq2}. Enter the value of x.`, `解方程组 ${eq1} 与 ${eq2}。请填写 x 的值。`),
        value: sum[1] / sum[0], work: `${t('Add', '相加')}: ${sum[0]}x = ${sum[1]}, x = ${sum[1]} / ${sum[0]}`
      },
      {
        id: 'missing-side', skill: t('Trigonometric ratios', '三角比'), unit: 'm',
        formula: 'sin θ = opposite / hypotenuse', note: t('Use degree mode. SOH CAH TOA.', '使用角度模式。SOH CAH TOA。'),
        prompt: t(`A right triangle has a hypotenuse of ${hyp} m and an angle of 30°. Find the side opposite the 30° angle.`, `一个直角三角形的斜边长 ${hyp} m，有一个角为 30°。求 30° 角所对的边。`),
        value: hyp / 2, work: `${t('opposite', '对边')} = ${hyp} × sin 30° = ${hyp} × 0.5`
      },
      {
        id: 'net-pay', skill: t('Net pay', '税后收入'), unit: '$',
        formula: t('net pay = gross pay − total deductions', '税后收入 = 税前收入 − 扣款总额'), note: t('Gross pay = hours × hourly rate (no overtime here).', '税前收入 = 小时数 × 时薪（本题没有加班）。'),
        prompt: t(`You work ${hours} hours at $${rate}/h. Deductions: CPP $${money(cpp)}, EI $${money(ei)}, income tax $${money(tax)}. Find your net pay.`, `你按每小时 ${rate} 加元工作 ${hours} 小时。扣款：CPP ${money(cpp)} 加元，EI ${money(ei)} 加元，所得税 ${money(tax)} 加元。求税后收入。`),
        value: (hours * rate * 100 - cpp - ei - tax) / 100, work: `${hours} × $${rate} − ($${money(cpp)} + $${money(ei)} + $${money(tax)}) = $${money(hours * rate * 100)} − $${money(cpp + ei + tax)}`
      }
    ];
  }
  const speed = retry ? 19 : 13;
  const pull = retry ? 34 : 22;
  const mass = retry ? 5 : 3;
  const time = retry ? 8 : 12;
  const voltage = retry ? 15 : 9;
  const frequency = retry ? 80 : 50;
  return [
    {
      id: 'acceleration', skill: t('Average acceleration', '平均加速度'), unit: 'm/s²',
      formula: 'a̅ = (v₂ − v₁) / Δt', note: t('Use signed velocities along one axis.', '沿同一坐标轴使用带正负号的速度。'),
      prompt: t(`A cyclist speeds up from 4 to ${speed} m/s east in 3 s. Find the magnitude of the average acceleration.`, `骑车人向东行驶，3 s 内速率从 4 m/s 增至 ${speed} m/s。求平均加速度的大小。`),
      value: (speed - 4) / 3, work: `a̅ = (${speed} − 4) m/s / 3 s`
    },
    {
      id: 'net', skill: t('Net force', '合力'), unit: 'm/s²',
      formula: 'a = ΣF / m', note: t('Add forces as vectors. Use newtons and kilograms.', '按矢量相加求合力。力用牛顿，质量用千克。'),
      prompt: t(`A ${pull} N pull and 6 N friction act in opposite directions on a 4 kg sled. Other forces balance. Find the acceleration magnitude.`, `质量为 4 kg 的雪橇受到方向相反的 ${pull} N 拉力和 6 N 摩擦力，其他力平衡。求加速度大小。`),
      value: (pull - 6) / 4, work: `a = (${pull} − 6) N / 4 kg`
    },
    {
      id: 'kinetic', skill: t('Kinetic energy', '动能'), unit: 'J',
      formula: 'Eₖ = ½mv²', note: t('Use mass in kg and speed in m/s.', '质量用 kg，速率用 m/s。'),
      prompt: t(`A ${mass} kg cart travels at 4 m/s. Find its kinetic energy.`, `一辆 ${mass} kg 的小车以 4 m/s 行驶。求动能。`),
      value: 0.5 * mass * 4 ** 2, work: `Eₖ = ½ × ${mass} kg × (4 m/s)²`
    },
    {
      id: 'power', skill: t('Average power', '平均功率'), unit: 'W',
      formula: 'P = ΔE / Δt', note: t('Energy transferred in joules per second.', '每秒传递的能量，单位为 J/s。'),
      prompt: t(`A lift delivers 600 J of mechanical energy in ${time} s. Find its average output power.`, `升降机在 ${time} s 内输出 600 J 机械能。求平均输出功率。`),
      value: 600 / time, work: `P = 600 J / ${time} s`
    },
    {
      id: 'ohm', skill: t('Ohm’s law', '欧姆定律'), unit: 'A',
      formula: 'V = IR', note: t('Voltage across a resistor in volts, resistance in ohms.', '电阻两端的电压用伏特，电阻值用欧姆。'),
      prompt: t(`A 6 Ω resistor has ${voltage} V across it. Find the current.`, `一个 6 Ω 电阻两端的电压为 ${voltage} V。求电流。`),
      value: voltage / 6, work: `I = ${voltage} V / 6 Ω`
    },
    {
      id: 'wave-speed', skill: t('Wave speed', '波速'), unit: 'm/s',
      formula: 'v = fλ', note: t('Frequency in hertz, wavelength in metres.', '频率用赫兹，波长用米。'),
      prompt: t(`A ${frequency} Hz wave has wavelength 0.40 m. Find its speed.`, `频率为 ${frequency} Hz 的波，波长为 0.40 m。求波速。`),
      value: frequency * 0.4, work: `v = ${frequency} Hz × 0.40 m`
    }
  ];
}

export function gradeExam(items, values) {
  return items.map((item, i) => ({ item, response: values[i], correct: values[i] === item.value }));
}

export function formulaSheet(course) {
  return `<details class="formula-sheet"><summary>${t('Formula sheet', '公式表')}</summary><dl>
    ${examQuestions(course).map(q => `<dt>${q.skill} · ${q.formula}</dt><dd>${q.note}</dd>`).join('')}
    </dl></details>`;
}

export function startExam(dialog, card, course) {
  function show(items, retry) {
    const name = retry ? t('Targeted retry', '针对性重练') : t('Mini mock exam', '小型模拟考试');
    card.innerHTML = `<h2 id="question" tabindex="-1">${name}</h2>
      <p>${t('Enter a number for each question. Check your answers before submitting.', '每题只需填写数字。提交前请核对答案。')}</p>
      ${formulaSheet(course)}
      <form id="exam-form">
      ${items.map((q, i) => `<label class="exam-item">${i + 1}. ${q.prompt}
        <span><input type="number" inputmode="decimal" step="any" required autocomplete="off"> ${q.unit}</span></label>`).join('')}
      <button class="btn btn-primary">${t('Submit exam', '交卷')}</button></form>`;
    const form = card.querySelector('form');
    const sheet = card.querySelector('details');
    let consulted = false;
    sheet.ontoggle = () => { if (sheet.open) consulted = true; };
    form.onsubmit = event => {
      event.preventDefault();
      const values = [...form.querySelectorAll('input')].map(field => field.valueAsNumber);
      const results = gradeExam(items, values);
      const missed = results.filter(r => !r.correct).map(r => r.item.id);
      const score = `${items.length - missed.length} / ${items.length}`;
      card.innerHTML = `<h2 id="question" tabindex="-1">${name} · ${score}</h2>
        <p>${consulted || sheet.open ? t('Formula sheet opened during this attempt.', '本次答题时查看过公式表。') : t('Formula sheet not opened during this attempt.', '本次答题时未查看公式表。')}</p>
        ${results.map(({ item, response, correct }, i) => `<section class="exam-item">
          <h3>${i + 1}. ${item.skill} · ${correct ? t('Correct', '正确') : t('Review', '需复习')}</h3>
          <p>${item.prompt}</p><p>${t('Your answer', '你的答案')}: ${response} ${item.unit}</p>
          <strong>${item.work} = ${item.value} ${item.unit}</strong></section>`).join('')}
        <div class="card-actions">${missed.length && !retry ? `<button class="btn btn-primary" id="exam-retry">${t('Retry missed skills with new numbers', '换数字重练错题')}</button>` : ''}
        <button class="btn btn-secondary" id="exam-done">${t('Back to study', '返回学习')}</button></div>`;
      const again = card.querySelector('#exam-retry');
      if (again) again.onclick = () => show(examQuestions(course, true).filter(q => missed.includes(q.id)), true);
      card.querySelector('#exam-done').onclick = () => dialog.close();
      card.querySelector('#question').focus();
    };
    if (!dialog.open) dialog.showModal();
    card.querySelector('#question').focus();
  }
  show(examQuestions(course), false);
}
