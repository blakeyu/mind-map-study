import test from 'node:test';
import assert from 'node:assert/strict';
import { courses } from '../courses/index.js';
import { levels } from '../formulas.js';

const byId = Object.fromEntries(courses.map(course => [course.id, course]));
const fields = ['name', 'symbols', 'use', 'mistake'];
const ids = level => course => course.formulas.filter(item => item.level === level).map(item => item.id);
const core = ids('core');

for (const course of courses) {
  const pointIds = new Set(course.branches.flatMap(branch => branch.topics.flatMap(topic => topic.keyPoints.map(point => point.id))));
  test(`${course.id}: every formula links to one of its cards and has text`, () => {
    assert.ok(course.formulas.length, 'a formula sheet');
    assert.equal(new Set(course.formulas.map(item => item.id)).size, course.formulas.length);
    for (const item of course.formulas) {
      assert.ok(pointIds.has(item.point), `${item.id} → ${item.point}`);
      assert.ok(item.level in levels, item.id);
      assert.match(item.formula, /\S/, item.id);
      for (const key of fields) assert.match(item[key], /[a-z]/i, `${item.id}.${key} English`);
    }
  });
}

// The core level holds the formulas each curriculum names (see the course's review in docs/).
// A new course needs its list here, taken from its curriculum review.
const curriculumCore = {
  // docs/chemistry-formulas-review.md, section 1.
  chemistry: ['molar-mass', 'moles-mass', 'particles', 'gas-volume', 'mole-ratio', 'limiting',
    'factor-label', 'sig-figs', 'enthalpy', 'heat-moles', 'molarity', 'dilution', 'ion-conc', 'mixing',
    'percent-error', 'uncertainty'],
  // docs/chemistry12-curriculum-review.md.
  chemistry12: ['rate', 'pe-diagram', 'keq', 'ice', 'ksp', 'ksp-solubility', 'trial-ksp', 'max-ion', 'kw', 'ph',
    'h3o-from-ph', 'ka', 'kb', 'ka-kb', 'titration', 'indicator', 'redox-ratio', 'cell-voltage', 'min-voltage'],
  // docs/physics-formulas-review.md.
  physics: ['components', 'resultant', 'slope', 'graph-area', 'acceleration', 'kin-v', 'kin-x', 'kin-vx',
    'free-fall', 'horizontal-launch', 'launch', 'weight', 'newton2', 'friction', 'hooke', 'apparent-weight',
    'incline', 'angled-force', 'system', 'mech-advantage', 'efficiency', 'work', 'kinetic', 'work-energy',
    'conservation', 'power', 'heat', 'thermal-equilibrium', 'ohm', 'series', 'parallel', 'kirchhoff', 'emf',
    'electric-power', 'wave-speed', 'standing-string', 'beats', 'percent-error', 'sig-figs'],
  // docs/math10-curriculum-review.md.
  math10: ['exponent-laws', 'zero-negative', 'gcf-lcm', 'distributive', 'binomial', 'common-factor', 'trinomial',
    'difference-squares', 'function-notation', 'slope', 'slope-intercept', 'point-slope', 'general-form',
    'parallel-perpendicular', 'horizontal-vertical', 'general-term', 'pythagorean', 'trig-ratios', 'inverse-trig',
    'gross-pay', 'net-pay'],
  // docs/precalc11-curriculum-review.md.
  precalc11: ['exponent-laws', 'negative-exponent', 'rational-exponent', 'simplify-radical', 'radical-product',
    'rationalize', 'radical-domain', 'radical-equation', 'common-factor', 'trinomial', 'difference-squares',
    'non-permissible', 'rational-multiply', 'rational-add', 'rational-equation', 'standard-form', 'vertex-form',
    'factored-form', 'completing-square', 'quadratic-formula', 'discriminant', 'interval-notation', 'sign-analysis',
    'reference-angle', 'coterminal', 'terminal-ratios', 'cast', 'special-triangles', 'sine-law', 'cosine-law',
    'ambiguous-case', 'compound-interest'],
  // docs/precalc12-curriculum-review.md.
  precalc12: ['transformation', 'reflection', 'inverse', 'exponential', 'base-e', 'growth', 'geometric-term',
    'geometric-sum', 'infinite-sum', 'sigma', 'log-definition', 'log-laws', 'change-base', 'common-natural',
    'log-function', 'remainder', 'factor-theorem', 'end-behaviour', 'multiplicity', 'rational-asymptotes', 'hole',
    'radian', 'coterminal', 'unit-circle', 'special-values', 'sinusoidal', 'tangent', 'general-solution',
    'pythagorean-identity', 'quotient-identity', 'sum-difference', 'double-angle', 'reciprocal-ratios'],
  // docs/physics12-curriculum-review.md.
  physics12: ['relative-velocity', 'lorentz', 'time-dilation', 'length-contraction', 'relativistic-mass',
    'translational', 'torque', 'rotational', 'centripetal-acceleration', 'centripetal-force', 'apparent-weight',
    'gravitation', 'gravitational-field', 'gravitational-pe', 'orbital-speed', 'escape-velocity', 'coulomb',
    'electric-field', 'plates-field', 'electric-pe', 'electric-potential', 'work-charge', 'force-charge', 'force-wire',
    'wire-field', 'solenoid', 'flux', 'faraday', 'motional-emf', 'transformer', 'impulse', 'conservation', 'elastic',
    'ballistic', 'slope', 'linearize', 'graph-area']
};

test('every course lists the formulas its curriculum requires', () => {
  assert.deepEqual(Object.keys(curriculumCore).sort(), courses.map(course => course.id).sort());
});

for (const [id, required] of Object.entries(curriculumCore)) {
  test(`${id}: core section covers every formula the curriculum requires`, () => {
    const found = core(byId[id]);
    for (const formula of required) assert.ok(found.includes(formula), formula);
  });
}

test('formulas beyond Chemistry 11 stay out of the core section', () => {
  const extension = ids('extension')(byId.chemistry);
  for (const id of ['combined-gas', 'ideal-gas', 'calorimetry', 'ph', 'kc', 'hess']) assert.ok(extension.includes(id), id);
});

test('arithmetic series is support level: the Math 10 curriculum lists it as an extension', () => {
  assert.equal(byId.math10.formulas.find(item => item.id === 'series').level, 'support');
});

test('group headings name the course and its region', () => {
  assert.deepEqual(levels.core('Physics 11', 'BC'), ['Core BC Physics 11', 'Named in the BC Physics 11 curriculum.']);
  for (const course of courses) {
    assert.match(course.sheetName, /\S/, course.id);
    assert.match(course.region.code, /^[A-Z]{2,}$/, course.id);
  }
  assert.ok(!byId.physics.formulas.some(item => item.level === 'extension'), 'no Physics formulas beyond the course yet');
});
