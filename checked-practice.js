import { t } from './i18n.js';

// Checked practice engine. A course offers it by exporting `checked` from
// courses/<id>/checked.js: a title, an intro and questions(), built on demand so a
// language change before starting also translates them. A question is either
// multiple choice (choices, correct) or a vector answer (magnitude, unit,
// direction 'left' or 'right', directionFeedback, optional mistakes: [[value, feedback]]).

function check(q, form) {
  const choice = form.elements.choice.value;
  if (q.choices) return Number(choice) === q.correct ? '' : q.feedback;
  const value = form.elements.magnitude.valueAsNumber;
  if (value === q.magnitude) return choice === q.direction ? '' : q.directionFeedback;
  return q.mistakes?.find(([wrong]) => wrong === value)?.[1] ?? q.feedback;
}

export function startCheckedPractice(dialog, card, items, onResult) {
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
        ${q.choices ? '' : `<label>${t('Magnitude', '大小')} <input name="magnitude" type="number" inputmode="decimal" min="0" step="any" required> ${q.unit}</label>`}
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
