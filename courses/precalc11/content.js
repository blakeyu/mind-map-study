// BC Pre-calculus 11:
// https://curriculum.gov.bc.ca/curriculum/mathematics/11/pre-calculus
// Coverage: docs/precalc11-curriculum-review.md. Keep IDs stable: progress is stored by point ID.
// Angles are in degrees. Decimal answers are rounded as stated; money is rounded to the cent.
import { unit, topic, point } from '../../course-format.js';

export const precalc11 = {
  id: 'precalc11', course: 'Pre-calculus 11', progressKey: 'precalc11-progress',
  branches: [
    unit('real-powers', '🔢', 'Real Numbers & Powers', [
      topic('real-numbers', 'The Real Number System', [
        point('number-sets', 'Classify real numbers',
          'Natural numbers 1, 2, 3, … sit inside the whole numbers (add 0), which sit inside the integers (add negatives), which sit inside the rational numbers: any number a/b with integers a and b, b ≠ 0. Irrational numbers such as √7 and π cannot be written as a fraction. Together they make the real numbers. √16 = 4 is rational; √7 is irrational.'),
        point('repeating-decimals', 'Terminating and repeating decimals',
          'A rational number has a decimal that terminates (0.375 = 3/8) or repeats (0.272727… = 27/99 = 3/11). An irrational number has a decimal that never ends and never repeats. A calculator display cannot show the difference, so decide from the number itself: √2 is irrational, while 22/7 is rational.')
      ]),
      topic('powers', 'Powers with Rational Exponents', [
        point('exponent-laws', 'Exponent laws',
          'aᵐ · aⁿ = aᵐ⁺ⁿ, aᵐ ÷ aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐⁿ, (ab)ⁿ = aⁿbⁿ and a⁰ = 1 for a ≠ 0. For example, (2x³)² · x⁻¹ = 4x⁶ · x⁻¹ = 4x⁵. The laws work the same way for every rational exponent.'),
        point('negative-exponents', 'Negative exponents',
          'a⁻ⁿ = 1/aⁿ: a negative exponent means a reciprocal, not a negative number. 2⁻³ = 1/8, and (2/3)⁻² = (3/2)² = 9/4. Move a factor across the fraction bar and change the sign of its exponent.'),
        point('rational-exponents', 'Rational exponents and radicals',
          'a^(m/n) = (ⁿ√a)ᵐ = ⁿ√(aᵐ): the denominator is the index of the root and the numerator is the power. 8^(2/3) = (∛8)² = 2² = 4, and 27^(−1/3) = 1/∛27 = 1/3. Take the root first to keep the numbers small.'),
        point('power-evaluation', 'Evaluate powers in order',
          'Powers come before multiplication, and the exponent applies only to what it touches: −3² = −9 but (−3)² = 9. 16^(3/4) = (⁴√16)³ = 2³ = 8. A negative base with an even root, such as (−16)^(1/2), is not a real number.'),
        point('variable-bases', 'Simplify powers with variable bases',
          'Apply the same laws to variables: x^(1/2) · x^(1/3) = x^(5/6), and (27x⁶)^(1/3) = 3x². Write the final answer with positive exponents, assuming the variables are positive: 4a⁻²b³ = 4b³/a².')
      ])
    ]),
    unit('radicals', '√', 'Radicals', [
      topic('radical-operations', 'Radical Operations', [
        point('simplify-radicals', 'Simplify a radical',
          'Take out the largest perfect power that divides the radicand: √72 = √(36 · 2) = 6√2, and ∛54 = ∛(27 · 2) = 3∛2. A radical is in simplest form when the radicand has no perfect-square factor (for a square root) and no fraction.'),
        point('order-irrationals', 'Mixed and entire radicals; ordering',
          'A mixed radical such as 3√2 can be written as an entire radical: 3√2 = √(9 · 2) = √18. To order irrational numbers, write them all as entire radicals: 4 = √16, 3√2 = √18 and 2√5 = √20, so 4 < 3√2 < 2√5.'),
        point('add-radicals', 'Add and subtract radicals',
          'Only like radicals, with the same index and radicand, can be combined: 2√3 + 5√3 = 7√3. Simplify first to find like radicals: √12 + √27 = 2√3 + 3√3 = 5√3. √2 + √3 is not √5.'),
        point('multiply-radicals', 'Multiply radicals',
          'Multiply coefficients and radicands separately: 2√6 · 3√10 = 6√60 = 6 · 2√15 = 12√15. Expand binomials as usual: (2 + √3)(2 − √3) = 4 − 3 = 1. Pairs like these are conjugates; their product has no radical.'),
        point('rationalize', 'Rationalize the denominator',
          'Multiply the top and bottom by what removes the radical from the denominator. 6/√3 = 6√3/3 = 2√3. With a binomial, use the conjugate: 4/(√5 − 1) = 4(√5 + 1)/(5 − 1) = √5 + 1.')
      ]),
      topic('radical-equations', 'Radical Equations', [
        point('radical-restrictions', 'Restrictions on a radical',
          'An even root of a negative number is not real, so the radicand must be at least 0. √(x − 3) needs x − 3 ≥ 0, so x ≥ 3. A cube root has no restriction. State the restriction before solving.'),
        point('solve-radical', 'Solve a radical equation',
          'Isolate the radical, then square both sides. √(x + 5) = 4 gives x + 5 = 16, so x = 11. Check: √16 = 4. If the isolated radical equals a negative number, as in √(x + 5) = −4, there is no solution.'),
        point('extraneous-radical', 'Extraneous roots',
          'Squaring can add roots that do not satisfy the original equation. √(x + 7) = x − 5 gives x + 7 = x² − 10x + 25, so x² − 11x + 18 = 0 and x = 9 or x = 2. Check: x = 9 gives 4 = 4, but x = 2 gives 3 = −3, so 2 is extraneous. Always substitute back.'),
        point('graph-radical', 'Solve a radical equation graphically',
          'Graph each side as a function and find where they meet. y = √(x + 7) and y = x − 5 meet only at (9, 4), so x = 9 is the only solution. The extraneous root x = 2 is where y = √(x + 7) meets y = −(x − 5) instead.')
      ])
    ]),
    unit('factoring-rational', '✂️', 'Factoring & Rational Expressions', [
      topic('factoring', 'Factoring Polynomials', [
        point('common-factor', 'Greatest common factor',
          'Always take out the greatest common factor first: 6x³ − 9x² = 3x²(2x − 3). Check by expanding. Further factoring is often easier once the GCF is gone.'),
        point('simple-trinomial', 'Factor x² + bx + c',
          'Find two numbers that multiply to c and add to b. x² + 5x + 6 = (x + 2)(x + 3), because 2 × 3 = 6 and 2 + 3 = 5. x² − x − 12 = (x − 4)(x + 3), because −4 × 3 = −12 and −4 + 3 = −1.'),
        point('general-trinomial', 'Factor ax² + bx + c',
          'Decomposition: find two numbers that multiply to ac and add to b, split the middle term and factor by grouping. 6x² + 7x − 3: ac = −18, so use 9 and −2. 6x² + 9x − 2x − 3 = 3x(2x + 3) − (2x + 3) = (3x − 1)(2x + 3).'),
        point('difference-squares', 'Difference of squares',
          'a² − b² = (a − b)(a + b). 4x² − 25 = (2x − 5)(2x + 5), and 9x² − 16y² = (3x − 4y)(3x + 4y). A sum of squares, such as x² + 25, does not factor over the real numbers.'),
        point('quadratic-form', 'Polynomials in quadratic form (extension)',
          'Extension: treat an expression as a single variable. x⁴ − 5x² + 4 is like u² − 5u + 4 with u = x²: (x² − 1)(x² − 4) = (x − 1)(x + 1)(x − 2)(x + 2). Likewise 4(x + 1)² − 9 is a difference of squares: (2(x + 1) − 3)(2(x + 1) + 3) = (2x − 1)(2x + 5).')
      ]),
      topic('rational-expressions', 'Rational Expressions', [
        point('non-permissible', 'Non-permissible values',
          'A rational expression is undefined where its denominator is zero. For (x + 1)/(x² − 9), factor the denominator: (x − 3)(x + 3), so x ≠ 3 and x ≠ −3. Find the non-permissible values from the original expression, before anything cancels.'),
        point('simplify-rational', 'Simplify a rational expression',
          'Factor the numerator and denominator, then cancel common factors, never single terms. (x² − 9)/(x² + 5x + 6) = (x − 3)(x + 3)/((x + 2)(x + 3)) = (x − 3)/(x + 2), with x ≠ −2 and x ≠ −3. Keep the restriction from the cancelled factor.'),
        point('multiply-rational', 'Multiply and divide rational expressions',
          'Factor everything, multiply across and cancel. To divide, multiply by the reciprocal of the divisor. (x² − 4)/(3x) ÷ (x − 2)/(6x²) = (x − 2)(x + 2)/(3x) · 6x²/(x − 2) = 2x(x + 2). The divisor’s numerator adds a restriction: x ≠ 0 and x ≠ 2.'),
        point('add-rational', 'Add and subtract rational expressions',
          'Use the lowest common denominator, as with fractions. 2/x + 3/(x + 1) = (2(x + 1) + 3x)/(x(x + 1)) = (5x + 2)/(x(x + 1)), x ≠ 0, −1. When subtracting, put the second numerator in brackets so the minus sign reaches every term.')
      ]),
      topic('rational-equations', 'Rational Equations', [
        point('solve-rational', 'Solve a rational equation',
          'State the non-permissible values, then multiply every term by the LCD to clear the fractions. 2/x + 1/3 = 1 with x ≠ 0: multiply by 3x to get 6 + x = 3x, so x = 3. Check: 2/3 + 1/3 = 1.'),
        point('extraneous-rational', 'Extraneous roots of rational equations',
          'A solution equal to a non-permissible value must be rejected. x/(x − 2) = 2/(x − 2) + 3 with x ≠ 2: multiply by x − 2 to get x = 2 + 3(x − 2), so x = 2. That value is non-permissible, so the equation has no solution.'),
        point('rational-problems', 'Rational equations in context',
          'Work and rate problems give rational equations. One pump fills a tank in 3 h and another in 6 h. Together they fill 1/3 + 1/6 = 1/2 of the tank each hour, so 1/t = 1/2 and t = 2 h. Reject answers that make no sense in the context, such as a negative time.')
      ])
    ]),
    unit('quadratic-functions', '⌒', 'Quadratic Functions', [
      topic('quadratic-graphs', 'Graphs of Quadratic Functions', [
        point('parabola-features', 'Features of a parabola',
          'y = x² − 4x − 5 = (x − 5)(x + 1) opens up. Its vertex is (2, −9), the axis of symmetry is x = 2, the x-intercepts are −1 and 5, and the y-intercept is −5. The domain is all real numbers and the range is y ≥ −9. The minimum value is −9.'),
        point('quadratic-notation', 'Function notation for quadratics',
          'f(x) = x² − 4x − 5 names the function. f(3) = 9 − 12 − 5 = −8 means the point (3, −8) is on the graph. Solving f(x) = 0 finds the zeros, which are the x-intercepts: x = −1 and x = 5.'),
        point('quadratic-forms', 'Standard, vertex and factored forms',
          'Standard form y = ax² + bx + c shows the y-intercept c. Vertex form y = a(x − p)² + q shows the vertex (p, q). Factored form y = a(x − r)(x − s) shows the x-intercepts r and s. y = x² − 4x − 5 = (x − 2)² − 9 = (x − 5)(x + 1) is the same parabola in all three forms.'),
        point('second-differences', 'Quadratic patterns',
          'In a table with equal steps in x, a linear function has constant first differences, and a quadratic function has constant second differences. For y = x²: 0, 1, 4, 9, 16 have first differences 1, 3, 5, 7 and second differences 2. The rate of change of a quadratic is not constant.')
      ]),
      topic('quadratic-transformations', 'Transformations & Optimization', [
        point('vertex-form', 'Vertex form and transformations',
          'y = a(x − p)² + q is y = x² translated p units right and q units up. The vertex is (p, q) and the axis of symmetry is x = p. y = (x + 3)² − 5 has its vertex at (−3, −5): the sign inside the brackets is the opposite of the shift.'),
        point('stretch-reflect', 'The effect of a',
          'In y = a(x − p)² + q, a parabola opens up when a > 0 and down when a < 0, giving a minimum or a maximum. |a| > 1 stretches it vertically (narrower); 0 < |a| < 1 compresses it (wider). From the vertex, step 1 right and go up a, step 2 right and go up 4a.'),
        point('complete-square-form', 'Complete the square to find the vertex',
          'y = 2x² + 12x + 13: factor 2 from the x terms, 2(x² + 6x) + 13. Add and subtract (6/2)² = 9 inside: 2(x² + 6x + 9 − 9) + 13 = 2(x + 3)² − 5. The vertex is (−3, −5). The x-coordinate of the vertex is also −b/(2a) = −12/4 = −3.'),
        point('optimization', 'Maximum and minimum problems',
          'Write the quantity as a quadratic function and find its vertex. A rectangle with a 40 m perimeter and width x has length 20 − x and area A = x(20 − x) = −x² + 20x. The vertex is at x = 10, so the largest area is 10 × 10 = 100 m².')
      ])
    ]),
    unit('quadratic-equations', '🎯', 'Quadratic Equations', [
      topic('solving-quadratics', 'Solving Quadratic Equations', [
        point('solve-factoring', 'Solve by factoring',
          'Put the equation in the form ax² + bx + c = 0, factor and set each factor to zero. x² − x − 12 = 0 gives (x − 4)(x + 3) = 0, so x = 4 or x = −3. The zero product property works only when one side is 0.'),
        point('square-root-method', 'Square root method',
          'When the equation has the form (x − p)² = k, take the square root of both sides and keep both signs. (x − 3)² = 16 gives x − 3 = ±4, so x = 7 or x = −1. Forgetting ± loses a root.'),
        point('complete-square-solve', 'Solve by completing the square',
          'x² + 6x − 7 = 0: move the constant, x² + 6x = 7, then add (6/2)² = 9 to both sides: (x + 3)² = 16. So x + 3 = ±4, and x = 1 or x = −7. This method always works, and it is how the quadratic formula is derived.'),
        point('quadratic-formula', 'The quadratic formula',
          'For ax² + bx + c = 0, x = (−b ± √(b² − 4ac)) / (2a). For 2x² − 3x − 5 = 0: x = (3 ± √(9 + 40))/4 = (3 ± 7)/4, so x = 2.5 or x = −1. Write the equation equal to zero first and keep the signs of a, b and c.')
      ]),
      topic('roots-applications', 'Roots, Zeros & Applications', [
        point('discriminant', 'The discriminant',
          'b² − 4ac tells how many real roots there are. Positive: two real roots (two x-intercepts); zero: one repeated root (the vertex touches the x-axis); negative: no real roots. For 2x² − 3x − 5 = 0, 9 + 40 = 49: two roots, and rational ones because 49 is a perfect square.'),
        point('roots-zeros', 'Roots, zeros and x-intercepts',
          'The roots of ax² + bx + c = 0, the zeros of f(x) = ax² + bx + c and the x-intercepts of its graph are the same numbers. Solving x² − 4x − 5 = 0 gives −1 and 5, so the parabola crosses the x-axis at (−1, 0) and (5, 0). A graph gives approximate roots; algebra gives exact ones.'),
        point('choose-method', 'Choose a solving method',
          'Factor when the trinomial factors easily. Use square roots for (x − p)² = k or ax² = k. Use the quadratic formula when factoring is hard; it always works. Graph to estimate or to check. For x² − 2x − 4 = 0, the formula gives x = 1 ± √5, which factoring cannot find.'),
        point('quadratic-problems', 'Quadratic equations in context',
          'A ball thrown upward has height h = −5t² + 20t metres after t seconds. It lands when h = 0: −5t(t − 4) = 0, so t = 4 s. Its maximum height is at the vertex, t = 2 s: h = −20 + 40 = 20 m. Reject roots that do not fit the context, such as t = 0 for landing or a negative length.')
      ])
    ]),
    unit('inequalities', '≤', 'Linear & Quadratic Inequalities', [
      topic('linear-inequalities', 'Linear Inequalities', [
        point('solve-linear-inequality', 'Solve a linear inequality',
          'Solve as for an equation, but reverse the inequality sign when multiplying or dividing by a negative number. −2x + 5 > 11 gives −2x > 6, so x < −3. Check with a test value: x = −4 gives 13 > 11, which is true.'),
        point('interval-notation', 'Interval and set notation',
          'x < −3 is (−∞, −3); −2 ≤ x < 5 is [−2, 5); x ≥ 1 is [1, ∞). A square bracket includes the endpoint, a round bracket excludes it, and ∞ always takes a round bracket. Set notation writes the same idea as {x | x < −3, x ∈ R}.'),
        point('context-restrictions', 'Restrictions from the context',
          'A situation limits the domain and range. Tickets cost $12 and you have $100: 12n ≤ 100 gives n ≤ 8.33, but n counts tickets, so n is a whole number from 0 to 8. Lengths, times and areas cannot be negative.')
      ]),
      topic('quadratic-inequalities', 'Quadratic Inequalities', [
        point('sign-analysis', 'Sign analysis',
          'Find the zeros, which split the number line into intervals, then test one value in each interval. x² − x − 6 = (x − 3)(x + 2) has zeros −2 and 3. Testing 0 gives −6, negative, so the expression is negative between the zeros and positive outside them.'),
        point('solve-quadratic-inequality', 'Solve a quadratic inequality',
          'x² − x − 6 > 0 holds where the expression is positive: x < −2 or x > 3, which is (−∞, −2) ∪ (3, ∞). For ≥, include the zeros. Do not divide both sides by an expression with x in it: its sign is unknown.'),
        point('graph-inequality', 'Solve a quadratic inequality from a graph',
          'x² − 4x − 5 ≤ 0 asks where the parabola y = x² − 4x − 5 is on or below the x-axis. It opens up and crosses at x = −1 and x = 5, so the solution is −1 ≤ x ≤ 5, or [−1, 5].')
      ])
    ]),
    unit('trigonometry', '📐', 'Trigonometry', [
      topic('standard-position', 'Angles in Standard Position', [
        point('angle-standard-position', 'Angles in standard position',
          'An angle in standard position has its vertex at the origin and its initial arm on the positive x-axis. The terminal arm turns counterclockwise for a positive angle and clockwise for a negative angle. 120° ends in quadrant II, and −60° ends in quadrant IV.'),
        point('reference-angle', 'Reference angles',
          'The reference angle is the acute angle between the terminal arm and the x-axis. Quadrant II: 180° − θ (150° → 30°). Quadrant III: θ − 180° (225° → 45°). Quadrant IV: 360° − θ (300° → 60°). Angles with the same reference angle have the same trigonometric ratios up to sign.'),
        point('coterminal-angles', 'Coterminal angles',
          'Coterminal angles share a terminal arm and differ by full turns: θ + 360°n for any integer n. 60°, 420° and −300° are coterminal. They have exactly the same trigonometric ratios.'),
        point('terminal-arm', 'Ratios from a point on the terminal arm',
          'For a point P(x, y) on the terminal arm, r = √(x² + y²), sin θ = y/r, cos θ = x/r and tan θ = y/x. For P(−3, 4): r = 5, sin θ = 4/5, cos θ = −3/5 and tan θ = −4/3. The angle is in quadrant II: θ = 180° − 53.1° ≈ 126.9°.')
      ]),
      topic('trig-ratios', 'Ratios of Any Angle', [
        point('quadrant-signs', 'Signs in each quadrant',
          'r is always positive, so the signs of x and y decide. Quadrant I: all ratios positive. II: only sine. III: only tangent. IV: only cosine. The CAST rule, read counterclockwise from quadrant IV, helps to remember this.'),
        point('special-angles', 'Exact values of special angles',
          'The 30°-60°-90° triangle (sides 1, √3, 2) and the 45°-45°-90° triangle (sides 1, 1, √2) give exact values: sin 30° = 1/2, cos 30° = √3/2, sin 45° = cos 45° = √2/2, tan 60° = √3. On a unit circle, P(θ) = (cos θ, sin θ). With reference angles and signs: sin 150° = 1/2 and cos 240° = −1/2.'),
        point('quadrantal-angles', 'Quadrantal angles',
          'When the terminal arm lies on an axis, use a point on the unit circle. At 0°, (1, 0); at 90°, (0, 1); at 180°, (−1, 0); at 270°, (0, −1). So sin 90° = 1, cos 180° = −1 and tan 90° is undefined, because x = 0.'),
        point('trig-equation', 'Solve a simple trigonometric equation',
          'Find the reference angle, then every quadrant where the ratio has the right sign. sin θ = 1/2 for 0° ≤ θ < 360°: reference angle 30°, sine positive in I and II, so θ = 30° or 150°. cos θ = −√2/2: reference 45°, cosine negative in II and III, so θ = 135° or 225°.')
      ]),
      topic('oblique-triangles', 'Sine & Cosine Laws', [
        point('sine-law', 'The sine law',
          'In any triangle, a/sin A = b/sin B = c/sin C, where each side is opposite its angle. Use it with two angles and a side, or two sides and an angle opposite one of them. A = 40°, B = 60°, a = 10: b = 10 sin 60° / sin 40° ≈ 13.5.'),
        point('cosine-law', 'The cosine law',
          'c² = a² + b² − 2ab cos C. Use it with two sides and the angle between them, or with all three sides. a = 5, b = 8, C = 60°: c² = 25 + 64 − 40 = 49, so c = 7. When C = 90°, cos C = 0 and the law becomes the Pythagorean theorem.'),
        point('ambiguous-case', 'The ambiguous case',
          'Two sides and an angle opposite one of them (SSA) can give zero, one or two triangles. A = 30°, a = 6, b = 8: the height is b sin A = 4. Because 4 < 6 < 8, there are two triangles: sin B = 8 sin 30° / 6 ≈ 0.667, so B ≈ 41.8° or B ≈ 180° − 41.8° = 138.2°.'),
        point('indirect-measurement', 'Indirect measurement',
          'Measure what you can reach and calculate what you cannot. To find the width of a river, mark two points 50 m apart on one bank and measure the angles to a tree on the far bank. The sine law gives the distance to the tree, and from that the width. Choose the sine law when you know an angle and its opposite side; otherwise use the cosine law.')
      ])
    ]),
    unit('financial', '💰', 'Financial Literacy', [
      topic('interest', 'Compound Interest', [
        point('compound-interest', 'Compound interest',
          'A = P(1 + i)ⁿ, where i is the interest rate per period and n is the number of periods. $1000 at 6% a year compounded monthly for 5 years: i = 0.06/12 = 0.005 and n = 60, so A = 1000 × 1.005⁶⁰ ≈ $1348.85. The interest is $348.85.'),
        point('compounding-frequency', 'Compounding frequency',
          'The more often interest is compounded, the more it earns, because interest earns interest sooner. $1000 at 6% for 5 years grows to $1338.23 compounded annually and $1348.85 compounded monthly. Simple interest, I = Prt, gives only $1300.'),
        point('doubling-time', 'Doubling time and the rule of 72',
          'An investment doubles in about 72 ÷ (annual rate in %) years. At 6% compounded annually: 72 ÷ 6 = 12 years; solving 1.06ⁿ = 2 with technology gives n ≈ 11.9 years. The rule is an estimate; use the formula for exact answers.')
      ]),
      topic('investments-loans', 'Investments, Loans & Leasing', [
        point('regular-investments', 'Investments with regular payments',
          'Regular deposits each earn interest for a different time, so use technology such as a financial calculator or spreadsheet. $100 deposited at the end of every month at 6% compounded monthly grows to about $16 387.93 after 10 years. Only $12 000 of that was deposited; the rest is interest.'),
        point('loan-payments', 'Loans with regular payments',
          'A loan is repaid with equal payments that cover interest and principal. Borrowing $20 000 at 6% compounded monthly for 5 years costs about $386.66 a month, so the total paid is about $23 199.60 and the interest about $3199.60. A longer term lowers the payment but raises the total interest.'),
        point('buy-lease', 'Buy, lease or rent',
          'Buying costs more at first but gives ownership, and the item keeps some resale value. Leasing has lower payments but limits use, such as kilometres driven, and you own nothing at the end. Compare the total cost over the same time, then weigh flexibility, maintenance and what you need.')
      ])
    ])
  ]
};
