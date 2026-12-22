import type { ChapterDepthMap } from '../depthHelper';

export const BUSINESS_DEPTH: ChapterDepthMap = {
  'bus-01': {
    0: [
      'Limited liability separates an investor’s personal wealth from corporate debts, slashing monitoring costs so passive shareholders can hold diversified stakes across thousands of firms without fearing total ruin from one bad venture. Corporate governance manages the resulting separation of ownership and control via boards of directors carrying dual fiduciary duties: the duty of care (informed, diligent oversight) and the duty of loyalty (subordinating personal conflicts strictly to the entity’s interests).',
    ],
    1: [
      'Agency costs sum three real frictions: monitoring expenditures by owners, bonding expenditures by managers committing to transparency, and residual loss when incentives still diverge. While equity grants and performance bonuses align executives with share price, overly short-term stock incentives can reward accounting manipulation, deferred R&D, or excessive leverage—driving governance frameworks to weigh long-term stakeholder durability against quarterly returns.',
    ],
  },
  'bus-02': {
    0: [
      'Accrual accounting decouples revenue and expense recognition from cash timing via the matching principle: revenue is recorded when performance obligations are satisfied, and associated costs are expensed in the same period. Consequently, a rapidly growing profitable company can still go bankrupt from cash starvation if accounts receivable and inventory absorb cash faster than customers pay—making the cash flow statement an essential reality check against accrual earnings.',
    ],
    1: [
      'The three statements form a tightly locked accounting circuit: net income flows from the income statement into retained earnings on the balance sheet and begins operating cash flow; non-cash charges (depreciation, amortization, stock-based compensation) are added back on the cash flow statement; working-capital swings update balance-sheet receivables, inventory, and payables; and ending cash reconciles back to the balance sheet cash line.',
    ],
  },
  'bus-03': {
    0: [
      'Contribution margin ($CM = P - VC$) measures how much each incremental unit sold helps absorb fixed overhead before generating operating profit; break-even volume is simply $Q_{BE} = FC / (P - VC)$. High-fixed-cost software, airline, and semiconductor firms possess steep operating leverage: once revenue clears break-even, incremental sales drop rapidly to operating income, but downturns compress margins just as violently.',
    ],
    1: [
      'Healthy subscription and repeat-commerce unit economics track customer lifetime value ($\\text{LTV} \\approx \\frac{\\text{ARPU} \\times \\text{Gross Margin}}{\\text{Churn Rate}}$) against fully loaded customer acquisition cost (CAC, including sales salaries, paid media, and onboarding discounts). Focusing strictly on LTV/CAC ratios without checking CAC payback period hides severe working-capital strain: a business with a 4:1 ratio and a 36-month payback requires massive external financing just to fund rapid growth.',
    ],
  },
  'bus-04': {
    0: [
      'Net Present Value ($\\text{NPV} = \\sum_{t=0}^T \\frac{CF_t}{(1+r)^t}$) directly measures dollar value added above the opportunity cost of capital, respecting both cash timing and risk. Compounding asymmetry matters over long horizons: at an 8% discount rate, \\$1 received 30 years from today is worth less than \\$0.10 today, while even small annual fee differences (1% vs. 0.05%) silently consume a substantial fraction of multi-decade terminal wealth.',
    ],
    1: [
      'Internal Rate of Return (IRR) fails reliably in three classic situations: mutually exclusive projects of different scale (a tiny project with 60% IRR adds less wealth than a large project with 20% IRR), non-conventional cash flows that flip sign multiple times (producing multiple mathematical IRRs), and the implicit reinvestment assumption that interim cash flows earn the project’s own high IRR rather than the realistic cost of capital.',
    ],
  },
  'bus-05': {
    0: [
      'Weighted Average Cost of Capital blends the required return on equity (often estimated via CAPM, $r_e = r_f + \\beta (E[r_m] - r_f)$) and after-tax cost of debt ($r_d (1 - T)$) at market-value weights—never stale book values. In discounted cash flow (DCF) modeling, terminal value routinely accounts for 60–80% of total enterprise value, making valuations hyper-sensitive to small errors in the perpetual growth rate $g$ and normalized long-term return on invested capital.',
    ],
    1: [
      'Modigliani–Miller Proposition I establishes a sharp benchmark: in frictionless markets without taxes or bankruptcy costs, leverage merely slices the same stream of operating cash flows differently and leaves total firm value unchanged. Adding corporate interest tax shields favors debt, while expected financial distress costs (lost customers, supplier cash-on-delivery terms, legal fees, under-investment) bend the optimum downward—the trade-off theory of capital structure.',
    ],
  },
  'bus-06': {
    0: [
      'Portfolio variance drops below the weighted average of constituent asset variances whenever pairwise correlations fall below $+1$, capturing diversification’s “only free lunch in finance.” As the number of assets grows, idiosyncratic firm-specific variance averages toward zero while shared market covariance dominates—leaving an irreducible floor of systematic risk. Combining the tangency portfolio with the risk-free asset yields the Capital Allocation Line maximizing the Sharpe ratio.',
    ],
    1: [
      'Factor models (Fama–French) extend single-beta CAPM by explaining persistent cross-sectional return patterns via size, value, profitability, investment, and momentum premiums—debating whether each represents compensation for non-diversifiable distress risk or behavioral mispricing. The Efficient Market Hypothesis comes in three testable strengths (weak, semi-strong, strong); in practice, public markets are remarkably hard to beat consistently after fees and taxes, though pockets of illiquidity and behavioral limits to arbitrage persist.',
    ],
  },
  'bus-07': {
    0: [
      'Michael Porter’s Five Forces reframes strategy from “how to beat direct rivals” toward understanding who captures the industry’s economic surplus: intense rivalry, low entry barriers, strong buyer or supplier bargaining power, or close substitutes compete away profits even in fast-growing sectors. Historically, commercial airlines delivered enormous consumer utility and rapid volume growth yet earned razor-thin returns on capital because aircraft suppliers, high fixed costs, and price-sensitive passengers compressed margins.',
    ],
    1: [
      'True strategic trade-offs demand choosing what not to do: an economic moat endures when rival imitation requires dismantling an interconnected activity system—network effects, high customer switching costs, proprietary scale economies, intangible regulatory or IP barriers, or counter-positioning that cannibalizes an incumbent’s core cash cow. Operational effectiveness (doing the same tasks slightly faster) converges across rivals unless paired with distinct structural positioning.',
    ],
  },
  'bus-08': {
    0: [
      'Self-determination theory differentiates extrinsic rewards (bonuses, penalties, rankings) from durable intrinsic motivation rooted in autonomy, mastery, and purpose. In complex knowledge work, narrow piece-rate targets routinely narrow attention and incentivize gaming, whereas Amy Edmondson’s psychological safety—the shared belief that candidly surfacing errors, doubts, or dissent will not trigger humiliation—predicts faster learning and fewer catastrophic failures far better than superficial friendliness.',
    ],
    1: [
      'Functional structures build deep specialist mastery and economies of scale but create slow handoff silos across product lines; divisional structures accelerate customer responsiveness at the cost of duplicated overhead; matrix structures attempt both while straining accountability through dual reporting bosses. Clear decision-right frameworks (identifying one accountable owner alongside consulted voices) prevent organizations from confusing slow consensus meetings with alignment.',
    ],
  },
  'bus-09': {
    0: [
      'Jobs-to-be-Done reframes competition away from demographic labels and product categories toward the underlying progress customers hire an offering to make in a specific situation (e.g., a fast morning milkshake competing against bananas, bagels, and boredom during a commute). Effective Segmentation, Targeting, and Positioning (STP) anchors perception on a sharp, memorable point of difference inside a clear frame of reference rather than listing generic feature parity.',
    ],
    1: [
      'Price acts simultaneously as a margin lever, a demand signal, and a quality cue: under value-based pricing, firms anchor price to the economic value created relative to the customer’s next-best alternative rather than mechanically marking up unit cost. In digital and brand markets alike, sustained compounding requires balancing acquisition funnels (paid/organic discovery) with retention mechanics (habit loops, switching friction, net revenue retention exceeding 100%).',
    ],
  },
  'bus-10': {
    0: [
      'Little’s Law ($L = \\lambda W$) relates average work-in-progress inventory ($L$), average throughput rate ($\\lambda$), and average flow time ($W$) across virtually any stable process. Goldratt’s Theory of Constraints implies that saving one hour at a non-bottleneck station adds zero total throughput and merely piles up inventory upstream; capacity optimization must elevate the binding bottleneck first while buffering it against starvation.',
    ],
    1: [
      'Statistical process control separates common-cause random variation (requiring fundamental process redesign) from special-cause spikes (warranting immediate root-cause investigation). The Economic Order Quantity model ($EOQ = \\sqrt{2DS/H}$) balances fixed ordering setup costs against holding costs (capital, warehousing, obsolescence, insurance), illustrating why cutting setup/changeover times dramatically shrinks optimal batch sizes and frees trapped cash.',
    ],
  },
  'bus-11': {
    0: [
      'The bullwhip effect amplifies small retail demand fluctuations into massive upstream factory swings through four reinforcing mechanisms: distorted demand signal forecasting, batch ordering, forward-buying during temporary discounts, and shortage rationing games. Sharing real-time point-of-sale data across tiers, shifting toward vendor-managed inventory (VMI), and maintaining stable everyday pricing dampen upstream whipsaw dramatically.',
    ],
    1: [
      'Post-2020 disruptions forced supply-chain strategy to price the hidden tail risk of hyper-lean single-sourced networks: holding zero safety stock minimizes carrying costs in calm periods but guarantees catastrophic line-stoppages during port closures, floods, or trade restrictions. Dual-sourcing, regional near-shoring, standardized modular components, and strategic buffer inventory convert brittle least-cost chains into resilient “just-in-case” options.',
    ],
  },
  'bus-12': {
    0: [
      'Validated learning treats early-stage startup assumptions as falsifiable hypotheses tested via minimum viable products (MVPs) rather than elaborate five-year spreadsheet plans written before contacting buyers. Product–market fit manifests less through polite compliments than through organic pull: cohorts flatten out into stable long-term retention, users experience acute frustration if deprived of the product, and word-of-mouth lowers blended acquisition costs.',
    ],
    1: [
      'Venture capital economics follow a stark power law: because equity downside is capped at $1\\times$ while outlier winners return $100\\times+$, a portfolio’s entire performance typically rests on one or two breakout investments rather than hitting steady singles. Understanding capitalization tables—pre-money versus post-money valuation, option-pool shuffles, liquidation preferences (1x non-participating vs. participating), and pro-rata rights—determines how exit proceeds split between founders, employees, and investors.',
    ],
  },
};
