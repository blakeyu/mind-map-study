import { t, title } from './i18n.js';
import { concepts, links } from './chemistry-links.js';

const byId = id => document.getElementById(id);
const name = id => t(...concepts[id]);
const statement = (edge, masked) => `${name(edge.a)} → ${masked ? '?' : t(...edge.relation)} → ${name(edge.b)}`;

export function createNetwork(course, map, practice) {
  const panel = byId('panel-graph');
  const view = byId('network');
  const open = byId('connections');
  const mask = byId('hide-links');
  const picker = byId('concept');
  const web = byId('web');
  const card = byId('link-card');
  const entries = new Map();
  for (const unit of course.branches) {
    for (const point of unit.topics.flatMap(topic => topic.keyPoints)) {
      if (concepts[point.id]) entries.set(point.id, { point, unit });
    }
  }
  let focusId = 'kp16';
  let selected;
  let revealed = false;
  let masked = false;

  function renderCard() {
    card.innerHTML = `<strong></strong>
      <h3>${t(...selected.question)}</h3>
      <button class="btn btn-primary" aria-expanded="${revealed}" aria-controls="reason"></button>
      <p id="reason">${t(...selected.explanation)}</p>`;
    const toggle = card.querySelector('button');
    function update() {
      card.querySelector('strong').textContent = statement(selected, masked && !revealed);
      toggle.textContent = revealed ? t('Hide explanation', '隐藏解析') : t('Reveal explanation', '查看解析');
      toggle.setAttribute('aria-expanded', revealed);
      byId('reason').hidden = !revealed;
    }
    toggle.onclick = () => {
      revealed = !revealed;
      update();
      if (revealed) byId('reason').scrollIntoView({ block: 'nearest' });
    };
    update();
  }

  function render() {
    mask.textContent = masked ? t('Show links', '显示关系词') : t('Hide links', '隐藏关系词');
    mask.setAttribute('aria-pressed', masked);
    picker.replaceChildren();
    for (const [id, { unit }] of entries) {
      const option = new Option(name(id), id);
      option.title = title(unit);
      picker.add(option);
    }
    picker.value = focusId;
    const { point, unit } = entries.get(focusId);
    web.innerHTML = `<button class="focus-concept" title="${title(point)}">
      <small>${title(unit)}</small><strong>${name(focusId)}</strong>
      <span>${t('Practice key point', '练习知识点')} →</span></button><div class="connections-list"></div>`;
    web.querySelector('button').onclick = () => practice([point]);
    const neighbours = links.filter(edge => edge.a === focusId || edge.b === focusId);
    if (!neighbours.includes(selected)) selected = neighbours[0];
    for (const edge of neighbours) {
      const outgoing = edge.a === focusId;
      const other = outgoing ? edge.b : edge.a;
      const row = document.createElement('div');
      row.className = 'connection-row';
      row.innerHTML = `<button class="relation" aria-pressed="${selected === edge}" aria-controls="link-card">
        ${outgoing ? '' : '← '}${masked ? t('Explain', '解释关系') : t(...edge.relation)}${outgoing ? ' →' : ''}</button>
        <button class="neighbour"><small>${title(entries.get(other).unit)}</small>${name(other)}</button>`;
      const relation = row.querySelector('.relation');
      relation.setAttribute('aria-label', statement(edge, masked));
      relation.onclick = () => {
        web.querySelector('[aria-pressed=true]').setAttribute('aria-pressed', false);
        relation.setAttribute('aria-pressed', true);
        selected = edge;
        revealed = false;
        renderCard();
        card.scrollIntoView({ block: 'nearest' });
      };
      row.querySelector('.neighbour').onclick = () => {
        explore(other, edge);
        web.querySelector('button').focus();
      };
      web.querySelector('.connections-list').append(row);
    }
    renderCard();
  }

  function explore(id, edge) {
    focusId = id;
    selected = edge;
    revealed = false;
    render();
    view.scrollTop = 0;
  }
  mask.onclick = () => {
    masked = !masked;
    revealed = false;
    render();
  };
  picker.onchange = () => explore(picker.value);
  open.classList.remove('hidden');
  open.onclick = () => {
    panel.classList.add('network-open');
    view.classList.remove('hidden');
    // Enter from a unit at a related concept, not an unrelated course default.
    const start = map.unit && [...entries].find(([, entry]) => entry.unit === map.unit);
    explore(start ? start[0] : focusId);
    picker.focus();
  };
  function close() {
    panel.classList.remove('network-open');
    view.classList.add('hidden');
    open.focus();
  }
  byId('close-network').onclick = close;
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && view.clientWidth && !document.querySelector('dialog[open]')) close();
  });
  return { translate() { if (!view.classList.contains('hidden')) render(); } };
}
