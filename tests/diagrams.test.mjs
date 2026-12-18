import test from 'node:test';
import assert from 'node:assert/strict';
import { diagrams, renderDiagram, answerChoices } from '../diagrams.js';
import { formulas, diagramAfter } from '../formulas.js';

const escaped = text => text.replace(/</g, '&lt;').replace(/>/g, '&gt;');
const english = answer => typeof answer === 'string' ? answer : answer[0];

for (const diagram of Object.values(diagrams)) {
  test(`${diagram.id}: every step has one labelled slot and a choosable answer`, () => {
    const svg = renderDiagram(diagram);
    assert.equal(new Set(diagram.steps.map(step => step.id)).size, diagram.steps.length);
    assert.ok(diagram.steps.length <= 9, 'numbered marks run out after 9');
    for (const step of diagram.steps) {
      assert.equal(svg.split(`data-step="${step.id}"`).length, 2, step.id);
      assert.ok(svg.includes(escaped(english(step.answer))), step.id);
      assert.ok(answerChoices(diagram).includes(english(step.answer)), step.id);
      for (const text of [step.prompt, ...(typeof step.answer === 'string' ? [] : [step.answer])]) {
        assert.match(text[1], /\p{Script=Han}|[\[→]/u, `${step.id} Chinese`);
      }
    }
    assert.ok(svg.includes(`id="${diagram.id}-title"`));
    for (const [, ref] of svg.matchAll(/marker-end="url\(#([^)]+)\)"/g)) assert.equal(ref, `${diagram.id}-head`);
  });

  test(`${diagram.id}: the fill-in version hides every answer`, () => {
    const svg = renderDiagram(diagram, { blanks: true });
    for (const step of diagram.steps) {
      assert.ok(!svg.includes(`data-step="${step.id}">${escaped(english(step.answer))}<`), step.id);
    }
    assert.ok(!svg.includes(escaped(diagram.description[0])), 'description gives answers away');
  });
}

test('mole roadmap operations are distinct and agree with the formula sheet', () => {
  const answers = diagrams.roadmap.steps.map(step => step.answer);
  assert.equal(new Set(answers).size, answers.length);
  const gas = formulas.chemistry.find(item => item.id === 'gas-volume');
  assert.ok(gas.formula.includes('22.4 L/mol') && answers.includes('× 22.4 L/mol'));
});

// The beaker numbers must match the kp51 worked example and C₁V₁ = C₂V₂.
test('dilution and mixing answers are arithmetically correct', () => {
  const answer = id => diagrams.solutions.steps.find(step => step.id === id).answer;
  const value = text => Number.parseFloat(text);
  const n = 0.20 * 0.100;
  assert.equal(value(answer('dilute-n')).toFixed(3), n.toFixed(3));
  assert.equal(value(answer('dilute-c')).toFixed(3), (n / 0.200).toFixed(3));
  assert.equal(value(answer('mix-v')), 100 + 100);
  assert.equal(value(answer('mix-na')).toFixed(3), (0.20 * 0.100 / 0.200).toFixed(3));
  assert.equal(value(answer('mix-ca')).toFixed(3), (0.10 * 0.100 / 0.200).toFixed(3));
  assert.equal(value(answer('mix-cl')).toFixed(3), ((0.20 * 0.100 + 2 * 0.10 * 0.100) / 0.200).toFixed(3));
});

test('energy diagram signs match the reaction type', () => {
  const answer = id => diagrams.energy.steps.find(step => step.id === id).answer;
  assert.deepEqual([english(answer('left-type')), answer('left-dh')], ['Exothermic', 'ΔH < 0']);
  assert.deepEqual([english(answer('right-type')), answer('right-dh')], ['Endothermic', 'ΔH > 0']);
});

test('each diagram follows a formula in its own course and appears once', () => {
  const placed = Object.entries(diagramAfter).flatMap(([course, after]) => Object.entries(after).map(([formula, id]) => {
    assert.ok(formulas[course].some(item => item.id === formula), `${course}: ${formula}`);
    assert.ok(id in diagrams, id);
    return id;
  }));
  assert.deepEqual([...placed, 'roadmap'].sort(), Object.keys(diagrams).sort());
});

const physicsAnswer = (diagram, id) => Number.parseFloat(diagrams[diagram].steps.find(step => step.id === id).answer);

// v rises 0 → 6.0 m/s over 3.0 s, then stays at 6.0 m/s for 2.0 s.
test('motion graph slopes and areas are arithmetically correct', () => {
  const answer = id => physicsAnswer('motion', id);
  assert.equal(answer('slope-a'), 6 / 3);
  assert.equal(answer('slope-b'), 0);
  assert.equal(answer('area-a'), 0.5 * 3 * 6);
  assert.equal(answer('area-b'), 2 * 6);
  assert.equal(answer('total'), 0.5 * 3 * 6 + 2 * 6);
});

// Same numbers as the series and parallel cards: 12 V; 2 Ω + 4 Ω; 6 Ω ∥ 3 Ω.
test('circuit answers are arithmetically correct', () => {
  const answer = id => physicsAnswer('circuits', id);
  assert.equal(answer('s-r'), 2 + 4);
  assert.equal(answer('s-i'), 12 / 6);
  assert.equal(answer('s-v1'), 2 * 2);
  assert.equal(answer('s-v2'), 2 * 4);
  assert.equal(answer('p-i1'), 12 / 6);
  assert.equal(answer('p-i2'), 12 / 3);
  assert.equal(answer('p-i'), 12 / 6 + 12 / 3);
  assert.equal(answer('p-r'), 1 / (1 / 6 + 1 / 3));
});

test('ramp components match the formula sheet', () => {
  const answers = diagrams.incline.steps.map(step => step.answer);
  const sheet = formulas.physics.find(item => item.id === 'incline').formula;
  assert.ok(answers.includes('mg sin θ') && sheet.includes('mg sin θ'));
  assert.ok(answers.includes('mg cos θ') && sheet.includes('mg cos θ'));
});
