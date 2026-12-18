import { t } from '../../i18n.js';

// Newton's second law: four checked questions with hints and worked solutions.
// Results schedule reviews (by question id) without changing self-ratings.
function questions() {
  const directionFeedback = t('Your magnitude is correct. Acceleration points along the net force, not necessarily along the motion.');
  return [
    {
      id: 'net-equation', level: t('Recall'),
      prompt: t('Which equation relates net force, mass and acceleration?'),
      choices: ['ΣF = m/a', 'ΣF = ma', 'ΣF = a/m'],
      correct: 1,
      hint: t('One newton is one kg·m/s².'),
      feedback: t('Check the units. Which expression gives kg·m/s²?'),
      solution: t('ΣF = ma. Add all the forces on one object as vectors. A single applied force may not be the net force.')
    },
    {
      id: 'net-mass', level: t('Explain'),
      prompt: t('The same nonzero net force acts on twice the mass. What happens to the acceleration, and why?'),
      choices: [t('It doubles because mass doubles.'),
        t('It stays the same because the force is unchanged.'),
        t('It halves because acceleration is inversely proportional to mass.')],
      correct: 2,
      hint: t('Solve ΣF = ma for a. Where does m appear?'),
      feedback: t('Keep the product ma constant. What must happen to a if m doubles?'),
      solution: t('a = ΣF/m. Doubling the denominator gives ΣF/(2m) = a/2. Direction stays the same.')
    },
    {
      id: 'net-cart', level: t('Apply'),
      prompt: t('A 5 kg cart experiences a net force of 20 N to the right. Find its acceleration.'),
      magnitude: 4, unit: 'm/s²', direction: 'right', directionFeedback,
      mistakes: [[100, t('20 × 5 gives 100, but N·kg is not an acceleration unit. Divide force by mass to get N/kg = m/s².')]],
      hint: t('Rearrange ΣF = ma to isolate a.'),
      feedback: t('Divide the net force in newtons by the mass in kilograms.'),
      solution: t('a = ΣF/m = 20 N / 5 kg = 4 m/s² to the right, in the direction of the net force.')
    },
    {
      id: 'net-opposing', level: t('Transfer'),
      prompt: t('A 3 kg cart experiences 15 N right and 6 N left. Vertical forces balance. Find its acceleration.'),
      magnitude: 3, unit: 'm/s²', direction: 'right', directionFeedback,
      hint: t('Take right as positive. Find the net force first.'),
      feedback: t('Opposing forces have opposite signs. Divide their signed sum by the mass.'),
      solution: t('ΣFₓ = 15 N − 6 N = 9 N right. Then aₓ = 9 N / 3 kg = 3 m/s² right.')
    }
  ];
}

export const checked = {
  title: 'Newton’s second law',
  intro: '4 checked questions with hints and worked solutions. Results schedule reviews without changing your self-ratings.',
  questions
};
