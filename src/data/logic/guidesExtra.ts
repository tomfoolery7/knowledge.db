import type { ChapterGuideMap } from '../depthHelper';

export const LOGIC_GUIDES_EXTRA: ChapterGuideMap = {
  'log-13': {
    fromScratch: [
      'Every time your computer adds two numbers or tests an `if` condition, it executes Boolean algebra on voltages ($0$ and $1$). Even better: Boolean algebra obeys exact mirror symmetry—swap AND with OR and $0$ with $1$, and every law stays true.',
      'Because extra gates cost silicon, power, and heat, chip designers simplify giant truth tables into tiny equivalent circuits using **Karnaugh maps** or automated optimizers.',
    ],
    analogy: 'Think of switches wired in **series** as AND (current flows only if *both* switches close) and switches in **parallel** as OR (current flows if *either* closes).',
    workedExample: {
      title: 'Simplifying a 3-Variable Circuit via Boolean Identities',
      setup: 'Minimize $F(A, B, C) = \\bar{A}BC + ABC + AB\\bar{C}$.',
      steps: [
        'Combine the first two minterms: $(\\bar{A} + A)BC = 1 \\cdot BC = BC$.',
        'Notice $ABC$ can be duplicated idempotently: $F = (\\bar{A}BC + ABC) + (ABC + AB\\bar{C})$.',
        'Factor the second pair: $AB(C + \\bar{C}) = AB$.',
      ],
      result: '$F = BC + AB = B(A + C)$—shrinking 3 three-input AND gates down to 1 OR and 1 AND gate.',
    },
    deepDive: [
      'Note the subtlety of **static-1 hazards** in real asynchronous hardware: if $B=1, A=1, C=1$ switches $A$ to $0$, both $AB$ and $BC$ overlap keeping $F=1$; whereas omitting consensus term $AC$ in $AB + \\bar{A}C$ lets a nanosecond glitch dip to $0$.',
      'Algebraically, **Stone duality** proves Boolean algebras aren’t just finite power sets: infinite ones correspond to clopen sets of Stone spaces (like the Cantor set), explaining compactness directly via Tychonoff’s theorem.',
    ],
    commonPitfall: 'Ordering Karnaugh map headers in binary ($00, 01, 10, 11$) instead of **Gray code** ($00, 01, 11, 10$). Binary puts $01$ and $10$ side-by-side (differing in *two* bits), destroying adjacency simplification.',
    frontier: 'Minimum Circuit Size Problem (MCSP)—deciding how small a Boolean circuit computes a given truth table—sits directly at the heart of modern complexity theory and cryptography.',
  },
  'log-14': {
    fromScratch: [
      'First-order logic talks about individual objects ("every *dog* barks"). Higher-order logic also lets you talk about *properties* and *sets* directly ("every *property* true of zero and preserved by $+1$ holds for every number").',
      'That boost pins down $\\mathbb{N}$ and $\\mathbb{R}$ uniquely—no weird infinite impostor models!—but it costs you complete mechanical proof rules.',
    ],
    analogy: 'Think of types like nested shipping crates: individuals go in level-$0$ boxes, sets of individuals in level-$1$ crates, sets of sets in level-$2$ containers. Because a crate can never fit inside itself, Russell’s paradox cannot even be packed.',
    workedExample: {
      title: 'Defining Equality via Leibniz’s Law in Second-Order Logic',
      setup: 'Define $x = y$ purely by quantifying over unary predicates $P$.',
      steps: [
        'Write $x =_{\\mathrm{def}} y \\;:\\iff\\; \\forall P\\,(P(x) \\leftrightarrow P(y))$ (identity of indiscernibles).',
        'Reflexivity: $P(x) \\leftrightarrow P(x)$ holds tautologically.',
        'Substitutivity: if $x = y$ and $Q(x)$, instantiating $P := Q$ yields $Q(y)$ immediately.',
      ],
      result: 'Higher-order logic defines identity, finiteness, and induction directly without adding primitive equality axioms.',
    },
    deepDive: [
      'Why does **Henkin semantics** restore completeness? Instead of requiring $\\forall P$ to range over the entire untamed power set $\\mathcal{P}(D)$, Henkin models specify an admissible subset $\\mathcal{D}_1 \\subseteq \\mathcal{P}(D)$ closed under comprehension—making SOL secretly behave like multi-sorted first-order logic.',
      'By **Lindström’s theorem**, any attempt to add even a simple operator like "there exist finitely many $x$" to first-order logic immediately breaks either compactness or Downward Löwenheim–Skolem.',
    ],
    commonPitfall: 'Assuming "higher-order" automatically means "no proof assistant works well on it." Isabelle/HOL and HOL Light formalize enormous bodies of calculus and computer-systems security inside Church’s Simple Types.',
    frontier: 'Bridging automated first-order resolution/SMT with higher-order proof obligations (higher-order superposition and neural tactic synthesis) is a leading frontier of formal verification.',
  },
  'log-15': {
    fromScratch: [
      'Whenever two logical formulas always imply each other, treat them as equal—just like treating $2/4$ and $1/2$ as the same fraction. Suddenly logic stops looking like grammar rules and turns into pure algebra.',
      'Different logics simply produce different kinds of algebras: classical logic produces Boolean algebras; intuitionistic logic produces Heyting algebras; modal logic adds extra operators.',
    ],
    analogy: 'Think of open sets on a rubber sheet as intuitionistic truth values: the "inside" of a region is definitely true, the "outside" definitely false, and the razor-thin **boundary line** sits in neither—showing visually why $p \\lor \\neg p$ fails constructively.',
    workedExample: {
      title: 'Refuting Excluded Middle in the Open-Set Heyting Algebra of $\\mathbb{R}$',
      setup: 'Let $U = (0, \\infty) \\subseteq \\mathbb{R}$. Compute $U \\cup \\neg U$ in the Heyting algebra $\\mathcal{O}(\\mathbb{R})$.',
      steps: [
        'In $\\mathcal{O}(\\mathbb{R})$, negation is the interior of the complement: $\\neg U = \\mathrm{int}(\\mathbb{R} \\setminus (0, \\infty)) = \\mathrm{int}((-\\infty, 0]) = (-\\infty, 0)$.',
        'Take the join (union): $U \\cup \\neg U = (-\\infty, 0) \\cup (0, \\infty) = \\mathbb{R} \\setminus \\{0\\}$.',
        'Since $0$ is missing, $U \\cup \\neg U \\neq \\mathbb{R} = \\top$.',
      ],
      result: 'Now compute $\\neg\\neg U = \\mathrm{int}(\\mathbb{R} \\setminus (-\\infty, 0)) = (0, \\infty) = U$; try $U = \\mathbb{R} \\setminus \\{0\\}$ to see $\\neg\\neg U = \\mathbb{R} \\neq U$!',
    },
    deepDive: [
      'Jónsson–Tarski duality extends Stone duality to modal logics: a Kripke frame $(W, R)$ dualizes to a complex Boolean algebra with operator $\\diamond X = \\{w \\in W : \\exists v \\in X,\\, wRv\\}$. This algebraic lens lets researchers prove Sahlqvist correspondence theorems cleanly.',
      'In databases, Edgar Codd’s relational algebra draws directly from Tarski’s relation and cylindric algebras—showing SQL `JOIN`, `SELECT`, and `PROJECT` are literally algebraic logic.',
    ],
    commonPitfall: 'Thinking Heyting implication $a \\to b$ equals $\\neg a \\lor b$. In $\\mathcal{O}(\\mathbb{R})$ with $a = b = \\mathbb{R} \\setminus \\{0\\}$, $a \\to a = \\mathbb{R}$ while $\\neg a \\lor a = \\mathbb{R} \\setminus \\{0\\}$.',
    frontier: 'Categorical algebraization (hyperdoctrines, Lawvere theories, and enriched residuated categories) generalizes Lindenbaum–Tarski to quantum and linear logics.',
  },
  'log-16': {
    fromScratch: [
      'Strip programming down to the absolute bare bones: no numbers, no arrays, no `if` statements, no loops—just anonymous one-argument functions $\\lambda x.\\,M$ and plugging an input into a function.',
      'Miraculously, that tiny three-rule language can simulate *every* program Python or C can run—and serves as the mathematical core of every functional language and proof assistant.',
    ],
    analogy: 'Think of $\\beta$-reduction as a strict mail-merge template: $(\\lambda x.\\,x + x)\\,5$ simply replaces every blank labeled $x$ with $5$ to produce $5 + 5$.',
    workedExample: {
      title: 'Computing $\\mathrm{NOT}\\,\\mathrm{TRUE}$ via Pure Lambdas',
      setup: 'Define $\\mathrm{TRUE} = \\lambda xy.\\,x$, $\\mathrm{FALSE} = \\lambda xy.\\,y$, and $\\mathrm{NOT} = \\lambda p.\\,p\\,\\mathrm{FALSE}\\,\\mathrm{TRUE}$.',
      steps: [
        'Plug $p := \\mathrm{TRUE}$: $(\\lambda p.\\,p\\,\\mathrm{FALSE}\\,\\mathrm{TRUE})\\,\\mathrm{TRUE} \\to_\\beta \\mathrm{TRUE}\\,\\mathrm{FALSE}\\,\\mathrm{TRUE}$.',
        'Expand $\\mathrm{TRUE}$: $(\\lambda xy.\\,x)\\,\\mathrm{FALSE}\\,\\mathrm{TRUE}$.',
        'Substitute $x := \\mathrm{FALSE}$ and $y := \\mathrm{TRUE}$, keeping $x$.',
      ],
      result: 'Reduces cleanly to $\\mathrm{FALSE}$—boolean negation built entirely from function arguments!',
    },
    deepDive: [
      'To avoid **variable capture** in $(\\lambda x.\\lambda y.\\,x\\,y)\\,y$, blind textual substitution wrongly returns $\\lambda y.\\,y\\,y$. Proper $\\alpha$-renaming changes the inner bound variable first ($\\lambda z.\\,x\\,z$), yielding $\\lambda z.\\,y\\,z$.',
      'De Bruijn indices replace variable names completely with numeric distances to their binding $\\lambda$, making capture impossible inside compilers and proof-assistant kernels.',
    ],
    commonPitfall: 'Confusing **confluence** (unique final value *if* reduction stops) with **termination** (always stopping). $(\\lambda x.\\,y)\\,\\Omega$ has normal form $y$, yet eager evaluation loops forever on $\\Omega$.',
    frontier: 'Differential $\\lambda$-calculus, linear $\\lambda$-calculi for quantum circuits, and optimal graph-reduction evaluators push Church’s 90-year-old calculus into new hardware paradigms.',
  },
  'log-17': {
    fromScratch: [
      'SAT asks: "can we flip a bunch of true/false switches so every constraint clause is happy?" In theory, SAT is NP-complete—exponentially hard in the worst case. Yet in practice, modern solvers regularly crack puzzles with *millions* of switches in seconds.',
      'The secret is learning from mistakes: whenever a guess crashes into a contradiction, CDCL analyzes *why* it crashed and adds a permanent rule banning that exact bad combination everywhere.',
    ],
    analogy: 'DPLL is exploring a maze by backing up one intersection at a time when hitting a wall; CDCL drops a glowing warning sign ("never enter corridor A with door B closed") letting you skip entire wings of dead ends at once.',
    workedExample: {
      title: 'Unit Propagation & Conflict in 4 Clauses',
      setup: 'Check satisfiability of $(a) \\land (\\neg a \\lor b) \\land (\\neg b \\lor c) \\land (\\neg a \\lor \\neg c)$.',
      steps: [
        'Clause $(a)$ is a **unit clause**: force $a = \\text{true}$.',
        'Simplify remaining clauses: $(b) \\land (\\neg b \\lor c) \\land (\\neg c)$.',
        'Unit $(b)$ forces $b = \\text{true}$; unit $(\\neg c)$ forces $c = \\text{false}$.',
        'Substituting into $(\\neg b \\lor c)$ leaves the **empty clause** $\\square$ (conflict!).',
      ],
      result: 'No branching was needed—unit propagation alone proved the formula UNSAT.',
    },
    deepDive: [
      'Notice the **two-watched-literals** optimization: each clause only needs to monitor *two* unassigned literals. Until one becomes false, the clause cannot become unit or conflicting—slashing memory traffic dramatically.',
      'Combining CDCL with arithmetic simplex and congruence closure (EUF) creates **DPLL(T)** inside SMT solvers, allowing reasoning directly over `x + 2*y <= 5 && f(x) != f(y)` instead of flattening every integer into 32 separate bits.',
    ],
    commonPitfall: 'Forgetting that fast UNSAT proof checking still matters: competition-winning SAT solvers have had subtle bugs, so industrial tools require independently checked **DRAT / LRAT proof certificates**.',
    frontier: 'Integrating SAT/SMT with LLMs and neural branching guidance—while using formal solvers to certify *zero* hallucinations—is transforming automated theorem proving and chip design.',
  },
  'log-18': {
    fromScratch: [
      'Ordinary programming types catch silly mistakes like adding text to a number. **Dependent types** are vastly sharper: a type can state an exact mathematical theorem like "this sorted list contains the exact same elements as the input list."',
      'If your program compiles inside Lean or Rocq, the proof is guaranteed airtight by a tiny checker program anyone can inspect.',
    ],
    analogy: 'Think of a proof tactic as a clever student writing a rough sketch, and the **trusted kernel** as a relentless robotic grader that refuses to stamp "PASS" unless every single tiny inference line checks out.',
    workedExample: {
      title: 'Encoding $\\forall n : \\mathbb{N},\\, n \\ge 0$ vs. Safe Vector Head',
      setup: 'Why can `head` crash on a plain `List A`, whereas `head` on `Vec A (n + 1)` can never crash?',
      steps: [
        'Plain list type `List A` hides its length from the type checker, so empty list `[]` slips past compilation.',
        'Dependent type `Vec A k` indexes the type directly by length `k : Nat`.',
        'Declare `head : {n : Nat} -> Vec A (n + 1) -> A`.',
        'An empty vector has type `Vec A 0`, which cannot unify with `Vec A (n + 1)`.',
      ],
      result: 'Out-of-bounds empty-list crashes become compile-time impossibilities—proof obligations embedded straight inside types.',
    },
    deepDive: [
      'In Lean and Rocq, **definitional equality** evaluates computation steps automatically during type checking (so `2 + 2` equals `4` by reflexivity `rfl`), whereas **propositional equality** requires explicit inductive proofs (like `n + 0 = n` vs `0 + n = n`).',
      'Adding **Univalence** breaks naive computational evaluation in raw HoTT, prompting **Cubical Type Theory** (interval objects), which restores constructive computation directly for higher-dimensional paths.',
    ],
    commonPitfall: 'Assuming proof assistants verify *real-world intent*. A formally verified program proves only that code matches its formal specification—if you accidentally wrote the wrong specification, the kernel happily certifies a buggy spec.',
    frontier: 'Formalizing frontier mathematics (Liquid Tensor Experiment, Sphere Packing, Fermat’s Last Theorem in Lean) is turning proof assistants into collaborative math infrastructure.',
  },
  'log-19': {
    fromScratch: [
      'After listing $0, 1, 2, 3, \\dots$ forever, imagine sticking one new number $\\omega$ right past all of them—then $\\omega + 1$, $\\omega \\cdot 2$, $\\omega^2$, and towers $\\omega^{\\omega^\\omega}$ all the way up to $\\varepsilon_0$.',
      'Even though every number below $\\varepsilon_0$ is countable, proving you can *never fall forever* down them takes just enough extra punch to confirm ordinary arithmetic can never contradict itself.',
    ],
    analogy: 'Think of an ordinal as a countdown clock for proof complexity: even if one giant step explodes into a million smaller sub-steps, replacing $\\omega$ by $10^6$ still strictly drops the clock—guaranteeing the countdown must hit zero eventually.',
    workedExample: {
      title: 'Why Goodstein Sequences Always Terminate',
      setup: 'Start with $n = 3$ in hereditary base $2$: $3 = 2^1 + 1$. Each step raises base $b \\to b+1$ and subtracts $1$.',
      steps: [
        'Base $2$: $3 = 2^1 + 1 \\xrightarrow{b\\to 3} 3^1 + 1 - 1 = 3$.',
        'Base $3$: $3 = 3^1 \\xrightarrow{b\\to 4} 4^1 - 1 = 3$.',
        'Try $n = 4 = 2^{2^1}$: it grows sky-high ($26, 41, 60, \\dots$ exceeding $10^{121,000,000}$!).',
        'Replace base $b$ by $\\omega$ to map each term to an ordinal $< \\varepsilon_0$; subtracting $1$ *strictly shrinks* the ordinal every single step.',
      ],
      result: 'Since ordinals are well-ordered, even astronomical Goodstein sequences must hit $0$—yet PA cannot prove it!',
    },
    deepDive: [
      'Look at the **arithmetical hierarchy** through complexity lenses: $\\Sigma^0_1$ sets (Halting) are recognizable in finite time if true; $\\Pi^0_2$ sets (Total programs: $\\forall x \\exists y\\, \\text{halt}$) are strictly harder—even an oracle for the Halting Problem cannot decide them!',
      'Surprisingly, the Paris–Harrington principle (a natural Ramsey variant) also fails provability in PA while living at the $\\Pi^0_2$ level.',
    ],
    commonPitfall: 'Confusing **countable ordinal size** with **cardinality**. All ordinals $\\omega, \\omega^2, \\omega^\\omega, \\varepsilon_0, \\Gamma_0$ have the exact same cardinality $\\aleph_0$—only their *order type* grows.',
    frontier: 'Ordinal analysis of strong second-order arithmetic subsystems (like $\\Pi^1_2\\text{-CA}_0$) remains one of proof theory’s hardest open technical challenges.',
  },
  'log-20': {
    fromScratch: [
      'Suppose someone asks: "Are there any infinite sizes strictly between counting numbers ($\\mathbb{N}$) and real numbers ($\\mathbb{R}$)?" That’s the **Continuum Hypothesis (CH)**.',
      'Kurt Gödel built a slim universe $L$ where the answer is **NO**; Paul Cohen invented **forcing** to inflate a universe where the answer is **YES**. Because both universes obey every single standard axiom of set theory (ZFC), ZFC alone cannot settle the question.',
    ],
    analogy: 'Think of forcing like writing a detective story with partial clues: each finite condition pins down a tiny scrap of a new infinite set. A generic filter commits to a consistent infinite bundle of clues without contradicting any rule of ZFC.',
    workedExample: {
      title: 'Cohen Forcing to Add One New Subset of $\\mathbb{N}$',
      setup: 'Let $\\mathbb{P}$ be the poset of all finite partial functions $p : \\mathbb{N} \\rightharpoonup \\{0, 1\\}$, ordered by reverse inclusion ($q \\le p$ iff $q$ extends $p$).',
      steps: [
        'For each $n \\in \\mathbb{N}$, $D_n = \\{p \\in \\mathbb{P} : n \\in \\operatorname{dom}(p)\\}$ is dense: any finite $p$ can be extended at $n$.',
        'For each ground-model set $A \\subseteq \\mathbb{N}$, $E_A = \\{p : \\exists n,\\, p(n) \\neq \\mathbf{1}_A(n)\\}$ is dense: just disagree with $A$ at one fresh integer!',
        'Take a generic filter $G$ hitting every $D_n$ and $E_A$ definable in $M$; let $g = \\bigcup G : \\mathbb{N} \\to \\{0,1\\}$.',
      ],
      result: '$g$ defines a total subset of $\\mathbb{N}$ guaranteed different from *every* subset already inside $M$—without breaking ZFC!',
    },
    deepDive: [
      'Why does **countable chain condition (ccc)** preserve cardinals? If a forcing poset allowed collapsing $\\omega_1^M$ to $\\omega$, a name for a surjection $f : \\omega \\to \\omega_1^M$ would yield uncountably many incompatible conditions pinning down distinct values—violating ccc.',
      'Forcing is astonishingly versatile: replacing finite binary maps with collapsing maps, Mathias reals, or iterated proper forcing yields universes tailored to resolve almost any consistent set-theoretic question.',
    ],
    commonPitfall: 'Believing a generic filter $G$ lives *inside* the ground model $M$. By construction, $G$ meets $E_A$ for every $A \\in M$, forcing $G \\notin M$—that’s why Cohen works over countable transitive models (or Boolean-valued models).',
    frontier: 'Whether forcing axioms (Martin’s Maximum) or ultimate-$L$ inner models give a principled "true" answer to CH divides leading set theorists today.',
  },
  'log-21': {
    fromScratch: [
      'Most mathematicians assume the full powerhouse axioms of ZFC without checking how much fuel each theorem actually burns. **Reverse mathematics** turns on a precision fuel gauge.',
      'Working from a tiny computable starter engine ($\\mathrm{RCA}_0$), you discover that huge chunks of undergraduate calculus require almost no extra axioms—until theorems like Bolzano–Weierstrass suddenly demand the power of the Halting Problem!',
    ],
    analogy: 'Imagine testing recipes not by saying "well, we own a full restaurant kitchen," but by proving *which exact appliance* (blender, oven, torch) is strictly necessary and sufficient to cook each dish.',
    workedExample: {
      title: 'Why Monotone Convergence Implies the Halting Problem ($\\mathrm{ACA}_0$)',
      setup: 'Show any theorem guaranteeing every bounded increasing sequence of rationals has a limit proves existence of the halting set $K$ over $\\mathrm{RCA}_0$.',
      steps: [
        'Enumerate Turing machines halting one step at a time: define $a_s = \\sum \\{2^{-e} : \\text{machine } e \\text{ halts by step } s\\}$.',
        'Clearly $0 \\le a_0 \\le a_1 \\le \\dots \\le 2$, so $(a_s)$ is computable, bounded, and non-decreasing.',
        'If its exact real limit $L = \\sup_s a_s$ exists as a set, reading off the $e$-th binary digit of $L$ directly decides whether machine $e$ ever halts!',
      ],
      result: 'Monotone Convergence is literally equivalent to $\\mathrm{ACA}_0$—proving it encodes uncomputable Turing jumps.',
    },
    deepDive: [
      'Compare the **Intermediate Value Theorem** ($\\mathrm{RCA}_0$): repeated bisection needs only computable comparisons (for isolated/standard checks), whereas **Heine–Borel compactness** ($\\mathrm{WKL}_0$) encodes König’s lemma on infinite binary trees—allowing non-computable separation paths.',
      'Outside the Big Five, **Ramsey’s Theorem for Pairs ($\\mathrm{RT}^2_2$)** sparked decades of computability research separating $\\mathrm{COH}$, $\\mathrm{SRT}^2_2$, and $\\mathrm{ADS}$.',
    ],
    commonPitfall: 'Thinking constructive math rejects useful results. Bishop’s constructive analysis proves almost every standard theorem of analysis, measure theory, and functional analysis—usually replacing non-constructive existence with approximate $\\varepsilon$-computable witnesses.',
    frontier: 'Weihrauch reducibility refines reverse math further by measuring *uniform* computational difficulty of turning problem inputs directly into outputs.',
  },
  'log-22': {
    fromScratch: [
      'Once Saul Kripke modeled "necessary" and "possible" as arrows between worlds, logicians realized the *same graph trick* models duties ("obligatory" vs. "permitted"), code execution ("after running loop $\\alpha$"), and multi-player strategy.',
      'Tiny tweaks to the rules yield huge realism: for rules and laws, you *must* drop "if $p$ is obligatory, then $p$ is true"—because humans break rules constantly!',
    ],
    analogy: 'Think of deontic accessibility arrows as pointing exclusively to **morally ideal worlds** where everyone behaves: something is obligatory if it happens in *every* ideal world, and permitted if it happens in *at least one*.',
    workedExample: {
      title: 'Encoding a `while` Loop Contract in Dynamic Logic',
      setup: 'Translate the Hoare triple $\\{P\\}\\;\\text{while } B \\text{ do } S\\;\\{Q\\}$ into PDL.',
      steps: [
        'In PDL, repeating $B$ followed by $S$ any finite number of times is $(B?;\\,S)^*$.',
        'Exiting the loop requires $\\neg B$ to hold at termination: $(B?;\\,S)^*;\\,(\\neg B)?$.',
        'Wrap in box modality $[\\cdot]$ for partial correctness: $P \\to [(B?;\\,S)^*;\\,(\\neg B)?]\\,Q$.',
      ],
      result: 'If $I$ is a loop invariant ($I \\land B \\to [S]I$), then $I \\to [(B?;S)^*;(\\neg B)?](I \\land \\neg B)$ follows purely from PDL induction.',
    },
    deepDive: [
      'Chisholm’s Paradox breaks Standard Deontic Logic with four intuitive sentences: (1) Alice ought to go ($Og$); (2) she ought to tell them if she goes ($O(g \\to t)$); (3) if she doesn’t go, she ought not tell them ($\\neg g \\to O\\neg t$); (4) she doesn’t go ($\\neg g$). SDL derives both $Ot$ and $O\\neg t$—a moral contradiction!',
      'Dyadic preference orderings over worlds ($w_1 \\preceq w_2$, "at least as ideal as") resolve Chisholm cleanly by distinguishing primary ideal worlds from best *violation* fallback worlds.',
    ],
    commonPitfall: 'Confusing **partial correctness** ($[\\alpha]Q$: *if* $\\alpha$ halts, $Q$ holds—trivially satisfied by an infinite loop!) with **total correctness** ($\\langle\\alpha\\rangle\\top \\land [\\alpha]Q$: $\\alpha$ terminates *and* establishes $Q$).',
    frontier: 'Formal normative frameworks for AI safety, multi-agent governance, and smart-contract legal automation draw heavily on dyadic deontic and alternating-time temporal logics.',
  },
  'log-23': {
    fromScratch: [
      'Classical logic forces every statement to be either $0$ (completely false) or $1$ (completely true). That works great for prime numbers, yet creaks badly for vague words like "tall" or "safe," or when new evidence contradicts yesterday’s beliefs.',
      'Fuzzy logic allows smooth truth values between $0$ and $1$; AGM belief revision gives exact rules for updating your mind cleanly without throwing away everything you knew.',
    ],
    analogy: 'Say a glass holds half water: **fuzzy logic** says "the glass is $0.5$ full" (partial degree); **probability** says "there’s a $50\\%$ chance it’s completely full and $50\\%$ chance it’s bone dry" (ignorance).',
    workedExample: {
      title: 'Comparing T-Norms on $a = 0.7$, $b = 0.6$',
      setup: 'Evaluate conjunction "$a \\land b$" across the three fundamental continuous t-norms.',
      steps: [
        '**Gödel** ($\\min$): $\\min(0.7, 0.6) = 0.60$.',
        '**Product** ($\\cdot$): $0.7 \\times 0.6 = 0.42$.',
        '**Łukasiewicz** ($\\max(0, a+b-1)$): $\\max(0, 0.7 + 0.6 - 1) = 0.30$.',
      ],
      result: 'Łukasiewicz is strictly smallest (strictest compound penalty); Gödel is the largest possible t-norm.',
    },
    deepDive: [
      'Notice the **Impossibility Result of Probability vs. Fuzzy Conjunction**: if you demand both truth-functionality ($v(A \\land B) = f(v(A), v(B))$) and additivity of disjoint events, no binary function works for probability because $P(A \\land B)$ depends on *correlation* between $A$ and $B$.',
      'In Public Announcement Logic, announcing the Moore sentence $p \\land \\neg K p$ is truthful initially yet immediately flips to false afterward because now $Kp$ holds—so $[!(p \\land \\neg Kp)](p \\land \\neg Kp)$ is actually *false*!',
    ],
    commonPitfall: 'Treating fuzzy control outputs as statistical probabilities. Fuzzy rules combine linguistic membership curves via t-norms/defuzzification—they do not obey Bayes’ rule or measure event frequencies.',
    frontier: 'Differentiable fuzzy/product t-norm logics (Logic Tensor Networks, neuro-symbolic AI) embed soft logical constraints directly into gradient-based neural training.',
  },
  'log-24': {
    fromScratch: [
      'Outside pure math, arguments collide: an expert testifies, a witness contradicts them, then a document proves the witness lied. Classical logic breaks when contradictory claims sit in the same room.',
      'Phan Minh Dung realized you can draw the whole debate as a clean arrow graph of **attacks**, then systematically figure out which claims stand undefeated—even when attacks loop around in circles.',
    ],
    analogy: 'Think of a courtroom debate as dominoes pointing at each other: if argument $A$ knocks out $B$, and $B$ was attacking $C$, then $A$ *defends* $C$ by silencing its attacker.',
    workedExample: {
      title: 'Computing the Grounded Extension of a Chain $a \\to b \\to c \\to d$',
      setup: 'Find which arguments are skeptically guaranteed in a 4-node attack chain.',
      steps: [
        '$a$ has zero attackers $\\implies$ **$a$ is IN** (accepted).',
        'Because $a$ attacks $b$ $\\implies$ **$b$ is OUT** (defeated).',
        'With $b$ defeated, $c$’s sole attacker is neutralized $\\implies$ **$c$ is IN** (defended by $a$).',
        'Because $c$ attacks $d$ $\\implies$ **$d$ is OUT**.',
      ],
      result: 'Unique grounded (and stable/preferred) extension is $\\{a, c\\}$.',
    },
    deepDive: [
      'Try an **even 2-cycle** $a \\leftrightarrow b$: the grounded extension is $\\emptyset$ (neither wins skeptically), whereas *two* preferred/stable extensions exist: $\\{a\\}$ and $\\{b\\}$. Try an **odd 3-cycle** $a \\to b \\to c \\to a$: grounded is $\\emptyset$ and *zero* stable extensions exist!',
      'Structured argumentation frameworks (**ASPIC+**) rebuild internal rules and preferences *above* Dung’s graph, distinguishing strict deductive rules from defeasible defaults and assigning explicit undercutters.',
    ],
    commonPitfall: 'Confusing **absence of defeat** with **positive proof**. In skeptical grounded semantics, an unaccepted node inside a 2-cycle isn’t proved false—it simply lacks decisive unchallenged defense.',
    frontier: 'Formal argumentation combined with LLM debate/critique pipelines is actively studied to make automated reasoning transparent, auditable, and resistant to persuasive sycophancy.',
  },
};
