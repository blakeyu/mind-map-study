// BC Chemistry 12: https://curriculum.gov.bc.ca/curriculum/science/12/chemistry
// Coverage: docs/chemistry12-curriculum-review.md. Keep IDs stable: progress is stored by point ID.
// Constants follow common BC data tables at 25 °C: Kw = 1.00 × 10⁻¹⁴, Ka(CH₃COOH) = 1.8 × 10⁻⁵,
// Ka(NH₄⁺) = 5.6 × 10⁻¹⁰, Ksp(AgCl) = 1.8 × 10⁻¹⁰. Teachers may use slightly different table values.
import { unit, topic, point } from '../../course-format.js';

export const chemistry12 = {
  id: 'chemistry12', course: 'Chemistry 12', progressKey: 'chem12-progress',
  branches: [
    unit('kinetics', '⏱️', 'Reaction Kinetics', [
      topic('rate', 'Reaction Rate', [
        point('rate-measure', 'How is reaction rate measured?',
          'Rate is the change in an observable quantity divided by time: gas volume, mass, colour, pressure, pH or conductivity. If 48 mL of CO₂ forms in 2.0 min, the average rate is 24 mL/min. Rates usually slow down as reactants are used up.'),
        point('rate-factors', 'What factors change reaction rate?',
          'The nature of the reactants, concentration (or pressure for gases), temperature, surface area and a catalyst. Raising concentration increases collision frequency. Raising temperature increases both collision frequency and the fraction of energetic collisions; many reactions roughly double in rate for a 10 °C rise.'),
        point('heterogeneous', 'Homogeneous vs heterogeneous reactions',
          'In a homogeneous reaction all reactants are in one phase, such as two gases or two aqueous ions. In a heterogeneous reaction they are in different phases and react only where they meet, so surface area matters. Powdered zinc reacts with hydrochloric acid faster than a lump of the same mass.'),
        point('rate-control', 'Controlling reaction rate',
          'We speed up useful reactions and slow down harmful ones. Refrigeration slows food spoilage. Grain dust and flour can explode because the huge surface area lets combustion happen almost at once. Industry uses heat, pressure and catalysts to make products quickly.')
      ]),
      topic('collisions', 'Collision Theory & Energy', [
        point('collision-theory', 'What makes a collision successful?',
          'Particles must collide with at least the activation energy and with a suitable orientation (collision geometry). Only a small fraction of collisions succeed. Rate depends on the number of successful collisions per second, not on all collisions.'),
        point('ke-distribution', 'Why does temperature raise the rate so much?',
          'A kinetic energy distribution curve shows how many particles have each energy. At a higher temperature the curve flattens and shifts right, so the fraction of particles with energy at or above Ea grows much more than the collision frequency does. A catalyst lowers the Ea threshold instead.'),
        point('pe-diagram', 'Read a potential energy diagram',
          'The activated complex sits at the peak. Ea(forward) = PE(activated complex) − PE(reactants); ΔH = PE(products) − PE(reactants); Ea(reverse) = Ea(forward) − ΔH. With reactants at 50 kJ, the peak at 120 kJ and products at 20 kJ: Ea = 70 kJ, ΔH = −30 kJ and Ea(reverse) = 100 kJ.'),
        point('energy-change', 'KE and PE during a collision',
          'As particles approach, repulsion slows them: kinetic energy becomes potential energy, reaching a maximum at the activated complex. As products separate, potential energy becomes kinetic energy. Total energy is conserved. In an exothermic reaction the products have less PE, so their KE and the temperature rise.')
      ]),
      topic('mechanisms', 'Mechanisms & Catalysts', [
        point('mechanism', 'What is a reaction mechanism?',
          'A series of simple steps, each usually a collision of two particles, that add up to the overall reaction. Intermediates form in one step and are used up in a later one. For NO₂ + CO → NO + CO₂: step 1, NO₂ + NO₂ → NO₃ + NO; step 2, NO₃ + CO → NO₂ + CO₂. NO₃ is an intermediate.'),
        point('rate-step', 'The rate-determining step',
          'The slowest step, with the highest activation energy, limits the overall rate, like the narrowest point of a funnel. Speeding up a fast step barely changes the rate. In the NO₂ + CO mechanism, step 1 is slow, so adding more CO has little effect on the rate.'),
        point('catalyst', 'How does a catalyst work?',
          'A catalyst provides a different mechanism with a lower activation energy. It speeds up the forward and reverse reactions equally and is regenerated at the end. On a PE diagram the peak is lower, but the reactant and product energies, and so ΔH, do not change.'),
        point('catalyst-uses', 'Catalysts in cars, the body and the atmosphere',
          'Platinum, palladium and rhodium in catalytic converters change CO, NO and unburned fuel into CO₂, N₂ and H₂O. Enzymes catalyse reactions in the body at body temperature, such as catalase breaking down H₂O₂. Chlorine atoms from CFCs catalyse ozone destruction: Cl + O₃ → ClO + O₂, then ClO + O → Cl + O₂, so one Cl atom can destroy many O₃ molecules.')
      ])
    ]),
    unit('equilibrium', '⚖️', 'Chemical Equilibrium', [
      topic('dynamic', 'Dynamic Equilibrium', [
        point('reversible', 'What is dynamic equilibrium?',
          'In a closed system, a reversible reaction reaches equilibrium when the forward and reverse rates are equal. Both reactions continue, but concentrations and observable properties such as colour stay constant. The concentrations are constant, not necessarily equal. Sealed N₂O₄ ⇌ 2NO₂ keeps a steady brown colour.'),
        point('equilibrium-conditions', 'When can a system reach equilibrium?',
          'It needs a closed system at constant temperature, and a reaction whose reverse activation energy is not too high to occur. Equilibrium can be reached from either direction: starting with only reactants or only products gives the same equilibrium at the same temperature.'),
        point('enthalpy-entropy', 'Enthalpy and entropy tendencies',
          'Reactions tend toward minimum enthalpy (lower energy) and maximum entropy (more randomness, such as more gas particles). If both favour products, the reaction goes to completion; if both favour reactants, it does not occur. If they oppose each other, equilibrium results.')
      ]),
      topic('le-chatelier', 'Le Châtelier’s Principle', [
        point('shift-concentration', 'Changing a concentration',
          'When a stress is applied, the equilibrium shifts to partly undo it. Adding a reactant or removing a product shifts it right. For Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺ (red), adding SCN⁻ makes the solution redder. Keq does not change.'),
        point('shift-temperature', 'Changing temperature',
          'Treat heat as a reactant (endothermic) or a product (exothermic). Heating shifts an equilibrium in the endothermic direction. For N₂O₄ + heat ⇌ 2NO₂, heating makes the gas browner. Temperature is the only change that alters the value of Keq.'),
        point('shift-pressure', 'Changing volume or pressure',
          'Decreasing the volume raises the pressure and shifts the equilibrium toward the side with fewer gas molecules. For N₂ + 3H₂ ⇌ 2NH₃ (4 gas molecules → 2), compression favours NH₃. If both sides have equal gas moles, there is no shift. Adding an inert gas at constant volume causes no shift.'),
        point('shift-catalyst', 'Do a catalyst or surface area shift equilibrium?',
          'No. A catalyst speeds up the forward and reverse reactions equally, and more surface area does the same for a heterogeneous reaction. Equilibrium is reached sooner, but the equilibrium position and Keq are unchanged.'),
        point('haber', 'Haber process and hemoglobin',
          'N₂ + 3H₂ ⇌ 2NH₃, ΔH = −92 kJ. High pressure favours NH₃. Low temperature favours the yield but is too slow, so industry compromises at about 450 °C with an iron catalyst and removes NH₃ as it forms. In blood, Hb + O₂ ⇌ HbO₂: high O₂ in the lungs shifts it right; low O₂ in tissues shifts it left and releases oxygen.')
      ]),
      topic('keq', 'Equilibrium Constant', [
        point('keq-expression', 'Write a Keq expression',
          'Keq = [products]^coefficients ÷ [reactants]^coefficients, using equilibrium concentrations. Leave out pure solids and liquids, whose concentrations do not change. For 2SO₂ + O₂ ⇌ 2SO₃, Keq = [SO₃]² / ([SO₂]²[O₂]). For CaCO₃(s) ⇌ CaO(s) + CO₂(g), Keq = [CO₂].'),
        point('keq-meaning', 'What does the size of Keq tell you?',
          'A large Keq (much greater than 1) means products are favoured at equilibrium; a small Keq means reactants are favoured. Calculate the trial value Q with current concentrations: if Q < Keq, the reaction shifts right; if Q > Keq, it shifts left; if Q = Keq, it is at equilibrium.'),
        point('ice', 'Calculate Keq with an ICE table',
          'List Initial, Change and Equilibrium concentrations, using the coefficients for the changes. For H₂ + I₂ ⇌ 2HI starting at 0.50 mol/L H₂ and I₂, with 0.80 mol/L HI at equilibrium: HI rose by 0.80, so H₂ and I₂ each fell by 0.40 to 0.10 mol/L. Keq = 0.80² / (0.10 × 0.10) = 64.'),
        point('keq-temperature', 'What changes the value of Keq?',
          'Only temperature. Changing concentration, pressure, volume, surface area or adding a catalyst can change the position or the rate, but not Keq. For an exothermic reaction, raising the temperature decreases Keq; for an endothermic reaction it increases Keq.')
      ])
    ]),
    unit('solubility', '🧂', 'Solubility Equilibrium', [
      topic('ksp', 'Saturated Solutions & Ksp', [
        point('saturated', 'A saturated solution is an equilibrium',
          'In a saturated solution with undissolved solid, dissolving and crystallizing happen at equal rates: AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq). The ion concentrations stay constant at a given temperature. Ionic compounds with solubility below about 0.1 mol/L are described as having low solubility.'),
        point('ksp-expression', 'Write a Ksp expression',
          'Ksp is a Keq for a dissolving solid, so the solid is left out: it is the product of the ion concentrations raised to their coefficients. For PbI₂(s) ⇌ Pb²⁺ + 2I⁻, Ksp = [Pb²⁺][I⁻]². A smaller Ksp usually means lower solubility for salts of the same ion ratio.'),
        point('ksp-from-solubility', 'Calculate Ksp from solubility',
          'Write the ion concentrations from the molar solubility s and the formula. For a salt AB₂, [A²⁺] = s and [B⁻] = 2s, so Ksp = s(2s)² = 4s³. If s = 2.0 × 10⁻³ mol/L, Ksp = 4(2.0 × 10⁻³)³ = 3.2 × 10⁻⁸. For a 1:1 salt with s = 2.0 × 10⁻⁴ mol/L, Ksp = s² = 4.0 × 10⁻⁸.'),
        point('solubility-from-ksp', 'Calculate solubility from Ksp',
          'Let s be the molar solubility and substitute into Ksp. For AgCl, Ksp = s² = 1.8 × 10⁻¹⁰, so s = √(1.8 × 10⁻¹⁰) = 1.3 × 10⁻⁵ mol/L. Multiply by molar mass to get grams per litre.')
      ]),
      topic('precipitation', 'Precipitation', [
        point('trial-ksp', 'Will a precipitate form?',
          'Find the ion concentrations after mixing (volumes add, so each is diluted), then calculate the trial ion product. If it exceeds Ksp, a precipitate forms. Mixing equal volumes of 2.0 × 10⁻⁴ mol/L AgNO₃ and NaCl gives 1.0 × 10⁻⁴ mol/L of each ion; trial product 1.0 × 10⁻⁸ > 1.8 × 10⁻¹⁰, so AgCl precipitates.'),
        point('max-concentration', 'Maximum ion concentration before precipitation',
          'Rearrange Ksp for the unknown ion. With [Ag⁺] = 0.010 mol/L, the largest [Cl⁻] that stays dissolved is Ksp / [Ag⁺] = 1.8 × 10⁻¹⁰ / 0.010 = 1.8 × 10⁻⁸ mol/L. Any more chloride starts precipitation.'),
        point('common-ion', 'The common ion effect',
          'Adding an ion that is already in the equilibrium shifts it left, so less solid dissolves. AgCl is less soluble in 0.10 mol/L NaCl than in pure water: s = 1.8 × 10⁻¹⁰ / 0.10 = 1.8 × 10⁻⁹ mol/L instead of 1.3 × 10⁻⁵ mol/L.'),
        point('remove-ions', 'Removing and measuring ions',
          'Precipitation can remove unwanted ions. Hard water contains Ca²⁺ and Mg²⁺; adding carbonate (washing soda) precipitates CaCO₃ and MgCO₃. To measure chloride, titrate with Ag⁺ until all Cl⁻ has precipitated as AgCl, or weigh the dried precipitate (gravimetric analysis).')
      ])
    ]),
    unit('acids-bases', '🧪', 'Acids & Bases', [
      topic('acid-base-theory', 'Acid–Base Theory', [
        point('bronsted', 'Brønsted–Lowry acids and bases',
          'An acid donates a proton (H⁺); a base accepts one. A conjugate pair differs by one proton. In HF + H₂O ⇌ F⁻ + H₃O⁺, the pairs are HF/F⁻ and H₃O⁺/H₂O.'),
        point('amphiprotic', 'Amphiprotic substances',
          'An amphiprotic substance can donate or accept a proton: H₂O, HCO₃⁻, H₂PO₄⁻ and HPO₄²⁻. HCO₃⁻ + H₃O⁺ → H₂CO₃ + H₂O (acting as a base); HCO₃⁻ + OH⁻ → CO₃²⁻ + H₂O (acting as an acid).'),
        point('strength', 'Strong vs weak acids',
          'A strong acid ionizes almost completely in water (HCl, HBr, HI, HNO₃, HClO₄, H₂SO₄ for its first proton); a weak acid only partly. Strength is not concentration: 0.10 mol/L acetic acid is weak but not dilute. At equal concentrations a strong acid conducts electricity better because it makes more ions.'),
        point('acid-table', 'Use the table of relative acid strength',
          'Stronger acids are higher on the left; their conjugate bases are weaker. An acid–base equilibrium favours the side with the weaker acid and weaker base. HF + NH₃ ⇌ F⁻ + NH₄⁺ favours products because HF is a stronger acid than NH₄⁺. In water no acid is stronger than H₃O⁺, and no base is stronger than OH⁻.')
      ]),
      topic('water', 'Water & pH', [
        point('kw', 'Water as an equilibrium system',
          '2H₂O ⇌ H₃O⁺ + OH⁻, with Kw = [H₃O⁺][OH⁻] = 1.00 × 10⁻¹⁴ at 25 °C. In neutral water both are 1.00 × 10⁻⁷ mol/L. The reaction is endothermic, so Kw increases with temperature; hot neutral water has pH below 7 but is still neutral.'),
        point('ph', 'pH and pOH',
          'pH = −log[H₃O⁺] and pOH = −log[OH⁻]; at 25 °C, pH + pOH = 14.00. [H₃O⁺] = 10^−pH. Each pH unit is a tenfold change. The number of decimal places in a pH equals the number of significant figures in the concentration: [H₃O⁺] = 1.0 × 10⁻³ mol/L gives pH 3.00.'),
        point('strong-ph', 'pH of strong acid and base solutions',
          'Strong acids and bases ionize completely, so use the ion concentration directly. 0.020 mol/L HCl: [H₃O⁺] = 0.020, pH = 1.70. 0.010 mol/L Ba(OH)₂ gives two OH⁻ per formula unit: [OH⁻] = 0.020, pOH = 1.70, pH = 12.30.')
      ]),
      topic('weak', 'Weak Acids & Bases', [
        point('ka', 'Ka and the pH of a weak acid',
          'For HA + H₂O ⇌ H₃O⁺ + A⁻, Ka = [H₃O⁺][A⁻] / [HA]. Because ionization is small, assume [HA] at equilibrium ≈ its initial concentration. For 0.10 mol/L CH₃COOH (Ka = 1.8 × 10⁻⁵): [H₃O⁺] = √(1.8 × 10⁻⁵ × 0.10) = 1.3 × 10⁻³ mol/L, pH = 2.87.'),
        point('ka-from-ph', 'Find Ka from a measured pH',
          'Measured pH gives [H₃O⁺], which also equals [A⁻]. A 0.10 mol/L weak acid with pH 3.00 has [H₃O⁺] = 1.0 × 10⁻³ mol/L, so Ka = (1.0 × 10⁻³)² / (0.10 − 0.0010) = 1.0 × 10⁻⁵. Only 1.0% of the acid is ionized.'),
        point('kb', 'Kb and conjugate pairs',
          'For a weak base B + H₂O ⇌ HB⁺ + OH⁻, Kb = [HB⁺][OH⁻] / [B]. For a conjugate pair, Ka × Kb = Kw. NH₄⁺ has Ka = 5.6 × 10⁻¹⁰, so NH₃ has Kb = 1.00 × 10⁻¹⁴ / 5.6 × 10⁻¹⁰ = 1.8 × 10⁻⁵. The weaker the acid, the stronger its conjugate base.')
      ])
    ]),
    unit('titration', '⚗️', 'Titration & Salts', [
      topic('titrations', 'Titration', [
        point('equivalence', 'Equivalence point vs end point',
          'At the equivalence point the moles of acid and base match the balanced equation. The end point is where the indicator changes colour. Choose an indicator whose colour change happens near the equivalence pH, and use a standard solution of accurately known concentration in the burette.'),
        point('titration-calc', 'Titration calculations',
          'Find the moles of the standard solution, use the mole ratio, then divide by the sample volume. 25.0 mL of HCl needs 18.0 mL of 0.100 mol/L NaOH: n(NaOH) = 1.80 × 10⁻³ mol = n(HCl), so [HCl] = 1.80 × 10⁻³ / 0.0250 L = 0.0720 mol/L. For H₂SO₄, n(acid) = ½ n(NaOH).'),
        point('titration-curves', 'Read a titration curve',
          'Strong acid + strong base: equivalence at pH 7. Weak acid + strong base: equivalence above 7, because the conjugate base is basic; the flatter buffer region comes before it, and at half-equivalence pH = pKa. Strong acid + weak base: equivalence below 7. The steep vertical section is where the indicator must change colour.'),
        point('indicator', 'How indicators work',
          'An indicator is a weak acid whose two forms have different colours: HInd ⇌ H⁺ + Ind⁻. It changes colour when [HInd] = [Ind⁻], so at the transition point Ka(indicator) = [H₃O⁺]. An indicator that changes at pH 4.0 has Ka = 1 × 10⁻⁴. Phenolphthalein (about pH 8.2–10) suits weak acid–strong base titrations; methyl orange (about 3.2–4.4) suits strong acid–weak base.')
      ]),
      topic('salts', 'Salts & Buffers', [
        point('hydrolysis', 'Is a salt solution acidic, basic or neutral?',
          'Look at each ion. Ions from strong acids and bases (Na⁺, K⁺, Cl⁻, NO₃⁻) are spectators. The conjugate base of a weak acid (F⁻, CH₃COO⁻, CO₃²⁻) makes the solution basic; the conjugate acid of a weak base (NH₄⁺) and small, highly charged metal ions (Al³⁺, Fe³⁺) make it acidic. For an amphiprotic ion compare Ka and Kb: HCO₃⁻ has Kb 2.3 × 10⁻⁸ > Ka 5.6 × 10⁻¹¹, so it is basic.'),
        point('salt-ph', 'pH of a salt solution',
          'Treat the hydrolysing ion as a weak base or acid, finding Kb or Ka from Ka × Kb = Kw. 0.10 mol/L CH₃COONa: Kb = 1.00 × 10⁻¹⁴ / 1.8 × 10⁻⁵ = 5.6 × 10⁻¹⁰; [OH⁻] = √(5.6 × 10⁻¹⁰ × 0.10) = 7.5 × 10⁻⁶ mol/L; pOH = 5.13, pH = 8.87.'),
        point('buffer', 'How does a buffer resist pH change?',
          'A buffer contains similar amounts of a weak acid and its conjugate base, such as CH₃COOH and CH₃COO⁻. Added H₃O⁺ reacts with the base and added OH⁻ reacts with the acid, so the pH changes only slightly until one component runs out. Blood uses H₂CO₃ and HCO₃⁻ to stay near pH 7.4.'),
        point('oxides', 'Oxides in water and acid rain',
          'Non-metal oxides form acids: CO₂ + H₂O → H₂CO₃, SO₃ + H₂O → H₂SO₄. Emissions from burning fossil fuels and from smelting produce acid rain, which lowers the pH of lakes, harms fish and forests and dissolves limestone. Metal oxides form bases: CaO + H₂O → Ca(OH)₂, which is why lime can neutralize acidic lakes and soils.')
      ])
    ]),
    unit('electrochemistry', '🔋', 'Electrochemistry', [
      topic('redox', 'Oxidation & Reduction', [
        point('oxidation-number', 'Assign oxidation numbers',
          'Elements are 0; a monatomic ion equals its charge; O is −2 (−1 in peroxides); H is +1 (−1 in metal hydrides); the numbers add up to the overall charge. For Cr in Cr₂O₇²⁻: 2x + 7(−2) = −2, so x = +6.'),
        point('agents', 'Oxidation, reduction and their agents',
          'Oxidation is loss of electrons (oxidation number rises); reduction is gain (it falls). The oxidizing agent is reduced and the reducing agent is oxidized. In Zn + Cu²⁺ → Zn²⁺ + Cu, Zn is oxidized and is the reducing agent; Cu²⁺ is reduced and is the oxidizing agent.'),
        point('balancing-redox', 'Balance a redox equation',
          'Use half-reactions: balance atoms other than O and H, add H₂O for O, H⁺ for H and electrons for charge. Multiply so the electrons cancel, then add. In basic solution, add OH⁻ to both sides to turn H⁺ into H₂O. Example: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O.'),
        point('spontaneous', 'Predict whether a redox reaction occurs',
          'On the table of standard reduction potentials, stronger oxidizing agents are higher on the left and stronger reducing agents lower on the right. A reaction is spontaneous when the oxidizing agent is above the reducing agent. Cu²⁺ (0.34 V) reacts with Zn, but Zn²⁺ (−0.76 V) does not react with Cu.'),
        point('redox-titration', 'Redox titration',
          'Acidified KMnO₄ is self-indicating: purple MnO₄⁻ becomes colourless Mn²⁺ until the end point. MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O. If 20.0 mL of Fe²⁺ needs 12.0 mL of 0.0200 mol/L KMnO₄: n(MnO₄⁻) = 2.40 × 10⁻⁴ mol, n(Fe²⁺) = 5 × 2.40 × 10⁻⁴ = 1.20 × 10⁻³ mol, [Fe²⁺] = 0.0600 mol/L.')
      ]),
      topic('galvanic', 'Electrochemical Cells', [
        point('cell-parts', 'Parts of an electrochemical cell',
          'Two half-cells are joined by a wire and a salt bridge. Oxidation happens at the anode (negative) and reduction at the cathode (positive). Electrons flow through the wire from anode to cathode; in the salt bridge, anions move toward the anode and cations toward the cathode. In a Zn–Cu cell the zinc anode loses mass and copper plates onto the cathode.'),
        point('cell-voltage', 'Calculate a standard cell voltage',
          'E°cell = E°(cathode) − E°(anode), using reduction potentials measured against the hydrogen electrode (0.00 V) at 1.0 mol/L, 25 °C and 101.3 kPa. Zn–Cu: 0.34 − (−0.76) = 1.10 V. A positive E°cell means the reaction is spontaneous. The voltage falls as the cell runs and reaches 0 V at equilibrium: a dead battery.'),
        point('batteries', 'Batteries and fuel cells',
          'A lead-acid battery has Pb and PbO₂ electrodes in H₂SO₄, is rechargeable and uses six 2 V cells for 12 V. An alkaline cell has a zinc anode and an MnO₂ cathode in KOH, giving about 1.5 V. A hydrogen–oxygen fuel cell runs 2H₂ + O₂ → 2H₂O continuously as long as fuel is supplied, at about 1.23 V per cell.'),
        point('corrosion', 'Corrosion and cathodic protection',
          'Rusting is an electrochemical cell: iron is oxidized at anode areas (Fe → Fe²⁺ + 2e⁻) while O₂ + 2H₂O + 4e⁻ → 4OH⁻ at cathode areas. Paint and oil block water and air. Galvanizing coats iron with zinc. Cathodic protection makes the iron a cathode, by attaching a more reactive sacrificial metal such as Mg or Zn, or by applying a small voltage, as on ship hulls and pipelines.')
      ]),
      topic('electrolytic', 'Electrolytic Cells', [
        point('electrolysis', 'How does an electrolytic cell work?',
          'An external power supply forces a non-spontaneous redox reaction. Oxidation still happens at the anode, now connected to the positive terminal, and reduction at the cathode, connected to the negative terminal. In molten NaCl, Na⁺ is reduced to sodium metal at the cathode and Cl⁻ is oxidized to Cl₂ gas at the anode.'),
        point('min-voltage', 'Minimum voltage for electrolysis',
          'The minimum voltage equals the size of the negative E° for the reaction being forced. For molten NaCl: E° = E°(Na⁺/Na) − E°(Cl₂/Cl⁻) = −2.71 − 1.36 = −4.07 V, so at least 4.07 V is needed. In aqueous solutions, water may be oxidized or reduced instead of the ions, so check its half-reactions too.'),
        point('refining', 'Refining metals and electroplating',
          'In electrolytic refining, the impure metal is the anode and dissolves; pure metal plates onto the cathode. Zinc is produced by electrolysis of zinc sulfate solution, as at the refinery in Trail, BC. Aluminum is made by electrolysing alumina dissolved in molten cryolite, as at the smelter in Kitimat, BC. Electroplating uses the same idea to coat objects with silver, chromium or nickel.')
      ])
    ])
  ]
};
