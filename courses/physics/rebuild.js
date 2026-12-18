// Three Rebuild Map paths. Paths alternate concepts and directed relationships;
// each gap lists only distractors: the correct label comes from the completed path.

const velocity = ['Velocity', '速度'];
const acceleration = ['Acceleration', '加速度'];
const force = ['Net force', '合力'];
const mass = ['Mass', '质量'];
const displacement = ['Displacement', '位移'];
const divideMass = ['divided by mass gives', '除以质量得到'];
const multiplyMass = ['multiplied by mass gives', '乘以质量得到'];

export const paths = [
  {
    path: [velocity, ['rate of change over time gives', '随时间的变化率是'], acceleration],
    gaps: { 2: [displacement, force] },
    question: ['Can a cyclist accelerate at constant speed?', '骑车人保持速率不变时，能有加速度吗？'],
    explanation: ['Yes. Turning changes the direction of velocity. Acceleration measures how velocity changes, not just how speed changes.', '能。转弯时速度方向改变。加速度描述速度的变化，不仅仅是速率的变化。']
  },
  {
    path: [force, divideMass, acceleration],
    gaps: { 1: [multiplyMass, ['divided by time gives', '除以时间得到']] },
    question: ['Why does an empty cart accelerate more than a loaded cart under the same nonzero net force?', '受到相同的非零合力时，为什么空车的加速度比载重车大？'],
    explanation: ['From a = ΣF/m, a smaller mass gives a larger acceleration for the same net force.', '根据 a = ΣF/m，合力相同时，质量越小，加速度越大。']
  },
  {
    path: [force, divideMass, acceleration, ['when constant, multiplied by elapsed time gives', '保持恒定时，乘以时间间隔得到'], ['Change in velocity', '速度变化量']],
    gaps: { 1: [multiplyMass, ['multiplied by time gives', '乘以时间得到']], 2: [velocity, mass], 4: [displacement, force] },
    question: ['A 2 kg cart experiences a constant net force of 6 N east for 4 s. What changes by 12 m/s?', '一辆 2 kg 的小车受到向东 6 N 的恒定合力，持续 4 s。哪个量变化了 12 m/s？'],
    explanation: ['Acceleration is 6/2 = 3 m/s² east. The change in velocity is 3 × 4 = 12 m/s east. Final velocity also depends on the initial velocity.', '加速度为 6/2 = 3 m/s²，向东。速度变化量为 3 × 4 = 12 m/s，向东。末速度还取决于初速度。']
  }
];
