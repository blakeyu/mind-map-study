import { t } from './i18n.js';

// Rebuild Map engine. Each course lists three paths in courses/<id>/rebuild.js:
// round 1 fills one concept, round 2 one relationship, round 3 a longer branch.
// Session only: nothing here writes ratings or reviews.
const label = text => t(text);

export function startRebuild(dialog, card, course) {
  const rounds = course.rebuild;
  let independent = 0;
  function show(index) {
    const round = rounds[index];
    const heading = t('Rebuild Map');
    if (!round) {
      card.innerHTML = `<h2 id="question">${t('Map practice complete')}</h2>
        <p>${t('Correct on the first try')} · ${independent} / ${rounds.length}</p>
        <p>${t('This session only. Ratings and reviews are unchanged.')}</p>
        <div class="card-actions"><button class="btn btn-primary">${t('Back to study')}</button></div>`;
      const done = card.querySelector('button');
      done.onclick = () => dialog.close();
      done.focus();
      return;
    }
    const { path, gaps } = round;
    let attempted = false;
    card.innerHTML = `<small>${heading} · ${index + 1} / ${rounds.length}</small>
      <h2 id="question" tabindex="-1">${t('Complete the path')}</h2>
      <form><div class="rebuild-path"></div><p role="status"></p>
      <div class="card-actions"><button class="btn btn-primary">${t('Check map')}</button>
      <button type="button" class="btn btn-secondary" hidden>${t('Show map')}</button></div></form>`;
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
        const prompt = i % 2 ? t('Choose a relationship') : t('Choose a concept');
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
      feedback.textContent = shown ? t('Completed path') : t('Correct!');
      actions.insertAdjacentHTML('beforebegin', `<h3 tabindex="-1">${t('Explain aloud')}</h3><p>${label(round.question)}</p>`);
      actions.innerHTML = `<button type="button" class="btn btn-primary">${t('Reveal explanation')}</button>`;
      const button = actions.querySelector('button');
      button.onclick = () => {
        actions.insertAdjacentHTML('beforebegin', `<p tabindex="-1">${label(round.explanation)}</p>`);
        actions.previousElementSibling.focus();
        button.textContent = index + 1 === rounds.length ? t('See results') : t('Next path');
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
      feedback.textContent = t('Check the highlighted choices ({wrong}). Read each arrow from top to bottom.', { wrong: wrong.length });
      for (const i of wrong) tree.children[i].firstChild.setAttribute('aria-invalid', 'true');
      tree.children[wrong[0]].firstChild.focus();
    };
    card.querySelector('#question').focus();
  }
  show(0);
  dialog.showModal();
  card.querySelector('#question').focus();
}
