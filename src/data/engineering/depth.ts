import type { ChapterDepthMap } from '../depthHelper';

export const ENGINEERING_DEPTH: ChapterDepthMap = {
  'eng-01': {
    0: [
      'Every engineered artifact balances competing physical constraints—mass, cost, stiffness, reliability, thermal margin, and manufacturability—against explicit quantitative requirements. Factor of safety ($\\text{FoS} = \\sigma_{\\text{failure}} / \\sigma_{\\text{allowable}}$) absorbs irreducible uncertainties in material scatter, unmodeled peak loads, corrosion, and human misuse.',
    ],
    1: [
      'Failure Mode and Effects Analysis (FMEA) traces every plausible fault backward to root cause and scores severity, occurrence, and detectability before hardware is cut. Tight geometric tolerances drive fabrication costs nonlinearly, so disciplined engineers apply precision strictly to critical mating interfaces rather than whole assemblies.',
    ],
  },
  'eng-02': {
    0: [
      'Normal stress ($\\sigma = F/A$) and shear stress ($\\tau = V/A$) normalize internal forces by cross-sectional area so designs scale across materials independently of geometry. Within the elastic region, Hooke’s law ($\\sigma = E\\varepsilon$) links stress linearly to strain via Young’s modulus $E$, quantifying stiffness separately from ultimate strength.',
    ],
    1: [
      'Ductile metals yield plastically and absorb warning energy before snapping, whereas brittle ceramics fracture abruptly from microscopic surface flaws modeled by fracture mechanics ($K_{IC}$). Under cyclic loads, fatigue initiates cracks far below static yield strength—making stress-concentration fillets and surface finishes essential in rotating shafts and airframes.',
    ],
  },
  'eng-03': {
    0: [
      'Rigid-body dynamics relates net force and torque to linear and angular acceleration, while gear trains trade speed inversely against torque at nearly constant mechanical power ($P = \\tau \\omega$). Bearing selection balances radial vs. axial loads, rolling friction, lubrication regimes, and target fatigue life ($L_{10}$).',
    ],
    1: [
      'Every elastic structure exhibits natural resonant frequencies determined by stiffness-to-mass ratio ($\\omega_n = \\sqrt{k/m}$). Operating rotating machinery near a resonant mode amplifies displacement violently unless shifted out of band, passively damped, or decoupled via compliant isolation mounts tuned well below forcing frequency.',
    ],
  },
  'eng-04': {
    0: [
      'Power plants and jet engines convert heat into shaft work along closed thermodynamic cycles (Rankine steam, Brayton gas turbine, Otto/Diesel internal combustion), all bounded by the Carnot ceiling ($\\eta_{\\max} = 1 - T_c / T_h$). Higher turbine inlet temperatures lift efficiency directly, pushing metallurgy toward single-crystal superalloys and ceramic thermal coatings.',
    ],
    1: [
      'Heat transfer stacks conduction ($R = L/kA$), convection ($R = 1/hA$), and radiation in thermal-resistance networks analogous to electrical resistors. Meanwhile, internal pipe flow pays frictional head loss scaling with velocity squared (Darcy–Weisbach), dictating pump power and optimal pipe diameters balancing capital vs. lifetime pumping energy.',
    ],
  },
  'eng-05': {
    0: [
      'Aerodynamic lift derives from pressure differences created by circulation and downward deflection of incoming airflow (Newtonian reaction + Bernoulli acceleration). Drag decomposes into parasitic skin friction (rising with speed squared) and induced drag from wingtip vortices (dropping with speed squared)—giving every aircraft a distinct minimum-drag airspeed and high-aspect-ratio glider advantage.',
    ],
    1: [
      'Space propulsion is dominated by the Tsiolkovsky rocket equation ($\\Delta v = v_e \\ln(m_0/m_f)$): because propellant itself must be accelerated before burning, required mass grows exponentially with mission $\\Delta v$. Staging sheds dead tank mass mid-ascent, dramatically unlocking orbital insertion with chemical exhaust velocities.',
    ],
  },
  'eng-06': {
    0: [
      'Modern electronics rests on doped silicon junctions: diodes rectify current unidirectionally, MOSFETs act as voltage-controlled switches with negligible steady-state gate current, and high-gain operational amplifiers stabilize analog gain, summing, and filtering through negative feedback.',
    ],
    1: [
      'At high switching speeds, PCB traces cease acting as ideal shorts and behave as transmission lines possessing parasitic inductance, capacitance, and crosstalk. CMOS digital logic achieves immense noise immunity and ultra-low static power by drawing current chiefly during $0 \\leftrightarrow 1$ transitions—driving dynamic power proportional to $C V^2 f$.',
    ],
  },
  'eng-07': {
    0: [
      'Linear time-invariant (LTI) systems obey superposition, letting engineers characterize any complicated input purely through its impulse response (time domain) or Bode magnitude/phase frequency response (Laplace/Fourier domain). The Nyquist–Shannon theorem dictates sampling strictly above twice the highest signal frequency ($f_s > 2 f_{\\max}$) to prevent irreversible high-frequency aliasing.',
    ],
    1: [
      'Analog anti-aliasing filters strip out-of-band energy before digitization because no post-processing algorithm can separate folded aliases afterward. The Fast Fourier Transform (FFT) drops discrete spectral computation from $O(N^2)$ to $O(N \\log N)$, unlocking real-time radar, audio compression, wireless OFDM, and medical imaging.',
    ],
  },
  'eng-08': {
    0: [
      'Because ohmic line losses scale as $I^2 R$, grids step voltages up by transformers to hundreds of kilovolts for long-distance transmission, cutting current—and heat loss—dramatically while maintaining power ($P = VI$). Balanced three-phase AC delivers constant instantaneous power with smaller conductors and naturally produces rotating magnetic fields in industrial induction motors.',
    ],
    1: [
      'Telecommunications encodes baseband information onto high-frequency electromagnetic carriers via amplitude, frequency, or phase modulation (QAM), trading spectral efficiency against signal-to-noise robustness along the Shannon–Hartley ceiling. Optical fibers exploit total internal reflection inside ultra-pure glass to carry terabits per second across oceans with minuscule attenuation.',
    ],
  },
  'eng-09': {
    0: [
      'Concrete excels in compression yet cracks rapidly under tension; embedding steel rebar precisely along tensile zones creates reinforced concrete combining economical compressive mass with ductile tensile capacity. Prestressed tendons take this further by pre-compressing concrete before service loads ever arrive, enabling longer slender bridges with minimal cracking.',
    ],
    1: [
      'Every superstructure rests on soil whose bearing capacity and settlement depend on effective stress—total overburden minus pore-water pressure. During earthquakes, liquefaction occurs when cyclic shaking spikes pore pressure in saturated sands, erasing grain-to-grain friction; deep piles and flexible seismic base isolators decouple buildings from destructive ground motion.',
    ],
  },
  'eng-10': {
    0: [
      'Chemical plants link unit operations—reactors, distillation columns, heat exchangers, membranes—under rigorous steady-state mass and energy balances. Continuous stirred-tank reactors (CSTR) mix contents uniformly for safe thermal control, whereas plug-flow reactors (PFR) march reactants sequentially without back-mixing, boosting conversion per unit volume for positive-order kinetics.',
    ],
    1: [
      'Materials performance stems from hierarchical microstructure—grain boundaries, precipitates, dislocations, and phase interfaces controlled through heat treatment and alloying. Inherently safer design minimizes hazards by substituting benign solvents, cutting inventory volumes, and designing passive relief rather than relying purely on active alarms.',
    ],
  },
  'eng-11': {
    0: [
      'Biomedical implants confront a hostile, salty, enzyme-rich immune environment while cycling millions of times under body weight. Orthopedic prostheses must balance biocompatibility (titanium oxide passivation or inert polymers) against stiffness matching: overly rigid metal stems trigger stress shielding, causing surrounding living bone to resorb.',
    ],
    1: [
      'Each imaging modality exploits distinct physics and risk trade-offs: X-ray/CT measures tissue electron attenuation with ionizing radiation, MRI aligns hydrogen nuclear spins in superconducting magnets for soft-tissue contrast without radiation, and ultrasound tracks acoustic impedance reflections in real time for bedside hemodynamics and obstetrics.',
    ],
  },
  'eng-12': {
    0: [
      'Forward kinematics maps joint angles unambiguously to end-effector pose via chained transformation matrices, whereas inverse kinematics solves the reverse—often yielding multiple valid elbow configurations or singular blind spots where joints lose mobility. High-torque-density electric motors paired with harmonic drives or compliant actuators turn digital commands into crisp motion.',
    ],
    1: [
      'Real robots perceive noisy, drifting worlds through sensor fusion: Kalman filters optimally combine fast inertial predictions with intermittent GPS, LiDAR, or vision corrections weighted by uncertainty covariance. Simultaneous Localization and Mapping (SLAM) tracks pose while building environmental maps recursively, enforcing loop closures to cancel cumulative drift.',
    ],
  },
};
