import { t } from '../../i18n.js';

// Six skills, each with two exact, terminating answers. Keep the prompt, worked
// substitution and formula together so retries use the same conventions.
export function examQuestions(retry = false) {
  // Geometric sequence: first term, ratio and term number.
  const [first, ratio, term] = retry ? [5, 3, 6] : [3, 2, 8];
  const listed = [0, 1, 2].map(i => first * ratio ** i).join(', ');
  // Infinite series: first term and ratio 1/q.
  const [a, q] = retry ? [27, 3] : [8, 2];
  const series = [0, 1, 2].map(i => a / q ** i).join(' + ');
  // Quotient law: log_b (m / n), where m / n is an exact power of b.
  const [base, m, n] = retry ? [3, 54, 2] : [2, 48, 3];
  // Same base: rewrite both sides as powers of 3 (retry) or 2, then equate the exponents.
  const expo = retry
    ? { equation: '9ˣ⁺¹ = 27ˣ', value: 2, work: '9 = 3², 27 = 3³: 2(x + 1) = 3x' }
    : { equation: '4ˣ = 8ˣ⁻¹', value: 3, work: '4 = 2², 8 = 2³: 2x = 3(x − 1)' };
  // Remainder theorem: P(x) = x³ − 2x² − 5x + 6 divided by x − r.
  const r = retry ? -1 : 2;
  const P = x => x ** 3 - 2 * x ** 2 - 5 * x + 6;
  const divisor = r < 0 ? `x + ${-r}` : `x − ${r}`;
  // Trig equation in degrees on a restricted domain.
  const trig = retry
    ? { equation: '2 cos θ + 1 = 0', value: 'cos θ = −1/2', domain: '0° ≤ θ ≤ 180°', answer: 120, ref: '180° − 60°' }
    : { equation: '2 sin θ − 1 = 0', value: 'sin θ = 1/2', domain: '90° ≤ θ ≤ 180°', answer: 150, ref: '180° − 30°' };
  const log = x => Math.round(Math.log(x) / Math.log(base));
  return [
    {
      id: 'geometric-general-term', skill: t('Geometric sequence'), unit: '',
      formula: 'tₙ = t₁rⁿ⁻¹', note: t('r is the common ratio: divide a term by the one before it.'),
      prompt: t('Find t{term} of the geometric sequence {listed}, …', { term, listed }),
      value: first * ratio ** (term - 1), work: `t${term} = ${first} × ${ratio}^${term - 1}`
    },
    {
      id: 'infinite-series', skill: t('Infinite geometric series'), unit: '',
      formula: 'S∞ = t₁ / (1 − r), −1 < r < 1', note: t('Check that the ratio is between −1 and 1 first.'),
      prompt: t('Find the sum of the infinite geometric series {series} + …', { series }),
      value: a * q / (q - 1), work: `S∞ = ${a} / (1 − 1/${q})`
    },
    {
      id: 'log-laws', skill: t('Laws of logarithms'), unit: '',
      formula: 'log_b M − log_b N = log_b (M/N)', note: t('Combine first, then write the result as a power of the base.'),
      prompt: t('Evaluate log{base} {m} − log{base} {n}.', { base: subscript(base), m, n }),
      value: log(m / n), work: `log${subscript(base)} (${m}/${n}) = log${subscript(base)} ${m / n}`
    },
    {
      id: 'same-base', skill: t('Exponential equations'), unit: '',
      formula: t('If bᵐ = bⁿ, then m = n'), note: t('Write both sides as powers of the same base.'),
      prompt: t('Solve {equation}. Enter the value of x.', { equation: expo.equation }),
      value: expo.value, work: expo.work
    },
    {
      id: 'remainder-theorem', skill: t('Remainder theorem'), unit: '',
      formula: t('The remainder of P(x) ÷ (x − a) is P(a)'), note: t('Dividing by x + 1 means a = −1.'),
      prompt: t('Find the remainder when x³ − 2x² − 5x + 6 is divided by {divisor}.', { divisor }),
      value: P(r), work: `P(${minus(r)}) = ${minus(P(r))}`
    },
    {
      id: 'first-degree-trig', skill: t('Trigonometric equations'), unit: '°',
      formula: t('Reference angle, then the quadrant signs (CAST)'), note: t('Use degree mode. Give the answer in the stated domain.'),
      prompt: t('Solve {equation} for {domain}.', { equation: trig.equation, domain: trig.domain }),
      value: trig.answer, work: `${trig.value}: θ = ${trig.ref}`
    }
  ];
}

const minus = n => String(n).replace('-', '−');
const digits = '₀₁₂₃₄₅₆₇₈₉';
function subscript(n) {
  return String(n).replace(/\d/g, d => digits[d]);
}
