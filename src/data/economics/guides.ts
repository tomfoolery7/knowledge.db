import type { ChapterGuideMap } from '../depthHelper';

export const ECONOMICS_GUIDES: ChapterGuideMap = {
  'econ-01': {
    fromScratch: [
      'Economics is the study of how people, families, firms, and societies allocate scarce resources—time, land, money, attention, raw materials—when wants exceed what is immediately available. Notice it is not strictly "the study of stocks and money." Every decision involves a tradeoff: saying yes to one hour of studying automatically means saying no to one hour of sleep, work, or leisure.',
      'Economists name that hidden cost *opportunity cost*—the value of the **next best** alternative you gave up. Smart decision-making also ignores *sunk costs* (money or effort already spent that cannot be recovered, like a non-refundable movie ticket) and instead thinks *at the margin*: asking whether one *extra* hour, dollar, or unit delivers more benefit than cost.',
    ],
    analogy:
      'Life has no free coupons: even a "free" lunch across town quietly charges you the hour you spent walking there and the alternative lunch or nap you surrendered.',
    workedExample: {
      title: 'Computing true opportunity cost of attending a year of college',
      setup:
        'A student pays \\$20,000 in tuition and books, \\$12,000 in apartment rent and food (identical if working), and turns down a \\$35,000 full-time job for the year.',
      steps: [
        'Count explicit additional costs: \\$20,000 tuition/books. (Living costs are NOT an extra cost of college since you must eat and sleep either way.)',
        'Count implicit opportunity cost: \\$35,000 in forgone salary.',
        'Total economic cost for the year = $\\$20{,}000 + \\$35{,}000 = \\$55{,}000$.',
        'Decision rule: compare that marginal cost against the *expected present value* of higher lifetime earnings plus non-monetary benefits of learning.',
      ],
      result:
        'Accounting costs only track receipts that leave your bank account; economic costs track every valuable alternative you truly sacrifice.',
    },
    deepDive: [
      'Formally, choice theory models a rational agent with complete, transitive preferences over bundles represented by a utility function $U(x_1, x_2)$ maximized subject to a budget constraint $p_1 x_1 + p_2 x_2 \\le I$. The Lagrangian first-order condition yields the equimarginal principle: $\\frac{MU_1}{p_1} = \\frac{MU_2}{p_2}$ (the last dollar spent on every good buys the same marginal satisfaction). The production possibilities frontier (PPF) visualizes scarcity, productive efficiency (on the curve), and increasing opportunity cost (bowed-out shape due to specialized resources).',
      'Critiques matter just as much as the core model: normative vs. positive economics must be kept strictly separate (efficiency $\\neq$ equity/fairness), and Homo economicus assumes unbounded computation and consistent preferences that real humans systematically bend under present bias, framing, and social norms.',
    ],
    commonPitfall:
      'Staying in a miserable job, project, or movie simply "because I already invested three years / \\$20" (the sunk-cost fallacy)—past sacrifices are gone regardless; only future marginal benefits vs. future marginal costs matter.',
    frontier:
      'Integrating attention, time-scarcity, and ecological planetary limits alongside traditional GDP-style resource accounting.',
  },
  'econ-02': {
    fromScratch: [
      'In a competitive market, price acts like a decentralized coordinator between buyers and sellers. The *law of demand* says higher prices generally make buyers want less (holding other things equal); the *law of supply* says higher prices generally induce sellers to produce more. Equilibrium occurs right where the two curves cross—quantity demanded equals quantity supplied, leaving neither pileups of unsold goods (surpluses) nor empty shelves (shortages).',
      '*Elasticity* measures sensitivity: how sharply does quantity jump when price moves 1%? Necessities with few substitutes (like insulin or gasoline tomorrow morning) are *inelastic*—buyers barely cut back even if prices double. Luxuries or easily swapped goods (like one specific brand of orange juice) are *elastic*—a tiny price hike sends shoppers straight to rivals.',
    ],
    analogy:
      'Price works like a thermostat for scarcity: if a frost destroys half the orange crop, a rising price quietly warns shoppers to economize while encouraging distant groves to ship extra crates—without any central planner drafting memos.',
    workedExample: {
      title: 'Solving for linear market equilibrium and tax incidence',
      setup:
        'Suppose coffee demand is $Q_d = 100 - 2P$ and supply is $Q_s = 20 + 2P$ (price $P$ in dollars, quantity $Q$ in millions of cups).',
      steps: [
        'Set $Q_d = Q_s$: $100 - 2P = 20 + 2P \\implies 80 = 4P \\implies P^* = \\$20$, and $Q^* = 60$ units.',
        'Now impose a \\$4 per-unit tax paid legally by sellers: sellers only receive $P_b - 4$, so $Q_s = 20 + 2(P_b - 4) = 12 + 2P_b$.',
        'Solve new equilibrium: $100 - 2P_b = 12 + 2P_b \\implies 4P_b = 88 \\implies P_b = \\$22$ (buyers pay \\$2 more) and sellers keep $P_s = \\$22 - \\$4 = \\$18$ (\\$2 less).',
        'Check new quantity: $Q_{\\text{tax}} = 56$ units—creating a deadweight loss triangle $\\frac{1}{2} \\times \\$4 \\times (60 - 56) = \\$8$ from mutually beneficial trades prevented.',
      ],
      result:
        'Regardless of *who* legally writes the check to the tax agency, the economic burden falls more heavily on whichever side (buyers or sellers) is more *inelastic*—less able to walk away.',
    },
    deepDive: [
      'A classic error is confusing a *movement along* a curve (caused strictly by a change in the good\'s own price) with a *shift of* the entire curve (caused by income, tastes, input costs, expectations, or technology). Price elasticity of demand is defined as $E_d = \\frac{\\partial Q}{\\partial P} \\frac{P}{Q}$; total revenue peaks right at unit elasticity ($|E_d| = 1$) where marginal revenue crosses zero.',
      'Price ceilings (below equilibrium, e.g., binding rent caps) and price floors (above equilibrium, e.g., binding crop supports) generate predictable tradeoffs: non-price rationing (queues, lotteries, black markets, quality deterioration) and deadweight loss—though empirical labor economics notes that modest minimum-wage floors in *monopsonistic* (single/dominant employer) markets can actually *raise* both wages and employment rather than cutting jobs.',
    ],
    commonPitfall:
      'Assuming a "shortage" means the world literally ran out—in market economics, a shortage strictly means demand exceeds supply *at the current artificially capped price*.',
    frontier:
      'Using real-time digital scanner and ride-hail surge-pricing data to measure high-frequency dynamic elasticities and algorithmic collusion risks.',
  },
  'econ-03': {
    fromScratch: [
      'Why do diamonds cost vastly more than water even though water keeps you alive? The answer lies in *marginal utility*—the satisfaction from one **additional** unit. Because water is usually abundant, your hundredth gallon is used to rinse a driveway (tiny marginal value); because diamonds are scarce, one extra diamond carries high marginal value.',
      'On the business side, smart producers ignore average costs when deciding whether to accept one extra order and compare *marginal revenue* ($MR$, extra cash brought in) against *marginal cost* ($MC$, extra cost to build one more unit). As long as $MR > MC$, producing one more unit adds profit; profit peaks right where $MR = MC$.',
    ],
    analogy:
      'Adding an extra passenger to a half-empty airline flight costs almost nothing (a bag of pretzels and a drop of jet fuel), so even a discount seat covering marginal cost helps—even though it sits far below the plane\'s *average* cost per ticket.',
    workedExample: {
      title: 'Separating income and substitution effects when wages jump',
      setup:
        'A freelance illustrator\'s hourly rate doubles from \\$50 to \\$100. Should she automatically work more hours?',
      steps: [
        'Substitution effect: each hour of leisure now costs \\$100 of lost income instead of \\$50—leisure looks pricier, pulling her to work *more* hours.',
        'Income effect: she feels richer overall and wants to buy more of every good she enjoys—including free time/leisure—pulling her to work *fewer* hours.',
        'Compare the two opposing forces: at low baseline income, substitution dominates (she takes more shifts).',
        'At very high income, the income effect can overtake substitution—creating a "backward-bending" labor supply curve where higher pay leads to *fewer* hours worked.',
      ],
      result:
        'Price changes always carry two simultaneous tug-of-wars: relative trade-off shifts (substitution) plus purchasing-power shifts (income).',
    },
    deepDive: [
      'Mathematically, consumer optimization places an indifference curve tangent to the budget line: $\\text{MRS}_{1,2} = \\frac{MU_1}{MU_2} = \\frac{p_1}{p_2}$. The Slutsky equation decomposes total demand response cleanly: $\\frac{\\partial x_i}{\\partial p_j} = \\frac{\\partial h_i}{\\partial p_j} - x_j \\frac{\\partial x_i}{\\partial I}$, clarifying rare *Giffen goods* (strongly inferior staples where negative income effect overwhelms substitution).',
      'On the production side, diminishing marginal returns drive upward-sloping short-run $MC$ curves intersecting average total cost ($ATC$) and average variable cost ($AVC$) at their exact minimums. A firm shuts down immediately in the short run only if price drops below $AVC$ (losing more per unit than walking away and eating fixed costs); in the long run, it exits if $P < ATC$.',
    ],
    commonPitfall:
      'Setting output to minimize average cost or maximize revenue rather than equating $MR = MC$—chasing maximum top-line sales often destroys bottom-line profit on the last expensive units.',
    frontier:
      'Estimating heterogeneous demand structures via random-coefficient discrete-choice models (BLP) used in modern antitrust merger analysis.',
  },
  'econ-04': {
    fromScratch: [
      'Not all businesses face fierce competition. Economists map markets along a spectrum: *perfect competition* (countless tiny wheat farmers selling identical grain with zero price power), *monopolistic competition* (coffee shops differentiating slightly), *oligopoly* (a handful of giant airlines or smartphone makers watching every rival move), and *monopoly* (a single supplier with steep barriers blocking newcomers).',
      'Even perfectly competitive markets can fail when prices leave out third-party consequences called *externalities*. A factory dumping soot into a river charges buyers for steel but **not** for downstream asthma or dead fish (a negative externality), causing too much pollution. Conversely, vaccinations protect unvaccinated neighbors too (a positive externality), causing too little uptake if left purely to private wallets.',
    ],
    analogy:
      'A negative externality is like playing loud drums in an apartment at 3 AM: you enjoy all the music yourself while forcing every sleeping neighbor to pay the noise bill.',
    workedExample: {
      title: 'Fixing a negative pollution externality with a Pigouvian tax',
      setup:
        'A chemical plant causes \\$20 of downstream health damage per barrel produced (marginal external cost, $MEC$). Private marginal cost is $PMC = 2Q$ and market demand is $P = 100 - Q$.',
      steps: [
        'Find unregulated market outcome ($P = PMC$): $100 - Q = 2Q \\implies Q_m = 33.3$ barrels at $P_m = \\$66.7$.',
        'Add external damage to find true social marginal cost: $SMC = PMC + MEC = 2Q + 20$.',
        'Find socially optimal output ($P = SMC$): $100 - Q = 2Q + 20 \\implies 3Q = 80 \\implies Q^* = 26.7$ barrels.',
        'Impose a corrective Pigouvian tax equal to $MEC = \\$20$/barrel: private cost now mirrors social cost, guiding the market directly to $Q^* = 26.7$ without banning the industry outright.',
      ],
      result:
        'Internalizing externalities aligns private profit motives with total social welfare—unlike blunt bans that destroy high-value production too.',
    },
    deepDive: [
      'A monopolist restricts quantity below the competitive level so that $MR = MC < P$, generating markup $\\frac{P - MC}{P} = \\frac{1}{|E_d|}$ (the Lerner Index) and deadweight loss—unless natural-monopoly economies of scale (falling $ATC$, like municipal water grids) justify single-network infrastructure paired with rate-of-return or price-cap regulation. Public goods combine *non-rivalry* (one person consuming does not deplete another\'s share, like a lighthouse beam or theorem) and *non-excludability*, creating the free-rider problem.',
      'The Coase Theorem shows that *if* property rights are cleanly defined and transaction costs are zero, bargaining achieves efficient externality levels regardless of who owns the right. In the messy real world where bargaining among millions of commuters or atmospheric emitters carries huge transaction costs, economists weigh Pigouvian taxes against tradable cap-and-trade permits (Weitzman\'s "prices vs. quantities" rule depending on relative marginal-cost vs. marginal-damage slopes).',
    ],
    commonPitfall:
      'Claiming the optimal amount of pollution is strictly zero—driving pollution to literal zero usually shuts down hospitals, food transport, and electricity; optimal policy balances marginal abatement cost against marginal damage avoided.',
    frontier:
      'Evaluating multi-sided digital platform monopolies where network effects and "zero-price" consumer products break traditional price-hike antitrust tests.',
  },
  'econ-05': {
    fromScratch: [
      'Whenever your best choice depends on what *other* smart players choose—pricing a competitor\'s flight, bidding in an auction, negotiating a treaty, or merging onto a highway—you are inside *game theory*. A *Nash equilibrium* is a resting point where nobody can improve their own outcome by changing **only their own** strategy given what everyone else is doing.',
      'Crucially, Nash equilibrium does NOT always mean the best outcome for everyone! In the classic Prisoner\'s Dilemma, both suspects betray each other because betraying pays better no matter what the partner picks—trapping both in a worse jail sentence than if they had quietly stayed silent. *Mechanism design* ("reverse game theory") flips the script: instead of analyzing fixed rules, you design auction, matching, or voting rules so self-interested players voluntarily reveal the truth and cooperate.',
    ],
    analogy:
      'Driving on the right side of the road is a Nash equilibrium: even if you prefer the left, switching lanes alone in oncoming traffic guarantees disaster—nobody gains by deviating solo.',
    workedExample: {
      title: 'Finding why a second-price (Vickrey) auction rewards total honesty',
      setup:
        'You truly value a rare painting at \\$1,000. In a sealed-bid second-price auction, the highest bidder wins but pays only the **second-highest** bid.',
      steps: [
        'Test underbidding (say \\$800): you never save money when you already win (since price depends on the *other* bidder!), and if someone bids \\$900, you lose a painting worth \\$1,000 to you.',
        'Test overbidding (say \\$1,200): if the runner-up bids \\$1,100, you "win" at \\$1,100 for a painting worth only \\$1,000—losing \\$100.',
        'Check bidding true value (\\$1,000): you win every time the highest rival bids below \\$1,000 (profiting!) and lose every time the rival bids above \\$1,000 (avoiding overpayment).',
      ],
      result:
        'Bidding your exact true value is a *dominant strategy*—no guessing rivals\' psychology required—demonstrating incentive compatibility in mechanism design.',
    },
    deepDive: [
      'Game theory classifies games along simultaneity (normal-form matrices vs. extensive-form trees solved by backward induction to refine into Subgame Perfect Equilibria, ruling out non-credible threats), information completeness, and repetition. By the Folk Theorem, infinitely (or indefinitely) repeated Prisoner\'s Dilemmas with sufficiently patient players ($\\delta$ close to 1) sustain cooperative equilibria via trigger strategies like grim-trigger or tit-for-tat.',
      'Real-world mechanism design achieved landmark wins in kidney-exchange matching cycles, Nobel-recognized Deferred Acceptance (Gale–Shapley) medical residency matching (stable matching eliminating unraveling), and FCC radio-spectrum auctions—while uncovering limits like Myerson–Satterthwaite impossibility (private bargaining cannot simultaneously guarantee full efficiency, voluntary participation, and balanced budgets under private valuations).',
    ],
    commonPitfall:
      'Confusing a Nash equilibrium with a socially optimal (Pareto-efficient) outcome—arms races, overfishing, and negative campaign ads are all classic traps where rational self-defense hurts everyone collectively.',
    frontier:
      'Designing collusion-resistant decentralized protocols and AI-agent auction ecosystems where automated repricers learn tacit supracompetitive pricing.',
  },
  'econ-06': {
    fromScratch: [
      'Standard supply-and-demand charts assume buyers and sellers know the exact quality of everything being traded. In real life, information is lopsided (*asymmetric*). Two classic breakdowns follow: *adverse selection* happens **before** a deal—like a used-car lot where sellers know which cars are rusty "lemons," causing cautious buyers to offer low average prices that drive *good* cars right off the market.',
      '*Moral hazard* happens **after** a deal—when someone insulated from downside risk takes riskier choices, like a driver speeding slightly more with full insurance or a bank gambling recklessly expecting a government bailout. Markets survive these gaps via *signaling* (credible costly proof like warranties or college degrees) and *screening* (deductibles, credit checks, trial periods).',
    ],
    analogy:
      'If a restaurant lets diners pay an average bill split blindly across the whole table, big spenders order lobster while frugal diners stop coming—that is adverse selection turning an honest dinner into a runaway "lemons" market.',
    workedExample: {
      title: 'Why health insurance mandates address adverse selection spirals',
      setup:
        'An insurer charges everyone the community average expected claim of \\$5,000/year. Half the town is low-risk (\\$2,000 expected claims) and half is high-risk (\\$8,000 expected claims).',
      steps: [
        'Low-risk healthy residents notice \\$5,000 exceeds their \\$2,000 expected cost, so many drop out.',
        'The remaining pool skews heavily toward high-risk residents—pushing the insurer\'s average claim up toward \\$8,000.',
        'To break even, the insurer raises premiums toward \\$8,000, triggering even more healthy people to leave ("death spiral").',
        'Policy tools counter this: risk-pool mandates, employer group plans, subsidies, or separating contracts (high-deductible vs. full-coverage plans).',
      ],
      result:
        'Without screening or broad pooling, hidden private risk information can unravel mutually beneficial insurance markets entirely.',
    },
    deepDive: [
      'Spence\'s job-market signaling model reveals a subtle twist: even if a costly diploma adds *zero* direct job skill, it acts as a separating equilibrium if and only if earning it is cheaper (less painful) for high-productivity workers than low-productivity workers (single-crossing property). Meanwhile, principal–agent models (e.g., shareholders hiring a CEO) formalize moral hazard via an incentive-compatibility constraint plus participation constraint, demonstrating the fundamental *risk–incentive tradeoff* when output mixes effort with unpredictable noise.',
      'Stiglitz and Weiss proved asymmetric information causes *credit rationing* in lending: raising interest rates blindly attracts riskier borrowers (adverse selection) and pushes borrowers into riskier projects (moral hazard), meaning banks sometimes rationally refuse loans altogether rather than clearing the market with higher rates.',
    ],
    commonPitfall:
      'Assuming "moral hazard" means immoral cheating—it is simply an incentive shift triggered by unobservable actions when someone else absorbs part of the risk.',
    frontier:
      'Studying how opaque AI credit scores and genomic health predictors sharpen risk classification—erasing traditional insurance pooling unless privacy rules step in.',
  },
  'econ-07': {
    fromScratch: [
      'Macroeconomics zooms out from single shops to measure the entire national economy. Its centerpiece gauge is *Gross Domestic Product (GDP)*: the total market value of all *final* goods and services produced inside a country during a year, summed as $Y = C + I + G + (X - M)$ (household Consumption + business Investment + Government purchases + Net Exports). Notice intermediate parts (like tires sold to a carmaker) are excluded so they are not double-counted.',
      'Over decades, what actually lifts everyday living standards is not printing cash or reshuffling shares—it is *productivity*: how much useful output one hour of human labor generates using better tools, education, infrastructure, and ideas. Small annual growth differences compound wildly thanks to the Rule of 70 ($\\text{years to double} \\approx 70 / \\text{growth \\%}$).',
    ],
    analogy:
      'GDP is like measuring the speed and volume of traffic flowing through a city\'s factory gates: it tells you reliably how busy the economy is, even though it ignores unpaid home cooking, quiet parks, pollution cleanup, and how fairly the groceries get split.',
    workedExample: {
      title: 'Separating real growth from nominal inflation illusion',
      setup:
        'An economy produces 100 loaves of bread at \\$2 each in Year 1 ($\\$200$ GDP), and 102 loaves at \\$3 each in Year 2 ($\\$306$ GDP). A headline cheers "GDP surged 53%!"',
      steps: [
        'Nominal GDP (using current prices) jumped from \\$200 to \\$306 (+53%).',
        'Real GDP holds prices constant at Year 1\'s \\$2 base: Year 2 real output $= 102 \\times \\$2 = \\$204$.',
        'True real economic growth $= (204 - 200)/200 = +2\\%$.',
        'The remaining jump reflects pure price inflation: GDP deflator $= (306/204) \\times 100 = 150$ (+50% prices).',
      ],
      result:
        'Whenever headlines quote dollar growth over time, always strip out inflation first—only *real* output measures extra stuff people can actually eat, wear, and use.',
    },
    deepDive: [
      'In the Solow–Swan growth model ($Y = A F(K, L)$), capital accumulation faces diminishing marginal returns: saving more raises steady-state income *levels*, yet once depreciation offsets new investment ($s f(k) = (n + \\delta) k$), sustained per-capita *growth* stops unless total factor productivity ($A$—technological ideas) keeps rising. Endogenous growth theory (Romer) explains *why* ideas escape diminishing returns: knowledge is *non-rival*, yielding increasing returns across society even if patents temporarily restrict access.',
      'GDP omits non-market household care, leisure gains, ecological depletion, underground cash transactions, and distribution (median vs. mean income). Modern national accounts augment GDP with purchasing-power-parity (PPP) adjustments for international comparisons, chained-dollar indices, and satellite metrics tracking human development and wealth depreciation.',
    ],
    commonPitfall:
      'Invoking the "broken window fallacy"—claiming wars, hurricanes, or vandalism are "good for the economy" because GDP counts the repair bill while completely ignoring the destroyed wealth and foregone productive investment.',
    frontier:
      'Measuring productivity inside free ad-supported digital goods (open-source software, Wikipedia, search) and AI automation where market prices drop toward zero.',
  },
  'econ-08': {
    fromScratch: [
      'Money solves the clumsy hurdle of bartering ("I\'ll trade three chickens if you have shoes *and* want chickens"). Good money plays three jobs: *medium of exchange* (accepted everywhere), *unit of account* (common yardstick for prices and debt), and *store of value* (retains purchasing power over time). Modern fiat money carries no intrinsic gold value; its worth rests on shared trust, legal tax obligations, and disciplined supply.',
      'Most spendable money today is actually created inside *commercial banks* when they issue loans—depositing funds into a borrower\'s checking account while keeping only a slice as liquid reserves (*fractional-reserve banking*). When total spending chases limited goods too fast, *inflation* erodes purchasing power; when spending dries up across the whole economy, *recessions* leave workers idle and factories dark.',
    ],
    analogy:
      'Money works like oil inside an engine: too little starves moving gears and locks up production (deflation/recession); flooding it endlessly past physical capacity overheats the seals (inflation).',
    workedExample: {
      title: 'Why deflation hurts indebted households faster than mild inflation',
      setup:
        'A homeowner holds a fixed \\$300,000 mortgage and earns \\$75,000/year. Prices and wages suddenly fall 10% across the entire economy.',
      steps: [
        'Watch the *nominal* paycheck shrink 10% to \\$67,500.',
        'Watch the fixed *nominal* mortgage balance stay frozen at \\$300,000—it did NOT fall 10%.',
        'Measure real debt burden: debt-to-income jumps from $4.0\\times$ to $4.44\\times$ overnight.',
        'Consumers freeze purchases expecting cheaper prices tomorrow, pushing sales down further into Fisher\'s *debt-deflation spiral*.',
      ],
      result:
        'Central banks aim for low, steady positive inflation (typically ~2%) rather than literal zero because deflation raises real debts and triggers downward demand spirals.',
    },
    deepDive: [
      'The Quantity Theory identity ($MV = PY$) highlights that velocity ($V$, turnover rate of money) fluctuates wildly during financial panics—breaking any naive one-to-one rule linking central-bank base money to immediate inflation (as post-2008 quantitative easing demonstrated). Expectations sit at the core of the modern Phillips Curve: $\\pi_t = \\pi_t^e - \\alpha(u_t - u^*) + \\nu_t$, distinguishing demand-pull overheating from cost-push supply shocks ($\\nu_t$, like oil embargoes) that produce painful *stagflation*.',
      'Banking remains inherently fragile due to *maturity transformation*: borrowing short-term liquid deposits payable on demand while lending long-term illiquid mortgages. Under Diamond–Dybvig run dynamics, even a *solvent* bank can collapse if depositors fear everyone else will withdraw first—explaining deposit insurance and central-bank lender-of-last-resort backstops.',
    ],
    commonPitfall:
      'Confusing a *lower inflation rate* (disinflation—prices still rising, just slower) with *falling prices* (deflation)—voters routinely expect prices to return to old pre-surge levels even after inflation cools back to 2%.',
    frontier:
      'Balancing central bank digital currencies (CBDCs), instant digital bank-run speeds, and anchoring inflation expectations during repeated climate and geopolitical supply shocks.',
  },
  'econ-09': {
    fromScratch: [
      'When recessions strike, governments carry two big stabilization levers. *Monetary policy* is run by an independent central bank adjusting short-term interest rates (making borrowing cheaper to spur homes, factories, and hiring during slumps—or dearer to cool overheating inflation). *Fiscal policy* is run by elected legislatures adjusting government spending and taxes directly.',
      'Crucially, government budgets do NOT behave like an ordinary household checkbook. A family cannot print its own currency, and cutting family spending during hard times shrinks only one household\'s dinner table. When every household, firm, and government simultaneously slashes spending in a recession, one person\'s cut *is* another person\'s lost paycheck (*paradox of thrift*), deepening the crash.',
    ],
    analogy:
      'Monetary policy is tapping the gas pedal gently via borrowing rates; fiscal policy is stepping directly onto the road to push a stalled car uphill when interest rates are already sitting near the floor at zero.',
    workedExample: {
      title: 'Computing the Keynesian spending multiplier under slack capacity',
      setup:
        'An idle recessionary economy has a marginal propensity to consume ($\\text{MPC}$) of $0.75$—households spend 75 cents of every extra dollar earned and save 25 cents. Government builds \\$100B of bridges.',
      steps: [
        'Round 1: \\$100B pays construction workers and suppliers.',
        'Round 2: workers spend 75% (\\$75B) at local grocers and shops.',
        'Round 3: grocers spend 75% of \\$75B (\\$56.25B), and the ripple continues infinitely: $100(1 + 0.75 + 0.75^2 + \\dots)$.',
        'Sum the geometric series: multiplier $= \\frac{1}{1 - \\text{MPC}} = \\frac{1}{1 - 0.75} = 4$ (ignoring taxes/imports, which shrink real-world open-economy multipliers closer to ~0.8–1.8).',
      ],
      result:
        'When factories sit idle, targeted fiscal spending generates cascading income—whereas at *full employment*, the same spending simply crowds out private investment and fuels inflation.',
    },
    deepDive: [
      'In the New Keynesian framework, central banks navigate monetary rules like the Taylor Rule ($i_t = r^* + \\pi_t + 0.5(\\pi_t - \\pi^*) + 0.5 y_t$) while guarding independence from short-term electoral pressure (time-inconsistency problem, Kydland–Prescott). At the Effective Lower Bound (ELB / near-zero rates), standard rate cuts stall, elevating fiscal multipliers and unconventional tools (forward guidance, quantitative easing).',
      'Sovereign debt sustainability hinges not on raw debt size alone, but on the dynamic relationship between the average interest rate paid on debt ($r$) and nominal GDP growth ($g$): $\\Delta b_t = \\frac{r - g}{1 + g} b_{t-1} + d_t$ (where $b$ is debt/GDP and $d$ is the primary deficit). When $r < g$, moderate debt ratios stabilize passively; when interest rates spike past growth ($r > g$), primary surpluses become mathematically required to prevent explosive debt paths—especially for countries borrowing in *foreign* currency ("original sin").',
    ],
    commonPitfall:
      'Viewing any government deficit as automatically reckless *or* claiming deficits never matter—timing (recession vs. boom), currency sovereignty, real interest rates ($r - g$), and whether borrowing buys productive assets vs. recurring consumption decide everything.',
    frontier:
      'Understanding why equilibrium neutral real rates ($r^*$) shifted downward for decades before swinging sharply amid higher deficits, demographics, and energy capex.',
  },
  'econ-10': {
    fromScratch: [
      'Countries trade for the same reason neighbors specialize: nobody wants to sew their own shoes, grow their own coffee, and assemble their own laptop. The surprising insight—*comparative advantage* (David Ricardo)—shows trade benefits **both** nations even if Country A is faster and cheaper at making *everything*! What matters is not absolute speed, but who gives up *less of the other good* (lower opportunity cost) per unit produced.',
      'Exchange rates are simply the price of one nation\'s currency measured in another\'s—shifting continuously with trade demand, tourism, inflation gaps, and cross-border interest rates. Trade grows total global pie size, yet its gains are **never** split evenly automatically: consumers get cheaper goods while specific concentrated factory towns can suffer sudden job losses requiring real transition support.',
    ],
    analogy:
      'Even if a world-champion surgeon also happens to type twice as fast as her assistant, she still hires the assistant to type clinic notes—because every hour the surgeon spends typing costs her an hour of irreplaceable surgery.',
    workedExample: {
      title: 'Proving comparative advantage when one side beats the other at both tasks',
      setup:
        'Country A produces 10 cloth OR 10 wine per worker-day. Country B produces 2 cloth OR 6 wine per worker-day. Country A has *absolute advantage* in both!',
      steps: [
        'Compute opportunity cost of 1 cloth: Country A gives up $10/10 = 1.0$ wine; Country B gives up $6/2 = 3.0$ wine.',
        'Compute opportunity cost of 1 wine: Country A gives up $1.0$ cloth; Country B gives up $2/6 = 0.33$ cloth.',
        'Assign specialization: Country A has comparative advantage in cloth ($1 < 3$); Country B has comparative advantage in wine ($0.33 < 1$).',
        'Test trade at 1 cloth = 2 wine (strictly between 1 and 3): A sells 1 cloth and gets 2 wine (better than 1 domestic); B buys 1 cloth for 2 wine (better than 3 domestic).',
      ],
      result:
        'Both nations consume strictly *outside* their solo production frontiers even though Country B lagged absolutely in both industries.',
    },
    deepDive: [
      'Factor-endowment theory (Heckscher–Ohlin) and the Stolper–Samuelson theorem predict trade lifts real income of a country\'s *abundant* factor (e.g., high-skill capital in rich economies, low-wage labor in developing ones) while depressing its *scarce* factor—explaining sharp political backlash inside exposed manufacturing regions ("China shock" literature by Autor, Dorn, and Hanson). Modern "new trade theory" (Krugman) adds economies of scale and product variety to explain why similar wealthy nations trade cars *for* cars.',
      'Open-economy macroeconomics faces the *Impossible Trinity* (trilemma): a country can simultaneously maintain at most two of three goals—fixed exchange rate, free international capital movement, and independent domestic monetary policy. Meanwhile, balance-of-payments accounting enforces $CA + KA = 0$: a chronic trade deficit mirrors a net inflow of foreign capital (saving shortfall relative to domestic investment), not merely "unfair tariffs."',
    ],
    commonPitfall:
      'Scoring trade like a football game where exports are "points won" and imports are "points lost"—imports are literally the useful goods and inputs households receive in return for giving away exports.',
    frontier:
      'Reconciling efficiency gains from hyper-globalized supply chains with geopolitical resilience, friend-shoring, and carbon border-adjustment tariffs.',
  },
  'econ-11': {
    fromScratch: [
      'Unlike chemists who can run controlled lab experiments on identical beakers, economists cannot randomly assign half a country to a tax cut or crash a banking system to see what happens. *Econometrics* and modern *causal inference* tackle that hurdle using clever detective designs—looking for natural experiments where history, lotteries, or arbitrary borders treated otherwise similar people differently.',
      'Two workhorse tools lead the field. *Difference-in-differences (DiD)* compares how a treated state changed over time against an untreated neighboring state on the same pre-existing trend. *Regression discontinuity (RDD)* zooms in just above and below an arbitrary cutoff—like students scoring 799 vs. 801 on a scholarship exam—who are practically identical except for crossing the line.',
    ],
    analogy:
      'Checking whether a new fertilizer works by comparing a lush sunny valley to a rocky desert fails; checking a flat field split down the middle right where the delivery truck ran dry isolates the fertilizer itself.',
    workedExample: {
      title: 'Computing a Difference-in-Differences minimum-wage estimate',
      setup:
        'State T raises its minimum wage; neighboring State C does not. Average fast-food jobs per store move from 20 to 21 in State T, and from 22 to 24 in State C.',
      steps: [
        'Naive before-after in State T: $+1$ job (could just be a booming summer season!).',
        'Naive cross-state comparison afterward: $21 - 24 = -3$ jobs (ignores State C always had bigger stores!).',
        'Compute DiD: $(21 - 20) - (24 - 22) = (+1) - (+2) = -1$ job per store.',
        'Audit the *parallel trends* assumption: ask whether State T and C would have risen by the same $+2$ trend absent the wage hike.',
      ],
      result:
        'DiD strips out both permanent baseline differences between regions and shared seasonal shocks—living or dying on whether the control group tracks a plausible counterfactual trend.',
    },
    deepDive: [
      'The potential-outcomes framework (Rubin) defines the causal effect for unit $i$ as $\\tau_i = Y_i(1) - Y_i(0)$, exposing the *fundamental problem of causal inference*: we never observe both potential outcomes for the same person simultaneously. Instrumental Variables (IV) isolate exogenous variation ($Z$) affecting treatment ($D$) *only* through $D$ (exclusion restriction) and never directly on outcome $Y$, estimating a *Local Average Treatment Effect* (LATE) strictly for compliers—vulnerable to weak-instrument bias if the first-stage $F$-statistic is low.',
      'Modern econometric revolutions caution against blindly plugging staggered rollout dates into two-way fixed effects (TWFE) regressions (which can produce negative weighting bias under heterogeneous treatment effects) and distinguish *causal identification* ($\\hat{\\beta}$ recovering true policy effects) from *machine-learning prediction* ($\\hat{Y}$ minimizing out-of-sample error without caring why features correlate).',
    ],
    commonPitfall:
      'Throwing twenty extra control variables into a regression expecting "more controls = cleaner truth"—controlling for a *collider* (an outcome caused by both treatment and effect) or *mediator* (part of the causal pathway) actively **creates** fake bias where none existed.',
    frontier:
      'Combining randomized field trials (RCTs), synthetic controls, and structural economic models to predict general-equilibrium effects when small pilot programs scale nationwide.',
  },
  'econ-12': {
    fromScratch: [
      'Traditional economics offers crystal-clear math but sometimes predicts habits humans do not actually follow—like saving strictly smoothly from age 20 to 80 or never procrastinating. *Behavioral economics* blends psychology into economics, documenting *bounded rationality*, *present bias* (valuing \\$100 today overwhelmingly more than \\$110 next week, yet treating 52 vs. 53 weeks calmly), *loss aversion*, and *default effects* (vastly more workers join retirement plans when automatically enrolled with an opt-out box).',
      'Development and inequality economics asks the biggest human question of all: why are some nations ten or thirty times wealthier per person than others, and why do gaps persist *inside* rich nations? Modern consensus emphasizes *institutions* (secure rule of law, low corruption, public schooling, open courts) interacting with health, geography, capital, and targeted evidence-based antipoverty programs.',
    ],
    analogy:
      'A classic economist assumes humans walk cleanly up stairs using a calculator; a behavioral economist notices people reliably drift through whichever door is propped open right in front of them—so door hinges (*choice architecture*) matter as much as signs.',
    workedExample: {
      title: 'Why hyperbolic discounting causes chronic procrastination',
      setup:
        'A worker prefers \\$105 in 366 days over \\$100 in 365 days, yet prefers \\$100 *today* over \\$105 *tomorrow*.',
      steps: [
        'In standard exponential discounting ($\\delta^t$), a 1-day gap shrinks value by the exact same ratio whether it happens today or next year—preferences never flip.',
        'In quasi-hyperbolic ($\\beta$–$\\delta$) discounting, every future reward gets slapped with an extra immediacy penalty $\\beta < 1$ (say $\\beta = 0.7$).',
        'Check today vs. tomorrow: $100 > 0.7 \\times 105 = 73.5$ (grab cash now!).',
        'Check Day 365 vs. Day 366: both sit inside the future, so $\\beta$ cancels out—leaving $105 > 100$ (plan patiently for later!).',
      ],
      result:
        'Present bias explains why people simultaneously buy gym memberships for next month and hit snooze every single morning—driving demand for commitment devices.',
    },
    deepDive: [
      'Inequality is measured via the *Lorenz curve* and *Gini coefficient* ($G = 0$ perfect equality, $G = 1$ all income to one person), alongside top-income shares (e.g., top 1% pre-tax vs. post-tax/transfer) and *intergenerational mobility* (the Great Gatsby Curve plotting high inequality against lower mobility). Piketty famously highlighted $r > g$ (return to capital outpacing economic growth) as a structural driver of wealth concentration absent progressive taxation or growth shocks.',
      'In development economics, randomized controlled trials (Duflo, Banerjee, Kremer) test concrete micro-interventions—deworming pills, bed nets, conditional cash transfers, mobile banking—while critics warn RCTs can miss big macro questions (trade policy, industrial strategy, state capacity, historical colonial extraction). Meanwhile, nudge-policy meta-analyses reveal subtle choice-architecture nudges deliver smaller average effects than early hype once publication bias is removed, complementing rather than replacing taxes, subsidies, and safety nets.',
    ],
    commonPitfall:
      'Confusing *income* (annual flow of earnings) with *wealth* (accumulated stock of homes, pensions, businesses minus debts)—wealth inequality is almost always dramatically steeper than income inequality in every country.',
    frontier:
      'Designing durable institutions that raise living standards globally without exceeding atmospheric carbon budgets or triggering unsustainable demographic collapse.',
  },
};
