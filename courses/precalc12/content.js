// BC Pre-calculus 12:
// https://curriculum.gov.bc.ca/curriculum/mathematics/12/pre-calculus
// Coverage: docs/precalc12-curriculum-review.md. Keep IDs stable: progress is stored by point ID.
// Angles are in radians unless a degree sign is shown. Decimal answers are rounded as stated.
import { unit, topic, point } from '../../course-format.js';

export const precalc12 = {
  id: 'precalc12', course: 'Pre-calculus 12', progressKey: 'precalc12-progress',
  branches: [
    unit('transformations', '🔀', 'Transformations & Inverses', [
      topic('transforming', 'Transforming Graphs', [
        point('parent-functions', 'Parent functions and their graphs',
          'A parent function is the simplest member of a family: y = x², y = |x|, y = √x, y = 1/x, y = 2ˣ, y = log x and y = sin x. Know each basic shape and a few key points, such as (0, 0), (1, 1) and (4, 2) on y = √x. Every other graph in the family is a transformation of its parent.'),
        point('translations', 'Translate a graph',
          'y = f(x − h) + k moves the graph h units right and k units up: (x, y) → (x + h, y + k). The sign inside the brackets is the opposite of the direction: y = (x − 3)² + 2 has its vertex at (3, 2), not (−3, 2).'),
        point('stretches', 'Vertical and horizontal stretches',
          'y = a·f(x) multiplies every y-coordinate by a: a vertical stretch by a factor of a. y = f(bx) multiplies every x-coordinate by 1/b: a horizontal stretch by a factor of 1/b. The point (4, 2) on y = √x moves to (4, 6) on y = 3√x and to (2, 2) on y = √(2x).'),
        point('reflections', 'Reflections in the axes',
          'y = −f(x) reflects the graph in the x-axis: (x, y) → (x, −y). y = f(−x) reflects it in the y-axis: (x, y) → (−x, y). Points on the line of reflection do not move; they are invariant points.'),
        point('combined-transformations', 'Combine several transformations',
          'For y = a·f(b(x − h)) + k, apply stretches and reflections first, then translations: (x, y) → (x/b + h, ay + k). For y = 2f(x − 1) + 3, the point (2, 4) moves to (2 + 1, 2 × 4 + 3) = (3, 11). Factor out b first: y = f(2x − 6) is y = f(2(x − 3)), a shift of 3, not 6.')
      ]),
      topic('inverses', 'Inverses & Related Graphs', [
        point('inverse', 'Find the inverse of a function',
          'Swap x and y, then solve for y. For f(x) = 2x + 6: x = 2y + 6, so f⁻¹(x) = (x − 6)/2. Check: f(f⁻¹(x)) = x. f⁻¹ means the inverse, not the reciprocal 1/f(x).'),
        point('inverse-graph', 'Graph of an inverse',
          'The inverse is the reflection of the graph in the line y = x: each point (a, b) becomes (b, a), and the domain and range swap. The inverse is a function only if the original passes the horizontal line test. Restrict y = x² to x ≥ 0 and its inverse is y = √x.'),
        point('absolute-value', 'Graph y = |f(x)|',
          'Keep the parts of y = f(x) on or above the x-axis and reflect the parts below it in the x-axis. The x-intercepts are invariant points. For y = |x − 2|, the part with x < 2 flips up, making a V with its vertex at (2, 0).'),
        point('reciprocal-graph', 'Graph y = 1/f(x) from y = f(x)',
          'Each zero of f gives a vertical asymptote of 1/f. Points where f(x) = 1 or −1 are invariant. Where f is large, 1/f is close to 0; where f is close to 0, 1/f is large; the sign stays the same. For f(x) = x − 2: asymptote x = 2, invariant points (3, 1) and (1, −1).'),
        point('composition', 'Combine and compose functions (extension)',
          '(f + g)(x) = f(x) + g(x); subtract, multiply and divide the same way, excluding x-values where the divisor is 0. A composite function applies one function to the output of another: (f ∘ g)(x) = f(g(x)). With f(x) = x² and g(x) = x + 3: f(g(2)) = f(5) = 25 but g(f(2)) = g(4) = 7. The order matters.')
      ])
    ]),
    unit('exponential', '📈', 'Exponential Functions', [
      topic('exponential-graphs', 'Exponential Graphs', [
        point('exponential-function', 'Features of y = bˣ',
          'For b > 0 and b ≠ 1: if b > 1 the graph grows; if 0 < b < 1 it decays. Every graph passes through (0, 1) and has the horizontal asymptote y = 0. The domain is all real numbers and the range is y > 0. y = 2ˣ passes through (1, 2), (2, 4) and (3, 8).'),
        point('exponential-transformations', 'Transform an exponential graph',
          'y = a·bˣ⁻ʰ + k moves the asymptote to y = k. y = 2ˣ⁻¹ + 3 is y = 2ˣ shifted 1 right and 3 up: asymptote y = 3, range y > 3, and (1, 2) moves to (2, 5). A negative a reflects the graph in the x-axis.'),
        point('base-e', 'The natural base e',
          'e ≈ 2.718 is the base of continuous growth. y = eˣ is the exponential function with base e, and its inverse is y = ln x. Continuous compounding uses A = Pe^(rt): $500 at 4% for 10 years gives 500e^0.4 ≈ $745.91.')
      ]),
      topic('exponential-equations', 'Exponential Equations & Models', [
        point('same-base', 'Solve equations with the same base',
          'Write both sides as powers of the same base, then set the exponents equal. 4ˣ = 8ˣ⁻¹ becomes 2²ˣ = 2³ˣ⁻³, so 2x = 3x − 3 and x = 3. Check by substituting: 4³ = 64 and 8² = 64.'),
        point('different-base', 'Solve equations with different bases',
          'When the sides cannot share a base, take the logarithm of both sides and use the power law. 3ˣ = 20 gives x log 3 = log 20, so x = log 20 / log 3 ≈ 2.73. Isolate the power first: 5(2ˣ) = 40 gives 2ˣ = 8, so x = 3.'),
        point('growth-decay', 'Exponential growth and decay',
          'A = A₀(1 + r)ᵗ grows by the rate r each period; a decay rate makes 1 + r less than 1. Half-life uses A = A₀(1/2)^(t/h), where h is the half-life. 80 mg of a drug with a half-life of 6 h leaves 80(1/2)³ = 10 mg after 18 h.'),
        point('compound-interest', 'Compound interest',
          'A = P(1 + r/n)^(nt), where P is the principal, r the annual rate as a decimal, n the compounding periods per year and t the years. $1000 at 4% compounded quarterly for 5 years: 1000(1.01)²⁰ ≈ $1220.19. Divide the rate and multiply the time by n.')
      ])
    ]),
    unit('geometric', '🔁', 'Geometric Sequences & Series', [
      topic('geometric-sequences', 'Geometric Sequences', [
        point('common-ratio', 'Common ratio',
          'In a geometric sequence each term is the previous term times the same number, the common ratio r = t₂ ÷ t₁. In 3, 6, 12, 24, … r = 2. In 64, −32, 16, … r = −1/2, so the signs alternate. Check that every pair of consecutive terms gives the same ratio.'),
        point('geometric-general-term', 'General term of a geometric sequence',
          'tₙ = t₁rⁿ⁻¹. For 3, 6, 12, … the 8th term is t₈ = 3 × 2⁷ = 384. To find the term number, solve for n: if tₙ = 768, then 2ⁿ⁻¹ = 256 = 2⁸, so n = 9.'),
        point('sequence-exponential', 'Geometric sequences and exponential functions',
          'A geometric sequence is an exponential function whose domain is the natural numbers. tₙ = 3 × 2ⁿ⁻¹ matches y = 3 × 2ˣ⁻¹ at x = 1, 2, 3, … so its points lie on an exponential curve and are not joined. An arithmetic sequence adds a constant and lies on a line; a geometric sequence multiplies by a constant.')
      ]),
      topic('geometric-sums', 'Geometric Series', [
        point('geometric-series', 'Sum of a geometric series',
          'Sₙ = t₁(rⁿ − 1) / (r − 1), for r ≠ 1. The sum of the first 8 terms of 3 + 6 + 12 + … is 3(2⁸ − 1) / (2 − 1) = 765. When r is less than 1, the form t₁(1 − rⁿ) / (1 − r) avoids negative signs.'),
        point('infinite-series', 'Infinite geometric series',
          'If −1 < r < 1 the terms shrink toward 0 and the series converges: S∞ = t₁ / (1 − r). 8 + 4 + 2 + … = 8 / (1 − 1/2) = 16. If r ≥ 1 or r ≤ −1 the series diverges and has no sum.'),
        point('sigma-notation', 'Sigma notation',
          'Σ means add. The sum of 2 × 3ᵏ⁻¹ from k = 1 to 5 is 2 + 6 + 18 + 54 + 162 = 242. The number below Σ is the first value of k and the number above is the last, so the sum has 5 − 1 + 1 = 5 terms. Check with the formula: 2(3⁵ − 1) / (3 − 1) = 242.'),
        point('series-applications', 'Geometric series in context',
          'A ball dropped from 10 m rebounds to 60% of each height. The rebounds 6 + 3.6 + … sum to 6 / (1 − 0.6) = 15 m, and the ball travels each rebound up and down. Total distance: 10 + 2 × 15 = 40 m. Decide whether the first term is counted once or twice.')
      ])
    ]),
    unit('logarithms', '🔍', 'Logarithms', [
      topic('log-basics', 'Logarithms & Their Laws', [
        point('log-definition', 'What a logarithm means',
          'log_b x = y means bʸ = x: a logarithm is an exponent. log₂ 8 = 3 because 2³ = 8. log_b 1 = 0 and log_b b = 1 for any base. The base must be positive and not 1, and you can take the logarithm of positive numbers only.'),
        point('common-natural', 'Common and natural logarithms',
          'log x means log₁₀ x, the common logarithm: log 1000 = 3. ln x means logₑ x, the natural logarithm: ln e² = 2. Both are on a calculator. log 50 is between 1 and 2 because 50 is between 10 and 100.'),
        point('log-laws', 'Laws of logarithms',
          'Product: log_b (MN) = log_b M + log_b N. Quotient: log_b (M/N) = log_b M − log_b N. Power: log_b (Mᵖ) = p log_b M. log₂ 48 − log₂ 3 = log₂ 16 = 4. There is no law for log (M + N).'),
        point('change-of-base', 'Change of base and different bases',
          'log_b x = log x / log b, using any base on top and bottom. log₂ 20 = log 20 / log 2 ≈ 4.32. When both numbers are powers of one base, evaluate exactly: log₄ 8 = log₂ 8 / log₂ 4 = 3/2.')
      ]),
      topic('log-functions', 'Logarithmic Functions & Equations', [
        point('log-function-graph', 'Graph of y = log_b x',
          'y = log_b x is the inverse of y = bˣ: its graph is the reflection in y = x. It passes through (1, 0) and (b, 1), has the vertical asymptote x = 0, domain x > 0 and range all real numbers. y = log₂ x passes through (1, 0), (2, 1) and (8, 3).'),
        point('log-transformations', 'Transform a logarithmic graph',
          'y = a log_b (x − h) + k moves the vertical asymptote to x = h and the domain to x > h. y = log₂ (x − 3) + 1 has its asymptote at x = 3, and (4, 1) is the image of (1, 0). Solve the argument greater than 0 to find the domain.'),
        point('log-equations', 'Solve logarithmic equations',
          'Combine the logarithms with the laws, then rewrite in exponential form. log₂ (x + 1) + log₂ (x − 1) = 3 gives (x + 1)(x − 1) = 2³, so x² = 9 and x = ±3. Reject x = −3: it makes the arguments negative. Always check for extraneous roots.'),
        point('doubling-time', 'Time to reach an amount',
          'Solve for an exponent with logarithms. $1000 at 5% compounded yearly doubles when 1.05ᵗ = 2, so t = log 2 / log 1.05 ≈ 14.2 years. The amount invested does not change the doubling time.'),
        point('log-scales', 'Logarithmic scales',
          'pH, decibels and earthquake magnitudes use logarithms, so each step of 1 is a factor of 10. A magnitude 6 earthquake has 10² = 100 times the amplitude of a magnitude 4. A solution with pH 3 is 10 times as acidic as one with pH 4.')
      ])
    ]),
    unit('polynomials', '🎢', 'Polynomial Functions', [
      topic('dividing', 'Dividing & Factoring Polynomials', [
        point('polynomial-division', 'Divide a polynomial by a binomial',
          'Use long or synthetic division and write P(x) = (x − a)Q(x) + R. (x³ − 2x² − 5x + 6) ÷ (x − 1) = x² − x − 6 with remainder 0. In synthetic division, use 0 for any missing power of x.'),
        point('remainder-theorem', 'Remainder theorem',
          'When P(x) is divided by x − a, the remainder is P(a). For P(x) = x³ − 2x² − 5x + 6 divided by x − 2: P(2) = 8 − 8 − 10 + 6 = −4. For x + 1, use a = −1: P(−1) = 8.'),
        point('factor-theorem', 'Factor theorem and integral zeros',
          'x − a is a factor of P(x) exactly when P(a) = 0. Test the factors of the constant term: for x³ − 2x² − 5x + 6, try ±1, ±2, ±3, ±6. P(1) = 0, so x − 1 is a factor and P(x) = (x − 1)(x² − x − 6) = (x − 1)(x − 3)(x + 2).')
      ]),
      topic('polynomial-graphs', 'Polynomial Graphs & Equations', [
        point('end-behaviour', 'Degree and end behaviour',
          'The leading term decides the ends. Odd degree: the ends go in opposite directions; with a positive leading coefficient the graph falls to the left and rises to the right. Even degree: both ends go the same way, up if the leading coefficient is positive.'),
        point('zeros-multiplicity', 'Zeros and multiplicity',
          'A zero of multiplicity 1 crosses the x-axis; multiplicity 2 touches it and turns back; multiplicity 3 crosses with a flattened S shape. y = (x − 1)²(x + 2) touches the axis at x = 1, crosses at x = −2, and has the y-intercept (0, 2).'),
        point('turning-points', 'Turning points and extrema',
          'A polynomial of degree n has at most n zeros and at most n − 1 turning points. A turning point is a local maximum or minimum. A cubic has 0 or 2 turning points; an even-degree graph has an absolute maximum or minimum.'),
        point('polynomial-equations', 'Solve polynomial equations',
          'Algebraically: factor and set each factor to 0. x³ − 2x² − 5x + 6 = 0 gives (x − 1)(x − 3)(x + 2) = 0, so x = 1, 3 or −2. Graphically: the solutions are the x-intercepts of y = P(x). Never divide both sides by x: you lose the root x = 0.'),
        point('sketch-polynomial', 'Sketch a polynomial from factored form',
          'Mark the zeros, the y-intercept and the end behaviour, then use the multiplicities. y = (x − 1)(x − 3)(x + 2): zeros −2, 1 and 3, y-intercept (−1)(−3)(2) = 6, a cubic with a positive leading coefficient, so it falls to the left and rises to the right.')
      ])
    ]),
    unit('rational', '➗', 'Rational Functions', [
      topic('asymptotes', 'Asymptotes & Holes', [
        point('rational-function', 'What a rational function is',
          'A rational function is a ratio of polynomials, y = P(x) / Q(x). The domain excludes every x that makes Q(x) = 0. y = (x + 1)/(x − 2) has the domain x ≠ 2. Simplify first to tell asymptotes from holes.'),
        point('vertical-asymptote', 'Vertical asymptotes',
          'After common factors cancel, each zero of the denominator gives a vertical asymptote. y = (x + 1)/(x − 2) has x = 2. Near it the y-values grow without bound; check the sign on each side to see whether the graph goes up or down.'),
        point('horizontal-asymptote', 'Horizontal asymptotes and end behaviour',
          'Compare the degrees. Numerator degree smaller: y = 0. Degrees equal: y = the ratio of the leading coefficients. For y = (2x + 1)/(x − 1) the horizontal asymptote is y = 2. Numerator degree larger: no horizontal asymptote.'),
        point('point-discontinuity', 'Point discontinuities (holes)',
          'A factor that cancels from the numerator and denominator leaves a hole, not an asymptote. y = (x² − 4)/(x − 2) = x + 2 with x ≠ 2, so the graph is a line with a hole at (2, 4). Substitute into the simplified form to find the y-coordinate.')
      ]),
      topic('rational-graphs', 'Analyzing Rational Graphs', [
        point('rational-intercepts', 'Intercepts of a rational function',
          'x-intercepts are the zeros of the numerator that are not also zeros of the denominator. The y-intercept is f(0). y = (x + 1)/(x − 2) has the x-intercept −1 and the y-intercept 1/(−2) = −1/2.'),
        point('rational-transform', 'A rational function as a transformed y = 1/x',
          'Divide to rewrite y = (ax + b)/(cx + d) as a transformation of y = 1/x. y = (2x + 1)/(x − 1) = 2 + 3/(x − 1): stretch vertically by 3, shift 1 right and 2 up. The asymptotes move to x = 1 and y = 2.')
      ])
    ]),
    unit('trig-functions', '🎡', 'Angles & Trig Functions', [
      topic('unit-circle', 'Angles & the Unit Circle', [
        point('radians', 'Radians and degrees',
          'π rad = 180°. Multiply by π/180 to change degrees to radians and by 180/π to change back: 60° = π/3 and 2 rad ≈ 114.6°. One radian is the angle whose arc equals the radius, so arc length a = rθ with θ in radians.'),
        point('standard-position', 'Angles in standard position',
          'The vertex is at the origin and the initial arm lies on the positive x-axis. Counterclockwise is positive. Coterminal angles share a terminal arm: θ + 360°n or θ + 2πn. The reference angle is the acute angle to the x-axis: 150° has 30°, 225° has 45°.'),
        point('unit-circle-point', 'Points on the unit circle',
          'The unit circle has radius 1 and the equation x² + y² = 1. The terminal arm of θ meets it at P(θ) = (cos θ, sin θ). P(π/2) = (0, 1) and P(π) = (−1, 0). In a circle of radius r, the point is (r cos θ, r sin θ).'),
        point('special-angles', 'Exact values for special angles',
          'Use the 30-60-90 and 45-45-90 triangles. sin(π/6) = 1/2, cos(π/6) = √3/2; sin(π/4) = cos(π/4) = √2/2; sin(π/3) = √3/2, cos(π/3) = 1/2; tan(π/3) = √3. Add the sign of the quadrant: sin(5π/6) = 1/2.'),
        point('signs-quadrants', 'Signs in each quadrant',
          'Sine is positive in quadrants I and II, cosine in I and IV, tangent in I and III (CAST). sin 210° = −1/2 because 210° is in quadrant III with a reference angle of 30°. Draw the angle before you decide the sign.'),
        point('reciprocal-ratios', 'Reciprocal trigonometric ratios',
          'csc θ = 1/sin θ, sec θ = 1/cos θ and cot θ = 1/tan θ. csc 30° = 2 and sec(π/3) = 2. The calculator has no csc key: compute 1 ÷ sin. sin⁻¹ is the inverse function, not the reciprocal.')
      ]),
      topic('trig-graphs', 'Graphs of Trig Functions', [
        point('sine-cosine-graphs', 'Graphs of sine and cosine',
          'y = sin x and y = cos x have period 2π, amplitude 1, range −1 ≤ y ≤ 1 and midline y = 0. Sine starts at 0 and rises; cosine starts at its maximum, 1. The cosine graph is the sine graph shifted π/2 to the left.'),
        point('sinusoidal-transformations', 'Transform a sinusoidal graph',
          'y = a sin(b(x − c)) + d: amplitude |a|, period 2π/|b|, phase shift c to the right and midline y = d. y = 3 sin(2(x − π/4)) + 1 has amplitude 3, period π, maximum 4 and minimum −2. Factor out b before reading the phase shift.'),
        point('tangent-graph', 'Graph of y = tan x',
          'y = tan x = sin x / cos x has period π and no amplitude. It has vertical asymptotes where cos x = 0, at x = π/2 + nπ, and zeros at x = nπ. The graph rises from left to right between each pair of asymptotes.'),
        point('sinusoidal-model', 'Model a situation with a sinusoidal function',
          'A Ferris wheel of radius 10 m, with its centre 12 m above the ground, turns once every 60 s, starting at the bottom: h(t) = −10 cos(πt/30) + 12. The midline is the centre, the amplitude is the radius, and b = 2π/60. At t = 30 s, h = 22 m, the top.')
      ])
    ]),
    unit('trig-equations', '🧮', 'Trig Equations & Identities', [
      topic('trig-solving', 'Trigonometric Equations', [
        point('first-degree-trig', 'Solve a first-degree trig equation',
          'Isolate the trig function, find the reference angle, then use the quadrant signs. 2 sin θ − 1 = 0 gives sin θ = 1/2; sine is positive in quadrants I and II, so θ = π/6 or 5π/6 for 0 ≤ θ < 2π.'),
        point('general-solution', 'General solutions over all real numbers',
          'Add the period to each solution in one cycle. For sin θ = 1/2: θ = π/6 + 2πn or 5π/6 + 2πn, where n is an integer. For tan θ = 1 the period is π: θ = π/4 + πn.'),
        point('second-degree-trig', 'Solve a second-degree trig equation',
          'Factor like a quadratic, then solve each factor. 2sin²θ − sin θ − 1 = 0 gives (2 sin θ + 1)(sin θ − 1) = 0, so sin θ = −1/2 or sin θ = 1. On 0 ≤ θ < 2π: θ = π/2, 7π/6 and 11π/6. A value like sin θ = 2 has no solution.'),
        point('calculator-trig', 'Non-special angles with a calculator',
          'The calculator gives one angle; find the others with reference angles. cos θ = 0.4 gives θ ≈ 1.16 in quadrant I; cosine is also positive in quadrant IV, so θ ≈ 2π − 1.16 ≈ 5.12. Use radian mode when the domain is in radians.')
      ]),
      topic('identities', 'Trigonometric Identities', [
        point('basic-identities', 'Reciprocal, quotient and Pythagorean identities',
          'tan θ = sin θ / cos θ and cot θ = cos θ / sin θ. Pythagorean: sin²θ + cos²θ = 1, 1 + tan²θ = sec²θ and 1 + cot²θ = csc²θ. Each identity holds only where both sides are defined: state the non-permissible values.'),
        point('sum-difference', 'Sum and difference identities',
          'sin(A ± B) = sin A cos B ± cos A sin B and cos(A ± B) = cos A cos B ∓ sin A sin B. Find exact values: cos 15° = cos(45° − 30°) = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4. sin(A + B) is not sin A + sin B.'),
        point('double-angle', 'Double-angle identities',
          'sin 2θ = 2 sin θ cos θ. cos 2θ = cos²θ − sin²θ = 1 − 2sin²θ = 2cos²θ − 1. Choose the cos 2θ form that leaves one trig function. If sin θ = 3/5 in quadrant I, cos θ = 4/5 and sin 2θ = 24/25.'),
        point('prove-identity', 'Prove an identity',
          'Work on each side separately until both match; do not move terms across the equals sign. Rewrite in sine and cosine, factor, or use a Pythagorean identity. (1 − cos²x) / sin x = sin²x / sin x = sin x, for sin x ≠ 0. Checking one value of x does not prove an identity.'),
        point('identity-equations', 'Solve equations with identities',
          'Use an identity to leave one function, then factor. sin 2θ = sin θ becomes 2 sin θ cos θ − sin θ = 0, so sin θ(2cos θ − 1) = 0. On 0 ≤ θ < 2π: θ = 0, π, π/3 or 5π/3. Do not divide by sin θ: you would lose θ = 0 and π.')
      ])
    ])
  ]
};
