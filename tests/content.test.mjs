import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { courses, defaultCourse } from '../courses/index.js';

// Content checks for every registered course (courses/<id>/content.js, format:
// course-format.js). They make adding or editing cards a content task: run npm test.
// Several renderers use innerHTML, so content must be plain text.
const markup = /<[a-z/!]|&[#a-z0-9]+;/i;

const units = course => course.branches;
const topics = course => course.branches.flatMap(unit => unit.topics);
const points = course => topics(course).flatMap(topic => topic.keyPoints);

for (const course of courses) {
  test(`${course.id}: course fields and shared format`, () => {
    assert.deepEqual(Object.keys(course).slice(0, 4), ['id', 'course', 'progressKey', 'branches']);
    assert.match(course.id, /^[a-z0-9]+$/, 'course id is used in URLs and storage');
    for (const unit of units(course)) assert.deepEqual(Object.keys(unit), ['id', 'icon', 'title', 'topics'], unit.id);
    for (const topic of topics(course)) assert.deepEqual(Object.keys(topic), ['id', 'title', 'keyPoints'], topic.id);
    for (const point of points(course)) assert.deepEqual(Object.keys(point), ['id', 'title', 'answer'], point.id);
  });

  test(`${course.id}: IDs are unique and every unit, topic and card has text`, () => {
    const items = [...units(course), ...topics(course), ...points(course)];
    const ids = items.map(item => item.id);
    assert.equal(new Set(ids).size, ids.length, 'duplicate ID');
    for (const item of items) {
      assert.match(item.id, /^[a-z0-9-]+$/, item.id);
      assert.ok(item.title.trim() && item.title === item.title.trim(), `${item.id} title`);
    }
    for (const unit of units(course)) assert.ok(unit.icon && unit.topics.length, unit.id);
    for (const topic of topics(course)) assert.ok(topic.keyPoints.length, topic.id);
    for (const point of points(course)) {
      assert.ok(point.answer.trim().length > 40, `${point.id} answer`);
    }
  });

  test(`${course.id}: content is plain text`, () => {
    for (const item of [...units(course), ...topics(course), ...points(course)]) {
      for (const text of [item.title, item.answer].filter(Boolean)) {
        assert.doesNotMatch(text, markup, item.id);
      }
    }
  });
}

// Saved progress is keyed by point ID. Adding cards is fine; removing or renaming
// one of these would orphan students' saved ratings. Never reuse an ID for a new concept.
const savedIds = {
  chemistry: ['kp1', 'kp2', 'kp3', 'kp4', 'kp5', 'kp6', 'kp7', 'kp8', 'kp9', 'kp10', 'kp11', 'kp12', 'kp13', 'kp14',
    'kp15', 'kp16', 'kp17', 'kp18', 'kp19', 'kp20', 'kp21', 'kp22', 'kp23', 'kp24', 'kp25', 'kp26', 'kp27', 'kp28',
    'kp29', 'kp30', 'kp31', 'kp32', 'kp33', 'kp34', 'kp35', 'kp36', 'kp37', 'kp38', 'kp39', 'kp40', 'kp41', 'kp42',
    'kp43', 'kp44', 'kp45', 'kp46', 'kp47', 'kp48', 'kp49', 'kp50', 'kp51', 'kp52'],
  chemistry12: [
    'rate-measure', 'rate-factors', 'heterogeneous', 'rate-control', 'collision-theory', 'ke-distribution',
    'pe-diagram', 'energy-change', 'mechanism', 'rate-step', 'catalyst', 'catalyst-uses', 'reversible',
    'equilibrium-conditions', 'enthalpy-entropy', 'shift-concentration', 'shift-temperature', 'shift-pressure',
    'shift-catalyst', 'haber', 'keq-expression', 'keq-meaning', 'ice', 'keq-temperature', 'saturated',
    'ksp-expression', 'ksp-from-solubility', 'solubility-from-ksp', 'trial-ksp', 'max-concentration', 'common-ion',
    'remove-ions', 'bronsted', 'amphiprotic', 'strength', 'acid-table', 'kw', 'ph', 'strong-ph', 'ka', 'ka-from-ph',
    'kb', 'equivalence', 'titration-calc', 'titration-curves', 'indicator', 'hydrolysis', 'salt-ph', 'buffer',
    'oxides', 'oxidation-number', 'agents', 'balancing-redox', 'spontaneous', 'redox-titration', 'cell-parts',
    'cell-voltage', 'batteries', 'corrosion', 'electrolysis', 'min-voltage', 'refining'],
  math10: [
    'exponent-laws', 'zero-negative', 'order-operations', 'variable-bases', 'prime-factorization', 'factor-pairs',
    'gcf-lcm', 'roots-from-primes', 'distributive', 'binomial-product', 'area-model', 'trinomial-product',
    'special-products', 'common-factor', 'trinomial', 'difference-squares', 'factor-strategy', 'relation-function',
    'vertical-line', 'function-notation', 'domain-range', 'situational-domain', 'graph-story', 'slope', 'slope-types',
    'rate-of-change', 'parallel-perpendicular', 'slope-intercept', 'point-slope', 'general-form',
    'horizontal-vertical', 'line-two-points', 'representations', 'common-difference', 'general-term', 'term-number',
    'sequence-linear', 'series', 'system-meaning', 'graphing', 'substitution', 'elimination', 'inspection', 'tickets',
    'compare-plans', 'pythagorean', 'trig-ratios', 'similar-triangles', 'missing-side', 'missing-angle',
    'elevation-depression', 'indirect-measurement', 'calculator-mode', 'income-types', 'gross-pay', 'commission',
    'deductions', 'net-pay', 'tax-brackets'],
  precalc11: [
    'number-sets', 'repeating-decimals', 'exponent-laws', 'negative-exponents', 'rational-exponents',
    'power-evaluation', 'variable-bases', 'simplify-radicals', 'order-irrationals', 'add-radicals',
    'multiply-radicals', 'rationalize', 'radical-restrictions', 'solve-radical', 'extraneous-radical',
    'graph-radical', 'common-factor', 'simple-trinomial', 'general-trinomial', 'difference-squares',
    'quadratic-form', 'non-permissible', 'simplify-rational', 'multiply-rational', 'add-rational', 'solve-rational',
    'extraneous-rational', 'rational-problems', 'parabola-features', 'quadratic-notation', 'quadratic-forms',
    'second-differences', 'vertex-form', 'stretch-reflect', 'complete-square-form', 'optimization',
    'solve-factoring', 'square-root-method', 'complete-square-solve', 'quadratic-formula', 'discriminant',
    'roots-zeros', 'choose-method', 'quadratic-problems', 'solve-linear-inequality', 'interval-notation',
    'context-restrictions', 'sign-analysis', 'solve-quadratic-inequality', 'graph-inequality',
    'angle-standard-position', 'reference-angle', 'coterminal-angles', 'terminal-arm', 'quadrant-signs',
    'special-angles', 'quadrantal-angles', 'trig-equation', 'sine-law', 'cosine-law', 'ambiguous-case',
    'indirect-measurement', 'compound-interest', 'compounding-frequency', 'doubling-time', 'regular-investments',
    'loan-payments', 'buy-lease'],
  precalc12: [
    'parent-functions', 'translations', 'stretches', 'reflections', 'combined-transformations', 'inverse',
    'inverse-graph', 'absolute-value', 'reciprocal-graph', 'composition', 'exponential-function',
    'exponential-transformations', 'base-e', 'same-base', 'different-base', 'growth-decay', 'compound-interest',
    'common-ratio', 'geometric-general-term', 'sequence-exponential', 'geometric-series', 'infinite-series',
    'sigma-notation', 'series-applications', 'log-definition', 'common-natural', 'log-laws', 'change-of-base',
    'log-function-graph', 'log-transformations', 'log-equations', 'doubling-time', 'log-scales',
    'polynomial-division', 'remainder-theorem', 'factor-theorem', 'end-behaviour', 'zeros-multiplicity',
    'turning-points', 'polynomial-equations', 'sketch-polynomial', 'rational-function', 'vertical-asymptote',
    'horizontal-asymptote', 'point-discontinuity', 'rational-intercepts', 'rational-transform', 'radians',
    'standard-position', 'unit-circle-point', 'special-angles', 'signs-quadrants', 'reciprocal-ratios',
    'sine-cosine-graphs', 'sinusoidal-transformations', 'tangent-graph', 'sinusoidal-model', 'first-degree-trig',
    'general-solution', 'second-degree-trig', 'calculator-trig', 'basic-identities', 'sum-difference',
    'double-angle', 'prove-identity', 'identity-equations'],
  physics12: [
    'frames-of-reference', 'relative-velocity', 'river-crossing', 'postulates', 'time-dilation',
    'length-contraction', 'relativistic-mass', 'translational-equilibrium', 'tension-ropes', 'torque',
    'rotational-equilibrium', 'centre-of-gravity', 'supported-beam', 'traditional-technologies', 'uniform-circular',
    'centripetal-acceleration', 'centripetal-force', 'flat-curve', 'vertical-circle', 'loop-top', 'over-hill',
    'universal-gravitation', 'gravitational-field', 'field-altitude', 'satellite-motion', 'gravitational-pe',
    'orbit-change', 'escape-velocity', 'coulomb-law', 'electric-field', 'forces-2d', 'parallel-plates',
    'electric-pe', 'electric-potential', 'potential-difference', 'accelerating-charges', 'charge-orbit',
    'magnetic-field', 'wire-field', 'solenoid', 'force-on-charge', 'circular-path', 'force-on-wire',
    'right-hand-rules', 'magnetic-flux', 'faraday-law', 'lenz-law', 'moving-rod', 'dc-motor', 'back-emf',
    'generator', 'transformer', 'momentum', 'impulse', 'force-time-graph', 'conservation-momentum',
    'collision-types', 'collisions-1d', 'collisions-2d', 'ballistic-pendulum', 'linearize', 'best-fit-slope',
    'interpolate', 'area-under-curve'],
  physics: ['direction', 'components', 'resultant', 'slope', 'estimate', 'area', 'error', 'uniform', 'acceleration',
    'kinematics', 'vertical', 'horizontal', 'angled', 'inertia', 'net', 'pairs', 'normal', 'friction', 'spring', 'weight',
    'elevator', 'equilibrium-force', 'incline', 'angled-pull', 'machines', 'wedge', 'two-carts', 'work', 'kinetic',
    'potential', 'conservation', 'power', 'heat', 'thermal', 'efficiency', 'current', 'voltage', 'emf', 'ohm', 'series',
    'parallel', 'electric-power', 'wave-types', 'period', 'wavefront', 'wave-speed', 'reflection', 'refraction',
    'superposition', 'medium', 'pitch', 'doppler', 'nodes', 'harmonics', 'driving']
};

test('saved card IDs are never removed or renamed', () => {
  for (const course of courses) {
    assert.ok(savedIds[course.id], `${course.id}: add its shipped card IDs to savedIds`);
    const current = new Set(points(course).map(point => point.id));
    for (const id of savedIds[course.id]) assert.ok(current.has(id), `${course.id}: ${id} is missing`);
  }
});

// Shipped courses keep their URL id and storage key; a new course needs new, unique ones.
const shippedKeys = { chemistry: 'chem11-progress', chemistry12: 'chem12-progress', physics: 'physics11-progress', math10: 'math10-progress', precalc12: 'precalc12-progress', physics12: 'physics12-progress', precalc11: 'precalc11-progress' };
test('courses keep their storage keys', () => {
  for (const [id, key] of Object.entries(shippedKeys)) assert.equal(courses.find(course => course.id === id)?.progressKey, key, id);
  assert.equal(new Set(courses.map(course => course.id)).size, courses.length, 'course ids are unique');
  assert.equal(new Set(courses.map(course => course.progressKey)).size, courses.length, 'progress keys are unique');
  for (const course of courses) assert.match(course.progressKey, /-progress$/, course.id);
  assert.equal(defaultCourse.id, 'chemistry', 'the URL without ?course= keeps opening Chemistry 11');
});

// The count tables in README.md, README.zh-CN.md and AGENTS.md must match the data.
// The Chinese README labels its total row (he ji), written as escapes to keep the code free of Chinese.
const zhTotal = '\u5408\u8ba1';
test('documented unit, topic and card counts match the course files', () => {
  const read = file => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
  const counts = course => [units(course).length, topics(course).length, points(course).length].join(' | ');
  const total = [0, 1, 2].map(i => courses.reduce((sum, course) => sum + Number(counts(course).split(' | ')[i]), 0));
  const url = course => course === defaultCourse ? '/' : `/?course=${course.id}`;
  const docs = {
    'README.md': [...courses.map(course => `| ${course.course} | ${counts(course)} |`), `| **Total** | **${total.join('** | **')}** |`],
    'README.zh-CN.md': [...courses.map(course => `| ${course.locales['zh-Hans'].course} | ${counts(course)} |`), `| **${zhTotal}** | **${total.join('** | **')}** |`],
    'AGENTS.md': [...courses.map(course => `| ${course.course} | \`${url(course)}\` | ${counts(course)} |`), `| **Total** | | **${total.join('** | **')}** |`]
  };
  for (const [file, rows] of Object.entries(docs)) {
    const text = read(file);
    for (const row of rows) assert.ok(text.includes(row), `${file} should contain ${row}`);
  }
});

// Map connections (courses/<id>/links.js, Chemistry 11 today) must point at real cards.
for (const course of courses.filter(course => course.links)) {
  test(`${course.id}: concept links use existing card IDs`, () => {
    const { concepts, links } = course.links;
    const ids = new Set(points(course).map(point => point.id));
    for (const id of Object.keys(concepts)) assert.ok(ids.has(id), `concept ${id}`);
    for (const link of links) {
      assert.ok(ids.has(link.a) && ids.has(link.b), `${link.a} → ${link.b}`);
      assert.ok(link.a in concepts && link.b in concepts, `${link.a} → ${link.b} needs both concept labels`);
    }
  });
}
