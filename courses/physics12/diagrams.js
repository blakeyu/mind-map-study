import { arrow, frame, op, pair, svgId, text } from '../../diagrams.js';

// Original SVG diagrams for this course's formula sheet. Numbers match the cards.

// Seesaw: 30 kg at 2.0 m and 40 kg at 1.5 m (cards rotational-equilibrium, torque).
const beam = {
  id: 'beam',
  title: 'Torques on a balanced seesaw',
  caption: 'In equilibrium the torques balance (Στ = 0) and the forces balance (ΣF = 0).',
  description: 'A seesaw on a central pivot. A 30 kg child sits 2.0 m to the left and a 40 kg child sits 1.5 m to the right. Their weights are 294 N and 392 N. Each gives a torque of 588 N·m, counterclockwise on the left and clockwise on the right, so the net torque is zero. The pivot pushes up with 686 N, so the net force is zero too.',
  steps: [
    { id: 'w1', prompt: 'Weight of the 30 kg child', answer: '294 N' },
    { id: 'w2', prompt: 'Weight of the 40 kg child', answer: '392 N' },
    { id: 't1', prompt: 'Torque from the left child', answer: '588 N·m' },
    { id: 'dir1', prompt: 'Direction of the left child’s torque', answer: 'Counterclockwise' },
    { id: 'd2', prompt: 'Distance of the 40 kg child from the pivot', answer: '1.5 m' },
    { id: 'net', prompt: 'Net torque', answer: '0 N·m' },
    { id: 'pivot', prompt: 'Upward force from the pivot', answer: '686 N' }
  ],
  distractors: ['Clockwise', '2.0 m', '98 N', '1176 N·m', '392 N·m'],
  render(blanks) {
    const o = id => op(this, id, blanks);
    const px = 240, py = 150, s = 90;
    return frame(this, '0 0 480 300', blanks, `
      <path class="ramp" d="M${px} ${py + 4}l-22 40h44z"/>
      <rect class="block" x="${px - 2.3 * s}" y="${py - 6}" width="${4.6 * s}" height="10" rx="3"/>
      <rect class="block" x="${px - 2 * s - 18}" y="${py - 44}" width="36" height="38" rx="5"/>
      <rect class="block" x="${px + 1.5 * s - 20}" y="${py - 48}" width="40" height="42" rx="5"/>
      ${text(px - 2 * s, py - 21, 'middle', '30 kg', 'note strong')}${text(px + 1.5 * s, py - 23, 'middle', '40 kg', 'note strong')}
      <g class="arrows force">${arrow(svgId(this, blanks), px - 2 * s, py + 8, px - 2 * s, py + 62)}${arrow(svgId(this, blanks), px + 1.5 * s, py + 8, px + 1.5 * s, py + 70)}${arrow(svgId(this, blanks), px, py + 96, px, py + 48)}</g>
      ${text(px - 2 * s, py + 80, 'middle', o('w1'), 'note')}${text(px + 1.5 * s, py + 88, 'middle', o('w2'), 'note')}
      ${text(px, py + 116, 'middle', `${pair('pivot')}: ${o('pivot')}`, 'note')}
      <path class="level" d="M${px - 2 * s} ${py - 56}V${py - 66}H${px}V${py - 56}M${px} ${py - 66}H${px + 1.5 * s}V${py - 56}"/>
      ${text(px - s, py - 72, 'middle', '2.0 m', 'note')}${text(px + 0.75 * s, py - 72, 'middle', o('d2'), 'note')}
      ${text(20, 30, 'start', `τ = 294 N × 2.0 m = ${o('t1')}`, 'note')}
      ${text(20, 50, 'start', o('dir1'), 'note')}
      ${text(300, 30, 'start', `${pair('net torque')}: ${o('net')}`, 'note')}`);
  }
};

// Loop: 60 kg rider, r = 10 m, 14 m/s at the bottom and top (cards vertical-circle, loop-top).
const loop = {
  id: 'loop',
  title: 'Apparent weight in a vertical loop',
  caption: 'Take the direction toward the centre as positive: the net inward force is mv²/r at every point.',
  description: 'A vertical loop of radius 10 m. A 60 kg rider moves at 14 m/s, so v²/r = 19.6 m/s², twice g. At the bottom the seat pushes up toward the centre: N = 60 × (9.80 + 19.6) = 1764 N, three times the 588 N weight. At the top, upside down, gravity and the seat both push down toward the centre: N = 60 × (19.6 − 9.80) = 588 N. The minimum speed at the top is √(gr) ≈ 9.9 m/s.',
  steps: [
    { id: 'weight', prompt: 'Rider’s weight, mg', answer: '588 N' },
    { id: 'accel', prompt: 'Centripetal acceleration, v²/r', answer: '19.6 m/s²' },
    { id: 'bottom', prompt: 'Normal force at the bottom', answer: '1764 N' },
    { id: 'bottom-dir', prompt: 'Direction of the normal force at the bottom', answer: 'Up, toward the centre' },
    { id: 'top', prompt: 'Normal force at the top', answer: '588 N' },
    { id: 'top-dir', prompt: 'Direction of the normal force at the top', answer: 'Down, toward the centre' },
    { id: 'vmin', prompt: 'Minimum speed at the top', answer: '9.9 m/s' }
  ],
  distractors: ['1176 N', '0 N', '14 m/s', 'Up, away from the centre', '9.80 m/s²'],
  render(blanks) {
    const o = id => op(this, id, blanks);
    const cx = 170, cy = 150, r = 105;
    return frame(this, '0 0 480 310', blanks, `
      <circle class="axis" cx="${cx}" cy="${cy}" r="${r}"/>
      <circle class="point" cx="${cx}" cy="${cy}" r="3"/>${text(cx + 8, cy + 4, 'start', 'r = 10 m', 'note')}
      <path class="level" d="M${cx} ${cy}V${cy - r}"/>
      <circle class="point" cx="${cx}" cy="${cy + r}" r="6"/><circle class="point" cx="${cx}" cy="${cy - r}" r="6"/>
      <g class="arrows force">${arrow(svgId(this, blanks), cx - 14, cy + r + 4, cx - 14, cy + r - 60)}${arrow(svgId(this, blanks), cx + 14, cy + r + 4, cx + 14, cy + r + 34)}
      ${arrow(svgId(this, blanks), cx - 14, cy - r - 4, cx - 14, cy - r + 22)}${arrow(svgId(this, blanks), cx + 14, cy - r - 4, cx + 14, cy - r + 22)}</g>
      ${text(cx - 20, cy + r + 32, 'end', `N = ${o('bottom')}`, 'note')}${text(cx + 20, cy + r + 32, 'start', `mg = ${o('weight')}`, 'note')}
      ${text(cx - 20, cy - r - 10, 'end', `N = ${o('top')}`, 'note')}${text(cx + 20, cy - r - 10, 'start', 'mg', 'note')}
      ${text(300, 40, 'start', 'm = 60 kg, v = 14 m/s', 'note strong')}
      ${text(300, 66, 'start', `v²/r = ${o('accel')}`, 'note')}
      ${text(300, 100, 'start', pair('at the bottom:'), 'note strong')}${text(300, 120, 'start', o('bottom-dir'), 'note')}
      ${text(300, 154, 'start', pair('at the top:'), 'note strong')}${text(300, 174, 'start', o('top-dir'), 'note')}
      ${text(300, 208, 'start', pair('minimum speed at the top:'), 'note strong')}${text(300, 228, 'start', `√(gr) ≈ ${o('vmin')}`, 'note')}`);
  }
};

// Parallel plates: 100 V across 0.25 m (cards parallel-plates, potential-difference).
const plates = {
  id: 'plates',
  title: 'Uniform field between parallel plates',
  caption: 'E = ΔV / d points from the positive plate to the negative plate. A charge gains energy qΔV crossing the gap.',
  description: 'Two parallel plates 0.25 m apart, the left one at 100 V and the right one at 0 V. The field between them is uniform: 400 V/m, pointing right, from positive to negative. Halfway across, the potential is 50 V. An electron between the plates feels a force of 1.60 × 10⁻¹⁹ C × 400 V/m = 6.4 × 10⁻¹⁷ N toward the positive plate, and crossing the full gap it gains 100 eV = 1.6 × 10⁻¹⁷ J.',
  steps: [
    { id: 'field', prompt: 'Field strength between the plates', answer: '400 V/m' },
    { id: 'dir', prompt: 'Direction of the field', answer: 'From + to −' },
    { id: 'mid', prompt: 'Potential halfway across', answer: '50 V' },
    { id: 'force', prompt: 'Force on an electron', answer: '6.4 × 10⁻¹⁷ N' },
    { id: 'force-dir', prompt: 'Direction of the force on an electron', answer: 'Toward the positive plate' },
    { id: 'energy', prompt: 'Energy an electron gains crossing the gap', answer: '1.6 × 10⁻¹⁷ J' }
  ],
  distractors: ['25 V/m', 'From − to +', 'Toward the negative plate', '100 V', '4.0 × 10⁻¹⁷ N'],
  render(blanks) {
    const o = id => op(this, id, blanks);
    const left = 60, right = 270, top = 40, bottom = 230;
    const lines = [70, 110, 150, 190].map(y => arrow(svgId(this, blanks), left + 14, y, right - 14, y)).join('');
    return frame(this, '0 0 480 300', blanks, `
      <rect class="electrode" x="${left - 12}" y="${top}" width="12" height="${bottom - top}"/>
      <rect class="electrode" x="${right}" y="${top}" width="12" height="${bottom - top}"/>
      ${text(left - 6, top - 10, 'middle', '+100 V', 'note strong')}${text(right + 6, top - 10, 'middle', '0 V', 'note strong')}
      <g class="arrows">${lines}</g>
      <path class="level" d="M${(left + right) / 2} ${top}V${bottom}"/>
      ${text((left + right) / 2, bottom + 18, 'middle', `${pair('halfway')}: ${o('mid')}`, 'note')}
      <path class="level" d="M${left} ${bottom + 34}H${right}"/>${text((left + right) / 2, bottom + 52, 'middle', 'd = 0.25 m', 'note')}
      <circle class="ion cl" cx="${(left + right) / 2 + 40}" cy="130" r="7"/>${text((left + right) / 2 + 40, 134, 'middle', '−', 'note strong')}
      ${text(295, 60, 'start', `E = 100 V / 0.25 m`, 'note')}${text(295, 80, 'start', `= ${o('field')}`, 'note')}
      ${text(295, 104, 'start', o('dir'), 'note')}
      ${text(295, 140, 'start', pair('force on an electron:'), 'note strong')}${text(295, 160, 'start', o('force'), 'note')}${text(295, 180, 'start', o('force-dir'), 'note')}
      ${text(295, 214, 'start', pair('energy gained:'), 'note strong')}${text(295, 234, 'start', `100 eV = ${o('energy')}`, 'note')}`);
  }
};

export const diagrams = { beam, loop, plates };
