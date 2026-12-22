import type { Chapter } from '../types';

export const ENGINEERING_CHAPTERS_PART_2: Chapter[] = [
  {
    id: 'eng-07', number: '07', slug: 'signals-systems-dsp', part: 'Electrical & Signals', domain: 'Signal Processing',
    title: 'Signals, Systems & Digital Signal Processing',
    subtitle: 'LTI convolution, Laplace/Z-transforms, Bode plots, Nyquist–Shannon sampling, and FIR/IIR filters.',
    summary: 'Analyzing, filtering, and digitizing physical waveforms without losing essential information.',
    readTime: '7 min read', relatedModel: 'rc-filter',
    sections: [
      { id: 'lti-nyquist', title: 'LTI Systems, Frequency Response, and Nyquist Sampling', paragraphs: [
        'Linear Time-Invariant (LTI) systems are completely characterized by their *impulse response* $h(t)$ in time or *transfer function* $H(s)$ in frequency—plotted logarithmically on Bode magnitude/phase charts. Digitizing analog audio or radar obeys the *Nyquist–Shannon sampling theorem*: sample strictly above twice the highest frequency ($f_s > 2B$) or high tones fold backward irreversibly as *aliasing*.'
      ], principle: { label: 'Nyquist Rate & First-Order RC Cutoff', statement: '$$f_s > 2\\,f_{\\max}, \\qquad f_c = \\frac{1}{2\\pi RC}$$' }, keyPoints: [
        { term: 'Signal Processing', detail: 'Filtering, decomposing, compressing, and extracting meaning from analog and discrete-time waveforms.' },
        { term: 'Aliasing', detail: 'Distortion where undersampled high-frequency energy disguises itself as false lower frequencies.' },
      ] },
      { id: 'filters-dsp', title: 'Anti-Aliasing and Digital Filters', paragraphs: [
        'Analog anti-aliasing low-pass filters shave off frequencies above $f_s/2$ *before* ADC conversion. Inside DSPs, FIR filters guarantee stability and linear phase, while recursive IIR filters hit sharper roll-offs with far fewer multiplies.'
      ], keyPoints: [
        { term: 'Bode Plot', detail: 'Log-frequency plot of transfer magnitude (dB) and phase shift (degrees) revealing roll-off and stability margins.' },
        { term: 'Transfer Function', detail: 'Laplace-domain ratio $H(s) = Y(s)/X(s)$ summarizing an LTI system’s full input–output behavior.' },
      ] },
      { id: 'fft-role', title: 'The Fast Fourier Transform', paragraphs: [
        'O(N log N) FFT algorithms enable real-time spectral analyzers, OFDM Wi-Fi, radar pulse compression, and medical ultrasound.'
      ], comparison: { heading: 'FIR vs. IIR Digital Filters', columns: ['Property', 'FIR (Non-Recursive)', 'IIR (Recursive)'], rows: [['Stability', 'Always stable', 'Must keep poles inside unit circle'], ['Phase', 'Exact linear phase easy', 'Nonlinear phase'], ['Compute cost', 'Higher order needed', 'Compact for sharp cutoffs']] } },
    ],
    thinkers: [
      { name: 'Harry Nyquist', years: '1889–1976', contribution: 'Defined sampling and stability criteria uniting communications and feedback control.' },
      { name: 'James Cooley & John Tukey', years: '1926–2016 / 1915–2000', contribution: 'Popularized the $O(N\\log N)$ FFT algorithm powering modern DSP.' },
    ],
    coreTerms: ['Signal Processing', 'Aliasing', 'Bode Plot', 'Transfer Function', 'Nyquist Rate', 'FIR Filter'],
    takeaways: ['Sampling below twice signal bandwidth permanently corrupts data via aliasing.', 'Every first-order RC stage rolls off cleanly at −20 dB per decade above $f_c$.', 'FIR filters trade extra computation for guaranteed stability and linear phase.'],
  },
  {
    id: 'eng-08', number: '08', slug: 'power-systems-electromechanics-telecom', part: 'Electrical & Signals', domain: 'Power & Telecom',
    title: 'Power Systems, Electromechanics & Telecommunications',
    subtitle: 'Three-phase grids, transformers, motors, grid frequency balance, antennas, and modulation.',
    summary: 'Delivering megawatts safely across continents and megabits wirelessly across noisy air.',
    readTime: '6 min read',
    sections: [
      { id: 'ac-grid', title: 'High-Voltage Transmission and Three-Phase Grids', paragraphs: [
        'Ohmic wire loss scales as $I^2 R$. Stepping voltage up 100× via AC transformers slashes current 100×—dropping resistive line heat by **10,000×**. Continental grids synchronize three-phase AC (50 or 60 Hz) continuously so generation matches demand second-by-second; inverter-based solar and batteries now supply synthetic inertia alongside spinning turbines.'
      ], keyPoints: [
        { term: 'Transformer', detail: 'Coupled magnetic coils stepping AC voltage up or down by turns ratio ($V_2/V_1 = N_2/N_1$).' },
        { term: 'Three-Phase Power', detail: 'Three $120^\\circ$-offset AC lines delivering smooth constant torque and lower conductor mass.' },
      ] },
      { id: 'wireless-telecom', title: 'Modulation, Link Budgets, and Fiber Optics', paragraphs: [
        'Wireless links ride carrier waves using phase/amplitude constellations (QAM) and multi-antenna beamforming (MIMO), bounded by free-space path loss ($\\propto 1/d^2$) and Shannon capacity $C = B\\log_2(1+\\text{SNR})$.'
      ], keyPoints: [
        { term: 'Link Budget', detail: 'Accounting of transmit power, antenna gain, path loss, and noise floor determining viable range.' },
        { term: 'Power Factor', detail: 'Ratio of real working power to apparent volt-ampere power ($\\cos\\phi$) degraded by reactive loads.' },
      ] },
      { id: 'hvdc', title: 'HVDC Long-Haul Links', paragraphs: [
        'Beyond ~600 km overhead or ~50 km subsea, High-Voltage DC eliminates cable charging losses and joins asynchronous regional grids.'
      ], comparison: { heading: 'Transmission Choices', columns: ['Link Type', 'Best Distance', 'Key Advantage'], rows: [['Three-phase AC', 'Local to ~500 km', 'Simple transformer stepping'], ['HVDC', 'Subsea / >600 km', 'Low loss, no reactive skin current'], ['Single-mode fiber', 'Global backbones', 'Terabit capacity, tiny attenuation']] } },
    ],
    thinkers: [
      { name: 'Nikola Tesla', years: '1856–1943', contribution: 'Pioneered polyphase AC induction motors and long-distance power distribution.' },
      { name: 'Charles Kao', years: '1933–2018', contribution: 'Proved ultra-pure silica glass could carry optical signals tens of kilometers (fiber optics).' },
    ],
    coreTerms: ['Transformer', 'Three-Phase Power', 'Link Budget', 'Power Factor', 'HVDC', 'QAM Modulation'],
    takeaways: ['Stepping up transmission voltage cuts resistive line losses with the square of voltage.', 'Three-phase power gives electric motors smooth constant torque with minimal copper.', 'Grid frequency stays locked at 50/60 Hz only when instant supply equals instant load.'],
  },
  {
    id: 'eng-09', number: '09', slug: 'structural-geotechnical-civil', part: 'Civil, Chem & Bio', domain: 'Civil & Structural',
    title: 'Structural, Geotechnical & Civil Infrastructure',
    subtitle: 'Trusses, reinforced concrete, beam bending, soil bearing capacity, dams, and seismic base isolation.',
    summary: 'Designing bridges, towers, foundations, and water infrastructure built to stand for centuries.',
    readTime: '7 min read', relatedModel: 'beam-bending',
    sections: [
      { id: 'beams-concrete', title: 'Bending Moments and Reinforced Concrete', paragraphs: [
        'Gravity bends floor slabs and bridge decks: putting top fibers in compression and bottom fibers in tension. Concrete crushes easily under compression yet cracks under weak tension—so embedding steel rebar precisely inside tensile zones creates synergistic *reinforced concrete*. Prestressed cables squeeze concrete ahead of service loads to eliminate cracking altogether.'
      ], keyPoints: [
        { term: 'Reinforced Concrete', detail: 'Composite pairing compression-strong concrete with tension-strong steel rebar.' },
        { term: 'Bending Moment', detail: 'Internal twisting couple ($M = \\sigma I / y$) determining peak tensile and compressive flange stress.' },
      ] },
      { id: 'geotech-seismic', title: 'Soil Mechanics and Seismic Base Isolation', paragraphs: [
        'Foundations transfer entire skyscraper weights into bedrock or friction piles; waterlogged sandy soils can *liquefy* during earthquakes, losing shear strength instantly. Modern seismic design relies on ductile yielding joints and elastomeric base isolators decoupling buildings from ground shaking.'
      ], keyPoints: [
        { term: 'Soil Liquefaction', detail: 'Sudden loss of saturated granular soil bearing strength caused by earthquake pore-pressure buildup.' },
        { term: 'Base Isolation', detail: 'Flexible foundation bearings shifting building period away from dominant seismic ground waves.' },
      ] },
      { id: 'civic-lifelines', title: 'Lifeline Infrastructure', paragraphs: [
        'Clean potable water filtration, gravity sewers, flood levees, and durable roadways account for the largest lifespan gains in modern urban history.'
      ], comparison: { heading: 'Long-Span Structural Forms', columns: ['Form', 'Primary Internal Force', 'Typical Span Use'], rows: [['Beam / Girder', 'Bending & shear', 'Short highway overpasses'], ['Arch', 'Pure compression', 'Canyons, stone bridges'], ['Suspension / Cable-stayed', 'Pure tension cables', 'Major strait crossings (>1 km)']] } },
    ],
    thinkers: [
      { name: 'Karl von Terzaghi', years: '1883–1963', contribution: 'Founded soil mechanics via the principle of effective stress in porous earth.' },
      { name: 'Fazlur Rahman Khan', years: '1929–1982', contribution: 'Invented tubular structural systems enabling supertall modern skyscrapers.' },
    ],
    coreTerms: ['Reinforced Concrete', 'Bending Moment', 'Soil Liquefaction', 'Base Isolation', 'Effective Stress', 'Truss'],
    takeaways: ['Steel resists tension where concrete fails, turning brittle stone into durable skyscrapers.', 'Doubling beam span multiplies bending deflection dramatically if depth stays fixed.', 'Good foundations and ductile frames keep buildings standing safely across major quakes.'],
  },
  {
    id: 'eng-10', number: '10', slug: 'chemical-process-materials-eng', part: 'Civil, Chem & Bio', domain: 'Chemical & Materials',
    title: 'Chemical Process, Reactors & Materials Engineering',
    subtitle: 'Mass/energy balances, PFR vs. CSTR reactors, distillation, alloys, phase diagrams, and composites.',
    summary: 'Scaling bench chemistry safely to kiloton plants and engineering microstructures on demand.',
    readTime: '6 min read',
    sections: [
      { id: 'process-eng', title: 'Process Reactors and Unit Operations', paragraphs: [
        'Chemical engineers turn flask recipes into continuous plants using steady *mass and energy balances*. Continuous Stirred-Tank Reactors (CSTR) mix uniformly for tight temperature control; Plug-Flow Reactors (PFR) march reactants down tubes achieving higher conversion per volume. Separation columns (distillation, membranes, adsorption) routinely dominate total energy cost.'
      ], keyPoints: [
        { term: 'Unit Operation', detail: 'Modular industrial step (distillation, filtration, heat exchange, drying) combined into chemical plants.' },
        { term: 'Distillation', detail: 'Thermal separation exploiting boiling-point volatility differences across stacked equilibrium trays.' },
      ] },
      { id: 'materials-micro', title: 'Alloy Microstructure and Composites', paragraphs: [
        'Heating and quenching steel traps metastable martensite crystals, transforming soft iron into razor-hard blades or tough structural plate. *Fiber-reinforced composites* embed stiff carbon fibers inside light polymer epoxy, delivering dramatic strength-to-weight ratios.'
      ], keyPoints: [
        { term: 'Phase Diagram', detail: 'Equilibrium map of temperature and composition guiding steel tempering and alloy casting.' },
        { term: 'Composite Material', detail: 'Engineered blend of distinct reinforcement fibers and matrix binder beating either component alone.' },
      ] },
      { id: 'process-safety', title: 'Inherently Safer Design', paragraphs: [
        'Reducing inventory of volatile intermediates, running at lower pressures, and substituting benign solvents prevents catastrophic runaway accidents at the root.'
      ], comparison: { heading: 'Ideal Reactor Types', columns: ['Reactor', 'Mixing State', 'Best Use'], rows: [['Batch', 'Well-mixed over time', 'Small-volume pharmaceuticals'], ['CSTR', 'Uniform steady state', 'Exothermic temperature control'], ['PFR', 'No axial back-mixing', 'High-conversion bulk output']] } },
    ],
    thinkers: [
      { name: 'Warren K. Lewis', years: '1882–1975', contribution: 'Shaped modern chemical engineering around unit operations and mass/heat balances.' },
      { name: 'William Hume-Rothery', years: '1899–1968', contribution: 'Defined rules governing solid solubility and alloy formation in metals.' },
    ],
    coreTerms: ['Unit Operation', 'Distillation', 'Phase Diagram', 'Composite Material', 'CSTR', 'Inherently Safer Design'],
    takeaways: ['Separation unit operations often consume more plant energy than the reactor itself.', 'Metal strength hinges as much on crystal heat-treatment history as chemical formula.', 'Composites pair tensile fibers with load-transferring epoxy matrices for light airframes.'],
  },
  {
    id: 'eng-11', number: '11', slug: 'biomedical-engineering-biomechanics', part: 'Civil, Chem & Bio', domain: 'Biomedical',
    title: 'Biomedical Engineering, Biomechanics & Imaging',
    subtitle: 'Implants, biocompatibility, prosthetics, biomechanics, ECG, CT, MRI, and ultrasound imaging.',
    summary: 'Engineering devices that survive inside living tissue and see inside human bodies non-invasively.',
    readTime: '6 min read',
    sections: [
      { id: 'biomechanics-implants', title: 'Biocompatibility and Orthopedic Biomechanics', paragraphs: [
        'Implanted hardware faces corrosive saltwater, relentless fatigue, and immune rejection. Titanium alloys form inert passivating oxide films encouraging direct bone *osseointegration*, while compliant joint bearings match native cartilage friction.'
      ], keyPoints: [
        { term: 'Biocompatibility', detail: 'Ability of a material to function inside living tissue without provoking toxic or severe immune response.' },
        { term: 'Osseointegration', detail: 'Direct structural anchoring of living bone onto titanium implant surfaces.' },
      ] },
      { id: 'imaging-modalities', title: 'Medical Imaging Physics', paragraphs: [
        'Each clinical scanner probes a distinct physical contrast: *X-ray/CT* maps electron-density attenuation (fast bone/trauma); *MRI* maps hydrogen nuclear spin relaxation inside strong magnets (zero ionizing dose, crisp soft tissue); *ultrasound* measures acoustic impedance echoes in real time.'
      ], keyPoints: [
        { term: 'Computed Tomography', detail: 'Reconstructing 3D internal X-ray attenuation slices via inverse Radon transform mathematics.' },
        { term: 'Magnetic Resonance Imaging', detail: 'Non-ionizing soft-tissue tomography exciting proton spins inside strong gradient magnets.' },
      ] },
      { id: 'bio-devices', title: 'Biosensors and Closed-Loop Care', paragraphs: [
        'Continuous glucose monitors paired with automated insulin pumps turn classic feedback control directly into artificial-pancreas therapy.'
      ], comparison: { heading: 'Major Imaging Modalities', columns: ['Modality', 'Physical Contrast', 'Ionizing Radiation?'], rows: [['X-ray / CT', 'Electron density', 'Yes (controlled dose)'], ['MRI', 'Proton spin relaxation', 'No'], ['Ultrasound', 'Acoustic echo impedance', 'No']] } },
    ],
    thinkers: [
      { name: 'Godfrey Hounsfield & Allan Cormack', years: '1919–2004 / 1924–1998', contribution: 'Developed computed tomography (CT) cross-sectional imaging.' },
      { name: 'Paul Lauterbur & Peter Mansfield', years: '1929–2007 / 1933–2017', contribution: 'Turned NMR into magnetic gradient spatial MRI imaging.' },
    ],
    coreTerms: ['Biocompatibility', 'Osseointegration', 'Computed Tomography', 'Magnetic Resonance Imaging', 'Biosensor', 'Pacemaker'],
    takeaways: ['No single scanner wins everywhere: CT excels at fast bone/trauma, MRI at soft tissue, ultrasound at bedside motion.', 'Titanium succeeds inside bone because of its stable self-healing oxide surface.', 'Regulatory verification and human-factors safety are as crucial as device physics.'],
  },
  {
    id: 'eng-12', number: '12', slug: 'robotics-mechatronics-control', part: 'Civil, Chem & Bio', domain: 'Robotics & Control',
    title: 'Robotics, Mechatronics & Feedback Control Systems',
    subtitle: 'Kinematics, PID control, state estimation, Kalman filtering, SLAM, actuators, and autonomy.',
    summary: 'Connecting sensors, estimators, actuators, and closed-loop laws so machines act reliably in messy worlds.',
    readTime: '7 min read', relatedModel: 'pid-robot',
    sections: [
      { id: 'kinematics-actuators', title: 'Forward/Inverse Kinematics and Actuators', paragraphs: [
        'Forward kinematics maps joint angles directly to end-effector pose; *inverse kinematics* solves the reverse nonlinear geometry guiding grippers to chosen targets $(x, y, z)$. Brushless motors paired with high-ratio gearboxes, hydraulics, or quasi-direct drives trade peak force, speed, and back-drivable compliance.'
      ], keyPoints: [
        { term: 'Inverse Kinematics', detail: 'Solving required actuator joint angles that place a robot tool tip at a desired spatial pose.' },
        { term: 'PID Control', detail: 'Closed-loop feedback combining proportional error, accumulated integral, and derivative damping.' },
      ] },
      { id: 'estimation-slam', title: 'State Estimation, Kalman Filters, and SLAM', paragraphs: [
        'Real sensors are noisy and delayed. The *Kalman filter* fuses uncertain physics motion predictions with noisy measurements optimally in real time. Mobile robots map unknown buildings while tracking their own pose simultaneously via *SLAM* (Simultaneous Localization and Mapping).'
      ], keyPoints: [
        { term: 'Kalman Filter', detail: 'Recursive Bayesian estimator optimally blending dynamic predictions with noisy sensor streams.' },
        { term: 'SLAM', detail: 'Jointly building a spatial map of an unfamiliar environment while tracking robot pose inside it.' },
      ] },
      { id: 'safety-robotics', title: 'Robustness and Safe Autonomy', paragraphs: [
        'Classical industrial arms operate inside fenced cages for repeatable millimeter speed; modern collaborative robots add torque sensing and formal safety envelopes to share workspaces safely.'
      ], comparison: { heading: 'Core Autonomy Stack', columns: ['Layer', 'Question Answered', 'Key Method'], rows: [['Perception', 'What is around me?', 'LiDAR, cameras, IMU'], ['Localization', 'Where am I?', 'Kalman filter, SLAM'], ['Planning & Control', 'How do I move safely?', 'MPC, inverse kinematics, PID']] } },
    ],
    thinkers: [
      { name: 'Rudolf E. Kálmán', years: '1930–2016', contribution: 'Created the recursive optimal filter guiding Apollo navigation and modern robotics.' },
      { name: 'George Devol & Joseph Engelberger', years: '1912–2011 / 1925–2015', contribution: 'Built and deployed Unimate, the first programmable industrial robot arm (1961).' },
    ],
    coreTerms: ['Inverse Kinematics', 'PID Control', 'Kalman Filter', 'SLAM', 'End Effector', 'Actuator'],
    takeaways: ['Closed-loop feedback turns imperfect actuators and noisy environments into reliable motion.', 'The Kalman filter balances trust between motion models and incoming sensor readings dynamically.', 'Inverse kinematics lets planners command workspace targets instead of raw joint angles.'],
  },
];
