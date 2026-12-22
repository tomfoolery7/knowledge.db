import type { Chapter } from '../types';

export const BUSINESS_CHAPTERS_PART_2: Chapter[] = [
  {
    id: 'bus-07', number: '08', slug: 'competitive-strategy-sustainable-advantage', part: 'Strategy, Marketing & Operations', domain: 'Strategy',
    title: 'Competitive Strategy & Sustainable Advantage',
    subtitle: 'Porter’s Five Forces, cost leadership vs. differentiation, economic moats, network effects, switching costs, and trade-offs.',
    summary: 'How firms earn sustained above-average returns instead of seeing profits competed away to zero.',
    readTime: '7 min read',
    sections: [
      { id: 'five-forces', title: 'Industry Structure and Five Forces', paragraphs: [
        'Michael Porter showed profitability depends heavily on industry structure across *Five Forces*: incumbent rivalry, threat of new entrants, buyer power, supplier power, and substitutes. Aviation burns capital because entrants, fuel suppliers, and price-sensitive passengers squeeze margins; enterprise software keeps fat margins through high switching costs and zero marginal replication cost.'
      ], keyPoints: [
        { term: 'Five Forces', detail: 'Structural model assessing competitive pressure squeezing an industry’s profit pool.' },
        { term: 'Sustainable Advantage', detail: 'Durable edge allowing returns above cost of capital despite rival imitation.' },
      ] },
      { id: 'moats-tradeoffs', title: 'Economic Moats and Strategic Trade-Offs', paragraphs: [
        'Strategy is choosing *what not to do*. *Economic moats* arise from scale economies, network effects (each user raises value for others), switching costs, regulatory licenses, or trusted brands. Operational efficiency raises every firm’s floor—but without deliberate trade-offs, rivals simply copy best practices and erase excess margins.'
      ], keyPoints: [
        { term: 'Network Effect', detail: 'Value-reinforcing feedback where added users make a platform richer for existing ones.' },
        { term: 'Switching Cost', detail: 'Data migration, retraining, or workflow friction deterring customers from leaving.' },
      ] },
      { id: 'porter-table', title: 'Generic Competitive Positions', paragraphs: [
        'Firms caught in the middle risk losing both price-sensitive buyers and premium differentiation loyalists.'
      ], comparison: { heading: 'Strategic Positioning', columns: ['Position', 'Core Mechanism', 'Classic Example'], rows: [['Cost Leadership', 'Unmatched scale efficiency', 'Discount bulk retail'], ['Differentiation', 'Unique valued attributes', 'Precision medical devices'], ['Focused Niche', 'Tailored vertical fit', 'Specialized lab software']] } },
    ],
    thinkers: [
      { name: 'Michael Porter', years: '1947–Present', contribution: 'Defined Five Forces, generic strategies, and value-chain competitive analysis.' },
      { name: 'Richard Rumelt', years: '1942–Present', contribution: 'Clarified good strategy as diagnosis, guiding policy, and coherent action.' },
    ],
    coreTerms: ['Five Forces', 'Sustainable Advantage', 'Network Effect', 'Switching Cost', 'Value Chain', 'Strategic Trade-Off'],
    takeaways: ['Operational effectiveness alone is not strategy—rivals copy tools quickly.', 'Moats widen when growth reinforces unit cost advantages or user-side value.', 'Clear trade-offs prevent organizations from becoming unfocused and stuck in the middle.'],
  },
  {
    id: 'bus-08', number: '09', slug: 'organizational-behavior-leadership-culture', part: 'Strategy, Marketing & Operations', domain: 'Organization',
    title: 'Organizational Behavior, Leadership & Culture',
    subtitle: 'Intrinsic vs. extrinsic motivation, psychological safety, decision rights, Conway’s law, spans of control, and culture.',
    summary: 'Why execution inside real teams succeeds or stalls on incentives, psychological safety, and org geometry.',
    readTime: '6 min read',
    sections: [
      { id: 'motivation-safety', title: 'Motivation and Psychological Safety', paragraphs: [
        'Command-and-control incentives work for narrow repetitive quotas—and backfire on complex creative problem-solving. *Self-determination theory* highlights autonomy, mastery, and purpose. Amy Edmondson’s *psychological safety* captures whether teammates dare raise bad news, admit mistakes, or challenge seniors without fear of humiliation—the top predictor of learning in hospitals, aviation, and software.'
      ], keyPoints: [
        { term: 'Psychological Safety', detail: 'Shared belief that speaking up with errors or dissent carries no punitive retaliation.' },
        { term: 'Goodhart’s Law', detail: 'Risk that once a metric becomes a target, people game it and break its signal.' },
      ] },
      { id: 'structure-culture', title: 'Org Structure, Culture, and Decision Rights', paragraphs: [
        'Organizations encode priorities inside reporting lines (*Conway’s Law*: systems mirror communication structures). Clear *decision rights* (one accountable owner per major call) beat slow consensus committees. *Culture* is ultimately what teams actually reward and tolerate when nobody in the boardroom is watching.'
      ], keyPoints: [
        { term: 'Conway’s Law', detail: 'Observation that products replicate the communication boundaries of the teams building them.' },
        { term: 'Span of Control', detail: 'Number of direct reports effectively supervised by a single manager.' },
      ] },
      { id: 'org-types', title: 'Org Archetypes & Trade-Offs', paragraphs: [
        'Every restructuring trades functional craft depth against rapid end-to-end customer speed.'
      ], comparison: { heading: 'Organizational Designs', columns: ['Design', 'Primary Strength', 'Recurring Failure Mode'], rows: [['Functional', 'Deep craft excellence', 'Slow cross-silo handoffs'], ['Divisional / BU', 'Fast P&L ownership', 'Duplicate tools & rivalry'], ['Matrix', 'Dual expertise sharing', 'Ambiguous authority & deadlock']] } },
    ],
    thinkers: [
      { name: 'Amy Edmondson', years: '1959–Present', contribution: 'Established psychological safety as vital for error detection and team learning.' },
      { name: 'Edgar Schein', years: '1928–2023', contribution: 'Mapped culture across visible artifacts, espoused values, and tacit assumptions.' },
    ],
    coreTerms: ['Psychological Safety', 'Goodhart’s Law', 'Conway’s Law', 'Span of Control', 'Decision Rights', 'Incentive Alignment'],
    takeaways: ['Hidden bad news kills complex organizations far faster than visible dissent.', 'Always pair single-metric goals with counter-metrics to prevent Goodhart gaming.', 'Culture reflects promoted and tolerated behaviors—never wall slogans.'],
  },
  {
    id: 'bus-09', number: '10', slug: 'marketing-positioning-consumer-behavior', part: 'Strategy, Marketing & Operations', domain: 'Marketing',
    title: 'Marketing, Positioning & Consumer Behavior',
    subtitle: 'Segmentation–Targeting–Positioning, 4 Ps, jobs-to-be-done, brand salience, pricing elasticity, and acquisition funnels.',
    summary: 'Understanding real buyer motivations, framing value clearly, and turning attention into durable demand.',
    readTime: '6 min read',
    sections: [
      { id: 'stp-jtbd', title: 'STP and Jobs-to-be-Done', paragraphs: [
        'Effective marketing starts with *Segmentation, Targeting, and Positioning (STP)*—choosing exactly whom to serve and what distinct mental space to occupy relative to rivals. Clayton Christensen’s *Jobs-to-be-Done (JTBD)* reveals buyers do not merely purchase features; they “hire” a product to make functional, emotional, or social progress inside a specific context.'
      ], keyPoints: [
        { term: 'Positioning', detail: 'Distinctive value perception a brand anchors inside target buyers’ minds versus substitutes.' },
        { term: 'Jobs-to-be-Done', detail: 'Underlying progress or outcome motivating a buyer to adopt a product.' },
      ] },
      { id: 'four-ps-pricing', title: 'The Marketing Mix and Pricing Power', paragraphs: [
        'The classic *4 Ps*—Product, Price, Place (distribution), Promotion—must stay mutually coherent. Pricing captures value created: *value-based pricing* pegs price to buyer willingness-to-pay rather than naive cost-plus markup. Strong *brand salience* builds mental availability so buyers recall your option effortlessly at the exact moment need arises.'
      ], keyPoints: [
        { term: 'Value-Based Pricing', detail: 'Setting prices around perceived customer benefit rather than mere manufacturing cost.' },
        { term: 'Brand Salience', detail: 'Likelihood a brand comes naturally to mind during real buying situations.' },
      ] },
      { id: 'funnel-table', title: 'Acquisition vs. Retention Levers', paragraphs: [
        'Sustainable growth balances top-of-funnel reach with high repeat satisfaction and word-of-mouth.'
      ], comparison: { heading: 'Marketing Funnel Layers', columns: ['Stage', 'Buyer Question', 'Primary Metric'], rows: [['Awareness', 'Have I heard of this?', 'Reach & brand recall'], ['Consideration', 'Does it solve my job?', 'Conversion & trial rate'], ['Retention', 'Should I stay & refer?', 'Net revenue retention & NPS']] } },
    ],
    thinkers: [
      { name: 'Philip Kotler', years: '1931–Present', contribution: 'Codified modern marketing management around STP and the 4 Ps.' },
      { name: 'Byron Sharp', years: '1965–Present', contribution: 'Empirically proved physical and mental availability drive mass brand growth.' },
    ],
    coreTerms: ['Positioning', 'Jobs-to-be-Done', 'Value-Based Pricing', 'Brand Salience', 'Segmentation', 'Price Discrimination'],
    takeaways: ['A weak product amplified by loud promotion accelerates bad word-of-mouth.', 'Pricing is often the single highest-leverage profit knob in a mature business.', 'Winning brands maximize both mental recall (memory) and physical availability (distribution).'],
  },
  {
    id: 'bus-10', number: '11', slug: 'operations-quality-inventory-turnover', part: 'Strategy, Marketing & Operations', domain: 'Operations',
    title: 'Operations, Quality & Inventory Turnover',
    subtitle: 'Little’s Law, Theory of Constraints bottlenecks, Lean/Six Sigma, inventory turns, and Economic Order Quantity (EOQ).',
    summary: 'Managing flow, bottlenecks, defects, and working-capital inventory across repeatable service and factory systems.',
    readTime: '7 min read', relatedModel: 'eoq-inventory',
    sections: [
      { id: 'littles-law', title: 'Little’s Law and Bottlenecks', paragraphs: [
        'Every queue—hospital ERs, cloud APIs, factory lines—obeys *Little’s Law*: $$L = \\lambda W$$ average work-in-process ($L$) equals arrival throughput ($\\lambda$) times cycle wait time ($W$). Eliyahu Goldratt’s *Theory of Constraints* stresses that optimizing any non-bottleneck step adds idle inventory; only elevating the single tightest constraint increases total system throughput.'
      ], keyPoints: [
        { term: 'Little’s Law', detail: 'Exact queuing identity linking work-in-process, throughput rate, and average flow time.' },
        { term: 'Bottleneck', detail: 'Slowest step capping overall capacity across an entire connected process.' },
      ] },
      { id: 'eoq-quality', title: 'EOQ Inventory and Quality Control', paragraphs: [
        'Too little stock triggers costly stockouts; too much ties up cash and storage. *Economic Order Quantity (EOQ)* minimizes combined ordering ($S$) and holding ($H$) costs for annual demand $D$: $$Q^* = \\sqrt{\\frac{2DS}{H}}$$ Lean systems strip non-value-added waste, while *Six Sigma* targets defect variance so processes stay reliably within specification limits.'
      ], keyPoints: [
        { term: 'Economic Order Quantity', detail: 'Optimal replenishment batch balancing fixed order fees against inventory holding costs.' },
        { term: 'Inventory Turnover', detail: 'Cost of goods sold divided by average inventory measuring capital velocity.' },
      ] },
      { id: 'ops-table', title: 'Continuous Improvement Playbooks', paragraphs: [
        'World-class operators measure cycle time, variance, and defect escape rates every day.'
      ], comparison: { heading: 'Operations Paradigms', columns: ['Method', 'Core Target', 'Key Practice'], rows: [['Lean / TPS', 'Eliminate waste & delay', 'Pull kanban & small batches'], ['Six Sigma', 'Cut process variance', 'DMAIC statistical control'], ['Theory of Constraints', 'Elevate bottleneck', 'Drum-buffer-rope pacing']] } },
    ],
    thinkers: [
      { name: 'Taiichi Ohno', years: '1912–1990', contribution: 'Built the Toyota Production System uniting just-in-time flow and defect stops.' },
      { name: 'W. Edwards Deming', years: '1900–1993', contribution: 'Championed statistical process control and systemic quality improvement.' },
    ],
    coreTerms: ['Little’s Law', 'Bottleneck', 'Economic Order Quantity', 'Inventory Turnover', 'Lean Manufacturing', 'Six Sigma'],
    takeaways: ['An hour saved at a non-bottleneck step produces zero extra finished output.', 'Inventory disguises quality flaws, setup delays, and supplier unreliability—and locks up cash.', 'Square-root EOQ scaling explains why central warehouses hold proportionally less stock than small depots.'],
  },
  {
    id: 'bus-11', number: '12', slug: 'supply-chain-management-logistics', part: 'Strategy, Marketing & Operations', domain: 'Supply Chain',
    title: 'Supply Chain Management & Logistics',
    subtitle: 'Bullwhip effect, make-vs-buy, just-in-time vs. just-in-case resilience, dual sourcing, Incoterms, and cold-chain logistics.',
    summary: 'Coordinating global suppliers, freight modes, and information flows under real disruption and demand swings.',
    readTime: '7 min read',
    sections: [
      { id: 'bullwhip-effect', title: 'The Bullwhip Effect and Information Sharing', paragraphs: [
        'Small ripples in retail demand magnify into wild upstream factory swings—the *bullwhip effect*—caused by delayed forecasts, batch ordering, price promotions, and panic rationing. Sharing real point-of-sale data across tiers and shrinking replenishment lead times dampens volatility far better than stacking reactive warehouse buffers.'
      ], keyPoints: [
        { term: 'Bullwhip Effect', detail: 'Upstream amplification of order variance triggered by delayed, distorted demand signals.' },
        { term: 'Safety Stock', detail: 'Buffer inventory held specifically to absorb demand spikes or supplier transit delays.' },
      ] },
      { id: 'resilience-sourcing', title: 'Efficiency vs. Resilience in Global Sourcing', paragraphs: [
        'Single-source *just-in-time* networks minimize normal-year unit cost but shatter during pandemics, port closures, or canal blockages. Resilient supply chains balance cost with *dual sourcing*, regional nearshoring, standardized modular parts, and explicit risk visibility deep down to Tier-2 and Tier-3 sub-suppliers.'
      ], keyPoints: [
        { term: 'Just-in-Case Buffer', detail: 'Intentional redundancy via safety stock and backup suppliers hedging tail disruptions.' },
        { term: 'Dual Sourcing', detail: 'Splitting procurement across independent suppliers or regions to prevent single points of failure.' },
      ] },
      { id: 'freight-table', title: 'Global Freight Mode Trade-Offs', paragraphs: [
        'Logistics pairs speed, reliability, carbon, and unit freight cost against product value density.'
      ], comparison: { heading: 'Freight Mode Matrix', columns: ['Mode', 'Relative Cost & Speed', 'Ideal Cargo Profile'], rows: [['Container Ocean', 'Lowest cost, slowest', 'Bulky durable goods & raw parts'], ['Rail / Intermodal', 'Low–moderate, steady', 'Heavy inland commodities & containers'], ['Air Freight', 'Highest cost, fastest', 'Perishables, urgent chips, biologics']] } },
    ],
    thinkers: [
      { name: 'Jay Forrester', years: '1918–2016', contribution: 'Modeled industrial dynamics exposing feedback-driven inventory oscillation.' },
      { name: 'Hau Lee', years: '1952–Present', contribution: 'Diagnosed bullwhip causes and framed agile, adaptable, aligned supply chains.' },
    ],
    coreTerms: ['Bullwhip Effect', 'Safety Stock', 'Just-in-Case Buffer', 'Dual Sourcing', 'Lead Time', 'Incoterms'],
    takeaways: ['Inventory visibility shrinks the bullwhip effect more cheaply than extra emergency warehouses.', 'Optimizing purely for normal-year lowest bid creates hidden tail-risk bankruptcy exposure.', 'Lead-time variance hurts service levels even more severely than long predictable transit.'],
  },
  {
    id: 'bus-12', number: '13', slug: 'entrepreneurship-venture-finance-innovation', part: 'Strategy, Marketing & Operations', domain: 'Entrepreneurship',
    title: 'Entrepreneurship, Venture Finance & Innovation',
    subtitle: 'Product–market fit, lean experimentation, equity dilution, term sheets, cap tables, power-law returns, and disruption.',
    summary: 'How startups search under extreme uncertainty, raise risk capital, and survive the leap from prototype to scale.',
    readTime: '7 min read',
    sections: [
      { id: 'pmf-lean', title: 'Discovery, Experiments, and Product–Market Fit', paragraphs: [
        'Established firms *execute* known business models; startups *search* for repeatable, scalable ones before cash runs out. *Lean startup* methodology replaces bloated five-year plans with rapid customer discovery and minimum viable experiments. *Product–market fit* arrives when organic pull, retention curves flattening above zero, and word-of-mouth replace pushed sales.'
      ], keyPoints: [
        { term: 'Product–Market Fit', detail: 'Inflection where real user demand pulls a product organically with strong retention.' },
        { term: 'Burn Rate & Runway', detail: 'Monthly net cash spent and months remaining before treasury hits zero.' },
      ] },
      { id: 'vc-powerlaw', title: 'Venture Capital, Power Laws, and Cap Tables', paragraphs: [
        'Venture returns obey extreme *power laws*: most startups return zero or capital only, while a tiny fraction generate the fund’s entire return multiple. Founders trade *equity dilution* at each round (pre-seed, seed, Series A+) for runway and speed, monitoring *liquidation preferences* and board control clauses inside *term sheets* on the capitalization table.'
      ], keyPoints: [
        { term: 'Power-Law Return', detail: 'Skewed distribution where one outlier winner outweighs dozens of write-offs.' },
        { term: 'Liquidation Preference', detail: 'Term-sheet clause giving investors priority payout before common shares in an exit.' },
      ] },
      { id: 'funding-table', title: 'Startup Capital Stages', paragraphs: [
        'Capital source must match uncertainty profile—early zero-revenue bets belong on equity, never personal recourse debt.'
      ], comparison: { heading: 'Funding Ladder', columns: ['Stage', 'Primary Proof Point', 'Typical Dilution'], rows: [['Pre-Seed / Bootstrapped', 'Prototype & interviews', '0–12% equity'], ['Seed', 'Early retention & pilots', '15–22% equity'], ['Series A', 'Repeatable unit economics', '15–25% equity']] } },
    ],
    thinkers: [
      { name: 'Clayton Christensen', years: '1952–2020', contribution: 'Explained how low-end disruptive entrants unseat profitable incumbents over time.' },
      { name: 'Steve Blank', years: '1953–Present', contribution: 'Codified customer development turning entrepreneurship into testable hypothesis search.' },
    ],
    coreTerms: ['Product–Market Fit', 'Burn Rate & Runway', 'Power-Law Return', 'Liquidation Preference', 'Cap Table', 'Disruptive Innovation'],
    takeaways: ['Do not scale spending ahead of verified retention and repeatable unit economics.', 'Venture equity suits huge addressable markets; profitable niche firms often thrive bootstrapped.', 'Cap-table preferences matter as much as headline valuation when exits happen below peak prices.'],
  },
];
