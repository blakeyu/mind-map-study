// Three Rebuild Map paths. Paths alternate concepts and directed relationships;
// each gap lists only distractors: the correct label comes from the completed path.
export const paths = [
  {
    path: [['Catalyst', '催化剂'], ['provides a pathway with lower', '提供一条途径，降低'], ['Activation energy', '活化能']],
    gaps: { 2: [['Enthalpy change (ΔH)', '焓变（ΔH）'], ['Equilibrium constant', '平衡常数']] },
    question: ['A catalyst speeds up a reaction. Does it change ΔH or the amount of product at equilibrium?', '催化剂加快了反应。它会改变 ΔH 或平衡时生成物的量吗？'],
    explanation: ['No. It lowers the activation energy for the forward and reverse reactions equally. Reactant and product energies stay the same, so ΔH and Keq do not change; equilibrium is only reached sooner.', '不会。它同等程度地降低正反应和逆反应的活化能。反应物和生成物的能量不变，所以 ΔH 和 Keq 不变，只是更快达到平衡。']
  },
  {
    path: [['Weak acid', '弱酸'], ['loses a proton to form a stronger', '失去质子后形成较强的'], ['Conjugate base', '共轭碱']],
    gaps: { 1: [['gains a proton to form a weaker', '得到质子后形成较弱的'], ['loses an electron to form a', '失去电子后形成']] },
    question: ['Why is a 0.10 mol/L sodium acetate solution basic?', '为什么 0.10 mol/L 醋酸钠溶液呈碱性？'],
    explanation: ['Acetate is the conjugate base of the weak acid CH₃COOH. It takes a proton from water and makes OH⁻. Because Ka × Kb = Kw, the weaker the acid, the stronger its conjugate base. Na⁺ is a spectator ion.', '醋酸根是弱酸 CH₃COOH 的共轭碱。它从水中夺取质子，生成 OH⁻。由于 Ka × Kb = Kw，酸越弱，其共轭碱越强。Na⁺ 是旁观离子。']
  },
  {
    path: [['Oxidizing agent above the reducing agent', '氧化剂位于还原剂之上'], ['on the reduction table gives a positive', '（在还原电势表中）得到正的'], ['E°cell', 'E°电池'], ['which means the reaction is', '这表示反应是'], ['Spontaneous', '自发的']],
    gaps: { 1: [['on the reduction table gives a negative', '（在还原电势表中）得到负的'], ['on the reduction table always doubles the', '（在还原电势表中）总是使…加倍：']], 2: [['Ksp', 'Ksp'], ['Activation energy', '活化能']], 4: [['Non-spontaneous', '非自发的'], ['At equilibrium', '处于平衡状态的']] },
    question: ['Will copper metal react with a solution of Zn²⁺ ions?', '铜与含 Zn²⁺ 的溶液会反应吗？'],
    explanation: ['No. Zn²⁺ (−0.76 V) is below Cu²⁺/Cu (0.34 V), so E° = −0.76 − 0.34 = −1.10 V. The reverse reaction, zinc metal with Cu²⁺, is spontaneous at +1.10 V.', '不会。Zn²⁺（−0.76 V）位于 Cu²⁺/Cu（0.34 V）之下，E° = −0.76 − 0.34 = −1.10 V。逆反应，即锌与 Cu²⁺ 反应，是自发的，E° = +1.10 V。']
  }
];
