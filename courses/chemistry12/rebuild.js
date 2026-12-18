// Three Rebuild Map paths. Paths alternate concepts and directed relationships;
// each gap lists only distractors: the correct label comes from the completed path.
export const paths = [
  {
    path: ['Catalyst', 'provides a pathway with lower', 'Activation energy'],
    gaps: { 2: ['Enthalpy change (ΔH)', 'Equilibrium constant'] },
    question: 'A catalyst speeds up a reaction. Does it change ΔH or the amount of product at equilibrium?',
    explanation: 'No. It lowers the activation energy for the forward and reverse reactions equally. Reactant and product energies stay the same, so ΔH and Keq do not change; equilibrium is only reached sooner.'
  },
  {
    path: ['Weak acid', 'loses a proton to form a stronger', 'Conjugate base'],
    gaps: { 1: ['gains a proton to form a weaker', 'loses an electron to form a'] },
    question: 'Why is a 0.10 mol/L sodium acetate solution basic?',
    explanation: 'Acetate is the conjugate base of the weak acid CH₃COOH. It takes a proton from water and makes OH⁻. Because Ka × Kb = Kw, the weaker the acid, the stronger its conjugate base. Na⁺ is a spectator ion.'
  },
  {
    path: ['Oxidizing agent above the reducing agent', 'on the reduction table gives a positive', 'E°cell', 'which means the reaction is', 'Spontaneous'],
    gaps: { 1: ['on the reduction table gives a negative', 'on the reduction table always doubles the'], 2: ['Ksp', 'Activation energy'], 4: ['Non-spontaneous', 'At equilibrium'] },
    question: 'Will copper metal react with a solution of Zn²⁺ ions?',
    explanation: 'No. Zn²⁺ (−0.76 V) is below Cu²⁺/Cu (0.34 V), so E° = −0.76 − 0.34 = −1.10 V. The reverse reaction, zinc metal with Cu²⁺, is spontaneous at +1.10 V.'
  }
];
