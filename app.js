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
              "answer": "A physical property can be measured without changing chemical identity (density, colour, melting or boiling point). A chemical property describes how a substance can form new substances, e.g. flammability."
            },
            {
              "id": "kp4",
              "title": "Physical vs Chemical Changes",
              "answer": "Ask whether new substances form. Breaking glass is physical even though it is hard to undo. Rusting is chemical because iron forms new compounds. Reversibility alone cannot tell you which change occurred."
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
              "answer": "Protons (+1) and neutrons (0) are in the nucleus and each have a mass of about 1 u. An electron (−1) has about 1/1836 of a proton’s mass and occupies the surrounding electron cloud. Most of the atom is empty space."
            },
            {
              "id": "kp7",
              "title": "Atomic Number, Mass Number, Isotopes",
              "answer": "Atomic number (Z) = protons = electrons (neutral atom). Mass number (A) = protons + neutrons. Isotopes = same element (same Z), different neutrons (different A). Avg atomic mass = weighted average of isotopes."
            },
            {
              "id": "kp8",
              "title": "Electron Configuration (Bohr & Quantum)",
              "answer": "In a shell model, sodium has 2, 8, 1 electrons. These are occupancies, not shell capacities. The quantum model describes electron states with n, l, mₗ and mₛ. Apply Aufbau, Pauli and Hund’s rules to fill orbitals. Neon: 1s² 2s² 2p⁶."
            },
            {
              "id": "kp9",
              "title": "Valence Electrons & Periodic Trends",
              "answer": "Main-group valence electrons occupy the outer shell. Groups 1 and 2 have 1 and 2; groups 13–18 have 3–8, except helium with 2. Across a period, radius generally decreases while first ionization energy and electronegativity generally increase. Down a group these trends usually reverse."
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
              "answer": "Across a period, added protons increase effective nuclear charge because electrons in the same shell shield one another poorly. Radius generally shrinks; first ionization energy and electronegativity tend to rise. Down a group, added shells increase shielding and distance from the nucleus."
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
              "answer": "Electron transfer between a metal and a nonmetal can form cations and anions. Electrostatic attraction holds opposite ions together. Ionic crystals are typically brittle with high melting points. Mobile ions conduct when molten or dissolved in water. Count formula units, not molecules."
            },
            {
              "id": "kp13",
              "title": "Covalent Bonding",
              "answer": "Atoms, often nonmetals, share one, two or three electron pairs in single, double or triple bonds. Electronegativity differences affect bond polarity. Molecular substances often melt easily and conduct poorly. Network solids such as diamond also have covalent bonds but are hard to melt."
            },
            {
              "id": "kp14",
              "title": "Metallic Bonding",
              "answer": "Metal + metal. 'Sea of electrons' delocalized over cation lattice. Malleable, ductile, conduct heat/electricity, lustrous. Explains alloy properties."
            },
            {
              "id": "kp15",
              "title": "Lewis Structures & VSEPR",
              "answer": "Lewis structures show valence electrons; many atoms follow the octet rule. Repulsion between electron domains helps predict shape (linear, bent, trigonal planar, tetrahedral or trigonal pyramidal). Check whether bond dipoles cancel: they do in linear CO₂ but not in bent H₂O."
            },
            {
              "id": "kp16",
              "title": "Intermolecular Forces (IMFs)",
              "answer": "All molecules experience London dispersion forces, usually stronger for larger electron clouds. Polar molecules also have dipole–dipole attractions. H bonded to N, O or F can hydrogen-bond to a nearby lone pair. There is no universal strength ranking. These forces affect boiling, melting, viscosity and surface tension."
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
              "answer": "One mole contains about 6.022 × 10²³ specified particles. Atomic mass describes one atom (u); molar mass is mass per mole (g/mol). An O atom averages 16.00 u, so M(O) ≈ 16.00 g/mol but M(O₂) ≈ 32.00 g/mol. M(H₂O) ≈ (2 × 1.008 + 16.00) g/mol ≈ 18.02 g/mol."
            },
            {
              "id": "kp18",
              "title": "Mole Conversions",
              "answer": "Divide mass by molar mass to get moles: n = m/M. Multiply by the Avogadro constant for particle count: N = nNₐ. Reverse these operations to convert back. At 0 °C and 101.3 kPa, an ideal gas occupies about 22.4 L/mol."
            },
            {
              "id": "kp19",
              "title": "Percent Composition & Empirical/Molecular Formulas",
              "answer": "Mass percent = (mass of element / mass of compound) × 100%. The empirical formula gives the simplest whole-number atom ratio. Multiply its subscripts by n to get the molecular formula: n = molecular molar mass / empirical formula molar mass."
            },
            {
              "id": "kp49",
              "title": "Factor-Label Method & Significant Figures",
              "answer": "Multiply by conversion factors that equal 1 so unwanted units cancel: 36.0 g H₂O × (1 mol / 18.02 g) = 2.00 mol. Significant figures: count non-zero digits, zeros between them and trailing zeros after a decimal point; leading zeros never count. When multiplying or dividing, round to the fewest significant figures; when adding or subtracting, to the fewest decimal places. Exact counts and defined values do not limit precision. Round only the final answer. Scientific notation shows significant figures clearly: 1.20 × 10³ g."
            },
            {
              "id": "kp52",
              "title": "Measurement Uncertainty & Percent Error",
              "answer": "Every measurement has an uncertainty, often ± half the smallest division on a scale or ± 1 in the last digit of a digital reading. Accuracy is closeness to the accepted value; precision is closeness of repeated measurements. Percent error = |experimental − accepted| / accepted × 100%. For a derived value, adding or subtracting adds absolute uncertainties; multiplying or dividing adds percent uncertainties."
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
              "answer": "Solubility is the equilibrium amount of solute that dissolves in a specified amount of solvent at a given temperature and pressure. A saturated solution is at that limit; an unsaturated one can dissolve more. A supersaturated solution exceeds the limit and may crystallize."
            },
            {
              "id": "kp24",
              "title": "Concentration Calculations",
              "answer": "Molarity M = moles of solute / litres of solution. Dilution keeps solute moles constant: M₁V₁ = M₂V₂. By mass, 1 ppm = 1 mg/kg (≈ 1 mg/L in dilute water solutions). Percent m/v gives grams per 100 mL of solution; percent m/m gives grams per 100 g of solution."
            },
            {
              "id": "kp25",
              "title": "Solution Stoichiometry",
              "answer": "Find solute moles with n = MV (V in litres). For aA + bB → products, at equivalence M₁V₁/a = M₂V₂/b, where a and b are balanced coefficients. In an acid–base titration, use a standard solution to find an unknown concentration."
            },
            {
              "id": "kp51",
              "title": "Ion Concentrations & Mixing Solutions",
              "answer": "A dissociation equation shows the ions an ionic compound releases in water: CaCl₂(s) → Ca²⁺(aq) + 2Cl⁻(aq). So 0.10 mol/L CaCl₂ gives [Ca²⁺] = 0.10 mol/L and [Cl⁻] = 0.20 mol/L. When two solutions are mixed and no precipitate forms, each ion's moles stay the same but the volume grows: [ion] = total moles of that ion / (V₁ + V₂), assuming volumes add. Add the moles of an ion present in both solutions. Mixing 100 mL of 0.20 mol/L NaCl with 100 mL of 0.10 mol/L CaCl₂ gives [Cl⁻] = (0.020 + 0.020) mol / 0.200 L = 0.20 mol/L."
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
              "answer": "In water, Group 1 and ammonium salts, nitrates and acetates are generally soluble. Most chlorides, bromides and iodides dissolve except salts of Ag⁺, Pb²⁺ and Hg₂²⁺. Ba²⁺, Sr²⁺, Pb²⁺ and Ca²⁺ sulfates have limited solubility. Most carbonates, phosphates, hydroxides and sulfides dissolve poorly; check exceptions in a solubility table."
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
              "answer": "The ideal gas model assumes constant random motion, negligible particle volume, no forces between collisions and elastic collisions. Average translational kinetic energy is proportional to absolute temperature (K)."
            },
            {
              "id": "kp29",
              "title": "Boyle's, Charles's, Gay-Lussac's Laws",
              "answer": "Boyle: P₁V₁ = P₂V₂ (T,n constant). Charles: V₁/T₁ = V₂/T₂ (P,n constant). Gay-Lussac: P₁/T₁ = P₂/T₂ (V,n constant). T must be Kelvin."
            },
            {
              "id": "kp30",
              "title": "Combined & Ideal Gas Law",
              "answer": "For a fixed amount of ideal gas, P₁V₁/T₁ = P₂V₂/T₂. Use absolute pressure and kelvin in PV = nRT. Match units: R ≈ 8.314 kPa·L/(mol·K) or 0.0821 atm·L/(mol·K). Real gases deviate most at high pressure or low temperature."
            },
            {
              "id": "kp31",
              "title": "Dalton's Law & Gas Stoichiometry",
              "answer": "For an ideal gas mixture, total pressure is the sum of partial pressures. One mole of ideal gas occupies about 22.4 L at STP (here 0 °C, 101.3 kPa) or 24.8 L at SATP (25 °C, 100 kPa). Use PV = nRT at other conditions."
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
              "answer": "Synthesis: A + B → AB. Decomposition: AB → A + B. Complete combustion of a hydrocarbon forms CO₂ and H₂O. With limited oxygen, incomplete combustion may also produce CO or soot."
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
              "answer": "At constant pressure with only expansion work, heat transferred to the system equals ΔH. Exothermic reactions release heat (ΔH negative, e.g. combustion); endothermic ones absorb it (ΔH positive, e.g. thermal decomposition of CaCO₃). On a one-step energy diagram, forward activation energy is the rise from reactants to the peak."
            },
            {
              "id": "kp36",
              "title": "Enthalpy & Hess's Law",
              "answer": "ΔH = H(products) − H(reactants). Standard enthalpy of formation is written ΔH°f. Hess’s law: add the enthalpy changes of the steps. Breaking bonds costs energy; forming bonds releases it. For gases, estimate ΔH by subtracting the sum of bond energies for bonds formed from the sum for bonds broken."
            },
            {
              "id": "kp50",
              "title": "Energy in Stoichiometry",
              "answer": "A thermochemical equation gives ΔH for the moles shown by its coefficients. Heat scales with amount: q = (n / coefficient) × ΔH. For CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l), ΔH = −890 kJ, so burning 2.00 mol CH₄ releases 1.78 × 10³ kJ. Reversing an equation changes the sign of ΔH; doubling its coefficients doubles ΔH."
            },
            {
              "id": "kp37",
              "title": "Calorimetry (q = mcΔT)",
              "answer": "Without a phase change, q = mcΔT for constant specific heat c. Use mass in g and ΔT = final minus initial temperature in °C. For water c ≈ 4.184 J/(g·°C), so q is in J. Heat lost equals heat gained. Coffee-cup calorimeters operate at constant pressure; bomb calorimeters at constant volume."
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
              "answer": "Carbon typically forms four covalent bonds and can bond to itself in chains and rings, allowing many isomers. Most carbon compounds are organic; carbon oxides, carbonates and simple cyanide salts are usually classified as inorganic. Functional groups strongly influence reactivity."
            },
            {
              "id": "kp39",
              "title": "Naming Alkanes (IUPAC)",
              "answer": "Choose the longest carbon chain. Roots for 1–10 carbons: meth, eth, prop, but, pent, hex, hept, oct, non, dec. Add -ane. Number for the lowest substituent positions at the first difference. List substituents alphabetically, ignoring di-, tri- and tetra-."
            },
            {
              "id": "kp40",
              "title": "Structural Isomers & Cycloalkanes",
              "answer": "Structural isomers have the same molecular formula but different connectivity (e.g. chain or position isomers). Single-ring cycloalkanes have formula CₙH₂ₙ. Use cyclo- and number substituents as needed."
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
              "answer": "For open chains with just one multiple bond: alkenes have C=C, CₙH₂ₙ and suffix -ene; alkynes have C≡C, CₙH₂ₙ₋₂ and suffix -yne. Give the multiple bond the lowest position. Some alkenes have geometric isomers described by E/Z or, in simple cases, cis/trans."
            },
            {
              "id": "kp42",
              "title": "Functional Groups: Alcohols, Ethers, Aldehydes, Ketones, Acids, Esters",
              "answer": "Alcohol: –OH (-ol). Ether: –O– (alkoxy prefix). Aldehyde: –CHO (-al). Ketone: –C(=O)– (-one). Carboxylic acid: –COOH (-oic acid). Ester: –C(=O)O– (e.g. ethyl ethanoate). For example, a carboxylic acid takes suffix priority over an alcohol: HOCH₂COOH is 2-hydroxyethanoic acid."
            },
            {
              "id": "kp43",
              "title": "Common Organic Reactions",
              "answer": "Many organic compounds burn. Alkenes and alkynes can add H₂, HX, X₂ or H₂O. Alkanes can undergo substitution with halogens under UV light. Oxidation: primary alcohol → aldehyde → acid; secondary alcohol → ketone. Esterification: carboxylic acid + alcohol ⇌ ester + water."
            },
            {
              "id": "kp47",
              "title": "Polymers: Addition & Condensation",
              "answer": "Addition: ethene molecules join without losing atoms; the repeating unit of polyethene is –CH₂–CH₂–. Condensation: a diacid and a diol can form a polyester, releasing water as each ester link forms. A repeat can contain parts of both monomers. A diacid and a diamine can similarly form a polyamide."
            },
            {
              "id": "kp48",
              "title": "Physical Property Trends in Organics",
              "answer": "At fixed pressure, longer straight-chain alkanes generally boil higher because dispersion forces increase. Among isomeric alkanes, branching often reduces surface contact and lowers boiling point. Alcohols and carboxylic acids hydrogen-bond to one another; simple ethers and esters lack an O–H donor. Ethanol boils higher than dimethyl ether. Water solubility generally decreases as an alcohol’s carbon chain grows."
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
              "answer": "Arrhenius acids increase H⁺ in water; bases increase OH⁻. Brønsted–Lowry acids donate H⁺ and bases accept it. Conjugate pairs differ by one H⁺. Water can do either (amphiprotic). Lewis acids accept an electron pair; Lewis bases donate one."
            },
            {
              "id": "kp45",
              "title": "Strong vs Weak Acids/Bases, pH, pOH",
              "answer": "In dilute water solutions, strong acids and bases such as HCl, HNO₃, NaOH and KOH ionize or dissociate almost completely. Only the first step of H₂SO₄ does so. CH₃COOH and NH₃ react only partly with water. With concentrations in mol/L, pH ≈ −log₁₀[H⁺], pOH ≈ −log₁₀[OH⁻] and [H⁺] ≈ 10⁻ᵖᴴ mol/L. At 25 °C, pH + pOH ≈ 14 and neutral pH ≈ 7."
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
              "answer": "At dynamic equilibrium, forward and reverse rates match. Concentrations stay constant but need not be equal. For aA + bB ⇌ cC + dD, Kc = [C]ᶜ[D]ᵈ / ([A]ᵃ[B]ᵇ) using equilibrium concentrations. Omit pure solids and pure liquids. K above 1 favours products; K below 1 favours reactants."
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
import { dayLabel, localDay, readReviews, record, reviewQueue } from './review.js';
import { forceQuestions, startForceCheck } from './force-check.js';
import { formulaSheet, startExam } from './exam.js';
import { startEnglish, termPair } from './english.js';
import { startRebuild } from './rebuild.js';
import { physics } from './physics.js';
import { createMap } from './map.js';
import { formulas, renderFormulaPage } from './formulas.js';
import { applyProgress, exportProgress, parseProgressFile, progressFileName, MAX_BYTES } from './progress-file.js';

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
    ${termPair(COURSE_DATA.id, kp)}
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
const reviewKey = `${COURSE_DATA.progressKey}-review-v1`;
let reviewWarning = false;
let reviews = readReviews(null);
function loadReviews() {
  try {
    reviews = readReviews(localStorage.getItem(reviewKey));
    reviewWarning = false;
  } catch {
    reviewWarning = true;
  }
}

function saveReviews() {
  try {
    localStorage.setItem(reviewKey, JSON.stringify(reviews));
    reviewWarning = false;
  } catch {
    reviewWarning = true;
  }
}

function recordReview(mode, id, outcome) {
  const records = reviews[mode];
  records[id] = record(records[id], outcome);
  saveReviews();
}

function checkedPractice(items) {
  startForceCheck(dialog, card, items, (id, outcome) => {
    recordReview('checked', id, outcome);
    renderReviews();
  });
}

function renderReviews() {
  const today = localDay();
  const date = day => dayLabel(day, document.documentElement.lang);
  const queues = byId('review-queues');
  let dueCount = 0;
  const reasons = new Map([
    ['unknown', t('Needs review', '待复习')], ['miss', t('Missed', '答错')],
    ['hinted', t('Used a hint', '使用了提示')], ['retry', t('Retried', '重试后答对')],
    ['shown', t('Viewed solution', '查看了解析')], ['known', t('Rated known', '自评记得')],
    ['first', t('Correct without help', '独立答对')]
  ]);
  function section(mode, items, ratings, start) {
    const records = reviews[mode];
    const { scheduled, due, upcoming, attempts, successes, returns, retained } = reviewQueue(items, records, ratings, today);
    const self = mode === 'recall';
    const name = self ? t('Self-recall', '自评回忆') : t('Checked · Newton’s second law', '自动批改 · 牛顿第二定律');
    const measure = self ? t('Rated “Knew it”', '自评记得') : t('Correct without help', '首次独立答对');
    const later = self ? t('Self-rated retention', '自评保持情况') : t('Checked retention', '独立答对保持情况');
    const empty = self ? t('Rate a topic to schedule reviews.', '练习主题并自评后即可安排复习。') : t('Start checked practice below to schedule reviews.', '完成下方自动批改练习后即可安排复习。');
    dueCount += due.length;
    const row = document.createElement('section');
    row.className = 'review-group';
    row.innerHTML = `<h3>${name}</h3>
      ${due.length ? `<button class="btn btn-primary">${self ? t('Review cards', '复习卡片') : t('Review questions', '复习习题')} · ${due.length} ${t('due', '项到期')}</button>` :
        `<p>${upcoming === Infinity ? empty : t(`All caught up · Next review ${date(upcoming)}`, `已完成 · 下次复习：${date(upcoming)}`)}</p>`}
      ${scheduled.length ? `<dl>
        <div><dt>${measure}</dt><dd>${attempts ? `${successes} / ${attempts}` : '—'}</dd></div>
        <div><dt>${later}</dt><dd>${returns ? `${retained} / ${returns}` : t('Not tested yet', '尚未复测')}</dd></div>
      </dl><details><summary>${t('Review schedule', '复习安排')}</summary><ul></ul></details>` : ''}`;
    if (due.length) row.querySelector('button').onclick = () => {
      // Answering can remove the launching button from the queue.
      dialog.addEventListener('close', () => byId('review-title').focus(), { once: true });
      start(due);
    };
    for (const item of scheduled) {
      const entry = records[item.id];
      const when = !entry || entry.due <= today ? t('Due now', '已到期') : date(entry.due);
      const reason = entry ? reasons.get(entry.outcome) : t('Earlier rating without a date', '以前的自评没有日期');
      const li = document.createElement('li');
      li.textContent = `${self ? title(item) : item.level} · ${when} · ${reason}`;
      row.querySelector('ul').append(li);
    }
    queues.append(row);
  }
  queues.replaceChildren();
  section('recall', points, state.progress, practice);
  if (COURSE_DATA === physics) section('checked', forceQuestions(), {}, checkedPractice);
  byId('due-count').textContent = dueCount || '';
  byId('due-count').title = t('Reviews due', '到期复习');
  byId('review-warning').textContent = reviewWarning ? t('Review data may not be saved in this browser.', '此浏览器可能无法保存复习数据。') : '';
}

// Keep an open tab current across local midnight, including after sleep.
let midnightTimer;
let displayedDay;
function refreshDay() {
  clearTimeout(midnightTimer);
  if (displayedDay !== localDay()) {
    displayedDay = localDay();
    renderReviews();
  }
  const midnight = new Date();
  midnight.setHours(24, 0, 0, 0);
  midnightTimer = setTimeout(refreshDay, midnight - Date.now() + 100);
}
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) refreshDay();
});

function renderCourse() {
  const name = t(COURSE_DATA.course, COURSE_DATA.zh);
  byId('exam-reference').innerHTML = formulaSheet(COURSE_DATA.id);
  document.title = t(`${name} Mind Map Study Tool (BC)`, `BC 省${name}思维导图`);
  byId('course-heading').textContent = t(`${name} — BC Curriculum`, `BC 省${name}课程`);
  byId('graph-container').setAttribute('aria-label', t(`${name} concept map`, `${name}思维导图`));
}

byId('stat-branches').textContent = COURSE_DATA.branches.length;
byId('stat-topics').textContent = topics.length;
byId('stat-keypoints').textContent = points.length;
loadProgress();
loadReviews();
renderCourse();
setupLanguage(() => {
  renderCourse();
  const { currentBranch, currentTopic, currentKeyPoint } = state;
  if (currentTopic) showTopic(currentBranch, currentTopic);
  if (currentKeyPoint) showKeyPointDetail(currentKeyPoint);
  renderRecallTopics();
  renderFormulas();
  renderBackupStatus();
  map.translate();
  updateProgress();
});
const map = createMap(COURSE_DATA, state, practice);

const weakButton = byId('start-weak');
const weakCards = () => points.filter(point => state.progress[point.id] === 'unknown');
weakButton.onclick = () => {
  dialog.addEventListener('close', () => {
    if (weakButton.disabled) byId('weak-heading').focus();
  }, { once: true });
  practice(weakCards());
};
byId('start-exam').onclick = () => startExam(dialog, card, COURSE_DATA.id);

function updateProgress() {
  const weakCount = weakCards().length;
  weakButton.disabled = !weakCount;
  weakButton.textContent = weakCount ? t(`Practise flagged cards · ${weakCount}`, `重练待复习卡片 · ${weakCount}`) : t('No cards flagged', '暂无待复习卡片');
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
  renderReviews();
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
          <button class="btn btn-primary" data-score="known">${t('Knew it', '记得')}</button>`;
        card.querySelectorAll('[data-score]').forEach(btn => btn.onclick = () => {
          state.progress[point.id] = btn.dataset.score;
          if (btn.dataset.score === 'unknown') missed.push(point);
          recordReview('recall', point.id, btn.dataset.score);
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

if (COURSE_DATA === physics) {
  byId('force-check').hidden = false;
  byId('start-force-check').onclick = () => checkedPractice(forceQuestions());
}
// The formula sheet links each formula to the card that teaches it.
function openPoint(id) {
  const branch = COURSE_DATA.branches.find(b => b.topics.some(topic => topic.keyPoints.some(kp => kp.id === id)));
  const topic = branch.topics.find(item => item.keyPoints.some(kp => kp.id === id));
  byId('tab-list').click();
  if (!byId(`topics-${branch.id}`).classList.contains('open')) byId(`topics-${branch.id}`).previousElementSibling.click();
  showTopic(branch.id, topic.id);
  showKeyPointDetail(id);
  elements.detailBackBtn.focus();
}
// The Formulas tab appears only for courses with a formula sheet.
const hasFormulas = Boolean(formulas[COURSE_DATA.id]);
function renderFormulas() {
  if (!hasFormulas) return;
  renderFormulaPage(byId('panel-formulas'), dialog, card, COURSE_DATA.id, {
    pointTitle: id => title(findKeyPoint(id)),
    openPoint
  });
}
if (hasFormulas) {
  byId('tab-formulas').hidden = false;
  byId('formula-link').hidden = false;
  byId('open-formulas').onclick = () => byId('tab-formulas').click();
  renderFormulas();
}
document.querySelectorAll('[data-rebuild]').forEach(button => {
  button.onclick = () => startRebuild(dialog, card, COURSE_DATA.id);
});
byId('close-card').onclick = () => dialog.close();
byId('reset-btn').onclick = () => {
  if (!confirm(t(`Reset ${COURSE_DATA.course} ratings, review schedule and performance? This cannot be undone.`, `确定要重置${COURSE_DATA.zh}的自评、复习安排和练习成绩吗？此操作无法撤销。`))) return;
  state.progress = {};
  reviews = readReviews(null);
  saveReviews();
  saveProgress();
  updateProgress();
};

// Progress backup: one JSON file for both courses. Loading validates every entry
// (progress-file.js) and replaces only the courses in the file, after confirmation.
const backupCourses = [chemistry, physics].map(course => ({
  id: course.id,
  progressKey: course.progressKey,
  label: [course.course, course.zh],
  recall: new Set(course.branches.flatMap(branch => branch.topics.flatMap(topic => topic.keyPoints.map(point => point.id)))),
  checked: new Set(course === physics ? forceQuestions().map(question => question.id) : [])
}));
const backupStatus = byId('backup-status');
const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`;
// Messages are [English, Chinese] pairs so a language switch can redraw them.
let backupMessage = null;
function showBackupStatus(message, error = false) {
  backupMessage = message;
  backupStatus.classList.toggle('error', error);
  renderBackupStatus();
}
function renderBackupStatus() {
  backupStatus.textContent = backupMessage ? t(...backupMessage) : '';
}
byId('export-progress').onclick = () => {
  const now = new Date();
  const name = progressFileName(now);
  const blob = new Blob([JSON.stringify(exportProgress(backupCourses, localStorage, now), null, 2)], { type: 'application/json' });
  const link = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: name });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  showBackupStatus([`Saved ${name}. Keep it somewhere safe, such as your school drive.`, `已保存 ${name}。请把文件存放在安全的地方，例如学校网盘。`]);
};
const importFile = byId('import-file');
byId('import-progress').onclick = () => importFile.click();
importFile.onchange = async () => {
  const file = importFile.files[0];
  importFile.value = '';
  if (!file) return;
  const notBackup = ['This file is not a progress backup. Choose a file saved with “Save to file”.', '这不是学习进度备份文件。请选择用“保存到文件”保存的文件。'];
  const problems = {
    'too-large': ['This file is too large to be a progress backup.', '文件太大，不是学习进度备份。'],
    'not-json': notBackup,
    'not-progress': notBackup,
    'newer-format': ['This file was saved by a newer version of the app. Reload the page and try again.', '此文件由较新版本的应用保存。请刷新页面后再试。'],
    'no-courses': ['This file has no progress for Chemistry 11 or Physics 11.', '此文件中没有十一年级化学或物理的学习进度。']
  };
  let parsed;
  try {
    if (file.size > MAX_BYTES) throw Object.assign(new Error(), { code: 'too-large' });
    parsed = parseProgressFile(await file.text(), backupCourses);
  } catch (error) {
    showBackupStatus(problems[error.code] ?? notBackup, true);
    return;
  }
  const lines = backupCourses.filter(course => parsed.courses[course.id]).map(course => {
    const entry = parsed.courses[course.id];
    return t(`${course.label[0]}: ${plural(entry.rated, 'card')} rated (${entry.known} Knew it), ${plural(entry.scheduled, 'review record')}`,
      `${course.label[1]}：已自评 ${entry.rated} 张卡片（记得 ${entry.known} 张），复习记录 ${entry.scheduled} 条`);
  });
  const when = parsed.saved ? parsed.saved.toLocaleString(t('en-CA', 'zh-CN'), { dateStyle: 'medium', timeStyle: 'short' }) : t('an unknown date', '未知日期');
  if (!confirm(t(`Load progress saved on ${when}?\n\n${lines.join('\n')}\n\nThis replaces the progress for these courses in this browser. It cannot be undone.`,
    `载入 ${when} 保存的学习进度？\n\n${lines.join('\n')}\n\n这会替换本浏览器中这些课程的学习进度，且无法撤销。`))) return;
  try {
    applyProgress(parsed, backupCourses, localStorage);
  } catch {
    showBackupStatus(['This browser could not save the progress. Check that site storage is allowed.', '浏览器无法保存学习进度。请检查是否允许网站存储数据。'], true);
    return;
  }
  loadProgress();
  loadReviews();
  updateProgress();
  const skipped = Object.values(parsed.courses).reduce((sum, entry) => sum + entry.skipped, 0);
  showBackupStatus([`Progress loaded.${skipped ? ` Skipped ${skipped} invalid or outdated ${skipped === 1 ? 'entry' : 'entries'}.` : ''}`,
    `学习进度已载入。${skipped ? `已跳过 ${skipped} 条无效或已过时的记录。` : ''}`]);
};
const englishTopic = byId('english-topic');
byId('start-english').onclick = () => {
  const topic = topics.find(item => item.id === englishTopic.value);
  startEnglish(dialog, card, COURSE_DATA.id, topic, byId('allow-hints').checked);
};
function renderRecallTopics() {
  const selected = englishTopic.value;
  englishTopic.replaceChildren(...topics.map(topic => new Option(title(topic), topic.id)));
  if (selected) englishTopic.value = selected;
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
  // #formulas links straight to the formula sheet; other tabs drop the hash.
  const url = new URL(location);
  url.hash = tab.id === 'tab-formulas' ? 'formulas' : '';
  history.replaceState(history.state, '', url);
});
elements.backBtn.onclick = showWelcome;
elements.detailBackBtn.onclick = () => showTopic(state.currentBranch, state.currentTopic);
document.addEventListener('keydown', e => {
  if (dialog.open || e.key !== 'Escape' || byId('panel-list').classList.contains('hidden')) return;
  if (elements.keyPointDetail.classList.contains('hidden')) showWelcome();
  else elements.detailBackBtn.click();
});
updateProgress();
refreshDay();
document.querySelector('.nav-branch-header').click();
if (location.hash === '#formulas' && hasFormulas) byId('tab-formulas').click();
