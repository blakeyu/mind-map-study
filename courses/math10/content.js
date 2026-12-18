// BC Foundations of Mathematics and Pre-calculus 10:
// https://curriculum.gov.bc.ca/curriculum/mathematics/10/foundations-of-mathematics-and-pre-calculus
// Coverage: docs/math10-curriculum-review.md. Keep IDs stable: progress is stored by point ID.
// Payroll amounts and tax rates in the finance cards are examples, not current CRA values.
import { unit, topic, point } from '../../course-format.js';

export const math10 = {
  id: 'math10', course: 'Math 10', zh: '十年级数学', progressKey: 'math10-progress',
  branches: [
    unit('powers', '🔢', 'Powers & Prime Factors', '幂与质因数', [
      topic('exponents', 'Exponent Laws', '指数运算法则', [
        point('exponent-laws', 'What are the exponent laws?', '指数运算法则有哪些？',
          'With the same base: multiply by adding exponents, divide by subtracting them, and raise a power to a power by multiplying them. A power of a product applies to each factor. x³ · x⁴ = x⁷, x⁸ ÷ x² = x⁶, (x³)² = x⁶ and (2x)³ = 8x³. The laws need the same base: 2³ · 3² cannot be combined.',
          '底数相同时：相乘则指数相加，相除则指数相减，幂的乘方则指数相乘。积的乘方要对每个因数分别乘方。x³ · x⁴ = x⁷，x⁸ ÷ x² = x⁶，(x³)² = x⁶，(2x)³ = 8x³。这些法则要求底数相同：2³ · 3² 不能合并。'),
        point('zero-negative', 'Zero and negative exponents', '零指数与负指数',
          'Any nonzero base to the power 0 is 1: 5⁰ = 1. A negative exponent means the reciprocal: a⁻ⁿ = 1 / aⁿ. So 2⁻³ = 1/8 and (2/3)⁻² = (3/2)² = 9/4. A negative exponent does not make the number negative.',
          '任何非零数的 0 次幂都等于 1：5⁰ = 1。负指数表示倒数：a⁻ⁿ = 1 / aⁿ。所以 2⁻³ = 1/8，(2/3)⁻² = (3/2)² = 9/4。负指数并不会使数变成负数。'),
        point('order-operations', 'Powers and the order of operations', '幂与运算顺序',
          'Evaluate brackets first, then powers, then multiplication and division, then addition and subtraction. 2 + 3 × 2³ = 2 + 3 × 8 = 26. Watch the base: −3² = −(3²) = −9, but (−3)² = 9.',
          '先算括号，再算乘方，然后乘除，最后加减。2 + 3 × 2³ = 2 + 3 × 8 = 26。注意底数：−3² = −(3²) = −9，而 (−3)² = 9。'),
        point('variable-bases', 'Simplify powers with variable bases', '化简含字母底数的幂',
          'Apply the laws to coefficients and to each variable separately, then write the answer with positive exponents. (3x²y⁻¹)² · x⁻³ = 9x⁴y⁻² · x⁻³ = 9xy⁻² = 9x / y².',
          '对系数和每个字母分别使用运算法则，最后把结果写成正指数形式。(3x²y⁻¹)² · x⁻³ = 9x⁴y⁻² · x⁻³ = 9xy⁻² = 9x / y²。')
      ]),
      topic('primes', 'Prime Factorization', '质因数分解', [
        point('prime-factorization', 'Write a prime factorization', '如何写出质因数分解',
          'Split the number into factors until every branch ends in a prime (a factor tree), then write repeated primes as powers. 360 = 36 × 10 = 2 × 2 × 3 × 3 × 2 × 5 = 2³ × 3² × 5. Every whole number greater than 1 has exactly one prime factorization.',
          '把数不断拆成因数，直到每个分支都是质数（因数树），再把重复的质数写成幂。360 = 36 × 10 = 2 × 2 × 3 × 3 × 2 × 5 = 2³ × 3² × 5。每个大于 1 的整数都只有一种质因数分解。'),
        point('factor-pairs', 'Find all the factors of a number', '找出一个数的所有因数',
          'List factor pairs, starting from 1 and stopping when the pairs meet. 36: 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6, so 36 has 9 factors. A perfect square has an odd number of factors because one pair repeats.',
          '从 1 开始列出因数对，直到两个因数相遇为止。36：1 × 36、2 × 18、3 × 12、4 × 9、6 × 6，所以 36 有 9 个因数。完全平方数的因数个数是奇数，因为有一对因数相同。'),
        point('gcf-lcm', 'GCF and LCM from prime factors', '用质因数求最大公因数和最小公倍数',
          'Write both prime factorizations. The GCF uses each common prime with its smallest exponent; the LCM uses every prime with its largest exponent. 72 = 2³ × 3² and 120 = 2³ × 3 × 5: GCF = 2³ × 3 = 24 and LCM = 2³ × 3² × 5 = 360.',
          '写出两个数的质因数分解。最大公因数取每个公共质因数的最小指数；最小公倍数取所有质因数的最大指数。72 = 2³ × 3²，120 = 2³ × 3 × 5：最大公因数 = 2³ × 3 = 24，最小公倍数 = 2³ × 3² × 5 = 360。'),
        point('roots-from-primes', 'Square and cube roots from prime factors', '用质因数求平方根和立方根',
          'A number is a perfect square when every exponent in its prime factorization is even, and a perfect cube when every exponent is a multiple of 3. Halve or divide the exponents by 3 to take the root. 144 = 2⁴ × 3², so √144 = 2² × 3 = 12. 1728 = 2⁶ × 3³, so ∛1728 = 2² × 3 = 12.',
          '质因数分解中所有指数都是偶数时，这个数是完全平方数；所有指数都是 3 的倍数时，是完全立方数。把指数除以 2 或 3 即可开方。144 = 2⁴ × 3²，所以 √144 = 2² × 3 = 12。1728 = 2⁶ × 3³，所以 ∛1728 = 2² × 3 = 12。')
      ])
    ]),
    unit('polynomials', '🧩', 'Polynomials', '多项式', [
      topic('multiplying', 'Multiplying Polynomials', '多项式乘法', [
        point('distributive', 'Multiply a monomial by a polynomial', '单项式乘多项式',
          'Use the distributive property: multiply the monomial by every term. 3x(2x − 5) = 6x² − 15x. −2a(a² − 4a + 1) = −2a³ + 8a² − 2a. Keep track of each sign.',
          '用分配律：用单项式乘多项式的每一项。3x(2x − 5) = 6x² − 15x。−2a(a² − 4a + 1) = −2a³ + 8a² − 2a。注意每一项的符号。'),
        point('binomial-product', 'Multiply two binomials', '两个二项式相乘',
          'Multiply each term of the first binomial by each term of the second, then collect like terms. (x + 3)(x − 5) = x² − 5x + 3x − 15 = x² − 2x − 15. Two binomials give four products before collecting.',
          '用第一个二项式的每一项乘第二个二项式的每一项，再合并同类项。(x + 3)(x − 5) = x² − 5x + 3x − 15 = x² − 2x − 15。两个二项式相乘，合并前有四个乘积。'),
        point('area-model', 'The area model for multiplying binomials', '二项式乘法的面积模型',
          'Draw a rectangle with side lengths x + 4 and x + 2 and split it into four parts: x², 4x, 2x and 8. The total area is the product: (x + 4)(x + 2) = x² + 6x + 8. Algebra tiles show the same idea.',
          '画一个边长为 x + 4 和 x + 2 的长方形，把它分成四部分：x²、4x、2x 和 8。总面积就是乘积：(x + 4)(x + 2) = x² + 6x + 8。代数片也表示同样的思路。'),
        point('trinomial-product', 'Multiply a binomial by a trinomial', '二项式乘三项式',
          'Distribute each term of the binomial over all three terms, giving six products. (x + 2)(x² − 3x + 4) = x³ − 3x² + 4x + 2x² − 6x + 8 = x³ − x² − 2x + 8. Line up like terms before adding.',
          '用二项式的每一项分别乘三项式的三项，共得六个乘积。(x + 2)(x² − 3x + 4) = x³ − 3x² + 4x + 2x² − 6x + 8 = x³ − x² − 2x + 8。相加前先把同类项对齐。'),
        point('special-products', 'Squares of binomials and conjugates', '二项式的平方与共轭相乘',
          '(a + b)² = a² + 2ab + b², so (x + 5)² = x² + 10x + 25, not x² + 25. (a − b)(a + b) = a² − b², so (x − 7)(x + 7) = x² − 49: the middle terms cancel.',
          '(a + b)² = a² + 2ab + b²，所以 (x + 5)² = x² + 10x + 25，而不是 x² + 25。(a − b)(a + b) = a² − b²，所以 (x − 7)(x + 7) = x² − 49：中间项互相抵消。')
      ]),
      topic('factoring', 'Factoring', '因式分解', [
        point('common-factor', 'Factor out the greatest common factor', '提取最大公因式',
          'Find the GCF of the coefficients and the lowest power of each shared variable, then divide every term by it. 6x³ − 9x² = 3x²(2x − 3). Always look for a common factor first.',
          '找出各项系数的最大公因数和公共字母的最低次幂，再用它去除每一项。6x³ − 9x² = 3x²(2x − 3)。因式分解时，总是先找公因式。'),
        point('trinomial', 'Factor x² + bx + c', '分解 x² + bx + c',
          'Find two integers that multiply to c and add to b. x² + 7x + 12: 3 × 4 = 12 and 3 + 4 = 7, so (x + 3)(x + 4). x² − x − 20: −5 × 4 = −20 and −5 + 4 = −1, so (x − 5)(x + 4).',
          '找两个整数，使它们的积为 c、和为 b。x² + 7x + 12：3 × 4 = 12，3 + 4 = 7，所以等于 (x + 3)(x + 4)。x² − x − 20：−5 × 4 = −20，−5 + 4 = −1，所以等于 (x − 5)(x + 4)。'),
        point('difference-squares', 'Factor a difference of squares', '分解平方差',
          'a² − b² = (a − b)(a + b). x² − 49 = (x − 7)(x + 7) and 4x² − 25 = (2x − 5)(2x + 5). A sum of squares such as x² + 49 does not factor over the integers.',
          'a² − b² = (a − b)(a + b)。x² − 49 = (x − 7)(x + 7)，4x² − 25 = (2x − 5)(2x + 5)。平方和（例如 x² + 49）在整数范围内不能分解。'),
        point('factor-strategy', 'A strategy for factoring', '因式分解的步骤',
          'First take out a common factor, then look for a pattern: a difference of squares or a trinomial. Check by multiplying back. 2x² − 18 = 2(x² − 9) = 2(x − 3)(x + 3). Factoring is the reverse of multiplying.',
          '先提取公因式，再找规律：平方差或三项式。最后乘回去检验。2x² − 18 = 2(x² − 9) = 2(x − 3)(x + 3)。因式分解是乘法的逆运算。')
      ])
    ]),
    unit('functions', '📈', 'Relations & Functions', '关系与函数', [
      topic('relations', 'Relations & Functions', '关系与函数', [
        point('relation-function', 'What makes a relation a function?', '什么样的关系是函数？',
          'A relation pairs inputs with outputs. It is a function when every input has exactly one output. {(1, 2), (2, 3), (3, 2)} is a function, because outputs may repeat. {(1, 2), (2, 3), (1, 4)} is not, because the input 1 has two outputs.',
          '关系把输入和输出配对。如果每个输入只对应一个输出，这个关系就是函数。{(1, 2), (2, 3), (3, 2)} 是函数，因为输出可以重复。{(1, 2), (2, 3), (1, 4)} 不是函数，因为输入 1 有两个输出。'),
        point('vertical-line', 'The vertical line test', '竖线检验',
          'A graph shows a function when no vertical line crosses it more than once. A line that is not vertical and a parabola opening up pass the test. A circle and a vertical line fail, because one x-value has two or more y-values.',
          '如果任何竖直线与图像的交点都不超过一个，图像就表示函数。非竖直的直线和开口向上的抛物线都能通过检验。圆和竖直线不能通过，因为一个 x 值对应两个或更多 y 值。'),
        point('function-notation', 'Function notation', '函数记号',
          'f(x) names the output for input x; it does not mean f times x. For f(x) = 3x − 2, f(4) = 3(4) − 2 = 10. To solve f(x) = 7, set 3x − 2 = 7, so x = 3. The point (4, 10) is on the graph of f.',
          'f(x) 表示输入为 x 时的输出，并不是 f 乘以 x。若 f(x) = 3x − 2，则 f(4) = 3(4) − 2 = 10。解 f(x) = 7，即 3x − 2 = 7，所以 x = 3。点 (4, 10) 在 f 的图像上。')
      ]),
      topic('graphs', 'Domain, Range & Graphs', '定义域、值域与图像', [
        point('domain-range', 'Domain and range', '定义域与值域',
          'The domain is the set of possible inputs (x-values); the range is the set of possible outputs (y-values). For a segment from (−2, 1) to (5, 8): domain {x | −2 ≤ x ≤ 5, x ∈ ℝ}, range {y | 1 ≤ y ≤ 8, y ∈ ℝ}. Use an arrow or ℝ when the graph continues.',
          '定义域是所有可能的输入（x 值），值域是所有可能的输出（y 值）。从 (−2, 1) 到 (5, 8) 的线段：定义域 {x | −2 ≤ x ≤ 5, x ∈ ℝ}，值域 {y | 1 ≤ y ≤ 8, y ∈ ℝ}。图像无限延伸时用箭头或 ℝ 表示。'),
        point('situational-domain', 'Domain and range in a situation', '实际情境中的定义域与值域',
          'The context limits the values. Tickets cost $12 each and a hall seats 300: n tickets cost C = 12n, with domain n = 0, 1, 2, …, 300 and range 0, 12, 24, …, 3600 dollars. The data are discrete, so plot points rather than a solid line.',
          '实际情境会限制取值。每张票 12 加元，礼堂有 300 个座位：n 张票的费用 C = 12n，定义域为 n = 0, 1, 2, …, 300，值域为 0, 12, 24, …, 3600 加元。数据是离散的，所以画点而不是实线。'),
        point('graph-story', 'Connect a graph to its story', '把图像与情境联系起来',
          'The independent variable goes on the horizontal axis and the dependent variable on the vertical axis. On a distance–time graph of a bike ride, a steeper segment means faster riding, a flat segment means stopped, and a falling segment means heading back toward the start.',
          '自变量放在横轴，因变量放在纵轴。在骑车的距离–时间图上，线段越陡表示骑得越快，水平线段表示停下，下降的线段表示往回骑向起点。')
      ])
    ]),
    unit('linear', '📏', 'Linear Functions', '线性函数', [
      topic('slope-rate', 'Slope', '斜率', [
        point('slope', 'Calculate the slope of a line', '计算直线的斜率',
          'Slope m = rise / run = (y₂ − y₁) / (x₂ − x₁). Through (1, 2) and (4, 11): m = (11 − 2) / (4 − 1) = 9 / 3 = 3. Subtract in the same order on the top and bottom.',
          '斜率 m = 竖直变化 / 水平变化 = (y₂ − y₁) / (x₂ − x₁)。经过 (1, 2) 和 (4, 11)：m = (11 − 2) / (4 − 1) = 9 / 3 = 3。分子和分母要按相同顺序相减。'),
        point('slope-types', 'Positive, negative, zero and undefined slope', '正斜率、负斜率、零斜率与斜率不存在',
          'Reading left to right, a line with positive slope rises and one with negative slope falls. A horizontal line has slope 0. A vertical line has undefined slope, because the run is 0 and division by 0 is undefined.',
          '从左往右看，正斜率的直线上升，负斜率的直线下降。水平线的斜率为 0。竖直线的斜率不存在，因为水平变化为 0，而除以 0 没有意义。'),
        point('rate-of-change', 'Slope as a rate of change', '斜率表示变化率',
          'In context, slope is a rate with units. A plumber charges $60 plus $45 per hour: C = 45h + 60. The slope 45 means $45 per hour; the vertical intercept 60 is the fixed charge. A constant rate of change is what makes a relation linear.',
          '在实际情境中，斜率是带单位的变化率。水管工收费 60 加元加每小时 45 加元：C = 45h + 60。斜率 45 表示每小时 45 加元；纵截距 60 是固定收费。变化率不变，正是线性关系的特征。'),
        point('parallel-perpendicular', 'Parallel and perpendicular slopes', '平行线与垂直线的斜率',
          'Parallel lines have equal slopes. Perpendicular lines have slopes that are negative reciprocals, so their product is −1. A line perpendicular to one with slope 2/3 has slope −3/2. A horizontal line and a vertical line are also perpendicular.',
          '平行线的斜率相等。垂直线的斜率互为负倒数，乘积为 −1。与斜率为 2/3 的直线垂直的直线，斜率为 −3/2。水平线和竖直线也互相垂直。')
      ]),
      topic('lines', 'Equations of Lines', '直线方程', [
        point('slope-intercept', 'Slope-intercept form', '斜截式',
          'y = mx + b, where m is the slope and b is the y-intercept. For y = −2x + 5, start at (0, 5) and go down 2 for every 1 to the right. Use this form to graph quickly or to read the slope and intercept.',
          'y = mx + b，其中 m 是斜率，b 是 y 轴截距。对于 y = −2x + 5，从 (0, 5) 出发，每向右 1 就向下 2。用这种形式可以快速画图，或直接读出斜率和截距。'),
        point('point-slope', 'Point-slope form', '点斜式',
          'y − y₁ = m(x − x₁) uses a slope and any point on the line. Through (2, −1) with slope 3: y + 1 = 3(x − 2), which simplifies to y = 3x − 7. Watch the signs when a coordinate is negative.',
          'y − y₁ = m(x − x₁) 使用斜率和直线上任意一点。经过 (2, −1)、斜率为 3：y + 1 = 3(x − 2)，化简为 y = 3x − 7。坐标为负数时注意符号。'),
        point('general-form', 'General form', '一般式',
          'Ax + By + C = 0, with integers and A ≥ 0. Slope = −A / B. Set y = 0 for the x-intercept and x = 0 for the y-intercept. For 2x + 3y − 12 = 0: x-intercept 6, y-intercept 4, slope −2/3.',
          'Ax + By + C = 0，系数为整数且 A ≥ 0。斜率 = −A / B。令 y = 0 求 x 轴截距，令 x = 0 求 y 轴截距。对于 2x + 3y − 12 = 0：x 轴截距为 6，y 轴截距为 4，斜率为 −2/3。'),
        point('horizontal-vertical', 'Horizontal and vertical lines', '水平线与竖直线',
          'A horizontal line has equation y = k: every point has the same y-value and the slope is 0. A vertical line has equation x = k: every point has the same x-value, the slope is undefined and it is not a function. y = 4 and x = −3 meet at (−3, 4).',
          '水平线的方程为 y = k：每个点的 y 值相同，斜率为 0。竖直线的方程为 x = k：每个点的 x 值相同，斜率不存在，它不是函数。y = 4 与 x = −3 相交于 (−3, 4)。'),
        point('line-two-points', 'Find a line through two points', '求经过两点的直线',
          'Find the slope first, then substitute one point to find b. Through (1, 2) and (4, 11): m = 3, then 2 = 3(1) + b, so b = −1 and y = 3x − 1. Check with the other point: 3(4) − 1 = 11.',
          '先求斜率，再代入一个点求 b。经过 (1, 2) 和 (4, 11)：m = 3，由 2 = 3(1) + b 得 b = −1，所以 y = 3x − 1。用另一个点检验：3(4) − 1 = 11。'),
        point('representations', 'Tables, graphs and equations', '表格、图像与方程',
          'In a table with equal steps in x, a linear relation has constant first differences in y. x: 0, 1, 2, 3 and y: 5, 8, 11, 14 change by 3 each time, so m = 3 and the starting value is 5: y = 3x + 5. On a graph the points lie on a straight line.',
          '在 x 等间隔的表格中，线性关系的 y 值一阶差相同。x：0、1、2、3，y：5、8、11、14，每次增加 3，所以 m = 3，起始值为 5：y = 3x + 5。在图像上这些点在同一条直线上。')
      ])
    ]),
    unit('sequences', '🔁', 'Arithmetic Sequences', '等差数列', [
      topic('arithmetic', 'Arithmetic Sequences', '等差数列', [
        point('common-difference', 'Common difference and first term', '公差与首项',
          'An arithmetic sequence adds the same number each time: the common difference d. In 7, 11, 15, 19, …, the first term t₁ = 7 and d = 4. In 20, 17, 14, …, d = −3, so the sequence decreases. Find d by subtracting any term from the next one.',
          '等差数列每次加上相同的数，这个数叫公差 d。在 7, 11, 15, 19, … 中，首项 t₁ = 7，d = 4。在 20, 17, 14, … 中，d = −3，所以数列递减。用任一项的后一项减去该项即可求 d。'),
        point('general-term', 'The general term', '通项公式',
          'tₙ = t₁ + (n − 1)d gives any term directly. For 7, 11, 15, …: t₂₀ = 7 + (20 − 1)(4) = 7 + 76 = 83. Use n − 1 because the first term has had no differences added yet.',
          'tₙ = t₁ + (n − 1)d 可直接求出任意一项。对于 7, 11, 15, …：t₂₀ = 7 + (20 − 1)(4) = 7 + 76 = 83。之所以用 n − 1，是因为首项还没有加上公差。'),
        point('term-number', 'Which term has a given value?', '某个值是第几项？',
          'Substitute the value for tₙ and solve for n. In 7, 11, 15, …, is 151 a term? 151 = 7 + (n − 1)(4), so n − 1 = 36 and n = 37. If n is not a whole number, the value is not in the sequence.',
          '把这个值代入 tₙ，解出 n。在 7, 11, 15, … 中，151 是其中一项吗？151 = 7 + (n − 1)(4)，所以 n − 1 = 36，n = 37。如果 n 不是正整数，这个值就不在数列中。'),
        point('sequence-linear', 'Arithmetic sequences as linear functions', '等差数列与线性函数',
          'Simplify the general term: tₙ = 7 + (n − 1)4 = 4n + 3. This is a linear function of n with slope d = 4. The domain is the natural numbers, so the graph is a set of separate points on a line, not a solid line.',
          '化简通项：tₙ = 7 + (n − 1)4 = 4n + 3。这是关于 n 的线性函数，斜率为 d = 4。定义域是正整数，所以图像是一条直线上的一组离散点，而不是实线。'),
        point('series', 'Arithmetic series (extension)', '等差数列求和（拓展）',
          'A series adds the terms. Sₙ = n(t₁ + tₙ) / 2: pair the first and last terms, which have the same sum as every other pair. For the first 20 terms of 7, 11, 15, …: S₂₀ = 20(7 + 83) / 2 = 900. The curriculum lists series as an extension.',
          '数列各项之和叫级数。Sₙ = n(t₁ + tₙ) / 2：首项与末项配对，每一对的和都相同。7, 11, 15, … 的前 20 项之和：S₂₀ = 20(7 + 83) / 2 = 900。课程把求和列为拓展内容。')
      ])
    ]),
    unit('systems', '✖️', 'Systems of Linear Equations', '二元一次方程组', [
      topic('solving', 'Solving Systems', '解方程组', [
        point('system-meaning', 'What is the solution of a system?', '方程组的解是什么？',
          'The solution is the ordered pair that makes both equations true: the point where the lines intersect. Lines that cross have one solution. Parallel lines have none. Two equations for the same line have infinitely many solutions.',
          '方程组的解是同时满足两个方程的有序数对，也就是两条直线的交点。相交的直线有一个解。平行线无解。两个方程表示同一条直线时，有无数个解。'),
        point('graphing', 'Solve by graphing', '图像法',
          'Graph both lines and read the intersection. y = x + 1 and y = −2x + 7 meet at (2, 3). Check: 3 = 2 + 1 and 3 = −4 + 7. Graphing shows the meaning clearly but may give only an estimate when the solution is not on grid lines.',
          '画出两条直线，读出交点。y = x + 1 与 y = −2x + 7 相交于 (2, 3)。检验：3 = 2 + 1，3 = −4 + 7。图像法意义直观，但如果交点不在格点上，只能得到估计值。'),
        point('substitution', 'Solve by substitution', '代入法',
          'Solve one equation for a variable and substitute into the other. y = 2x − 1 and 3x + y = 9: 3x + (2x − 1) = 9, so 5x = 10, x = 2 and y = 3. Substitution works best when a variable is already isolated.',
          '用一个方程表示出某个未知数，代入另一个方程。y = 2x − 1 与 3x + y = 9：3x + (2x − 1) = 9，所以 5x = 10，x = 2，y = 3。当某个未知数已经单独表示出来时，代入法最方便。'),
        point('elimination', 'Solve by elimination', '消元法',
          'Add or subtract the equations so one variable cancels, multiplying first if needed. 2x + 3y = 12 and 4x − 3y = 6: adding gives 6x = 18, so x = 3, then 6 + 3y = 12 and y = 2.',
          '把两个方程相加或相减，消去一个未知数，必要时先乘以某个数。2x + 3y = 12 与 4x − 3y = 6：相加得 6x = 18，所以 x = 3，再由 6 + 3y = 12 得 y = 2。'),
        point('inspection', 'Solve by inspection and check', '观察法与检验',
          'Some systems can be solved by reasoning about the numbers. x + y = 10 and x − y = 2: two numbers with sum 10 and difference 2 are 6 and 4. Always check a solution in both original equations.',
          '有些方程组可以通过分析数字直接得出解。x + y = 10 与 x − y = 2：和为 10、差为 2 的两个数是 6 和 4。一定要把解代入两个原方程检验。')
      ]),
      topic('contexts', 'Systems in Context', '实际问题中的方程组', [
        point('tickets', 'Write a system from a word problem', '根据应用题列方程组',
          'Define a variable for each unknown, then write one equation for each fact. 50 tickets were sold for $480; adult tickets cost $12 and student tickets $8. a + s = 50 and 12a + 8s = 480. Substituting s = 50 − a gives 4a = 80, so 20 adult and 30 student tickets.',
          '为每个未知量设一个未知数，每个条件列一个方程。售出 50 张票，共 480 加元；成人票 12 加元，学生票 8 加元。a + s = 50，12a + 8s = 480。代入 s = 50 − a 得 4a = 80，所以有 20 张成人票、30 张学生票。'),
        point('compare-plans', 'Compare two options with a system', '用方程组比较两种方案',
          'Plan A costs $20 plus $0.10 per minute; Plan B costs $35 plus $0.05 per minute. 20 + 0.10m = 35 + 0.05m gives m = 300: both cost $50. Below 300 minutes Plan A is cheaper; above it, Plan B. The intersection is the break-even point.',
          '方案 A 每月 20 加元加每分钟 0.10 加元；方案 B 每月 35 加元加每分钟 0.05 加元。由 20 + 0.10m = 35 + 0.05m 得 m = 300：两者都是 50 加元。少于 300 分钟时方案 A 便宜，多于 300 分钟时方案 B 便宜。交点就是收支平衡点。')
      ])
    ]),
    unit('trigonometry', '📐', 'Right-Triangle Trigonometry', '直角三角形与三角比', [
      topic('ratios', 'Primary Trigonometric Ratios', '基本三角比', [
        point('pythagorean', 'The Pythagorean theorem', '勾股定理',
          'In a right triangle a² + b² = c², where c is the hypotenuse, the side opposite the right angle. Legs 6 and 8: c = √(36 + 64) = 10. Hypotenuse 13 and leg 5: the other leg is √(169 − 25) = 12. It works only for right triangles.',
          '在直角三角形中 a² + b² = c²，其中 c 是斜边，即直角所对的边。两条直角边为 6 和 8：c = √(36 + 64) = 10。斜边 13、一条直角边 5：另一条直角边为 √(169 − 25) = 12。勾股定理只适用于直角三角形。'),
        point('trig-ratios', 'Sine, cosine and tangent', '正弦、余弦与正切',
          'For an acute angle θ in a right triangle: sin θ = opposite / hypotenuse, cos θ = adjacent / hypotenuse and tan θ = opposite / adjacent (SOH CAH TOA). With opposite 6, adjacent 8 and hypotenuse 10: sin θ = 0.6, cos θ = 0.8, tan θ = 0.75. Opposite and adjacent depend on which angle you use.',
          '对于直角三角形中的锐角 θ：sin θ = 对边 / 斜边，cos θ = 邻边 / 斜边，tan θ = 对边 / 邻边（英文口诀 SOH CAH TOA）。对边 6、邻边 8、斜边 10 时：sin θ = 0.6，cos θ = 0.8，tan θ = 0.75。对边和邻边取决于你所用的角。'),
        point('similar-triangles', 'Why the ratios work', '三角比为什么成立',
          'All right triangles with the same acute angle are similar, so the ratio of any two sides is the same no matter how big the triangle is. That proportional reasoning is why tan 45° = 1 for every right isosceles triangle, and why we can measure heights we cannot reach.',
          '锐角相同的所有直角三角形都相似，所以无论三角形多大，任意两边之比都相同。正是这种比例推理，使得所有等腰直角三角形都有 tan 45° = 1，也使我们能测量够不到的高度。'),
        point('missing-side', 'Find a missing side', '求未知边',
          'Choose the ratio that links the known side, the unknown side and the angle. Hypotenuse 10 and angle 30°: opposite = 10 sin 30° = 5. Adjacent 12 and angle 40°: opposite = 12 tan 40° ≈ 10.1. If the unknown is in the denominator, rearrange: x = 9 / cos 25°.',
          '选择把已知边、未知边和角联系起来的三角比。斜边 10、角 30°：对边 = 10 sin 30° = 5。邻边 12、角 40°：对边 = 12 tan 40° ≈ 10.1。如果未知数在分母，要先变形：x = 9 / cos 25°。'),
        point('missing-angle', 'Find a missing angle', '求未知角',
          'Use an inverse ratio. Opposite 5 and hypotenuse 10: θ = sin⁻¹(5/10) = 30°. Opposite 8 and adjacent 6: θ = tan⁻¹(8/6) ≈ 53.1°. The two acute angles of a right triangle add to 90°, so the other angle is about 36.9°.',
          '用反三角比。对边 5、斜边 10：θ = sin⁻¹(5/10) = 30°。对边 8、邻边 6：θ = tan⁻¹(8/6) ≈ 53.1°。直角三角形的两个锐角之和为 90°，所以另一个角约为 36.9°。')
      ]),
      topic('measurement', 'Indirect Measurement', '间接测量', [
        point('elevation-depression', 'Angles of elevation and depression', '仰角与俯角',
          'An angle of elevation is measured up from the horizontal; an angle of depression is measured down from the horizontal. They are equal as alternate angles. A tree 20 m away has a 35° angle of elevation to its top: height = 20 tan 35° ≈ 14.0 m.',
          '仰角是从水平线向上量的角，俯角是从水平线向下量的角。它们作为内错角相等。站在离树 20 m 处看树顶的仰角为 35°：树高 = 20 tan 35° ≈ 14.0 m。'),
        point('indirect-measurement', 'Solve a measurement problem', '解决测量问题',
          'Sketch the situation, mark the right angle, label known values and the unknown, then choose a ratio. A 6.0 m ladder leans at 75° to the ground: it reaches 6.0 sin 75° ≈ 5.8 m up the wall. Check that the answer is shorter than the hypotenuse.',
          '先画图，标出直角，标注已知量和未知量，再选择三角比。一架 6.0 m 长的梯子与地面成 75°：它靠在墙上的高度为 6.0 sin 75° ≈ 5.8 m。检查答案是否比斜边短。'),
        point('calculator-mode', 'Calculator tips for trigonometry', '用计算器做三角计算的注意事项',
          'Set the calculator to degree mode: in radian mode sin 30 gives −0.988 instead of 0.5. Keep full calculator values and round only the final answer. Use the inverse keys (sin⁻¹, cos⁻¹, tan⁻¹) to find an angle from a ratio.',
          '把计算器设为角度（DEG）模式：在弧度模式下，sin 30 得到 −0.988，而不是 0.5。中间步骤保留计算器的完整数值，只对最终答案取近似值。由比值求角时，用反函数键（sin⁻¹、cos⁻¹、tan⁻¹）。')
      ])
    ]),
    unit('finance', '💵', 'Financial Literacy', '理财素养', [
      topic('pay', 'Gross & Net Pay', '税前与税后收入', [
        point('income-types', 'Types of income', '收入的类型',
          'An hourly wage pays for each hour worked; a salary is a fixed amount per year, paid in equal parts; commission is a percentage of sales; piecework pays per item made; tips are extra payments from customers. Self-employed people invoice for their work and pay their own deductions.',
          '时薪按工作小时付酬；年薪是每年固定的金额，分期平均发放；佣金是销售额的一个百分比；计件工资按完成的件数付酬；小费是顾客额外给的钱。自雇人士为自己的工作开具账单，并自己缴纳各项扣款。'),
        point('gross-pay', 'Gross pay with overtime', '含加班的税前收入',
          'Gross pay is total earnings before deductions. Under BC employment standards, overtime is usually paid at 1.5 times the regular rate after 8 hours in a day or 40 hours in a week. 44 hours in a week at $18/h: 40 × $18 + 4 × $27 = $720 + $108 = $828.',
          '税前收入是扣款前的全部收入。按照卑诗省就业标准，一天超过 8 小时或一周超过 40 小时的部分，通常按正常工资的 1.5 倍支付加班费。一周工作 44 小时、时薪 18 加元：40 × 18 + 4 × 27 = 720 + 108 = 828 加元。'),
        point('commission', 'Salary plus commission', '底薪加佣金',
          'Commission = rate × sales. A salesperson earns $400 a week plus 5% of sales. With $6000 in sales: 0.05 × $6000 = $300, so gross pay is $700. Graphed against sales, this is a linear function with slope 0.05 and intercept 400.',
          '佣金 = 佣金率 × 销售额。一名销售员每周底薪 400 加元，另加销售额的 5%。销售额为 6000 加元时：0.05 × 6000 = 300 加元，所以税前收入为 700 加元。以销售额为横轴作图，这是斜率为 0.05、截距为 400 的线性函数。')
      ]),
      topic('tax', 'Deductions & Income Tax', '扣款与所得税', [
        point('deductions', 'Payroll deductions', '工资扣款',
          'Employers must deduct Canada Pension Plan (CPP) contributions, Employment Insurance (EI) premiums and income tax (federal and BC). Other deductions can include union dues, benefits and a workplace pension. The amounts change each year and are set by the CRA payroll tables.',
          '雇主必须扣除加拿大退休金计划（CPP）供款、就业保险（EI）保费和所得税（联邦税与卑诗省税）。其他扣款可能包括工会会费、福利和雇主养老金。这些金额每年都会调整，由加拿大税务局（CRA）的工资扣款表确定。'),
        point('net-pay', 'Calculate net pay', '计算税后收入',
          'Net pay = gross pay − total deductions: the amount actually paid to you. Gross $828 with example deductions of CPP $45.10, EI $13.58 and income tax $82.40: total deductions $141.08, so net pay is $686.92. Read deductions from the pay stub.',
          '税后收入 = 税前收入 − 扣款总额，也就是实际到手的钱。税前 828 加元，示例扣款为 CPP 45.10 加元、EI 13.58 加元、所得税 82.40 加元：扣款总额 141.08 加元，所以税后收入为 686.92 加元。扣款金额可从工资单上读出。'),
        point('tax-brackets', 'How income tax brackets work', '所得税税级如何计算',
          'Canada uses progressive tax: each rate applies only to the income inside its bracket. With example rates of 15% on the first $50 000 and 20% above that, $60 000 of taxable income pays 0.15 × 50 000 + 0.20 × 10 000 = $9500, an average rate of about 15.8%. Earning more never lowers your take-home pay.',
          '加拿大实行累进税制：每个税率只适用于该税级内的收入。以示例税率计算：前 50 000 加元按 15%，超出部分按 20%，应税收入 60 000 加元的税款为 0.15 × 50 000 + 0.20 × 10 000 = 9500 加元，平均税率约 15.8%。多挣钱绝不会让到手收入变少。')
      ])
    ])
  ]
};
