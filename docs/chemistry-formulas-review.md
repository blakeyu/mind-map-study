# Chemistry 11 formula coverage review

**Status:** AI-assisted review on December 16, 2026, at `5eaeed0`. A teacher still needs to sign off on every row (see [curriculum audit](curriculum-audit.md)). Use this review to define the scope of the formula page and of content changes.

**Source:** [BC Ministry of Education and Child Care: Chemistry 11](https://curriculum.gov.bc.ca/curriculum/science/11/chemistry), including the Big Ideas, Curricular Competencies and Content elaborations from the Ministry's downloadable Word version of the page. The web page itself does not display the elaborations. Compared with the 48 Chemistry cards (`app.js`, `course-zh.js`) and the mini mock exam (`exam.js`) at that commit.

**Summary:** The Ministry content is light on formulas. Its quantitative requirements are the mole, dimensional analysis, stoichiometry (mass, number of molecules, gas volumes, limiting and excess reactants), energy changes (ΔH), solution stoichiometry (molarity, dilution, ion concentration when two solutions are mixed) and measurement (significant figures, uncertainty, scientific notation). The app taught most of these. It also teaches several formulas that are not on the Chemistry 11 list. Four required items were missing or only implied.

## 1. Required by BC Chemistry 11

| Formula or rule | Curriculum basis | App at review time |
|---|---|---|
| n = m / M; M from a chemical formula | Content: "the mole"; "calculation of mass and molar quantities" | Covered: kp17–kp18 |
| N = n × Nₐ (6.022 × 10²³ mol⁻¹) | Stoichiometric calculations: "number of molecules" | Covered: kp18 |
| V = n × molar volume (22.4 L/mol at 0 °C, 101.3 kPa) | Stoichiometric calculations: "gas volumes" | Covered: kp18, kp31. STP convention needs a teacher decision |
| Mole ratio from the balanced equation | Stoichiometric calculations | Covered: kp21 |
| Limiting and excess reactant | "excess and limiting reactants" | Covered: kp22 |
| Factor-label (unit-analysis) method | Dimensional analysis: "factor-label method" | **Gap:** implied by kp21; no card or worked example |
| Significant figures (× ÷: fewest significant figures; + −: fewest decimal places), scientific notation | "using significant figures" (twice); competency: "significant figures, uncertainty, scientific notation" | **Gap:** no card; the curriculum audit noted "no rounding instruction" |
| Energy from moles: q = n × ΔH; ΔH = H(products) − H(reactants); sign shows exothermic or endothermic | Reactions: "energy changes (ΔH)" | **Partial:** kp35–kp36 cover ΔH and its sign, not energy from moles |
| c = n / V | Aqueous stoichiometry: "molarity" | Covered: kp24 |
| C₁V₁ = C₂V₂ | Aqueous stoichiometry: "dilution effect" | Covered: kp24 |
| Ion concentration from a dissociation equation, e.g. [Cl⁻] = 2 × c(CaCl₂) | Solubility: "dissociation of ions, dissociation equation" | **Gap** |
| Mixing two solutions: c = n(total) / (V₁ + V₂) | "concentration of ions in solution when two solutions are mixed" | **Gap:** named explicitly in the elaborations |
| Percent error; uncertainty in derived values | Competency elaboration: "Calculate uncertainty in derived values" | **Gap** |

## 2. Commonly taught alongside (not named by the Ministry)

These usually appear in BC Chemistry 11 classes and textbooks under "the mole" and "analysis techniques". Include them as supporting formulas and let the teacher trim the list.

| Formula | App |
|---|---|
| Percent composition; empirical and molecular formula multiplier | kp19 |
| Percent yield = actual / theoretical × 100% | kp22 |
| Titration at equivalence: c₁V₁ / a = c₂V₂ / b | kp25 |
| ppm = mg solute / kg solution (≈ mg/L in dilute water) | kp24; supports dissolved oxygen, nitrate and phosphorus analysis named in the curriculum |
| Density d = m / V | kp3 names density; no formula |
| Average atomic mass = Σ (isotope mass × abundance) | kp7 |

## 3. In the app but not on the Chemistry 11 list

| Formula | App | Where it belongs |
|---|---|---|
| Boyle, Charles, Gay-Lussac, combined gas law, PV = nRT, Dalton's law | kp29–kp31 | Not listed; the curriculum names only gas volumes in stoichiometry |
| q = mcΔT (calorimetry) | kp37 | Specific heat is BC Physics 11 content; Chemistry 11 names only ΔH |
| pH and pOH calculations, Kw | kp45 | pH appears only as an analysis technique; calculations are likely Chemistry 12 (teacher to confirm) |
| Kc expression | kp46 | Likely Chemistry 12 |
| Hess's law, bond-energy estimates | kp36 | Extension |

Keep these cards, but label them as going beyond Chemistry 11 on the formula page.

**Exam imbalance (fixed December 16, 2026):** three of the six mini mock exam skills (gas pressure, calorimetry, pH) were in section 3. They are now limiting reactant (kp22), ion concentration after mixing (kp51) and energy from moles (kp50). Gas volume at STP and dilution are still not examined. The exam has no question on limiting reactants, gas volume, dilution, mixed solutions or particle count, which are all required. Rebalancing is a separate backlog item.

## Decisions for a teacher

- **STP convention:** the app uses 0 °C and 101.3 kPa (22.4 L/mol). IUPAC STP since 1982 is 0 °C and 100 kPa (22.7 L/mol). Use the class's convention.
- Whether gas laws, calorimetry or pH calculations are taught in this class as enrichment.
- The list in section 2.

## Follow-up

- [x] Add cards for the four gaps (kp49–kp52) and a formula page with core, supporting and extension sections (V1.7).
- [x] Mole roadmap diagram with a fill-in task at the top of the formula sheet. The BC curriculum documents contain no diagrams (only Ministry logos), so diagrams are original. Its competency "construct, analyze, and interpret graphs, models, and/or diagrams" supports adding them.
- [x] Energy diagrams for ΔH (exothermic and endothermic) after the enthalpy formula, and dilution and mixing beakers after the mixing formula, each with a fill-in task. The beaker numbers match the kp51 worked example.
- [x] Rebalance the mock exam toward section 1 skills: limiting reactant, mixing and energy from moles replace gas pressure, calorimetry and pH.
- [ ] Teacher sign-off on this review.
