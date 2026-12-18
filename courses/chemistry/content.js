// BC Chemistry 11: https://curriculum.gov.bc.ca/curriculum/science/11/chemistry
// Keep IDs stable: progress is stored by point ID, not by position.
import { unit, topic, point } from '../../course-format.js';

export const chemistry = {
  id: 'chemistry', course: 'Chemistry 11', progressKey: 'chem11-progress',
  branches: [
    unit('matter', '⚛️', 'Matter & Atomic Structure', [
      topic('classification', 'Classification of Matter', [
        point('kp1', 'Pure Substances vs Mixtures',
          'Pure substances have fixed composition and properties (elements, compounds). Mixtures have variable composition and can be separated physically (homogeneous/solutions, heterogeneous).'),
        point('kp2', 'Elements vs Compounds',
          'Elements contain only one type of atom (cannot be broken down chemically). Compounds contain two or more elements chemically bonded in fixed ratios (can be broken down chemically).'),
        point('kp3', 'Physical vs Chemical Properties',
          'A physical property can be measured without changing chemical identity (density, colour, melting or boiling point). A chemical property describes how a substance can form new substances, e.g. flammability.'),
        point('kp4', 'Physical vs Chemical Changes',
          'Ask whether new substances form. Breaking glass is physical even though it is hard to undo. Rusting is chemical because iron forms new compounds. Reversibility alone cannot tell you which change occurred.')
      ]),
      topic('atomic-theory', 'Atomic Theory & Structure', [
        point('kp5', 'Historical Atomic Models',
          'Dalton (solid sphere) → Thomson (plum pudding) → Rutherford (nuclear) → Bohr (planetary orbits) → Quantum mechanical (electron clouds/orbitals). Each model explained new experimental evidence.'),
        point('kp6', 'Subatomic Particles',
          'Protons (+1) and neutrons (0) are in the nucleus and each have a mass of about 1 u. An electron (−1) has about 1/1836 of a proton’s mass and occupies the surrounding electron cloud. Most of the atom is empty space.'),
        point('kp7', 'Atomic Number, Mass Number, Isotopes',
          'Atomic number (Z) = protons = electrons (neutral atom). Mass number (A) = protons + neutrons. Isotopes = same element (same Z), different neutrons (different A). Avg atomic mass = weighted average of isotopes.'),
        point('kp8', 'Electron Configuration (Bohr & Quantum)',
          'In a shell model, sodium has 2, 8, 1 electrons. These are occupancies, not shell capacities. The quantum model describes electron states with n, l, mₗ and mₛ. Apply Aufbau, Pauli and Hund’s rules to fill orbitals. Neon: 1s² 2s² 2p⁶.'),
        point('kp9', 'Valence Electrons & Periodic Trends',
          'Main-group valence electrons occupy the outer shell. Groups 1 and 2 have 1 and 2; groups 13–18 have 3–8, except helium with 2. Across a period, radius generally decreases while first ionization energy and electronegativity generally increase. Down a group these trends usually reverse.')
      ])
    ]),
    unit('periodic-table', '📊', 'Periodic Table & Chemical Bonding', [
      topic('periodic-organization', 'Periodic Table Organization', [
        point('kp10', 'Groups, Periods, Blocks',
          'Groups (1-18) = vertical columns, similar properties. Periods (1-7) = horizontal rows, increasing atomic number. Blocks (s, p, d, f) = subshell being filled. Metals (left), nonmetals (right), metalloids (staircase).'),
        point('kp11', 'Periodic Trends Explained',
          'Across a period, added protons increase effective nuclear charge because electrons in the same shell shield one another poorly. Radius generally shrinks; first ionization energy and electronegativity tend to rise. Down a group, added shells increase shielding and distance from the nucleus.')
      ]),
      topic('chemical-bonding', 'Chemical Bonding', [
        point('kp12', 'Ionic Bonding',
          'Electron transfer between a metal and a nonmetal can form cations and anions. Electrostatic attraction holds opposite ions together. Ionic crystals are typically brittle with high melting points. Mobile ions conduct when molten or dissolved in water. Count formula units, not molecules.'),
        point('kp13', 'Covalent Bonding',
          'Atoms, often nonmetals, share one, two or three electron pairs in single, double or triple bonds. Electronegativity differences affect bond polarity. Molecular substances often melt easily and conduct poorly. Network solids such as diamond also have covalent bonds but are hard to melt.'),
        point('kp14', 'Metallic Bonding',
          'Metal + metal. \'Sea of electrons\' delocalized over cation lattice. Malleable, ductile, conduct heat/electricity, lustrous. Explains alloy properties.'),
        point('kp15', 'Lewis Structures & VSEPR',
          'Lewis structures show valence electrons; many atoms follow the octet rule. Repulsion between electron domains helps predict shape (linear, bent, trigonal planar, tetrahedral or trigonal pyramidal). Check whether bond dipoles cancel: they do in linear CO₂ but not in bent H₂O.'),
        point('kp16', 'Intermolecular Forces (IMFs)',
          'All molecules experience London dispersion forces, usually stronger for larger electron clouds. Polar molecules also have dipole–dipole attractions. H bonded to N, O or F can hydrogen-bond to a nearby lone pair. There is no universal strength ranking. These forces affect boiling, melting, viscosity and surface tension.')
      ])
    ]),
    unit('mole-stoich', '⚖️', 'The Mole & Stoichiometry', [
      topic('mole-concept', 'The Mole Concept', [
        point('kp17', 'Avogadro\'s Number & Molar Mass',
          'One mole contains about 6.022 × 10²³ specified particles. Atomic mass describes one atom (u); molar mass is mass per mole (g/mol). An O atom averages 16.00 u, so M(O) ≈ 16.00 g/mol but M(O₂) ≈ 32.00 g/mol. M(H₂O) ≈ (2 × 1.008 + 16.00) g/mol ≈ 18.02 g/mol.'),
        point('kp18', 'Mole Conversions',
          'Divide mass by molar mass to get moles: n = m/M. Multiply by the Avogadro constant for particle count: N = nNₐ. Reverse these operations to convert back. At 0 °C and 101.3 kPa, an ideal gas occupies about 22.4 L/mol.'),
        point('kp19', 'Percent Composition & Empirical/Molecular Formulas',
          'Mass percent = (mass of element / mass of compound) × 100%. The empirical formula gives the simplest whole-number atom ratio. Multiply its subscripts by n to get the molecular formula: n = molecular molar mass / empirical formula molar mass.'),
        point('kp49', 'Factor-Label Method & Significant Figures',
          'Multiply by conversion factors that equal 1 so unwanted units cancel: 36.0 g H₂O × (1 mol / 18.02 g) = 2.00 mol. Significant figures: count non-zero digits, zeros between them and trailing zeros after a decimal point; leading zeros never count. When multiplying or dividing, round to the fewest significant figures; when adding or subtracting, to the fewest decimal places. Exact counts and defined values do not limit precision. Round only the final answer. Scientific notation shows significant figures clearly: 1.20 × 10³ g.'),
        point('kp52', 'Measurement Uncertainty & Percent Error',
          'Every measurement has an uncertainty, often ± half the smallest division on a scale or ± 1 in the last digit of a digital reading. Accuracy is closeness to the accepted value; precision is closeness of repeated measurements. Percent error = |experimental − accepted| / accepted × 100%. For a derived value, adding or subtracting adds absolute uncertainties; multiplying or dividing adds percent uncertainties.')
      ]),
      topic('stoichiometry', 'Stoichiometry', [
        point('kp20', 'Balancing Chemical Equations',
          'Law of Conservation of Mass. Adjust coefficients (not subscripts) to balance atoms each side. Steps: count atoms, balance metals, nonmetals, H, O, check. States: (s), (l), (g), (aq).'),
        point('kp21', 'Mole Ratios & Stoichiometric Calculations',
          'Coefficients = mole ratios. Roadmap: given mass → moles → mole ratio → wanted moles → wanted mass/volume/particles. Always use balanced equation.'),
        point('kp22', 'Limiting Reagent & Percent Yield',
          'Limiting reagent = reactant used up first (determines product). Excess reagent = left over. Theoretical yield = max possible from limiting reagent. % yield = (actual/theoretical) × 100.')
      ])
    ]),
    unit('solutions', '💧', 'Solutions & Solubility', [
      topic('solution-properties', 'Solution Properties', [
        point('kp23', 'Solubility & Concentration',
          'Solubility is the equilibrium amount of solute that dissolves in a specified amount of solvent at a given temperature and pressure. A saturated solution is at that limit; an unsaturated one can dissolve more. A supersaturated solution exceeds the limit and may crystallize.'),
        point('kp24', 'Concentration Calculations',
          'Molarity M = moles of solute / litres of solution. Dilution keeps solute moles constant: M₁V₁ = M₂V₂. By mass, 1 ppm = 1 mg/kg (≈ 1 mg/L in dilute water solutions). Percent m/v gives grams per 100 mL of solution; percent m/m gives grams per 100 g of solution.'),
        point('kp25', 'Solution Stoichiometry',
          'Find solute moles with n = MV (V in litres). For aA + bB → products, at equivalence M₁V₁/a = M₂V₂/b, where a and b are balanced coefficients. In an acid–base titration, use a standard solution to find an unknown concentration.'),
        point('kp51', 'Ion Concentrations & Mixing Solutions',
          'A dissociation equation shows the ions an ionic compound releases in water: CaCl₂(s) → Ca²⁺(aq) + 2Cl⁻(aq). So 0.10 mol/L CaCl₂ gives [Ca²⁺] = 0.10 mol/L and [Cl⁻] = 0.20 mol/L. When two solutions are mixed and no precipitate forms, each ion\'s moles stay the same but the volume grows: [ion] = total moles of that ion / (V₁ + V₂), assuming volumes add. Add the moles of an ion present in both solutions. Mixing 100 mL of 0.20 mol/L NaCl with 100 mL of 0.10 mol/L CaCl₂ gives [Cl⁻] = (0.020 + 0.020) mol / 0.200 L = 0.20 mol/L.')
      ]),
      topic('solubility-rules', 'Solubility Rules & Reactions', [
        point('kp26', 'Solubility Rules for Ionic Compounds',
          'In water, Group 1 and ammonium salts, nitrates and acetates are generally soluble. Most chlorides, bromides and iodides dissolve except salts of Ag⁺, Pb²⁺ and Hg₂²⁺. Ba²⁺, Sr²⁺, Pb²⁺ and Ca²⁺ sulfates have limited solubility. Most carbonates, phosphates, hydroxides and sulfides dissolve poorly; check exceptions in a solubility table.'),
        point('kp27', 'Precipitation Reactions',
          'Double displacement: AB + CD → AD + CB. Predict precipitate using solubility rules. Net ionic: remove spectator ions. Write complete ionic → cancel spectators → net ionic.')
      ])
    ]),
    unit('gases', '🫧', 'Gases & Gas Laws', [
      topic('gas-laws', 'Gas Laws', [
        point('kp28', 'Kinetic Molecular Theory (KMT)',
          'The ideal gas model assumes constant random motion, negligible particle volume, no forces between collisions and elastic collisions. Average translational kinetic energy is proportional to absolute temperature (K).'),
        point('kp29', 'Boyle\'s, Charles\'s, Gay-Lussac\'s Laws',
          'Boyle: P₁V₁ = P₂V₂ (T,n constant). Charles: V₁/T₁ = V₂/T₂ (P,n constant). Gay-Lussac: P₁/T₁ = P₂/T₂ (V,n constant). T must be Kelvin.'),
        point('kp30', 'Combined & Ideal Gas Law',
          'For a fixed amount of ideal gas, P₁V₁/T₁ = P₂V₂/T₂. Use absolute pressure and kelvin in PV = nRT. Match units: R ≈ 8.314 kPa·L/(mol·K) or 0.0821 atm·L/(mol·K). Real gases deviate most at high pressure or low temperature.'),
        point('kp31', 'Dalton\'s Law & Gas Stoichiometry',
          'For an ideal gas mixture, total pressure is the sum of partial pressures. One mole of ideal gas occupies about 22.4 L at STP (here 0 °C, 101.3 kPa) or 24.8 L at SATP (25 °C, 100 kPa). Use PV = nRT at other conditions.')
      ])
    ]),
    unit('reactions', '🔥', 'Chemical Reactions & Energy', [
      topic('reaction-types', 'Types of Chemical Reactions', [
        point('kp32', 'Synthesis, Decomposition, Combustion',
          'Synthesis: A + B → AB. Decomposition: AB → A + B. Complete combustion of a hydrocarbon forms CO₂ and H₂O. With limited oxygen, incomplete combustion may also produce CO or soot.'),
        point('kp33', 'Single & Double Displacement',
          'Single: A + BC → AC + B (metal replaces metal, nonmetal replaces nonmetal). Activity series predicts. Double: AB + CD → AD + CB (precipitation, acid-base, gas evolution).'),
        point('kp34', 'Redox Reactions (Intro)',
          'Oxidation = loss of e⁻ (LEO), Reduction = gain of e⁻ (GER). OIL RIG. Oxidation numbers track e⁻ transfer. Oxidizing agent = reduced, Reducing agent = oxidized.')
      ]),
      topic('thermochemistry', 'Thermochemistry', [
        point('kp35', 'Energy in Reactions',
          'At constant pressure with only expansion work, heat transferred to the system equals ΔH. Exothermic reactions release heat (ΔH negative, e.g. combustion); endothermic ones absorb it (ΔH positive, e.g. thermal decomposition of CaCO₃). On a one-step energy diagram, forward activation energy is the rise from reactants to the peak.'),
        point('kp36', 'Enthalpy & Hess\'s Law',
          'ΔH = H(products) − H(reactants). Standard enthalpy of formation is written ΔH°f. Hess’s law: add the enthalpy changes of the steps. Breaking bonds costs energy; forming bonds releases it. For gases, estimate ΔH by subtracting the sum of bond energies for bonds formed from the sum for bonds broken.'),
        point('kp50', 'Energy in Stoichiometry',
          'A thermochemical equation gives ΔH for the moles shown by its coefficients. Heat scales with amount: q = (n / coefficient) × ΔH. For CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l), ΔH = −890 kJ, so burning 2.00 mol CH₄ releases 1.78 × 10³ kJ. Reversing an equation changes the sign of ΔH; doubling its coefficients doubles ΔH.'),
        point('kp37', 'Calorimetry (q = mcΔT)',
          'Without a phase change, q = mcΔT for constant specific heat c. Use mass in g and ΔT = final minus initial temperature in °C. For water c ≈ 4.184 J/(g·°C), so q is in J. Heat lost equals heat gained. Coffee-cup calorimeters operate at constant pressure; bomb calorimeters at constant volume.')
      ])
    ]),
    unit('organic', '🧬', 'Organic Chemistry Intro', [
      topic('organic-basics', 'Organic Chemistry Basics', [
        point('kp38', 'Carbon\'s Unique Bonding',
          'Carbon typically forms four covalent bonds and can bond to itself in chains and rings, allowing many isomers. Most carbon compounds are organic; carbon oxides, carbonates and simple cyanide salts are usually classified as inorganic. Functional groups strongly influence reactivity.'),
        point('kp39', 'Naming Alkanes (IUPAC)',
          'Choose the longest carbon chain. Roots for 1–10 carbons: meth, eth, prop, but, pent, hex, hept, oct, non, dec. Add -ane. Number for the lowest substituent positions at the first difference. List substituents alphabetically, ignoring di-, tri- and tetra-.'),
        point('kp40', 'Structural Isomers & Cycloalkanes',
          'Structural isomers have the same molecular formula but different connectivity (e.g. chain or position isomers). Single-ring cycloalkanes have formula CₙH₂ₙ. Use cyclo- and number substituents as needed.')
      ]),
      topic('organic-reactions', 'Organic Reactions', [
        point('kp41', 'Alkenes & Alkynes',
          'For open chains with just one multiple bond: alkenes have C=C, CₙH₂ₙ and suffix -ene; alkynes have C≡C, CₙH₂ₙ₋₂ and suffix -yne. Give the multiple bond the lowest position. Some alkenes have geometric isomers described by E/Z or, in simple cases, cis/trans.'),
        point('kp42', 'Functional Groups: Alcohols, Ethers, Aldehydes, Ketones, Acids, Esters',
          'Alcohol: –OH (-ol). Ether: –O– (alkoxy prefix). Aldehyde: –CHO (-al). Ketone: –C(=O)– (-one). Carboxylic acid: –COOH (-oic acid). Ester: –C(=O)O– (e.g. ethyl ethanoate). For example, a carboxylic acid takes suffix priority over an alcohol: HOCH₂COOH is 2-hydroxyethanoic acid.'),
        point('kp43', 'Common Organic Reactions',
          'Many organic compounds burn. Alkenes and alkynes can add H₂, HX, X₂ or H₂O. Alkanes can undergo substitution with halogens under UV light. Oxidation: primary alcohol → aldehyde → acid; secondary alcohol → ketone. Esterification: carboxylic acid + alcohol ⇌ ester + water.'),
        point('kp47', 'Polymers: Addition & Condensation',
          'Addition: ethene molecules join without losing atoms; the repeating unit of polyethene is –CH₂–CH₂–. Condensation: a diacid and a diol can form a polyester, releasing water as each ester link forms. A repeat can contain parts of both monomers. A diacid and a diamine can similarly form a polyamide.'),
        point('kp48', 'Physical Property Trends in Organics',
          'At fixed pressure, longer straight-chain alkanes generally boil higher because dispersion forces increase. Among isomeric alkanes, branching often reduces surface contact and lowers boiling point. Alcohols and carboxylic acids hydrogen-bond to one another; simple ethers and esters lack an O–H donor. Ethanol boils higher than dimethyl ether. Water solubility generally decreases as an alcohol’s carbon chain grows.')
      ])
    ]),
    unit('acids-bases', '🧪', 'Acids, Bases & Equilibrium', [
      topic('acid-base-theory', 'Acid-Base Theories', [
        point('kp44', 'Arrhenius, Brønsted-Lowry, Lewis',
          'Arrhenius acids increase H⁺ in water; bases increase OH⁻. Brønsted–Lowry acids donate H⁺ and bases accept it. Conjugate pairs differ by one H⁺. Water can do either (amphiprotic). Lewis acids accept an electron pair; Lewis bases donate one.'),
        point('kp45', 'Strong vs Weak Acids/Bases, pH, pOH',
          'In dilute water solutions, strong acids and bases such as HCl, HNO₃, NaOH and KOH ionize or dissociate almost completely. Only the first step of H₂SO₄ does so. CH₃COOH and NH₃ react only partly with water. With concentrations in mol/L, pH ≈ −log₁₀[H⁺], pOH ≈ −log₁₀[OH⁻] and [H⁺] ≈ 10⁻ᵖᴴ mol/L. At 25 °C, pH + pOH ≈ 14 and neutral pH ≈ 7.')
      ]),
      topic('equilibrium', 'Chemical Equilibrium', [
        point('kp46', 'Equilibrium Concept & K',
          'At dynamic equilibrium, forward and reverse rates match. Concentrations stay constant but need not be equal. For aA + bB ⇌ cC + dD, Kc = [C]ᶜ[D]ᵈ / ([A]ᵃ[B]ᵇ) using equilibrium concentrations. Omit pure solids and pure liquids. K above 1 favours products; K below 1 favours reactants.')
      ])
    ])
  ]
};
