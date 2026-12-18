// Three Rebuild Map paths. Paths alternate concepts and directed relationships;
// each gap lists only distractors: the correct label comes from the completed path.

const velocity = 'Velocity';
const acceleration = 'Acceleration';
const force = 'Net force';
const mass = 'Mass';
const displacement = 'Displacement';
const divideMass = 'divided by mass gives';
const multiplyMass = 'multiplied by mass gives';

export const paths = [
  {
    path: [velocity, 'rate of change over time gives', acceleration],
    gaps: { 2: [displacement, force] },
    question: 'Can a cyclist accelerate at constant speed?',
    explanation: 'Yes. Turning changes the direction of velocity. Acceleration measures how velocity changes, not just how speed changes.'
  },
  {
    path: [force, divideMass, acceleration],
    gaps: { 1: [multiplyMass, 'divided by time gives'] },
    question: 'Why does an empty cart accelerate more than a loaded cart under the same nonzero net force?',
    explanation: 'From a = ΣF/m, a smaller mass gives a larger acceleration for the same net force.'
  },
  {
    path: [force, divideMass, acceleration, 'when constant, multiplied by elapsed time gives', 'Change in velocity'],
    gaps: { 1: [multiplyMass, 'multiplied by time gives'], 2: [velocity, mass], 4: [displacement, force] },
    question: 'A 2 kg cart experiences a constant net force of 6 N east for 4 s. What changes by 12 m/s?',
    explanation: 'Acceleration is 6/2 = 3 m/s² east. The change in velocity is 3 × 4 = 12 m/s east. Final velocity also depends on the initial velocity.'
  }
];
