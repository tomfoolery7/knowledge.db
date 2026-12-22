import type { ChapterDepthMap } from '../depthHelper';

export const ECONOMICS_DEPTH: ChapterDepthMap = {
  'econ-01': {
    0: [
      'Sunk costs are past, irrecoverable expenditures and therefore play no role in rational forward-looking decisions, even though human decision-makers routinely chase them out of loss aversion and self-justification. Marginal reasoning asks exclusively whether the next incremental unit generates more additional benefit than additional opportunity cost ($MB \\ge MC$), equating net benefit maximization with the point where marginal surplus reaches zero.',
    ],
    1: [
      'Along a concave production possibilities frontier (PPF), opportunity cost rises as output shifts toward one good because inputs are specialized: moving land best suited to timber into wheat yields diminishing extra bushels per acre foregone. Points inside the curve signify underutilized capacity or misallocated resources; outward shifts require capital accumulation, labor growth, or—most durably—technological and institutional improvements that raise total factor productivity.',
    ],
  },
  'econ-02': {
    0: [
      'Price elasticity measures percentage responsiveness rather than slope: $\\varepsilon_d = (\\Delta Q / Q)/(\\Delta P / P)$. Along a linear demand curve, the upper segment is elastic ($|\\varepsilon_d| > 1$, so raising price cuts total revenue) while the lower segment is inelastic ($|\\varepsilon_d| < 1$, so raising price boosts revenue). Elasticity hinges on substitute availability, budget share, and time horizon—gasoline demand is inelastic over a week but much more elastic over five years as drivers replace vehicles.',
    ],
    1: [
      'Economic tax incidence is independent of statutory liability: whether lawmakers formally collect a per-unit excise tax from buyers or sellers, the wedge drives equilibrium price up for consumers and net price down for producers in inverse proportion to their elasticities. The more inelastic side absorbs the larger share of the burden. Deadweight loss grows roughly with the square of the tax rate ($\\text{DWL} \\approx \\tfrac{1}{2} t^2 \\cdot \\frac{\\partial Q}{\\partial P}$), explaining why small broad-based taxes distort far less than high narrow rates.',
    ],
  },
  'econ-03': {
    0: [
      'At an interior consumer optimum, the marginal rate of substitution (the slope of the indifference curve, $MU_x / MU_y$) equals the relative market price ($P_x / P_y$), meaning the last dollar spent on every good delivers identical marginal utility. Indifference curves cannot cross under transitive, monotonic preferences, and their convexity reflects diminishing marginal rate of substitution—a preference for balanced bundles over extremes.',
    ],
    1: [
      'The envelope relationship links short-run and long-run average cost curves: in the short run at least one input (typically capital or plant size) is fixed, producing rising marginal costs once variable workers crowd the fixed plant. Because marginal cost pulls the average down whenever $MC < ATC$ and pulls it up when $MC > ATC$, the marginal cost curve always intersects both average variable cost and average total cost precisely at their minimums.',
    ],
  },
  'econ-04': {
    0: [
      'A profit-maximizing monopolist equates marginal revenue to marginal cost ($MR = MC$) rather than price to marginal cost, producing strictly less output and charging a markup governed by the Lerner index: $(P - MC)/P = -1/\\varepsilon_d$. In oligopoly, strategic interdependence replaces price-taking: Cournot firms choose quantities and achieve outcomes between monopoly and perfect competition, while homogeneous-good Bertrand rivals undercutting on price can collapse margins to $P = MC$ with just two firms unless capacity limits or differentiation intervene.',
    ],
    1: [
      'Coase’s theorem clarifies that externalities arise from missing or unenforceable property rights—if bargaining costs were zero and rights clearly assigned, private parties would negotiate to the efficient output regardless of initial allocation. In practice, high transaction costs, diffuse victims (e.g., global atmospheric carbon), and free-rider incentives block private bargaining, motivating Pigouvian taxes (setting price equal to marginal external damage), cap-and-trade permits (fixing quantity), or direct regulation.',
    ],
  },
  'econ-05': {
    0: [
      'A Nash equilibrium is not necessarily socially optimal, unique, or even pure-strategy: it simply requires that no player can unilaterally improve her payoff given every other player’s equilibrium strategy. In repeated interactions with sufficiently patient players (discount factor $\\delta$ near 1), the Folk Theorem shows that cooperation becomes self-enforcing under credible punishment strategies such as grim trigger or tit-for-tat—transforming a one-shot Prisoner’s Dilemma into sustained mutual restraint.',
    ],
    1: [
      'The Vickrey (second-price sealed-bid) auction illustrates incentive-compatible mechanism design: every bidder’s weakly dominant strategy is to bid her exact true valuation, because her own bid only determines whether she wins—never what she pays (the highest losing bid). Under independent private values with risk-neutral bidders, the Revenue Equivalence Theorem proves that standard English, Dutch, first-price, and second-price auctions all yield the exact same expected revenue to the seller.',
    ],
  },
  'econ-06': {
    0: [
      'George Akerlof’s used-car (“lemons”) model demonstrates how hidden quality unravels markets dynamically: buyers rationally price a car at the average quality of vehicles offered, driving high-quality owners out of the market, which lowers the remaining average quality and buyer willingness to pay further until trade collapses altogether. Real-world markets counteract unraveling through warranties, certified inspections, brand reputation, mandatory disclosures, and regulated minimum standards.',
    ],
    1: [
      'Credible signaling (Spence) works only when the signal is differentially costly: a university degree separates high- and low-productivity applicants even if coursework taught zero job skills, provided acquiring the degree is substantially less costly (in time, effort, or frustration) for higher-productivity types. Under moral hazard, optimal principal–agent contracts balance incentive intensity against risk-sharing, avoiding full variable pay whenever output is noisy and agents are risk-averse.',
    ],
  },
  'econ-07': {
    0: [
      'In the baseline Solow–Swan model with constant returns to scale $Y = A K^{\\alpha} L^{1-\\alpha}$, diminishing marginal returns to capital imply that savings alone cannot produce perpetual per-capita growth: higher investment raises the steady-state capital-to-labor ratio $k^*$ (a level effect), but at steady state investment per worker just offsets depreciation and population dilution ($s y^* = (n + \\delta) k^*$). Sustained long-run growth in living standards therefore requires continuous growth in total factor productivity $A$.',
    ],
    1: [
      'Endogenous growth theory (Romer) locates perpetual productivity growth in the non-rivalry of ideas: one firm’s blueprint or algorithm can be reused simultaneously by millions without depletion, generating increasing returns to scale across ideas plus rival inputs. Because ideas are frequently non-excludable once disclosed, competitive markets tend to under-invest in basic research relative to its social return—justifying public science funding, university grants, and carefully calibrated patent terms.',
    ],
  },
  'econ-08': {
    0: [
      'Modern commercial banks do not merely intermediate pre-existing vault cash; when an approved bank issues a loan, it simultaneously credits a new deposit liability on the borrower’s account, expanding broad money ($M_2$). Central banks steer this credit-creation process primarily via short-term policy interest rates (and reserves remuneration), which adjust borrowing costs across mortgages, corporate bonds, and exchange rates—subject to “long and variable” transmission lags of roughly 12–24 months.',
    ],
    1: [
      'Inflation expectations become self-fulfilling through wage- and price-setting contracts: if workers and firms expect 5% inflation next year, negotiated wages and menu prices incorporate that 5% shift automatically, turning a transient supply shock into persistent inflation. Conversely, nominal interest rates near the effective lower bound create deflationary risk because falling prices raise the real interest rate ($r = i - \\pi^e$) and swell real debt burdens, depressing investment and consumption simultaneously.',
    ],
  },
  'econ-09': {
    0: [
      'The fiscal multiplier depends acutely on monetary regime and economic slack. When an economy operates near full employment, deficit-financed spending crowds out private investment through higher real interest rates and yields a small multiplier; during a deep liquidity trap at the zero lower bound, central banks do not offset stimulus with rate hikes, pushing multipliers well above $1.0$. Automatic stabilizers (progressive income taxes and unemployment insurance) act immediately without legislative lag.',
    ],
    1: [
      'Debt-to-GDP dynamics obey $\\Delta b_t \\approx \\frac{r - g}{1 + g} b_{t-1} + d_t$, where $b$ is the debt ratio, $r$ the real interest rate on sovereign debt, $g$ real GDP growth, and $d$ the primary deficit (spending excluding interest minus revenue). Whenever $r < g$, a government can stabilize or even shrink its debt ratio while running modest primary deficits; if $r$ climbs persistently above $g$, primary surpluses become mathematically necessary to prevent explosive debt compounding.',
    ],
  },
  'econ-10': {
    0: [
      'Ricardo’s comparative advantage explains why trade benefits both economies even when one enjoys absolute advantage across every single sector: specialization depends strictly on relative opportunity costs, not absolute labor productivity. However, the Stolper–Samuelson result clarifies the internal distributional conflict inside each country—opening to trade raises real returns to the domestically abundant factor (e.g., skilled capital in high-income nations) while depressing real wages of the scarce factor competing directly with imports.',
    ],
    1: [
      'The Mundell–Fleming impossible trinity states that a country cannot simultaneously maintain (1) a fixed exchange rate, (2) free cross-border capital mobility, and (3) an independent domestic monetary policy. Any attempt to hold all three invites speculative arbitrage: raising domestic rates to cool inflation attracts foreign capital inflows, forcing the central bank either to print currency to defend the peg (forfeiting autonomy) or impose capital controls (or let the currency float).',
    ],
  },
  'econ-11': {
    0: [
      'Simple OLS regressions suffer from omitted-variable bias, reverse causality, and selection bias whenever treatment is chosen rather than assigned. Natural experiments approximate random assignment: instrumental variables (IV) isolate exogenous variation in treatment that satisfies relevance and the exclusion restriction—meaning the instrument affects the outcome exclusively through the treatment channel and not via unobserved confounders.',
    ],
    1: [
      'Difference-in-differences (DiD) estimates causal effects by comparing pre-to-post outcome changes in a treated group against changes in an untreated control group, relying on the untestable parallel-trends assumption (often probed via event-study pre-trend plots). Regression discontinuity designs (RDD) exploit sharp institutional thresholds—such as test-score cutoffs or age eligibility—comparing observations just above and just below the line where assignment is effectively as good as random.',
    ],
  },
  'econ-12': {
    0: [
      'Prospect theory (Kahneman & Tversky) replaces expected utility defined over final wealth with value defined over gains and losses relative to a reference point: the value function is concave for gains, convex for losses (inducing risk-seeking behavior to avoid sure losses), and roughly twice as steep on the loss side as the gain side. Combined with hyperbolic/present-biased discounting ($\\beta < 1$ in quasi-hyperbolic models), this explains why people procrastinate on retirement saving and over-pay for immediate convenience.',
    ],
    1: [
      'Standard poverty and inequality metrics capture distinct slices of well-being: the Gini coefficient summarizes relative dispersion across the full Lorenz curve, whereas absolute poverty headcounts track households below a purchasing-power-parity (PPP) income floor. Randomized controlled trials (RCTs) in development economics revealed that targeted, friction-reducing interventions—deworming, bed nets, conditional cash transfers, and mobile money—often outperform sweeping top-down infrastructure projects.',
    ],
  },
};
