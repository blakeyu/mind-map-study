// Three Rebuild Map paths. Paths alternate concepts and directed relationships;
// each gap lists only distractors: the correct label comes from the completed path.
export const paths = [
  {
    path: ['Gravitational force', 'supplies the centripetal force for a', 'Satellite in a circular orbit'],
    gaps: { 2: ['Car on a flat curve', 'Charge between parallel plates'] },
    question: 'Why does a satellite’s orbital speed not depend on its mass?',
    explanation: 'Gravity supplies the centripetal force: GMm/r² = mv²/r. The satellite’s mass m appears on both sides and cancels, leaving v = √(GM/r), which depends only on the planet’s mass and the orbit radius.'
  },
  {
    path: ['Changing magnetic flux', 'induces an EMF that opposes the change, giving', 'Lenz’s law'],
    gaps: { 1: ['produces a uniform field, giving', 'conserves momentum, giving'] },
    question: 'Why is it harder to push a magnet into a coil when the coil is part of a closed circuit?',
    explanation: 'The changing flux induces a current, and by Lenz’s law that current makes a magnetic field that opposes the change, so the coil repels the approaching magnet. The work you do becomes electrical energy, as conservation of energy requires.'
  },
  {
    path: ['Equal and opposite forces', 'act for the same time, giving equal and opposite', 'Impulses', 'so in a closed and isolated system', 'Total momentum is conserved'],
    gaps: {
      1: ['act on the same object, giving zero', 'act at right angles, giving equal'],
      2: ['Kinetic energies', 'Velocities'],
      4: ['Kinetic energy is always conserved', 'Each velocity stays constant']
    },
    question: 'In a collision, two carts push on each other. Why does their total momentum stay the same?',
    explanation: 'By Newton’s third law the forces are equal and opposite, and they act for the same time, so the impulses (the areas under the force–time graphs) are equal and opposite. One cart gains exactly the momentum the other loses. Kinetic energy is conserved only if the collision is elastic.'
  }
];
