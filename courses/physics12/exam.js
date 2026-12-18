import { t } from '../../i18n.js';

// Six skills, each with two exact, terminating answers. Keep the prompt, worked
// substitution and formula together so retries use the same conventions.
export function examQuestions(retry = false) {
  const [mass, speed, radius] = retry ? [5, 4, 2] : [2, 6, 3];
  // Seesaw: the first child's mass and distance, then the second child's mass.
  const [m1, d1, m2] = retry ? [25, 3, 60] : [30, 2, 40];
  // Time dilation with exact Lorentz factors: 0.60c → 5/4, 0.80c → 5/3.
  const [beta, proper, [num, den]] = retry ? ['0.80', 3, [5, 3]] : ['0.60', 8, [5, 4]];
  // Parallel plates: voltage and separation (separations are exact in binary).
  const [volts, gap] = retry ? [150, 0.5] : [100, 0.25];
  const [vp, np, ns] = retry ? [240, 200, 50] : [120, 400, 100];
  const [ma, va, mb] = retry ? [3, 5, 2] : [2, 6, 1];
  return [
    {
      id: 'centripetal-force', skill: t('Centripetal force'), unit: 'N',
      formula: 'F = mv² / r', note: t('The net force points toward the centre of the circle.'),
      prompt: t('A {mass} kg ball moves in a horizontal circle of radius {radius} m at {speed} m/s. Find the centripetal force.', { mass, radius, speed }),
      value: mass * speed ** 2 / radius, work: `F = ${mass} kg × (${speed} m/s)² / ${radius} m`
    },
    {
      id: 'rotational-equilibrium', skill: t('Rotational equilibrium'), unit: 'm',
      formula: 'Στ = 0: m₁d₁ = m₂d₂', note: t('Clockwise torques equal counterclockwise torques. g cancels.'),
      prompt: t('A {m1} kg child sits {d1}.0 m from a seesaw pivot. How far from the pivot must a {m2} kg child sit on the other side to balance?', { m1, d1, m2 }),
      value: m1 * d1 / m2, work: `d₂ = ${m1} kg × ${d1}.0 m / ${m2} kg`
    },
    {
      id: 'time-dilation', skill: t('Time dilation'), unit: 's',
      formula: 'Δt = Δt₀ / √(1 − v²/c²)', note: t('Δt₀ is the proper time, measured in the moving clock’s own frame.'),
      prompt: t('A clock on a spaceship moving at {beta}c measures {proper}.0 s. How long does this take for an observer on Earth?', { beta, proper }),
      value: proper * num / den, work: `γ = 1 / √(1 − ${beta}²) = ${num}/${den}; Δt = ${num}/${den} × ${proper}.0 s`
    },
    {
      id: 'parallel-plates', skill: t('Uniform electric field'), unit: 'V/m',
      formula: 'E = ΔV / d', note: t('Use the separation in metres.'),
      prompt: t('Parallel plates {gap} m apart have a potential difference of {volts} V. Find the electric field between them.', { gap: gap.toFixed(2), volts }),
      value: volts / gap, work: `E = ${volts} V / ${gap.toFixed(2)} m`
    },
    {
      id: 'transformer', skill: t('Transformers'), unit: 'V',
      formula: 'Vs / Vp = Ns / Np', note: t('An ideal transformer; the turns ratio sets the voltage ratio.'),
      prompt: t('A transformer has {np} primary turns and {ns} secondary turns. The primary voltage is {vp} V. Find the secondary voltage.', { np, ns, vp }),
      value: vp * ns / np, work: `Vs = ${vp} V × ${ns} / ${np}`
    },
    {
      id: 'collisions-1d', skill: t('Conservation of momentum'), unit: 'm/s',
      formula: 'm₁v₁ + m₂v₂ = (m₁ + m₂)v', note: t('The carts stick together: a completely inelastic collision.'),
      prompt: t('A {ma}.0 kg cart moving at {va}.0 m/s hits a {mb}.0 kg cart at rest, and they stick together. Find their speed after the collision.', { ma, va, mb }),
      value: ma * va / (ma + mb), work: `v = ${ma}.0 kg × ${va}.0 m/s / (${ma}.0 + ${mb}.0) kg`
    }
  ];
}
