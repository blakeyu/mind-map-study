// BC Foundations of Mathematics and Pre-calculus 10:
// https://curriculum.gov.bc.ca/curriculum/mathematics/10/foundations-of-mathematics-and-pre-calculus
// Coverage: docs/math10-curriculum-review.md. Keep IDs stable: progress is stored by point ID.
// Payroll amounts and tax rates in the finance cards are examples, not current CRA values.
import { unit, topic, point } from '../../course-format.js';

export const math10 = {
  id: 'math10', course: 'Math 10', progressKey: 'math10-progress',
  branches: [
    unit('powers', '🔢', 'Powers & Prime Factors', [
      topic('exponents', 'Exponent Laws', [
        point('exponent-laws', 'What are the exponent laws?',
          'With the same base: multiply by adding exponents, divide by subtracting them, and raise a power to a power by multiplying them. A power of a product applies to each factor. x³ · x⁴ = x⁷, x⁸ ÷ x² = x⁶, (x³)² = x⁶ and (2x)³ = 8x³. The laws need the same base: 2³ · 3² cannot be combined.'),
        point('zero-negative', 'Zero and negative exponents',
          'Any nonzero base to the power 0 is 1: 5⁰ = 1. A negative exponent means the reciprocal: a⁻ⁿ = 1 / aⁿ. So 2⁻³ = 1/8 and (2/3)⁻² = (3/2)² = 9/4. A negative exponent does not make the number negative.'),
        point('order-operations', 'Powers and the order of operations',
          'Evaluate brackets first, then powers, then multiplication and division, then addition and subtraction. 2 + 3 × 2³ = 2 + 3 × 8 = 26. Watch the base: −3² = −(3²) = −9, but (−3)² = 9.'),
        point('variable-bases', 'Simplify powers with variable bases',
          'Apply the laws to coefficients and to each variable separately, then write the answer with positive exponents. (3x²y⁻¹)² · x⁻³ = 9x⁴y⁻² · x⁻³ = 9xy⁻² = 9x / y².')
      ]),
      topic('primes', 'Prime Factorization', [
        point('prime-factorization', 'Write a prime factorization',
          'Split the number into factors until every branch ends in a prime (a factor tree), then write repeated primes as powers. 360 = 36 × 10 = 2 × 2 × 3 × 3 × 2 × 5 = 2³ × 3² × 5. Every whole number greater than 1 has exactly one prime factorization.'),
        point('factor-pairs', 'Find all the factors of a number',
          'List factor pairs, starting from 1 and stopping when the pairs meet. 36: 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6, so 36 has 9 factors. A perfect square has an odd number of factors because one pair repeats.'),
        point('gcf-lcm', 'GCF and LCM from prime factors',
          'Write both prime factorizations. The GCF uses each common prime with its smallest exponent; the LCM uses every prime with its largest exponent. 72 = 2³ × 3² and 120 = 2³ × 3 × 5: GCF = 2³ × 3 = 24 and LCM = 2³ × 3² × 5 = 360.'),
        point('roots-from-primes', 'Square and cube roots from prime factors',
          'A number is a perfect square when every exponent in its prime factorization is even, and a perfect cube when every exponent is a multiple of 3. Halve or divide the exponents by 3 to take the root. 144 = 2⁴ × 3², so √144 = 2² × 3 = 12. 1728 = 2⁶ × 3³, so ∛1728 = 2² × 3 = 12.')
      ])
    ]),
    unit('polynomials', '🧩', 'Polynomials', [
      topic('multiplying', 'Multiplying Polynomials', [
        point('distributive', 'Multiply a monomial by a polynomial',
          'Use the distributive property: multiply the monomial by every term. 3x(2x − 5) = 6x² − 15x. −2a(a² − 4a + 1) = −2a³ + 8a² − 2a. Keep track of each sign.'),
        point('binomial-product', 'Multiply two binomials',
          'Multiply each term of the first binomial by each term of the second, then collect like terms. (x + 3)(x − 5) = x² − 5x + 3x − 15 = x² − 2x − 15. Two binomials give four products before collecting.'),
        point('area-model', 'The area model for multiplying binomials',
          'Draw a rectangle with side lengths x + 4 and x + 2 and split it into four parts: x², 4x, 2x and 8. The total area is the product: (x + 4)(x + 2) = x² + 6x + 8. Algebra tiles show the same idea.'),
        point('trinomial-product', 'Multiply a binomial by a trinomial',
          'Distribute each term of the binomial over all three terms, giving six products. (x + 2)(x² − 3x + 4) = x³ − 3x² + 4x + 2x² − 6x + 8 = x³ − x² − 2x + 8. Line up like terms before adding.'),
        point('special-products', 'Squares of binomials and conjugates',
          '(a + b)² = a² + 2ab + b², so (x + 5)² = x² + 10x + 25, not x² + 25. (a − b)(a + b) = a² − b², so (x − 7)(x + 7) = x² − 49: the middle terms cancel.')
      ]),
      topic('factoring', 'Factoring', [
        point('common-factor', 'Factor out the greatest common factor',
          'Find the GCF of the coefficients and the lowest power of each shared variable, then divide every term by it. 6x³ − 9x² = 3x²(2x − 3). Always look for a common factor first.'),
        point('trinomial', 'Factor x² + bx + c',
          'Find two integers that multiply to c and add to b. x² + 7x + 12: 3 × 4 = 12 and 3 + 4 = 7, so (x + 3)(x + 4). x² − x − 20: −5 × 4 = −20 and −5 + 4 = −1, so (x − 5)(x + 4).'),
        point('difference-squares', 'Factor a difference of squares',
          'a² − b² = (a − b)(a + b). x² − 49 = (x − 7)(x + 7) and 4x² − 25 = (2x − 5)(2x + 5). A sum of squares such as x² + 49 does not factor over the integers.'),
        point('factor-strategy', 'A strategy for factoring',
          'First take out a common factor, then look for a pattern: a difference of squares or a trinomial. Check by multiplying back. 2x² − 18 = 2(x² − 9) = 2(x − 3)(x + 3). Factoring is the reverse of multiplying.')
      ])
    ]),
    unit('functions', '📈', 'Relations & Functions', [
      topic('relations', 'Relations & Functions', [
        point('relation-function', 'What makes a relation a function?',
          'A relation pairs inputs with outputs. It is a function when every input has exactly one output. {(1, 2), (2, 3), (3, 2)} is a function, because outputs may repeat. {(1, 2), (2, 3), (1, 4)} is not, because the input 1 has two outputs.'),
        point('vertical-line', 'The vertical line test',
          'A graph shows a function when no vertical line crosses it more than once. A line that is not vertical and a parabola opening up pass the test. A circle and a vertical line fail, because one x-value has two or more y-values.'),
        point('function-notation', 'Function notation',
          'f(x) names the output for input x; it does not mean f times x. For f(x) = 3x − 2, f(4) = 3(4) − 2 = 10. To solve f(x) = 7, set 3x − 2 = 7, so x = 3. The point (4, 10) is on the graph of f.')
      ]),
      topic('graphs', 'Domain, Range & Graphs', [
        point('domain-range', 'Domain and range',
          'The domain is the set of possible inputs (x-values); the range is the set of possible outputs (y-values). For a segment from (−2, 1) to (5, 8): domain {x | −2 ≤ x ≤ 5, x ∈ ℝ}, range {y | 1 ≤ y ≤ 8, y ∈ ℝ}. Use an arrow or ℝ when the graph continues.'),
        point('situational-domain', 'Domain and range in a situation',
          'The context limits the values. Tickets cost $12 each and a hall seats 300: n tickets cost C = 12n, with domain n = 0, 1, 2, …, 300 and range 0, 12, 24, …, 3600 dollars. The data are discrete, so plot points rather than a solid line.'),
        point('graph-story', 'Connect a graph to its story',
          'The independent variable goes on the horizontal axis and the dependent variable on the vertical axis. On a distance–time graph of a bike ride, a steeper segment means faster riding, a flat segment means stopped, and a falling segment means heading back toward the start.')
      ])
    ]),
    unit('linear', '📏', 'Linear Functions', [
      topic('slope-rate', 'Slope', [
        point('slope', 'Calculate the slope of a line',
          'Slope m = rise / run = (y₂ − y₁) / (x₂ − x₁). Through (1, 2) and (4, 11): m = (11 − 2) / (4 − 1) = 9 / 3 = 3. Subtract in the same order on the top and bottom.'),
        point('slope-types', 'Positive, negative, zero and undefined slope',
          'Reading left to right, a line with positive slope rises and one with negative slope falls. A horizontal line has slope 0. A vertical line has undefined slope, because the run is 0 and division by 0 is undefined.'),
        point('rate-of-change', 'Slope as a rate of change',
          'In context, slope is a rate with units. A plumber charges $60 plus $45 per hour: C = 45h + 60. The slope 45 means $45 per hour; the vertical intercept 60 is the fixed charge. A constant rate of change is what makes a relation linear.'),
        point('parallel-perpendicular', 'Parallel and perpendicular slopes',
          'Parallel lines have equal slopes. Perpendicular lines have slopes that are negative reciprocals, so their product is −1. A line perpendicular to one with slope 2/3 has slope −3/2. A horizontal line and a vertical line are also perpendicular.')
      ]),
      topic('lines', 'Equations of Lines', [
        point('slope-intercept', 'Slope-intercept form',
          'y = mx + b, where m is the slope and b is the y-intercept. For y = −2x + 5, start at (0, 5) and go down 2 for every 1 to the right. Use this form to graph quickly or to read the slope and intercept.'),
        point('point-slope', 'Point-slope form',
          'y − y₁ = m(x − x₁) uses a slope and any point on the line. Through (2, −1) with slope 3: y + 1 = 3(x − 2), which simplifies to y = 3x − 7. Watch the signs when a coordinate is negative.'),
        point('general-form', 'General form',
          'Ax + By + C = 0, with integers and A ≥ 0. Slope = −A / B. Set y = 0 for the x-intercept and x = 0 for the y-intercept. For 2x + 3y − 12 = 0: x-intercept 6, y-intercept 4, slope −2/3.'),
        point('horizontal-vertical', 'Horizontal and vertical lines',
          'A horizontal line has equation y = k: every point has the same y-value and the slope is 0. A vertical line has equation x = k: every point has the same x-value, the slope is undefined and it is not a function. y = 4 and x = −3 meet at (−3, 4).'),
        point('line-two-points', 'Find a line through two points',
          'Find the slope first, then substitute one point to find b. Through (1, 2) and (4, 11): m = 3, then 2 = 3(1) + b, so b = −1 and y = 3x − 1. Check with the other point: 3(4) − 1 = 11.'),
        point('representations', 'Tables, graphs and equations',
          'In a table with equal steps in x, a linear relation has constant first differences in y. x: 0, 1, 2, 3 and y: 5, 8, 11, 14 change by 3 each time, so m = 3 and the starting value is 5: y = 3x + 5. On a graph the points lie on a straight line.')
      ])
    ]),
    unit('sequences', '🔁', 'Arithmetic Sequences', [
      topic('arithmetic', 'Arithmetic Sequences', [
        point('common-difference', 'Common difference and first term',
          'An arithmetic sequence adds the same number each time: the common difference d. In 7, 11, 15, 19, …, the first term t₁ = 7 and d = 4. In 20, 17, 14, …, d = −3, so the sequence decreases. Find d by subtracting any term from the next one.'),
        point('general-term', 'The general term',
          'tₙ = t₁ + (n − 1)d gives any term directly. For 7, 11, 15, …: t₂₀ = 7 + (20 − 1)(4) = 7 + 76 = 83. Use n − 1 because the first term has had no differences added yet.'),
        point('term-number', 'Which term has a given value?',
          'Substitute the value for tₙ and solve for n. In 7, 11, 15, …, is 151 a term? 151 = 7 + (n − 1)(4), so n − 1 = 36 and n = 37. If n is not a whole number, the value is not in the sequence.'),
        point('sequence-linear', 'Arithmetic sequences as linear functions',
          'Simplify the general term: tₙ = 7 + (n − 1)4 = 4n + 3. This is a linear function of n with slope d = 4. The domain is the natural numbers, so the graph is a set of separate points on a line, not a solid line.'),
        point('series', 'Arithmetic series (extension)',
          'A series adds the terms. Sₙ = n(t₁ + tₙ) / 2: pair the first and last terms, which have the same sum as every other pair. For the first 20 terms of 7, 11, 15, …: S₂₀ = 20(7 + 83) / 2 = 900. The curriculum lists series as an extension.')
      ])
    ]),
    unit('systems', '✖️', 'Systems of Linear Equations', [
      topic('solving', 'Solving Systems', [
        point('system-meaning', 'What is the solution of a system?',
          'The solution is the ordered pair that makes both equations true: the point where the lines intersect. Lines that cross have one solution. Parallel lines have none. Two equations for the same line have infinitely many solutions.'),
        point('graphing', 'Solve by graphing',
          'Graph both lines and read the intersection. y = x + 1 and y = −2x + 7 meet at (2, 3). Check: 3 = 2 + 1 and 3 = −4 + 7. Graphing shows the meaning clearly but may give only an estimate when the solution is not on grid lines.'),
        point('substitution', 'Solve by substitution',
          'Solve one equation for a variable and substitute into the other. y = 2x − 1 and 3x + y = 9: 3x + (2x − 1) = 9, so 5x = 10, x = 2 and y = 3. Substitution works best when a variable is already isolated.'),
        point('elimination', 'Solve by elimination',
          'Add or subtract the equations so one variable cancels, multiplying first if needed. 2x + 3y = 12 and 4x − 3y = 6: adding gives 6x = 18, so x = 3, then 6 + 3y = 12 and y = 2.'),
        point('inspection', 'Solve by inspection and check',
          'Some systems can be solved by reasoning about the numbers. x + y = 10 and x − y = 2: two numbers with sum 10 and difference 2 are 6 and 4. Always check a solution in both original equations.')
      ]),
      topic('contexts', 'Systems in Context', [
        point('tickets', 'Write a system from a word problem',
          'Define a variable for each unknown, then write one equation for each fact. 50 tickets were sold for $480; adult tickets cost $12 and student tickets $8. a + s = 50 and 12a + 8s = 480. Substituting s = 50 − a gives 4a = 80, so 20 adult and 30 student tickets.'),
        point('compare-plans', 'Compare two options with a system',
          'Plan A costs $20 plus $0.10 per minute; Plan B costs $35 plus $0.05 per minute. 20 + 0.10m = 35 + 0.05m gives m = 300: both cost $50. Below 300 minutes Plan A is cheaper; above it, Plan B. The intersection is the break-even point.')
      ])
    ]),
    unit('trigonometry', '📐', 'Right-Triangle Trigonometry', [
      topic('ratios', 'Primary Trigonometric Ratios', [
        point('pythagorean', 'The Pythagorean theorem',
          'In a right triangle a² + b² = c², where c is the hypotenuse, the side opposite the right angle. Legs 6 and 8: c = √(36 + 64) = 10. Hypotenuse 13 and leg 5: the other leg is √(169 − 25) = 12. It works only for right triangles.'),
        point('trig-ratios', 'Sine, cosine and tangent',
          'For an acute angle θ in a right triangle: sin θ = opposite / hypotenuse, cos θ = adjacent / hypotenuse and tan θ = opposite / adjacent (SOH CAH TOA). With opposite 6, adjacent 8 and hypotenuse 10: sin θ = 0.6, cos θ = 0.8, tan θ = 0.75. Opposite and adjacent depend on which angle you use.'),
        point('similar-triangles', 'Why the ratios work',
          'All right triangles with the same acute angle are similar, so the ratio of any two sides is the same no matter how big the triangle is. That proportional reasoning is why tan 45° = 1 for every right isosceles triangle, and why we can measure heights we cannot reach.'),
        point('missing-side', 'Find a missing side',
          'Choose the ratio that links the known side, the unknown side and the angle. Hypotenuse 10 and angle 30°: opposite = 10 sin 30° = 5. Adjacent 12 and angle 40°: opposite = 12 tan 40° ≈ 10.1. If the unknown is in the denominator, rearrange: x = 9 / cos 25°.'),
        point('missing-angle', 'Find a missing angle',
          'Use an inverse ratio. Opposite 5 and hypotenuse 10: θ = sin⁻¹(5/10) = 30°. Opposite 8 and adjacent 6: θ = tan⁻¹(8/6) ≈ 53.1°. The two acute angles of a right triangle add to 90°, so the other angle is about 36.9°.')
      ]),
      topic('measurement', 'Indirect Measurement', [
        point('elevation-depression', 'Angles of elevation and depression',
          'An angle of elevation is measured up from the horizontal; an angle of depression is measured down from the horizontal. They are equal as alternate angles. A tree 20 m away has a 35° angle of elevation to its top: height = 20 tan 35° ≈ 14.0 m.'),
        point('indirect-measurement', 'Solve a measurement problem',
          'Sketch the situation, mark the right angle, label known values and the unknown, then choose a ratio. A 6.0 m ladder leans at 75° to the ground: it reaches 6.0 sin 75° ≈ 5.8 m up the wall. Check that the answer is shorter than the hypotenuse.'),
        point('calculator-mode', 'Calculator tips for trigonometry',
          'Set the calculator to degree mode: in radian mode sin 30 gives −0.988 instead of 0.5. Keep full calculator values and round only the final answer. Use the inverse keys (sin⁻¹, cos⁻¹, tan⁻¹) to find an angle from a ratio.')
      ])
    ]),
    unit('finance', '💵', 'Financial Literacy', [
      topic('pay', 'Gross & Net Pay', [
        point('income-types', 'Types of income',
          'An hourly wage pays for each hour worked; a salary is a fixed amount per year, paid in equal parts; commission is a percentage of sales; piecework pays per item made; tips are extra payments from customers. Self-employed people invoice for their work and pay their own deductions.'),
        point('gross-pay', 'Gross pay with overtime',
          'Gross pay is total earnings before deductions. Under BC employment standards, overtime is usually paid at 1.5 times the regular rate after 8 hours in a day or 40 hours in a week. 44 hours in a week at $18/h: 40 × $18 + 4 × $27 = $720 + $108 = $828.'),
        point('commission', 'Salary plus commission',
          'Commission = rate × sales. A salesperson earns $400 a week plus 5% of sales. With $6000 in sales: 0.05 × $6000 = $300, so gross pay is $700. Graphed against sales, this is a linear function with slope 0.05 and intercept 400.')
      ]),
      topic('tax', 'Deductions & Income Tax', [
        point('deductions', 'Payroll deductions',
          'Employers must deduct Canada Pension Plan (CPP) contributions, Employment Insurance (EI) premiums and income tax (federal and BC). Other deductions can include union dues, benefits and a workplace pension. The amounts change each year and are set by the CRA payroll tables.'),
        point('net-pay', 'Calculate net pay',
          'Net pay = gross pay − total deductions: the amount actually paid to you. Gross $828 with example deductions of CPP $45.10, EI $13.58 and income tax $82.40: total deductions $141.08, so net pay is $686.92. Read deductions from the pay stub.'),
        point('tax-brackets', 'How income tax brackets work',
          'Canada uses progressive tax: each rate applies only to the income inside its bracket. With example rates of 15% on the first $50 000 and 20% above that, $60 000 of taxable income pays 0.15 × 50 000 + 0.20 × 10 000 = $9500, an average rate of about 15.8%. Earning more never lowers your take-home pay.')
      ])
    ])
  ]
};
