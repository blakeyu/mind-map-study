import { t } from '../../i18n.js';

// Six skills, each with two exact, terminating answers. Keep the prompt, worked
// substitution and formula together so retries use the same conventions.
export function examQuestions(retry = false) {
  const [m, n] = retry ? [8, 12] : [12, 18];
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const [x1, y1, x2, y2] = retry ? [2, 5, 6, 3] : [1, 2, 4, 11];
  // Sequence: first term, difference and term number.
  const [first, diff, term] = retry ? [50, -3, 15] : [7, 4, 20];
  const listed = [0, 1, 2].map(i => first + i * diff).join(', ');
  // Elimination: the y-terms cancel when the equations are added.
  const [eq1, eq2, sum] = retry ? ['3x + 2y = 16', 'x − 2y = 0', [4, 16]] : ['2x + 3y = 12', '4x − 3y = 6', [6, 18]];
  const hyp = retry ? 18 : 10;
  // Pay in cents: hours, rate and deductions (CPP, EI, income tax).
  const [hours, rate, cpp, ei, tax] = retry ? [35, 20, 3540, 1150, 5810] : [40, 18, 3650, 1180, 6420];
  const money = cents => (cents / 100).toFixed(2);
  return [
    {
      id: 'gcf-lcm', skill: t('Least common multiple'), unit: '',
      formula: t('LCM: every prime factor with its largest exponent'), note: t('Write each number as a product of prime powers first.'),
      prompt: t('Find the least common multiple of {m} and {n}.', { m, n }),
      value: m * n / gcd(m, n), work: `LCM(${m}, ${n}) = ${m} × ${n} / GCF(${m}, ${n}) = ${m * n} / ${gcd(m, n)}`
    },
    {
      id: 'slope', skill: t('Slope'), unit: '',
      formula: 'm = (y₂ − y₁) / (x₂ − x₁)', note: t('Subtract in the same order on the top and bottom.'),
      prompt: t('Find the slope of the line through ({x1}, {y1}) and ({x2}, {y2}). Enter a decimal.', { x1, y1, x2, y2 }),
      value: (y2 - y1) / (x2 - x1), work: `m = (${y2} − ${y1}) / (${x2} − ${x1}) = ${y2 - y1} / ${x2 - x1}`
    },
    {
      id: 'general-term', skill: t('Arithmetic sequence'), unit: '',
      formula: 'tₙ = t₁ + (n − 1)d', note: t('d is the common difference; it can be negative.'),
      prompt: t('Find t{term} of the arithmetic sequence {listed}, …', { term, listed }),
      value: first + (term - 1) * diff, work: `t${term} = ${first} + (${term} − 1)(${String(diff).replace('-', '−')})`
    },
    {
      id: 'elimination', skill: t('Systems of equations'), unit: '',
      formula: t('Add or subtract equations to eliminate a variable'), note: t('Check the solution in both equations.'),
      prompt: t('Solve the system {eq1} and {eq2}. Enter the value of x.', { eq1, eq2 }),
      value: sum[1] / sum[0], work: `${t('Add')}: ${sum[0]}x = ${sum[1]}, x = ${sum[1]} / ${sum[0]}`
    },
    {
      id: 'missing-side', skill: t('Trigonometric ratios'), unit: 'm',
      formula: 'sin θ = opposite / hypotenuse', note: t('Use degree mode. SOH CAH TOA.'),
      prompt: t('A right triangle has a hypotenuse of {hyp} m and an angle of 30°. Find the side opposite the 30° angle.', { hyp }),
      value: hyp / 2, work: `${t('opposite')} = ${hyp} × sin 30° = ${hyp} × 0.5`
    },
    {
      id: 'net-pay', skill: t('Net pay'), unit: '$',
      formula: t('net pay = gross pay − total deductions'), note: t('Gross pay = hours × hourly rate (no overtime here).'),
      prompt: t('You work {hours} hours at ${rate}/h. Deductions: CPP ${cpp}, EI ${ei}, income tax ${tax}. Find your net pay.', { hours, rate, cpp: money(cpp), ei: money(ei), tax: money(tax) }),
      value: (hours * rate * 100 - cpp - ei - tax) / 100, work: `${hours} × $${rate} − ($${money(cpp)} + $${money(ei)} + $${money(tax)}) = $${money(hours * rate * 100)} − $${money(cpp + ei + tax)}`
    }
  ];
}
