import { t } from '../../i18n.js';

// Six skills, each with two exact, terminating answers. Keep the prompt, worked
// substitution and formula together so retries use the same conventions.
export function examQuestions(retry = false) {
  // Rational exponent: a perfect cube raised to 2/3.
  const base = retry ? 27 : 8;
  const root = Math.round(Math.cbrt(base));
  // Radical equation √(x + s) = k, s may be negative.
  const [s, k] = retry ? [-3, 5] : [5, 4];
  const inside = s < 0 ? `x − ${-s}` : `x + ${s}`;
  // Minimum of y = x² − bx + c.
  const [b, c] = retry ? [8, 10] : [6, 5];
  // Discriminant of ax² + bx + c = 0.
  const quad = retry ? { a: 3, b: 4, c: -2, text: '3x² + 4x − 2 = 0' } : { a: 2, b: -3, c: -5, text: '2x² − 3x − 5 = 0' };
  // Cosine law with C = 60°, so 2ab cos C = ab.
  const [sa, sb] = retry ? [8, 15] : [5, 8];
  // Compound interest, compounded annually.
  const [P, rate] = retry ? [2000, 10] : [1000, 5];
  return [
    {
      id: 'rational-exponents', skill: t('Rational exponents'), unit: '',
      formula: 'a^(m/n) = (ⁿ√a)ᵐ', note: t('Take the root first, then the power.'),
      prompt: t('Evaluate {base}^(2/3).', { base }),
      value: root ** 2, work: `(∛${base})² = ${root}²`
    },
    {
      id: 'solve-radical', skill: t('Radical equations'), unit: '',
      formula: t('Isolate the radical, square both sides, check'), note: t('Substitute your answer back to check it.'),
      prompt: t('Solve √({inside}) = {k}.', { inside, k }),
      value: k * k - s, work: `${inside} = ${k * k}`
    },
    {
      id: 'complete-square-form', skill: t('Vertex of a parabola'), unit: '',
      formula: 'x = −b/(2a)', note: t('Find x at the vertex, then substitute to find y.'),
      prompt: t('Find the minimum value of y = x² − {b}x + {c}.', { b, c }),
      value: (b / 2) ** 2 - b * (b / 2) + c, work: `x = ${b / 2}: y = ${b / 2}² − ${b}(${b / 2}) + ${c}`
    },
    {
      id: 'discriminant', skill: t('Discriminant'), unit: '',
      formula: 'b² − 4ac', note: t('Keep the signs of a, b and c.'),
      prompt: t('Find the discriminant of {equation}.', { equation: quad.text }),
      value: quad.b ** 2 - 4 * quad.a * quad.c, work: `(${minus(quad.b)})² − 4(${quad.a})(${minus(quad.c)})`
    },
    {
      id: 'cosine-law', skill: t('Cosine law'), unit: '',
      formula: 'c² = a² + b² − 2ab cos C', note: t('cos 60° = 1/2.'),
      prompt: t('In triangle ABC, a = {a}, b = {b} and C = 60°. Find c.', { a: sa, b: sb }),
      value: Math.sqrt(sa ** 2 + sb ** 2 - sa * sb), work: `c² = ${sa}² + ${sb}² − 2(${sa})(${sb})(1/2) = ${sa ** 2 + sb ** 2 - sa * sb}`
    },
    {
      id: 'compound-interest', skill: t('Compound interest'), unit: '$',
      formula: 'A = P(1 + i)ⁿ', note: t('i is the rate per period as a decimal.'),
      prompt: t('${principal} is invested at {rate}% a year, compounded annually. Find its value after 2 years.', { principal: P, rate }),
      value: P * (100 + rate) ** 2 / 10000, work: `A = ${P}(1 + ${rate / 100})²`
    }
  ];
}

const minus = n => String(n).replace('-', '−');
