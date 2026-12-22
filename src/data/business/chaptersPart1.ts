import type { Chapter } from '../types';

export const BUSINESS_CHAPTERS_PART_1: Chapter[] = [
  {
    id: 'bus-01', number: '01', slug: 'organizational-forms-governance-stakeholders', part: 'Accounting & Finance', domain: 'Governance',
    title: 'Organizational Forms, Governance & Stakeholders',
    subtitle: 'Sole proprietorships, partnerships, C-corporations, limited liability, agency problems, boards, and stakeholder theory.',
    summary: 'How legal charters allocate liability, control, and profits while aligning managers with owners and society.',
    readTime: '7 min read',
    sections: [
      { id: 'legal-forms', title: 'Legal Forms and Limited Liability', paragraphs: [
        'Businesses choose legal structures balancing tax treatment, funding flexibility, and risk shielding. Sole proprietorships and general partnerships expose owners to *unlimited personal liability*. The modern *corporation* separates legal personhood from shareholders, granting *limited liability*—risk capped strictly at invested equity—enabling pooled capital for railroads, grids, and semiconductor fabs.'
      ], keyPoints: [
        { term: 'Limited Liability', detail: 'Legal cap restricting owner financial loss solely to invested capital.' },
        { term: 'Corporate Governance', detail: 'System of boards, voting rights, and audits overseeing executive decisions.' },
      ] },
      { id: 'agency-stakeholders', title: 'The Principal–Agent Problem and Stakeholders', paragraphs: [
        'Separating ownership (shareholders) from control (executives) spawns the *principal–agent problem*: managers may chase empire-building, short-term bonuses, or low risk rather than long-term enterprise value. Boards mitigate divergence via independent audits, equity vesting, and *fiduciary duties*. *Stakeholder theory* expands accountability to workers, customers, creditors, and communities.'
      ], keyPoints: [
        { term: 'Principal–Agent Problem', detail: 'Conflict arising when managers act in self-interest rather than owners’ long-run interest.' },
        { term: 'Fiduciary Duty', detail: 'Binding legal obligation of directors and officers to act loyally and prudently.' },
      ] },
      { id: 'entity-table', title: 'Comparison of Entity Structures', paragraphs: [
        'Legal architecture determines who taxes profits, who bears debt, and how easily equity transfers.'
      ], comparison: { heading: 'Common Business Forms', columns: ['Form', 'Liability Shield', 'Capital Raising'], rows: [['Sole Proprietorship', 'None (personal risk)', 'Owner savings & personal debt'], ['LLC / LLP', 'Full member shield', 'Flexible private units'], ['C-Corporation', 'Full shareholder shield', 'Public shares & institutional stock']] } },
    ],
    thinkers: [
      { name: 'Adolf Berle & Gardiner Means', years: '1895–1971', contribution: 'Documented the separation of dispersed share ownership from professional management.' },
      { name: 'R. Edward Freeman', years: '1951–Present', contribution: 'Formalized stakeholder theory integrating non-shareholder constituencies into governance.' },
    ],
    coreTerms: ['Limited Liability', 'Corporate Governance', 'Principal–Agent Problem', 'Fiduciary Duty', 'Stakeholder Theory', 'Shareholder Activism'],
    takeaways: ['Limited liability is the institutional engine behind large-scale risky capital formation.', 'Incentive design matters as much as legal charters in resolving agency conflicts.', 'Boards fail when directors lack independent information, domain rigor, or willingness to dissent.'],
  },
  {
    id: 'bus-02', number: '02', slug: 'financial-accounting-double-entry', part: 'Accounting & Finance', domain: 'Financial Accounting',
    title: 'Financial Accounting & Double-Entry Bookkeeping',
    subtitle: 'Assets = Liabilities + Equity, debits and credits, income statement, balance sheet, cash-flow reconciliation, and accrual timing.',
    summary: 'The universal language of business keeping score across what a firm owns, owes, earns, and turns into cash.',
    readTime: '7 min read', relatedModel: 'accounting-equation',
    sections: [
      { id: 'double-entry', title: 'The Fundamental Accounting Identity', paragraphs: [
        'Codified by Luca Pacioli in 1494, *double-entry bookkeeping* records every transaction twice—one debit and an equal credit—so the balance sheet stays permanently in equilibrium: $$\\text{Assets} = \\text{Liabilities} + \\text{Equity}$$ Assets are resources expected to deliver future value; liabilities are creditor claims; equity is the residual claim belonging to owners.'
      ], keyPoints: [
        { term: 'Double-Entry Bookkeeping', detail: 'System recording equal debit and credit entries for every event to keep books balanced.' },
        { term: 'Accrual Accounting', detail: 'Recognizing revenue when earned and expenses when incurred, independent of cash timing.' },
      ] },
      { id: 'three-statements', title: 'The Three Linked Financial Statements', paragraphs: [
        'The *Income Statement* measures profitability over a period; the *Balance Sheet* captures a snapshot of assets and claims; the *Cash Flow Statement* bridges accrual net income back to actual cash across operating, investing, and financing activities. Profitable firms still go bankrupt when receivables, inventory, or debt drain cash faster than collections arrive.'
      ], keyPoints: [
        { term: 'Free Cash Flow', detail: 'Operating cash left over after capital expenditures required to maintain or grow assets.' },
        { term: 'Working Capital', detail: 'Current assets minus current liabilities funding short-term operating cycles.' },
      ] },
      { id: 'statements-table', title: 'How the Three Statements Connect', paragraphs: [
        'Analysts never read one financial statement in isolation—each catches blind spots in the others.'
      ], comparison: { heading: 'Financial Statement Trio', columns: ['Statement', 'Time Frame', 'Core Question Answered'], rows: [['Income Statement', 'Period (quarter/year)', 'Did operations earn accounting profit?'], ['Balance Sheet', 'Single point in time', 'What is owned versus owed?'], ['Cash Flow Statement', 'Period (quarter/year)', 'Where did actual cash come from & go?']] } },
    ],
    thinkers: [
      { name: 'Luca Pacioli', years: '1447–1517', contribution: 'Published the first printed treatise standardizing Venetian double-entry bookkeeping.' },
      { name: 'Benjamin Graham', years: '1894–1976', contribution: 'Turned disciplined financial-statement scrutiny into modern security analysis.' },
    ],
    coreTerms: ['Double-Entry Bookkeeping', 'Accrual Accounting', 'Free Cash Flow', 'Working Capital', 'Depreciation', 'GAAP / IFRS'],
    takeaways: ['Net income is an accounting opinion under accrual rules; cash flow is realized fact.', 'Every asset added must be matched by either a liability claim, contributed equity, or retained earnings.', 'Negative cash conversion cycles let strong retailers grow using supplier credit.'],
  },
  {
    id: 'bus-03', number: '03', slug: 'managerial-accounting-costing-unit-economics', part: 'Accounting & Finance', domain: 'Managerial Accounting',
    title: 'Managerial Accounting, Costing & Unit Economics',
    subtitle: 'Fixed vs. variable costs, contribution margin, break-even volume, activity-based costing, LTV:CAC, and payback period.',
    summary: 'Internal decision numbers revealing whether selling one more unit genuinely creates or destroys profit.',
    readTime: '7 min read',
    sections: [
      { id: 'contribution-breakeven', title: 'Contribution Margin and Break-Even Analysis', paragraphs: [
        'Managerial accounting splits costs into *fixed* (rent, core R&D) and *variable* (materials, transaction fees). Each unit’s *contribution margin* equals price minus variable cost ($P - VC$), paying down fixed overhead before generating operating profit. Break-even quantity occurs at: $$Q^* = \\frac{F}{P - VC}$$ High fixed-cost software firms enjoy steep *operating leverage* once past break-even.'
      ], keyPoints: [
        { term: 'Contribution Margin', detail: 'Revenue per unit remaining after variable costs to cover fixed expenses and profit.' },
        { term: 'Operating Leverage', detail: 'Sensitivity of operating profit to sales volume changes driven by fixed cost share.' },
      ] },
      { id: 'unit-economics', title: 'Unit Economics: LTV, CAC, and Payback', paragraphs: [
        'Recurring businesses assess growth quality via *Customer Lifetime Value (LTV)* against *Customer Acquisition Cost (CAC)*: $$\\text{LTV} = \\frac{\\text{ARPU} \\times \\text{Gross Margin}}{\\text{Churn Rate}}$$ Scaling aggressively when $\\text{LTV}/\\text{CAC} < 3$ or payback stretches beyond cash runway simply multiplies losses faster.'
      ], keyPoints: [
        { term: 'LTV : CAC Ratio', detail: 'Lifetime gross profit from a customer divided by the cost required to acquire them.' },
        { term: 'Sunk Cost', detail: 'Past unrecoverable outlay that should never influence forward marginal decisions.' },
      ] },
      { id: 'cost-table', title: 'Decision Cost Classifications', paragraphs: [
        'Misallocating overhead hides money-losing SKUs inside profitable blended averages.'
      ], comparison: { heading: 'Costing Frameworks', columns: ['Cost Type', 'Behavior with Volume', 'Key Managerial Use'], rows: [['Variable Cost', 'Scales linearly per unit', 'Pricing floor & margin math'], ['Fixed Cost', 'Flat inside capacity range', 'Operating leverage & break-even'], ['Activity-Based Cost', 'Traces indirect drivers', 'True SKU & client profitability']] } },
    ],
    thinkers: [
      { name: 'Robert Kaplan', years: '1940–Present', contribution: 'Co-developed Activity-Based Costing and the Balanced Scorecard.' },
      { name: 'Peter Drucker', years: '1909–2005', contribution: 'Framed cost control around customer value and measurable performance.' },
    ],
    coreTerms: ['Contribution Margin', 'Operating Leverage', 'LTV : CAC Ratio', 'Sunk Cost', 'Break-Even Point', 'Activity-Based Costing'],
    takeaways: ['Never price below variable cost in normal operations—and never ignore gross margin inside LTV.', 'High fixed-cost firms boom rapidly on the upside and bleed violently in downturns.', 'Ignore sunk costs; evaluate every project strictly on incremental future cash flows.'],
  },
  {
    id: 'bus-04', number: '05', slug: 'corporate-finance-time-value-of-money', part: 'Accounting & Finance', domain: 'Corporate Finance',
    title: 'Corporate Finance & The Time Value of Money',
    subtitle: 'Compounding, discounting, Net Present Value (NPV), Internal Rate of Return (IRR), annuities, and capital budgeting.',
    summary: 'Why a dollar today beats a dollar next year—and how discounting guides every investment decision.',
    readTime: '7 min read', relatedModel: 'tvm-compounding',
    sections: [
      { id: 'tvm-formula', title: 'Present Value and Compounding', paragraphs: [
        'Cash received today can earn return, avoid inflation erosion, and carry lower uncertainty than distant promises. Compounding projects forward ($FV = PV(1+r)^t$); *discounting* brings future cash flows back to present dollars: $$\\text{NPV} = -C_0 + \\sum_{t=1}^{T} \\frac{CF_t}{(1+r)^t}$$ A project creates value whenever $\\text{NPV} > 0$ at a risk-adjusted discount rate $r$.'
      ], keyPoints: [
        { term: 'Time Value of Money', detail: 'Principle that money today exceeds equal nominal money tomorrow via opportunity cost and risk.' },
        { term: 'Net Present Value', detail: 'Sum of discounted future cash inflows minus initial investment outlay.' },
      ] },
      { id: 'irr-annuity', title: 'IRR Pitfalls and Perpetuities', paragraphs: [
        'The *Internal Rate of Return (IRR)* solves for the rate setting $\\text{NPV}=0$. While intuitive as a percentage, IRR can produce multiple roots on oscillating cash flows or favor tiny short projects over vast wealth-creating ones—making NPV the gold standard. A constant perpetuity simplifies cleanly to $PV = CF / r$.'
      ], keyPoints: [
        { term: 'Internal Rate of Return', detail: 'Implied discount rate making a project’s net present value equal zero.' },
        { term: 'Perpetuity', detail: 'Constant cash stream continuing indefinitely, valued as cash flow divided by discount rate.' },
      ] },
      { id: 'cap-budget', title: 'Capital Budgeting Rule Comparison', paragraphs: [
        'Simple heuristics complement—but never replace—risk-adjusted discounted cash flows.'
      ], comparison: { heading: 'Investment Criteria', columns: ['Metric', 'Accounts for Timing?', 'Main Strength / Flaw'], rows: [['Payback Period', 'Ignores post-payback', 'Quick liquidity screen only'], ['IRR', 'Yes', 'Intuitive %, but scale-blind'], ['NPV', 'Yes', 'Directly measures dollars created']] } },
    ],
    thinkers: [
      { name: 'Irving Fisher', years: '1867–1947', contribution: 'Grounded modern interest-rate theory and discounting in intertemporal choice.' },
      { name: 'John Burr Williams', years: '1900–1989', contribution: 'Formulated intrinsic asset value as discounted future cash distributions.' },
    ],
    coreTerms: ['Time Value of Money', 'Net Present Value', 'Internal Rate of Return', 'Perpetuity', 'Discount Rate', 'Compounding'],
    takeaways: ['Small shifts in discount rate $r$ dramatically alter the present value of distant cash flows.', 'Prefer NPV over IRR whenever projects differ sharply in scale or reinvestment horizons.', 'Compounding rewards both early start dates and uninterrupted positive returns.'],
  },
  {
    id: 'bus-05', number: '06', slug: 'valuation-capital-structure-cost-of-capital', part: 'Accounting & Finance', domain: 'Valuation',
    title: 'Valuation, Capital Structure & Cost of Capital',
    subtitle: 'DCF modeling, WACC, CAPM cost of equity, Modigliani–Miller theorem, debt tax shields, and EV/EBITDA multiples.',
    summary: 'How firms blend debt and equity financing—and how markets translate future cash expectations into price.',
    readTime: '7 min read',
    sections: [
      { id: 'wacc-dcf', title: 'DCF Valuation and WACC', paragraphs: [
        'Enterprise valuation discounts unlevered free cash flows at the *Weighted Average Cost of Capital (WACC)*: $$\\text{WACC} = \\frac{E}{V}r_e + \\frac{D}{V}r_d(1-\\tau)$$ Cost of equity $r_e$ typically follows CAPM ($r_f + \\beta(r_m - r_f)$), while interest deductibility trims after-tax debt cost by $(1-\\tau)$. *Terminal value* captures cash flows beyond the explicit forecast window and often represents 60–80% of total DCF value.'
      ], keyPoints: [
        { term: 'WACC', detail: 'Blended after-tax hurdle rate reflecting equity and debt investor return expectations.' },
        { term: 'Terminal Value', detail: 'Estimated value of all cash flows arriving beyond the explicit forecast horizon.' },
      ] },
      { id: 'mm-structure', title: 'Modigliani–Miller and Capital Structure', paragraphs: [
        'In frictionless markets without taxes or bankruptcy, *Modigliani–Miller* proved debt-versus-equity mix leaves total firm value unchanged—leverage merely shifts risk onto equity holders. In reality, optimal capital structure trades off *interest tax shields* against rising *financial distress costs* and restrictive creditor covenants.'
      ], keyPoints: [
        { term: 'Modigliani–Miller Theorem', detail: 'Baseline proof that financing mix does not alter value absent taxes or frictions.' },
        { term: 'Enterprise Value', detail: 'Total operating value equal to market equity plus total debt minus cash.' },
      ] },
      { id: 'val-methods', title: 'Three Core Valuation Lenses', paragraphs: [
        'Practitioners triangulate intrinsic cash modeling with comparable market pricing.'
      ], comparison: { heading: 'Valuation Toolkit', columns: ['Approach', 'Key Input', 'Primary Blind Spot'], rows: [['DCF Model', 'Cash flows & WACC', 'Extreme sensitivity to terminal g'], ['Comparable Multiples', 'EV/EBITDA or P/E', 'Imports sector-wide bubble pricing'], ['Asset-Based Floor', 'Replacement / book value', 'Misses intangible brand & IP']] } },
    ],
    thinkers: [
      { name: 'Franco Modigliani & Merton Miller', years: '1918–2003', contribution: 'Laid the theoretical cornerstone of corporate capital structure and dividend irrelevance.' },
      { name: 'Aswath Damodaran', years: '1957–Present', contribution: 'Standardized transparent intrinsic valuation connecting narrative stories to numbers.' },
    ],
    coreTerms: ['WACC', 'Terminal Value', 'Modigliani–Miller Theorem', 'Enterprise Value', 'Debt Tax Shield', 'Financial Distress Cost'],
    takeaways: ['Debt looks cheaper than equity only until leverage raises bankruptcy and equity-beta risk.', 'Always inspect DCF sensitivity tables across WACC and terminal growth—never trust one point estimate.', 'Enterprise Value strips out capital-structure differences for clean apples-to-apples comparisons.'],
  },
  {
    id: 'bus-06', number: '07', slug: 'investments-portfolio-theory-risk-return', part: 'Accounting & Finance', domain: 'Investments',
    title: 'Investments, Portfolio Theory & Risk-Adjusted Return',
    subtitle: 'Diversification, Markowitz efficient frontier, systematic vs. unsystematic risk, Sharpe ratio, EMH, and passive indexing.',
    summary: 'How combining imperfectly correlated assets cuts volatility without sacrificing expected long-term return.',
    readTime: '7 min read', relatedModel: 'efficient-frontier',
    sections: [
      { id: 'markowitz-frontier', title: 'Diversification and the Efficient Frontier', paragraphs: [
        'Harry Markowitz proved portfolio risk depends on asset *covariances*, not average standalone volatility. Combining assets with correlation $\\rho < 1$ cancels idiosyncratic *unsystematic risk* for free. Portfolios maximizing expected return for each volatility level trace the *efficient frontier*, and the tangent line from the risk-free rate maximizes the *Sharpe ratio*: $$S = \\frac{E[R_p] - R_f}{\\sigma_p}$$'
      ], keyPoints: [
        { term: 'Efficient Frontier', detail: 'Upper curve of portfolios delivering maximum expected return for each volatility level.' },
        { term: 'Sharpe Ratio', detail: 'Excess portfolio return earned per unit of total return volatility.' },
      ] },
      { id: 'emh-indexing', title: 'Systematic Risk, Beta, and Market Efficiency', paragraphs: [
        'Because diversification eliminates firm-specific noise, markets compensate only non-diversifiable *systematic risk* (measured by $\\beta$). Under the *Efficient Market Hypothesis (EMH)*, prices rapidly incorporate public news—explaining why low-fee broad index funds consistently outperform most high-fee active stock pickers after costs.'
      ], keyPoints: [
        { term: 'Systematic Risk (Beta)', detail: 'Market-wide volatility exposure that cannot be diversified away.' },
        { term: 'Efficient Market Hypothesis', detail: 'Proposition that asset prices quickly reflect available public information.' },
      ] },
      { id: 'risk-types', title: 'Decomposing Investment Risk', paragraphs: [
        'Disciplined investors separate rewarded factor exposure from uncompensated concentrated bets.'
      ], comparison: { heading: 'Risk & Return Drivers', columns: ['Risk Type', 'Diversifiable?', 'Compensated Long Run?'], rows: [['Single-Stock News', 'Yes (via index basket)', 'No free reward'], ['Equity Market Beta', 'No (macro sensitivity)', 'Yes (equity risk premium)'], ['Fee & Tax Drag', 'Yes (low-cost ETFs)', 'Strictly negative']] } },
    ],
    thinkers: [
      { name: 'Harry Markowitz', years: '1927–2023', contribution: 'Founded Modern Portfolio Theory quantifying diversification via covariance matrices.' },
      { name: 'William Sharpe', years: '1934–Present', contribution: 'Co-developed CAPM and introduced the Sharpe risk-adjusted return ratio.' },
    ],
    coreTerms: ['Efficient Frontier', 'Sharpe Ratio', 'Systematic Risk (Beta)', 'Efficient Market Hypothesis', 'Covariance', 'Rebalancing'],
    takeaways: ['Diversification is the closest thing to a free lunch in quantitative finance.', 'Only systematic risk earns durable expected premium; idiosyncratic risk adds noise.', 'After fees and taxes, low-cost broad diversification outperforms most active timing attempts.'],
  },
];
