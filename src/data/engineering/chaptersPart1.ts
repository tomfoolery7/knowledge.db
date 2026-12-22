import type { Chapter } from '../types';

export const ENGINEERING_CHAPTERS_PART_1: Chapter[] = [
  {
    id: 'eng-01', number: '01', slug: 'engineering-design-factor-of-safety', part: 'Mechanical & Aero', domain: 'Design',
    title: 'Engineering Design, Modeling & Factor of Safety',
    subtitle: 'Requirements, constraints, dimensional analysis, trade studies, tolerances, and safety margins.',
    summary: 'Turning scientific principles into reliable, safe, manufacturable systems under real budgets.',
    readTime: '6 min read',
    sections: [
      { id: 'design-process', title: 'Constraints, Trade-Offs, and Safety Factors', paragraphs: [
        'Science asks what *is*; engineering asks what *works reliably within constraints*. Every artifact trades mass, cost, efficiency, lifespan, and safety. Because real loads spike and material flaws hide, engineers divide allowable strength by peak expected working stress to enforce a *Factor of Safety* (FoS)—ranging from ~1.3 in weight-critical spacecraft to >4 in elevators and pressure vessels.'
      ], keyPoints: [
        { term: 'Factor of Safety', detail: 'Ratio of ultimate/yield material capacity to maximum expected service load ($\\text{FoS} = \\sigma_{\\text{allow}} / \\sigma_{\\text{design}}$).' },
        { term: 'Dimensional Analysis', detail: 'Buckingham $\\Pi$ method organizing variables into dimensionless groups (e.g., Reynolds, Mach) to scale prototypes cleanly.' },
      ] },
      { id: 'failure-modes', title: 'FMEA, Tolerances, and Systems Integration', paragraphs: [
        'Failure Mode and Effects Analysis (FMEA) prioritizes risk before hardware is built. Precision tolerances balance interchangeability against machining cost exponentially.'
      ], keyPoints: [
        { term: 'Systems Integration', detail: 'Coordinating mechanical, electrical, thermal, and software interfaces so subsystems compose reliably.' },
        { term: 'Tolerance Stack-Up', detail: 'Cumulative dimensional variation across assembled parts dictating fit and manufacturability.' },
      ] },
      { id: 'margins-table', title: 'Typical Safety Factor Benchmarks', paragraphs: [
        'Uncertain loads, brittle fracture modes, and human-life consequences demand wider design margins.'
      ], comparison: { heading: 'Service Safety Factors', columns: ['Application', 'Typical FoS', 'Primary Uncertainty'], rows: [['Aerospace primary structure', '$1.25\\text{–}1.5$', 'Weight ceiling, strict testing'], ['Automotive / industrial', '$2.0\\text{–}3.5$', 'Fatigue, misuse, corrosion'], ['Elevators & lifting cables', '$8.0\\text{–}12$', 'Dynamic shock, human safety']] } },
    ],
    thinkers: [
      { name: 'William Rankine', years: '1820–1872', contribution: 'Formalized thermodynamic cycles, soil earth pressure, and safety-factor design.' },
      { name: 'Edgar Buckingham', years: '1867–1940', contribution: 'Proved the $\\Pi$ theorem enabling rigorous scale-model wind-tunnel testing.' },
    ],
    coreTerms: ['Factor of Safety', 'Dimensional Analysis', 'Systems Integration', 'Tolerance Stack-Up', 'FMEA', 'Trade Study'],
    takeaways: ['Engineering optimizes competing constraints rather than chasing a single physical ideal.', 'Safety factors hedge unmodeled load spikes, hidden flaws, and aging fatigue.', 'Dimensionless numbers let tabletop prototypes predict full-scale jets and ships.'],
  },
  {
    id: 'eng-02', number: '02', slug: 'statics-mechanics-stress-strain', part: 'Mechanical & Aero', domain: 'Mechanics of Materials',
    title: 'Statics, Mechanics of Materials & Stress–Strain',
    subtitle: 'Equilibrium trusses, normal/shear stress, Hooke’s law, Young’s modulus, yielding, and fatigue.',
    summary: 'How solid structures carry tension, compression, bending, and cyclic fatigue without breaking.',
    readTime: '7 min read', relatedModel: 'stress-strain',
    sections: [
      { id: 'stress-strain', title: 'Stress, Strain, and Elastic Rigidity', paragraphs: [
        'Normal *stress* measures internal force intensity ($\\sigma = F/A$, Pascals); *strain* measures fractional stretch ($\\varepsilon = \\Delta L/L_0$). Inside the elastic region, metals obey Hooke’s law $\\sigma = E\\varepsilon$, where Young’s modulus $E$ quantifies stiffness (steel $\\approx 200\\,\\text{GPa}$, aluminum $\\approx 69\\,\\text{GPa}$). Past the *yield strength* $\\sigma_y$, deformation becomes permanent plastic flow.'
      ], principle: { label: 'Hooke’s Law (Uniaxial)', statement: '$$\\sigma = E\\,\\varepsilon, \\qquad \\sigma = \\frac{F}{A}, \\quad \\varepsilon = \\frac{\\Delta L}{L_0}$$' }, keyPoints: [
        { term: 'Stress & Strain', detail: 'Force per unit area ($\\sigma$) and normalized fractional deformation ($\\varepsilon$) governing structural survival.' },
        { term: 'Young’s Modulus', detail: 'Intrinsic slope $E = \\sigma/\\varepsilon$ quantifying elastic stiffness independent of part thickness.' },
      ] },
      { id: 'fracture-fatigue', title: 'Ductile Yielding, Brittle Fracture, and Fatigue', paragraphs: [
        'Ductile steel bends noticeably before snapping, giving warning. Brittle ceramics shatter abruptly from sharp cracks acting as local stress concentrators. Under millions of alternating load cycles, microscopic cracks propagate even far below yield strength (*fatigue failure*), explaining why airframes require scheduled inspection.'
      ], keyPoints: [
        { term: 'Yield Strength', detail: 'Stress threshold separating recoverable elastic stretch from permanent plastic deformation.' },
        { term: 'Fatigue Failure', detail: 'Progressive crack growth under repeated cyclic loads well below static ultimate strength.' },
      ] },
      { id: 'material-choices', title: 'Specific Strength Matters', paragraphs: [
        'I-beams place material farthest from the neutral axis, maximizing second moment of area $I$ and bending resistance per kilogram.'
      ], comparison: { heading: 'Structural Material Signatures', columns: ['Material', 'Stiffness $E$', 'Failure Mode'], rows: [['Structural steel', '$\\sim 200\\,\\text{GPa}$', 'Ductile necking'], ['Aluminum alloy', '$\\sim 69\\,\\text{GPa}$', 'Ductile (no endurance limit)'], ['Technical ceramic', '$\\sim 300\\,\\text{GPa}$', 'Brittle crack fracture']] } },
    ],
    thinkers: [
      { name: 'Robert Hooke', years: '1635–1703', contribution: 'Discovered linear proportionality between elastic force and extension.' },
      { name: 'August Wöhler', years: '1819–1914', contribution: 'Mapped cyclic S–N stress–life fatigue curves after railway axle failures.' },
    ],
    coreTerms: ['Stress & Strain', 'Young’s Modulus', 'Yield Strength', 'Fatigue Failure', 'Stress Concentration', 'Second Moment of Area'],
    takeaways: ['Strength prevents breaking; stiffness ($E$) prevents excessive sagging or vibration.', 'Sharp corners multiply local stress and trigger premature fatigue cracking.', 'I-beams maximize bending stiffness by concentrating flanges far from the neutral axis.'],
  },
  {
    id: 'eng-03', number: '03', slug: 'dynamics-vibrations-mechanical', part: 'Mechanical & Aero', domain: 'Mechanical',
    title: 'Dynamics, Vibrations & Mechanical Design',
    subtitle: 'Kinematics of linkages, gears, bearings, modal vibrations, isolation, and power transmission.',
    summary: 'Designing gears, shafts, suspensions, and machines that run smoothly without destructive vibration.',
    readTime: '6 min read',
    sections: [
      { id: 'power-transmission', title: 'Mechanisms, Gears, and Power Trade-Offs', paragraphs: [
        'Mechanical power equals torque times angular speed ($P = \\tau\\omega$). Gear trains trade speed cleanly for torque via tooth ratio $N_2/N_1$—allowing high-RPM motors to climb steep hills while minimizing losses through rolling-element bearings and lubrication.'
      ], keyPoints: [
        { term: 'Gear Ratio', detail: 'Teeth ratio scaling angular speed down and output torque proportionally upward.' },
        { term: 'Natural Frequency', detail: 'Eigenfrequency $\\omega_n = \\sqrt{k/m}$ at which a mechanical structure vibrates freely.' },
      ] },
      { id: 'vibrations', title: 'Modal Analysis and Vibration Isolation', paragraphs: [
        'Every bridge, blade, and chassis carries discrete resonant *modes*. Avoiding destructive amplification requires separating excitation speeds cleanly from modal frequencies or adding tuned mass dampers (as in skyscrapers) and elastomeric mounts.'
      ], keyPoints: [
        { term: 'Tuned Mass Damper', detail: 'Secondary spring–mass tuned to absorb kinetic energy from a structure’s dominant sway mode.' },
        { term: 'Tribology', detail: 'Science of friction, lubrication films, and surface wear governing bearing life.' },
      ] },
      { id: 'machinery-checks', title: 'Balancing Rotating Machinery', paragraphs: [
        'Even gram-scale rotor imbalance produces forces growing as $\\omega^2$, necessitating dynamic balancing on turbines and shafts.'
      ], comparison: { heading: 'Vibration Mitigation Levers', columns: ['Lever', 'Mechanism', 'Example'], rows: [['Detuning', 'Shift stiffness $k$ or mass $m$', 'Engine idle speed offset'], ['Damping', 'Dissipate modal energy as heat', 'Shock absorbers, TMD'], ['Isolation', 'Compliant mounts ($f > \\sqrt{2}f_n$)', 'Washing-machine pads']] } },
    ],
    thinkers: [
      { name: 'Leonhard Euler', years: '1707–1783', contribution: 'Defined involute gear-tooth geometry ensuring constant velocity ratio.' },
      { name: 'Stephen Timoshenko', years: '1878–1972', contribution: 'Modernized structural vibration, shear beam theory, and engineering mechanics.' },
    ],
    coreTerms: ['Gear Ratio', 'Natural Frequency', 'Tuned Mass Damper', 'Tribology', 'Modal Analysis', 'Kinematic Linkage'],
    takeaways: ['Ideal gear trains conserve power while trading rotational speed directly for torque.', 'Vibration isolation only reduces transmitted force above $\\sqrt{2}\\times$ natural frequency.', 'Dynamic imbalance forces climb with the square of rotational speed.'],
  },
  {
    id: 'eng-04', number: '04', slug: 'fluid-mechanics-heat-transfer-thermo', part: 'Mechanical & Aero', domain: 'Thermo-Fluids',
    title: 'Fluid Mechanics, Heat Transfer & Thermodynamic Cycles',
    subtitle: 'Rankine, Brayton, and Otto power cycles, refrigeration COP, conduction, convection, and heat exchangers.',
    summary: 'Moving heat efficiently to power turbines, engines, data centers, and heat pumps.',
    readTime: '6 min read',
    sections: [
      { id: 'power-cycles', title: 'Heat Engines and Heat-Pump Cycles', paragraphs: [
        'Steam turbines run the *Rankine cycle*; jet engines and gas peakers run the *Brayton cycle*; piston engines run *Otto/Diesel* cycles—all bounded strictly by Carnot efficiency $\\eta = 1 - T_C/T_H$. Reversing the cycle creates vapor-compression *heat pumps* achieving Coefficient of Performance $\\text{COP} > 3$ by moving ambient warmth instead of generating resistance heat.'
      ], keyPoints: [
        { term: 'Thermodynamic Efficiency', detail: 'Useful work output divided by heat input ($W/Q_H$), capped by Carnot reservoir ratio.' },
        { term: 'Heat Pump COP', detail: 'Ratio of heat moved to electrical work spent; routinely delivers 300–400% effective heating.' },
      ] },
      { id: 'heat-exchangers', title: 'Thermal Resistance and Heat Exchangers', paragraphs: [
        'Heat transfer scales with surface area, temperature drop, and thermal conductivity—modeled identically to Ohm’s law networks ($R_{\\text{th}} = L/(kA)$). Counter-flow exchangers maximize average $\\Delta T$, beating parallel flow consistently.'
      ], keyPoints: [
        { term: 'Heat Exchanger', detail: 'Device transferring thermal energy efficiently between separated fluid streams without mixing.' },
        { term: 'Brayton Cycle', detail: 'Continuous-flow gas-turbine cycle powering jet aircraft and combined-cycle power plants.' },
      ] },
      { id: 'pipe-loss', title: 'Pipe Head Loss and Pumps', paragraphs: [
        'Darcy–Weisbach pipe friction grows with $v^2$ and shrinks sharply as pipe diameter increases ($\\propto D^{-5}$ for fixed flow), rewarding slightly wider ducts.'
      ], comparison: { heading: 'Core Power Cycles', columns: ['Cycle', 'Working Phase', 'Primary Application'], rows: [['Rankine', 'Steam (boiling/condensing)', 'Coal, nuclear, geothermal plants'], ['Brayton', 'Compressed gas', 'Jet engines & gas turbines'], ['Otto', 'Internal spark gas', 'Gasoline automotive engines']] } },
    ],
    thinkers: [
      { name: 'James Watt', years: '1736–1819', contribution: 'Added the separate condenser, multiplying steam engine thermal efficiency dramatically.' },
      { name: 'Willis Carrier', years: '1876–1950', contribution: 'Engineered modern vapor-compression air conditioning and psychrometric charts.' },
    ],
    coreTerms: ['Thermodynamic Efficiency', 'Heat Pump COP', 'Heat Exchanger', 'Brayton Cycle', 'Rankine Cycle', 'Thermal Resistance'],
    takeaways: ['Heat pumps move existing outdoor warmth, outperforming resistive electric heaters 3–4×.', 'Combined-cycle plants pair hot Brayton exhaust with Rankine steam to exceed 60% efficiency.', 'Counter-flow heat exchangers extract far more heat than parallel layouts.'],
  },
  {
    id: 'eng-05', number: '05', slug: 'aerospace-aerodynamics-propulsion', part: 'Mechanical & Aero', domain: 'Aerospace',
    title: 'Aerospace Structures, Aerodynamics & Propulsion',
    subtitle: 'Lift, drag polars, compressibility, Mach number, turbofans, and Tsiolkovsky rocket equation.',
    summary: 'Generating lift efficiently inside air and reaching orbit against the exponential tyranny of rockets.',
    readTime: '6 min read',
    sections: [
      { id: 'lift-drag', title: 'Lift, Induced Drag, and Mach Regimes', paragraphs: [
        'Wings generate lift by deflecting airflow downward via airfoil camber and angle of attack ($L = \\frac{1}{2}\\rho v^2 S C_L$). Too steep an angle detaches the boundary layer, triggering *stall*. Total drag balances skin-friction parasitic drag against *induced drag* tied to wingtip vortices—shrunk by long high-aspect-ratio gliders and winglets.'
      ], keyPoints: [
        { term: 'Angle of Attack', detail: 'Tilt between airfoil chord and oncoming airflow; raises lift until flow separation causes stall.' },
        { term: 'Mach Number', detail: 'Flow speed divided by local sound speed; governs shock waves above $M \\approx 0.8\\text{–}1.0$.' },
      ] },
      { id: 'rockets', title: 'The Rocket Equation and Orbital Mechanics', paragraphs: [
        'Because rockets carry both fuel and oxidizer, Tsiolkovsky’s rocket equation $\\Delta v = v_e \\ln(m_0/m_f)$ imposes brutal exponential mass penalties—requiring multi-stage jettisoning and high specific impulse ($I_{sp}$) engines to reach Low Earth Orbit (~9.4 km/s $\\Delta v$).'
      ], principle: { label: 'Tsiolkovsky Rocket Equation', statement: '$$\\Delta v = v_e \\ln\\!\\left(\\frac{m_0}{m_f}\\right) = I_{sp}\\,g_0\\ln\\!\\left(\\frac{m_0}{m_f}\\right)$$' }, keyPoints: [
        { term: 'Specific Impulse', detail: 'Propellant efficiency measure ($I_{sp} = v_e/g_0$, seconds) comparing thrust duration per unit fuel weight.' },
        { term: 'Staging', detail: 'Dropping depleted tanks mid-ascent so remaining propellant only accelerates the lighter upper stack.' },
      ] },
      { id: 'aero-structures', title: 'Lightness Through Monocoque Skins', paragraphs: [
        'Thin stressed aluminum and carbon-fiber skins carry flight loads with minimum mass, mirroring egg shells and bird bones.'
      ], comparison: { heading: 'Propulsion Regimes', columns: ['Engine Type', 'Typical $I_{sp}$', 'Best Regime'], rows: [['High-bypass turbofan', '$6{,}000\\text{–}10{,}000\\,\\text{s}$', 'Subsonic commercial flight'], ['Chemical rocket', '$250\\text{–}450\\,\\text{s}$', 'High-thrust orbital launch'], ['Ion thruster', '$2{,}000\\text{–}5{,}000\\,\\text{s}$', 'Low-thrust deep-space cruise']] } },
    ],
    thinkers: [
      { name: 'Konstantin Tsiolkovsky', years: '1857–1935', contribution: 'Derived the ideal rocket equation establishing staged orbital spaceflight theory.' },
      { name: 'Ludwig Prandtl', years: '1875–1953', contribution: 'Introduced boundary-layer theory reconciling inviscid math with real aerodynamic drag.' },
    ],
    coreTerms: ['Angle of Attack', 'Mach Number', 'Specific Impulse', 'Staging', 'Induced Drag', 'Boundary Layer'],
    takeaways: ['Wings lift primarily by turning air downward; exceeding critical angle triggers stall.', 'Logarithmic rocket math explains why ~90% of a launch vehicle’s liftoff weight is propellant.', 'High-aspect-ratio wings slash induced drag for gliders and airliners alike.'],
  },
  {
    id: 'eng-06', number: '06', slug: 'circuits-electronics-semiconductors', part: 'Electrical & Signals', domain: 'Electronics',
    title: 'Circuits, Electronics & Semiconductor Devices',
    subtitle: 'Diodes, MOSFETs, operational amplifiers, analog filtering, PCB layout, and CMOS logic.',
    summary: 'From semiconductor junctions to precision amplifiers and billion-transistor integrated circuits.',
    readTime: '6 min read',
    sections: [
      { id: 'semiconductors', title: 'Diodes, MOSFETs, and Op-Amps', paragraphs: [
        'Joining p-type and n-type doped silicon yields a one-way *p–n diode*. Adding an insulated gate electrode forms a *MOSFET* voltage-controlled switch drawing negligible steady gate current—building both ultra-dense digital CMOS chips and high-efficiency motor inverters. *Operational amplifiers* wrapped in negative feedback let engineers build exact amplifiers, integrators, and active filters effortlessly.'
      ], keyPoints: [
        { term: 'MOSFET', detail: 'Field-effect transistor modulated purely by gate voltage; workhorse of modern computing and power electronics.' },
        { term: 'Operational Amplifier', detail: 'High-gain differential amplifier using negative feedback to realize stable linear gain and filtering.' },
      ] },
      { id: 'mixed-signal', title: 'Switching Power and Parasitics', paragraphs: [
        'High-frequency buck/boost converters switch MOSFETs cleanly between on and off, hitting >95% efficiency compared to hot linear regulators. At GHz speeds, copper PCB traces behave as transmission lines requiring impedance control and tight ground return paths.'
      ], keyPoints: [
        { term: 'p–n Junction', detail: 'Interface between hole-rich and electron-rich semiconductor regions producing rectification and LEDs.' },
        { term: 'Negative Feedback Gain', detail: 'Stabilizing high open-loop gain into repeatable resistor-ratio accuracy independent of transistor drift.' },
      ] },
      { id: 'elec-compare', title: 'Digital Noise Margins', paragraphs: [
        'Binary CMOS rails restore sharp logic highs and lows at every gate, preventing analog noise from accumulating across deep logic chains.'
      ], comparison: { heading: 'Foundational Active Parts', columns: ['Component', 'Primary Action', 'Signature Use'], rows: [['Diode', 'One-way current valve', 'Rectifiers, reverse-polarity guard'], ['MOSFET', 'Voltage-controlled switch', 'CMOS logic, power PWM'], ['Op-Amp', 'Differential voltage gain', 'Sensor conditioning, filters']] } },
    ],
    thinkers: [
      { name: 'Mohamed Atalla & Dawon Kahng', years: '1924–2009 / 1931–1992', contribution: 'Fabricated the first practical MOSFET transistor at Bell Labs (1959).' },
      { name: 'Harold Black', years: '1898–1983', contribution: 'Invented negative-feedback amplification stabilizing transatlantic telephone repeaters.' },
    ],
    coreTerms: ['MOSFET', 'Operational Amplifier', 'p–n Junction', 'Negative Feedback Gain', 'Buck Converter', 'Impedance Matching'],
    takeaways: ['Negative feedback turns unruly high-gain amplifiers into exact predictable analog blocks.', 'Switching power converters preserve >95% efficiency by minimizing simultaneous voltage and current.', 'CMOS MOSFETs consume tiny static power—firing energy only while flipping states.'],
  },
];
