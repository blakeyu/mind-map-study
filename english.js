import { t } from './i18n.js';

// Science in English engine. Each course has one term pair per card in
// courses/<id>/vocabulary.js; a hint translates a term, not the answer.
export function termPair(course, point) {
  const [en, zh] = course.vocabulary[point.id];
  return `<div class="term-pair"><strong lang="en">${en}</strong><span lang="zh-Hans">${zh}</span></div>`;
}

// No rating or scheduling callbacks: speaking in English is not graded recall.
export function startEnglish(dialog, card, course, topic, allowHints) {
  const hinted = [];
  let index = 0;
  const find = selector => card.querySelector(selector);
  function next() {
    const point = topic.keyPoints[index];
    if (!point) {
      card.innerHTML = `<h2 id="question">${t('English practice complete', '英语练习完成')}</h2>
        <p>${t(`Cards reviewed: ${index} · Hints used: ${hinted.length}`, `已练习 ${index} 张卡片 · 使用提示 ${hinted.length} 次`)}</p>
        <div class="card-actions">${hinted.length ? `<button class="btn btn-secondary" id="without-hints">${t('Retry hinted cards in English only', '用纯英语重练提示过的卡片')}</button>` : ''}
        <button class="btn btn-primary" id="finish-english">${t('Back to study', '返回学习')}</button></div>`;
      if (hinted.length) find('#without-hints').onclick = () => startEnglish(dialog, card, course, { ...topic, keyPoints: hinted }, false);
      find('#finish-english').onclick = () => dialog.close();
      find('button').focus();
      return;
    }
    card.innerHTML = `<small lang="en">${topic.title} · ${index + 1} / ${topic.keyPoints.length}</small>
      <h2 id="question" lang="en" tabindex="-1">${point.title}</h2>
      <p lang="en">Explain this aloud in English. Give an example if you can.</p>
      <div class="card-actions"><button class="btn btn-primary" id="english-answer">${t('Reveal English answer', '查看英文答案')}</button>
      ${allowHints ? `<button class="btn btn-secondary" id="term-hint">${t('Chinese hint', '中文提示')}</button>` : ''}</div>`;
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
      actions.innerHTML = `<button class="btn btn-primary">${index + 1 === topic.keyPoints.length ? t('Finish', '完成') : t('Next card', '下一张')}</button>`;
      actions.querySelector('button').onclick = () => { index++; next(); };
      answer.focus();
    };
    find('#question').focus();
  }
  next();
  if (!dialog.open) dialog.showModal();
  find('#question').focus();
}
