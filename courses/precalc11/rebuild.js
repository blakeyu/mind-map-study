// Three Rebuild Map paths. Paths alternate concepts and directed relationships;
// each gap lists only distractors: the correct label comes from the completed path.
export const paths = [
  {
    path: ['Factored form', 'gives the zeros, which are the', 'x-intercepts of the parabola'],
    gaps: { 2: ['Vertex of the parabola', 'y-intercept of the parabola'] },
    question: 'y = (x − 5)(x + 1). Where does the parabola cross the x-axis, and where is its axis of symmetry?',
    explanation: 'Each factor is zero at one x-value: x − 5 = 0 at x = 5 and x + 1 = 0 at x = −1, so the parabola crosses at (5, 0) and (−1, 0). The axis of symmetry is halfway between the zeros: x = (5 + (−1))/2 = 2.'
  },
  {
    path: ['Discriminant b² − 4ac', 'tells the number of', 'Real roots'],
    gaps: { 1: ['gives the y-intercept of', 'gives the vertex of'] },
    question: 'Why does x² + 4x + 5 = 0 have no real roots, and what does its graph look like?',
    explanation: 'b² − 4ac = 16 − 20 = −4 is negative, so √(b² − 4ac) in the quadratic formula is not a real number. The parabola y = x² + 4x + 5 opens up with its vertex at (−2, 1), above the x-axis, so it never crosses it.'
  },
  {
    path: ['Cosine law', 'with C = 90° becomes the', 'Pythagorean theorem', 'because', 'cos 90° = 0'],
    gaps: {
      0: ['Sine law', 'Ambiguous case'],
      2: ['Quadratic formula', 'Distance formula'],
      4: ['sin 90° = 0', 'tan 90° = 1']
    },
    question: 'How is the cosine law related to the Pythagorean theorem?',
    explanation: 'c² = a² + b² − 2ab cos C. When C = 90°, cos C = 0, so the last term vanishes and c² = a² + b². The term −2ab cos C corrects the Pythagorean theorem for a triangle that is not right-angled.'
  }
];
