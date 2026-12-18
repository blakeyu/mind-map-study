import test from 'node:test';
import assert from 'node:assert/strict';
import { chemistry } from '../chemistry.js';
import { formulas, levels } from '../formulas.js';

const items = formulas.chemistry;
const chemistryIds = new Set(chemistry.branches.flatMap(branch => branch.topics.flatMap(topic => topic.keyPoints.map(point => point.id))));
const pairs = ['name', 'symbols', 'use', 'mistake'];

test('every Chemistry formula links to a card and has both languages', () => {
  assert.equal(new Set(items.map(item => item.id)).size, items.length);
  for (const item of items) {
    assert.ok(chemistryIds.has(item.point), `${item.id} → ${item.point}`);
    assert.ok(item.level in levels, item.id);
    assert.match(item.formula, /\S/, item.id);
    for (const key of pairs) {
      const [en, zh] = item[key];
      assert.match(en, /[a-z]/i, `${item.id}.${key} English`);
      assert.match(zh, /\p{Script=Han}|[=×÷]/u, `${item.id}.${key} Chinese`);
    }
  }
});

// Section 1 of docs/chemistry-formulas-review.md: required by BC Chemistry 11.
test('core section covers every formula the BC curriculum requires', () => {
  const core = items.filter(item => item.level === 'core').map(item => item.id);
  for (const id of ['molar-mass', 'moles-mass', 'particles', 'gas-volume', 'mole-ratio', 'limiting',
    'factor-label', 'sig-figs', 'enthalpy', 'heat-moles', 'molarity', 'dilution', 'ion-conc', 'mixing',
    'percent-error', 'uncertainty']) assert.ok(core.includes(id), id);
});

test('formulas beyond Chemistry 11 stay out of the core section', () => {
  const extension = items.filter(item => item.level === 'extension').map(item => item.id);
  for (const id of ['combined-gas', 'ideal-gas', 'calorimetry', 'ph', 'kc', 'hess']) assert.ok(extension.includes(id), id);
});

// Physics: docs/physics-formulas-review.md.
import { physics } from '../physics.js';
const physicsItems = formulas.physics;
const physicsIds = new Set(physics.branches.flatMap(b => b.topics.flatMap(t => t.keyPoints.map(p => p.id))));

test('every Physics formula links to a Physics card and has both languages', () => {
  assert.equal(new Set(physicsItems.map(item => item.id)).size, physicsItems.length);
  for (const item of physicsItems) {
    assert.ok(physicsIds.has(item.point), `${item.id} → ${item.point}`);
    assert.ok(item.level in levels, item.id);
    for (const key of pairs) {
      const [en, zh] = item[key];
      assert.match(en, /[a-z]/i, `${item.id}.${key} English`);
      assert.match(zh, /\p{Script=Han}|[=×÷]/u, `${item.id}.${key} Chinese`);
    }
  }
});

test('Physics core section covers each BC Physics 11 quantitative requirement', () => {
  const core = physicsItems.filter(item => item.level === 'core').map(item => item.id);
  for (const id of ['components', 'resultant', 'slope', 'graph-area', 'acceleration', 'kin-v', 'kin-x', 'kin-vx',
    'free-fall', 'horizontal-launch', 'launch', 'weight', 'newton2', 'friction', 'hooke', 'apparent-weight',
    'incline', 'angled-force', 'system', 'mech-advantage', 'efficiency', 'work', 'kinetic', 'work-energy',
    'conservation', 'power', 'heat', 'thermal-equilibrium', 'ohm', 'series', 'parallel', 'kirchhoff', 'emf',
    'electric-power', 'wave-speed', 'standing-string', 'beats', 'percent-error', 'sig-figs']) assert.ok(core.includes(id), id);
});

test('group headings name the course', () => {
  assert.deepEqual(levels.core(['Physics 11', '物理 11'])[0], ['Core BC Physics 11', 'BC 物理 11 核心公式']);
  assert.ok(!physicsItems.some(item => item.level === 'extension'), 'no Physics formulas beyond the course yet');
});

// Chemistry 12: docs/chemistry12-curriculum-review.md.
import { chemistry12 } from '../chemistry12.js';
const chem12Items = formulas.chemistry12;
const chem12Ids = new Set(chemistry12.branches.flatMap(b => b.topics.flatMap(t => t.keyPoints.map(p => p.id))));

test('every Chemistry 12 formula links to a Chemistry 12 card and has both languages', () => {
  assert.equal(new Set(chem12Items.map(item => item.id)).size, chem12Items.length);
  for (const item of chem12Items) {
    assert.ok(chem12Ids.has(item.point), `${item.id} → ${item.point}`);
    assert.ok(item.level in levels, item.id);
    for (const key of pairs) {
      const [en, zh] = item[key];
      assert.match(en, /[a-z]/i, `${item.id}.${key} English`);
      assert.match(zh, /\p{Script=Han}|[=×÷]/u, `${item.id}.${key} Chinese`);
    }
  }
});

test('Chemistry 12 core section covers each quantitative relationship in the BC curriculum', () => {
  const core = chem12Items.filter(item => item.level === 'core').map(item => item.id);
  for (const id of ['rate', 'pe-diagram', 'keq', 'ice', 'ksp', 'ksp-solubility', 'trial-ksp', 'max-ion', 'kw', 'ph',
    'h3o-from-ph', 'ka', 'kb', 'ka-kb', 'titration', 'indicator', 'redox-ratio', 'cell-voltage', 'min-voltage']) assert.ok(core.includes(id), id);
});
