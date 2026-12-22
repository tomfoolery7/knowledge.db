import type { ReferenceCatalog } from '../types';
import {
  CSYS_EXTRA_ARCHETYPES,
  CSYS_EXTRA_LAWS,
  CSYS_EXTRA_MODELS,
} from './catalogsExtra';

const BASE_CSYS_CATALOGS: ReferenceCatalog[] = [
  {
    id: 'laws',
    label: 'Laws & Bounds',
    layout: 'accordion',
    groups: ['Information', 'Control & Complexity', 'Networks'],
    entries: [
      {
        id: 'l-shannon-source', name: 'Shannon Source Coding Theorem', group: 'Information',
        summary: 'Absolute lower limit on average lossless compression rate of an i.i.d. source.',
        fields: [
          { label: 'Bound', value: '$\\bar{L} \\ge H(X) = -\\sum p(x)\\log_2 p(x)$ bits/symbol.' },
          { label: 'Reachable Via', value: 'Arithmetic coding or ANS over long blocks.' },
          { label: 'Meaning', value: 'Structure equals predictability equals compressibility.' },
        ],
        relatedChapter: '01',
      },
      {
        id: 'l-shannon-hartley', name: 'Shannon–Hartley Theorem', group: 'Information',
        summary: 'Maximum reliable bit rate across a bandlimited Gaussian-noise channel.',
        fields: [
          { label: 'Formula', value: '$C = B\\log_2(1 + S/N)$ bits/sec.' },
          { label: 'Asymptote', value: 'As $B \\to \\infty$, plateaus at $S / (N_0 \\ln 2)$.' },
          { label: 'Impact', value: 'Bandwidth expansion beats raw power boosting at high SNR.' },
        ],
        relatedChapter: '02',
      },
      {
        id: 'l-dpi', name: 'Data Processing Inequality', group: 'Information',
        summary: 'Processing data along a Markov chain $X \\to Y \\to Z$ can never add information about $X$.',
        fields: [
          { label: 'Formula', value: '$I(X; Z) \\le I(X; Y)$' },
          { label: 'Implication', value: 'Feature engineering clarifies representation without creating hidden source signal.' },
          { label: 'Equality', value: 'Holds strictly when $Z$ is a sufficient statistic for $X$.' },
        ],
        relatedChapter: '03',
      },
      {
        id: 'l-kraft', name: 'Kraft’s Inequality', group: 'Information',
        summary: 'Necessary and sufficient length budget for uniquely decodable binary prefix codes.',
        fields: [
          { label: 'Formula', value: '$\\sum_i 2^{-\\ell_i} \\le 1$' },
          { label: 'Intuition', value: 'Short codewords consume exponentially large subtrees of prefix space.' },
          { label: 'Role', value: 'Enforces the $H(X)$ compression lower bound.' },
        ],
        relatedChapter: '01',
      },
      {
        id: 'l-ashby', name: 'Ashby’s Law of Requisite Variety', group: 'Control & Complexity',
        summary: 'A regulator needs at least as much response variety as the disturbances it absorbs.',
        fields: [
          { label: 'Formula', value: '$H(O) \\ge H(D) - H(R)$' },
          { label: 'Corollary', value: 'Rigid single-mode control fails inside turbulent environments.' },
          { label: 'Remedy', value: 'Either attenuate incoming variety or decentralize response variety.' },
        ],
        relatedChapter: '07',
      },
      {
        id: 'l-good-reg', name: 'Conant–Ashby Good Regulator Theorem', group: 'Control & Complexity',
        summary: 'Every effective regulator of a system must embody a structural model of that system.',
        fields: [
          { label: 'Scope', value: 'Thermostats, Kalman filters, predictive brains, adaptive organizations.' },
          { label: 'Insight', value: 'Pure reactive control lags behind delays; models anticipate.' },
          { label: 'Limit', value: 'Oversimplified models fail when regimes shift.' },
        ],
        relatedChapter: '07',
      },
      {
        id: 'l-bode', name: 'Bode Sensitivity Integral', group: 'Control & Complexity',
        summary: 'Feedback conservation law ("waterbed effect") forbidding universal disturbance cancellation.',
        fields: [
          { label: 'Formula', value: '$\\int_0^\\infty \\ln |S(j\\omega)|\\,d\\omega = 0$ (stable open-loop)' },
          { label: 'Trade-off', value: 'Suppressing error at low frequencies amplifies sensitivity elsewhere.' },
          { label: 'Lesson', value: 'Every control design chooses which frequencies matter most.' },
        ],
        relatedChapter: '08',
      },
      {
        id: 'l-goodhart', name: 'Goodhart’s Law', group: 'Control & Complexity',
        summary: 'Once a proxy metric becomes an incentivized target, agents game its gap from reality.',
        fields: [
          { label: 'Mechanism', value: 'Optimization pressure amplifies divergence between proxy and true goal.' },
          { label: 'Defense', value: 'Pair competing metrics, audit qualitatively, and rotate targets.' },
          { label: 'Analogue', value: 'Campbell’s Law in social policy.' },
        ],
        relatedChapter: '04',
      },
      {
        id: 'l-lyapunov', name: 'Lyapunov Prediction Horizon', group: 'Control & Complexity',
        summary: 'Forecast time grows only logarithmically with measurement precision inside chaos.',
        fields: [
          { label: 'Formula', value: '$t_H \\approx \\frac{1}{\\lambda}\\ln(\\Delta / |\\delta_0|)$' },
          { label: 'Example', value: 'Cutting weather sensor error $1000\\times$ buys only a few extra days.' },
          { label: 'Escape', value: 'Predict statistical attractor averages rather than pointwise trajectories.' },
        ],
        relatedChapter: '11',
      },
      {
        id: 'l-epi-thresh', name: 'Heterogeneous Epidemic Threshold', group: 'Networks',
        summary: 'Degree variance dramatically lowers the transmission threshold required for outbreaks.',
        fields: [
          { label: 'Formula', value: '$\\lambda_c = \\langle k \\rangle / \\langle k^2 \\rangle$' },
          { label: 'Cause', value: 'Hubs act simultaneously as high-exposure receivers and super-spreaders.' },
          { label: 'Control', value: 'Targeted hub vaccination slashes $\\langle k^2 \\rangle$ far faster than uniform dosing.' },
        ],
        relatedChapter: '12',
      },
    ],
  },
  {
    id: 'archetypes',
    label: 'System Archetypes',
    layout: 'grid',
    groups: ['Feedback', 'Emergence'],
    entries: [
      {
        id: 'a-fixes-fail', name: 'Fixes That Fail', group: 'Feedback',
        summary: 'Quick patch resolves the visible symptom while a delayed reinforcing loop amplifies the cause.',
        fields: [
          { label: 'Pattern', value: 'Fast $B$-loop + slow unintended $R$-loop.' },
          { label: 'Example', value: 'Over-prescription driving antibiotic resistance; highway widening inducing traffic.' },
        ],
        relatedChapter: '04',
      },
      {
        id: 'a-commons', name: 'Tragedy of the Commons', group: 'Feedback',
        summary: 'Individually rational extraction exhausts a shared depleting stock.',
        fields: [
          { label: 'Pattern', value: 'Private $R$-loop gain vs. shared delayed $B$-loop collapse.' },
          { label: 'Resolution', value: 'Polycentric governance, quotas, pricing externalities (Ostrom).' },
        ],
        relatedChapter: '04',
      },
      {
        id: 'a-bullwhip', name: 'Bullwhip Effect', group: 'Feedback',
        summary: 'Tiny retail order fluctuations snowball into giant upstream factory swings.',
        fields: [
          { label: 'Cause', value: 'Delayed balancing inventory loops + batched forecasting.' },
          { label: 'Fix', value: 'Share real-time point-of-sale data straight across tiers.' },
        ],
        relatedChapter: '04',
      },
      {
        id: 'a-limits', name: 'Limits to Growth', group: 'Feedback',
        summary: 'Compound reinforcing expansion collides with a finite carrying capacity.',
        fields: [
          { label: 'Outcome', value: 'Smooth logistic plateau (fast signal) or overshoot-and-collapse (delayed signal).' },
          { label: 'Examples', value: 'Bacterial growth, S-curve tech adoption, fishery stocks.' },
        ],
        relatedChapter: '04',
      },
      {
        id: 'a-schelling', name: 'Schelling Segregation', group: 'Emergence',
        summary: 'Mild individual neighbor preferences generate stark global spatial clustering.',
        fields: [
          { label: 'Mechanism', value: 'Local threshold dissatisfaction triggers cascading relocations.' },
          { label: 'Lesson', value: 'Macro segregation does not require extreme individual intolerance.' },
        ],
        relatedChapter: '06',
      },
      {
        id: 'a-soc', name: 'Self-Organized Criticality', group: 'Emergence',
        summary: 'Slow steady driving spontaneously parks a system at the edge of scale-free avalanches.',
        fields: [
          { label: 'Archetype', value: 'Abelian sandpile dropping grains until critical slope forms.' },
          { label: 'Examples', value: 'Earthquakes (Gutenberg–Richter), forest fires, neural avalanches.' },
        ],
        relatedChapter: '06',
      },
    ],
  },
  {
    id: 'models',
    label: 'Network & Dynamical Models',
    layout: 'grid',
    groups: ['Dynamical', 'Network'],
    entries: [
      {
        id: 'm-logistic', name: 'Logistic Map', group: 'Dynamical',
        summary: 'Minimal 1D recurrence $x_{n+1} = rx_n(1-x_n)$ traversing stability, period doubling, and chaos.',
        fields: [
          { label: 'Onset of Chaos', value: '$r_\\infty \\approx 3.56995$' },
          { label: 'Universality', value: 'Feigenbaum spacing ratio $\\delta \\approx 4.6692$.' },
        ],
        relatedChapter: '11',
      },
      {
        id: 'm-lorenz', name: 'Lorenz System', group: 'Dynamical',
        summary: '3-variable convective fluid ODE displaying the iconic butterfly strange attractor.',
        fields: [
          { label: 'Parameters', value: '$\\sigma=10, \\rho=28, \\beta=8/3$' },
          { label: 'Fractal Dim', value: 'Kaplan–Yorke / Hausdorff dimension $\\approx 2.06$.' },
        ],
        relatedChapter: '11',
      },
      {
        id: 'm-life', name: 'Conway’s Game of Life', group: 'Dynamical',
        summary: '2D cellular automaton producing gliders, oscillators, and Turing-complete logic from 4 rules.',
        fields: [
          { label: 'Rules', value: 'Birth on 3 neighbors; survive on 2 or 3 (B3/S23).' },
          { label: 'Class', value: 'Canonical example of weak emergence and Class 4 complexity.' },
        ],
        relatedChapter: '05',
      },
      {
        id: 'm-er', name: 'Erdős–Rényi $G(n, p)$', group: 'Network',
        summary: 'Null random graph placing each possible edge independently with probability $p$.',
        fields: [
          { label: 'Degrees', value: 'Binomial / Poisson; very low clustering.' },
          { label: 'Phase Shift', value: 'Giant component forms sharply at $\\langle k \\rangle = np = 1$.' },
        ],
        relatedChapter: '12',
      },
      {
        id: 'm-ws', name: 'Watts–Strogatz Small World', group: 'Network',
        summary: 'Ring lattice randomly rewired at low rate $p$ combining high clustering and tiny diameter.',
        fields: [
          { label: 'Paths', value: 'Average path length scales as $O(\\ln N)$ even at $p = 0.01$.' },
          { label: 'Match', value: 'Neural connectomes, power grids, actor/social circles.' },
        ],
        relatedChapter: '12',
      },
      {
        id: 'm-ba', name: 'Barabási–Albert Scale-Free', group: 'Network',
        summary: 'Growing network attaching new nodes proportionally to existing degree ($P(k) \\propto k^{-3}$).',
        fields: [
          { label: 'Robustness', value: 'Tolerates random failure; vulnerable to targeted hub attacks.' },
          { label: 'Nuance', value: 'Empirical networks often follow log-normal rather than pure power laws.' },
        ],
        relatedChapter: '12',
      },
    ],
  },
];

export const CSYS_CATALOGS: ReferenceCatalog[] = [
  { ...BASE_CSYS_CATALOGS[0], entries: [...BASE_CSYS_CATALOGS[0].entries, ...CSYS_EXTRA_LAWS] },
  { ...BASE_CSYS_CATALOGS[1], entries: [...BASE_CSYS_CATALOGS[1].entries, ...CSYS_EXTRA_ARCHETYPES] },
  { ...BASE_CSYS_CATALOGS[2], entries: [...BASE_CSYS_CATALOGS[2].entries, ...CSYS_EXTRA_MODELS] },
];
