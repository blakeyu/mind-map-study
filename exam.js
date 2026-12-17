import { t } from './i18n.js';

// Each skill has two exact, terminating answers. Keep the prompt, worked
// substitution and formula together so retries use the same conventions.
export function examQuestions(course, retry = false) {
  if (course === 'chemistry') {
    const mass = retry ? 33 : 22;
    const hydrogen = retry ? 8 : 6;
    const volume = retry ? 250 : 500;
    const temp = retry ? 450 : 375;
    const rise = retry ? 8 : 5;
    const exponent = retry ? 5 : 3;
    const concentration = retry ? '10⁻⁵' : '10⁻³';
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
        id: 'kp30', skill: t('Gas pressure', '气体压强'), unit: 'kPa',
        formula: 'P₁ / T₁ = P₂ / T₂', note: t('Fixed volume and amount of ideal gas. Use absolute pressure and kelvin.', '理想气体的体积和物质的量不变。用绝对压强和开尔文温度。'),
        prompt: t(`A sealed rigid tank holds an ideal gas at 100 kPa and 300 K. Find the pressure at ${temp} K.`, `密闭刚性容器中理想气体在 300 K 时的压强为 100 kPa。求 ${temp} K 时的压强。`),
        value: 100 * temp / 300, work: `P₂ = 100 kPa × ${temp} K / 300 K`
      },
      {
        id: 'kp37', skill: t('Calorimetry', '量热法'), unit: 'J',
        formula: 'q = mcΔT', note: t('Constant specific heat, no phase change. ΔT = final − initial.', '比热容不变且无物态变化。ΔT = 末温 − 初温。'),
        prompt: t(`A 100 g metal block warms by ${rise} °C. Its specific heat is 0.50 J/(g·°C). How much heat does it absorb?`, `100 g 金属块升温 ${rise} °C，比热容为 0.50 J/(g·°C)。它吸收了多少热量？`),
        value: 100 * 0.50 * rise, work: `q = 100 g × 0.50 J/(g·°C) × ${rise} °C`
      },
      {
        id: 'kp45', skill: t('Acidity', '酸度'), unit: '',
        formula: 'pH ≈ −log₁₀[H₃O⁺]', note: t('For dilute aqueous solutions, use concentration in mol/L.', '适用于稀水溶液，浓度用 mol/L。'),
        prompt: t(`A dilute solution has [H₃O⁺] = 1 × ${concentration} mol/L. Estimate its pH.`, `某稀溶液中 [H₃O⁺] = 1 × ${concentration} mol/L。估算 pH 值。`),
        value: exponent, work: `pH ≈ −log₁₀(${concentration})`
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
