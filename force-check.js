import { t } from './i18n.js';

// Build on demand so a language change before starting also translates the questions.
export function forceQuestions() {
  return [
    {
      id: 'net-equation', level: t('Recall', '回忆'),
      prompt: t('Which equation relates net force, mass and acceleration?', '合力、质量与加速度的关系式是什么？'),
      choices: ['ΣF = m/a', 'ΣF = ma', 'ΣF = a/m'],
      correct: 1,
      hint: t('One newton is one kg·m/s².', '1 N = 1 kg·m/s²。'),
      feedback: t('Check the units. Which expression gives kg·m/s²?', '检查单位：哪个表达式的单位是 kg·m/s²？'),
      solution: t('ΣF = ma. Add all the forces on one object as vectors. A single applied force may not be the net force.', 'ΣF = ma。把同一物体所受的各个力按矢量相加。某一个外力不一定等于合力。')
    },
    {
      id: 'net-mass', level: t('Explain', '理解'),
      prompt: t('The same nonzero net force acts on twice the mass. What happens to the acceleration, and why?', '合力不变且不为零，质量加倍。加速度如何变化？为什么？'),
      choices: [t('It doubles because mass doubles.', '质量加倍，加速度也加倍。'),
        t('It stays the same because the force is unchanged.', '合力不变，加速度也不变。'),
        t('It halves because acceleration is inversely proportional to mass.', '加速度与质量成反比，因此减半。')],
      correct: 2,
      hint: t('Solve ΣF = ma for a. Where does m appear?', '由 ΣF = ma 解出 a。质量 m 在分子还是分母？'),
      feedback: t('Keep the product ma constant. What must happen to a if m doubles?', '保持乘积 ma 不变。若 m 加倍，a 必须怎样变化？'),
      solution: t('a = ΣF/m. Doubling the denominator gives ΣF/(2m) = a/2. Direction stays the same.', 'a = ΣF/m。分母加倍后，ΣF/(2m) = a/2。加速度大小减半，方向不变。')
    },
    {
      id: 'net-cart', level: t('Apply', '应用'),
      prompt: t('A 5 kg cart experiences a net force of 20 N to the right. Find its acceleration.', '质量为 5 kg 的小车受到向右 20 N 的合力。求加速度。'),
      magnitude: 4,
      hint: t('Rearrange ΣF = ma to isolate a.', '将 ΣF = ma 变形，解出 a。'),
      feedback: t('Divide the net force in newtons by the mass in kilograms.', '用合力（N）除以质量（kg）。'),
      solution: t('a = ΣF/m = 20 N / 5 kg = 4 m/s² to the right, in the direction of the net force.', 'a = ΣF/m = 20 N / 5 kg = 4 m/s²，方向与合力相同，向右。')
    },
    {
      id: 'net-opposing', level: t('Transfer', '迁移'),
      prompt: t('A 3 kg cart experiences 15 N right and 6 N left. Vertical forces balance. Find its acceleration.', '质量为 3 kg 的小车竖直方向受力平衡，水平方向受到向右 15 N 和向左 6 N 的力。求加速度。'),
      magnitude: 3,
      hint: t('Take right as positive. Find the net force first.', '取向右为正，先求合力。'),
      feedback: t('Opposing forces have opposite signs. Divide their signed sum by the mass.', '方向相反的力符号相反。先求代数和，再除以质量。'),
      solution: t('ΣFₓ = 15 N − 6 N = 9 N right. Then aₓ = 9 N / 3 kg = 3 m/s² right.', 'ΣFₓ = 15 N − 6 N = 9 N，向右。于是 aₓ = 9 N / 3 kg = 3 m/s²，向右。')
    }
  ];
}

function check(q, form) {
  const choice = form.elements.choice.value;
  if (q.choices) return Number(choice) === q.correct ? '' : q.feedback;
  const value = form.elements.magnitude.valueAsNumber;
  if (value === q.magnitude) return choice === 'right' ? '' :
    t('Your magnitude is correct. Acceleration points along the net force, not necessarily along the motion.', '大小正确。加速度与合力同向，不一定与运动方向相同。');
  if (q.magnitude === 4 && value === 100) {
    return t('20 × 5 gives 100, but N·kg is not an acceleration unit. Divide force by mass to get N/kg = m/s².', '20 × 5 得到 100，但 N·kg 不是加速度单位。用力除以质量，单位为 N/kg = m/s²。');
  }
  return q.feedback;
}

export function startForceCheck(dialog, card, items, onResult) {
  const labels = {
    first: t('Correct on first try without a hint', '首次独立答对'),
    hinted: t('Correct on first try with a hint', '首次借助提示答对'),
    retry: t('Correct on retry', '重试后答对'),
    shown: t('Solution viewed without solving', '未答对即查看解析')
  };
  const results = [];
  const find = selector => card.querySelector(selector);

  function next() {
    const q = items[results.length];
    if (!q) {
      card.innerHTML = `<h2 id="question">${t('Session results', '本次练习结果')}</h2>
        ${Object.entries(labels).map(([key, label]) => `<p>${label}: ${results.filter(r => r === key).length}</p>`).join('')}
        <div class="card-actions"><button class="btn btn-primary">${t('Back to study', '返回学习')}</button></div>`;
      find('button').onclick = () => dialog.close();
      find('button').focus();
      return;
    }
    let hinted = false;
    let retry = false;
    const choices = q.choices ?? [t('Left', '向左'), t('Right', '向右')];
    card.innerHTML = `<small>${q.level} · ${results.length + 1} / ${items.length}</small>
      <h2 id="question" tabindex="-1">${q.prompt}</h2>
      <form id="force-form">
        ${q.choices ? '' : `<label>${t('Magnitude', '大小')} <input name="magnitude" type="number" inputmode="decimal" min="0" step="any" required> m/s²</label>`}
        <fieldset><legend>${q.choices ? t('Choose one', '单选') : t('Direction', '方向')}</legend>
          ${choices.map((text, i) => `<label><input type="radio" name="choice" value="${q.choices ? i : ['left', 'right'][i]}" required> ${text}</label>`).join('')}
        </fieldset>
        <p id="force-hint"></p><p id="force-feedback" tabindex="-1"></p>
        <div class="card-actions">
          <button class="btn btn-primary" type="submit">${t('Check answer', '核对答案')}</button>
          <button class="btn btn-secondary" type="button" id="hint">${t('Hint', '提示')}</button>
        </div>
      </form>`;
    find('#question').focus();
    const form = find('form');
    const feedback = find('#force-feedback');
    const hint = find('#hint');
    hint.onclick = () => {
      hinted = true;
      // Leaving after reading the hint must not earn independent credit on restart.
      if (!retry) onResult(q.id, 'hinted');
      find('#force-hint').textContent = q.hint;
      hint.disabled = true;
      find('input').focus();
    };

    function finish(outcome) {
      results.push(outcome);
      onResult(q.id, outcome);
      form.innerHTML = `<strong>${labels[outcome]}</strong><p>${q.solution}</p>
        <div class="card-actions"><button type="button" class="btn btn-primary">${results.length === items.length ? t('See results', '查看结果') : t('Next question', '下一题')}</button></div>`;
      form.onsubmit = null;
      find('button').onclick = next;
      find('button').focus();
    }

    // Native required/min/number validation runs before submit, so invalid input costs no attempt.
    form.onsubmit = event => {
      event.preventDefault();
      const message = check(q, form);
      if (!message) return finish(retry ? 'retry' : hinted ? 'hinted' : 'first');
      feedback.textContent = message;
      if (!retry) {
        // Closing after feedback must not turn a miss into a fresh independent try.
        onResult(q.id, 'miss');
        retry = true;
        find('[type=submit]').textContent = t('Try again', '重试');
        const reveal = document.createElement('button');
        reveal.type = 'button';
        reveal.className = 'btn btn-secondary';
        reveal.textContent = t('Show solution', '查看解析');
        reveal.onclick = () => finish('shown');
        find('.card-actions').append(reveal);
      }
      feedback.focus();
    };
  }
  next();
  dialog.showModal();
  find('#question').focus();
}
