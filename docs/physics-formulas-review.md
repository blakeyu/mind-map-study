# Physics 11 formula coverage review

**Status:** AI-assisted review on December 17, 2026, at `905e923`. A teacher still needs to sign off on every row (see [curriculum audit](curriculum-audit.md)). Use it with the [Chemistry formula review](chemistry-formulas-review.md); both define what the Formulas tab shows.

**Source:** [BC Ministry of Education and Child Care: Physics 11](https://curriculum.gov.bc.ca/curriculum/science/11/physics), including the Big Ideas, Curricular Competencies and Content elaborations from the Ministry's downloadable Word version of the page. Like Chemistry, the documents contain no diagrams or equations; the only images are Ministry logos. Compared with the 54 Physics cards (`physics.js`) and the mini mock exam (`exam.js`).

**Summary:** Unlike Chemistry, the Physics cards already match the curriculum closely. Every formula the cards teach is on the BC content list, so there is no "Beyond Physics 11" group. Three items were missing or partial: percent error and difference, significant figures and uncertainty, and area under a graph as work. The mock exam's six skills are all core.

## 1. Required by BC Physics 11

| Content (elaboration) | Formulas | Cards |
|---|---|---|
| Vectors: addition, subtraction, right-angle trigonometry | Aₓ = A cos θ, Aᵧ = A sin θ; R = √(Rₓ² + Rᵧ²), θ = tan⁻¹(Rᵧ/Rₓ) | `components`, `resultant` |
| Uniform and accelerated motion: graphical and quantitative | v = Δx/Δt, x = x₀ + vt; a = Δv/Δt; v = v₀ + at; Δx = v₀t + ½at²; v² = v₀² + 2aΔx | `uniform`, `acceleration`, `kinematics` |
| Projectiles: vertical, horizontal, angled launch | vᵧ = v₀ᵧ − gt, Δy = v₀ᵧt − ½gt²; Δx = vₓt, t = √(2h/g); v₀ₓ = v₀ cos θ, v₀ᵧ = v₀ sin θ | `vertical`, `horizontal`, `angled` |
| Contact forces: normal, spring, tension, friction | F_f ≤ μₛN, F_f = μₖN; F = −kx | `normal`, `friction`, `spring` |
| Newton's laws; free-body diagrams | ΣF = ma; F_g = mg | `inertia`, `net`, `pairs`, `weight` |
| Forces in systems: multi-body, inclines, angled forces, elevators | a = F_net/(m₁ + m₂); mg sin θ, mg cos θ; F cos θ, N = mg − F sin θ; N − mg = ma; ΣF = 0 | `two-carts`, `incline`, `angled-pull`, `elevator`, `equilibrium-force` |
| Simple machines; power and efficiency (mechanical and electrical) | MA = F_out/F_in; efficiency = useful output / input × 100%; P = W/t | `machines`, `efficiency`, `power` |
| Conservation of energy; work and energy | W = Fd cos θ; Eₖ = ½mv²; W_net = ΔEₖ; ΔEₚ = mgΔh; Eₖ₁ + Eₚ₁ = Eₖ₂ + Eₚ₂ | `work`, `kinetic`, `potential`, `conservation` |
| Thermal equilibrium (calorimeter); specific heat capacity | Q = mcΔT; Q_lost = Q_gained | `heat`, `thermal` |
| DC circuits, Ohm's and Kirchhoff's laws, terminal voltage vs EMF | I = ΔQ/Δt; V = ΔE/Q; V = IR; series and parallel resistance; ΣV = 0, ΣI in = ΣI out; V = ε − Ir; P = VI = I²R = V²/R; E = Pt | `current`, `voltage`, `ohm`, `series`, `parallel`, `emf`, `electric-power` |
| Waves: properties, reflection, standing waves | f = 1/T; v = fλ; θᵢ = θᵣ; L = nλ/2; L = nλ/4 (odd n) | `period`, `wave-speed`, `reflection`, `harmonics` |
| Sound: speed; frequency: harmonic, fundamental, beat | d = vt/2 (echo); f_beat = \|f₁ − f₂\| | `medium`, `driving` |
| Graphical methods: slope with significant figures and units, area under a graph (displacement, work) | slope = Δy/Δx; area under v–t = Δx; area under F–d = W | `slope`, `area` — **area was partial: work added** |
| Competency: "calculate % error or difference"; significant figures, uncertainty | % error; significant-figure rules | **Gap: new card `error`** |

## 2. Commonly taught alongside

| Formula | Card |
|---|---|
| % difference = \|a − b\| / ((a + b)/2) × 100% | `error` |
| Elastic potential energy Eₚ = ½kx² | `potential` |
| Ideal mechanical advantage IMA = d_in / d_out | `machines` |
| Node spacing λ/2, node to antinode λ/4 | `nodes` |
| Δx = ½(v₀ + v)t | `kinematics` |

## 3. Not in the app: teacher decisions

The curriculum names these topics, but the app teaches them only qualitatively. Add formulas only if the class calculates with them.

- **Doppler shift and sonic boom:** f′ = f·v / (v ∓ v_s). The `doppler` card is conceptual.
- **Speed of sound and temperature:** v ≈ 331 + 0.6T (m/s, T in °C). The `medium` card uses 343 m/s at 20 °C.
- **Refraction:** the curriculum lists refraction as a behaviour; Snell's law is not named. The `refraction` card is conceptual.
- **Random and systematic error:** described in the `error` card; no formula.

## Changes made (V1.7)

- [x] New card `error` (Graphical Analysis): percent error, percent difference, random and systematic error, significant figures. Physics now has 55 cards.
- [x] `area` card: added area under a force–displacement graph as work.
- [x] Physics formulas in the Formulas tab: 49 core and 5 supporting, each linked to its card. The tab now appears for both courses.
- [x] Physics diagrams with fill-in tasks: a velocity–time graph (slope and area), forces on a ramp, and series and parallel circuits using the `series` and `parallel` card numbers. A position–time graph could follow.
- [ ] Teacher sign-off on this review.
