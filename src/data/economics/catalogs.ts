import type { ReferenceCatalog } from '../types';

export const ECONOMICS_CATALOGS: ReferenceCatalog[] = [
  {
    id: 'identities',
    label: 'Core Equations',
    layout: 'accordion',
    groups: ['Micro', 'Macro'],
    entries: [
      { id: 'ei-elas', name: 'Price Elasticity', group: 'Micro', summary: 'Responsiveness of quantity demanded to a price change.', fields: [{ label: 'Formula', value: '$\\varepsilon_d = \\%\\Delta Q / \\%\\Delta P$' }, { label: 'Rule', value: 'Inelastic goods bear higher tax incidence.' }], relatedChapter: '02' },
      { id: 'ei-opt', name: 'Firm Profit Rule', group: 'Micro', summary: 'Marginal output stops when incremental revenue equals cost.', fields: [{ label: 'Formula', value: '$\\text{MR} = \\text{MC}$' }, { label: 'Competitive', value: 'Reduces cleanly to $P = \\text{MC}$.' }], relatedChapter: '03' },
      { id: 'ei-gdp', name: 'Expenditure GDP Identity', group: 'Macro', summary: 'Total final domestic production decomposed by buyer.', fields: [{ label: 'Formula', value: '$Y = C + I + G + (X - M)$' }], relatedChapter: '07' },
      { id: 'ei-fisher', name: 'Fisher Real Rate Equation', group: 'Macro', summary: 'Connects nominal rate, real return, and expected inflation.', fields: [{ label: 'Approx', value: '$r \\approx i - \\pi^e$' }], relatedChapter: '08' },
      { id: 'ei-debt', name: 'Debt Ratio Dynamics', group: 'Macro', summary: 'Evolution of sovereign debt relative to annual GDP.', fields: [{ label: 'Formula', value: '$\\Delta d \\approx (r - g)\\,d - s_{\\text{primary}}$' }], relatedChapter: '09' },
    ],
  },
  {
    id: 'failures',
    label: 'Market Failures',
    layout: 'grid',
    groups: ['Structure', 'Information'],
    entries: [
      { id: 'ef-mono', name: 'Monopoly Pricing', group: 'Structure', summary: 'Restricted quantity raises price strictly above marginal cost.', fields: [{ label: 'Fix', value: 'Antitrust, contestability.' }], relatedChapter: '04' },
      { id: 'ef-ext', name: 'Negative Externality', group: 'Structure', summary: 'Unpriced pollution or congestion dumped onto third parties.', fields: [{ label: 'Fix', value: 'Pigouvian tax / permits.' }], relatedChapter: '04' },
      { id: 'ef-pub', name: 'Public Goods', group: 'Structure', summary: 'Non-excludable, non-rival services starved by free riders.', fields: [{ label: 'Fix', value: 'Collective funding.' }], relatedChapter: '04' },
      { id: 'ef-adv', name: 'Adverse Selection', group: 'Information', summary: 'Hidden high-risk types drive safe types out of markets.', fields: [{ label: 'Fix', value: 'Screening, broad pools.' }], relatedChapter: '06' },
      { id: 'ef-mh', name: 'Moral Hazard', group: 'Information', summary: 'Insulated parties take excess risk after signing contracts.', fields: [{ label: 'Fix', value: 'Deductibles, co-insurance.' }], relatedChapter: '06' },
      { id: 'ef-pa', name: 'Principal–Agent Gap', group: 'Information', summary: 'Delegates chase personal incentives over owner value.', fields: [{ label: 'Fix', value: 'Long-term equity, audits.' }], relatedChapter: '06' },
    ],
  },
  {
    id: 'causal',
    label: 'Causal Designs',
    layout: 'grid',
    groups: ['Experimental', 'Quasi-Experimental'],
    entries: [
      { id: 'ec-rct', name: 'Field RCT', group: 'Experimental', summary: 'Randomization breaks selection bias cleanly.', fields: [{ label: 'Use', value: 'Development & policy.' }], relatedChapter: '12' },
      { id: 'ec-did', name: 'Difference-in-Differences', group: 'Quasi-Experimental', summary: 'Tracks relative pre/post shift between treated & control.', fields: [{ label: 'Need', value: 'Parallel trends.' }], relatedChapter: '11' },
      { id: 'ec-rdd', name: 'Regression Discontinuity', group: 'Quasi-Experimental', summary: 'Exploits sharp administrative cutoff scores.', fields: [{ label: 'Need', value: 'No score gaming.' }], relatedChapter: '11' },
      { id: 'ec-iv', name: 'Instrumental Variables', group: 'Quasi-Experimental', summary: 'External nudge isolates exogenous treatment variation.', fields: [{ label: 'Need', value: 'Exclusion restriction.' }], relatedChapter: '11' },
      { id: 'ec-gini', name: 'Gini & Lorenz', group: 'Quasi-Experimental', summary: 'Compact cumulative income concentration diagnostic.', fields: [{ label: 'Range', value: '0 (equal) to 1.' }], relatedChapter: '12' },
      { id: 'ec-nudge', name: 'Default Nudge', group: 'Experimental', summary: 'Opt-out framing lifts participation without coercion.', fields: [{ label: 'Example', value: 'Auto-enroll savings.' }], relatedChapter: '12' },
    ],
  },
];
