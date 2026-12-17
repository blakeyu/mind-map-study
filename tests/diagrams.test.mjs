import test from 'node:test';
import assert from 'node:assert/strict';
import { moleRoadmap, roadmapSteps } from '../diagrams.js';
import { formulas } from '../formulas.js';

const escaped = text => text.replace(/</g, '&lt;').replace(/>/g, '&gt;');

test('mole roadmap shows every operation once and has a unique answer per arrow', () => {
  const answers = roadmapSteps.map(step => step.answer);
  assert.equal(new Set(answers).size, answers.length);
  const svg = moleRoadmap();
  for (const step of roadmapSteps) assert.equal(svg.split(`data-step="${step.id}"`).length, 2, step.id);
  for (const answer of answers) assert.ok(svg.includes(escaped(answer)), answer);
});

test('the fill-in roadmap hides every answer', () => {
  const svg = moleRoadmap({ blanks: true });
  for (const { answer } of roadmapSteps) assert.ok(!svg.includes(`>${escaped(answer)}<`), answer);
  assert.ok(!svg.includes('Mass to moles: divide by M'), 'description gives answers away');
});

test('roadmap operations agree with the formula sheet', () => {
  const ids = formulas.chemistry.map(item => item.id);
  for (const id of ['moles-mass', 'particles', 'gas-volume', 'molarity', 'mole-ratio']) assert.ok(ids.includes(id), id);
  const gas = formulas.chemistry.find(item => item.id === 'gas-volume');
  assert.ok(gas.formula.includes('22.4 L/mol') && roadmapSteps.some(step => step.answer.includes('22.4 L/mol')));
});
