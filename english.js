import { t } from './i18n.js';

// One vocabulary cue per recall card. A hint translates a term, not the answer.
export const vocabulary = {
  chemistry: {
    kp1: ['Mixture', '混合物'],
    kp2: ['Compound', '化合物'],
    kp3: ['Physical property', '物理性质'],
    kp4: ['Chemical change', '化学变化'],
    kp5: ['Atomic model', '原子模型'],
    kp6: ['Subatomic particle', '亚原子粒子'],
    kp7: ['Isotope', '同位素'],
    kp8: ['Electron configuration', '电子排布'],
    kp9: ['Valence electron', '价电子'],
    kp10: ['Period', '周期'],
    kp11: ['Shielding effect', '屏蔽效应'],
    kp12: ['Ionic bond', '离子键'],
    kp13: ['Covalent bond', '共价键'],
    kp14: ['Delocalized electron', '离域电子'],
    kp15: ['Lewis structure', '路易斯结构'],
    kp16: ['Intermolecular force', '分子间作用力'],
    kp17: ['Molar mass', '摩尔质量'],
    kp18: ['Amount of substance', '物质的量'],
    kp19: ['Empirical formula', '实验式'],
    kp20: ['Coefficient', '化学计量系数'],
    kp21: ['Mole ratio', '摩尔比'],
    kp22: ['Limiting reactant', '限量反应物'],
    kp23: ['Solubility', '溶解度'],
    kp24: ['Dilution', '稀释'],
    kp25: ['Solution stoichiometry', '溶液中的化学计量'],
    kp26: ['Solubility rules', '溶解性规律'],
    kp27: ['Precipitate', '沉淀物'],
    kp28: ['Kinetic molecular theory', '气体分子运动论'],
    kp29: ['Constant pressure', '恒压'],
    kp30: ['Ideal gas law', '理想气体方程'],
    kp31: ['Partial pressure', '分压'],
    kp32: ['Combustion', '燃烧'],
    kp33: ['Double displacement', '复分解反应'],
    kp34: ['Oxidation', '氧化'],
    kp35: ['Exothermic reaction', '放热反应'],
    kp36: ['Enthalpy', '焓'],
    kp37: ['Calorimetry', '量热法'],
    kp38: ['Carbon chain', '碳链'],
    kp39: ['Alkane', '烷烃'],
    kp40: ['Structural isomer', '构造异构体'],
    kp41: ['Alkyne', '炔烃'],
    kp42: ['Functional group', '官能团'],
    kp43: ['Addition reaction', '加成反应'],
    kp44: ['Proton donor', '质子供体'],
    kp45: ['Strong acid', '强酸'],
    kp46: ['Dynamic equilibrium', '动态平衡'],
    kp47: ['Polymer', '聚合物'],
    kp48: ['Dispersion force', '色散力'],
    kp49: ['Significant figures', '有效数字'],
    kp50: ['Thermochemical equation', '热化学方程式'],
    kp51: ['Dissociation equation', '电离方程式'],
    kp52: ['Percent error', '百分误差']
  },
  physics: {
    direction: ['Vector', '矢量'],
    components: ['Vector component', '矢量分量'],
    resultant: ['Resultant vector', '合矢量'],
    slope: ['Slope', '斜率'],
    estimate: ['Extrapolation', '外推'],
    area: ['Signed area', '有向面积'],
    error: ['Percent error', '百分误差'],
    uniform: ['Constant velocity', '恒定速度'],
    acceleration: ['Acceleration', '加速度'],
    kinematics: ['Kinematics', '运动学'],
    vertical: ['Vertical displacement', '竖直位移'],
    horizontal: ['Horizontal velocity', '水平速度'],
    angled: ['Projectile motion', '抛体运动'],
    inertia: ['Inertia', '惯性'],
    net: ['Net force', '合力'],
    pairs: ['Reaction force', '反作用力'],
    normal: ['Normal force', '支持力'],
    friction: ['Static friction', '静摩擦力'],
    spring: ['Spring constant', '弹簧劲度系数'],
    weight: ['Weight', '重力'],
    elevator: ['Apparent weight', '视重'],
    'equilibrium-force': ['Tension', '绳的拉力'],
    incline: ['Inclined plane', '斜面'],
    'angled-pull': ['Pulling force', '拉力'],
    machines: ['Mechanical advantage', '机械利益'],
    wedge: ['Wedge', '楔子'],
    'two-carts': ['External force', '外力'],
    work: ['Work', '功'],
    kinetic: ['Kinetic energy', '动能'],
    potential: ['Potential energy', '势能'],
    conservation: ['Conservation of energy', '能量守恒'],
    power: ['Power', '功率'],
    heat: ['Specific heat capacity', '比热容'],
    thermal: ['Thermal equilibrium', '热平衡'],
    efficiency: ['Efficiency', '效率'],
    current: ['Electric current', '电流'],
    voltage: ['Potential difference', '电势差'],
    emf: ['Electromotive force', '电动势'],
    ohm: ['Resistance', '电阻'],
    series: ['Series circuit', '串联电路'],
    parallel: ['Parallel circuit', '并联电路'],
    'electric-power': ['Electrical power', '电功率'],
    'wave-types': ['Transverse wave', '横波'],
    period: ['Frequency', '频率'],
    wavefront: ['Wavefront', '波前'],
    'wave-speed': ['Wavelength', '波长'],
    reflection: ['Reflection', '反射'],
    refraction: ['Diffraction', '衍射'],
    superposition: ['Interference', '干涉'],
    medium: ['Echo', '回声'],
    pitch: ['Pitch', '音调'],
    doppler: ['Doppler effect', '多普勒效应'],
    nodes: ['Antinode', '波腹'],
    harmonics: ['Harmonic', '谐波'],
    driving: ['Resonance', '共振']
  }
};

export function termPair(courseId, point) {
  const [en, zh] = vocabulary[courseId][point.id];
  return `<div class="term-pair"><strong lang="en">${en}</strong><span lang="zh-Hans">${zh}</span></div>`;
}

// No rating or scheduling callbacks: speaking in English is not graded recall.
export function startEnglish(dialog, card, courseId, topic, allowHints) {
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
      if (hinted.length) find('#without-hints').onclick = () => startEnglish(dialog, card, courseId, { ...topic, keyPoints: hinted }, false);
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
      actions.insertAdjacentHTML('beforebegin', termPair(courseId, point));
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
