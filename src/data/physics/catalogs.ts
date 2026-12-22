import type { ReferenceCatalog } from '../types';

export const PHYSICS_CATALOGS: ReferenceCatalog[] = [
  {
    id: 'laws',
    label: 'Laws & Equations',
    layout: 'accordion',
    groups: ['Mechanics', 'EM & Optics', 'Thermal & Quantum'],
    entries: [
      { id: 'pl-newton2', name: 'Newton’s Second Law', group: 'Mechanics', summary: 'Net external force equals rate of change of linear momentum.', fields: [{ label: 'Equation', value: '$\\mathbf{F} = d\\mathbf{p}/dt = m\\mathbf{a}$' }, { label: 'Limit', value: 'Low speed ($v \\ll c$), inertial frame.' }, { label: 'Role', value: 'Core equation of classical dynamics.' }], relatedChapter: '01' },
      { id: 'pl-noether', name: 'Noether’s Theorem', group: 'Mechanics', summary: 'Every continuous symmetry of the action implies a conserved quantity.', fields: [{ label: 'Symmetry Pair', value: 'Time $\\to E$, Space $\\to \\mathbf{p}$, Angle $\\to \\mathbf{L}$.' }, { label: 'Domain', value: 'Classical, relativistic, and quantum field theories.' }, { label: 'Impact', value: 'Unifies conservation laws under geometry.' }], relatedChapter: '02' },
      { id: 'pl-kepler', name: 'Kepler’s Third Law', group: 'Mechanics', summary: 'Orbital period squared scales with semi-major axis cubed.', fields: [{ label: 'Equation', value: '$T^2 = \\frac{4\\pi^2}{GM}a^3$' }, { label: 'Origin', value: 'Inverse-square Newtonian gravity.' }, { label: 'Use', value: 'Measuring stellar and black hole masses.' }], relatedChapter: '03' },
      { id: 'pl-bernoulli', name: 'Bernoulli’s Principle', group: 'Mechanics', summary: 'Along an inviscid streamline, higher velocity lowers static pressure.', fields: [{ label: 'Equation', value: '$P + \\frac{1}{2}\\rho v^2 + \\rho gy = \\text{const}$' }, { label: 'Condition', value: 'Steady, incompressible, low-viscosity flow.' }, { label: 'Application', value: 'Airfoils, Venturi tubes, blood flow.' }], relatedChapter: '04' },
      { id: 'pl-maxwell', name: 'Maxwell’s Equations', group: 'EM & Optics', summary: 'Complete coupled field theory of electricity, magnetism, and light.', fields: [{ label: 'Core', value: '$\\nabla\\cdot\\mathbf{E}=\\rho/\\varepsilon_0$, $\\nabla\\times\\mathbf{B}=\\mu_0\\mathbf{J}+\\mu_0\\varepsilon_0\\dot{\\mathbf{E}}$' }, { label: 'Prediction', value: 'Light speed $c = 1/\\sqrt{\\mu_0\\varepsilon_0}$.' }, { label: 'Legacy', value: 'Direct inspiration for special relativity.' }], relatedChapter: '05' },
      { id: 'pl-snell', name: 'Snell’s Law', group: 'EM & Optics', summary: 'Refraction angle rule across an optical index boundary.', fields: [{ label: 'Equation', value: '$n_1\\sin\\theta_1 = n_2\\sin\\theta_2$' }, { label: 'Origin', value: 'Fermat’s principle of least optical time.' }, { label: 'Edge Case', value: 'Total internal reflection beyond $\\theta_c$.' }], relatedChapter: '06' },
      { id: 'pl-second-law', name: 'Second Law of Thermodynamics', group: 'Thermal & Quantum', summary: 'Entropy of an isolated system never decreases.', fields: [{ label: 'Equation', value: '$\\Delta S_{\\text{univ}} \\ge 0$, $\\eta \\le 1 - T_C/T_H$' }, { label: 'Origin', value: 'Overwhelming statistical multiplicity ($S=k_B\\ln\\Omega$).' }, { label: 'Meaning', value: 'Sets the macroscopic arrow of time.' }], relatedChapter: '07' },
      { id: 'pl-boltzmann', name: 'Boltzmann Distribution', group: 'Thermal & Quantum', summary: 'Equilibrium probability weighting of microstates by energy.', fields: [{ label: 'Equation', value: '$p_i = e^{-E_i/(k_B T)}/Z$' }, { label: 'Limit', value: 'High $T$ flattens populations; low $T$ freezes ground state.' }, { label: 'Use', value: 'Statistical mechanics, chemistry, ML softmax.' }], relatedChapter: '08' },
      { id: 'pl-einstein-fe', name: 'Einstein Field Equations', group: 'Thermal & Quantum', summary: 'Stress–energy density dictates spacetime curvature.', fields: [{ label: 'Equation', value: '$G_{\\mu\\nu} + \\Lambda g_{\\mu\\nu} = \\frac{8\\pi G}{c^4} T_{\\mu\\nu}$' }, { label: 'Prediction', value: 'Black holes, gravitational lensing, metric waves.' }, { label: 'Precision', value: 'Tested in GPS and binary pulsar orbits.' }], relatedChapter: '09' },
      { id: 'pl-schrodinger', name: 'Schrödinger Equation', group: 'Thermal & Quantum', summary: 'Governs unitary time evolution of non-relativistic quantum states.', fields: [{ label: 'Equation', value: '$i\\hbar \\partial_t \\psi = \\hat{H}\\psi$' }, { label: 'Interpretation', value: 'Born rule gives density $|\\psi|^2$.' }, { label: 'Foundation', value: 'Atoms, chemical bonds, semiconductors.' }], relatedChapter: '10' },
    ],
  },
  {
    id: 'constants',
    label: 'Fundamental Constants',
    layout: 'grid',
    groups: ['Universal', 'Atomic & Thermal'],
    entries: [
      { id: 'pc-c', name: 'Speed of Light ($c$)', group: 'Universal', summary: 'Universal causal speed limit in vacuum and spacetime conversion factor.', fields: [{ label: 'Exact Value', value: '$299{,}792{,}458\\,\\text{m/s}$' }, { label: 'Role', value: 'Fixes meter definition via SI.' }], relatedChapter: '09' },
      { id: 'pc-h', name: 'Reduced Planck Constant ($\\hbar$)', group: 'Atomic & Thermal', summary: 'Quantum scale of angular momentum and action ($h/2\\pi$).', fields: [{ label: 'Value', value: '$1.05457 \\times 10^{-34}\\,\\text{J}\\cdot\\text{s}$' }, { label: 'Role', value: 'Sets uncertainty floor $\\Delta x\\Delta p \\ge \\hbar/2$.' }], relatedChapter: '10' },
      { id: 'pc-G', name: 'Gravitational Constant ($G$)', group: 'Universal', summary: 'Coupling strength setting Newtonian and Einsteinian gravity.', fields: [{ label: 'Value', value: '$6.674 \\times 10^{-11}\\,\\text{m}^3\\text{kg}^{-1}\\text{s}^{-2}$' }, { label: 'Note', value: 'Least precisely known fundamental constant.' }], relatedChapter: '03' },
      { id: 'pc-kB', name: 'Boltzmann Constant ($k_B$)', group: 'Atomic & Thermal', summary: 'Links macroscopic kelvin temperature to microscopic thermal energy.', fields: [{ label: 'Exact Value', value: '$1.380649 \\times 10^{-23}\\,\\text{J/K}$' }, { label: 'Role', value: 'Defines SI kelvin directly.' }], relatedChapter: '08' },
      { id: 'pc-e', name: 'Elementary Charge ($e$)', group: 'Atomic & Thermal', summary: 'Magnitude of charge carried by one proton or electron.', fields: [{ label: 'Exact Value', value: '$1.602176634 \\times 10^{-19}\\,\\text{C}$' }, { label: 'Role', value: 'Sets electron-volt ($\\text{eV}$) energy scale.' }], relatedChapter: '05' },
      { id: 'pc-alpha', name: 'Fine-Structure Constant ($\\alpha$)', group: 'Universal', summary: 'Dimensionless coupling strength of electromagnetism.', fields: [{ label: 'Value', value: '$\\approx 1/137.036$' }, { label: 'Role', value: 'Governs atomic spectra and QED loop expansion.' }], relatedChapter: '11' },
    ],
  },
  {
    id: 'particles',
    label: 'Standard Model',
    layout: 'grid',
    groups: ['Fermions', 'Bosons'],
    entries: [
      { id: 'pp-quarks', name: 'Quarks (6 flavors)', group: 'Fermions', summary: 'Up/down, charm/strange, top/bottom; carry fractional electric and color charge.', fields: [{ label: 'Bound Form', value: 'Confined into protons, neutrons, and mesons.' }, { label: 'Forces', value: 'Strong, weak, electromagnetic, gravity.' }], relatedChapter: '11' },
      { id: 'pp-leptons', name: 'Charged Leptons ($e, \\mu, \\tau$)', group: 'Fermions', summary: 'Colorless spin-1/2 matter particles; electrons build all atomic chemistry.', fields: [{ label: 'Spin', value: '$1/2$ (obeys Pauli exclusion).' }, { label: 'Forces', value: 'Electromagnetic, weak, gravity.' }], relatedChapter: '11' },
      { id: 'pp-neutrinos', name: 'Neutrinos ($\\nu_e, \\nu_\\mu, \\nu_\\tau$)', group: 'Fermions', summary: 'Electrically neutral, ultra-light fermions oscillating between flavors.', fields: [{ label: 'Interaction', value: 'Weak force and gravity only.' }, { label: 'Puzzle', value: 'Small nonzero mass unexplained by minimal SM.' }], relatedChapter: '11' },
      { id: 'pp-photon', name: 'Photon ($\\gamma$)', group: 'Bosons', summary: 'Massless spin-1 quantum of the electromagnetic field.', fields: [{ label: 'Range', value: 'Infinite (travels at $c$).'}, { label: 'Role', value: 'Mediates all chemical and optical forces.' }], relatedChapter: '05' },
      { id: 'pp-gluon', name: 'Gluons (8 types)', group: 'Bosons', summary: 'Massless self-interacting mediators of the strong color force.', fields: [{ label: 'Property', value: 'Asymptotic freedom at short range; confinement at large.' }, { label: 'Role', value: 'Binds protons, neutrons, and atomic nuclei.' }], relatedChapter: '11' },
      { id: 'pp-higgs', name: 'Higgs Boson ($H$)', group: 'Bosons', summary: 'Spin-0 scalar excitation discovered at CERN (2012).', fields: [{ label: 'Mass', value: '$125\\,\\text{GeV}/c^2$' }, { label: 'Role', value: 'Breaks electroweak symmetry, imparting particle mass.' }], relatedChapter: '11' },
    ],
  },
];
