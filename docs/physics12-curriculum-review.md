# Physics 12 curriculum review

Source: [BC Physics 12](https://curriculum.gov.bc.ca/curriculum/science/12/physics). On December 18, 2026, the Big Ideas, content and content elaborations were read from the Ministry's DOCX with elaborations. It showed no version date. The app calls the course **Physics 12** (十二年级物理).

**Status:** this is a draft written for the app. A BC physics teacher still needs to sign it off, as with the other courses ([curriculum audit](curriculum-audit.md)).

## Course outline in the app

`courses/physics12/content.js` has 8 units, 17 topics and 64 cards. Each content item of the curriculum maps to one unit:

| Curriculum content | Unit | Topics | Cards |
|---|---|---|---:|
| Frames of reference; relative motion; postulates of special relativity; relativistic effects | Frames of Reference & Relativity | Relative Motion; Special Relativity | 7 |
| Static equilibrium; First Peoples knowledge and applications of forces in traditional technologies | Static Equilibrium | Translational Equilibrium; Rotational Equilibrium | 7 |
| Uniform circular motion; centripetal force and acceleration; changes to apparent weight | Circular Motion | Centripetal Force & Acceleration; Vertical Circles & Apparent Weight | 7 |
| Gravitational field and Newton's law of universal gravitation; gravitational potential energy; gravitational dynamics and energy relationships | Gravitation | Gravitational Fields & Forces; Orbits & Gravitational Energy | 7 |
| Electric field and Coulomb's law; electric potential energy, potential and potential difference; electrostatic dynamics and energy relationships | Electrostatics | Electric Forces & Fields; Electric Potential & Energy | 9 |
| Magnetic field and magnetic force | Magnetic Fields & Forces | Magnetic Fields; Magnetic Forces | 7 |
| Electromagnetic induction; applications of electromagnetic induction | Electromagnetic Induction | Faraday's & Lenz's Laws; Motors, Generators & Transformers | 8 |
| Impulse and momentum; conservation of momentum and energy in collisions; graphical methods in physics | Momentum & Graphical Methods | Impulse & Momentum; Collisions; Graphical Methods | 12 |

Momentum and graphical methods share one unit so that the map keeps eight units, one per colour. Graphical methods are used in every unit; their cards take examples from forces and fields.

## Content coverage

| Elaboration | Cards |
|---|---|
| Frames of reference; relative motion in 1D and 2D | `frames-of-reference`, `relative-velocity`, `river-crossing` |
| Postulates; relativistic effects on time, length and mass | `postulates`, `time-dilation`, `length-contraction`, `relativistic-mass` |
| Translational equilibrium: forces sum to zero, vertical and horizontal | `translational-equilibrium`, `tension-ropes` |
| Rotational equilibrium: torques sum to zero; centre of gravity of a uniform body | `torque`, `rotational-equilibrium`, `centre-of-gravity`, `supported-beam` |
| First Peoples technologies: salmon wheel, canoe paddle, deadfall traps | `traditional-technologies` |
| Uniform circular motion in horizontal and vertical circles | `uniform-circular`, `centripetal-acceleration`, `centripetal-force`, `flat-curve` |
| Apparent weight: on a string, upside down on a roller coaster, Ferris wheel, over a hill, centrifuges | `vertical-circle`, `loop-top`, `over-hill` |
| Gravitational field: vector field, interacts with mass through gravitons, attractive only | `universal-gravitation`, `gravitational-field`, `field-altitude` |
| Satellite motion, orbit changes, launch velocity, escape velocity | `satellite-motion`, `gravitational-pe`, `orbit-change`, `escape-velocity` |
| Electric field: vector field, attractive or repulsive, point charges and parallel plates | `coulomb-law`, `electric-field`, `parallel-plates` |
| Force, charge and distance: 1D and 2D, in orbits, between parallel plates | `forces-2d`, `charge-orbit`, `parallel-plates` |
| Conservation of energy and work: cathode ray tube, mass spectrometer, particle accelerator | `electric-pe`, `electric-potential`, `potential-difference`, `accelerating-charges`, `circular-path` |
| Magnetic field: induced by moving charges; permanent magnets, straight wires and solenoids | `magnetic-field`, `wire-field`, `solenoid` |
| Magnetic force on a moving charge or a current-carrying wire; right-hand rules | `force-on-charge`, `circular-path`, `force-on-wire`, `right-hand-rules` |
| Faraday's law, Lenz's law, current induced by a change in flux; a moving bar, wire or coil | `magnetic-flux`, `faraday-law`, `lenz-law`, `moving-rod` |
| Back EMF, DC motors, generators, transformers | `back-emf`, `dc-motor`, `generator`, `transformer` |
| Impulse and its relation to Newton's second law; closed and isolated system | `momentum`, `impulse`, `force-time-graph`, `conservation-momentum` |
| Elastic, inelastic and completely inelastic collisions; several objects in 1D and 2D; ballistic pendulums | `collision-types`, `collisions-1d`, `collisions-2d`, `ballistic-pendulum` |
| Graphing linear, exponential and inverse relationships; linearizing them; slope of a line of best fit with significant figures and units; interpolating and extrapolating | `linearize`, `best-fit-slope`, `interpolate`, `area-under-curve` |

The Big Ideas are reflected in specific cards:

- **Measurement of motion depends on our frame of reference:** `frames-of-reference`, `relative-velocity`, `postulates`, `time-dilation`.
- **Forces can cause linear and circular motion:** `translational-equilibrium`, `centripetal-force`, `satellite-motion`, `circular-path`.
- **Forces and energy interactions occur within fields:** `gravitational-field`, `electric-field`, `magnetic-field`, `accelerating-charges`.
- **Momentum is conserved within a closed and isolated system:** `conservation-momentum`, `collisions-2d`, `ballistic-pendulum`.

Curricular competencies such as percent error, uncertainty and the inquiry examples (a sibling travelling to Mars, a waterwheel, banked curves, G-suits) are not cards; they belong in class activities. Physics 11 already has a card on percent error and significant figures.

## Conventions

- Worked examples use g = 9.80 m/s², G = 6.67 × 10⁻¹¹ N·m²/kg², k = 8.99 × 10⁹ N·m²/C², c = 3.00 × 10⁸ m/s and e = 1.60 × 10⁻¹⁹ C.
- Card numbers were checked by calculation; rounded answers say so (≈).
- Signs: a direction is chosen as positive in every momentum and circular-motion example. In vertical circles the direction toward the centre is positive.
- The relativistic mass card follows the curriculum's wording ("changes in … mass"). It notes that no object with mass can reach c.

## Formula sheet

`courses/physics12/formulas.js` has 46 formulas: 42 core and 4 support. There is no extension group.

**Core** formulas cover every content item:

- Relativity: relative velocity, the Lorentz factor, time dilation, length contraction, relativistic mass.
- Equilibrium: translational equilibrium, torque, rotational equilibrium.
- Circular motion: speed in a circle, centripetal acceleration and force, apparent weight in a vertical circle, minimum speed at the top.
- Gravitation: universal gravitation, field strength, gravitational potential energy, orbital speed, escape velocity.
- Electrostatics: Coulomb's law, electric field, field between plates, electric potential energy, electric potential, work and potential difference.
- Magnetism: force on a moving charge, radius of a charge's path, force on a wire, field of a straight wire, field inside a solenoid.
- Induction: magnetic flux, Faraday's law, EMF of a moving rod, back EMF, transformer.
- Momentum: momentum, impulse, conservation of momentum, elastic collisions, ballistic pendulum.
- Graphs: slope of a best-fit line, straightening a graph, area under a graph.

**Support** formulas: total energy in orbit, period of an orbit (Kepler's third law), velocity selector and maximum speed on a flat curve. They are common contexts for the core skills, but the curriculum does not name them.

## Diagrams

Each diagram has a fill-in task, and `tests/diagrams.test.mjs` checks its arithmetic.

| Diagram | Shows | Placed after |
|---|---|---|
| Torques on a balanced seesaw | 30 kg at 2.0 m and 40 kg at 1.5 m: weights 294 N and 392 N, torques of 588 N·m in opposite directions, net torque 0, pivot force 686 N | Rotational equilibrium |
| Apparent weight in a vertical loop | 60 kg rider at 14 m/s in a 10 m loop: weight 588 N, v²/r = 19.6 m/s², 1764 N at the bottom, 588 N at the top, both toward the centre, minimum speed 9.9 m/s | Minimum speed at the top |
| Uniform field between parallel plates | 100 V across 0.25 m: 400 V/m from + to −, 50 V halfway, 6.4 × 10⁻¹⁷ N on an electron toward the positive plate, 1.6 × 10⁻¹⁷ J gained crossing the gap | Field between parallel plates |

## Exam and other activities

- **Mock exam:** six skills with exact answers. Each skill appears in both versions with different numbers:
  - centripetal force
  - rotational equilibrium on a seesaw
  - time dilation
  - the uniform field between parallel plates
  - an ideal transformer
  - a completely inelastic collision in 1D
- **Rebuild Map:** three paths:
  - gravitational force supplies the centripetal force for a satellite in a circular orbit
  - a changing magnetic flux induces an EMF that opposes the change: Lenz's law
  - equal and opposite forces → equal and opposite impulses → total momentum conserved in a closed and isolated system
- **Science in English:** one term pair per card.
- **Not built:** checked practice and inline map links, as with Chemistry 12.

## Open questions for a teacher

1. The elaboration says the gravitational field "interacts with mass through gravitons". The card repeats this as the curriculum's model. Should it say more, or less, given that gravitons have not been detected?
2. Relativistic mass is no longer used in most university courses, which keep mass constant and use relativistic momentum. The card follows the curriculum. Is that the right emphasis?
3. Should banked curves have a card? They appear only as an inquiry example, so the app covers flat curves and leaves banking out.
4. Is one card enough for First Peoples technologies? The card names the salmon wheel, the canoe paddle and deadfall traps from the elaboration; a teacher may want local examples.
5. Are the Chinese terms right for classes taught in Chinese? For example, 视重 (apparent weight), 反电动势 (back EMF), 冲击摆 (ballistic pendulum) and 固有时 (proper time).
