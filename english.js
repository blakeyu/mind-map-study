import { t, term } from './i18n.js';
import { languages } from './locales/index.js';

// Science in English engine. Each course has one term pair per card in
// courses/<id>/vocabulary.js; a hint translates a term, not the answer.
export function termPair(course, point) {
  const others = languages.filter(language => language.code !== 'en')
    .map(language => `<span lang="${language.code}">${term(course, point.id, language.code)}</span>`).join('');
  return `<div class="term-pair"><strong lang="en">${term(course, point.id, 'en')}</strong>${others}</div>`;
}

// No rating or scheduling callbacks: speaking in English is not graded recall.
export function startEnglish(dialog, card, course, topic, allowHints) {
  const hinted = [];
  let index = 0;
  const find = selector => card.querySelector(selector);
  function next() {
    const point = topic.keyPoints[index];
    if (!point) {
      card.innerHTML = `<h2 id="question">${t('English practice complete')}</h2>
        <p>${t('Cards reviewed: {index} · Hints used: {hints}', { index, hints: hinted.length })}</p>
        <div class="card-actions">${hinted.length ? `<button class="btn btn-secondary" id="without-hints">${t('Retry hinted cards in English only')}</button>` : ''}
        <button class="btn btn-primary" id="finish-english">${t('Back to study')}</button></div>`;
      if (hinted.length) find('#without-hints').onclick = () => startEnglish(dialog, card, course, { ...topic, keyPoints: hinted }, false);
      find('#finish-english').onclick = () => dialog.close();
      find('button').focus();
      return;
    }
    card.innerHTML = `<small lang="en">${topic.title} · ${index + 1} / ${topic.keyPoints.length}</small>
      <h2 id="question" lang="en" tabindex="-1">${point.title}</h2>
      <p lang="en">Explain this aloud in English. Give an example if you can.</p>
      <div class="card-actions"><button class="btn btn-primary" id="english-answer">${t('Reveal English answer')}</button>
      ${allowHints ? `<button class="btn btn-secondary" id="term-hint">${t('Chinese hint')}</button>` : ''}</div>`;
    const actions = find('.card-actions');
    const reveal = find('#english-answer');
    if (allowHints) find('#term-hint').onclick = () => {
      hinted.push(point);
      actions.insertAdjacentHTML('beforebegin', termPair(course, point));
      find('#term-hint').remove();
      reveal.focus();
    };
    reveal.onclick = () => {
      const answer = find('p');
      answer.textContent = point.answer;
      answer.tabIndex = -1;
      actions.innerHTML = `<button class="btn btn-primary">${index + 1 === topic.keyPoints.length ? t('Finish') : t('Next card')}</button>`;
      actions.querySelector('button').onclick = () => { index++; next(); };
      answer.focus();
    };
    find('#question').focus();
  }
  next();
  if (!dialog.open) dialog.showModal();
  find('#question').focus();
}
