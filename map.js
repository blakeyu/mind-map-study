import { createLinks } from './inline-links.js';
import { t, title, score } from './i18n.js';

// Stable positions and matching icons keep each unit recognizable during practice.
const styles = [
  ['#5865df', '<ellipse rx="11" ry="4"/><ellipse rx="11" ry="4" transform="rotate(60)"/><ellipse rx="11" ry="4" transform="rotate(-60)"/><circle r="1"/>'],
  ['#8d51ce', '<path d="M-10 9V-9h5v6H5v-6h5V9ZM-5-3V9M0-3V9M5-3V9M-10 3h20"/>'],
  ['#008e82', '<path d="M0-9V9M-6 9H6M-8-5H8M-8-5l-4 9h8zM8-5l-4 9h8z"/>'],
  ['#1685d0', '<path d="M0-10C-2-6-8 0-8 3a8 8 0 0 0 16 0C8 0 2-6 0-10ZM-4 3q0 3 3 4"/>'],
  ['#d47b13', '<path d="M-10-4H0a3 3 0 1 0-3-3M-10 1H7a3 3 0 1 0-3-3M-8 6h9a3 3 0 1 1-3 3"/>'],
  ['#de5756', '<path d="M2-11-8 2H0l-2 9L8-2H0Z"/>'],
  ['#259358', '<path d="M0-9 8-4V5L0 10-8 5V-4ZM-5-2v5M0 6l5-3M5-2 0-5"/>'],
  ['#ce4588', '<path d="M-4-10H4M-2-10v7L-9 8q-1 2 2 2H7q3 0 2-2L2-3v-7M-5 3H5"/>']
];
const physicsIcons = [
  '<path d="M-10-10v20h20M-6 6 9-9M1-9h8v8"/>',
  '<circle cx="-7" cy="5" r="5"/><circle cx="7" cy="5" r="5"/><path d="M-7 5 0-4l7 9M-10-7h5M-12-2h4"/>',
  '<path d="M-12 0h24M-7-5l-5 5 5 5M7-5l5 5-5 5"/>',
  '<path d="M-11 9h22v-13zM-4-4l7-4 3 6-7 4z"/>',
  styles[5][1],
  '<rect x="-11" y="-7" width="20" height="14" rx="2"/><path d="M9-3h2v6H9M-8 0h5M0 0h6M3-3v6"/>',
  '<path d="M-12 0Q-6-18 0 0T12 0M-12 0h24"/>',
  '<path d="M-11-4h4l6-5V9l-6-5h-4zM3-5q5 5 0 10M7-9q9 9 0 18"/>'
];
// Chemistry 12: stopwatch, balance, salt crystal, flask, burette, battery.
const chemistry12Icons = [
  '<circle cy="2" r="8"/><path d="M0 2V-3M-3-10h6M0-10v4M6-5l2-2"/>',
  '<path d="M0-10V9M-6 9H6M-10-6H10M-10-6l-3 7h6zM10-6l-3 7h6z"/>',
  '<path d="M-8-8H8V8H-8ZM-8 0H8M0-8V8"/>',
  styles[7][1],
  '<path d="M-3-12h6v16l-3 4-3-4ZM-3-6h6M-3 0h6M0 8v4"/>',
  '<rect x="-11" y="-6" width="20" height="12" rx="2"/><path d="M9-2h2v4H9M-7 0h4M3 0h4M5-2v4"/>'
];
// Math 10: power, area model, function curve, line, sequence, crossing lines, right triangle, coin.
const math10Icons = [
  '<path d="M-10 8 2-8M-10-8 2 8M5-8q1-3 3.5-2.5t.5 3L5-2h5"/>',
  '<path d="M-10-10H10V10H-10ZM-3-10V10M-10-3H10"/>',
  '<path d="M-11 10V-11M-11 10H11M-9 6Q-2-14 9-6"/>',
  '<path d="M-11 9 11-9M-11 9h22v-18"/>',
  '<circle cx="-8" cy="6" r="2"/><circle cx="-3" cy="2" r="2"/><circle cx="2" cy="-2" r="2"/><circle cx="7" cy="-6" r="2"/>',
  '<path d="M-11 7 11-7M-11-9 11 9"/><circle r="2.5"/>',
  '<path d="M-10 9H10L-10-9ZM-10 4h5v5"/>',
  '<circle r="10"/><path d="M3-5q-2-2-5-1-3 1-1 4l4 2q3 2 0 4-3 1-5-1M0-9v18"/>'
];
const unitIcons = { physics: physicsIcons, chemistry12: chemistry12Icons, math10: math10Icons };
const icon = (i, courseId) => `<svg viewBox="-14 -14 28 28" aria-hidden="true">${unitIcons[courseId]?.[i] ?? styles[i][1]}</svg>`;
const el = id => document.getElementById(id);

export function createMap(course, state, practice) {
  const { branches } = course;
  const unitIcon = index => icon(index, course.id);
  const viewport = el('graph-container');
  const plane = el('map-plane');
  const mask = el('mask');
  const back = el('map-back');
  const leaves = [];
  const network = course.id === 'chemistry' ? createLinks(branches, practice) : null;
  let selected = null, selectedEdge = null, expansion = null;
  const currentChild = id => {
    const entry = network.entries.get(id);
    return unit ? entry.point : entry.topic;
  };

  function explore(id, edge) {
    selectedEdge = edge;
    selected = id;
    if (unit) unit = network.entries.get(id).unit;
    draw();
    expansion.querySelector('.link-verb[aria-pressed=true]').focus({ preventScroll: true });
  }

  function collapse() {
    const child = currentChild(selected);
    selected = null;
    draw();
    leaves.find(item => item.child === child).leaf.focus();
  }

  // Insert space directly after the selected row. All original nodes and SVG
  // endpoints use the same coordinate transform, including the narrow tree.
  let cut, extra;
  function position(pos) {
    return pos.y < cut ? pos : { x: pos.x, y: pos.y + extra };
  }
  let unit = null, hidden = false, compact;
  let width, height, base, zoom = 1, x = 0, y = 0;
  let links;

  function node(kind, center, w, content, action) {
    center = position(center);
    const button = document.createElement('button');
    button.className = `map-node ${kind}`;
    button.style.cssText = `left:${center.x}px;top:${center.y}px;width:${w}px`;
    button.innerHTML = content;
    button.onclick = action;
    plane.append(button);
    return button;
  }

  function connect(a, b, color, thick = false) {
    a = position(a);
    b = position(b);
    const mid = (a.x + b.x) / 2;
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', `M${a.x} ${a.y} C${mid} ${a.y} ${mid} ${b.y} ${b.x} ${b.y}`);
    path.setAttribute('stroke', color);
    path.setAttribute('stroke-width', thick ? 4 : 2.5);
    links.append(path);
  }

  function draw() {
    el('map-title').textContent = unit ? title(unit) : t('Course overview', '课程概览');
    compact = viewport.clientWidth < 930;
    leaves.length = 0;
    plane.replaceChildren();
    links = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    links.setAttribute('aria-hidden', 'true');
    plane.append(links);
    const groups = unit ? unit.topics : branches;
    const total = groups.flatMap(group => group.keyPoints || group.topics).length;
    width = compact ? 380 : unit ? 1150 : 1480;
    // Overview rows fit the unit with the most topics (65px apart); two topics keep the original 158px.
    const rowStep = Math.max(158, 28 + 65 * Math.max(...branches.map(branch => branch.topics.length)));
    height = compact ? 110 + groups.length * 105 + total * 66 : unit ? Math.max(400, total * 76) : Math.ceil(groups.length / 2) * rowStep;
    plane.style.width = `${width}px`;
    plane.style.height = `${height}px`;
    cut = Infinity;
    extra = 0;
    expansion = null;
    const active = selected && currentChild(selected);
    const neighbours = new Set();
    if (active) {
      const index = groups.findIndex(group => (group.keyPoints || group.topics).includes(active));
      const items = groups.flatMap(group => group.keyPoints || group.topics);
      const n = items.indexOf(active) + 1;
      const row = index % Math.ceil(groups.length / 2);
      // Compact leaves begin 132px into each group and their centres are 66px apart.
      cut = compact ? 110 + 105 * index + 132 + (n - 1) * 66 + 33
        : unit ? height * n / total : (row + 1) * rowStep;
      expansion = network.build(selected, active, styles.map(style => style[0]),
        explore, collapse, selectedEdge, edge => { selectedEdge = edge; });
      expansion.style.width = `${width - 28}px`;
      expansion.style.top = `${cut + 12}px`;
      plane.append(expansion);
      extra = expansion.offsetHeight + 24;
      plane.style.height = `${height + extra}px`;
      for (const { a, b } of network.related(selected)) neighbours.add(currentChild(a === selected ? b : a));
    }
    const root = { x: compact ? 190 : unit ? 150 : width / 2, y: compact ? 50 : height / 2 };
    // A central hub can otherwise straddle the new row boundary.
    if (active && !compact && Math.abs(root.y - cut) < 100) root.y = cut + (root.y < cut ? -100 : 100);
    const points = unit ? unit.topics.flatMap(t => t.keyPoints) : branches.flatMap(b => b.topics.flatMap(t => t.keyPoints));
    const hub = node('hub', root, unit ? 250 : 204, `${unitIcon(unit ? branches.indexOf(unit) % styles.length : 0)}
      <strong>${unit ? title(unit) : t(course.course, course.zh)}</strong><span>${unit ? t('Practice unit →', '练习本单元 →') : t(`${branches.length} units · ${total} topics`, `${branches.length} 个单元 · ${total} 个主题`)}</span>`, () => practice(points));
    hub.title = unit ? t('Practice this unit', '练习本单元') : t('Practice the whole course', '练习全部知识点');
    let cursor = compact ? 110 : 0;
    if (compact) connect(root, {x:18,y:root.y}, 'var(--border-strong)');
    groups.forEach((group, i) => {
      const children = unit ? group.keyPoints : group.topics;
      const index = (unit ? branches.indexOf(unit) : i) % styles.length;
      const [color] = styles[index];
      const left = i < Math.ceil(groups.length / 2);
      const row = left ? i : i - Math.ceil(groups.length / 2);
      const step = height / total;
      const parent = compact ? { x: 164, y: cursor + 49 } : unit ?
        { x: 547, y: cursor + step * children.length / 2 } :
        { x: left ? 414 : width - 414, y: rowStep / 2 + row * rowStep };
      if (active && unit && !compact && Math.abs(parent.y - cut) < 56) parent.y = cut + (parent.y < cut ? -56 : 56);
      if (compact) {
        connect({x:18,y:root.y}, {x:18,y:parent.y}, 'var(--border-strong)');
        connect({x:18,y:parent.y}, parent, color);
      } else connect(root, parent, color, true);
      const button = node('branch', parent, 248, `${unitIcon(index)}<span><small>${unit ? t('TOPIC', '主题') : t(`UNIT ${String(i + 1).padStart(2,'0')}`, `第 ${i + 1} 单元`)}</small>${title(group)}</span>`,
        () => unit ? practice(children) : navigate(group));
      button.style.setProperty('--ink', color);
      if (children.some(child => neighbours.has(child))) button.classList.add('related');
      children.forEach((child, j) => {
        const pos = compact ? {x:224, y:cursor + 132 + j * 66} : unit ?
          { x: 962, y: cursor + step * (j + .5) } :
          { x: left ? 126 : width - 126, y: parent.y + (j - (children.length - 1) / 2) * 65 };
        connect(compact ? {x:68, y:parent.y} : parent, pos, color);
        const entry = network?.start(child);
        const leaf = node('leaf', pos, compact ? 294 : unit ? 354 : 232, '', () => {
          if (leaf.classList.contains('concealed')) {
            leaf.classList.remove('concealed');
            leaf.textContent = title(child);
          } else if (child === active) collapse();
          else if (!hidden && entry) explore(entry);
          else practice(child.keyPoints || [child]);
        });
        leaf.style.setProperty('--ink', color);

        if (child === active) {
          leaf.classList.add('selected');
          // Continue the selected branch into the expanded row, clear of siblings.
          const side = pos.x < width / 2 ? 1 : -1;
          const elbow = pos.x + side * (compact ? 163 : unit ? 194 : 137);
          const line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          line.setAttribute('d', `M${pos.x} ${pos.y} H${elbow} V${cut + 6} H${width / 2} v20`);
          line.setAttribute('stroke', 'var(--accent)');
          line.setAttribute('stroke-width', '3');
          links.append(line);
          leaf.after(expansion);
        } else if (neighbours.has(child)) leaf.classList.add('related');
        leaves.push({leaf, child, entry});
      });
      if (compact) cursor += 105 + children.length * 66;
      else if (unit) cursor += children.length * step;
    });
    showLabels();
    refresh();
    fit();
  }

  function navigate(target) {
    selected = null;
    unit = target;
    hidden = false;
    back.classList.toggle('hidden', !unit);
    draw();
    (unit ? back : mask).focus();
  }
  function showLabels() {
    const label = unit ? 'key points' : 'topics';
    const zhLabel = unit ? '知识点' : '主题';
    mask.querySelector('span').textContent = t(`${hidden ? 'Show' : 'Hide'} ${label}`, `${hidden ? '显示' : '隐藏'}${zhLabel}`);
    mask.setAttribute('aria-pressed', hidden);
    el('map-hint').textContent = hidden
      ? t(`Name the ${label} from memory, then select each one to check.`, `先回忆各个${zhLabel}的名称，再逐一点击核对。`)
      : selected ? t('Select a phrase for a question or follow a related concept.', '选择关系词查看问题，或选择相关概念继续探索。')
      : network ? t('Select a topic or key point marked ↗ to explore its connections.', '选择带 ↗ 的主题或知识点，探索概念之间的联系。')
      : unit
        ? t('Choose a topic to practice or a key point to test yourself.', '选择一个主题开始练习，或选择单个知识点自测。')
        : t('Select a unit to explore its key points or a topic to practice recall.', '选择单元查看知识点，或选择主题开始回忆练习。');
    leaves.forEach(({leaf, child, entry}, i) => {
      leaf.classList.toggle('linked', Boolean(entry && !hidden));
      if (entry && !hidden) leaf.setAttribute('aria-expanded', leaf.classList.contains('selected'));
      else leaf.removeAttribute('aria-expanded');
      leaf.classList.toggle('concealed', hidden);
      leaf.textContent = hidden ? t(`Reveal ${unit ? 'key point' : 'topic'} ${i+1}`, `显示${zhLabel} ${i+1}`) : title(child);
    });
  }
  function refresh() {
    leaves.forEach(({leaf, child}) => {
      const items = child.keyPoints || [child];
      const scores = items.map(item => state.progress[item.id]);
      const count = scores.filter(s => s === 'known').length;
      leaf.dataset.status = scores.includes('unknown') ? 'review' : count === items.length ? 'known' : count ? 'partial' : 'new';
      leaf.style.setProperty('--known', `${count / items.length * 100}%`);
      leaf.title = `${score(count, items.length)} · ${leaf.classList.contains('linked') ? t('Explore connections', '探索知识联系') : scores.includes('unknown') ? t('Needs review', '待复习') : t('Practice recall', '回忆练习')}`;
    });
  }
  mask.onclick = () => {
    hidden = !hidden;
    if (selected) {
      selected = null;
      draw();
    } else { showLabels(); refresh(); }
  };
  back.onclick = () => navigate(null);

  function move() {
    const scale = base * zoom;
    x = Math.min(viewport.clientWidth - 80, Math.max(80 - width * scale, x));
    y = Math.min(viewport.clientHeight - 60, Math.max(60 - (height + extra) * scale, y));
    plane.style.transform = `translate(${x}px,${y}px) scale(${scale})`;
    el('zoom-level').textContent = `${Math.round(zoom * 100)}%`;
  }
  function fit() {
    zoom = 1;
    base = Math.min(viewport.clientWidth / width, compact ? 1 : viewport.clientHeight / height, 1.15);
    x = (viewport.clientWidth - width * base) / 2;
    y = compact ? 0 : (viewport.clientHeight - height * base) / 2;
    if (expansion) {
      base = Math.min(viewport.clientWidth / width, 1.15,
        Math.max(0.8, viewport.clientHeight / (extra + 70)));
      x = (viewport.clientWidth - width * base) / 2;
      const context = compact || unit ? 80 : 158;
      const space = viewport.clientHeight - extra * base;
      y = Math.min(0, Math.max(0, Math.min(space, (space + context * base) / 2)) - cut * base);
    }
    move();
  }
  function scaleBy(factor, cx = viewport.clientWidth / 2, cy = viewport.clientHeight / 2) {
    const next = Math.min(3, Math.max(.5, zoom * factor));
    x = cx + (x - cx) * next / zoom;
    y = cy + (y - cy) * next / zoom;
    zoom = next;
    move();
  }
  el('zoom-in').onclick = () => scaleBy(1.2);
  el('zoom-out').onclick = () => scaleBy(1/1.2);
  el('zoom-reset').onclick = fit;
  viewport.onwheel = e => {
    e.preventDefault();
    if (compact && !e.ctrlKey) { y -= e.deltaY; move(); return; }
    const rect = viewport.getBoundingClientRect();
    scaleBy(Math.exp(-e.deltaY * .002), e.clientX - rect.left, e.clientY - rect.top);
  };
  let drag, moved;
  viewport.onpointerdown = e => {
    if (!e.isPrimary || e.button) return;
    drag = {id:e.pointerId, x:e.clientX, y:e.clientY};
    moved = false;
  };
  viewport.onpointermove = e => {
    if (drag?.id !== e.pointerId || !e.buttons) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!moved && Math.hypot(dx,dy) < 5) return;
    viewport.setPointerCapture(e.pointerId);
    moved = true;
    x += dx; y += dy;
    drag.x = e.clientX; drag.y = e.clientY;
    move();
  };
  window.addEventListener('pointerup', e => { if (drag?.id === e.pointerId) drag = null; });
  viewport.onpointercancel = () => { drag = null; };
  viewport.addEventListener('click', e => { if (moved && e.detail) e.stopPropagation(); }, true);
  plane.onfocusin = e => {
    const rect = e.target.getBoundingClientRect(), bounds = viewport.getBoundingClientRect();
    if (rect.top < bounds.top || rect.bottom > bounds.bottom || rect.left < bounds.left || rect.right > bounds.right) {
      x += bounds.left + bounds.width / 2 - rect.left - rect.width / 2;
      y += bounds.top + bounds.height / 2 - rect.top - rect.height / 2;
      move();
    }
  };
  document.addEventListener('keydown', e => {
    if (!viewport.clientWidth || document.querySelector('dialog[open]') || e.ctrlKey || e.metaKey) return;
    if (e.key === 'Escape' && selected) return collapse();
    if (e.key === 'Escape' && unit) navigate(null);
    if (e.key === '+' || e.key === '=') scaleBy(1.2);
    if (e.key === '-') scaleBy(1/1.2);
    if (e.key === '0') fit();
  });
  new ResizeObserver(() => {
    if (!viewport.clientWidth) return;
    if (compact !== (viewport.clientWidth < 930) || (expansion && expansion.offsetHeight + 24 !== extra)) draw();
    else fit();
  }).observe(viewport);
  return { refresh, translate: draw };
}
