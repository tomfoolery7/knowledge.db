import type { ChapterGuideMap } from '../depthHelper';

export const CHEMISTRY_GUIDES: ChapterGuideMap = {
  'chem-01': {
    fromScratch: [
      'Everything you touch—water, air, skin, steel—is built from just ~90 naturally occurring **elements** listed on the periodic table. Each element is defined strictly by how many positive **protons** sit in its center (its atomic number $Z$).',
      'What makes chemistry magic is the **electrons** swirling outside in layered fuzzy probability clouds (**orbitals**: $s, p, d, f$). Elements sitting in the same vertical column share the exact same number of outer (*valence*) electrons—which is why sodium and potassium both fizz violently in water while neon and helium stay completely aloof.'
    ],
    analogy: 'Think of the periodic table as a seating chart sorted by apartment floor (*period*) and outer-room layout (*group*): atoms in the same column behave like neighbors with identical front doors—reacting with the exact same guests.',
    workedExample: {
      title: 'Predicting Sodium vs. Chlorine Behavior From Electron Shells',
      setup: 'Compare Sodium ($Z = 11$) and Chlorine ($Z = 17$) using shell fillings ($2, 8, 8$).',
      steps: [
        '**Sodium (11 electrons):** fills `2, 8, 1`. Just **1 lonely outer electron** sits loosely on the 3rd shell—dropping it leaves a super-stable full `2, 8` shell ($\\mathrm{Na}^+$).',
        '**Chlorine (17 electrons):** fills `2, 8, 7`. Just **1 slot short** of a full `2, 8, 8` shell—snagging one electron completes its octet ($\\mathrm{Cl}^-$).',
        'Bring them together: Na hands 1 electron to Cl, forming table salt ($\\mathrm{NaCl}$)—calm, edible white crystals made from an explosive metal and a toxic green gas.'
      ],
      result: 'Electron shell geometry explains *why* metals give electrons, nonmetals take them, and why compounds differ totally from their raw elements.'
    },
    deepDive: [
      'Orbitals arise as spherical-harmonic solutions $(n, l, m_l, m_s)$ to the hydrogen Schrödinger equation; Pauli exclusion ($\\le 2$ opposite-spin electrons per orbital), Aufbau ordering, and Hund’s rule dictate electron configurations. Across a period, increasing nuclear charge $Z_{\\text{eff}}$ pulls shells tighter—shrinking atomic radius while raising ionization energy and electronegativity (peaking at Fluorine, $\\chi = 3.98$).',
      'For heavy atoms (Gold, Mercury), relativistic inner-electron speeds contract $s$ orbitals and expand $d$ orbitals—literally explaining why **gold is yellow** (blue-light absorption) and why **mercury is liquid** at room temperature.'
    ],
    commonPitfall: 'Picturing electrons orbiting a nucleus like neat flat planets on rings. Orbitals are 3D standing-wave *probability densities*—and chemical bonds happen where those waves overlap constructively.',
    frontier: 'Relativistic quantum chemistry of superheavy elements ($Z > 118$) tests whether periodic column trends break down completely near the predicted "island of stability."'
  },
  'chem-02': {
    fromScratch: [
      'Atoms stick together in three main styles to lower their energy: **ionic** (one atom steals an electron and opposite charges cling like magnets, e.g. table salt), **covalent** (atoms *share* overlapping electrons like holding hands, e.g. water and DNA), and **metallic** (electrons swim freely through a metal lattice, carrying electricity and heat).',
      'Once bonded, electron pairs push away from each other as far apart as possible in 3D (**VSEPR**) — turning invisible formula counts into exact 3D shapes that decide whether a molecule smells like mint, dissolves fat, or locks cleanly onto a protein.'
    ],
    analogy: 'Tie four balloons together at their knots: they automatically pop into a perfect 3D pyramid (**tetrahedron**, $109.5^\\circ$) to maximize personal space—the exact shape of methane ($\\mathrm{CH}_4$).',
    workedExample: {
      title: 'Why Water Is Bent ($104.5^\\circ$)—And Why Life Needs That Bend',
      setup: 'Predict the shape and polarity of $\\mathrm{H_2O}$ vs. $\\mathrm{CO_2}$.',
      steps: [
        'In **$\\mathrm{H_2O}$**, oxygen has 4 electron regions: 2 bonding pairs to H + 2 *lone pairs*. Base shape is tetrahedral ($109.5^\\circ$), squeezed by bulky lone pairs to **$104.5^\\circ$ bent**.',
        'Because oxygen pulls electrons harder than hydrogen, the bent shape creates a **negative top** and **positive legs** (*polar dipole*), enabling strong **hydrogen bonds** between water molecules.',
        'In **$\\mathrm{CO_2}$**, carbon has 2 double bonds and 0 lone pairs $\\to$ **straight $180^\\circ$ linear**. Both oxygen pulls cancel out completely $\\to$ *nonpolar* gas.'
      ],
      result: 'If water were straight like $\\mathrm{CO_2}$, it would boil at $-80^\\circ\\text{C}$ and Earth would have no liquid oceans or floating insulating ice.'
    },
    deepDive: [
      'While Lewis structures and $sp/sp^2/sp^3$ hybridization sketch quick intuition, **Molecular Orbital (MO) theory** solves multi-center wave interference globally—explaining delocalized benzene rings, bond order $\\frac{1}{2}(N_{\\text{bond}} - N_{\\text{anti}})$, and why **$\\mathrm{O_2}$ is paramagnetic** (two unpaired $\\pi^*$ electrons—something Lewis dots completely miss).',
      'Weak non-covalent forces (hydrogen bonds, dipole–dipole, London dispersion) individually hold $<5\\%$ of a covalent bond’s strength—yet summed across millions of base pairs they zip DNA double helices together and fold proteins reversibly.'
    ],
    commonPitfall: 'Thinking polar bonds automatically make a polar molecule. Symmetric arrangements ($\\mathrm{CCl_4}$, $\\mathrm{CO_2}$, $\\mathrm{BF_3}$) cancel bond dipoles straight to zero.',
    frontier: 'Non-covalent *halogen bonding*, $\\pi$-stacking, and mechanochemistry design smart self-healing polymers and targeted small-molecule drugs.'
  },
  'chem-03': {
    fromScratch: [
      'Because single atoms are unimaginably tiny, chemists weigh them in giant standardized dozens called **moles**: $1\\text{ mol} = 6.022 \\times 10^{23}$ particles (Avogadro’s number). That single conversion lets you translate a balanced kitchen-like recipe (**stoichiometry**) directly onto a lab scale in grams.',
      'Meanwhile, **states of matter** (solid, liquid, gas) reflect a constant tug-of-war: intermolecular stickiness pulling molecules together vs. temperature jitter tearing them apart.'
    ],
    analogy: 'If a car needs 1 chassis and 4 wheels, having 10 chassis and 8 wheels only builds **2 cars**—the wheels run out first (*limiting reagent*) regardless of leftover chassis.',
    workedExample: {
      title: 'Finding the Limiting Reagent When Making Water',
      setup: 'React $4\\text{ g}$ of $\\mathrm{H_2}$ ($2\\text{ g/mol}$) with $32\\text{ g}$ of $\\mathrm{O_2}$ ($32\\text{ g/mol}$) via $2\\mathrm{H_2} + \\mathrm{O_2} \\to 2\\mathrm{H_2O}$.',
      steps: [
        'Convert grams to moles: $\\mathrm{H_2} = 4/2 = \\mathbf{2\\text{ mol}}$; $\\mathrm{O_2} = 32/32 = \\mathbf{1\\text{ mol}}$.',
        'Check recipe ratio: $2\\text{ mol }\\mathrm{H_2}$ needs $1\\text{ mol }\\mathrm{O_2}$—perfect match. (If you had $64\\text{ g }\\mathrm{O_2}$, half the oxygen would sit leftover.)',
        'Yield: produces $2\\text{ mol }\\mathrm{H_2O}$.',
        'Convert back to grams ($18\\text{ g/mol}$): $2 \\times 18 = \\mathbf{36\\text{ g}}$ (equals $4 + 32 = 36\\text{ g}$—mass conserved).'
      ],
      result: 'Balanced chemical equations count *moles/molecules*, never raw grams—always convert grams $\\to$ moles $\\to$ ratio $\\to$ grams.'
    },
    deepDive: [
      'The Ideal Gas Law ($PV = nRT$) assumes zero molecular volume and zero attraction; real gases at high pressure or low temperature deviate systematically, captured by the **van der Waals equation** $(P + a n^2/V^2)(V - nb) = nRT$. Phase diagrams map triple points (solid/liquid/gas coexisting) and **supercritical fluids** where liquid–gas boundaries vanish.',
      'Colligative properties (freezing-point depression $\\Delta T_f = i K_f m$, osmotic pressure $\\Pi = iMRT$) depend purely on *particle count*, not chemical identity—explaining why salt melts icy roads and why cells burst in pure distilled water.'
    ],
    commonPitfall: 'Comparing raw grams instead of moles when finding the limiting reagent, or forgetting the van ’t Hoff factor $i$ ($\\mathrm{NaCl} \\to 2$ ions per formula unit).',
    frontier: 'Supercritical $\\mathrm{CO_2}$ acts as a clean tunable solvent (decaffeinating coffee, extracting organics) while leaving zero toxic liquid residue behind.'
  },
  'chem-04': {
    fromScratch: [
      'Will a reaction happen by itself? Two forces tug against each other: **enthalpy ($\\Delta H$)** prefers releasing heat (sliding downhill in energy, like burning wood), while **entropy ($\\Delta S$)** prefers spreading out into more microscopic arrangements (like ice melting into liquid water).',
      'J. Willard Gibbs merged both into one magic yardstick at constant temperature and pressure: **$\\Delta G = \\Delta H - T\\Delta S$**. If $\\Delta G < 0$, the reaction can proceed **spontaneously**.'
    ],
    analogy: 'Think of cleaning your room: putting books neatly away lowers shelf stress ($\\Delta H$), yet nature’s messy entropy ($\\Delta S$) constantly pushes toward scatter—and heating things up ($T$) gives entropy the megaphone.',
    workedExample: {
      title: 'Why Ice Melts Above $0^\\circ\\text{C}$ Even Though Melting Absorbs Heat',
      setup: 'Ice melting requires heat input ($\\Delta H = +6.01\\text{ kJ/mol} > 0$) while raising disorder ($\\Delta S = +22.0\\text{ J/(mol}\\cdot\\text{K)} > 0$). Check spontaneity at $-10^\\circ\\text{C}$ ($263\\text{ K}$) vs. $+10^\\circ\\text{C}$ ($283\\text{ K}$).',
      steps: [
        'Watch units. Convert $\\Delta S = +0.0220\\text{ kJ/(mol}\\cdot\\text{K)}$.',
        '**At $263\\text{ K}$ ($-10^\\circ\\text{C}$):** $\\Delta G = 6.01 - 263(0.0220) = 6.01 - 5.79 = \\mathbf{+0.22\\text{ kJ/mol} > 0}$ (stays frozen).',
        '**At $283\\text{ K}$ ($+10^\\circ\\text{C}$):** $\\Delta G = 6.01 - 283(0.0220) = 6.01 - 6.23 = \\mathbf{-0.22\\text{ kJ/mol} < 0}$ (melts spontaneously).',
        'Set $\\Delta G = 0$: crossover $T = \\Delta H / \\Delta S = 6.01 / 0.0220 = \\mathbf{273.15\\text{ K} = 0^\\circ\\text{C}}$.'
      ],
      result: 'Enthalpy wins in the cold (solid ice), while $T\\Delta S$ wins in the warm (liquid water).'
    },
    deepDive: [
      'Standard free energy links directly to chemical equilibrium via **$\\Delta G^\\circ = -RT\\ln K_{\\text{eq}}$**: a shift of just $-5.7\\text{ kJ/mol}$ at room temperature ($298\\text{ K}$) boosts product ratio by **$10\\times$**. Crucially, living cells drive thermodynamically *uphill* syntheses ($\\Delta G > 0$) by **coupling** them mechanically to downhill ATP hydrolysis ($\\Delta G \\approx -30.5\\text{ kJ/mol}$ standard, $\\sim -50\\text{ kJ/mol}$ in vivo).',
      'By Hess’s Law, enthalpy and entropy are state functions—only endpoints matter, never the reaction pathway—allowing exact energy balances from tabulated heats of formation $\\Delta H_f^\\circ$.'
    ],
    commonPitfall: 'Assuming "spontaneous" ($\\Delta G < 0$) means "fast". Diamond turning into graphite is thermodynamically spontaneous at room temperature, yet its activation barrier is so tall it takes billions of years.',
    frontier: 'Thermodynamic optimization of green ammonia synthesis and direct air carbon capture hinges on minimizing $\\Delta G$ energy penalties across large-scale industrial loops.'
  },
  'chem-05': {
    fromScratch: [
      'Thermodynamics asks *where* a reaction wants to go; **kinetics** asks *how fast* it gets there. Even a reaction eager to release huge energy (like a match sitting next to air) won’t budge until molecules slam hard enough to climb over an energy hill called the **activation energy ($E_a$)**.',
      'Three levers speed almost every reaction up: raise **temperature** (more violent collisions), boost **concentration**, or add a **catalyst** (an enzyme or metal surface carving a lower tunnel *through* the mountain without getting used up itself).'
    ],
    analogy: 'Rolling a boulder over a ridge into a deep valley: the ridge height is $E_a$ (speed), the valley drop is $\\Delta G$ (energy released). A catalyst doesn’t dig the valley deeper—it simply blasts a shortcut tunnel through the ridge.',
    workedExample: {
      title: 'Why Raising Temperature $10^\\circ\\text{C}$ Often Doubles Reaction Speed',
      setup: 'Use the Arrhenius equation $k = A e^{-E_a / RT}$ with $E_a = 52\\text{ kJ/mol}$ from $T_1 = 300\\text{ K}$ ($27^\\circ\\text{C}$) to $T_2 = 310\\text{ K}$ ($37^\\circ\\text{C}$).',
      steps: [
        'Take ratio $\\ln(k_2/k_1) = \\frac{E_a}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)$.',
        'Plug in $R = 8.314\\text{ J/(mol}\\cdot\\text{K)}$: $\\frac{52000}{8.314}\\left(\\frac{1}{300} - \\frac{1}{310}\\right) = 6254.5 \\times 0.0001075 \\approx \\mathbf{0.672}$.',
        'Exponentiate: $k_2 / k_1 = e^{0.672} \\approx \\mathbf{1.96\\times}$—nearly doubled from just a tiny $3.3\\%$ rise in Kelvin temperature.',
        'That exponential tail sensitivity explains both why refrigerators keep food fresh and why human fever fights bacterial chemistry.'
      ],
      result: 'Tiny Kelvin shifts push exponentially more molecules past the $E_a$ cliff edge.'
    },
    deepDive: [
      'Rate laws (`rate = k[A]^m[B]^n`) must be measured *experimentally*—exponents match stoichiometry *only* for single elementary steps. Multi-step mechanisms are paced by their slowest **rate-determining step** (RDS), analyzed with the steady-state approximation. Transition State Theory sharpens Arrhenius via the Eyring equation ($k = \\frac{k_B T}{h} e^{-\\Delta G^\\ddagger / RT}$).',
      'Crucially, catalysts lower **both** forward and reverse barriers identically—accelerating arrival at equilibrium while leaving $K_{\\text{eq}}$ strictly untouched. In biochemistry, enzymes achieve $10^6$–$10^{17}\\times$ rate accelerations via precise transition-state stabilization and induced fit.'
    ],
    commonPitfall: 'Thinking catalysts shift equilibrium toward more product. They change *time to equilibrium*, never the final equilibrium composition.',
    frontier: 'Directed evolution and computational enzyme design (RFdiffusion) now craft brand-new catalysts for plastic degradation and carbon-neutral chemical manufacturing.'
  },
  'chem-06': {
    fromScratch: [
      'Most chemical reactions are two-way streets: reactants turn into products *and* products turn right back into reactants. **Dynamic equilibrium** occurs not when reactions stop, but when the forward speed matches the reverse speed—so concentrations stay flat.',
      'Poke an equilibrium (add extra reactant, heat it up, squeeze pressure) and **Le Châtelier’s principle** predicts it pushes back to relieve the stress. Meanwhile, **acids** donate protons ($\\mathrm{H}^+$), **bases** accept them, and **buffers** act like chemical shock absorbers keeping blood pH locked tightly around $7.4$.'
    ],
    analogy: 'Walk up a downward escalator matching its exact speed: you stay at the exact same floor height even though both you and the stairs are moving nonstop (*dynamic* equilibrium).',
    workedExample: {
      title: 'How Blood’s Bicarbonate Buffer Holds pH Steady',
      setup: 'Use Henderson–Hasselbalch $\\mathrm{pH} = \\mathrm{p}K_a + \\log_{10}\\left(\\frac{[\\mathrm{A^-}]}{[\\mathrm{HA}]}\\right)$ for carbonic acid ($\\mathrm{p}K_a = 6.1$ at $37^\\circ\\text{C}$) at normal blood ratio $[\\mathrm{HCO_3^-}]/[\\mathrm{H_2CO_3}] = 20:1$.',
      steps: [
        'Plug into Henderson–Hasselbalch: $\\mathrm{pH} = 6.1 + \\log_{10}(20) = 6.1 + 1.30 = \\mathbf{7.40}$.',
        'Recall pH is **logarithmic**: dropping pH by just $0.3$ (to $7.1$, severe acidosis) means **doubling** $\\mathrm{H}^+$ ion concentration.',
        'When lactic acid dumps $\\mathrm{H}^+$ during a sprint, abundant $\\mathrm{HCO_3^-}$ swallows it into harmless $\\mathrm{H_2CO_3} \\to \\mathrm{H_2O} + \\mathrm{CO_2}$, which your lungs simply exhale out.',
        'Result: huge acid loads nudge blood pH by barely $0.04$ instead of crashing straight into fatal territory.'
      ],
      result: 'Paired weak acid + conjugate base soak up both added acid and base logarithmically, stabilizing living physiology.'
    },
    deepDive: [
      'The reaction quotient $Q$ compared against $K_{\\text{eq}}$ determines spontaneous direction immediately ($Q < K$: forward; $Q > K$: reverse). Note pure solids and liquids carry unit activity ($a = 1$) and drop out of $K$ expressions. For polyprotic acids (like phosphoric acid or amino acids), speciation shifts cleanly across $\\mathrm{p}K_a$ thresholds, governed by strict charge- and mass-balance equations.',
      'Buffer capacity peaks right at $\\mathrm{pH} = \\mathrm{p}K_a$ ($1:1$ ratio) and stays useful within roughly $\\pm 1$ pH unit—though open biological systems (blood) cheat that limit by venting $\\mathrm{CO_2}$ continuously through ventilation.'
    ],
    commonPitfall: 'Confusing **strong** acid (completely dissociates into ions, e.g. $\\mathrm{HCl}$) with **concentrated** acid (many moles per liter). A tiny drop of strong $\\mathrm{HCl}$ in a swimming pool is *dilute*, yet still strong; glacial acetic acid is *concentrated*, yet still weak.',
    frontier: 'Ocean acidification tracks atmospheric $\\mathrm{CO_2}$ shifting marine carbonate equilibrium ($\\mathrm{HCO_3^-} \\leftrightarrow \\mathrm{CO_3^{2-}}$), making shell calcification harder for corals and plankton.'
  },
  'chem-07': {
    fromScratch: [
      'Every battery, rusting nail, lightning spark, and cellular breath runs on **redox**—short for moving **electrons** from one species to another (*OIL RIG*: Oxidation Is Loss, Reduction Is Gain).',
      'Physically separate the electron-giver from the electron-taker and force those electrons to travel through a wire in between—and congratulations, you just invented a **battery**.'
    ],
    analogy: 'Think of a waterfall driving a waterwheel: electrons naturally "fall" from a higher-energy metal (like lithium or zinc) down to a hungrier acceptor (like copper or oxygen)—the voltage measures the *height of the waterfall*.',
    workedExample: {
      title: 'Voltage of a Classic Zinc–Copper Daniell Cell',
      setup: 'Pair $\\mathrm{Zn}$ anode ($E^\\circ = -0.76\\text{ V}$) with $\\mathrm{Cu}$ cathode ($E^\\circ = +0.34\\text{ V}$) at standard $1\\text{ M}$ conditions.',
      steps: [
        'Species with *higher* reduction potential wins the electrons: $\\mathrm{Cu^{2+}}$ gets reduced (cathode); $\\mathrm{Zn}$ gets oxidized (anode).',
        'Cell voltage: $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = (+0.34) - (-0.76) = \\mathbf{+1.10\\text{ V}}$.',
        'Link straight to Gibbs energy ($n = 2$ moles $e^-$ transferred, $F = 96{,}485\\text{ C/mol}$): $\\Delta G^\\circ = -nFE^\\circ = -2(96485)(1.10) \\approx \\mathbf{-212\\text{ kJ/mol} < 0}$ (spontaneous).',
        'A *salt bridge* sends balancing ions across so charge doesn’t pile up and stall the flow.'
      ],
      result: 'Standard potentials directly predict battery voltage and spontaneity ($E_{\\text{cell}} > 0 \\iff \\Delta G < 0$).'
    },
    deepDive: [
      'Off standard conditions, the **Nernst equation** $E = E^\\circ - \\frac{RT}{nF}\\ln Q$ adjusts cell voltage dynamically—explaining both battery voltage drop as they discharge AND nerve membrane resting potentials in biology. **Faraday’s laws** convert electric charge ($Q = It$) directly into moles plated ($n = It / zF$) for industrial aluminum smelting and electroplating.',
      'Corrosion (iron rusting) is simply an unwanted mini galvanic cell where oxygen + water pull electrons from steel; *sacrificial anodes* (zinc/magnesium bolted onto ship hulls and pipelines) corrode first because they hold more negative reduction potentials.'
    ],
    commonPitfall: 'Multiplying a half-reaction voltage $E^\\circ$ by $2$ when doubling stoichiometric coefficients. Voltage is an *intensive* energy-per-electron property—just like doubling water volume doesn’t double waterfall height.',
    frontier: 'Solid-state electrolytes, sodium-ion cells, and iron–air multi-day grid batteries push past lithium-ion’s energy density, cost, and supply-chain limits.'
  },
  'chem-08': {
    fromScratch: [
      'Organic chemistry focuses heavily on carbon; **inorganic chemistry** covers the *entire rest* of the periodic table—minerals, ceramics, silicon, catalysts, and dazzlingly colored transition metals.',
      'Transition metals (iron, copper, cobalt, platinum) shine because their partially filled **$d$ orbitals** act like versatile docking bays—letting them shift oxidation states easily, split light into ruby reds and sapphire blues, and anchor life’s vital machinery (iron in hemoglobin, magnesium in chlorophyll).'
    ],
    analogy: 'Think of a coordination complex like a bouquet: a metal ion sits at the center grabbing surrounding helper molecules (*ligands*) with coordinate bonds—and tweaking the ligands tunes both the color and chemical reactivity of the metal.',
    workedExample: {
      title: 'Why Ruby Is Red and Emerald Is Green (Crystal Field Splitting)',
      setup: 'Both ruby and emerald hold tiny trace $\\mathrm{Cr^{3+}}$ ($d^3$) ions tucked inside host crystals (alumina vs. beryl).',
      steps: [
        'In free space all five $d$ orbitals share equal energy. Surround $\\mathrm{Cr^{3+}}$ with 6 octahedral oxygen neighbors and the $d$ orbitals **split into two levels** separated by gap $\\Delta_o$.',
        'In **alumina (ruby)**, tighter bonds create a *larger* gap $\\Delta_o$—so $\\mathrm{Cr^{3+}}$ absorbs green/yellow photons and reflects deep **crimson red**.',
        'In **beryl (emerald)**, slightly wider bonds shrink $\\Delta_o$—shifting absorption into red/yellow so the gem transmits vivid **green**.',
        'Same metal ion, identical charge—just a tiny geometric bond-length tweak repaints the entire gemstone.'
      ],
      result: 'Crystal Field / Ligand Field Theory explains gemstone colors, magnetism (high-spin vs. low-spin), and catalytic tuning simultaneously.'
    },
    deepDive: [
      'The spectrochemical series ranks ligands from weak-field ($\\mathrm{I^-}, \\mathrm{Cl^-}$, small $\\Delta_o$, often high-spin paramagnetic) to strong-field ($\\mathrm{CN^-}, \\mathrm{CO}$, large $\\Delta_o$, low-spin). Organometallic catalysts obey the **18-electron rule** and cycle cleanly through oxidative addition, migratory insertion, and reductive elimination—driving Haber–Bosch ammonia synthesis, olefin polymerization (Ziegler–Natta), and Nobel-winning cross-coupling (Suzuki, Heck).',
      'Main-group chemistry spans silicates forming Earth’s crust, boron/aluminum electron-deficient bridging bonds, and hypervalent sulfur/phosphorus frameworks.'
    ],
    commonPitfall: 'Counting oxidation state as real literal static charge on an atom in a molecule. Oxidation state is a *formal bookkeeping rule* assuming 100% ionic electron ownership—helpful for redox balancing, never exact real electron density.',
    frontier: 'Metal–Organic Frameworks (MOFs) build designer porous crystal sponges capable of harvesting water from desert air, storing hydrogen, and capturing flue-gas $\\mathrm{CO_2}$.'
  },
  'chem-09': {
    fromScratch: [
      'Carbon anchors virtually all biological and pharmaceutical chemistry because it forms **four strong covalent bonds** to itself and heteroatoms ($\\mathrm{N, O, S, P}$, halogens), assembling linear chains, branched trees, rings, and multiple bonds with enduring stability.',
      'Rather than memorizing isolated reactions by rote, organic chemists trace **electron flow**: electron-rich **nucleophiles** (carrying lone pairs or $\\pi$ bonds) donate electron density into electron-poor **electrophiles**—represented by curved arrows moving *from source to sink*. Because carbon is tetrahedral when $sp^3$-hybridized, molecules with four distinct groups exist as non-superimposable mirror images (**chirality / enantiomers**) that interact very differently with chiral proteins and receptors.'
    ],
    analogy: 'Enantiomers behave like left and right hands: their lengths, weights, and bond strengths are identical in an achiral flask, yet shaking a right-handed protein binding pocket produces an entirely different fit for the left-handed mirror image.',
    workedExample: {
      title: 'Predicting $\\mathrm{S_N2}$ Inversion vs. $\\mathrm{S_N1}$ Racemization and Kinetics',
      setup: 'Compare reacting a primary alkyl bromide ($\\mathrm{CH_3CH_2Br}$) versus a tertiary alkyl bromide ($(CH_3)_3CBr$) with hydroxide ($\\mathrm{OH^-}$).',
      steps: [
        '**Primary ($\\mathrm{CH_3CH_2Br}$):** the carbon opposite $\\mathrm{C\\text{–}Br}$ is unhindered. $\\mathrm{OH^-}$ attacks the $\\sigma^*$ antibonding orbital directly from the backside in **one concerted step ($\\mathrm{S_N2}$)**, obeying the bimolecular rate law $\\text{Rate} = k[\\text{substrate}][\\mathrm{OH^-}]$. If the carbon is chiral, geometry flips like an inverting umbrella (**100% Walden inversion**).',
        '**Tertiary ($(CH_3)_3CBr$):** three bulky methyl groups shield the backside completely, blocking $\\mathrm{S_N2}$ collision.',
        '**Stepwise ionization ($\\mathrm{S_N1}$):** the leaving group $\\mathrm{Br^-}$ departs first in the slow rate-determining step to yield a planar, hyperconjugation-stabilized **tertiary carbocation**, obeying $\\text{Rate} = k[\\text{substrate}]$.',
        '**Second step:** $\\mathrm{OH^-}$ approaches either face of the flat trigonal intermediate with nearly equal probability, yielding a **~50:50 racemic mixture** (though tight ion pairs often tilt slightly toward inversion).'
      ],
      result: 'Substrate crowding, leaving-group ability, nucleophile strength, and solvent polarity jointly predict both the rate law and exact 3D stereochemical outcome.'
    },
    deepDive: [
      'Stability differences drive reactivity across all organic families via three electronic mechanisms: *inductive withdrawal* through $\\sigma$ bonds, **resonance delocalization** across aligned $p$ orbitals, and *hyperconjugation* (donating adjacent $\\mathrm{C\\text{–}H}$ $\\sigma$ density into empty $p$ or $\\pi^*$ orbitals). In 3D rings, cyclohexane chair conformations flip to place bulky substituents *equatorial*, avoiding destabilizing 1,3-diaxial steric clashes and locking reactive axial hydrogens in place.',
      'Substitution ($\\mathrm{S_N1/S_N2}$) competes continually with **elimination ($\\mathrm{E1/E2}$)**. Raising temperature or choosing a strong, sterically hindered base (e.g., $\\mathrm{t\\text{-}BuOK}$) favors anti-periplanar proton abstraction to form alkenes rather than crowded backside substitution.'
    ],
    commonPitfall: 'Drawing curved arrows pointing from the *positive* atom toward the *negative* atom, or placing five bonds on carbon. Curved arrows **always denote electron-pair movement** (from bond or lone pair to nucleus/antibonding orbital), and every second-row atom strictly obeys the octet ceiling.',
    frontier: 'Visible-light photoredox catalysis and synthetic electrochemistry generate radical and open-shell intermediates selectively at room temperature, replacing toxic stoichiometric oxidants and heavy-metal reagents.'
  },
  'chem-10': {
    fromScratch: [
      'A ring of 6 carbons with alternating double bonds (**benzene**) shouldn’t be anything special—yet instead of snapping open rapidly like normal double bonds, it sits remarkably stable and flat. That extra **aromatic stability** occurs whenever electrons loop seamlessly around a flat ring obeying Hückel’s magic count (**$4n + 2$** $\\pi$-electrons: $2, 6, 10, 14, \\dots$).',
      '**Retrosynthesis** works like playing chess backward from a complex lifesaving drug down to cheap simple starting bricks—cutting strategic bonds one step at a time.'
    ],
    analogy: 'Think of benzene’s 6 $\\pi$-electrons like a continuous roundabout instead of alternating stop-and-go lanes: spreading charge smoothly across the entire ring removes weak spots completely.',
    workedExample: {
      title: 'Why Benzene Undergoes Substitution Instead of Addition',
      setup: 'Compare adding $\\mathrm{Br_2}$ to cyclohexene (one double bond) vs. benzene (aromatic ring, $6$ $\\pi$-electrons).',
      steps: [
        'In **cyclohexene**, $\\mathrm{Br_2}$ adds across the double bond spontaneously, erasing it to form dibromocyclohexane (exothermic).',
        'Try adding $\\mathrm{Br_2}$ across **benzene**: it destroys the ring’s **$150\\text{ kJ/mol}$ aromatic resonance stabilization**—hugely uphill.',
        'Instead, with a Lewis acid catalyst ($\\mathrm{FeBr_3}$), a proton drops off after attack—**restoring the aromatic ring intact** (*electrophilic aromatic substitution*, EAS).',
        'Existing ring groups steer the next incoming group: electron-donators (`-OH`, `-NH2`) speed up and aim *ortho/para*; withdrawers (`-NO2`, `-CN`) slow down and aim *meta*.'
      ],
      result: 'Preserving aromaticity dominates reactivity, enabling selective drug-scaffold assembly line construction.'
    },
    deepDive: [
      'Hückel’s rule ($4n+2$ planar conjugated $\\pi$ electrons = aromatic; $4n$ = destabilized antiaromatic, like square cyclobutadiene) drops straight out of Frost-circle MO energy polygons. Modern total synthesis relies heavily on palladium-catalyzed **cross-coupling** (Suzuki–Miyaura, Buchwald–Hartwig), olefin metathesis (Grubbs), and enantioselective organocatalysis—assembling $sp^2$–$sp^2$ and chiral centers cleanly on kilogram scale.',
      'Pericyclic reactions (Diels–Alder $[4+2]$ cycloaddition, electrocyclizations) proceed through concerted cyclic transition states governed strictly by **Woodward–Hoffmann orbital symmetry rules**—explaining why thermal vs. UV activation flips stereochemical outcomes cleanly.'
    ],
    commonPitfall: 'Thinking Kekulé’s two drawings of benzene oscillate rapidly back and forth. Real benzene is **one single symmetric hybrid** with six identical intermediate bonds ($1.39\\text{ Å}$ each).',
    frontier: 'Automated flow-chemistry reactors paired with AI-assisted retrosynthetic planners compress multi-year pharmaceutical route discovery into weeks.'
  },
  'chem-11': {
    fromScratch: [
      'How do chemists prove what an invisible white powder actually *is*—without tasting it? **Spectroscopy** shines light across different wavelengths at a sample and listens for which specific notes get absorbed like musical fingerprints.',
      '**Infrared (IR)** vibrates chemical bonds (spotting `O–H` alcohols vs. `C=O` ketones instantly). **NMR** (the same physics as hospital MRI) flips nuclear magnets to map carbon-hydrogen neighborhoods atom by atom. **Mass Spectrometry (MS)** shatters molecules and weighs every tiny flying piece.'
    ],
    analogy: 'Identifying an unknown molecule with IR + MS + NMR is like detective work: MS gives the exact total weight, IR lists the functional attachments (doors, windows), and NMR draws the exact room-by-room floor plan.',
    workedExample: {
      title: 'Unmasking Ethanol vs. Dimethyl Ether (Both $\\mathrm{C_2H_6O}$)',
      setup: 'Two isomers share the exact same formula and exact same molecular weight ($46\\text{ g/mol}$)—separate them cleanly in 30 seconds.',
      steps: [
        '**IR spectrum:** Ethanol has a broad rounded peak near $3{,}350\\text{ cm}^{-1}$ (hydrogen-bonded `O–H` stretch); dimethyl ether lacks any `O–H` peak completely.',
        '**$^1$H NMR spectrum:** Dimethyl ether’s 6 identical hydrogens (`CH3–O–CH3`) produce **just 1 single sharp peak** (*singlet*).',
        'Ethanol (`CH3–CH2–OH`) has 3 distinct environments: `CH3` split into a **triplet** (2 neighbors + 1), `CH2` split into a **quartet** (3 neighbors + 1), and `OH` singlet.',
        'The **$n + 1$ neighbor-splitting rule** reads connectivity directly off the spectrum.'
      ],
      result: 'Combined spectra distinguish constitutional isomers effortlessly down to single-atom positions.'
    },
    deepDive: [
      'Chromatography (HPLC, GC) physically separates complex mixtures by balancing *mobile phase* drag vs. *stationary phase* affinity before detection (LC-MS/MS detecting parts-per-trillion toxins or metabolites). High-resolution mass spectrometry measures mass-to-charge to $<1\\text{ ppm}$—resolving exact molecular formulas directly via isotope defects.',
      'Calibration requires external standards, internal standards (compensating matrix suppression), and strict attention to Limit of Detection (LOD), linear dynamic range, and signal-to-noise scaling ($\\text{SNR} \\propto \\sqrt{N}$ scans in FT-NMR).'
    ],
    commonPitfall: 'Trusting a single spectroscopic signal blindly or skipping calibration blanks. Trace water, plasticizer peaks, or overlapping NMR shifts regularly spoof lone-method identifications.',
    frontier: 'Cryo-electron diffraction (MicroED) and handheld Raman/ion-mobility spectrometers now solve full 3D structures from sub-microgram nanocrystal dust in minutes.'
  },
  'chem-12': {
    fromScratch: [
      '**Biochemistry** describes the macromolecular machinery powering living cells across four chemical families: **proteins** (folded polypeptide chains built from 20 standard amino acids), **carbohydrates** (quick metabolic fuel and structural cellulose), **lipids** (hydrophobic membranes and dense energy storage), and **nucleic acids** (DNA and RNA polymers encoding sequence information).',
      '**Polymer chemistry** harnesses the same modular strategy synthetically: linking thousands of small repeating units (*monomers*) into extended chains produces materials ranging from soft silicone elastomers and nylon fibers to heat-resistant Kevlar and resorbable surgical sutures.'
    ],
    analogy: 'Imagine coupling modular rail cars: short chains act as low-viscosity oils, medium chains behave like soft waxes, and ultra-long chains entangled or covalently cross-linked sideways turn into tough rubber tires or high-tensile ballistic fibers.',
    workedExample: {
      title: 'How a Single Glycosidic Bond Flip Turns Starch into Structural Timber',
      setup: 'Compare dietary **amylose starch** (potatoes, rice) with structural **cellulose** (cotton, tree trunks)—both are unbranched homopolymers of pure D-glucose.',
      steps: [
        'In **starch**, glucose units join through **$\\alpha(1\\to 4)$ glycosidic bonds**. The axial–equatorial angle forces each link to bend slightly, curling the polymer into loose, accessible **helices**.',
        'In **cellulose**, every alternate glucose ring rotates $180^\\circ$ to form **$\\beta(1\\to 4)$ equatorial–equatorial bonds**, producing rigid, straight **flat ribbons**.',
        'Adjacent cellulose ribbons pack tightly in parallel sheets linked by dense intra- and inter-chain **hydrogen bonds**, forming crystalline microfibrils with tensile strength comparable to steel wire by weight.',
        'Human digestive amylase recognizes only the $\\alpha$ kink, hydrolyzing starch rapidly into glucose while passing cellulose untouched as dietary fiber (whereas ruminant gut microbes carry specialized *cellulase* enzymes).'
      ],
      result: 'One single stereochemical inversion ($\\alpha$ vs. $\\beta$) turns an easily digested calorie store into water-insoluble structural timber.'
    },
    deepDive: [
      'Synthetic polymer properties depend heavily on chain-length distribution (**dispersity**, $Ð = M_w / M_n \\ge 1$), tacticity/crystallinity, and the **glass transition temperature ($T_g$)**. Below $T_g$, amorphous chains are frozen in a rigid, glassy state; above $T_g$, segmental motion unlocks rubbery flexibility. *Thermoplastics* soften and remold reversibly on heating, whereas *thermosets* lock permanently into insoluble 3D covalent networks.',
      'In biochemistry, globular protein folding is driven primarily by the **hydrophobic effect**: burying nonpolar amino-acid side chains inside the core releases ordered water molecules from rigid clathrate cages, creating a large positive solvent entropy gain ($\\Delta S_{\\text{water}} > 0$) that compensates the chain’s conformational entropy loss and sculpts precise enzyme active sites.'
    ],
    commonPitfall: 'Assuming labels like "biodegradable" or "compostable" mean a plastic decomposes rapidly in soil or ocean water. Many bioplastics such as polylactic acid (PLA) remain structurally intact at ambient temperatures and require sustained industrial composting ($>58^\\circ\\text{C}$) above their $T_g$ to hydrolyze meaningfully.',
    frontier: 'Catalytic chemical depolymerization (returning mixed PET and nylon waste cleanly to virgin-grade monomers) and structure-guided computational protein design unify sustainable materials engineering with synthetic biology.'
  }
};
