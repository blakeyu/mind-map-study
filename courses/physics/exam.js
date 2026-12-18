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
      id: 'acceleration', skill: t('Average acceleration', '平均加速度'), unit: 'm/s²',
      formula: 'a̅ = (v₂ − v₁) / Δt', note: t('Use signed velocities along one axis.', '沿同一坐标轴使用带正负号的速度。'),
      prompt: t(`A cyclist speeds up from 4 to ${speed} m/s east in 3 s. Find the magnitude of the average acceleration.`, `骑车人向东行驶，3 s 内速率从 4 m/s 增至 ${speed} m/s。求平均加速度的大小。`),
      value: (speed - 4) / 3, work: `a̅ = (${speed} − 4) m/s / 3 s`
    },
    {
      id: 'net', skill: t('Net force', '合力'), unit: 'm/s²',
      formula: 'a = ΣF / m', note: t('Add forces as vectors. Use newtons and kilograms.', '按矢量相加求合力。力用牛顿，质量用千克。'),
      prompt: t(`A ${pull} N pull and 6 N friction act in opposite directions on a 4 kg sled. Other forces balance. Find the acceleration magnitude.`, `质量为 4 kg 的雪橇受到方向相反的 ${pull} N 拉力和 6 N 摩擦力，其他力平衡。求加速度大小。`),
      value: (pull - 6) / 4, work: `a = (${pull} − 6) N / 4 kg`
    },
    {
      id: 'kinetic', skill: t('Kinetic energy', '动能'), unit: 'J',
      formula: 'Eₖ = ½mv²', note: t('Use mass in kg and speed in m/s.', '质量用 kg，速率用 m/s。'),
      prompt: t(`A ${mass} kg cart travels at 4 m/s. Find its kinetic energy.`, `一辆 ${mass} kg 的小车以 4 m/s 行驶。求动能。`),
      value: 0.5 * mass * 4 ** 2, work: `Eₖ = ½ × ${mass} kg × (4 m/s)²`
    },
    {
      id: 'power', skill: t('Average power', '平均功率'), unit: 'W',
      formula: 'P = ΔE / Δt', note: t('Energy transferred in joules per second.', '每秒传递的能量，单位为 J/s。'),
      prompt: t(`A lift delivers 600 J of mechanical energy in ${time} s. Find its average output power.`, `升降机在 ${time} s 内输出 600 J 机械能。求平均输出功率。`),
      value: 600 / time, work: `P = 600 J / ${time} s`
    },
    {
      id: 'ohm', skill: t('Ohm’s law', '欧姆定律'), unit: 'A',
      formula: 'V = IR', note: t('Voltage across a resistor in volts, resistance in ohms.', '电阻两端的电压用伏特，电阻值用欧姆。'),
      prompt: t(`A 6 Ω resistor has ${voltage} V across it. Find the current.`, `一个 6 Ω 电阻两端的电压为 ${voltage} V。求电流。`),
      value: voltage / 6, work: `I = ${voltage} V / 6 Ω`
    },
    {
      id: 'wave-speed', skill: t('Wave speed', '波速'), unit: 'm/s',
      formula: 'v = fλ', note: t('Frequency in hertz, wavelength in metres.', '频率用赫兹，波长用米。'),
      prompt: t(`A ${frequency} Hz wave has wavelength 0.40 m. Find its speed.`, `频率为 ${frequency} Hz 的波，波长为 0.40 m。求波速。`),
      value: frequency * 0.4, work: `v = ${frequency} Hz × 0.40 m`
    }
  ];
}
