import test from 'node:test';
import assert from 'node:assert/strict';
import { explanations } from '../course-zh.js';
import { formulas, levels } from '../formulas.js';

const items = formulas.chemistry;
const pairs = ['name', 'symbols', 'use', 'mistake'];

test('every Chemistry formula links to a card and has both languages', () => {
  assert.equal(new Set(items.map(item => item.id)).size, items.length);
  for (const item of items) {
    assert.ok(item.point in explanations, `${item.id} → ${item.point}`);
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
