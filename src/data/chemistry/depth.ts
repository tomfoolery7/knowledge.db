import type { ChapterDepthMap } from '../depthHelper';

export const CHEMISTRY_DEPTH: ChapterDepthMap = {
  'chem-01': {
    1: [
      'Effective nuclear charge ($Z_{\\text{eff}} = Z - S$) explains why moving across a period compresses atomic radius even as total electron count rises: valence electrons added to the same shell shield one another poorly compared to inner core electrons. Descending a group adds an entire principal shell ($n$), increasing shielding and pushing the valence boundary dramatically farther from the nucleus.',
      'Ionization energy and electron affinity mirror this tug-of-war, punctuated by sharp kinks at half-filled and fully filled subshells. For instance, oxygen has a slightly lower first ionization energy than nitrogen because pairing a fourth electron inside a $2p$ orbital introduces inter-electronic repulsion that eases removal.',
    ],
  },
  'chem-02': {
    0: [
      'Bond polarity arises continuously from electronegativity difference ($\\Delta \\chi$): pure covalent bonds share electron density symmetrically, polar covalent bonds displace partial charges ($\\delta^+, \\delta^-$) across the internuclear axis, and large differences favor ionic lattices stabilized by Coulombic attraction ($E \\propto q_1 q_2 / r$). Metallic bonding delocalizes valence electrons across a cation lattice, explaining conductivity, luster, and malleability.',
    ],
    1: [
      'Molecular orbital (MO) theory complements VSEPR by combining atomic wavefunctions into bonding, nonbonding, and antibonding orbitals spanning the entire molecule. Bond order—half the difference between bonding and antibonding electrons—predicts bond strength and explains phenomena Lewis structures miss, such as the paramagnetism of ground-state $\\text{O}_2$ caused by two unpaired electrons in degenerate $\\pi^*$ orbitals.',
    ],
  },
  'chem-03': {
    0: [
      'Balanced chemical equations enforce conservation of atoms and charge, converting laboratory mass measurements into molar particle counts through molar mass. In real syntheses, the limiting reagent determines theoretical yield, while side reactions, incomplete conversion, and separation losses determine practical percent yield and overall atom economy.',
    ],
    1: [
      'The ideal gas law ($PV = nRT$) assumes point particles without intermolecular attraction, breaking down at high pressure and low temperature. The van der Waals equation introduces volume exclusion ($b$) and cohesive attraction ($a$), showing how condensation emerges smoothly from attractive forces and explaining why phase boundaries end at a critical point where liquid and gas merge into a supercritical fluid.',
    ],
  },
  'chem-04': {
    0: [
      'Because enthalpy ($H$) is a state function, reaction enthalpy depends solely on initial and final states rather than the synthetic route taken—allowing unknown heats of formation to be summed cleanly via Hess’s law. Bond-enthalpy estimates approximate $\\Delta H$ by comparing energy spent breaking reactant bonds against energy released forming product bonds.',
    ],
    1: [
      'At constant temperature and pressure, spontaneity obeys $\\Delta G = \\Delta H - T\\Delta S < 0$, which balances exothermic heat release against entropic dispersal. Crucially, thermodynamically uphill steps (such as ATP synthesis or industrial smelting) proceed in nature and industry by coupling directly to a strongly exergonic partner reaction sharing a common intermediate.',
    ],
  },
  'chem-05': {
    0: [
      'Stoichiometric coefficients cannot reveal a reaction’s rate law because kinetics reflects the rate-determining elementary step rather than the overall balanced sum. Comparing initial rates across varying reactant concentrations isolates reaction orders, distinguishing unimolecular decay (first order), bimolecular collisions (second order), and saturated catalytic surfaces (zero order).',
    ],
    1: [
      'Under the Arrhenius equation ($k = A e^{-E_a / RT}$), rate scales exponentially with the barrier height $E_a$: modest temperature jumps or catalytic stabilization of the transition state accelerate reaction rates by orders of magnitude. Importantly, catalysts alter only the kinetic pathway and never shift $\\Delta G$ or the final equilibrium composition.',
    ],
  },
  'chem-06': {
    0: [
      'At dynamic equilibrium ($Q = K$), forward and reverse rates remain strictly equal and nonzero—molecules continue exchanging rapidly with no net macroscopic drift. Le Chatelier’s principle predicts qualitative relaxation when stress alters concentration, pressure, or temperature, though only temperature changes the numerical value of the equilibrium constant $K$ via the van ’t Hoff relation.',
    ],
    1: [
      'The Henderson–Hasselbalch equation, $\\text{pH} = \\text{p}K_a + \\log([\\text{A}^-]/[\\text{HA}])$, reveals why buffers resist pH swings best within roughly $\\pm 1$ unit of their $\\text{p}K_a$, where conjugate acid and base remain comparably abundant to neutralize incoming $\\text{H}^+$ or $\\text{OH}^-$ ions.',
    ],
  },
  'chem-07': {
    0: [
      'A galvanic cell physically separates oxidation (anode) from reduction (cathode), forcing electrons through an external wire where they perform electrical work while a salt bridge preserves electroneutrality via ion migration. Standard cell potential relates directly to free energy through $\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}}$.',
    ],
    1: [
      'Away from standard 1 M concentrations, the Nernst equation ($E = E^\\circ - \\frac{RT}{nF}\\ln Q$) governs voltage decline as reactants deplete and products accumulate—reaching $E = 0$ precisely at chemical equilibrium ($Q = K$). Rechargeable lithium-ion cells exploit reversible intercalation inside layered electrodes to minimize structural fatigue across thousands of cycles.',
    ],
  },
  'chem-08': {
    0: [
      'In octahedral transition-metal complexes, approaching ligand electron pairs repel $d_{z^2}$ and $d_{x^2-y^2}$ orbitals more strongly than $d_{xy}, d_{xz}, d_{yz}$, splitting degenerate $d$-orbitals by $\\Delta_o$. That crystal-field gap governs whether complexes adopt high-spin or low-spin electron counts, creates vivid complementary colors via visible-light absorption, and dictates magnetic susceptibility.',
    ],
    1: [
      'Main-group solids bridge ionic salts, molecular gases, and giant covalent frameworks like diamond and silica. Small radius and strong $\\pi$-overlap let second-period elements (C, N, O) form stable multiple bonds, whereas heavier congeners (Si, P, S) favor extended single-bonded chains, rings, and hypervalent geometries.',
    ],
  },
  'chem-09': {
    0: [
      'Stereoisomers share identical atom connectivity yet arrange groups differently in three-dimensional space. Enantiomers—non-superimposable mirror images around stereocenters—exhibit identical boiling points and solubilities in achiral environments, but behave sharply differently inside chiral biological receptors, where one mirror image can heal while its partner is inactive or toxic.',
    ],
    1: [
      'Curved-arrow mechanisms track electron-pair flow from electron-rich nucleophiles to electron-poor electrophiles. In substitution chemistry, steric crowding and carbocation stability control whether a reaction proceeds synchronously ($\\text{S}_\\text{N}2$, backside attack with Walden inversion) or stepwise ($\\text{S}_\\text{N}1$, planar intermediate yielding racemic mixtures).',
    ],
  },
  'chem-10': {
    0: [
      'Planar, cyclic, fully conjugated rings holding $4n + 2$ $\\pi$-electrons (Hückel’s rule, e.g., benzene with 6) achieve exceptional resonance stabilization that favors substitution over destructive addition. Conversely, $4n$ $\\pi$-electron rings become antiaromatic and violently destabilized, forcing distortion out of planarity whenever geometry permits.',
    ],
    1: [
      'Retrosynthetic analysis works backward from a complex target molecule by identifying strategic bond disconnections and compatible synthons. Modern palladium-catalyzed cross-coupling (Suzuki, Heck, Negishi) revolutionizes synthesis by forging carbon–carbon bonds selectively under mild conditions without disrupting sensitive functional groups elsewhere on the scaffold.',
    ],
  },
  'chem-11': {
    0: [
      'Separating complex mixtures relies on differential partitioning between a stationary phase and a moving gas or liquid mobile phase; optimizing column polarity, flow rate, and temperature maximizes peak resolution while minimizing band broadening. Mass spectrometry then ionizes eluted fragments and separates them by mass-to-charge ratio ($m/z$), pinpointing elemental formulas and diagnostic cleavage patterns.',
    ],
    1: [
      'Each spectroscopic window probes a distinct physical energy scale: IR excites bond vibrations to fingerprint functional groups, UV–Vis detects conjugated $\\pi\\to\\pi^*$ electronic transitions, and NMR aligns nuclear spins inside a strong magnetic field so chemical shifts and spin–spin splitting map exact carbon–hydrogen connectivity across the molecular backbone.',
    ],
  },
  'chem-12': {
    0: [
      'Four macromolecular classes—proteins, nucleic acids, carbohydrates, and lipids—build cellular structure from repeating modular monomers joined by condensation reactions. Weak noncovalent forces (hydrogen bonds, hydrophobic collapse, salt bridges, van der Waals contacts) sum cooperatively to stabilize precise three-dimensional folding while staying reversible under physiological energy budgets.',
    ],
    1: [
      'Linear and branched thermoplastics melt and remold reversibly because chains interact only through intermolecular forces, whereas covalently crosslinked thermosets lock into rigid networks that resist heat but complicate mechanical recycling. Controlling monomer tacticity, molar-mass distribution, and filler interfaces tunes polymers from elastic rubbers to aerospace composites.',
    ],
  },
};
