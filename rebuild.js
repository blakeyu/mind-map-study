import { concepts, links } from './chemistry-links.js';
import { t } from './i18n.js';

// Paths alternate concepts and directed relationships. Each gap lists only
// distractors: the correct label always comes from the completed path.
function chemistryPath(ids, gaps, relation) {
  const path = [concepts[ids[0]]];
  let edge;
  for (let i = 1; i < ids.length; i++) {
    const id = ids[i];
    edge = links.find(link => link.a === ids[i - 1] && link.b === id);
    path.push(relation ?? edge.relation, concepts[id]);
  }
  return { path, gaps, question: edge.question, explanation: edge.explanation };
}

const velocity = ['Velocity', '速度'];
const acceleration = ['Acceleration', '加速度'];
const force = ['Net force', '合力'];
const mass = ['Mass', '质量'];
const displacement = ['Displacement', '位移'];
const divideMass = ['divided by mass gives', '除以质量得到'];
const multiplyMass = ['multiplied by mass gives', '乘以质量得到'];

export const branches = {
  chemistry: [
    chemistryPath(['kp9', 'kp13'], { 2: [concepts.kp16, concepts.kp36] }),
    chemistryPath(['kp18', 'kp24'], {
      1: [['× solution volume', '乘以溶液体积得到'], ['÷ solute mass', '除以溶质质量得到']]
    }, ['÷ solution volume', '除以溶液体积']),
    chemistryPath(['kp15', 'kp16', 'kp3'], {
      2: [concepts.kp9, concepts.kp21],
      3: [['alone determine', '单独决定'], ['have no effect on', '不影响']],
      4: [concepts.kp18, concepts.kp9]
    })
  ],
  chemistry12: [
    {
      path: [['Catalyst', '催化剂'], ['provides a pathway with lower', '提供一条途径，降低'], ['Activation energy', '活化能']],
      gaps: { 2: [['Enthalpy change (ΔH)', '焓变（ΔH）'], ['Equilibrium constant', '平衡常数']] },
      question: ['A catalyst speeds up a reaction. Does it change ΔH or the amount of product at equilibrium?', '催化剂加快了反应。它会改变 ΔH 或平衡时生成物的量吗？'],
      explanation: ['No. It lowers the activation energy for the forward and reverse reactions equally. Reactant and product energies stay the same, so ΔH and Keq do not change; equilibrium is only reached sooner.', '不会。它同等程度地降低正反应和逆反应的活化能。反应物和生成物的能量不变，所以 ΔH 和 Keq 不变，只是更快达到平衡。']
    },
    {
      path: [['Weak acid', '弱酸'], ['loses a proton to form a stronger', '失去质子后形成较强的'], ['Conjugate base', '共轭碱']],
      gaps: { 1: [['gains a proton to form a weaker', '得到质子后形成较弱的'], ['loses an electron to form a', '失去电子后形成']] },
      question: ['Why is a 0.10 mol/L sodium acetate solution basic?', '为什么 0.10 mol/L 醋酸钠溶液呈碱性？'],
      explanation: ['Acetate is the conjugate base of the weak acid CH₃COOH. It takes a proton from water and makes OH⁻. Because Ka × Kb = Kw, the weaker the acid, the stronger its conjugate base. Na⁺ is a spectator ion.', '醋酸根是弱酸 CH₃COOH 的共轭碱。它从水中夺取质子，生成 OH⁻。由于 Ka × Kb = Kw，酸越弱，其共轭碱越强。Na⁺ 是旁观离子。']
    },
    {
      path: [['Oxidizing agent above the reducing agent', '氧化剂位于还原剂之上'], ['on the reduction table gives a positive', '（在还原电势表中）得到正的'], ['E°cell', 'E°电池'], ['which means the reaction is', '这表示反应是'], ['Spontaneous', '自发的']],
      gaps: { 1: [['on the reduction table gives a negative', '（在还原电势表中）得到负的'], ['on the reduction table always doubles the', '（在还原电势表中）总是使…加倍：']], 2: [['Ksp', 'Ksp'], ['Activation energy', '活化能']], 4: [['Non-spontaneous', '非自发的'], ['At equilibrium', '处于平衡状态的']] },
      question: ['Will copper metal react with a solution of Zn²⁺ ions?', '铜与含 Zn²⁺ 的溶液会反应吗？'],
      explanation: ['No. Zn²⁺ (−0.76 V) is below Cu²⁺/Cu (0.34 V), so E° = −0.76 − 0.34 = −1.10 V. The reverse reaction, zinc metal with Cu²⁺, is spontaneous at +1.10 V.', '不会。Zn²⁺（−0.76 V）位于 Cu²⁺/Cu（0.34 V）之下，E° = −0.76 − 0.34 = −1.10 V。逆反应，即锌与 Cu²⁺ 反应，是自发的，E° = +1.10 V。']
    }
  ],
  physics: [
    {
      path: [velocity, ['rate of change over time gives', '随时间的变化率是'], acceleration],
      gaps: { 2: [displacement, force] },
      question: ['Can a cyclist accelerate at constant speed?', '骑车人保持速率不变时，能有加速度吗？'],
      explanation: ['Yes. Turning changes the direction of velocity. Acceleration measures how velocity changes, not just how speed changes.', '能。转弯时速度方向改变。加速度描述速度的变化，不仅仅是速率的变化。']
    },
    {
      path: [force, divideMass, acceleration],
      gaps: { 1: [multiplyMass, ['divided by time gives', '除以时间得到']] },
      question: ['Why does an empty cart accelerate more than a loaded cart under the same nonzero net force?', '受到相同的非零合力时，为什么空车的加速度比载重车大？'],
      explanation: ['From a = ΣF/m, a smaller mass gives a larger acceleration for the same net force.', '根据 a = ΣF/m，合力相同时，质量越小，加速度越大。']
    },
    {
      path: [force, divideMass, acceleration, ['when constant, multiplied by elapsed time gives', '保持恒定时，乘以时间间隔得到'], ['Change in velocity', '速度变化量']],
      gaps: { 1: [multiplyMass, ['multiplied by time gives', '乘以时间得到']], 2: [velocity, mass], 4: [displacement, force] },
      question: ['A 2 kg cart experiences a constant net force of 6 N east for 4 s. What changes by 12 m/s?', '一辆 2 kg 的小车受到向东 6 N 的恒定合力，持续 4 s。哪个量变化了 12 m/s？'],
      explanation: ['Acceleration is 6/2 = 3 m/s² east. The change in velocity is 3 × 4 = 12 m/s east. Final velocity also depends on the initial velocity.', '加速度为 6/2 = 3 m/s²，向东。速度变化量为 3 × 4 = 12 m/s，向东。末速度还取决于初速度。']
    }
  ]
};

const label = pair => t(...pair);

export function startRebuild(dialog, card, courseId) {
  const rounds = branches[courseId];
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
