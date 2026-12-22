import type { ReferenceCatalog } from '../types';

export const BUSINESS_CATALOGS: ReferenceCatalog[] = [
  {
    id: 'metrics',
    label: 'Core Financial Ratios',
    layout: 'accordion',
    groups: ['Profitability & Efficiency', 'Liquidity & Solvency'],
    entries: [
      { id: 'bm-gm', name: 'Gross Margin', group: 'Profitability & Efficiency', summary: '(Revenue − COGS) / Revenue measuring core production spread.', fields: [{ label: 'Use', value: 'Unit pricing & scale gauge.' }], relatedChapter: '03' },
      { id: 'bm-roic', name: 'ROIC', group: 'Profitability & Efficiency', summary: 'After-tax operating profit divided by invested debt and equity.', fields: [{ label: 'Rule', value: 'Value grows when ROIC > WACC.' }], relatedChapter: '06' },
      { id: 'bm-ltvcac', name: 'LTV : CAC', group: 'Profitability & Efficiency', summary: 'Lifetime customer gross margin divided by acquisition spend.', fields: [{ label: 'Benchmark', value: 'Typically ≥ 3 : 1.' }], relatedChapter: '03' },
      { id: 'bm-curr', name: 'Current Ratio', group: 'Liquidity & Solvency', summary: 'Current assets divided by short-term liabilities due in one year.', fields: [{ label: 'Purpose', value: 'Near-term cash cushion.' }], relatedChapter: '02' },
      { id: 'bm-ndeb', name: 'Net Debt / EBITDA', group: 'Liquidity & Solvency', summary: 'Years of operating cash proxy needed to pay off net debt.', fields: [{ label: 'Purpose', value: 'Leverage stress check.' }], relatedChapter: '06' },
    ],
  },
  {
    id: 'moats',
    label: 'Strategic Moats',
    layout: 'grid',
    groups: ['Demand-Side', 'Supply-Side'],
    entries: [
      { id: 'bs-net', name: 'Network Effects', group: 'Demand-Side', summary: 'Each added user raises platform utility for everyone else.', fields: [{ label: 'Examples', value: 'Marketplaces, payment rails.' }], relatedChapter: '08' },
      { id: 'bs-sw', name: 'Switching Costs', group: 'Demand-Side', summary: 'High workflow, retraining, or data-migration friction.', fields: [{ label: 'Examples', value: 'ERP systems, bank ledgers.' }], relatedChapter: '08' },
      { id: 'bs-brand', name: 'Brand Salience', group: 'Demand-Side', summary: 'Mental availability cutting search risk and raising trust.', fields: [{ label: 'Effect', value: 'Pricing power & recall.' }], relatedChapter: '10' },
      { id: 'bs-scale', name: 'Scale Economies', group: 'Supply-Side', summary: 'Fixed costs amortized across vastly higher output volume.', fields: [{ label: 'Examples', value: 'Logistics hubs, foundries.' }], relatedChapter: '08' },
      { id: 'bs-reg', name: 'Regulatory / IP', group: 'Supply-Side', summary: 'Patents, spectrum licenses, or safety permits blocking entry.', fields: [{ label: 'Risk', value: 'Expiration or rule shift.' }], relatedChapter: '08' },
      { id: 'bs-corner', name: 'Cornered Resource', group: 'Supply-Side', summary: 'Exclusive talent, mineral deposit, or proprietary dataset.', fields: [{ label: 'Check', value: 'Must stay non-substitutable.' }], relatedChapter: '08' },
    ],
  },
  {
    id: 'frameworks',
    label: 'Operating Frameworks',
    layout: 'grid',
    groups: ['Operations', 'Growth'],
    entries: [
      { id: 'bf-little', name: 'Little’s Law', group: 'Operations', summary: 'WIP = Throughput × Cycle Time governing every queue.', fields: [{ label: 'Lever', value: 'Cut WIP to speed flow.' }], relatedChapter: '11' },
      { id: 'bf-eoq', name: 'EOQ Formula', group: 'Operations', summary: 'Optimal batch balancing order fees against holding costs.', fields: [{ label: 'Scaling', value: 'Square-root of demand.' }], relatedChapter: '11' },
      { id: 'bf-toc', name: 'Theory of Constraints', group: 'Operations', summary: 'Focus improvement solely on the active system bottleneck.', fields: [{ label: 'Tool', value: 'Drum-buffer-rope.' }], relatedChapter: '11' },
      { id: 'bf-jtbd', name: 'Jobs-to-be-Done', group: 'Growth', summary: 'Diagnoses real progress buyers “hire” products to complete.', fields: [{ label: 'Lens', value: 'Beyond demographics.' }], relatedChapter: '10' },
      { id: 'bf-stp', name: 'STP Positioning', group: 'Growth', summary: 'Segment, target, and anchor one clear competitive claim.', fields: [{ label: 'Pair', value: 'Aligns with 4 Ps.' }], relatedChapter: '10' },
      { id: 'bf-bull', name: 'Bullwhip Mitigation', group: 'Growth', summary: 'Share point-of-sale data to dampen upstream swing waves.', fields: [{ label: 'Driver', value: 'Forecast lag & batching.' }], relatedChapter: '12' },
    ],
  },
];
