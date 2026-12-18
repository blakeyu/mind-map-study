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
      id: 'gcf-lcm', skill: t('Least common multiple', '最小公倍数'), unit: '',
      formula: t('LCM: every prime factor with its largest exponent', '最小公倍数：取所有质因数的最大指数'), note: t('Write each number as a product of prime powers first.', '先把每个数写成质数幂的乘积。'),
      prompt: t(`Find the least common multiple of ${m} and ${n}.`, `求 ${m} 和 ${n} 的最小公倍数。`),
      value: m * n / gcd(m, n), work: `LCM(${m}, ${n}) = ${m} × ${n} / GCF(${m}, ${n}) = ${m * n} / ${gcd(m, n)}`
    },
    {
      id: 'slope', skill: t('Slope', '斜率'), unit: '',
      formula: 'm = (y₂ − y₁) / (x₂ − x₁)', note: t('Subtract in the same order on the top and bottom.', '分子和分母按相同顺序相减。'),
      prompt: t(`Find the slope of the line through (${x1}, ${y1}) and (${x2}, ${y2}). Enter a decimal.`, `求经过 (${x1}, ${y1}) 和 (${x2}, ${y2}) 的直线的斜率。请填写小数。`),
      value: (y2 - y1) / (x2 - x1), work: `m = (${y2} − ${y1}) / (${x2} − ${x1}) = ${y2 - y1} / ${x2 - x1}`
    },
    {
      id: 'general-term', skill: t('Arithmetic sequence', '等差数列'), unit: '',
      formula: 'tₙ = t₁ + (n − 1)d', note: t('d is the common difference; it can be negative.', 'd 为公差，可以是负数。'),
      prompt: t(`Find t${term} of the arithmetic sequence ${listed}, …`, `求等差数列 ${listed}, … 的第 ${term} 项 t${term}。`),
      value: first + (term - 1) * diff, work: `t${term} = ${first} + (${term} − 1)(${String(diff).replace('-', '−')})`
    },
    {
      id: 'elimination', skill: t('Systems of equations', '方程组'), unit: '',
      formula: t('Add or subtract equations to eliminate a variable', '把方程相加或相减，消去一个未知数'), note: t('Check the solution in both equations.', '把解代入两个方程检验。'),
      prompt: t(`Solve the system ${eq1} and ${eq2}. Enter the value of x.`, `解方程组 ${eq1} 与 ${eq2}。请填写 x 的值。`),
      value: sum[1] / sum[0], work: `${t('Add', '相加')}: ${sum[0]}x = ${sum[1]}, x = ${sum[1]} / ${sum[0]}`
    },
    {
      id: 'missing-side', skill: t('Trigonometric ratios', '三角比'), unit: 'm',
      formula: 'sin θ = opposite / hypotenuse', note: t('Use degree mode. SOH CAH TOA.', '使用角度模式。SOH CAH TOA。'),
      prompt: t(`A right triangle has a hypotenuse of ${hyp} m and an angle of 30°. Find the side opposite the 30° angle.`, `一个直角三角形的斜边长 ${hyp} m，有一个角为 30°。求 30° 角所对的边。`),
      value: hyp / 2, work: `${t('opposite', '对边')} = ${hyp} × sin 30° = ${hyp} × 0.5`
    },
    {
      id: 'net-pay', skill: t('Net pay', '税后收入'), unit: '$',
      formula: t('net pay = gross pay − total deductions', '税后收入 = 税前收入 − 扣款总额'), note: t('Gross pay = hours × hourly rate (no overtime here).', '税前收入 = 小时数 × 时薪（本题没有加班）。'),
      prompt: t(`You work ${hours} hours at $${rate}/h. Deductions: CPP $${money(cpp)}, EI $${money(ei)}, income tax $${money(tax)}. Find your net pay.`, `你按每小时 ${rate} 加元工作 ${hours} 小时。扣款：CPP ${money(cpp)} 加元，EI ${money(ei)} 加元，所得税 ${money(tax)} 加元。求税后收入。`),
      value: (hours * rate * 100 - cpp - ei - tax) / 100, work: `${hours} × $${rate} − ($${money(cpp)} + $${money(ei)} + $${money(tax)}) = $${money(hours * rate * 100)} − $${money(cpp + ei + tax)}`
    }
  ];
}
