import type { Chapter } from '../types';

export const ECONOMICS_CHAPTERS_PART_2: Chapter[] = [
  {
    id: 'econ-07', number: '07', slug: 'macroeconomic-accounts-growth-productivity', part: 'Macroeconomics & Policy', domain: 'Growth',
    title: 'Macroeconomic Accounts, Growth & Productivity',
    subtitle: 'GDP accounting, Solow growth, diminishing capital returns, TFP, and institutions.',
    summary: 'How nations measure output and why innovation—not mere savings—sustains long-run prosperity.',
    readTime: '7 min read', relatedModel: 'solow-growth',
    sections: [
      { id: 'gdp-solow', title: 'GDP Identity and Solow Growth Dynamics', paragraphs: [
        'Aggregate spending satisfies $Y = C + I + G + (X - M)$ (real GDP adjusts for inflation). In the *Solow–Swan* model, adding machines boosts output initially—but *diminishing returns* flatten capital-only growth at a steady state. Long-run per-capita prosperity hinges strictly on *Total Factor Productivity* (TFP): better ideas, institutions, and technology.'
      ], principle: { label: 'National Accounts & Cobb–Douglas', statement: '$$Y = C + I + G + (X - M), \\qquad Y = A\\,K^{\\alpha} L^{1-\\alpha}$$' }, keyPoints: [
        { term: 'GDP', detail: 'Market value of all final goods and services produced inside a country during a period.' },
        { term: 'Total Factor Productivity', detail: 'Efficiency multiplier ($A$) capturing technology, management, and institutional quality.' },
      ] },
      { id: 'institutions-ideas', title: 'Ideas Are Non-Rival', paragraphs: [
        'One wrench serves one mechanic; one algorithm or vaccine recipe serves billions simultaneously (*non-rival*), unlocking endogenous compounding growth backed by secure property rights, education, and open trade.'
      ], keyPoints: [
        { term: 'Solow Steady State', detail: 'Capital stock where new investment merely offsets depreciation and population growth.' },
        { term: 'Productivity', detail: 'Real output generated per hour worked—ultimate ceiling on sustained wage growth.' },
      ] },
      { id: 'gdp-limits', title: 'What GDP Counts—and Misses', paragraphs: [
        'GDP omits unpaid household care, leisure, inequality, and ecological depletion, requiring companion welfare metrics.'
      ], comparison: { heading: 'Growth Engines', columns: ['Source', 'Long-Run Limit', 'Example'], rows: [['Capital deepening', 'Diminishing returns', 'More tractors / roads'], ['Human capital', 'Schooling ceiling', 'Skills & health'], ['TFP / Ideas', 'Open-ended', 'Electrification, chips, AI']] } },
    ],
    thinkers: [
      { name: 'Robert Solow', years: '1924–2023', contribution: 'Proved technological progress drives sustained per-capita income growth.' },
      { name: 'Paul Romer', years: 'b. 1955', contribution: 'Modeled endogenous growth rooted in non-rival ideas and research incentives.' },
    ],
    coreTerms: ['GDP', 'Total Factor Productivity', 'Solow Steady State', 'Productivity', 'Diminishing Returns', 'Real vs. Nominal'],
    takeaways: ['Productivity—not raw hours or machines alone—drives enduring real wages.', 'Capital accumulation hits diminishing returns; non-rival ideas compound.', 'GDP measures market output robustly but misses care work, equity, and nature loss.'],
  },
  {
    id: 'econ-08', number: '08', slug: 'money-banking-inflation-business-cycles', part: 'Macroeconomics & Policy', domain: 'Money & Banking',
    title: 'Money, Banking, Inflation & Business Cycles',
    subtitle: 'Functions of money, fractional banking, CPI inflation, Phillips curve, and recessions.',
    summary: 'How credit expands economies, why stable low inflation matters, and why bank runs erupt.',
    readTime: '6 min read',
    sections: [
      { id: 'money-inflation', title: 'Money, Credit Creation, and Inflation', paragraphs: [
        'Money serves as medium of exchange, unit of account, and store of value. Commercial banks create deposits interactively when issuing loans, amplifying cycles while introducing maturity-mismatch run risk (solved by deposit insurance and lender-of-last-resort central banks). Persistent *inflation* erodes purchasing power when nominal demand outpaces real supply capacity.'
      ], keyPoints: [
        { term: 'Inflation', detail: 'Broad sustained rise in overall price level (CPI/PCE), lowering money’s purchasing power.' },
        { term: 'Bank Run', detail: 'Self-fulfilling panic where depositors withdraw cash faster than illiquid loans liquidate.' },
      ] },
      { id: 'cycles-phillips', title: 'Recessions and Expectations', paragraphs: [
        'Sticky wages and prices mean sudden demand drops throw workers into *recessions* rather than clearing instantly. Inflation expectations anchor price setting: the *Phillips curve* trades inflation against unemployment in the short run, yet shifts whenever credibility breaks.'
      ], keyPoints: [
        { term: 'Business Cycle', detail: 'Recurring expansions and contractions in real output, jobs, and credit around trend.' },
        { term: 'Real Interest Rate', detail: 'Nominal interest rate minus expected inflation (Fisher equation: $r \\approx i - \\pi^e$).' },
      ] },
      { id: 'money-risks', title: 'Inflation vs. Deflation Traps', paragraphs: [
        'Both runaway inflation and debt-heavy deflation cripple long-term investment contracts.'
      ], comparison: { heading: 'Macro Price Regimes', columns: ['Regime', 'Core Risk', 'Policy Anchor'], rows: [['High inflation', 'Menu costs, uncertainty', 'Tight policy rates'], ['Low stable (~2%)', 'Buffer against shocks', 'Credible central bank'], ['Deflation spiral', 'Rising real debt burden', 'Fiscal + easing stimulus']] } },
    ],
    thinkers: [
      { name: 'John Maynard Keynes', years: '1883–1946', contribution: 'Explained demand shortfalls, sticky wages, and countercyclical stabilization.' },
      { name: 'Milton Friedman', years: '1912–2006', contribution: 'Emphasized monetary anchors and long-run neutrality of inflation expectations.' },
    ],
    coreTerms: ['Inflation', 'Bank Run', 'Business Cycle', 'Real Interest Rate', 'Liquidity Trap', 'Phillips Curve'],
    takeaways: ['Central banks target low predictable inflation to anchor contracts and wage setting.', 'Deposit insurance eliminates panic runs by breaking self-fulfilling withdrawal games.', 'Recessions stem largely from sticky wages colliding with sharp demand or credit shocks.'],
  },
  {
    id: 'econ-09', number: '09', slug: 'fiscal-monetary-policy-sovereign-debt', part: 'Macroeconomics & Policy', domain: 'Macro Policy',
    title: 'Fiscal Policy, Monetary Policy & Sovereign Debt',
    subtitle: 'Taylor rule, QE, fiscal multipliers, automatic stabilizers, and debt sustainability ($r - g$).',
    summary: 'How central banks and treasuries steer recessions, inflation surges, and long-run solvency.',
    readTime: '6 min read',
    sections: [
      { id: 'monetary-fiscal', title: 'Policy Rates, QE, and Fiscal Multipliers', paragraphs: [
        'Central banks steer aggregate demand primarily via short-term policy rates (*Taylor rule*), deploying asset purchases (*quantitative easing*) near zero lower bounds. Treasuries use taxes and spending (*fiscal policy*), with *automatic stabilizers* (unemployment insurance, progressive taxes) cushioning downturns instantaneously without slow congressional votes.'
      ], keyPoints: [
        { term: 'Fiscal Multiplier', detail: 'Change in total GDP per dollar of deficit spending or tax cut—largest during deep slack.' },
        { term: 'Quantitative Easing', detail: 'Central bank purchases of long-term bonds to compress yields when policy rates hit zero.' },
      ] },
      { id: 'debt-dynamics', title: 'Debt-to-GDP Sustainability ($r$ vs. $g$)', paragraphs: [
        'National debt burdens hinge not on raw dollar totals but on the *debt-to-GDP ratio*. When nominal interest rate $r$ stays below GDP growth rate $g$ ($r < g$), ratios stabilize effortlessly; when $r > g$, governments require *primary surpluses* to stop runaway compounding interest costs.'
      ], principle: { label: 'Debt Ratio Law of Motion', statement: '$$\\Delta d \\approx (r - g)\\,d - s_{\\text{primary}}$$' }, keyPoints: [
        { term: 'Debt-to-GDP Ratio', detail: 'Sovereign debt scaled against annual economic output measuring repayment capacity.' },
        { term: 'Central Bank Independence', detail: 'Insulating rate-setting from short-term electoral pressure to preserve inflation credibility.' },
      ] },
      { id: 'policy-lags', title: 'Speed vs. Precision', paragraphs: [
        'Monetary policy reacts quickly yet hits unevenly; fiscal tools target distressed households directly yet face legislative delays.'
      ], comparison: { heading: 'Stabilization Arms', columns: ['Tool', 'Controller', 'Best Environment'], rows: [['Policy interest rates', 'Central bank', 'Normal inflation / overheating'], ['Automatic stabilizers', 'Standing law', 'Sudden early recession'], ['Targeted deficit spend', 'Legislature', 'Deep slump at zero lower bound']] } },
    ],
    thinkers: [
      { name: 'John B. Taylor', years: 'b. 1946', contribution: 'Formulated the benchmark interest-rate rule linking policy rates to inflation and output gaps.' },
      { name: 'Olivier Blanchard', years: 'b. 1948', contribution: 'Clarified debt sustainability dynamics whenever borrowing costs trail nominal growth.' },
    ],
    coreTerms: ['Fiscal Multiplier', 'Quantitative Easing', 'Debt-to-GDP Ratio', 'Central Bank Independence', 'Automatic Stabilizer', 'Taylor Rule'],
    takeaways: ['Fiscal multipliers peak inside depressed zero-rate economies and shrink at full employment.', 'Debt sustainability depends fundamentally on $r - g$ and credible primary balances.', 'Central bank independence lowers the real pain required to keep inflation anchored.'],
  },
  {
    id: 'econ-10', number: '10', slug: 'international-trade-comparative-advantage-fx', part: 'Macroeconomics & Policy', domain: 'Trade & FX',
    title: 'International Trade, Comparative Advantage & Exchange Rates',
    subtitle: 'Ricardian advantage, tariffs, distributional effects, balance of payments, and FX trilemma.',
    summary: 'Why nations trade even when one is better at everything—and why tariffs create sharp winners and losers.',
    readTime: '6 min read',
    sections: [
      { id: 'comp-advantage', title: 'Comparative Advantage and Gains from Trade', paragraphs: [
        'David Ricardo showed trade pays off based on *opportunity cost*, not absolute skill: even if Country A makes both wine and cloth faster, specializing in whichever it makes *relatively* cheaper expands combined output. Yet *trade reshapes income distribution*—lowering consumer prices broadly while displacing concentrated import-competing workers.'
      ], keyPoints: [
        { term: 'Comparative Advantage', detail: 'Producing a good at lower relative opportunity cost than trading partners.' },
        { term: 'Tariff', detail: 'Border import tax protecting domestic producers while raising consumer prices and deadweight loss.' },
      ] },
      { id: 'fx-trilemma', title: 'Exchange Rates and the Monetary Trilemma', paragraphs: [
        'Floating currencies adjust continuously to interest differentials, trade balances, and capital flows. The *open-economy trilemma* decrees no nation can simultaneously sustain: (1) free capital flows, (2) a fixed exchange rate, *and* (3) independent domestic interest rates—pick at most two.'
      ], keyPoints: [
        { term: 'Monetary Trilemma', detail: 'Impossibility of having fixed FX, open capital mobility, and independent monetary policy together.' },
        { term: 'Current Account', detail: 'Broad trade-balance record combining goods/services exports, income, and transfers.' },
      ] },
      { id: 'trade-policy', title: 'Aggregate Gains vs. Local Pain', paragraphs: [
        'Smart trade policy pairs open markets with robust retraining and wage-insurance buffers for displaced regions.'
      ], comparison: { heading: 'Trilemma Choices', columns: ['Example', 'Chosen Two', 'Sacrificed Leg'], rows: [['United States', 'Free capital + own rates', 'Floating dollar'], ['Eurozone member', 'Free capital + fixed euro', 'National rate'], ['China (partial)', 'Fixed/managed FX + own rates', 'Capital controls']] } },
    ],
    thinkers: [
      { name: 'David Ricardo', years: '1772–1823', contribution: 'Proved comparative advantage generates mutual gains from specialization and trade.' },
      { name: 'Robert Mundell', years: '1932–2021', contribution: 'Co-developed the open-economy IS–LM model and monetary trilemma.' },
    ],
    coreTerms: ['Comparative Advantage', 'Tariff', 'Monetary Trilemma', 'Current Account', 'Exchange Rate', 'Absolute Advantage'],
    takeaways: ['Comparative—not absolute—advantage determines mutually profitable specialization.', 'Tariffs transfer income visibly to protected firms while taxing dispersed consumers quietly.', 'Every open economy must surrender one corner of the monetary trilemma.'],
  },
  {
    id: 'econ-11', number: '11', slug: 'econometrics-natural-experiments-causal-inference', part: 'Macroeconomics & Policy', domain: 'Econometrics',
    title: 'Econometrics, Natural Experiments & Causal Inference',
    subtitle: 'Endogeneity, difference-in-differences, instrumental variables, RDD, and synthetic controls.',
    summary: 'Teasing real policy cause-and-effect out of messy non-experimental economic data.',
    readTime: '6 min read',
    sections: [
      { id: 'causal-toolkit', title: 'Beyond Correlation: Credibility Revolution', paragraphs: [
        'Prices, wages, and policies rarely vary randomly—*endogeneity* (reverse causality, omitted variables) fools naive regressions. Modern econometrics exploits *natural experiments* via *Difference-in-Differences* (DiD), *Regression Discontinuity Design* (RDD), and *Instrumental Variables* (IV) to mimic randomized trials in real-world data.'
      ], keyPoints: [
        { term: 'Difference-in-Differences', detail: 'Comparing treated vs. control trend changes before and after a policy shift.' },
        { term: 'Instrumental Variable', detail: 'External shock nudging treatment without directly affecting the outcome otherwise.' },
      ] },
      { id: 'rdd-synthetic', title: 'Cutoffs and Parallel Trends', paragraphs: [
        'RDD compares cases just above and below an arbitrary cutoff (e.g., scholarship score), yielding crystal-clear local causality. DiD holds valid *only* when both groups would have tracked parallel trends absent the policy.'
      ], keyPoints: [
        { term: 'Regression Discontinuity', detail: 'Causal design comparing units barely crossing a sharp assignment threshold.' },
        { term: 'Endogeneity', detail: 'Correlation between regressor and omitted error term biasing ordinary regression slopes.' },
      ] },
      { id: 'methods-grid', title: 'Identification Strategies', paragraphs: [
        'Good econometricians spend far more energy defending *identifying assumptions* than chasing complicated estimators.'
      ], comparison: { heading: 'Quasi-Experimental Designs', columns: ['Method', 'Key Assumption', 'Example'], rows: [['DiD', 'Parallel trends', 'State minimum-wage jump'], ['RDD', 'No threshold gaming', 'Test-score college aid'], ['IV', 'Exclusion restriction', 'Draft lottery & earnings']] } },
    ],
    thinkers: [
      { name: 'David Card & Alan Krueger', years: 'b. 1956 / 1961–2019', contribution: 'Pioneered natural-experiment DiD methods transforming labor economics.' },
      { name: 'Joshua Angrist & Guido Imbens', years: 'b. 1960 / b. 1963', contribution: 'Formalized local average treatment effects in instrumental variables.' },
    ],
    coreTerms: ['Difference-in-Differences', 'Instrumental Variable', 'Regression Discontinuity', 'Endogeneity', 'Parallel Trends', 'Natural Experiment'],
    takeaways: ['Naive regressions confuse selection and reverse causality with true policy impact.', 'DiD fails whenever treated regions were already diverging before the reform.', 'Sharp cutoff rules unlock near-experimental precision inside observational records.'],
  },
  {
    id: 'econ-12', number: '12', slug: 'behavioral-economics-inequality-development', part: 'Macroeconomics & Policy', domain: 'Behavioral & Development',
    title: 'Behavioral Economics, Inequality & Development',
    subtitle: 'Prospect theory, loss aversion, nudges, Lorenz/Gini inequality, and randomized development aid.',
    summary: 'Relaxing hyper-rational assumptions and uncovering what lifts nations from extreme poverty.',
    readTime: '7 min read', relatedModel: 'gini-lorenz',
    sections: [
      { id: 'behavioral', title: 'Loss Aversion, Present Bias, and Nudges', paragraphs: [
        'Real people deviate predictably from *Homo economicus*: losses hurt roughly twice as much as equal gains (*loss aversion*), immediate treats outweigh distant health (*present bias*), and *default options* dramatically sway retirement saving without banning choice (*nudges*).'
      ], keyPoints: [
        { term: 'Loss Aversion', detail: 'Asymmetric pain where a loss hurts substantially more than an equivalent gain delights.' },
        { term: 'Gini Coefficient', detail: 'Inequality index spanning 0 (perfect equality) to 1 (one household owns all).' },
      ] },
      { id: 'inequality-dev', title: 'Measuring Inequality and Global Development', paragraphs: [
        'Income distributions are mapped by the *Lorenz curve* and summarized by the *Gini coefficient*. In poor nations, randomized field trials (RCTs) shifted development economics from sweeping ideologies toward tested, practical levers—deworming, bednets, mobile money, and conditional cash transfers—alongside inclusive rule-of-law institutions.'
      ], keyPoints: [
        { term: 'Lorenz Curve', detail: 'Cumulative population share plotted against cumulative income share.' },
        { term: 'Nudge', detail: 'Choice-architecture tweak steering better decisions while preserving full opt-out freedom.' },
      ] },
      { id: 'dev-drivers', title: 'Growth vs. Redistribution', paragraphs: [
        'Rapid productivity growth lifted over a billion out of extreme poverty, while progressive safety nets buffer inequality and opportunity traps.'
      ], comparison: { heading: 'Development Levers', columns: ['Lever', 'Mechanism', 'Proven Payoff'], rows: [['Inclusive institutions', 'Secure property & rule of law', 'Sustained investment'], ['Health & schooling', 'Deworming, vaccines, tutoring', 'Lifelong earnings lift'], ['Direct cash / defaults', 'Autonomy + behavioral ease', 'Low-overhead resilience']] } },
    ],
    thinkers: [
      { name: 'Daniel Kahneman & Amos Tversky', years: '1934–2024 / 1937–1996', contribution: 'Created prospect theory mapping real human risk and loss biases.' },
      { name: 'Esther Duflo & Abhijit Banerjee', years: 'b. 1972 / b. 1961', contribution: 'Scaled randomized evaluations directly inside global anti-poverty policy.' },
    ],
    coreTerms: ['Loss Aversion', 'Gini Coefficient', 'Lorenz Curve', 'Nudge', 'Present Bias', 'Inclusive Institutions'],
    takeaways: ['Defaults and loss framing move real saving and health choices powerfully.', 'The Gini summarizes cumulative Lorenz-curve departure from equal income shares.', 'Field-tested micro-interventions outperform grandiose top-down aid blueprints.'],
  },
];
