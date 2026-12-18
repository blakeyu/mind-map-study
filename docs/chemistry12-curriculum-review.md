# Chemistry 12 curriculum review

Source: [BC Chemistry 12 curriculum](https://curriculum.gov.bc.ca/curriculum/science/12/chemistry), read from the Ministry's DOCX of the Big Ideas, content and elaborations on December 17, 2026. The curriculum has no diagrams, only text.

**Status:** this is a draft written for the app. A BC Chemistry 12 teacher still needs to sign off on it, as with the other courses ([curriculum audit](curriculum-audit.md)).

## Course outline in the app

`chemistry12.js` has 6 units, 16 topics and 62 cards. Each Big Idea has a unit. Acids and bases have two units because the curriculum covers them in more depth than any other area.

| Big Idea | Unit | Topics | Cards |
|---|---|---|---:|
| Reaction rates depend on collisions | Reaction Kinetics | Reaction Rate; Collision Theory & Energy; Mechanisms & Catalysts | 12 |
| Dynamic equilibrium shifts with conditions | Chemical Equilibrium | Dynamic Equilibrium; Le Châtelier’s Principle; Equilibrium Constant | 12 |
| Saturated solutions are equilibrium systems | Solubility Equilibrium | Saturated Solutions & Ksp; Precipitation | 8 |
| Acid and base strength depend on dissociation | Acids & Bases | Acid–Base Theory; Water & pH; Weak Acids & Bases | 10 |
| (same) | Titration & Salts | Titration; Salts & Buffers | 8 |
| Oxidation and reduction are complementary | Electrochemistry | Oxidation & Reduction; Electrochemical Cells; Electrolytic Cells | 12 |

## Content coverage

| Curriculum content and elaborations | Cards |
|---|---|
| Reaction rate: homogeneous and heterogeneous; factors; controlling rate | `rate-measure`, `rate-factors`, `heterogeneous`, `rate-control` |
| Collision theory: geometry, successful collisions, activated complex, intermediates, activation energy on PE diagrams | `collision-theory`, `pe-diagram`, `mechanism` |
| Energy change: PE, KE, ΔH, catalysis | `energy-change`, `ke-distribution`, `pe-diagram`, `catalyst` |
| Reaction mechanism; rate-determining step | `mechanism`, `rate-step` |
| Catalysts: catalytic converters, the body, CFCs and ozone | `catalyst`, `catalyst-uses` |
| Dynamic equilibrium: reversibility, PE diagram, conditions | `reversible`, `equilibrium-conditions` |
| Le Châtelier: concentration, temperature (enthalpy and entropy), pressure, catalyst; Haber process, hemoglobin | `enthalpy-entropy`, `shift-concentration`, `shift-temperature`, `shift-pressure`, `shift-catalyst`, `haber` |
| Keq: homogeneous and heterogeneous; pure solids and liquids; effects of conditions | `keq-expression`, `keq-meaning`, `ice`, `keq-temperature` |
| Ksp as a specialized Keq | `saturated`, `ksp-expression`, `ksp-from-solubility`, `solubility-from-ksp` |
| Precipitate prediction; maximum allowable concentration | `trial-ksp`, `max-concentration`, `common-ion`, `remove-ions` |
| Relative strength: conductivity, table of relative acid strength, equations in water | `bronsted`, `strength`, `acid-table` |
| Weak acids and bases as equilibrium systems | `ka`, `ka-from-ph`, `kb` |
| Kw, [H₃O⁺], [OH⁻], pH, pOH | `kw`, `ph`, `strong-ph` |
| Titration: strong–strong, weak acid–strong base, strong acid–weak base; indicator Ka | `equivalence`, `titration-calc`, `titration-curves`, `indicator` |
| Hydrolysis of salts: acidic, basic, neutral; amphiprotic ions | `amphiprotic`, `hydrolysis`, `salt-ph` |
| Metal and non-metal oxides in water; environmental impact; buffers | `oxides`, `buffer` |
| Oxidation number; balancing redox | `oxidation-number`, `agents`, `balancing-redox` |
| Redox titration in grams, moles and molarity | `redox-titration` |
| Electrochemical cells: half-reactions, E°; lead-acid, alkaline, H₂–O₂ fuel cells | `cell-parts`, `cell-voltage`, `spontaneous`, `batteries` |
| Electrolytic cells: half-reactions, minimum voltage; refining zinc and aluminum; cathodic protection | `electrolysis`, `min-voltage`, `refining`, `corrosion` |

**Curricular competencies with a quantitative side** are covered as follows:

- Rate from data: `rate-measure`.
- The KE distribution curve: `ke-distribution`.
- Titration curves: `titration-curves`.
- Building a reduction half-reaction table: `spontaneous`.
- Ion concentration by titration or gravimetric methods: `remove-ions`, `titration-calc`.

Two of these are only partly covered:

- **Electrode mass changes in cells** are described qualitatively in `cell-parts` and `refining`. There is no Faraday calculation, because the content list does not name one.
- **The table of reduction potentials and the table of relative acid strength** are explained, but the app does not reproduce either table. Students should use the data booklet their class uses.

## Formula sheet

`formulas.chemistry12` has 24 formulas: 19 core and 5 support. There is no extension group.

**Core** formulas are the quantitative relationships named in the curriculum:

- rate
- Ea and ΔH from a PE diagram
- Keq and the ICE table
- Ksp, Ksp and solubility, trial ion product, maximum ion concentration
- Kw, pH/pOH, [H₃O⁺] from pH
- Ka, Kb, Ka × Kb = Kw
- titration n = cV
- indicator Ka
- redox titration ratio
- E°cell and minimum electrolysis voltage

**Support** formulas are commonly taught with them:

- Ea(reverse)
- trial value Q
- the weak-acid approximation
- percent ionization
- the sum of oxidation numbers

## Data values

Cards use common BC data-booklet values at 25 °C:

| Quantity | Value |
|---|---|
| Kw | 1.00 × 10⁻¹⁴ |
| Ka(CH₃COOH) | 1.8 × 10⁻⁵ |
| Ka(NH₄⁺) | 5.6 × 10⁻¹⁰ |
| Ksp(AgCl) | 1.8 × 10⁻¹⁰ |
| Ka(H₂CO₃) | 4.3 × 10⁻⁷ |
| Ka(HCO₃⁻) | 5.6 × 10⁻¹¹ |
| E°(Cu²⁺/Cu) | 0.34 V |
| E°(Zn²⁺/Zn) | −0.76 V |
| E°(Ag⁺/Ag) | 0.80 V |
| E°(Na⁺/Na) | −2.71 V |
| E°(Cl₂/Cl⁻) | 1.36 V |

A class booklet may differ slightly. I checked the worked examples' arithmetic with a script. The exam's numbers are also checked in `tests/exam.test.mjs`.

## Exam and other activities

- **Mock exam:** six skills with exact answers: average rate, Keq from an ICE table, solubility from Ksp, pH of a weak acid, titration and E°cell. Ksp answers are entered as the number in front of × 10⁻⁵ mol/L, so students never have to type scientific notation.
- **Rebuild Map:** three paths:
  - catalyst → activation energy
  - weak acid → conjugate base
  - table order → E°cell → spontaneity
- **Science in English:** one term pair per card.
- **Diagrams:** a PE diagram with a catalysed path (the `pe-diagram` card's numbers), a weak acid–strong base titration curve computed from Ka = 1.8 × 10⁻⁵ (start pH 2.87, pKa 4.74, equivalence pH 8.72 at 25.0 mL) and a Zn–Cu cell (1.10 V). Each has a fill-in task; `tests/diagrams.test.mjs` checks the numbers.
- **Not yet built:** checked practice and inline map links.

## Open questions for a teacher

1. Should buffers stay qualitative? The curriculum lists buffers under applications and gives no buffer pH calculation.
2. The curriculum says to calculate the minimum voltage for electrolysis. Should the card also cover overpotential, or the rule that water is oxidized before Cl⁻ at low concentration?
3. Which data booklet values does the class use?
