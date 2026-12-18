import { t, title } from './i18n.js';

// Concept connections across units, for courses that export `links` from
// courses/<id>/links.js ({ concepts, links }). Kept independent of the map's
// topic / unit layout.
export function createLinks(branches, practice, { concepts, links }) {
  const name = id => t(...concepts[id]);
  const related = id => links.filter(edge => edge.a === id || edge.b === id);
  const entries = new Map();
  branches.forEach((unit, index) => {
    for (const topic of unit.topics) {
      for (const point of topic.keyPoints) {
        if (concepts[point.id]) entries.set(point.id, { unit, index, topic, point });
      }
    }
  });
  // A topic can contain multiple concepts. Start with its most connected one.
  function start(child) {
    return (child.keyPoints || [child]).filter(point => entries.has(point.id))
      .sort((a, b) => related(b.id).length - related(a.id).length)[0]?.id;
  }

  function build(id, child, colors, follow, close, currentEdge, onSelect) {
    const box = document.createElement('section');
    box.className = 'inline-links';
    box.setAttribute('aria-label', t('Related concepts', '相关概念'));
    box.innerHTML = `<div class="link-head">
      <button class="btn btn-secondary practice-source">${child.keyPoints ? t('Practice topic', '练习主题') : t('Practice point', '练习知识点')}</button>
      <strong>${name(id)}</strong>
      <button class="btn btn-secondary close-links">${t('Collapse', '收起')} ×</button>
    </div><div class="link-fan"></div><div class="link-question" aria-live="polite"></div>`;
    box.querySelector('.practice-source').onclick = () => practice(child.keyPoints || [child]);
    box.querySelector('.close-links').onclick = close;
    const fan = box.querySelector('.link-fan');
    const question = box.querySelector('.link-question');
    // Stack prompts in one grid cell to reserve the tallest question's height.
    // Changing the highlighted edge must not cover the map row below it.
    const prompts = document.createElement('div');
    prompts.className = 'link-prompts';
    const reveal = document.createElement('button');
    reveal.className = 'btn btn-primary';
    reveal.textContent = t('Reveal explanation', '查看解析');
    question.append(prompts, reveal);
    function ask(edge, button, prompt) {
      fan.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed', false);
      button.setAttribute('aria-pressed', true);
      onSelect(edge);
      prompts.querySelector('.active')?.classList.remove('active');
      prompt.classList.add('active');
      reveal.onclick = () => {
        const dialog = document.getElementById('link-explanation');
        dialog.querySelector('h2').textContent = t(...edge.question);
        dialog.querySelector('p').textContent = t(...edge.explanation);
        dialog.showModal();
      };
    }
    const choices = related(id);
    for (const edge of choices) {
      const outgoing = edge.a === id;
      const other = outgoing ? edge.b : edge.a;
      const { index, unit } = entries.get(other);
      const branch = document.createElement('div');
      branch.className = 'link-stem';
      branch.style.setProperty('--ink', colors[index]);
      branch.innerHTML = `<button class="link-verb" aria-pressed="false">${outgoing ? '↓' : '↑'} ${t(...edge.relation)}</button>
        <button class="link-target"><small>${title(unit)}</small>${name(other)}</button>`;
      const verb = branch.querySelector('.link-verb');
      verb.setAttribute('aria-label', `${name(edge.a)} → ${t(...edge.relation)} → ${name(edge.b)}`);
      const prompt = document.createElement('div');
      prompt.innerHTML = `<small>${name(edge.a)} → ${t(...edge.relation)} → ${name(edge.b)}</small>
        <p>${t(...edge.question)}</p>`;
      prompts.append(prompt);
      verb.onclick = () => ask(edge, verb, prompt);
      branch.querySelector('.link-target').onclick = () => follow(other, edge);
      fan.append(branch);
      if (edge === (currentEdge || choices[0])) ask(edge, verb, prompt);
    }
    return box;
  }
  return { entries, start, build, related };
}
