import { t } from './i18n.js';

// Rebuild Map engine. Each course lists three paths in courses/<id>/rebuild.js:
// round 1 fills one concept, round 2 one relationship, round 3 a longer branch.
// Session only: nothing here writes ratings or reviews.
const label = pair => t(...pair);

export function startRebuild(dialog, card, course) {
  const rounds = course.rebuild;
  let independent = 0;
  function show(index) {
    const round = rounds[index];
    const heading = t('Rebuild Map', '重建思维导图');
    if (!round) {
      card.innerHTML = `<h2 id="question">${t('Map practice complete', '导图练习完成')}</h2>
        <p>${t('Correct on the first try', '首次答对')} · ${independent} / ${rounds.length}</p>
        <p>${t('This session only. Ratings and reviews are unchanged.', '仅限本次练习，不影响自评或复习安排。')}</p>
        <div class="card-actions"><button class="btn btn-primary">${t('Back to study', '返回学习')}</button></div>`;
      const done = card.querySelector('button');
      done.onclick = () => dialog.close();
      done.focus();
      return;
    }
    const { path, gaps } = round;
    let attempted = false;
    card.innerHTML = `<small>${heading} · ${index + 1} / ${rounds.length}</small>
      <h2 id="question" tabindex="-1">${t('Complete the path', '补全概念路径')}</h2>
      <form><div class="rebuild-path"></div><p role="status"></p>
      <div class="card-actions"><button class="btn btn-primary">${t('Check map', '核对导图')}</button>
      <button type="button" class="btn btn-secondary" hidden>${t('Show map', '查看导图')}</button></div></form>`;
    const form = card.querySelector('form');
    const tree = form.querySelector('.rebuild-path');
    const feedback = form.querySelector('p');
    const actions = form.querySelector('.card-actions');
    const reveal = form.querySelector('[type=button]');
    path.forEach((pair, i) => {
      const node = document.createElement('div');
      node.className = i % 2 ? 'rebuild-link' : 'rebuild-node';
      if (!gaps[i]) node.textContent = label(pair);
      else {
        const select = document.createElement('select');
        const prompt = i % 2 ? t('Choose a relationship', '选择关系') : t('Choose a concept', '选择概念');
        select.setAttribute('aria-label', `${i + 1}. ${prompt}`);
        select.required = true;
        select.add(new Option(prompt, ''));
        const choices = gaps[i].map(label);
        const answer = label(pair);
        choices.splice(Math.floor(Math.random() * (choices.length + 1)), 0, answer);
        for (const choice of choices) select.add(new Option(choice, choice));
        select.onchange = () => select.removeAttribute('aria-invalid');
        node.append(select);
      }
      tree.append(node);
    });
    function explain(shown) {
      if (!shown && !attempted) independent++;
      path.forEach((pair, i) => tree.children[i].textContent = label(pair));
      feedback.textContent = shown ? t('Completed path', '完整路径') : t('Correct!', '答对了！');
      actions.insertAdjacentHTML('beforebegin', `<h3 tabindex="-1">${t('Explain aloud', '请口头解释')}</h3><p>${label(round.question)}</p>`);
      actions.innerHTML = `<button type="button" class="btn btn-primary">${t('Reveal explanation', '查看解析')}</button>`;
      const button = actions.querySelector('button');
      button.onclick = () => {
        actions.insertAdjacentHTML('beforebegin', `<p tabindex="-1">${label(round.explanation)}</p>`);
        actions.previousElementSibling.focus();
        button.textContent = index + 1 === rounds.length ? t('See results', '查看结果') : t('Next path', '下一条路径');
        button.onclick = () => show(index + 1);
      };
      form.querySelector('h3').focus();
    }
    reveal.onclick = () => explain(true);
    form.onsubmit = event => {
      event.preventDefault();
      const wrong = Object.keys(gaps).filter(i => tree.children[i].firstChild.value !== label(path[i]));
      if (!wrong.length) return explain(false);
      attempted = true;
      reveal.hidden = false;
      feedback.textContent = t(`Check the highlighted choices (${wrong.length}). Read each arrow from top to bottom.`, `请检查标出的 ${wrong.length} 处选择，按从上到下的顺序读出每条关系。`);
      for (const i of wrong) tree.children[i].firstChild.setAttribute('aria-invalid', 'true');
      tree.children[wrong[0]].firstChild.focus();
    };
    card.querySelector('#question').focus();
  }
  show(0);
  dialog.showModal();
  card.querySelector('#question').focus();
}
