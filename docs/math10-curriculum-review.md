# Math 10 curriculum review

Source: [BC Foundations of Mathematics and Pre-calculus 10](https://curriculum.gov.bc.ca/curriculum/mathematics/10/foundations-of-mathematics-and-pre-calculus), read from the Ministry's DOCX of the Big Ideas, content and elaborations on December 17, 2026. The app calls the course **Math 10** (十年级数学) to fit the course menu.

**Status:** this is a draft written for the app. A BC math teacher still needs to sign off on it, as with the other courses ([curriculum audit](curriculum-audit.md)).

## Course outline in the app

`math10.js` has 8 units, 15 topics and 59 cards. Each content item in the curriculum has a unit, except the two polynomial items, which share one.

| Curriculum content | Unit | Topics | Cards |
|---|---|---|---:|
| Operations on powers with integral exponents; prime factorization | Powers & Prime Factors | Exponent Laws; Prime Factorization | 8 |
| Multiplication of polynomial expressions; polynomial factoring | Polynomials | Multiplying Polynomials; Factoring | 9 |
| Functions and relations: connecting data, graphs and situations | Relations & Functions | Relations & Functions; Domain, Range & Graphs | 6 |
| Linear functions: slope and equations of lines | Linear Functions | Slope; Equations of Lines | 10 |
| Arithmetic sequences | Arithmetic Sequences | Arithmetic Sequences | 5 |
| Systems of linear equations | Systems of Linear Equations | Solving Systems; Systems in Context | 7 |
| Primary trigonometric ratios | Right-Triangle Trigonometry | Primary Trigonometric Ratios; Indirect Measurement | 8 |
| Financial literacy: gross and net pay | Financial Literacy | Gross & Net Pay; Deductions & Income Tax | 6 |

## Content coverage

| Elaboration | Cards |
|---|---|
| Positive and negative exponents; exponent laws; order of operations; numerical and variable bases | `exponent-laws`, `zero-negative`, `order-operations`, `variable-bases` |
| Prime factorization with powers; factors; GCF and LCM; factor trees and factor pairs | `prime-factorization`, `factor-pairs`, `gcf-lcm`, `roots-from-primes` |
| Domain and range in situational and non-situational contexts; graphs and context; meaning of a function; is it a function; function notation | `domain-range`, `situational-domain`, `graph-story`, `relation-function`, `vertical-line`, `function-notation` |
| Slope: positive, negative, zero, undefined | `slope`, `slope-types`, `rate-of-change` |
| Point-slope, slope-intercept and general form | `point-slope`, `slope-intercept`, `general-form`, `line-two-points` |
| Parallel and perpendicular lines; horizontal and vertical lines | `parallel-perpendicular`, `horizontal-vertical` |
| Connections between graphs, tables and equations | `representations`, `rate-of-change` |
| Arithmetic sequences: common difference, first term, general term; increasing and decreasing; link to linear relations | `common-difference`, `general-term`, `term-number`, `sequence-linear` |
| Extension: arithmetic series | `series` (marked as an extension on the card; *support* level on the formula sheet) |
| Systems: graphing; inspection, substitution, elimination; meaning of the ordered pair; situational problems | `system-meaning`, `graphing`, `inspection`, `substitution`, `elimination`, `tickets`, `compare-plans` |
| Distributive property between two polynomials, including trinomials; area model | `distributive`, `binomial-product`, `trinomial-product`, `special-products`, `area-model` |
| GCF of a polynomial; x² + bx + c; difference of squares | `common-factor`, `trinomial`, `difference-squares`, `factor-strategy` |
| Sine, cosine and tangent; missing sides and angles with the ratios and the Pythagorean theorem; direct and indirect measurement | `pythagorean`, `trig-ratios`, `similar-triangles`, `missing-side`, `missing-angle`, `elevation-depression`, `indirect-measurement`, `calculator-mode` |
| Types of income; income tax and other deductions | `income-types`, `gross-pay`, `commission`, `deductions`, `net-pay`, `tax-brackets` |

The Big Ideas are reflected in specific cards:

- **Constant rate of change:** `rate-of-change`, `representations`, `sequence-linear`.
- **Proportional reasoning in trigonometry:** `similar-triangles`.
- **Operations extending to powers and polynomials:** `area-model`, `factor-strategy`.

Curricular competencies such as reasoning, visualizing and connecting to First Peoples perspectives are not cards; they belong in class activities.

## Financial literacy values

Payroll deductions (CPP, EI, federal and BC income tax) change every year. The cards and the exam therefore use stated example amounts and hypothetical tax rates (15% and 20%), not current CRA values. The overtime rule follows BC employment standards: time-and-a-half after 8 hours in a day or 40 hours in a week. A teacher should confirm the current rules and amounts used in class.

## Formula sheet

`formulas.math10` has 28 formulas: 25 core and 3 support. There is no extension group.

**Core** formulas cover every content item:

- Exponents: exponent laws, power of a product or quotient, zero and negative exponents.
- Factors: GCF and LCM from prime factors.
- Polynomials: distributive property, product of binomials, square of a binomial, common factor, x² + bx + c, difference of squares.
- Functions: function notation.
- Linear functions: slope, the three forms of a line, parallel and perpendicular slopes, horizontal and vertical lines.
- Sequences: common difference and general term.
- Trigonometry: Pythagorean theorem, the primary ratios and their inverses.
- Finance: gross pay with overtime, commission and net pay.

**Support** formulas:

- the arithmetic series (an extension in the curriculum)
- the acute angle sum in a right triangle
- tax by brackets

## Diagrams

Each diagram has a fill-in task, and `tests/diagrams.test.mjs` checks its arithmetic.

| Diagram | Shows | Placed after |
|---|---|---|
| Slope and the equation of a line | y = 3x − 1 through (1, 2) and (4, 11), with run 3, rise 9, a dashed parallel line and the perpendicular slope | Slope-intercept form |
| Area model | (x + 4)(x + 2) = x² + 6x + 8 | Product of two binomials |
| Right triangle | Sides 6, 8 and 10, with the three ratios and θ ≈ 36.9° | Primary trigonometric ratios |

## Exam and other activities

- **Mock exam:** six skills with exact answers:
  - least common multiple
  - slope
  - general term of an arithmetic sequence
  - elimination
  - a missing side using sin 30°
  - net pay
- **Rebuild Map:** three paths:
  - arithmetic sequence → slope
  - binomial product → area model
  - two equations → intersection → solution
- **Science in English:** one term pair per card. The activity name is shared with the science courses.
- **Not built:** checked practice and inline map links, as with Chemistry 12.

## Open questions for a teacher

1. Should factoring stay at the simpler cases the curriculum names (x² + bx + c and difference of squares), or should the card also cover ax² + bx + c?
2. Which form should a final line equation take in class: slope-intercept or general?
3. Should the finance cards use this year's CPP, EI and tax amounts? They would then need updating every year.
