# Pre-calculus 12 curriculum review

Source: [BC Pre-calculus 12](https://curriculum.gov.bc.ca/curriculum/mathematics/12/pre-calculus). On December 18, 2026, the Big Ideas, content and content elaborations were read from the Ministry's web page and from its DOCX with elaborations (`en_mathematics_12_pre-calculus_elab.docx`). Neither showed a version date. The app calls the course **Pre-calculus 12** (十二年级预微积分).

**Why this course:** BC has several Grade 12 math courses. Pre-calculus 12 was chosen first because it is the usual university-track course and the prerequisite for Calculus 12. Foundations of Mathematics 12, Calculus 12 and Statistics 12 are not built.

**Status:** this is a draft written for the app. A BC math teacher still needs to sign it off, as with the other courses ([curriculum audit](curriculum-audit.md)).

## Course outline in the app

`courses/precalc12/content.js` has 8 units, 16 topics and 66 cards. Each of the seven content items has a unit, except trigonometry, the largest, which has two.

| Curriculum content | Unit | Topics | Cards |
|---|---|---|---:|
| Transformations of functions and relations | Transformations & Inverses | Transforming Graphs; Inverses & Related Graphs | 10 |
| Exponential functions and equations | Exponential Functions | Exponential Graphs; Exponential Equations & Models | 7 |
| Geometric sequences and series | Geometric Sequences & Series | Geometric Sequences; Geometric Series | 7 |
| Logarithms: operations, functions and equations | Logarithms | Logarithms & Their Laws; Logarithmic Functions & Equations | 9 |
| Polynomial functions and equations | Polynomial Functions | Dividing & Factoring Polynomials; Polynomial Graphs & Equations | 8 |
| Rational functions | Rational Functions | Asymptotes & Holes; Analyzing Rational Graphs | 6 |
| Trigonometry: functions, equations and identities | Angles & Trig Functions; Trig Equations & Identities | Angles & the Unit Circle; Graphs of Trig Functions; Trigonometric Equations; Trigonometric Identities | 19 |

## Content coverage

| Elaboration | Cards |
|---|---|
| Parent functions and relations: absolute value, radical, reciprocal, exponential, logarithmic, trigonometric | `parent-functions`, `absolute-value`, `reciprocal-graph`, `exponential-function`, `log-function-graph`, `sine-cosine-graphs` |
| Vertical and horizontal translations, stretches and reflections | `translations`, `stretches`, `reflections`, `combined-transformations` |
| Inverses: graphs and equations | `inverse`, `inverse-graph` |
| Extension: composed functions; operations on functions | `composition` (marked as an extension on the card and on the formula sheet) |
| Exponential: graphing with transformations; same and different bases, including base e; situational problems | `exponential-function`, `exponential-transformations`, `base-e`, `same-base`, `different-base`, `growth-decay`, `compound-interest` |
| Geometric: common ratio, first term, general term; link to exponential functions; infinite series; sigma notation | `common-ratio`, `geometric-general-term`, `sequence-exponential`, `geometric-series`, `infinite-series`, `sigma-notation`, `series-applications` |
| Logarithms: laws; different bases; common and natural logarithms; inverse of exponential; graphing with transformations; equations; situational problems | `log-definition`, `log-laws`, `change-of-base`, `common-natural`, `log-function-graph`, `log-transformations`, `log-equations`, `doubling-time`, `log-scales` |
| Polynomial: factor and remainder theorems; degree, extrema, zeros, end behaviour; solving algebraically and graphically | `polynomial-division`, `remainder-theorem`, `factor-theorem`, `end-behaviour`, `zeros-multiplicity`, `turning-points`, `polynomial-equations`, `sketch-polynomial` |
| Rational: asymptotes, intercepts, point discontinuities, domain, end behaviour | `rational-function`, `vertical-asymptote`, `horizontal-asymptote`, `point-discontinuity`, `rational-intercepts`, `rational-transform` |
| Angles in standard position in radians and degrees; unit circle, reference and coterminal angles, special angles | `radians`, `standard-position`, `unit-circle-point`, `special-angles`, `signs-quadrants`, `reciprocal-ratios` |
| Graphing the primary trigonometric functions with transformations and characteristics; situational problems | `sine-cosine-graphs`, `sinusoidal-transformations`, `tangent-graph`, `sinusoidal-model` |
| First- and second-degree equations over restricted domains and all real numbers | `first-degree-trig`, `general-solution`, `second-degree-trig`, `calculator-trig` |
| Identities: Pythagorean, quotient, double angle, reciprocal, sum and difference | `basic-identities`, `reciprocal-ratios`, `sum-difference`, `double-angle`, `prove-identity`, `identity-equations` |

**Conics:** the elaboration lists conics among the parent relations. The app has no conics card: in BC, conics are usually taught in Pre-calculus 11 and Foundations of Mathematics 12. This is open question 1.

The Big Ideas are reflected in specific cards:

- **Inverses as the foundation of solving equations:** `inverse`, `inverse-graph`, `different-base`, `log-equations`.
- **Families of functions:** `parent-functions`, `sequence-exponential`, `end-behaviour`.
- **Transformations in all representations:** `combined-transformations`, `rational-transform` (the Big Idea's own example of y = (ax + b)/(cx + d) as a transformed y = 1/x).

Curricular competencies such as reasoning, visualizing and connecting to First Peoples perspectives are not cards; they belong in class activities.

## Conventions

- Angles are in radians unless a degree sign is shown. The exam's trigonometry question uses degrees.
- Logarithms with a subscript base are written `log_b x` in general statements and `log₂ 8` with numbers.
- Decimal answers on cards are rounded as stated (for example log 20 / log 3 ≈ 2.73).

## Formula sheet

`courses/precalc12/formulas.js` has 43 formulas: 36 core, 5 support and 2 extension.

**Core** formulas cover every content item:

- Transformations: combined transformations, reflections, inverse, reciprocal and absolute value of a function.
- Exponential: the exponential function, the natural base and growth or decay.
- Geometric: general term, finite and infinite sums, sigma notation.
- Logarithms: definition, laws, change of base, common and natural logarithms, the logarithmic function.
- Polynomials: remainder and factor theorems, the division statement, end behaviour, multiplicity.
- Rational: asymptotes and point discontinuities.
- Trigonometry: radians, coterminal angles, the unit circle, exact values, reciprocal ratios, the sinusoidal and tangent functions, general solutions, and the Pythagorean, quotient, sum and difference and double-angle identities.

**Support** formulas: arc length, half-life, compound interest, continuous growth and logarithmic scales. They are common contexts for the core skills, but the curriculum does not name them.

**Extension** formulas: composite functions and operations on functions, both extensions in the curriculum.

## Diagrams

Each diagram has a fill-in task, and `tests/diagrams.test.mjs` checks its arithmetic.

| Diagram | Shows | Placed after |
|---|---|---|
| Special angles on the unit circle | Exact coordinates at π/6, π/4, π/3 and π/2, and P(5π/6) with its reference angle π/6 | Exact values |
| An exponential function and its inverse | y = 2ˣ and y = log₂ x reflected in y = x: (3, 8) ↔ (8, 3), intercepts, asymptotes and domain | Logarithmic function |
| Reading a transformed sine graph | y = 3 sin(2(x − π/4)) + 1: midline 1, amplitude 3, maximum 4, minimum −2, period π, phase shift π/4 | Sinusoidal function |

## Exam and other activities

- **Mock exam:** six skills with exact answers. Each skill appears in both versions with different numbers:
  - general term of a geometric sequence
  - sum of an infinite geometric series
  - quotient law of logarithms
  - an exponential equation with a common base
  - the remainder theorem
  - a first-degree trigonometric equation on a restricted domain, in degrees
- **Rebuild Map:** three paths:
  - exponential function → logarithmic function
  - geometric sequence → exponential function
  - factor → P(a) = 0 → x-intercept
- **Science in English:** one term pair per card.
- **Not built:** checked practice and inline map links, as with Chemistry 12 and Math 10.

## Open questions for a teacher

1. Should the app add conics? The elaboration lists them as parent relations, but they are usually taught in an earlier course.
2. How much of operations on and composition of functions should be studied, given that the curriculum marks them as an extension?
3. Should exam answers in radians, such as π/6, be accepted? The exam currently grades exact decimals only, so its trigonometry question uses degrees.
4. Are the Chinese terms right for classes taught in Chinese? For example, 末端行为 (end behaviour), 可去间断点 (point discontinuity) and 不允许值 (non-permissible value). The course name uses the short form 预微积分 rather than 预备微积分, so that it fits on one line in the map's centre node.
