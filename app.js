/**
 * Grade 11 Science Mind Map Study Tool
 * Interactive study tool with Overview and Recall modes
 * Data based on BC Chemistry 11 and Physics 11 curricula
 */

// ========================================
// Course Data - BC Chemistry 11 Curriculum
// ========================================

const chemistry = {
  id: "chemistry",
  zh: "十一年级化学",
  progressKey: "chem11-progress",
  "course": "Chemistry 11",
  "curriculum": "British Columbia",
  "branches": [
    {
      "id": "matter",
      "title": "Matter & Atomic Structure",
      "icon": "⚛️",
      "topics": [
        {
          "id": "classification",
          "title": "Classification of Matter",
          "keyPoints": [
            {
              "id": "kp1",
              "title": "Pure Substances vs Mixtures",
              "answer": "Pure substances have fixed composition and properties (elements, compounds). Mixtures have variable composition and can be separated physically (homogeneous/solutions, heterogeneous)."
            },
            {
              "id": "kp2",
              "title": "Elements vs Compounds",
              "answer": "Elements contain only one type of atom (cannot be broken down chemically). Compounds contain two or more elements chemically bonded in fixed ratios (can be broken down chemically)."
            },
            {
              "id": "kp3",
              "title": "Physical vs Chemical Properties",
              "answer": "Physical properties: observable without changing composition (melting point, density, color). Chemical properties: describe how substance reacts to form new substances (flammability, reactivity)."
            },
            {
              "id": "kp4",
              "title": "Physical vs Chemical Changes",
              "answer": "Physical change: no new substances formed, reversible (phase changes, dissolving). Chemical change: new substances formed, usually irreversible (burning, rusting, cooking)."
            }
          ]
        },
        {
          "id": "atomic-theory",
          "title": "Atomic Theory & Structure",
          "keyPoints": [
            {
              "id": "kp5",
              "title": "Historical Atomic Models",
              "answer": "Dalton (solid sphere) → Thomson (plum pudding) → Rutherford (nuclear) → Bohr (planetary orbits) → Quantum mechanical (electron clouds/orbitals). Each model explained new experimental evidence."
            },
            {
              "id": "kp6",
              "title": "Subatomic Particles",
              "answer": "Proton: +1 charge, ~1 amu, in nucleus. Neutron: 0 charge, ~1 amu, in nucleus. Electron: -1 charge, ~1/1836 amu, in electron cloud. Atom is mostly empty space."
            },
            {
              "id": "kp7",
              "title": "Atomic Number, Mass Number, Isotopes",
              "answer": "Atomic number (Z) = protons = electrons (neutral atom). Mass number (A) = protons + neutrons. Isotopes = same element (same Z), different neutrons (different A). Avg atomic mass = weighted average of isotopes."
            },
            {
              "id": "kp8",
              "title": "Electron Configuration (Bohr & Quantum)",
              "answer": "Bohr: electrons in shells (2, 8, 8, 18...). Quantum: 4 quantum numbers (n, l, mₗ, mₛ). Aufbau principle, Pauli exclusion, Hund's rule. Orbital notation: 1s² 2s² 2p⁶..."
            },
            {
              "id": "kp9",
              "title": "Valence Electrons & Periodic Trends",
              "answer": "Valence electrons = outer shell electrons = group number (main group). Trends: Atomic radius ↓ across period, ↑ down group. Ionization energy ↑ across, ↓ down. Electronegativity ↑ across, ↓ down."
            }
          ]
        }
      ]
    },
    {
      "id": "periodic-table",
      "title": "Periodic Table & Chemical Bonding",
      "icon": "📊",
      "topics": [
        {
          "id": "periodic-organization",
          "title": "Periodic Table Organization",
          "keyPoints": [
            {
              "id": "kp10",
              "title": "Groups, Periods, Blocks",
              "answer": "Groups (1-18) = vertical columns, similar properties. Periods (1-7) = horizontal rows, increasing atomic number. Blocks (s, p, d, f) = subshell being filled. Metals (left), nonmetals (right), metalloids (staircase)."
            },
            {
              "id": "kp11",
              "title": "Periodic Trends Explained",
              "answer": "Effective nuclear charge (Zₑff) increases across period → pulls electrons closer. Shielding increases down group (more inner shells) → outer electrons farther. Explains radius, IE, EN trends."
            }
          ]
        },
        {
          "id": "chemical-bonding",
          "title": "Chemical Bonding",
          "keyPoints": [
            {
              "id": "kp12",
              "title": "Ionic Bonding",
              "answer": "Metal + nonmetal. Electron transfer → cations (+) and anions (-). Electrostatic attraction. High melting points, conduct when molten/aq, brittle. Formula units, not molecules."
            },
            {
              "id": "kp13",
              "title": "Covalent Bonding",
              "answer": "Nonmetal + nonmetal. Electron sharing. Single/double/triple bonds. Molecular compounds. Low melting points, don't conduct. Polar vs nonpolar based on EN difference."
            },
            {
              "id": "kp14",
              "title": "Metallic Bonding",
              "answer": "Metal + metal. 'Sea of electrons' delocalized over cation lattice. Malleable, ductile, conduct heat/electricity, lustrous. Explains alloy properties."
            },
            {
              "id": "kp15",
              "title": "Lewis Structures & VSEPR",
              "answer": "Lewis: valence electrons as dots, octet rule. VSEPR: electron domains repel → shapes (linear, bent, trigonal planar, tetrahedral, trigonal pyramidal). Polar molecules need polar bonds + asymmetry."
            },
            {
              "id": "kp16",
              "title": "Intermolecular Forces (IMFs)",
              "answer": "LDF (all molecules, ↑ with size) < Dipole-dipole (polar) < H-bonding (H bonded to N,O,F). IMFs determine physical properties: bp, mp, viscosity, surface tension."
            }
          ]
        }
      ]
    },
    {
      "id": "mole-stoich",
      "title": "The Mole & Stoichiometry",
      "icon": "⚖️",
      "topics": [
        {
          "id": "mole-concept",
          "title": "The Mole Concept",
          "keyPoints": [
            {
              "id": "kp17",
              "title": "Avogadro's Number & Molar Mass",
              "answer": "1 mole = 6.022 × 10²³ particles (atoms, molecules, formula units). Molar mass (g/mol): for elements, equals atomic mass from periodic table; for compounds, sum of atomic masses (e.g., H₂O = 2×1.008 + 16.00 = 18.02 g/mol). Converts between mass, moles, particles."
            },
            {
              "id": "kp18",
              "title": "Mole Conversions",
              "answer": "Mass ↔ Moles (÷ or × molar mass). Moles ↔ Particles (÷ or × Avogadro's #). Moles ↔ Volume (gas at STP: 22.4 L/mol). Three-step conversions: mass → moles → particles."
            },
            {
              "id": "kp19",
              "title": "Percent Composition & Empirical/Molecular Formulas",
              "answer": "% composition = (mass element / mass compound) × 100. Empirical = simplest whole-number ratio. Molecular = actual formula = (empirical)ₙ. Find n = molar mass / empirical mass."
            }
          ]
        },
        {
          "id": "stoichiometry",
          "title": "Stoichiometry",
          "keyPoints": [
            {
              "id": "kp20",
              "title": "Balancing Chemical Equations",
              "answer": "Law of Conservation of Mass. Adjust coefficients (not subscripts) to balance atoms each side. Steps: count atoms, balance metals, nonmetals, H, O, check. States: (s), (l), (g), (aq)."
            },
            {
              "id": "kp21",
              "title": "Mole Ratios & Stoichiometric Calculations",
              "answer": "Coefficients = mole ratios. Roadmap: given mass → moles → mole ratio → wanted moles → wanted mass/volume/particles. Always use balanced equation."
            },
            {
              "id": "kp22",
              "title": "Limiting Reagent & Percent Yield",
              "answer": "Limiting reagent = reactant used up first (determines product). Excess reagent = left over. Theoretical yield = max possible from limiting reagent. % yield = (actual/theoretical) × 100."
            }
          ]
        }
      ]
    },
    {
      "id": "solutions",
      "title": "Solutions & Solubility",
      "icon": "💧",
      "topics": [
        {
          "id": "solution-properties",
          "title": "Solution Properties",
          "keyPoints": [
            {
              "id": "kp23",
              "title": "Solubility & Concentration",
              "answer": "Solubility = max solute dissolving at given T (g/100mL or M). Saturated = max dissolved, equilibrium. Unsaturated = more can dissolve. Supersaturated = more than max (unstable)."
            },
            {
              "id": "kp24",
              "title": "Concentration Calculations",
              "answer": "Molarity (M) = moles solute / L solution. Dilution: M₁V₁ = M₂V₂ (moles constant). ppm = mg/L. % (m/v) = g/100mL. % (m/m) = g/100g."
            },
            {
              "id": "kp25",
              "title": "Solution Stoichiometry",
              "answer": "Use M and V to find moles, then stoichiometry. M₁V₁/n₁ = M₂V₂/n₂ for reactions in solution. Titration: acid-base neutralization to find unknown concentration."
            }
          ]
        },
        {
          "id": "solubility-rules",
          "title": "Solubility Rules & Reactions",
          "keyPoints": [
            {
              "id": "kp26",
              "title": "Solubility Rules for Ionic Compounds",
              "answer": "Soluble: all nitrates, acetates, Group 1, NH₄⁺; most chlorides/bromides/iodides (except Ag⁺, Pb²⁺, Hg₂²⁺); most sulfates (except Ba²⁺, Sr²⁺, Pb²⁺, Ca²⁺). Insoluble: most carbonates, phosphates, hydroxides, sulfides (except Group 1, NH₄⁺)."
            },
            {
              "id": "kp27",
              "title": "Precipitation Reactions",
              "answer": "Double displacement: AB + CD → AD + CB. Predict precipitate using solubility rules. Net ionic: remove spectator ions. Write complete ionic → cancel spectators → net ionic."
            }
          ]
        }
      ]
    },
    {
      "id": "gases",
      "title": "Gases & Gas Laws",
      "icon": "🫧",
      "topics": [
        {
          "id": "gas-laws",
          "title": "Gas Laws",
          "keyPoints": [
            {
              "id": "kp28",
              "title": "Kinetic Molecular Theory (KMT)",
              "answer": "Gases = tiny particles in constant random motion. Negligible volume, no intermolecular forces, elastic collisions. Avg KE ∝ absolute temp (K). Explains gas behavior."
            },
            {
              "id": "kp29",
              "title": "Boyle's, Charles's, Gay-Lussac's Laws",
              "answer": "Boyle: P₁V₁ = P₂V₂ (T,n constant). Charles: V₁/T₁ = V₂/T₂ (P,n constant). Gay-Lussac: P₁/T₁ = P₂/T₂ (V,n constant). T must be Kelvin."
            },
            {
              "id": "kp30",
              "title": "Combined & Ideal Gas Law",
              "answer": "Combined: P₁V₁/T₁ = P₂V₂/T₂. Ideal: PV = nRT (R = 8.314 kPa·L/mol·K or 0.0821 atm·L/mol·K). Real gases deviate at high P, low T."
            },
            {
              "id": "kp31",
              "title": "Dalton's Law & Gas Stoichiometry",
              "answer": "Dalton: Ptotal = P₁ + P₂ + ... (partial pressures). Gas stoichiometry: at STP (0°C, 101.3 kPa), 1 mol = 22.4 L. At SATP (25°C, 100 kPa), 1 mol = 24.8 L. Use PV=nRT for non-standard."
            }
          ]
        }
      ]
    },
    {
      "id": "reactions",
      "title": "Chemical Reactions & Energy",
      "icon": "🔥",
      "topics": [
        {
          "id": "reaction-types",
          "title": "Types of Chemical Reactions",
          "keyPoints": [
            {
              "id": "kp32",
              "title": "Synthesis, Decomposition, Combustion",
              "answer": "Synthesis: A + B → AB. Decomposition: AB → A + B. Combustion: hydrocarbon + O₂ → CO₂ + H₂O (complete) or CO + C + H₂O (incomplete)."
            },
            {
              "id": "kp33",
              "title": "Single & Double Displacement",
              "answer": "Single: A + BC → AC + B (metal replaces metal, nonmetal replaces nonmetal). Activity series predicts. Double: AB + CD → AD + CB (precipitation, acid-base, gas evolution)."
            },
            {
              "id": "kp34",
              "title": "Redox Reactions (Intro)",
              "answer": "Oxidation = loss of e⁻ (LEO), Reduction = gain of e⁻ (GER). OIL RIG. Oxidation numbers track e⁻ transfer. Oxidizing agent = reduced, Reducing agent = oxidized."
            }
          ]
        },
        {
          "id": "thermochemistry",
          "title": "Thermochemistry",
          "keyPoints": [
            {
              "id": "kp35",
              "title": "Energy in Reactions",
              "answer": "Exothermic: ΔH < 0, heat released (combustion). Endothermic: ΔH > 0, heat absorbed (photosynthesis). Potential energy diagrams: reactants → activated complex → products. Ea = activation energy."
            },
            {
              "id": "kp36",
              "title": "Enthalpy & Hess's Law",
              "answer": "ΔH = H(products) - H(reactants). Standard enthalpy of formation (ΔH°f). Hess's Law: ΔH overall = Σ ΔH steps. Bond breaking (endothermic) vs forming (exothermic). ΔH ≈ Σ bonds broken - Σ bonds formed."
            },
            {
              "id": "kp37",
              "title": "Calorimetry (q = mcΔT)",
              "answer": "q = heat (J), m = mass (g), c = specific heat (J/g°C), ΔT = temp change. Water c = 4.184 J/g°C. q_system = -q_surroundings. Coffee cup (constant P) vs bomb (constant V) calorimeter."
            }
          ]
        }
      ]
    },
    {
      "id": "organic",
      "title": "Organic Chemistry Intro",
      "icon": "🧬",
      "topics": [
        {
          "id": "organic-basics",
          "title": "Organic Chemistry Basics",
          "keyPoints": [
            {
              "id": "kp38",
              "title": "Carbon's Unique Bonding",
              "answer": "C forms 4 covalent bonds, catenation (C-C chains), isomerism. Organic = carbon compounds (except oxides, carbonates, cyanides). Functional groups determine reactivity."
            },
            {
              "id": "kp39",
              "title": "Naming Alkanes (IUPAC)",
              "answer": "Prefix (C count): meth, eth, prop, but, pent, hex, hept, oct, non, dec. Suffix: -ane. Number chain for lowest substituent numbers. Substituents: methyl, ethyl, propyl... alphabetical. Di, tri, tetra prefixes don't count for alphabetical."
            },
            {
              "id": "kp40",
              "title": "Structural Isomers & Cycloalkanes",
              "answer": "Same formula, different connectivity. Chain isomers, position isomers. Cycloalkanes: CₙH₂ₙ, ring structure. Naming: cyclo- prefix, number substituents."
            }
          ]
        },
        {
          "id": "organic-reactions",
          "title": "Organic Reactions",
          "keyPoints": [
            {
              "id": "kp41",
              "title": "Alkenes & Alkynes",
              "answer": "Alkenes: C=C, CₙH₂ₙ, -ene suffix. Alkynes: C≡C, CₙH₂ₙ₋₂, -yne suffix. Number for lowest multiple bond. Cis/trans (E/Z) isomerism in alkenes."
            },
            {
              "id": "kp42",
              "title": "Functional Groups: Alcohols, Ethers, Aldehydes, Ketones, Acids, Esters",
              "answer": "Alcohol: -OH (-ol). Ether: -O- (-oxy). Aldehyde: -CHO (-al). Ketone: -CO- (-one). Carboxylic acid: -COOH (-oic acid). Ester: -COO- (-oate). Naming priority: acid > aldehyde > ketone > alcohol > alkene > alkane."
            },
            {
              "id": "kp43",
              "title": "Common Organic Reactions",
              "answer": "Combustion (all organics). Addition (alkenes/alkynes: H₂, HX, X₂, H₂O). Substitution (alkanes + X₂/UV). Oxidation (1° alcohol → aldehyde → acid; 2° → ketone). Esterification (acid + alcohol ⇌ ester + H₂O)."
            },
            {
              "id": "kp47",
              "title": "Polymers: Addition & Condensation",
              "answer": "Addition polymers: monomers with C=C (e.g., ethene → polyethene). No byproducts. Condensation polymers: monomers with two functional groups (e.g., diacid + diol → polyester + H₂O; diamine + diacid → polyamide + H₂O). Repeating unit = monomer minus byproduct. Biodegradable vs persistent plastics."
            },
            {
              "id": "kp48",
              "title": "Physical Property Trends in Organics",
              "answer": "Boiling points: ↑ with chain length (more LDF), ↓ with branching (less surface area). H-bonding (alcohols, acids) → much higher bp than similar alkanes. Ethers (no H-bond donor) have lower bp than isomeric alcohols. Esters: polar but no H-bond donor → intermediate bp. Solubility: small alcohols/acids miscible in water; large ones limited by hydrocarbon chain."
            }
          ]
        }
      ]
    },
    {
      "id": "acids-bases",
      "title": "Acids, Bases & Equilibrium",
      "icon": "🧪",
      "topics": [
        {
          "id": "acid-base-theory",
          "title": "Acid-Base Theories",
          "keyPoints": [
            {
              "id": "kp44",
              "title": "Arrhenius, Brønsted-Lowry, Lewis",
              "answer": "Arrhenius: acid → H⁺(aq), base → OH⁻(aq). Brønsted: acid = H⁺ donor, base = H⁺ acceptor (conjugate pairs). Lewis: acid = e⁻ pair acceptor, base = e⁻ pair donor. Water = amphiprotic."
            },
            {
              "id": "kp45",
              "title": "Strong vs Weak Acids/Bases, pH, pOH",
              "answer": "Strong: 100% dissociation (HCl, HNO₃, H₂SO₄, NaOH, KOH). Weak: partial (CH₃COOH, NH₃). pH = -log[H⁺], pOH = -log[OH⁻], pH + pOH = 14 (25°C). [H⁺] = 10⁻ᵖᴴ. Neutral pH = 7."
            }
          ]
        },
        {
          "id": "equilibrium",
          "title": "Chemical Equilibrium",
          "keyPoints": [
            {
              "id": "kp46",
              "title": "Equilibrium Concept & K",
              "answer": "Dynamic: forward rate = reverse rate. Concentrations constant (not equal). Kc = [products]ᶜ[products]ᵈ / [reactants]ᵃ[reactants]ᵇ (omit solids, pure liquids). K > 1: products favored. K < 1: reactants favored."
            }
          ]
        }
      ]
    }
  ]
};

// ========================================
// State Management
// ========================================

import { t, title, answer, score, setupLanguage } from './i18n.js';
import { physics } from './physics.js';
import { createMap } from './map.js';

const byId = id => document.getElementById(id);
// The URL identifies the course, so bookmarks and browser history work without storage.
const courseSelect = byId('course');
const courseId = new URL(location.href).searchParams.get('course');
const COURSE_DATA = [chemistry, physics].find(course => course.id === courseId) ?? chemistry;
courseSelect.value = COURSE_DATA.id;
window.addEventListener('pageshow', () => { courseSelect.value = COURSE_DATA.id; });
courseSelect.onchange = () => {
  const url = new URL(location.href);
  if (courseSelect.value !== chemistry.id) url.searchParams.set('course', courseSelect.value);
  else url.searchParams.delete('course');
  location.assign(url);
};

const topics = COURSE_DATA.branches.flatMap(branch => branch.topics);
const points = topics.flatMap(topic => topic.keyPoints);
const state = { currentTopic: null, currentBranch: null, progress: {} };

// Load progress from localStorage
function loadProgress() {
  try {
    const saved = localStorage.getItem(COURSE_DATA.progressKey);
    if (saved) {
      state.progress = JSON.parse(saved) || {};
    }
  } catch (e) {
    console.warn('Could not load progress:', e);
  }
}

// Save progress to localStorage
function saveProgress() {
  try {
    localStorage.setItem(COURSE_DATA.progressKey, JSON.stringify(state.progress));
  } catch (e) {
    console.warn('Could not save progress:', e);
  }
}

// ========================================
// DOM Elements
// ========================================

const elements = {
  mindMapNav: document.getElementById('mind-map-nav'),
  welcomeScreen: document.getElementById('welcome-screen'),
  topicView: document.getElementById('topic-view'),
  topicTitle: document.getElementById('topic-title'),
  keyPoints: document.getElementById('key-points'),
  keyPointDetail: document.getElementById('key-point-detail'),
  detailContent: document.getElementById('detail-content'),
  backBtn: document.getElementById('back-btn'),
  detailBackBtn: document.getElementById('detail-back-btn'),
  app: document.querySelector('.app')
};

// ========================================
// Render Functions
// ========================================

function renderSidebar() {
  const branches = COURSE_DATA.branches;
  const expanded = new Set([...document.querySelectorAll('.nav-topics.open')].map(el => el.id));
  let html = '';

  branches.forEach(branch => {

    const completedCount = branch.topics.reduce((sum, topic) => {
      return sum + topic.keyPoints.filter(kp => state.progress[kp.id] === 'known').length;
    }, 0);
    const totalKeyPoints = branch.topics.reduce((sum, topic) => sum + topic.keyPoints.length, 0);

    html += `
      <div class="nav-section">
        <div class="nav-branch">
          <button aria-expanded="false" class="nav-branch-header" data-branch="${branch.id}">
            <span class="nav-branch-icon">${branch.icon}</span>
            <span class="nav-branch-title">${title(branch)}</span>
            <span class="nav-branch-count">${completedCount}/${totalKeyPoints}</span>
          </button>
          <ul class="nav-topics" id="topics-${branch.id}">
    `;

    branch.topics.forEach(topic => {
      const kpTotal = topic.keyPoints.length;
      const kpKnown = topic.keyPoints.filter(kp => state.progress[kp.id] === 'known').length;
      const isActive = state.currentTopic === topic.id;

      html += `
        <li><button class="nav-topic ${isActive ? 'active' : ''}" data-topic="${topic.id}" data-branch="${branch.id}">
          <span>${title(topic)}</span>
          <span class="nav-topic-progress ${kpKnown === kpTotal && kpTotal > 0 ? 'complete' : ''}">${kpKnown}/${kpTotal}</span>
        </button></li>
      `;
    });

    html += `
          </ul>
        </div>
      </div>
    `;
  });

  elements.mindMapNav.innerHTML = html;
  attachSidebarListeners();
  expanded.forEach(id => byId(id).previousElementSibling.click());
}

function attachSidebarListeners() {
  // Branch toggles
  document.querySelectorAll('.nav-branch-header').forEach(header => {
    header.addEventListener('click', () => {
      const branchId = header.dataset.branch;
      const topicsList = document.getElementById(`topics-${branchId}`);
      const icon = header.querySelector('.nav-branch-icon');

      topicsList.classList.toggle('open');
      header.setAttribute('aria-expanded', topicsList.classList.contains('open'));
      icon.classList.toggle('open');
      header.classList.toggle('active');
    });
  });

  // Topic clicks
  document.querySelectorAll('.nav-topic').forEach(topic => {
    topic.addEventListener('click', () => {
      const branchId = topic.dataset.branch;
      const topicId = topic.dataset.topic;
      showTopic(branchId, topicId);
    });
  });
}

function showTopic(branchId, topicId) {
  state.currentBranch = branchId;
  state.currentTopic = topicId;
  state.currentKeyPoint = null;

  const branch = COURSE_DATA.branches.find(b => b.id === branchId);
  const topic = branch.topics.find(t => t.id === topicId);

  // Update sidebar active states
  document.querySelectorAll('.nav-topic').forEach(el => el.classList.remove('active'));
  document.querySelector(`.nav-topic[data-topic="${topicId}"]`)?.classList.add('active');

  // Render topic view
  elements.topicTitle.textContent = title(topic);
  renderKeyPoints(topic);

  // Switch views
  elements.welcomeScreen.classList.add('hidden');
  elements.topicView.classList.remove('hidden');
  elements.keyPointDetail.classList.add('hidden');
}

function renderKeyPoints(topic) {
  const keyPoints = topic.keyPoints;
  let html = '';

  keyPoints.forEach((kp, index) => {
    html += `
      <article class="key-point-card">
        <div class="key-point-header">
          <span class="key-point-number">${t('KP', '知识点')} ${index + 1}</span>
          <h3 class="key-point-title">${title(kp)}</h3>
        </div>
        <p class="key-point-preview">${answer(kp)}</p>
        <button class="btn btn-primary btn-sm" data-keypoint="${kp.id}">${t('View Details', '查看详情')}</button>
      </article>`;
  });
  elements.keyPoints.innerHTML = html;
  elements.keyPoints.querySelectorAll('button').forEach(btn => {
    btn.onclick = () => showKeyPointDetail(btn.dataset.keypoint);
  });
}

function findKeyPoint(kpId) {
  for (const branch of COURSE_DATA.branches) {
    for (const topic of branch.topics) {
      const kp = topic.keyPoints.find(k => k.id === kpId);
      if (kp) return kp;
    }
  }
  return null;
}

function findTopic(branchId, topicId) {
  const branch = COURSE_DATA.branches.find(b => b.id === branchId);
  return branch?.topics.find(t => t.id === topicId);
}

function showKeyPointDetail(kpId) {
  const kp = findKeyPoint(kpId);
  if (!kp) return;

  state.currentKeyPoint = kpId;

  elements.detailContent.innerHTML = `
    <h3>${title(kp)}</h3>
    <div class="answer">${answer(kp)}</div>
  `;

  elements.topicView.classList.add('hidden');
  elements.keyPointDetail.classList.remove('hidden');
}

function showWelcome() {
  state.currentBranch = null;
  state.currentTopic = null;
  state.currentKeyPoint = null;

  elements.welcomeScreen.classList.remove('hidden');
  elements.topicView.classList.add('hidden');
  elements.keyPointDetail.classList.add('hidden');

  document.querySelectorAll('.nav-topic').forEach(el => el.classList.remove('active'));
}

const known = items => items.filter(p => state.progress[p.id] === 'known').length;
const dialog = byId('practice');
const card = byId('card-body');
function renderCourse() {
  const name = t(COURSE_DATA.course, COURSE_DATA.zh);
  document.title = t(`${name} Mind Map Study Tool (BC)`, `BC 省${name}思维导图`);
  byId('course-heading').textContent = t(`${name} — BC Curriculum`, `BC 省${name}课程`);
  byId('graph-container').setAttribute('aria-label', t(`${name} concept map`, `${name}思维导图`));
}

byId('stat-branches').textContent = COURSE_DATA.branches.length;
byId('stat-topics').textContent = topics.length;
byId('stat-keypoints').textContent = points.length;
loadProgress();
renderCourse();
setupLanguage(() => {
  renderCourse();
  const { currentBranch, currentTopic, currentKeyPoint } = state;
  if (currentTopic) showTopic(currentBranch, currentTopic);
  if (currentKeyPoint) showKeyPointDetail(currentKeyPoint);
  renderRecallTopics();
  map.translate();
  updateProgress();
});
const map = createMap(COURSE_DATA, state, practice);

function updateProgress() {
  const count = known(points);
  const ratio = count / points.length;
  byId('progress-ring-fill').style.strokeDashoffset = 125.66 * (1 - ratio);
  byId('progress-ring-text').textContent = `${Math.round(ratio * 100)}%`;
  const ring = document.querySelector('.progress-ring');
  ring.setAttribute('aria-valuenow', count);
  ring.setAttribute('aria-valuemax', points.length);
  byId('known-count').textContent = score(count, points.length);
  byId('stat-mastered').textContent = count;
  renderSidebar();
  topics.forEach(topic => {
    byId(`score-${topic.id}`).textContent = `${known(topic.keyPoints)}/${topic.keyPoints.length}`;
  });
  map.refresh();
}

// The map and Recall tab share a session. Saved scores never expose the answer.
function practice(items) {
  let index = 0;
  const missed = [];
  if (!dialog.open) dialog.showModal();
  function next() {
    const point = items[index];
    if (!point) {
      card.innerHTML = `<h2 id="question">${score(items.length - missed.length, items.length)}</h2>
        <div class="card-actions">${missed.length ? `<button class="btn btn-secondary" id="retry">${t('Review missed points', '重练待复习的知识点')}</button>` : ''}
        <button class="btn btn-primary" id="done">${t('Back to study', '返回学习')}</button></div>`;
      if (missed.length) byId('retry').onclick = () => practice(missed);
      byId('done').onclick = () => dialog.close();
    } else {
      const topic = topics.find(t => t.keyPoints.includes(point));
      card.innerHTML = `<small>${title(topic)} · ${index + 1} / ${items.length}</small>
        <h2 id="question">${title(point)}</h2><p>${t('Explain this in your own words before you check.', '先用自己的话解释这个知识点，再核对答案。')}</p>
        <div class="card-actions"><button class="btn btn-primary">${t('Reveal answer', '查看答案')}</button></div>`;
      card.querySelector('button').onclick = () => {
        card.querySelector('p').textContent = answer(point);
        card.querySelector('.card-actions').innerHTML = `<button class="btn btn-secondary" data-score="unknown">${t('Needs review', '待复习')}</button>
          <button class="btn btn-primary" data-score="known">${t('Knew it', '已掌握')}</button>`;
        card.querySelectorAll('[data-score]').forEach(btn => btn.onclick = () => {
          state.progress[point.id] = btn.dataset.score;
          if (btn.dataset.score === 'unknown') missed.push(point);
          saveProgress();
          updateProgress();
          index++;
          next();
        });
        card.querySelector('button').focus();
      };
    }
    card.querySelector('button').focus();
  }
  next();
}

byId('close-card').onclick = () => dialog.close();
byId('reset-btn').onclick = () => {
  if (!confirm(t(`Reset ${COURSE_DATA.course} progress? This cannot be undone.`, `确定要重置${COURSE_DATA.zh}的学习进度吗？此操作无法撤销。`))) return;
  state.progress = {};
  saveProgress();
  updateProgress();
};
function renderRecallTopics() {
  byId('recall-nav').replaceChildren();
  topics.forEach(topic => {
    const btn = document.createElement('button');
    btn.className = 'recall-topic-header';
    btn.innerHTML = `${title(topic)}<span id="score-${topic.id}"></span>`;
    btn.onclick = () => practice(topic.keyPoints);
    byId('recall-nav').append(btn);
  });
}
renderRecallTopics();
byId('recall-shuffle').onclick = () => {
  const shuffled = [...points];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  practice(shuffled);
};
const tabs = [...document.querySelectorAll('.tab-btn')];
tabs.forEach(tab => tab.onclick = () => {
  tabs.forEach(t => {
    t.classList.toggle('active', t === tab);
    t.setAttribute('aria-selected', t === tab);
    byId(t.getAttribute('aria-controls')).classList.toggle('hidden', t !== tab);
  });
});
elements.backBtn.onclick = showWelcome;
elements.detailBackBtn.onclick = () => showTopic(state.currentBranch, state.currentTopic);
document.addEventListener('keydown', e => {
  if (dialog.open || e.key !== 'Escape' || byId('panel-list').classList.contains('hidden')) return;
  if (elements.keyPointDetail.classList.contains('hidden')) showWelcome();
  else elements.detailBackBtn.click();
});
updateProgress();
document.querySelector('.nav-branch-header').click();
