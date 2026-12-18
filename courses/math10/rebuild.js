// Three Rebuild Map paths. Paths alternate concepts and directed relationships;
// each gap lists only distractors: the correct label comes from the completed path.
export const paths = [
  {
    path: ['Arithmetic sequence', 'has a common difference equal to the graph’s', 'Slope'],
    gaps: { 2: ['y-intercept', 'Range'] },
    question: 'The sequence 7, 11, 15, … is graphed with n on the horizontal axis. What is the slope, and why are the points not joined?',
    explanation: 'The slope is the common difference, 4, because each step of 1 in n adds 4. The domain is the natural numbers, so there are no terms between the points: tₙ = 4n + 3 is a discrete linear function.'
  },
  {
    path: ['Product of two binomials', 'equals the area of a rectangle whose', 'Side lengths are the binomials'],
    gaps: { 1: ['equals the perimeter of a rectangle whose', 'equals the difference of a rectangle’s'] },
    question: 'Why is (x + 3)² not equal to x² + 9?',
    explanation: 'A square with side x + 3 splits into x², two rectangles of 3x and a 9: the total is x² + 6x + 9. Squaring only x and 3 leaves out the two 3x rectangles.'
  },
  {
    path: ['Two linear equations', 'are graphed as lines that meet at the', 'Point of intersection', 'whose coordinates are the', 'Solution of the system'],
    gaps: { 1: ['are graphed as lines whose slopes give the', 'are added to give the'], 2: ['y-intercept', 'Slope'], 4: ['Domain of the function', 'Common difference'] },
    question: 'What does it mean when the two lines of a system are parallel?',
    explanation: 'Parallel lines have the same slope and never meet, so no ordered pair satisfies both equations: the system has no solution. If the lines are the same line, every point on it is a solution.'
  }
];
