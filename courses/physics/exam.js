import { t } from '../../i18n.js';

// Six skills, each with two exact, terminating answers. Keep the prompt, worked
// substitution and formula together so retries use the same conventions.
export function examQuestions(retry = false) {
  const speed = retry ? 19 : 13;
  const pull = retry ? 34 : 22;
  const mass = retry ? 5 : 3;
  const time = retry ? 8 : 12;
  const voltage = retry ? 15 : 9;
  const frequency = retry ? 80 : 50;
  return [
    {
      id: 'acceleration', skill: t('Average acceleration'), unit: 'm/s²',
      formula: 'a̅ = (v₂ − v₁) / Δt', note: t('Use signed velocities along one axis.'),
      prompt: t('A cyclist speeds up from 4 to {speed} m/s east in 3 s. Find the magnitude of the average acceleration.', { speed }),
      value: (speed - 4) / 3, work: `a̅ = (${speed} − 4) m/s / 3 s`
    },
    {
      id: 'net', skill: t('Net force'), unit: 'm/s²',
      formula: 'a = ΣF / m', note: t('Add forces as vectors. Use newtons and kilograms.'),
      prompt: t('A {pull} N pull and 6 N friction act in opposite directions on a 4 kg sled. Other forces balance. Find the acceleration magnitude.', { pull }),
      value: (pull - 6) / 4, work: `a = (${pull} − 6) N / 4 kg`
    },
    {
      id: 'kinetic', skill: t('Kinetic energy'), unit: 'J',
      formula: 'Eₖ = ½mv²', note: t('Use mass in kg and speed in m/s.'),
      prompt: t('A {mass} kg cart travels at 4 m/s. Find its kinetic energy.', { mass }),
      value: 0.5 * mass * 4 ** 2, work: `Eₖ = ½ × ${mass} kg × (4 m/s)²`
    },
    {
      id: 'power', skill: t('Average power'), unit: 'W',
      formula: 'P = ΔE / Δt', note: t('Energy transferred in joules per second.'),
      prompt: t('A lift delivers 600 J of mechanical energy in {time} s. Find its average output power.', { time }),
      value: 600 / time, work: `P = 600 J / ${time} s`
    },
    {
      id: 'ohm', skill: t('Ohm’s law'), unit: 'A',
      formula: 'V = IR', note: t('Voltage across a resistor in volts, resistance in ohms.'),
      prompt: t('A 6 Ω resistor has {voltage} V across it. Find the current.', { voltage }),
      value: voltage / 6, work: `I = ${voltage} V / 6 Ω`
    },
    {
      id: 'wave-speed', skill: t('Wave speed'), unit: 'm/s',
      formula: 'v = fλ', note: t('Frequency in hertz, wavelength in metres.'),
      prompt: t('A {frequency} Hz wave has wavelength 0.40 m. Find its speed.', { frequency }),
      value: frequency * 0.4, work: `v = ${frequency} Hz × 0.40 m`
    }
  ];
}
