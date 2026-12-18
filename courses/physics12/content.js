// BC Physics 12:
// https://curriculum.gov.bc.ca/curriculum/science/12/physics
// Coverage: docs/physics12-curriculum-review.md. Keep IDs stable: progress is stored by point ID.
// Worked examples use g = 9.80 m/s², G = 6.67 × 10⁻¹¹ N·m²/kg², k = 8.99 × 10⁹ N·m²/C²,
// c = 3.00 × 10⁸ m/s and e = 1.60 × 10⁻¹⁹ C.
import { unit, topic, point } from '../../course-format.js';

export const physics12 = {
  id: 'physics12', course: 'Physics 12', progressKey: 'physics12-progress',
  branches: [
    unit('relativity', '🚀', 'Frames of Reference & Relativity', [
      topic('relative-motion', 'Relative Motion', [
        point('frames-of-reference', 'Frames of reference',
          'Motion is always measured relative to a frame of reference. A passenger walking forward at 1.5 m/s on a train moving at 20 m/s moves at 1.5 m/s relative to the train and 21.5 m/s relative to the ground. An inertial frame is one that is not accelerating; Newton’s laws hold in it.'),
        point('relative-velocity', 'Relative velocity in one dimension',
          'Add velocities with signs: v(A relative to ground) = v(A relative to B) + v(B relative to ground). A ball thrown backward at 5 m/s from a train moving forward at 20 m/s moves forward at 15 m/s relative to the ground.'),
        point('river-crossing', 'Relative velocity in two dimensions',
          'A boat heads straight across a 120 m wide river at 4.0 m/s while the current flows at 3.0 m/s. Its ground velocity is √(4.0² + 3.0²) = 5.0 m/s at 37° downstream from straight across. It crosses in 120 / 4.0 = 30 s and lands 3.0 × 30 = 90 m downstream. The current does not change the crossing time.')
      ]),
      topic('special-relativity', 'Special Relativity', [
        point('postulates', 'Postulates of special relativity',
          'First: the laws of physics are the same in every inertial frame. Second: the speed of light in a vacuum, c = 3.00 × 10⁸ m/s, is the same for every observer, whatever the motion of the source or the observer. Light does not add to the speed of its source the way a thrown ball does.'),
        point('time-dilation', 'Time dilation',
          'Δt = Δt₀ / √(1 − v²/c²) = γΔt₀. The proper time Δt₀ is measured by a clock at rest relative to the event. At v = 0.60c, γ = 1.25, so 8.0 s of proper time is observed as 10 s. Moving clocks run slow, and each observer sees the other’s clock slowed.'),
        point('length-contraction', 'Length contraction',
          'L = L₀√(1 − v²/c²) = L₀ / γ. The proper length L₀ is measured at rest relative to the object. A 100 m spaceship moving at 0.60c is 80 m long to an observer it passes. Only the length along the direction of motion shrinks.'),
        point('relativistic-mass', 'Relativistic mass and the speed limit',
          'm = m₀ / √(1 − v²/c²). At 0.60c a 1.0 kg mass behaves like 1.25 kg. As v approaches c the mass grows without limit, so no object with mass can reach the speed of light. Mass and energy are related by E = mc².')
      ])
    ]),
    unit('equilibrium', '⚖️', 'Static Equilibrium', [
      topic('translational', 'Translational Equilibrium', [
        point('translational-equilibrium', 'Translational equilibrium',
          'An object is in translational equilibrium when the vector sum of all forces is zero: ΣFₓ = 0 and ΣFᵧ = 0. It is at rest or moves at constant velocity. Draw a free-body diagram and resolve every force into horizontal and vertical components.'),
        point('tension-ropes', 'Tension in two supporting ropes',
          'A 20 kg sign hangs from two ropes, each at 30° above the horizontal. Vertically: 2T sin 30° = mg = 196 N, so T = 196 N. The horizontal components cancel. The smaller the angle to the horizontal, the larger the tension.')
      ]),
      topic('rotational', 'Rotational Equilibrium', [
        point('torque', 'Torque',
          'τ = rF sin θ, where r is the distance from the pivot to where the force acts and θ is the angle between r and F. A 50 N force applied at 90° to a wrench, 0.40 m from the bolt, gives 20 N·m. A force through the pivot gives no torque.'),
        point('rotational-equilibrium', 'Rotational equilibrium',
          'The sum of torques about any point is zero: clockwise torques equal counterclockwise torques. A 30 kg child 2.0 m from a seesaw pivot balances a 40 kg child 1.5 m from it on the other side, because 30 × 2.0 = 40 × 1.5. Put the pivot at an unknown force to remove it from the equation.'),
        point('centre-of-gravity', 'Centre of gravity',
          'The whole weight of an object acts at its centre of gravity. For a uniform beam or board it is at the middle. An object is stable while its centre of gravity is above its base of support, and it tips once the centre of gravity passes the edge.'),
        point('supported-beam', 'A beam on two supports',
          'A uniform 4.0 m beam weighing 200 N rests on a support at each end, with a 600 N load 1.0 m from the left end. Torques about the left end: R × 4.0 = 200 × 2.0 + 600 × 1.0, so R = 250 N. Forces: L + R = 800 N, so L = 550 N. Use both conditions, ΣF = 0 and Στ = 0.'),
        point('traditional-technologies', 'Forces in First Peoples technologies',
          'Traditional technologies use the same physics. A deadfall trap balances a heavy log on a light trigger, so a small force releases it. A canoe paddle is a lever: the upper hand acts near the pivot while the lower hand pulls. A salmon wheel is turned by the river current and lifts fish into a box.')
      ])
    ]),
    unit('circular', '🎠', 'Circular Motion', [
      topic('centripetal', 'Centripetal Force & Acceleration', [
        point('uniform-circular', 'Uniform circular motion',
          'In uniform circular motion the speed is constant but the direction changes, so the object accelerates. v = 2πr / T, where T is the period. A ball on a 0.50 m string making 2.0 turns per second has T = 0.50 s and v = 2π × 0.50 / 0.50 ≈ 6.3 m/s.'),
        point('centripetal-acceleration', 'Centripetal acceleration',
          'a = v²/r = 4π²r/T², directed toward the centre of the circle. A car at 20 m/s on a curve of radius 50 m has a = 400 / 50 = 8.0 m/s². Doubling the speed makes the acceleration four times as large.'),
        point('centripetal-force', 'Centripetal force',
          'F = mv²/r is the net force toward the centre. It is not a new kind of force: tension, friction, gravity or a normal force supplies it. A 2.0 kg ball moving at 6.0 m/s on a 3.0 m string needs 2.0 × 6.0² / 3.0 = 24 N. If the force stops, the object moves off along a tangent.'),
        point('flat-curve', 'A car on a flat curve',
          'Static friction supplies the centripetal force: mv²/r ≤ μmg, so the maximum speed is v = √(μgr), whatever the car’s mass. With μ = 0.80 and r = 50 m, v = √(0.80 × 9.80 × 50) ≈ 19.8 m/s.')
      ]),
      topic('apparent-weight', 'Vertical Circles & Apparent Weight', [
        point('vertical-circle', 'Bottom of a vertical circle',
          'Apparent weight is the normal force (or tension) that supports you. At the bottom of a vertical circle the net upward force is centripetal: N − mg = mv²/r, so N = m(g + v²/r), more than your weight. A 60 kg rider at 14 m/s at the bottom of a 10 m radius loop feels 60 × (9.80 + 19.6) = 1764 N, three times their weight.'),
        point('loop-top', 'Upside down at the top of a loop',
          'At the top, gravity and the normal force both point down, toward the centre: N + mg = mv²/r. The rider stays pressed to the seat while v²/r is greater than g. The minimum speed is reached when N = 0: v = √(gr). For r = 10 m, v = √98 ≈ 9.9 m/s.'),
        point('over-hill', 'Over a hill, Ferris wheels and centrifuges',
          'Right-side up over the top of a hill, mg − N = mv²/r, so you feel lighter; at v = √(gr) the normal force is zero and the car leaves the road. A Ferris wheel rider feels lighter at the top and heavier at the bottom. A centrifuge spins so fast that v²/r is many times g.')
      ])
    ]),
    unit('gravitation', '🪐', 'Gravitation', [
      topic('grav-field', 'Gravitational Fields & Forces', [
        point('universal-gravitation', 'Newton’s law of universal gravitation',
          'F = Gm₁m₂ / r², with G = 6.67 × 10⁻¹¹ N·m²/kg² and r the distance between the centres. The force is always attractive and equal on both masses. Doubling r makes the force 1/4 as large; tripling r makes it 1/9.'),
        point('gravitational-field', 'Gravitational field',
          'A gravitational field is a vector field around every mass, pointing toward the mass. Its strength is g = F/m = GM/r², in N/kg (the same as m/s²). In the curriculum’s model, the field interacts with mass through gravitons and is attractive only.'),
        point('field-altitude', 'Field strength above a planet',
          'Measure r from the planet’s centre: r = R + h. At a height of one Earth radius, r = 2R, so g = 9.80 / 4 = 2.45 N/kg. Astronauts in orbit feel weightless because they are in free fall, not because g is zero.')
      ]),
      topic('orbits', 'Orbits & Gravitational Energy', [
        point('satellite-motion', 'Satellite motion',
          'In a circular orbit, gravity supplies the centripetal force: GMm/r² = mv²/r, so v = √(GM/r). The orbital speed does not depend on the satellite’s mass. Lower orbits are faster and have shorter periods, T = 2πr / v.'),
        point('gravitational-pe', 'Gravitational potential energy',
          'Eₚ = −GMm / r, taking zero at infinite separation. It is negative because work must be done to pull the masses apart. mgΔh is the special case near the surface, where g is nearly constant.'),
        point('orbit-change', 'Changing orbits',
          'The total energy of a satellite in a circular orbit is E = Eₖ + Eₚ = −GMm / (2r). A higher orbit has a less negative total energy, so energy must be added to climb, even though the orbital speed becomes lower. The work needed is E(final) − E(initial).'),
        point('escape-velocity', 'Launch and escape velocity',
          'Use conservation of energy: ½mv² − GMm/r stays constant. To escape, the total energy must reach zero, so v = √(2GM/r). From Earth’s surface this is about 11.2 km/s, whatever the mass launched. The escape speed is √2 times the orbital speed at the same radius.')
      ])
    ]),
    unit('electrostatics', '⚡', 'Electrostatics', [
      topic('electric-forces', 'Electric Forces & Fields', [
        point('coulomb-law', 'Coulomb’s law',
          'F = kq₁q₂ / r², with k = 8.99 × 10⁹ N·m²/C². Like charges repel and unlike charges attract. Two 2.0 μC charges 0.30 m apart: F = 8.99 × 10⁹ × (2.0 × 10⁻⁶)² / 0.30² ≈ 0.40 N. Like gravity, the force follows an inverse-square law.'),
        point('electric-field', 'Electric field of a point charge',
          'E = F/q = kQ/r², in N/C. The field is a vector field that points away from a positive charge and toward a negative charge. A charge q in the field feels F = qE: a negative charge is pushed opposite to E. The field of a point charge is not uniform.'),
        point('forces-2d', 'Forces from several charges',
          'Find each force with Coulomb’s law, give it a direction, then add the forces as vectors. Forces along a line add with signs; forces at an angle need components. The fields from several charges add the same way.'),
        point('parallel-plates', 'Uniform field between parallel plates',
          'Between oppositely charged parallel plates the field is uniform: E = ΔV / d, pointing from the positive plate to the negative plate. 100 V across plates 0.25 m apart gives E = 400 V/m, the same as 400 N/C. A charge feels the same force everywhere between the plates.')
      ]),
      topic('electric-energy', 'Electric Potential & Energy', [
        point('electric-pe', 'Electric potential energy',
          'Eₚ = kq₁q₂ / r, taking zero at infinite separation. It is positive for like charges and negative for unlike charges. Pushing two like charges together stores energy, like compressing a spring.'),
        point('electric-potential', 'Electric potential',
          'V = Eₚ / q = kQ / r, in volts (J/C). Potential is a scalar: add the potentials from several charges with their signs, without components. A positive charge moves on its own toward lower potential.'),
        point('potential-difference', 'Potential difference and work',
          'W = qΔV. Moving 2.0 C through 12 V takes 24 J. An electron moved through 1 V gains 1 eV = 1.60 × 10⁻¹⁹ J. In a uniform field between plates, ΔV = Ed.'),
        point('accelerating-charges', 'Accelerating charges',
          'Conservation of energy: qΔV = ½mv². An electron accelerated from rest through 500 V in a cathode ray tube gains 500 eV = 8.0 × 10⁻¹⁷ J, so v = √(2Eₖ / m) ≈ 1.3 × 10⁷ m/s. Particle accelerators use the same idea with much larger voltages.'),
        point('charge-orbit', 'A charge in orbit',
          'In a simple model of hydrogen, the Coulomb attraction supplies the centripetal force: kq²/r² = mv²/r. As with a satellite, a smaller orbit means a faster electron. This classical model is a stepping stone, not the modern picture of the atom.')
      ])
    ]),
    unit('magnetism', '🧲', 'Magnetic Fields & Forces', [
      topic('magnetic-fields', 'Magnetic Fields', [
        point('magnetic-field', 'Magnetic fields and their sources',
          'A magnetic field is a vector field produced by moving charges. Field lines leave a magnet’s north pole and enter its south pole; like poles repel and unlike poles attract. The unit is the tesla (T); Earth’s field is about 5 × 10⁻⁵ T.'),
        point('wire-field', 'Field around a straight wire',
          'The field circles the wire. Point your right thumb along the current and your fingers curl in the direction of the field. B = μ₀I / (2πr), with μ₀ = 4π × 10⁻⁷ T·m/A. A 10 A current gives 2.0 × 10⁻⁵ T at 0.10 m.'),
        point('solenoid', 'Field inside a solenoid',
          'The field inside a long solenoid is nearly uniform: B = μ₀nI, where n = N / L is the number of turns per metre. Curl your right fingers with the current and your thumb points to the north end. 1000 turns per metre carrying 2.0 A gives about 2.5 × 10⁻³ T.')
      ]),
      topic('magnetic-force', 'Magnetic Forces', [
        point('force-on-charge', 'Force on a moving charge',
          'F = qvB sin θ, where θ is the angle between v and B. The force is perpendicular to both, so it changes the direction of motion, not the speed. A charge moving along the field feels no force. Use the right-hand rule for a positive charge and reverse the answer for an electron.'),
        point('circular-path', 'Charges moving in circles',
          'When v is perpendicular to B, the magnetic force is centripetal: qvB = mv²/r, so r = mv / (qB). A mass spectrometer uses this: heavier ions make larger circles. A velocity selector lets through only ions with v = E / B.'),
        point('force-on-wire', 'Force on a current-carrying wire',
          'F = BIL sin θ. A 0.50 m wire carrying 4.0 A at right angles to a 0.20 T field feels 0.40 N. The force is largest when the wire is perpendicular to the field and zero when parallel. Parallel wires with currents in the same direction attract.'),
        point('right-hand-rules', 'Right-hand rules',
          'Straight wire: thumb along the current, fingers curl with B. Solenoid: fingers with the current, thumb points north. Force: fingers along B, thumb along the velocity of a positive charge (or the current), and the palm pushes in the direction of F. Reverse the force for electrons.')
      ])
    ]),
    unit('induction', '🔄', 'Electromagnetic Induction', [
      topic('induction-laws', 'Faraday’s & Lenz’s Laws', [
        point('magnetic-flux', 'Magnetic flux',
          'Φ = BA cos θ, in webers (Wb), where θ is the angle between B and the line perpendicular to the loop. A 0.020 m² loop facing a 0.50 T field has a flux of 0.010 Wb. The flux changes when the field, the area or the angle changes.'),
        point('faraday-law', 'Faraday’s law',
          'A changing flux induces an EMF: ε = −NΔΦ / Δt. A 100-turn coil whose flux falls from 0.010 Wb to 0 in 0.20 s has ε = 100 × 0.010 / 0.20 = 5.0 V. A steady flux induces nothing, however strong the field.'),
        point('lenz-law', 'Lenz’s law',
          'The induced current flows so that its magnetic field opposes the change in flux. Push a north pole into a coil and the coil forms a north pole facing it, which repels the magnet. This follows from conservation of energy, and it is the minus sign in Faraday’s law.'),
        point('moving-rod', 'EMF of a moving conductor',
          'A rod of length L moving at v across a field B has ε = BLv. A 0.50 m rod moving at 4.0 m/s through 0.20 T gives 0.40 V. Each charge in the rod feels the magnetic force qvB, which pushes charges toward one end.')
      ]),
      topic('induction-applications', 'Motors, Generators & Transformers', [
        point('dc-motor', 'DC motor',
          'A current in a coil inside a magnetic field gives opposite forces on the coil’s two sides, which make a torque. A split-ring commutator reverses the current every half turn, so the coil keeps turning the same way.'),
        point('back-emf', 'Back EMF',
          'A spinning motor coil is also a generator: it induces a back EMF that opposes the supply voltage, so I = (V − ε_back) / R. With a 12 V supply, 10 V of back EMF and 0.50 Ω, I = 4.0 A. At start-up there is no back EMF, so the current is largest, and a jammed motor can overheat.'),
        point('generator', 'Generator',
          'Turning a coil in a magnetic field changes the flux through it and induces an alternating EMF. Turning faster, adding turns or using a stronger field gives a larger peak EMF. By Lenz’s law, the generator gets harder to turn when it supplies a current.'),
        point('transformer', 'Transformer',
          'An alternating current in the primary coil makes a changing flux in the iron core, which induces an EMF in the secondary coil: Vs / Vp = Ns / Np. An ideal transformer conserves power: VpIp = VsIs. 120 V across 400 primary turns gives 30 V across 100 secondary turns. A transformer does not work with steady DC.')
      ])
    ]),
    unit('momentum-graphs', '💥', 'Momentum & Graphical Methods', [
      topic('impulse-momentum', 'Impulse & Momentum', [
        point('momentum', 'Momentum',
          'p = mv, a vector measured in kg·m/s. A 0.16 kg ball at 25 m/s has 4.0 kg·m/s. Newton’s second law in its general form is F = Δp / Δt: the net force equals the rate of change of momentum.'),
        point('impulse', 'Impulse',
          'J = FΔt = Δp. A 0.16 kg ball arriving at 20 m/s and leaving the bat at 30 m/s in the opposite direction has Δp = 0.16 × (30 − (−20)) = 8.0 kg·m/s. Air bags and crumple zones make Δt longer, which reduces the force for the same Δp.'),
        point('force-time-graph', 'Impulse from a force–time graph',
          'The area under a force–time graph is the impulse. A force that rises steadily from 0 to 400 N over 0.020 s gives ½ × 400 × 0.020 = 4.0 N·s. Area below the time axis counts as negative.')
      ]),
      topic('collisions', 'Collisions', [
        point('conservation-momentum', 'Conservation of momentum',
          'In a closed and isolated system, with no net external force, the total momentum is the same before and after: Σp before = Σp after. Momentum is conserved in every collision and explosion, even when kinetic energy is not.'),
        point('collision-types', 'Elastic and inelastic collisions',
          'Elastic: kinetic energy is conserved, as for ideal billiard balls. Inelastic: some kinetic energy becomes heat, sound or deformation. Completely inelastic: the objects stick together and the most kinetic energy is lost. Momentum is conserved in all three.'),
        point('collisions-1d', 'Collisions in one dimension',
          'A 2.0 kg cart at 6.0 m/s hits a 1.0 kg cart at rest and they stick: 2.0 × 6.0 = 3.0 × v, so v = 4.0 m/s. The kinetic energy falls from 36 J to 24 J. Choose a positive direction and give every velocity a sign.'),
        point('collisions-2d', 'Collisions in two dimensions',
          'Conserve the x-components and the y-components separately. A 1.0 kg puck moving east at 3.0 m/s sticks to a 1.0 kg puck moving north at 4.0 m/s: the total momentum is 5.0 kg·m/s at 53° north of east, so v = 5.0 / 2.0 = 2.5 m/s. Never add the speeds directly.'),
        point('ballistic-pendulum', 'Ballistic pendulum',
          'Solve in two stages. The collision conserves momentum, not kinetic energy: mv = (m + M)V. The swing conserves energy: V = √(2gh). A 0.010 kg bullet stops in a 2.0 kg block that rises 0.20 m: V = √(2 × 9.80 × 0.20) ≈ 1.98 m/s, so v = 2.01 × 1.98 / 0.010 ≈ 398 m/s.')
      ]),
      topic('graphing', 'Graphical Methods', [
        point('linearize', 'Straighten a curved graph',
          'Plot the variables so the model gives a straight line. For F = kQq / r², plot F against 1/r²: the inverse-square relationship becomes a line through the origin whose slope is kQq. For an exponential relationship, plot the logarithm of y against x. A straight line confirms the model.'),
        point('best-fit-slope', 'Slope of a line of best fit',
          'Draw one line that follows the trend of all the data, then take two far-apart points on the line, not data points: slope = Δy / Δx. Keep units and significant figures. From (0.10 m⁻², 0.90 N) to (0.50 m⁻², 4.50 N) the slope is 3.60 N / 0.40 m⁻² = 9.0 N·m².'),
        point('interpolate', 'Interpolate and extrapolate',
          'Interpolating reads a value between measured points; extrapolating extends the line beyond them. Extrapolation is less reliable, because the relationship may change outside the range that was measured.'),
        point('area-under-curve', 'Area under a curve',
          'The area between a graph and the horizontal axis has the units of the y-axis times the x-axis. Under force–time it is impulse (N·s), under force–distance it is work (J) and under velocity–time it is displacement (m). Split curved areas into rectangles and triangles, or count grid squares.')
      ])
    ])
  ]
};
