import type { Chapter } from '../types';

export const ECONOMICS_CHAPTERS_PART_1: Chapter[] = [
  {
    id: 'econ-01', number: '01', slug: 'scarcity-opportunity-cost-choice-theory', part: 'Microeconomics & Incentives', domain: 'Foundations',
    title: 'Scarcity, Opportunity Cost & Choice Theory',
    subtitle: 'Trade-offs, production possibilities, marginal thinking, incentives, and sunk costs.',
    summary: 'How finite time and resources force trade-offs measured not by sticker price but by forgone alternatives.',
    readTime: '6 min read',
    sections: [
      { id: 'scarcity-opp', title: 'Opportunity Cost and Thinking at the Margin', paragraphs: [
        'Economics studies how societies allocate *scarce* resources with competing uses. Every choice carries an *opportunity cost*—the highest-value alternative given up. Rational decisions compare *marginal benefit* against *marginal cost* ($\\text{MB} \\ge \\text{MC}$), ignoring *sunk costs* that cannot be recovered regardless of what happens next.'
      ], keyPoints: [
        { term: 'Opportunity Cost', detail: 'Value of the single best forgone alternative sacrificed by taking a chosen action.' },
        { term: 'Marginal Analysis', detail: 'Comparing the incremental gain of one additional unit against its incremental cost.' },
      ] },
      { id: 'ppf-incentives', title: 'Production Possibilities and Incentives', paragraphs: [
        'A *Production Possibilities Frontier* (PPF) maps maximum achievable output combinations: inside points reveal waste, boundary points express efficiency, and outward shifts reflect technology or capital growth. Clear incentives align private effort—misaligned incentives produce unintended loopholes.'
      ], keyPoints: [
        { term: 'Sunk Cost', detail: 'Already incurred, unrecoverable expense that should not distort forward-looking decisions.' },
        { term: 'PPF Curve', detail: 'Boundary showing efficient output mixes and rising opportunity costs across two goods.' },
      ] },
      { id: 'positive-normative', title: 'Positive vs. Normative Economics', paragraphs: [
        'Economists separate testable descriptions of *what is* (positive) from value judgments about *what ought to be* (normative).'
      ], comparison: { heading: 'Economic Trade-Off Lens', columns: ['Concept', 'Question', 'Pitfall'], rows: [['Opportunity cost', 'What else could this buy?', 'Ignoring non-cash time'], ['Sunk cost fallacy', 'Already spent?', 'Chasing bad investments'], ['Marginal rule', 'One more unit worth it?', 'Using averages instead']] } },
    ],
    thinkers: [
      { name: 'Adam Smith', years: '1723–1790', contribution: 'Explained how specialization and decentralized price coordination create wealth.' },
      { name: 'Friedrich von Wieser', years: '1851–1926', contribution: 'Formalized opportunity cost as the true economic measure of sacrifice.' },
    ],
    coreTerms: ['Opportunity Cost', 'Marginal Analysis', 'Sunk Cost', 'PPF Curve', 'Scarcity', 'Incentive'],
    takeaways: ['The true cost of anything is the best alternative you give up to get it.', 'Ignore unrecoverable sunk costs and compare marginal benefit to marginal cost.', 'Even productive economies face binding trade-offs on their frontier.'],
  },
  {
    id: 'econ-02', number: '02', slug: 'supply-demand-elasticity-equilibrium', part: 'Microeconomics & Incentives', domain: 'Markets',
    title: 'Supply, Demand, Elasticity & Market Equilibrium',
    subtitle: 'Market clearing, price signals, elasticity, consumer/producer surplus, taxes, and deadweight loss.',
    summary: 'How decentralized prices coordinate buyers and sellers—and when interventions create shortages or surplus.',
    readTime: '7 min read', relatedModel: 'supply-demand',
    sections: [
      { id: 'clearing-elasticity', title: 'Price Signals and Elasticity', paragraphs: [
        'Demand slopes downward; supply slopes upward. Their intersection clears markets at *equilibrium price* $P^*$ and quantity $Q^*$, maximizing *consumer plus producer surplus*. *Price elasticity* ($\\varepsilon = \\%\\Delta Q / \\%\\Delta P$) measures responsiveness: inelastic necessities (insulin, peak power) absorb sharp tax incidence or price swings.'
      ], principle: { label: 'Price Elasticity of Demand', statement: '$$\\varepsilon_d = \\frac{\\%\\Delta Q_d}{\\%\\Delta P}$$' }, keyPoints: [
        { term: 'Market Equilibrium', detail: 'Price where quantity demanded equals quantity supplied with zero shortage or glut.' },
        { term: 'Price Elasticity', detail: 'Percentage quantity response divided by percentage price change.' },
      ] },
      { id: 'surplus-dwl', title: 'Tax Incidence and Deadweight Loss', paragraphs: [
        'Taxes and binding price ceilings/floors shrink mutually beneficial trades, creating *deadweight loss* (Harberger triangle). Crucially, tax *burden* falls mostly on whichever side of the market is *more inelastic*, regardless of who legally mails the check.'
      ], keyPoints: [
        { term: 'Deadweight Loss', detail: 'Forgone total surplus from mutually beneficial trades blocked by taxes or price controls.' },
        { term: 'Tax Incidence', detail: 'Distribution of a tax’s real economic burden determined by relative elasticities.' },
      ] },
      { id: 'shift-move', title: 'Shifts vs. Movements Along Curves', paragraphs: [
        'Changing a good’s own price slides *along* demand; changing income, tastes, or substitutes *shifts* the entire curve.'
      ], comparison: { heading: 'Intervention Effects', columns: ['Policy', 'Binding Condition', 'Typical Result'], rows: [['Price ceiling', 'Below $P^*$', 'Shortage, queues, black markets'], ['Price floor', 'Above $P^*$', 'Surplus / unemployment risk'], ['Excise tax', 'Wedge on trade', 'Deadweight loss $\\propto t^2$']] } },
    ],
    thinkers: [
      { name: 'Alfred Marshall', years: '1842–1924', contribution: 'Unified supply-and-demand “scissors” and formal elasticity analysis.' },
      { name: 'Arnold Harberger', years: 'b. 1924', contribution: 'Quantified efficiency deadweight-loss triangles from tax and tariff wedges.' },
    ],
    coreTerms: ['Market Equilibrium', 'Price Elasticity', 'Deadweight Loss', 'Tax Incidence', 'Consumer Surplus', 'Price Control'],
    takeaways: ['Prices aggregate dispersed knowledge about scarcity without central commands.', 'Elasticity—not statutory law—decides whether buyers or sellers really bear a tax.', 'Deadweight loss rises with the square of a tax rate.'],
  },
  {
    id: 'econ-03', number: '03', slug: 'consumer-theory-marginal-utility-costs', part: 'Microeconomics & Incentives', domain: 'Choice & Production',
    title: 'Consumer Theory, Marginal Utility & Production Costs',
    subtitle: 'Indifference curves, diminishing marginal utility, profit maximization, and economies of scale.',
    summary: 'How households allocate budgets and firms turn inputs into output at minimum cost.',
    readTime: '6 min read',
    sections: [
      { id: 'utility-budget', title: 'Indifference Curves and Diminishing Marginal Utility', paragraphs: [
        'Each extra slice of pizza delivers less satisfaction than the first (*diminishing marginal utility*). Consumers maximize utility along their budget line where the *marginal rate of substitution* equals the relative price ratio ($\\text{MRS} = P_x/P_y$)—equalizing bang-per-dollar across goods.'
      ], keyPoints: [
        { term: 'Marginal Utility', detail: 'Additional satisfaction obtained from consuming one extra unit of a good.' },
        { term: 'Economies of Scale', detail: 'Declining average unit cost as production volume spreads fixed overhead wider.' },
      ] },
      { id: 'firm-costs', title: 'Fixed, Variable, and Marginal Costs', paragraphs: [
        'Profit-maximizing firms produce where *marginal revenue equals marginal cost* ($\\text{MR} = \\text{MC}$). Short-run fixed costs (leases, tooling) remain invariant to output, whereas variable inputs (materials, hourly labor) drive marginal cost upward under diminishing returns.'
      ], keyPoints: [
        { term: 'Marginal Cost', detail: 'Extra total cost incurred by manufacturing one additional unit of output.' },
        { term: 'Substitutes & Complements', detail: 'Goods that replace each other versus goods consumed jointly.' },
      ] },
      { id: 'income-sub', title: 'Income vs. Substitution Effects', paragraphs: [
        'A price drop always encourages buying more of the cheaper good (substitution) while expanding real purchasing power (income).'
      ], comparison: { heading: 'Cost Curve Signatures', columns: ['Cost Type', 'Behavior with Output', 'Decision Role'], rows: [['Fixed (FC)', 'Flat in short run', 'Entry/exit long run'], ['Marginal (MC)', 'U-shaped', 'Sets optimal output ($\\text{MR}=\\text{MC}$)'], ['Average Total (ATC)', 'Falls then rises', 'Determines profit margin']] } },
    ],
    thinkers: [
      { name: 'William Stanley Jevons', years: '1835–1882', contribution: 'Pioneered the marginal revolution tying market value to marginal utility.' },
      { name: 'Vilfredo Pareto', years: '1848–1923', contribution: 'Replaced cardinal utility with ordinal indifference curves and Pareto efficiency.' },
    ],
    coreTerms: ['Marginal Utility', 'Economies of Scale', 'Marginal Cost', 'Substitutes & Complements', 'Indifference Curve', 'Pareto Efficiency'],
    takeaways: ['Optimal spending equalizes marginal utility per dollar across every category.', 'Firms expand output until the next unit costs exactly what it earns ($\\text{MR}=\\text{MC}$).', 'High fixed costs plus tiny marginal costs fuel natural scale concentration.'],
  },
  {
    id: 'econ-04', number: '04', slug: 'market-structures-competition-failures', part: 'Microeconomics & Incentives', domain: 'Industrial Org',
    title: 'Market Structures, Competition & Market Failures',
    subtitle: 'Perfect competition, monopoly, oligopoly, externalities, public goods, and Pigouvian taxes.',
    summary: 'When rivalry delivers welfare—and when monopolies, pollution, or public goods break invisible hands.',
    readTime: '6 min read',
    sections: [
      { id: 'structures', title: 'Competition, Monopoly, and Oligopoly', paragraphs: [
        'Under *perfect competition*, price equals marginal cost ($P = \\text{MC}$). A *monopoly* restricts output and raises price above marginal cost, capturing profit at the cost of deadweight loss. *Oligopolies* play strategic pricing and capacity games where antitrust scrutiny prevents tacit cartelization.'
      ], keyPoints: [
        { term: 'Monopoly', detail: 'Single seller protected by entry barriers, pricing strictly above marginal cost.' },
        { term: 'Externality', detail: 'Unpriced spillover cost or benefit imposed on uninvolved third parties.' },
      ] },
      { id: 'market-failures', title: 'Externalities, Public Goods, and Pigouvian Fixes', paragraphs: [
        'Markets systematically overproduce negative *externalities* (carbon, smog) and underproduce *public goods* (defense, basic science—non-rival and non-excludable, inviting *free riders*). *Pigouvian taxes* or tradable permits internalize external damages into prices directly.'
      ], keyPoints: [
        { term: 'Public Good', detail: 'Good that is non-excludable and non-rival, resisting pure market provision.' },
        { term: 'Pigouvian Tax', detail: 'Fee equal to marginal external harm aligning private choices with social cost.' },
      ] },
      { id: 'four-goods', title: 'Excludability × Rivalry Matrix', paragraphs: [
        'Distinguishing excludability from rivalry immediately separates private markets, clubs, commons, and public goods.'
      ], comparison: { heading: 'Good Classification', columns: ['Category', 'Traits', 'Example'], rows: [['Private good', 'Excludable, rival', 'Bread, laptops'], ['Common pool', 'Non-excludable, rival', 'Ocean fish, aquifers'], ['Public good', 'Non-excludable, non-rival', 'Lighthouse, basic math']] } },
    ],
    thinkers: [
      { name: 'Arthur Pigou', years: '1877–1959', contribution: 'Proposed corrective taxes on pollution to internalize third-party social costs.' },
      { name: 'Ronald Coase', years: '1910–2013', contribution: 'Showed bargaining solves externalities only when transaction costs remain tiny.' },
    ],
    coreTerms: ['Monopoly', 'Externality', 'Public Good', 'Pigouvian Tax', 'Free Rider', 'Oligopoly'],
    takeaways: ['Market efficiency depends critically on rivalry, property rights, and zero unpriced spillovers.', 'Carbon and congestion prices correct externalities by fixing false price signals.', 'Free-rider logic explains why basic science and roads need collective funding.'],
  },
  {
    id: 'econ-05', number: '05', slug: 'game-theory-nash-mechanism-design', part: 'Microeconomics & Incentives', domain: 'Game Theory',
    title: 'Game Theory, Nash Equilibrium & Mechanism Design',
    subtitle: 'Dominant strategies, Nash equilibrium, prisoner’s dilemma, auctions, and incentive compatibility.',
    summary: 'Strategic math of interdependence—where my optimal move depends entirely on what you do next.',
    readTime: '7 min read', relatedModel: 'nash-prisoner',
    sections: [
      { id: 'nash-dilemma', title: 'Nash Equilibrium and Collective Dilemmas', paragraphs: [
        'A *Nash equilibrium* holds when no player gains by unilaterally switching strategy given everyone else’s choice. In the *Prisoner’s Dilemma*, mutual cooperation beats mutual defection—yet individual self-interest locks both into inferior defection unless repetition, reputation, or enforceable rules alter payoffs.'
      ], keyPoints: [
        { term: 'Nash Equilibrium', detail: 'Strategy profile where every player is playing a best response to others’ strategies.' },
        { term: 'Prisoner’s Dilemma', detail: 'Game where rational individual defection yields a collectively worse outcome.' },
      ] },
      { id: 'mechanism-design', title: 'Reverse Game Theory and Auctions', paragraphs: [
        '*Mechanism design* builds the rules of the game *backward* from desired goals—like *Vickrey second-price auctions* (where truth-telling is a dominant strategy) or deferred-acceptance hospital matching algorithms.'
      ], keyPoints: [
        { term: 'Mechanism Design', detail: 'Engineering rules and payments so self-interested agents reveal truth and achieve social goals.' },
        { term: 'Dominant Strategy', detail: 'Move that yields the highest payoff regardless of opponents’ actions.' },
      ] },
      { id: 'games-overview', title: 'Repeated vs. One-Shot Games', paragraphs: [
        'Long horizons (“shadow of the future”) let strategies like Tit-for-Tat sustain cooperation without central enforcers.'
      ], comparison: { heading: 'Canonical Games', columns: ['Game', 'Core Tension', 'Real Example'], rows: [['Prisoner’s Dilemma', 'Cooperate vs. cheat', 'Tariff wars, arms races'], ['Coordination', 'Shared convention', 'Driving side, tech standards'], ['Vickrey Auction', 'True valuation', 'Spectrum & online ad auctions']] } },
    ],
    thinkers: [
      { name: 'John Nash', years: '1928–2015', contribution: 'Proved equilibrium existence across finite non-cooperative games.' },
      { name: 'Leonid Hurwicz & Roger Myerson', years: '1917–2008 / b. 1951', contribution: 'Founded mechanism design and incentive-compatibility theory.' },
    ],
    coreTerms: ['Nash Equilibrium', 'Prisoner’s Dilemma', 'Mechanism Design', 'Dominant Strategy', 'Vickrey Auction', 'Credible Commitment'],
    takeaways: ['Nash equilibria can be stable yet painfully inefficient for everyone involved.', 'Repeated interaction enables cooperation by punishing defection tomorrow.', 'Well-designed auctions make honest bidding each participant’s best move.'],
  },
  {
    id: 'econ-06', number: '06', slug: 'information-economics-moral-hazard-adverse-selection', part: 'Microeconomics & Incentives', domain: 'Information Econ',
    title: 'Information Economics: Moral Hazard & Adverse Selection',
    subtitle: 'Asymmetric information, market for lemons, signaling, screening, and principal–agent problems.',
    summary: 'How hidden qualities and hidden actions distort insurance, lending, labor, and corporate governance.',
    readTime: '6 min read',
    sections: [
      { id: 'lemons-adverse', title: 'Hidden Type: Adverse Selection and Lemons', paragraphs: [
        'When sellers know more than buyers (*asymmetric information*), bad used cars (“lemons”) drive good cars out of the market—collapsing trade even when willing buyers exist (*adverse selection*). Health insurance pools face the same spiral without broad risk pooling.'
      ], keyPoints: [
        { term: 'Adverse Selection', detail: 'Hidden pre-contract trait bias pushing higher-risk participants disproportionately into pools.' },
        { term: 'Moral Hazard', detail: 'Hidden post-contract risk-taking when insulation shifts losses onto someone else.' },
      ] },
      { id: 'signaling-agency', title: 'Signaling, Screening, and Principal–Agent Alignment', paragraphs: [
        'Informed parties overcome mistrust through costly *signals* (warranties, degrees); uninformed parties design *screening* menus (deductibles). Inside corporations, *principal–agent* gaps arise when hired managers chase perks or short-term bonuses over owner value.'
      ], keyPoints: [
        { term: 'Signaling', detail: 'Costly credible action (degree, warranty) revealing hidden quality to skeptical buyers.' },
        { term: 'Principal–Agent Problem', detail: 'Conflict arising when an agent acts for a principal with imperfect monitoring.' },
      ] },
      { id: 'info-fixes', title: 'Restoring Trust', paragraphs: [
        'Reputation systems, mandatory disclosure, escrows, and skin-in-the-game deductibles keep asymmetric markets liquid.'
      ], comparison: { heading: 'Asymmetric Failures', columns: ['Problem', 'Timing', 'Classic Countermeasure'], rows: [['Adverse selection', 'Before contract', 'Warranties, screening, mandates'], ['Moral hazard', 'After contract', 'Deductibles, co-pays, equity'], ['Principal–agent', 'Ongoing delegation', 'Vesting shares, audits']] } },
    ],
    thinkers: [
      { name: 'George Akerlof', years: 'b. 1940', contribution: 'Exposed asymmetric market collapse in his classic “Market for Lemons” paper.' },
      { name: 'Michael Spence & Joseph Stiglitz', years: 'b. 1943 / b. 1943', contribution: 'Analyzed costly signaling and insurer screening mechanisms.' },
    ],
    coreTerms: ['Adverse Selection', 'Moral Hazard', 'Signaling', 'Principal–Agent Problem', 'Asymmetric Information', 'Screening'],
    takeaways: ['Hidden quality destroys trades via adverse selection; hidden action breeds moral hazard.', 'Signals only work when faking them is harder or costlier for low-quality players.', 'Deductibles and long-vesting equity realign agent incentives toward real outcomes.'],
  },
];
