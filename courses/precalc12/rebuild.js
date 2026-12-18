// Three Rebuild Map paths. Paths alternate concepts and directed relationships;
// each gap lists only distractors: the correct label comes from the completed path.
export const paths = [
  {
    path: ['Exponential function', 'is reflected in y = x to give the', 'Logarithmic function'],
    gaps: { 2: ['Reciprocal function', 'Quadratic function'] },
    question: 'y = 2ˣ has the horizontal asymptote y = 0. Why does y = log₂ x have a vertical asymptote at x = 0?',
    explanation: 'The inverse swaps x and y in every point, so (3, 8) becomes (8, 3) and the line y = 0 becomes the line x = 0. The range y > 0 of y = 2ˣ becomes the domain x > 0 of y = log₂ x.'
  },
  {
    path: ['Geometric sequence', 'is an exponential function restricted to', 'Natural-number inputs'],
    gaps: { 1: ['is a linear function restricted to', 'is the reciprocal function of'] },
    question: 'Why do the points of 3, 6, 12, 24, … lie on a curve and not on a line?',
    explanation: 'Each step multiplies by 2 instead of adding a constant, so tₙ = 3 × 2ⁿ⁻¹ matches the exponential y = 3 × 2ˣ⁻¹ at x = 1, 2, 3, … An arithmetic sequence adds a constant and lies on a line.'
  },
  {
    path: ['Factor x − a', 'exists exactly when', 'P(a) = 0', 'which makes a an', 'x-intercept of the graph'],
    gaps: {
      1: ['is the remainder when', 'is the degree when'],
      2: ['P(0) = a', 'P(a) = 1'],
      4: ['Vertical asymptote of the graph', 'y-intercept of the graph']
    },
    question: 'P(x) = x³ − 2x² − 5x + 6 and P(1) = 0. What does this tell you about the graph of y = P(x)?',
    explanation: 'By the factor theorem, x − 1 is a factor, so P(x) = (x − 1)(x − 3)(x + 2). Each factor gives a zero, and each zero is an x-intercept: the graph crosses the x-axis at x = 1, 3 and −2.'
  }
];
