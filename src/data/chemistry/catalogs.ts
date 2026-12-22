import type { ReferenceCatalog } from '../types';

export const CHEMISTRY_CATALOGS: ReferenceCatalog[] = [
  {
    id: 'laws',
    label: 'Laws & Principles',
    layout: 'accordion',
    groups: ['Thermo & Equilibrium', 'Gases & Light'],
    entries: [
      { id: 'cl-periodic', name: 'Periodic Law', group: 'Gases & Light', summary: 'Elemental reactivity repeats cyclically with increasing atomic number $Z$.', fields: [{ label: 'Mechanism', value: 'Periodic valence shell electron configuration.' }, { label: 'Driver', value: '$Z_{\\text{eff}}$ vs. inner-shell shielding.' }, { label: 'Use', value: 'Predicts bonding, radii, and electronegativity.' }], relatedChapter: '01' },
      { id: 'cl-ideal', name: 'Ideal Gas Law', group: 'Gases & Light', summary: 'Equation of state for dilute, weakly interacting gases.', fields: [{ label: 'Formula', value: '$PV = nRT$' }, { label: 'Failure Zone', value: 'High pressure / low temperature (van der Waals).' }, { label: 'Constant', value: '$R = 8.314\\,\\text{J}\\cdot\\text{mol}^{-1}\\text{K}^{-1}$' }], relatedChapter: '03' },
      { id: 'cl-hess', name: 'Hess’s Law', group: 'Thermo & Equilibrium', summary: 'Total reaction enthalpy is independent of intermediate pathway.', fields: [{ label: 'Formula', value: '$\\Delta H_{\\text{rxn}} = \\sum \\Delta H_f^\\circ(\\text{prod}) - \\sum \\Delta H_f^\\circ(\\text{react})$' }, { label: 'Basis', value: 'First Law state-function property.' }, { label: 'Use', value: 'Computes unmeasurable reaction heats.' }], relatedChapter: '04' },
      { id: 'cl-arrhenius', name: 'Arrhenius Law', group: 'Thermo & Equilibrium', summary: 'Reaction rate constants scale exponentially with barrier height and $T$.', fields: [{ label: 'Formula', value: '$k = A e^{-E_a/(RT)}$' }, { label: 'Rule of Thumb', value: 'Doubles roughly every $+10\\,\\text{K}$ near room $T$.' }, { label: 'Lever', value: 'Catalysts lower $E_a$ directly.' }], relatedChapter: '05' },
      { id: 'cl-hh', name: 'Henderson–Hasselbalch', group: 'Thermo & Equilibrium', summary: 'Buffer pH as a function of weak acid/conjugate base ratio.', fields: [{ label: 'Formula', value: '$\\text{pH} = \\text{p}K_a + \\log_{10}([\\text{A}^-]/[\\text{HA}])$' }, { label: 'Peak Buffer', value: 'Occurs at $\\text{pH} = \\text{p}K_a$.' }, { label: 'Biology', value: 'Bicarbonate holds blood near pH $7.4$.' }], relatedChapter: '06' },
      { id: 'cl-nernst', name: 'Nernst Equation', group: 'Thermo & Equilibrium', summary: 'Cell potential shifts logarithmically with concentration quotient.', fields: [{ label: 'Formula', value: '$E = E^\\circ - (RT/nF)\\ln Q$' }, { label: 'Equilibrium', value: 'At $E = 0$, $Q = K$.' }, { label: 'Use', value: 'Batteries, pH probes, membrane potentials.' }], relatedChapter: '07' },
      { id: 'cl-beer', name: 'Beer–Lambert Law', group: 'Gases & Light', summary: 'Optical absorbance rises linearly with concentration and path length.', fields: [{ label: 'Formula', value: '$A = \\varepsilon b c$' }, { label: 'Limit', value: 'Dilute solutions; breaks at scattering/association.' }, { label: 'Use', value: 'Spectrophotometric quantification.' }], relatedChapter: '11' },
    ],
  },
  {
    id: 'functional-groups',
    label: 'Functional Groups',
    layout: 'grid',
    groups: ['Oxygen', 'Nitrogen & Rings'],
    entries: [
      { id: 'cf-alkene', name: 'Alkene ($\\text{C=C}$)', group: 'Nitrogen & Rings', summary: 'Planar double bond undergoing electrophilic addition and polymerization.', fields: [{ label: 'Geometry', value: 'Trigonal planar ($120^\\circ$).'}, { label: 'Example', value: 'Ethylene $\\to$ polyethylene.' }], relatedChapter: '09' },
      { id: 'cf-alcohol', name: 'Alcohol ($\\text{–OH}$)', group: 'Oxygen', summary: 'Hydrogen-bonding hydroxyl boosting solubility and boiling point.', fields: [{ label: 'Reactivity', value: 'Weak acid, nucleophile, oxidation to carbonyl.' }, { label: 'Example', value: 'Ethanol, glycerol.' }], relatedChapter: '09' },
      { id: 'cf-carbonyl', name: 'Aldehyde / Ketone ($\\text{C=O}$)', group: 'Oxygen', summary: 'Polarized carbon center accepting nucleophilic additions.', fields: [{ label: 'IR Stretch', value: '$\\sim 1710\\,\\text{cm}^{-1}$.' }, { label: 'Example', value: 'Acetone, glucose ring equilibrium.' }], relatedChapter: '10' },
      { id: 'cf-carboxyl', name: 'Carboxylic Acid ($\\text{–COOH}$)', group: 'Oxygen', summary: 'Resonance-stabilized organic acid ($\\text{p}K_a \\approx 4\\text{–}5$).', fields: [{ label: 'Derivative', value: 'Esters, amides, acid chlorides.' }, { label: 'Example', value: 'Acetic acid, fatty acids.' }], relatedChapter: '10' },
      { id: 'cf-amide', name: 'Amide ($\\text{–CONH–}$)', group: 'Nitrogen & Rings', summary: 'Planar resonance-hardened bond linking proteins and nylon.', fields: [{ label: 'Stability', value: 'Resistant to spontaneous hydrolysis.' }, { label: 'Example', value: 'Peptide backbone, Kevlar.' }], relatedChapter: '12' },
      { id: 'cf-aryl', name: 'Aromatic Ring ($\\text{Ar}$)', group: 'Nitrogen & Rings', summary: '$4n+2$ delocalized $\\pi$-ring favoring substitution over addition.', fields: [{ label: 'Stability', value: '$\\sim 150\\,\\text{kJ/mol}$ resonance stabilization.' }, { label: 'Example', value: 'Benzene, DNA bases, tyrosine.' }], relatedChapter: '10' },
    ],
  },
  {
    id: 'families',
    label: 'Periodic Families',
    layout: 'grid',
    groups: ['Metals', 'Nonmetals'],
    entries: [
      { id: 'cp-alkali', name: 'Alkali Metals (Group 1)', group: 'Metals', summary: 'Single $s^1$ valence electron; soft, ultra-reactive $+1$ cation formers.', fields: [{ label: 'Trend', value: 'Reactivity rises sharply down group.' }, { label: 'Examples', value: 'Li, Na, K.' }], relatedChapter: '01' },
      { id: 'cp-trans', name: 'Transition Metals ($d$-block)', group: 'Metals', summary: 'Variable oxidation states, colored complexes, industrial catalysts.', fields: [{ label: 'Hallmark', value: 'Partially filled $d$-subshells.' }, { label: 'Examples', value: 'Fe, Cu, Pt, Ti.' }], relatedChapter: '08' },
      { id: 'cp-halogens', name: 'Halogens (Group 17)', group: 'Nonmetals', summary: 'One electron short of octet; potent $-1$ oxidizers and salt formers.', fields: [{ label: 'Trend', value: 'Oxidizing power peaks at fluorine.' }, { label: 'Examples', value: 'F, Cl, Br, I.' }], relatedChapter: '01' },
      { id: 'cp-noble', name: 'Noble Gases (Group 18)', group: 'Nonmetals', summary: 'Closed-shell octets; monatomic, minimally reactive, high ionization energy.', fields: [{ label: 'Use', value: 'Inert shields, lasers, cryogenics.' }, { label: 'Examples', value: 'He, Ne, Ar, Xe.' }], relatedChapter: '01' },
      { id: 'cp-pnict', name: 'Carbon & Nitrogen Groups', group: 'Nonmetals', summary: 'Backbone elements for semiconductors (Si), minerals, and all life (C, N, P).', fields: [{ label: 'Hallmark', value: 'Strong directional covalent networks.' }, { label: 'Examples', value: 'C, Si, N, P.' }], relatedChapter: '09' },
      { id: 'cp-chalc', name: 'Chalcogens (Group 16)', group: 'Nonmetals', summary: 'Crucial biological oxidizers and acid formers ($-2$ typical oxidation state).', fields: [{ label: 'Examples', value: 'O, S, Se.' }, { label: 'Role', value: 'Respiration, disulfide protein bridges.' }], relatedChapter: '02' },
    ],
  },
];
