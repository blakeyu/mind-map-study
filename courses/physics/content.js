// BC Physics 11: https://curriculum.gov.bc.ca/curriculum/science/11/physics
// Keep IDs stable: progress is stored by point ID, not by position.
import { unit, topic, point } from '../../course-format.js';

export const physics = {
  id: 'physics', course: 'Physics 11', progressKey: 'physics11-progress',
  branches: [
    unit('tools', '📐', 'Vectors & Graphs', [
      topic('vectors', 'Scalars & Vectors', [
        point('direction', 'When does direction matter?',
          'A scalar needs only a magnitude and unit, like a speed of 5 m/s. A vector also needs direction. Two cyclists moving at 5 m/s in opposite directions have equal speeds but opposite velocities.'),
        point('components', 'Resolve a vector into components',
          'For a vector of magnitude A at angle θ measured counterclockwise from +x, Aₓ = A cos θ and Aᵧ = A sin θ. A 10.0 N pull at 30.0° above the positive x-axis has components 8.66 N right and 5.00 N up.'),
        point('resultant', 'Add and subtract vectors',
          'Add corresponding components. Walking 3 m east then 4 m north gives a displacement of √(3² + 4²) = 5 m, about 53° north of east. To subtract a vector, reverse it and add.')
      ]),
      topic('data', 'Graphical Analysis', [
        point('slope', 'What does a slope measure?',
          'Slope = Δy/Δx. Use two widely separated points on the best-fit line, not necessarily measured points. If position grows by 6.0 m in 2.0 s, the slope is 3.0 m/s. Keep units and appropriate significant figures.'),
        point('estimate', 'Interpolation vs. extrapolation',
          'Interpolation estimates between measurements. Extrapolation extends the model beyond the measured range. Predicting a train’s position after the last reading is less reliable because the train might start braking.'),
        point('area', 'Interpret signed area under a graph',
          'Check the graph’s meaning as well as the units. Areas below the time axis count as negative. On a velocity–time graph, (m/s) × s gives metres of displacement. Three seconds at +2 m/s then two at −2 m/s gives +2 m displacement but 10 m distance. On a force–displacement graph, N × m gives joules of work: a constant 20 N over 3 m is 60 J.'),
        point('error', 'Percent error, percent difference and significant figures',
          'Percent error compares a result with an accepted value: |experimental − accepted| / accepted × 100%. Measuring g = 9.6 m/s² against 9.81 m/s² gives about 2.1% error. Percent difference compares two measurements: |a − b| / ((a + b)/2) × 100%. Random errors scatter results; systematic errors shift them all one way. When multiplying or dividing, keep the fewest significant figures; when adding or subtracting, the fewest decimal places. Report a slope with units and suitable significant figures.')
      ])
    ]),
    unit('motion', '🚲', 'Motion', [
      topic('linear', 'Straight-Line Motion', [
        point('uniform', 'Uniform velocity and position',
          'For constant velocity, x = x₀ + vt. A position–time graph is a straight line. A horizontal line means rest; a negative slope means motion toward decreasing x, not necessarily slowing down.'),
        point('acceleration', 'Can negative acceleration increase speed?',
          'Yes. Average acceleration is Δv/Δt. Going from −2 to −8 m/s in 3 s gives −2 m/s². Speed increases because velocity and acceleration point the same way.'),
        point('kinematics', 'Choose a constant-acceleration equation',
          'Use v = v₀ + at for velocity, Δx = v₀t + ½at² for displacement, or v² = v₀² + 2aΔx when time is unknown. Starting from rest at 2 m/s² for 4 s gives 8 m/s and 16 m.')
      ]),
      topic('flight', 'Free Fall & Projectiles', [
        point('vertical', 'At the top of a vertical toss',
          'Ignoring air resistance, a ball’s velocity is briefly zero at the top, but acceleration is still about 9.8 m/s² downward. With up positive, vᵧ = v₀ᵧ − gt throughout the flight.'),
        point('horizontal', 'A ball rolls off a table',
          'The horizontal and vertical motions share the same time. Without air resistance, a ball rolling off a table of height h falls in t = √(2h/g), just like a dropped ball. Its horizontal displacement is vₓt.'),
        point('angled', 'Why does a tossed ball follow a parabola?',
          'Neglecting drag, Δx = (v₀ cos θ)t and Δy = (v₀ sin θ)t − ½gt². Horizontal displacement grows linearly while vertical displacement is quadratic in time. At the peak only the vertical velocity vanishes.')
      ])
    ]),
    unit('forces', '🛒', 'Forces & Newton’s Laws', [
      topic('newton', 'Newton’s Three Laws', [
        point('inertia', 'Zero net force: must an object stop?',
          'No. An object remains at rest or keeps moving at constant velocity unless a net external force acts. Mass measures inertia: a full cart resists changes in velocity more than an empty one.'),
        point('net', 'Find acceleration from a force diagram',
          'Isolate one object and draw only forces acting on it. Sum forces along each axis: ΣF = ma. For a 4 kg cart with balanced vertical forces, take right as positive. Then ΣFₓ = 14 N − 6 N = 8 N and aₓ = 8 N / 4 kg = 2 m/s² to the right.'),
        point('pairs', 'Why don’t action and reaction cancel?',
          'The forces are simultaneous, equal in magnitude and opposite in direction, but act on different objects. Your foot pushes the ground backward; the ground pushes your foot forward. Of this pair, only the ground’s push acts on you. Your diagram also includes other forces such as your weight.')
      ]),
      topic('contact', 'Contact Forces', [
        point('normal', 'Normal force and tension',
          'A surface pushes perpendicular to itself. A taut rope pulls along its length. A 40 N box on a level floor pulled upward by a 10 N rope has a 30 N normal force if it stays at rest.'),
        point('friction', 'Static vs. kinetic friction',
          'Static friction adjusts up to μₛN to prevent slipping. Sliding friction is approximately μₖN and opposes relative sliding. If the maximum static friction is 12 N, a 5 N horizontal push on a resting box needs only 5 N of friction.'),
        point('spring', 'Hooke’s law and spring stiffness',
          'Within the linear range, F = −kx, where x is the signed change from the relaxed length. The spring force opposes that deformation. Stretch a 200 N/m spring by 0.030 m and the restoring force has magnitude 6.0 N.')
      ])
    ]),
    unit('systems', '⚖️', 'Forces in Systems', [
      topic('balance', 'Weight & Equilibrium', [
        point('weight', 'Mass vs. weight',
          'Mass in kg measures inertia. Weight is a gravitational force of magnitude mg in newtons. A 50 kg person weighs about 490 N on Earth. On the Moon the person has less weight but the same mass.'),
        point('elevator', 'What does an elevator scale read?',
          'Apparent weight is the scale’s normal force N. With up positive, N − mg = ma. A 50 kg rider accelerating upward at 2.0 m/s² feels 590 N. Moving up at constant speed gives the usual 490 N.'),
        point('equilibrium-force', 'A sign hanging from two cables',
          'For translational equilibrium, both ΣFₓ and ΣFᵧ are zero. Two symmetric cables each at 30° above horizontal support a 100 N sign. Horizontal pulls cancel; 2T sin 30° = 100 N, so each tension is 100 N.')
      ]),
      topic('connected', 'Ramps & Machines', [
        point('incline', 'Gravity on an incline',
          'On a ramp at angle θ above horizontal, gravity contributes mg sin θ down the slope and mg cos θ into the ramp. With no friction or other applied force, a = g sin θ. At 30° this is 4.9 m/s².'),
        point('angled-pull', 'Pulling a sled at an angle',
          'Pulling with force F at angle θ above level ground gives a forward component F cos θ. If vertical acceleration is zero, N = mg − F sin θ. Lifting slightly reduces the normal force and therefore sliding friction.'),
        point('machines', 'What does mechanical advantage measure?',
          'Mechanical advantage = output force ÷ input force. A lever, ramp, wedge, pulley, screw or wheel and axle can trade distance for force. On an ideal ramp 6 m long and 2 m high, a 100 N pull parallel to the ramp balances a 300 N load. The pull travels three times as far as the load rises.'),
        // https://learning.royalbcmuseum.bc.ca/playlist/indigenous-simple-machines/
        point('wedge', 'How can a wedge split a plank?',
          'The Royal BC Museum shows a First Peoples woodworking technique using antler wedges to separate a plank from a log. A wedge acts like two inclined planes. Its long forward motion produces a smaller sideways displacement with greater force, separating the wood along the grain.'),
        point('two-carts', 'Two carts, one acceleration',
          'A 12 N pull on a 4 kg cart tows a 2 kg cart with a taut, light cord on a frictionless track. For both carts, a = 12/6 = 2 m/s². Isolate the trailing cart: tension T = 2 × 2 = 4 N.')
      ])
    ]),
    unit('energy', '⚡', 'Work & Energy', [
      topic('mechanical', 'Mechanical Energy', [
        point('work', 'When does a force do work?',
          'For a constant force, W = Fd cos θ, where θ is the angle between force and displacement. A 20 N force parallel to a 3 m displacement does 60 J of work. A perpendicular force does none.'),
        point('kinetic', 'Work–energy theorem',
          'Net work equals the change in kinetic energy: Wₙₑₜ = ΔK, with K = ½mv². A 2 kg cart speeding up from 3 to 5 m/s gains 25 − 9 = 16 J. Negative net work reduces speed.'),
        point('potential', 'Gravitational and elastic potential energy',
          'Near Earth, ΔU = mgΔh. Only the change in height matters, not the path. A spring obeying Hooke’s law stores U = ½kx² relative to its relaxed length. Doubling the stretch quadruples the stored energy.')
      ]),
      topic('transfer', 'Power & Heat', [
        point('conservation', 'Where does energy go on a descent?',
          'Energy cannot be created or destroyed. Starting from rest and sliding down a frictionless 5 m drop gives mgh = ½mv², so v ≈ 9.9 m/s. With friction, some energy becomes thermal energy and the final speed is lower.'),
        point('power', 'Power vs. energy',
          'Average power P = ΔE/Δt. One watt is one joule per second. Two students of equal mass climbing the same stairs gain equal gravitational potential energy. The one taking half as long develops twice the average lifting power.'),
        point('heat', 'Specific heat capacity',
          'Without a change of phase, Q = mcΔT. Specific heat capacity c tells us the energy needed per kilogram per degree of temperature rise. For water, c ≈ 4180 J/(kg·°C). Warming 0.50 kg of water by 10 °C takes about 0.50 × 4180 × 10 = 20,900 J.'),
        point('thermal', 'Predict a mixture’s final temperature',
          'Heat flows from hot to cold until temperatures match. In an insulated calorimeter the energy lost equals the energy gained. Mix equal masses of water at 60 °C and 20 °C: neglecting heat absorbed by the cup, both reach 40 °C. Different masses or materials require balancing the mcΔT terms.'),
        point('efficiency', 'Efficiency and local energy choices',
          'Efficiency = useful output energy ÷ input energy × 100%. A turbine and generator delivering 800 J of electrical energy from 1000 J of water energy is 80% efficient. Comparing BC energy projects also requires considering seasonal water flows, habitats and local First Nations’ knowledge and priorities.')
      ])
    ]),
    unit('electricity', '🔋', 'Electric Circuits', [
      topic('electrical', 'Current, Voltage & Resistance', [
        point('current', 'What flows in a circuit?',
          'Current is the rate of charge flow: I = ΔQ/Δt. If 6 C pass a point in 3 s, the current is 2 A. Conventional current follows positive charge flow, opposite to electron drift in metal wires.'),
        point('voltage', 'Voltage as energy per charge',
          'Potential difference is the change in electric potential energy per unit charge: ΔV = ΔU/Q. One volt is one joule per coulomb. A 9 V source supplies 18 J of energy to 2 C of charge.'),
        point('emf', 'EMF vs. terminal voltage',
          'Electromotive force ε is the energy supplied by the source per unit charge. For a battery delivering current I through internal resistance r, terminal voltage V = ε − Ir. With ε = 1.5 V, r = 0.2 Ω and I = 0.5 A, the terminals supply 1.4 V.'),
        point('ohm', 'Ohm’s law and the V–I graph',
          'For an ohmic resistor at constant temperature, V = IR. A 12 V drop across 6 Ω gives I = 2 A. Plot voltage vertically against current horizontally: the straight line’s slope equals resistance. A heating filament may give a curve.')
      ]),
      topic('networks', 'DC Circuit Analysis', [
        point('series', 'Series resistors and loop voltage',
          'Series components carry the same current. Resistances add. Kirchhoff’s voltage law says the voltage changes around a closed loop sum to zero. With 2 Ω and 4 Ω in series across 12 V, I = 2 A and the drops are 4 V and 8 V.'),
        point('parallel', 'Parallel branches and junction current',
          'Parallel branches share a voltage. By Kirchhoff’s current law, current entering a junction equals current leaving it. For 6 Ω and 3 Ω across 12 V, branch currents are 2 A and 4 A. The total is 6 A, so equivalent resistance is 2 Ω. In general, 1/Rₑq = Σ(1/Rᵢ).'),
        point('electric-power', 'Electrical power and energy use',
          'For a DC device P = VI. For a resistor P = I²R = V²/R. At constant power, energy E = Pt. A 60 W lamp on for 5 h uses 300 Wh = 0.30 kWh. A kilowatt-hour measures energy, not power.')
      ])
    ]),
    unit('waves', '🌊', 'Waves', [
      topic('wave-model', 'Wave Properties', [
        point('wave-types', 'Transverse vs. longitudinal waves',
          'A wave transfers energy without bulk transport of matter. On a rope the disturbance is perpendicular to the direction of travel (transverse). In a sound wave in air, particles vibrate parallel to travel (longitudinal), producing compressions and rarefactions.'),
        point('period', 'Amplitude, wavelength, period and frequency',
          'Amplitude is maximum displacement from equilibrium. Wavelength λ is the distance between successive points in phase, such as adjacent crests or adjacent compressions. Period T is time per cycle, and frequency f = 1/T counts cycles per second. A 0.020 s period gives 50 Hz.'),
        point('wavefront', 'Pulse, periodic wave or circular wave?',
          'A single disturbance creates a pulse, while repeated regular disturbances create a periodic wave. Wavefront shape is a separate property. A point touching still water produces circular ripples, whereas a straight bar can generate nearly straight wavefronts.'),
        point('wave-speed', 'How are wave speed and wavelength related?',
          'A periodic wave travels one wavelength each period: v = λ/T = fλ. A 5.0 Hz wave with wavelength 0.80 m moves at 4.0 m/s. If speed stays fixed and frequency doubles, wavelength halves.')
      ]),
      topic('behaviour', 'Wave Behaviour', [
        point('reflection', 'Reflection and transmission',
          'At a boundary, some wave energy may return and some may pass through. The reflection angle equals the incidence angle, measured from the normal. A rope pulse reflects inverted at a fixed end and upright at a free end.'),
        point('refraction', 'Refraction vs. diffraction',
          'Refraction is a change of direction as a wave enters another medium obliquely and changes speed. Frequency stays the same, so wavelength changes. Diffraction is spreading around an edge or through a gap, most noticeable for gaps comparable to the wavelength.'),
        point('superposition', 'Constructive and destructive interference',
          'When waves overlap, add their signed displacements. Two +2 cm crests give +4 cm. A +2 cm crest and a −2 cm trough give zero displacement at that instant. The pulses then continue travelling.')
      ])
    ]),
    unit('sound', '🎵', 'Sound & Resonance', [
      topic('hearing', 'Sound in Everyday Life', [
        point('medium', 'Sound speed and echoes',
          'Sound needs a material medium and cannot travel through a vacuum. In air at 20 °C it travels at about 343 m/s. An echo takes 0.40 s to return. The wall is about 343 × 0.40/2 = 69 m away because sound travels both ways.'),
        point('pitch', 'Pitch, loudness and timbre',
          'Higher frequency usually means higher pitch. At the same frequency, greater pressure amplitude means greater intensity and generally louder sound. A flute and a violin playing the same note sound different because their harmonic content differs.'),
        point('doppler', 'Why does a passing siren change pitch?',
          'The Doppler effect changes the observed frequency. A moving source crowds wavefronts ahead of it, giving a stationary listener a higher frequency on approach. Behind it the wavefronts are farther apart, giving a lower frequency as it recedes.')
      ]),
      topic('resonance', 'Standing Waves & Resonance', [
        point('nodes', 'Nodes and antinodes',
          'Two waves of equal amplitude and frequency travelling in opposite directions can form a standing wave. Nodes never move; antinodes have maximum oscillation amplitude. Adjacent nodes are λ/2 apart. A node and its nearest antinode are λ/4 apart.'),
        point('harmonics', 'Which wavelengths fit a string or pipe?',
          'A string fixed at both ends has nodes at both ends, so L = nλ/2 for n = 1, 2, 3, … . An ideal open pipe has displacement antinodes at both ends and the same wavelength rule. A pipe closed at one end fits odd multiples of λ/4.'),
        point('driving', 'Resonance and beats',
          'Driving a system near a natural frequency can build a large amplitude, like pushing a swing in rhythm. Beats are different: two close frequencies alternately reinforce and cancel. Tones at 440 Hz and 443 Hz produce 3 beats per second.')
      ])
    ])
  ]
};
