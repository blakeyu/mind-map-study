import { t } from '../../i18n.js';

// Newton's second law: four checked questions with hints and worked solutions.
// Results schedule reviews (by question id) without changing self-ratings.
function questions() {
  const directionFeedback = t('Your magnitude is correct. Acceleration points along the net force, not necessarily along the motion.', '大小正确。加速度与合力同向，不一定与运动方向相同。');
  return [
    {
      id: 'net-equation', level: t('Recall', '回忆'),
      prompt: t('Which equation relates net force, mass and acceleration?', '合力、质量与加速度的关系式是什么？'),
      choices: ['ΣF = m/a', 'ΣF = ma', 'ΣF = a/m'],
      correct: 1,
      hint: t('One newton is one kg·m/s².', '1 N = 1 kg·m/s²。'),
      feedback: t('Check the units. Which expression gives kg·m/s²?', '检查单位：哪个表达式的单位是 kg·m/s²？'),
      solution: t('ΣF = ma. Add all the forces on one object as vectors. A single applied force may not be the net force.', 'ΣF = ma。把同一物体所受的各个力按矢量相加。某一个外力不一定等于合力。')
    },
    {
      id: 'net-mass', level: t('Explain', '理解'),
      prompt: t('The same nonzero net force acts on twice the mass. What happens to the acceleration, and why?', '合力不变且不为零，质量加倍。加速度如何变化？为什么？'),
      choices: [t('It doubles because mass doubles.', '质量加倍，加速度也加倍。'),
        t('It stays the same because the force is unchanged.', '合力不变，加速度也不变。'),
        t('It halves because acceleration is inversely proportional to mass.', '加速度与质量成反比，因此减半。')],
      correct: 2,
      hint: t('Solve ΣF = ma for a. Where does m appear?', '由 ΣF = ma 解出 a。质量 m 在分子还是分母？'),
      feedback: t('Keep the product ma constant. What must happen to a if m doubles?', '保持乘积 ma 不变。若 m 加倍，a 必须怎样变化？'),
      solution: t('a = ΣF/m. Doubling the denominator gives ΣF/(2m) = a/2. Direction stays the same.', 'a = ΣF/m。分母加倍后，ΣF/(2m) = a/2。加速度大小减半，方向不变。')
    },
    {
      id: 'net-cart', level: t('Apply', '应用'),
      prompt: t('A 5 kg cart experiences a net force of 20 N to the right. Find its acceleration.', '质量为 5 kg 的小车受到向右 20 N 的合力。求加速度。'),
      magnitude: 4, unit: 'm/s²', direction: 'right', directionFeedback,
      mistakes: [[100, t('20 × 5 gives 100, but N·kg is not an acceleration unit. Divide force by mass to get N/kg = m/s².', '20 × 5 得到 100，但 N·kg 不是加速度单位。用力除以质量，单位为 N/kg = m/s²。')]],
      hint: t('Rearrange ΣF = ma to isolate a.', '将 ΣF = ma 变形，解出 a。'),
      feedback: t('Divide the net force in newtons by the mass in kilograms.', '用合力（N）除以质量（kg）。'),
      solution: t('a = ΣF/m = 20 N / 5 kg = 4 m/s² to the right, in the direction of the net force.', 'a = ΣF/m = 20 N / 5 kg = 4 m/s²，方向与合力相同，向右。')
    },
    {
      id: 'net-opposing', level: t('Transfer', '迁移'),
      prompt: t('A 3 kg cart experiences 15 N right and 6 N left. Vertical forces balance. Find its acceleration.', '质量为 3 kg 的小车竖直方向受力平衡，水平方向受到向右 15 N 和向左 6 N 的力。求加速度。'),
      magnitude: 3, unit: 'm/s²', direction: 'right', directionFeedback,
      hint: t('Take right as positive. Find the net force first.', '取向右为正，先求合力。'),
      feedback: t('Opposing forces have opposite signs. Divide their signed sum by the mass.', '方向相反的力符号相反。先求代数和，再除以质量。'),
      solution: t('ΣFₓ = 15 N − 6 N = 9 N right. Then aₓ = 9 N / 3 kg = 3 m/s² right.', 'ΣFₓ = 15 N − 6 N = 9 N，向右。于是 aₓ = 9 N / 3 kg = 3 m/s²，向右。')
    }
  ];
}

export const checked = {
  title: ['Newton’s second law', '牛顿第二定律'],
  intro: ['4 checked questions with hints and worked solutions. Results schedule reviews without changing your self-ratings.', '4 道自动批改题，提供提示和解题步骤。结果用于安排复习，不影响自评进度。'],
  questions
};
