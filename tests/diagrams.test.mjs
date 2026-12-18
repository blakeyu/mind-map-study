import test from 'node:test';
import assert from 'node:assert/strict';
import { renderDiagram, answerChoices } from '../diagrams.js';
import { courses } from '../courses/index.js';

// Diagram ids are also CSS classes and SVG id prefixes, so they are unique across courses.
const diagrams = Object.assign({}, ...courses.map(course => course.diagrams));
const formulas = Object.fromEntries(courses.map(course => [course.id, course.formulas]));
test('diagram ids are unique across courses and match their keys', () => {
  const all = courses.flatMap(course => Object.entries(course.diagrams));
  assert.equal(new Set(all.map(([key]) => key)).size, all.length);
  for (const [key, diagram] of all) assert.equal(diagram.id, key);
});

const escaped = text => text.replace(/</g, '&lt;').replace(/>/g, '&gt;');

for (const diagram of Object.values(diagrams)) {
  test(`${diagram.id}: every step has one labelled slot and a choosable answer`, () => {
    const svg = renderDiagram(diagram);
    assert.equal(new Set(diagram.steps.map(step => step.id)).size, diagram.steps.length);
    assert.ok(diagram.steps.length <= 9, 'numbered marks run out after 9');
    for (const step of diagram.steps) {
      assert.equal(svg.split(`data-step="${step.id}"`).length, 2, step.id);
      assert.ok(svg.includes(escaped(step.answer)), step.id);
      assert.ok(answerChoices(diagram).includes(step.answer), step.id);
      assert.match(step.prompt, /[a-z]/i, `${step.id} prompt`);
    }
    assert.ok(svg.includes(`id="${diagram.id}-title"`));
    for (const [, ref] of svg.matchAll(/marker-end="url\(#([^)]+)\)"/g)) assert.equal(ref, `${diagram.id}-head`);
  });

  test(`${diagram.id}: the fill-in version hides every answer`, () => {
    const svg = renderDiagram(diagram, { blanks: true });
    for (const step of diagram.steps) {
      assert.ok(!svg.includes(`data-step="${step.id}">${escaped(step.answer)}<`), step.id);
    }
    assert.ok(!svg.includes(escaped(diagram.description)), 'description gives answers away');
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
  assert.deepEqual([answer('left-type'), answer('left-dh')], ['Exothermic', 'ΔH < 0']);
  assert.deepEqual([answer('right-type'), answer('right-dh')], ['Endothermic', 'ΔH > 0']);
});

for (const course of courses) {
  test(`${course.id}: each diagram is placed once, at the top or after one of its formulas`, () => {
    const placed = Object.entries(course.diagramAfter ?? {}).map(([formula, id]) => {
      assert.ok(course.formulas.some(item => item.id === formula), formula);
      assert.ok(id in course.diagrams, id);
      return id;
    });
    if (course.diagramTop) placed.push(course.diagramTop);
    assert.deepEqual(placed.sort(), Object.keys(course.diagrams).sort());
  });
}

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

// Chemistry 12. Energy diagram: card pe-diagram (reactants 50, peak 120, products 20) with a catalysed peak of 80 kJ.
test('catalysis diagram energies are arithmetically correct', () => {
  const answer = id => Number.parseFloat(diagrams.catalysis.steps.find(step => step.id === id).answer.replace('−', '-'));
  assert.equal(answer('ea'), 120 - 50);
  assert.equal(answer('dh'), 20 - 50);
  assert.equal(answer('ea-rev'), answer('ea') - answer('dh'));
  assert.equal(answer('ea-cat'), 80 - 50);
});

// Titration: 25.0 mL of 0.10 mol/L CH₃COOH with 0.10 mol/L NaOH, Ka = 1.8 × 10⁻⁵ (cards ka, titration-curves).
test('titration curve labels match the computed curve', async () => {
  const { titrationPH } = await import('../courses/chemistry12/diagrams.js');
  const answer = id => diagrams.titration.steps.find(step => step.id === id).answer;
  assert.equal(titrationPH(0).toFixed(2), answer('start'));
  assert.equal(titrationPH(12.5).toFixed(2), answer('pka'));
  assert.equal((-Math.log10(1.8e-5)).toFixed(2), answer('pka'));
  assert.equal(titrationPH(25).toFixed(2), answer('eq-ph'));
  assert.equal(answer('eq-v'), `${(0.10 * 25.0 / 0.10).toFixed(1)} mL`);
  assert.equal(answer('half'), `${(25.0 / 2).toFixed(1)} mL`);
  assert.ok(titrationPH(25) > 8.2 && titrationPH(25) < 10, 'equivalence pH is inside the phenolphthalein range');
  for (let v = 0.5; v <= 50; v += 0.5) assert.ok(titrationPH(v) >= titrationPH(v - 0.5), `pH rises at ${v} mL`);
});

test('galvanic cell voltage matches the reduction potentials on the card', () => {
  const answer = diagrams.galvanic.steps.find(step => step.id === 'voltage').answer;
  assert.equal(answer, `${(0.34 - -0.76).toFixed(2)} V`);
});

// Math 10: line y = 3x − 1 through (1, 2) and (4, 11); area model (x + 4)(x + 2); triangle 6-8-10.
test('line diagram slope, intercept and parallel line agree with the points', () => {
  const answer = id => diagrams.line.steps.find(step => step.id === id).answer;
  const [run, rise] = [4 - 1, 11 - 2];
  assert.equal(answer('run'), String(run));
  assert.equal(answer('rise'), String(rise));
  assert.equal(answer('slope'), `m = ${rise / run}`);
  assert.equal(answer('intercept'), `b = −${rise / run * 1 - 2}`);
  assert.equal(answer('equation'), `y = ${rise / run}x − ${rise / run * 1 - 2}`);
  assert.equal(answer('perpendicular'), `−1/${rise / run}`);
});

test('area model parts add to the expanded product', () => {
  const answer = id => diagrams.area.steps.find(step => step.id === id).answer;
  assert.deepEqual(['xx', 'x4', 'x2', 'c'].map(answer), ['x²', `${4}x`, `${2}x`, String(4 * 2)]);
  assert.equal(answer('middle'), `${4 + 2}x`);
  assert.equal(answer('product'), `x² + ${4 + 2}x + ${4 * 2}`);
});

test('triangle ratios and angle match a 6-8-10 right triangle', () => {
  const answer = id => diagrams.triangle.steps.find(step => step.id === id).answer;
  assert.equal(Number(answer('c')), Math.hypot(6, 8));
  assert.equal(Number(answer('sin')), 6 / 10);
  assert.equal(Number(answer('cos')), 8 / 10);
  assert.equal(Number(answer('tan')), 6 / 8);
  assert.equal(answer('theta'), `${(Math.atan(6 / 8) * 180 / Math.PI).toFixed(1)}°`);
});

// Pre-calculus 12: unit circle; y = 2ˣ and y = log₂ x; y = 3 sin(2(x − π/4)) + 1.
// Exact values such as −√3/2: an optional sign, an integer or √integer, and an optional denominator.
const value = text => {
  const [, sign, root, number, denominator = '1'] = text.match(/^(−?)(√?)(\d+)(?:\/(\d+))?$/);
  return (sign ? -1 : 1) * (root ? Math.sqrt(number) : Number(number)) / Number(denominator);
};
test('unit circle coordinates are (cos θ, sin θ)', () => {
  const answer = id => diagrams.unitcircle.steps.find(step => step.id === id).answer;
  for (const [id, angle] of [['p30', Math.PI / 6], ['p45', Math.PI / 4], ['p60', Math.PI / 3], ['p90', Math.PI / 2], ['p150', 5 * Math.PI / 6]]) {
    const [x, y] = answer(id).slice(1, -1).split(', ').map(value);
    assert.ok(Math.abs(x - Math.cos(angle)) < 1e-12 && Math.abs(y - Math.sin(angle)) < 1e-12, id);
    assert.ok(Math.abs(x * x + y * y - 1) < 1e-12, `${id} is on x² + y² = 1`);
  }
  assert.equal(answer('ref'), 'π/6', 'π − 5π/6');
});

test('exponential and logarithm diagram swaps coordinates', () => {
  const answer = id => diagrams['exp-log'].steps.find(step => step.id === id).answer;
  assert.equal(2 ** 3, 8);
  assert.equal(answer('image'), '(8, 3)');
  assert.equal(answer('log8'), String(Math.log2(8)));
  assert.equal(answer('yint'), `(0, ${2 ** 0})`);
  assert.equal(answer('xint'), `(${2 ** 0}, 0)`);
});

test('sinusoid features follow from a = 3, b = 2, c = π/4, d = 1', () => {
  const answer = id => diagrams.sinusoid.steps.find(step => step.id === id).answer;
  const [a, b, d] = [3, 2, 1];
  assert.equal(answer('midline'), `y = ${d}`);
  assert.equal(answer('amplitude'), String(a));
  assert.equal(answer('max'), String(d + a));
  assert.equal(answer('min'), `−${a - d}`);
  assert.equal(2 * Math.PI / b, Math.PI);
  // The cycle starts at π/4; the maximum is a quarter period (π/4) later and the cycle ends one period later.
  assert.equal(answer('peak'), 'π/2');
  assert.equal(answer('end'), '5π/4');
  const fn = x => a * Math.sin(b * (x - Math.PI / 4)) + d;
  assert.ok(Math.abs(fn(Math.PI / 2) - 4) < 1e-12 && Math.abs(fn(Math.PI) + 2) < 1e-12);
});

// Physics 12: seesaw 30 kg at 2.0 m, 40 kg; loop r = 10 m, 60 kg at 14 m/s; plates 100 V across 0.25 m.
const g = 9.8;
test('seesaw torques balance and the pivot carries both weights', () => {
  const answer = id => diagrams.beam.steps.find(step => step.id === id).answer;
  const [w1, w2] = [30 * g, 40 * g].map(w => Math.round(w));
  assert.equal(answer('w1'), `${w1} N`);
  assert.equal(answer('w2'), `${w2} N`);
  assert.equal(answer('t1'), `${w1 * 2} N·m`);
  assert.equal(Number(answer('d2').split(' ')[0]), w1 * 2 / w2);
  assert.equal(answer('pivot'), `${w1 + w2} N`);
});

test('loop normal forces follow from N = m(v²/r ± g)', () => {
  const answer = id => diagrams.loop.steps.find(step => step.id === id).answer;
  const [m, v, r] = [60, 14, 10];
  const a = v * v / r;
  assert.equal(answer('accel'), `${a} m/s²`);
  assert.equal(answer('weight'), `${Math.round(m * g)} N`);
  assert.equal(answer('bottom'), `${Math.round(m * (g + a))} N`);
  assert.equal(answer('top'), `${Math.round(m * (a - g))} N`);
  assert.equal(answer('vmin'), `${Math.sqrt(g * r).toFixed(1)} m/s`);
});

test('plates field, force and energy use E = ΔV/d, F = qE and W = qΔV', () => {
  const answer = id => diagrams.plates.steps.find(step => step.id === id).answer;
  const [volts, d, e] = [100, 0.25, 1.6e-19];
  assert.equal(answer('field'), `${volts / d} V/m`);
  assert.equal(answer('mid'), `${volts / 2} V`);
  assert.equal(answer('force'), `${(e * volts / d / 1e-17).toFixed(1)} × 10⁻¹⁷ N`);
  assert.equal(answer('energy'), `${(e * volts / 1e-17).toFixed(1)} × 10⁻¹⁷ J`);
});

// Pre-calculus 11: y = x² − 4x − 5; triangle a = 5, b = 8, C = 60°; terminal arm through P(−3, 4).
test('parabola forms agree with y = x² − 4x − 5', () => {
  const answer = id => diagrams.parabola.steps.find(step => step.id === id).answer;
  const f = x => x * x - 4 * x - 5;
  const p = -(-4) / 2;
  assert.equal(answer('vertex'), `(${p}, −${-f(p)})`);
  assert.equal(answer('axis'), `x = ${p}`);
  assert.equal(answer('range'), `y ≥ −${-f(p)}`);
  assert.equal(answer('yint'), `(0, −${-f(0)})`);
  assert.ok(f(-1) === 0 && f(5) === 0 && answer('zeros') === 'x = −1, x = 5');
  for (const x of [-2, 0, 3, 7]) {
    assert.equal((x - 2) ** 2 - 9, f(x), 'vertex form');
    assert.equal((x - 5) * (x + 1), f(x), 'factored form');
  }
});

test('oblique triangle follows the cosine and sine laws', () => {
  const answer = id => diagrams.oblique.steps.find(step => step.id === id).answer;
  const D = Math.PI / 180;
  const c2 = 5 ** 2 + 8 ** 2 - 2 * 5 * 8 * Math.cos(60 * D);
  assert.equal(Number(answer('csq')), Math.round(c2));
  assert.equal(Number(answer('c')), Math.sqrt(Math.round(c2)));
  const A = Math.asin(5 * Math.sin(60 * D) / 7) / D;
  assert.equal(answer('A'), `${A.toFixed(1)}°`);
  assert.equal(answer('B'), `${(180 - 60 - Number(A.toFixed(1))).toFixed(1)}°`);
});

test('terminal arm through P(−3, 4) gives its ratios and angles', () => {
  const answer = id => diagrams.terminal.steps.find(step => step.id === id).answer;
  const [x, y] = [-3, 4];
  const r = Math.hypot(x, y);
  assert.equal(Number(answer('r')), r);
  assert.equal(answer('sin'), `${y}/${r}`);
  assert.equal(answer('cos'), `−${-x}/${r}`);
  assert.equal(answer('tan'), `−${y}/${-x}`);
  const theta = Math.atan2(y, x) * 180 / Math.PI;
  assert.equal(answer('ref'), `${(180 - theta).toFixed(1)}°`);
  assert.equal(answer('theta'), `${theta.toFixed(1)}°`);
  assert.equal(answer('coterminal'), `−${(360 - theta).toFixed(1)}°`);
});
