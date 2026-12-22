import type { ReferenceCatalog } from '../types';

export const ENGINEERING_CATALOGS: ReferenceCatalog[] = [
  {
    id: 'laws',
    label: 'Laws & Numbers',
    layout: 'accordion',
    groups: ['Mechanical & Aero', 'Signals & Power'],
    entries: [
      { id: 'enl-hooke', name: 'Hooke’s Law', group: 'Mechanical & Aero', summary: 'Linear elastic proportionality between uniaxial stress and strain.', fields: [{ label: 'Equation', value: '$\\sigma = E\\varepsilon$' }, { label: 'Limit', value: 'Holds below yield strength $\\sigma_y$.' }, { label: 'Steel $E$', value: '$\\sim 200\\,\\text{GPa}$.' }], relatedChapter: '02' },
      { id: 'enl-rocket', name: 'Tsiolkovsky Rocket Equation', group: 'Mechanical & Aero', summary: 'Exponential propellant mass penalty for orbital $\\Delta v$.', fields: [{ label: 'Equation', value: '$\\Delta v = v_e \\ln(m_0/m_f)$' }, { label: 'Implication', value: 'Drives multi-stage rocket design.' }, { label: 'LEO Target', value: '$\\sim 9.4\\,\\text{km/s}$ total $\\Delta v$.' }], relatedChapter: '05' },
      { id: 'enl-nyquist', name: 'Nyquist–Shannon Theorem', group: 'Signals & Power', summary: 'Minimum lossless sampling rate for bandlimited analog signals.', fields: [{ label: 'Bound', value: '$f_s > 2B$' }, { label: 'Failure', value: 'Aliasing folds high tones into baseband.' }, { label: 'Audio', value: '44.1 kHz covers up to 20 kHz hearing.' }], relatedChapter: '07' },
      { id: 'enl-ohmloss', name: 'Conductor Line Loss', group: 'Signals & Power', summary: 'Resistive heating drops dramatically when voltage steps up.', fields: [{ label: 'Formula', value: '$P_{\\text{loss}} = I^2 R = (P/V)^2 R$' }, { label: 'Lever', value: '10× voltage slashes loss 100×.' }, { label: 'Hardware', value: 'AC transformers & HVDC stations.' }], relatedChapter: '08' },
      { id: 'enl-kalman', name: 'Kalman Filter', group: 'Signals & Power', summary: 'Optimal recursive state estimator under Gaussian noise.', fields: [{ label: 'Loop', value: 'Predict (dynamics) $\\to$ Update (sensor).' }, { label: 'Use', value: 'Apollo, drones, autonomous vehicles.' }, { label: 'Output', value: 'State mean + covariance uncertainty.' }], relatedChapter: '12' },
    ],
  },
  {
    id: 'materials',
    label: 'Structural Materials',
    layout: 'grid',
    groups: ['Metals', 'Non-Metals'],
    entries: [
      { id: 'enm-steel', name: 'Structural Steel', group: 'Metals', summary: 'High stiffness, ductile warning, low cost, endurance fatigue limit.', fields: [{ label: 'Modulus $E$', value: '$200\\,\\text{GPa}$' }, { label: 'Use', value: 'Bridges, rebar, frames.' }], relatedChapter: '02' },
      { id: 'enm-alum', name: 'Aluminum Alloy', group: 'Metals', summary: 'One-third steel density, corrosion resistant, ideal for airframes.', fields: [{ label: 'Modulus $E$', value: '$69\\,\\text{GPa}$' }, { label: 'Use', value: 'Fuselage, auto chassis, heatsinks.' }], relatedChapter: '05' },
      { id: 'enm-ti', name: 'Titanium Alloy', group: 'Metals', summary: 'Exceptional specific strength and biocompatible self-healing oxide.', fields: [{ label: 'Modulus $E$', value: '$110\\,\\text{GPa}$' }, { label: 'Use', value: 'Implants, turbine blades.' }], relatedChapter: '11' },
      { id: 'enm-conc', name: 'Reinforced Concrete', group: 'Non-Metals', summary: 'Compression stone paired with tensile steel rebar.', fields: [{ label: 'Strength', value: 'High compression / weak unreinforced tension.' }, { label: 'Use', value: 'Dams, towers, foundations.' }], relatedChapter: '09' },
      { id: 'enm-cfrp', name: 'Carbon-Fiber Composite', group: 'Non-Metals', summary: 'Anisotropic stiff carbon fibers locked inside epoxy resin.', fields: [{ label: 'Strength', value: 'Extreme strength-to-weight ratio.' }, { label: 'Use', value: 'Airliners, blades, racing.' }], relatedChapter: '10' },
      { id: 'enm-si', name: 'Monocrystalline Silicon', group: 'Non-Metals', summary: 'Ultra-pure semiconductor crystal anchoring modern electronics.', fields: [{ label: 'Band Gap', value: '$1.12\\,\\text{eV}$' }, { label: 'Use', value: 'CPUs, MOSFETs, solar PV.' }], relatedChapter: '06' },
    ],
  },
  {
    id: 'blocks',
    label: 'Core Subsystems',
    layout: 'grid',
    groups: ['Electrical', 'Mechanical'],
    entries: [
      { id: 'enb-mosfet', name: 'MOSFET Switch', group: 'Electrical', summary: 'Insulated-gate transistor building digital logic and inverters.', fields: [{ label: 'Drive', value: 'Voltage-controlled gate.' }, { label: 'Use', value: 'CPUs, EV traction inverters.' }], relatedChapter: '06' },
      { id: 'enb-opamp', name: 'Operational Amplifier', group: 'Electrical', summary: 'High-gain analog building block stabilized by negative feedback.', fields: [{ label: 'Use', value: 'Active filters, instrumentation.' }, { label: 'Key Rule', value: 'Golden feedback rules.' }], relatedChapter: '06' },
      { id: 'enb-tx', name: 'AC Transformer', group: 'Electrical', summary: 'Magnetic core stepping alternating voltages cleanly up/down.', fields: [{ label: 'Rule', value: '$V_2/V_1 = N_2/N_1$' }, { label: 'Use', value: 'Long-haul grid efficiency.' }], relatedChapter: '08' },
      { id: 'enb-gear', name: 'Involute Gear Train', group: 'Mechanical', summary: 'Constant-velocity toothed ratio trading speed for torque.', fields: [{ label: 'Rule', value: '$\\tau_1 \\omega_1 = \\tau_2 \\omega_2$' }, { label: 'Use', value: 'Transmissions, actuators.' }], relatedChapter: '03' },
      { id: 'enb-hx', name: 'Counter-Flow Exchanger', group: 'Mechanical', summary: 'Opposing fluid channels maximizing thermal recovery.', fields: [{ label: 'Advantage', value: 'Beats parallel layout.' }, { label: 'Use', value: 'Turbines, HVAC, cryogenics.' }], relatedChapter: '04' },
      { id: 'enb-pid', name: 'PID Servo Loop', group: 'Mechanical', summary: 'Error-driven proportional, integral, derivative actuator control.', fields: [{ label: 'Use', value: 'CNC, drones, robots.' }, { label: 'Goal', value: 'Fast settling, minimal overshoot.' }], relatedChapter: '12' },
    ],
  },
];
