# Pre-calculus 11 curriculum review

Source: [BC Pre-calculus 11](https://curriculum.gov.bc.ca/curriculum/mathematics/11/pre-calculus). On December 18, 2026, the Big Ideas, content and content elaborations were read from the Ministry's DOCX with elaborations (`en_mathematics_11_pre-calculus_elab.docx`). It showed no version date. The app calls the course **Pre-calculus 11** (十一年级预微积分).

**Why this course:** BC has several Grade 11 math courses. Pre-calculus 11 was chosen because it is the university-track course and leads to Pre-calculus 12, which the app already has. Foundations of Mathematics 11 and Workplace Mathematics 11 are not built.

**Status:** this is a draft written for the app. A BC math teacher still needs to sign it off, as with the other courses ([curriculum audit](curriculum-audit.md)).

## Course outline in the app

`courses/precalc11/content.js` has 8 units, 18 topics and 68 cards. The curriculum lists nine content items; the real number system and powers share a unit so that the map keeps eight units, one per colour.

| Curriculum content | Unit | Topics | Cards |
|---|---|---|---:|
| Real number system; powers with rational exponents | Real Numbers & Powers | The Real Number System; Powers with Rational Exponents | 7 |
| Radical operations and equations | Radicals | Radical Operations; Radical Equations | 9 |
| Polynomial factoring; rational expressions and equations | Factoring & Rational Expressions | Factoring Polynomials; Rational Expressions; Rational Equations | 12 |
| Quadratic functions and equations | Quadratic Functions; Quadratic Equations | Graphs of Quadratic Functions; Transformations & Optimization; Solving Quadratic Equations; Roots, Zeros & Applications | 16 |
| Linear and quadratic inequalities | Linear & Quadratic Inequalities | Linear Inequalities; Quadratic Inequalities | 6 |
| Trigonometry: non-right triangles and angles in standard position | Trigonometry | Angles in Standard Position; Ratios of Any Angle; Sine & Cosine Laws | 12 |
| Financial literacy: compound interest, investments, loans | Financial Literacy | Compound Interest; Investments, Loans & Leasing | 6 |

## Content coverage

| Elaboration | Cards |
|---|---|
| Real numbers: classification | `number-sets`, `repeating-decimals` |
| Powers: positive and negative rational exponents, exponent laws, order of operations, numerical and variable bases | `exponent-laws`, `negative-exponents`, `rational-exponents`, `power-evaluation`, `variable-bases` |
| Radicals: simplifying, ordering irrational numbers, operations | `simplify-radicals`, `order-irrationals`, `add-radicals`, `multiply-radicals`, `rationalize` |
| Radical equations with one radical, algebraically and graphically; domain restrictions and extraneous roots | `radical-restrictions`, `solve-radical`, `extraneous-radical`, `graph-radical` |
| Factoring: greatest common factor, trinomials ax² + bx + c, difference of squares | `common-factor`, `simple-trinomial`, `general-trinomial`, `difference-squares` |
| Extension: a(f(x))² + b(f(x)) + c and a²(f(x))² − b²(g(y))² | `quadratic-form` (marked as an extension on the card and on the formula sheet) |
| Rational expressions: simplifying, operations, non-permissible values | `non-permissible`, `simplify-rational`, `multiply-rational`, `add-rational` |
| Rational equations and extraneous roots | `solve-rational`, `extraneous-rational`, `rational-problems` |
| Quadratic graphs: domain and range, intercepts, vertex, symmetry, multiple forms, function notation, extrema; transformations | `parabola-features`, `quadratic-notation`, `quadratic-forms`, `second-differences`, `vertex-form`, `stretch-reflect`, `complete-square-form`, `optimization` |
| Solving quadratic equations: factoring, quadratic formula, completing the square, graphing, square roots; connecting equations and functions; problems in context | `solve-factoring`, `square-root-method`, `complete-square-solve`, `quadratic-formula`, `discriminant`, `roots-zeros`, `choose-method`, `quadratic-problems` |
| Inequalities: single variable; restrictions from situations; sign analysis; symbolic and interval notation | `solve-linear-inequality`, `interval-notation`, `context-restrictions`, `sign-analysis`, `solve-quadratic-inequality`, `graph-inequality` |
| Sine and cosine laws, including the ambiguous case; contextual problems | `sine-law`, `cosine-law`, `ambiguous-case`, `indirect-measurement` |
| Angles in standard position in degrees: special angles, unit circle, reference and coterminal angles, terminal arm, ratios, simple equations | `angle-standard-position`, `reference-angle`, `coterminal-angles`, `terminal-arm`, `quadrant-signs`, `special-angles`, `quadrantal-angles`, `trig-equation` |
| Financial literacy: compound interest; investments and loans with regular payments using technology; buy or lease | `compound-interest`, `compounding-frequency`, `doubling-time`, `regular-investments`, `loan-payments`, `buy-lease` |

The Big Ideas are reflected in specific cards:

- **Algebra allows us to generalize relationships through abstract thinking:** `quadratic-forms`, `complete-square-solve` (how the quadratic formula is derived), `extraneous-radical`.
- **Operations extend to powers, radicals and polynomials:** `rational-exponents`, `multiply-radicals`, `add-rational`.
- **Quadratic relationships are prevalent in the world around us:** `optimization`, `quadratic-problems`, `second-differences`.
- **Trigonometry uses proportional reasoning for indirect measurement:** `sine-law`, `indirect-measurement`, and the river example from the elaboration.

Curricular competencies such as reasoning, visualizing and connecting to First Peoples perspectives are not cards; they belong in class activities.

## Conventions

- Angles are in degrees, as in the curriculum. Pre-calculus 12 introduces radians.
- Decimal answers are rounded as stated (for example b ≈ 13.5 and A ≈ 38.2°); money is rounded to the cent and shown in dollars.
- Investment and loan values with regular payments were computed with the annuity formulas, which the formula sheet lists as support. The cards tell students to use technology, as the curriculum does.

## Formula sheet

`courses/precalc11/formulas.js` has 42 formulas: 36 core, 5 support and 1 extension.

**Core** formulas cover every content item:

- Powers and radicals: exponent laws, negative and rational exponents, simplifying, multiplying, rationalizing, the restriction on a square root and solving radical equations.
- Factoring and rational expressions: greatest common factor, trinomials, difference of squares, non-permissible values, operations and rational equations.
- Quadratics: standard, vertex and factored forms, the axis of symmetry, completing the square, the zero product property, the square root method, the quadratic formula and the discriminant.
- Inequalities: reversing the sign, interval notation and sign analysis.
- Trigonometry: reference and coterminal angles, ratios from a point, CAST, special angles, the sine law, the cosine law and the ambiguous case.
- Finance: compound interest.

**Support** formulas: second differences, simple interest, the rule of 72, the future value of regular payments and the loan payment. The curriculum asks for technology rather than formulas for regular payments, so those two are support.

**Extension** formula: quadratic form, an extension in the curriculum.

## Diagrams

Each diagram has a fill-in task, and `tests/diagrams.test.mjs` checks its arithmetic.

| Diagram | Shows | Placed after |
|---|---|---|
| One parabola in three forms | y = x² − 4x − 5: vertex (2, −9), axis x = 2, x-intercepts −1 and 5, y-intercept (0, −5), range y ≥ −9, vertex form and factored form | Factored form |
| Solving a triangle with both laws | a = 5, b = 8, C = 60°: cosine law c² = 49, c = 7; sine law A ≈ 38.2°; B ≈ 81.8° | Cosine law |
| An angle through P(−3, 4) | r = 5, sin θ = 4/5, cos θ = −3/5, tan θ = −4/3, quadrant II, reference angle 53.1°, θ ≈ 126.9°, coterminal −233.1° | Ratios from a point |

## Exam and other activities

- **Mock exam:** six skills with exact answers. Each skill appears in both versions with different numbers:
  - a rational exponent
  - a radical equation
  - the minimum value of a parabola
  - the discriminant
  - the cosine law with C = 60°
  - compound interest, compounded annually
- **Rebuild Map:** three paths:
  - factored form gives the zeros, which are the x-intercepts of the parabola
  - the discriminant tells the number of real roots
  - the cosine law with C = 90° becomes the Pythagorean theorem, because cos 90° = 0
- **Science in English:** one term pair per card.
- **Not built:** checked practice and inline map links, as with Pre-calculus 12.

## Open questions for a teacher

1. Is one card on buying, leasing and renting enough? The curriculum names it, but only briefly.
2. Should the investment and loan cards show the annuity formulas, or only a technology method? The app lists the formulas as support and gives answers from them.
3. How much of the factoring extension should be studied? The card covers one example of each form.
4. Are the Chinese terms right for classes taught in Chinese? For example, 不允许值 (non-permissible value), 增根 (extraneous root), 整根式 (entire radical), 两解情形 (ambiguous case) and 交点式 (factored form). The course name uses 预微积分, as Pre-calculus 12 does.
