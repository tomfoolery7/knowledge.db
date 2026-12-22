import type { ChapterGuideMap } from '../depthHelper';

export const LOGIC_GUIDES: ChapterGuideMap = {
  'log-01': {
    fromScratch: [
      'Logic is the study of whether a conclusion really follows from the reasons given for it—regardless of who is speaking or how confident they sound. An argument is simply a list of starting statements (premises) paired with a claim (the conclusion) they are supposed to support.',
      'The single most important separation in logic is between structure and facts. Validity asks: "IF every premise were true, would the conclusion be forced to be true?" Soundness asks the tougher two-part question: "Is the argument valid, AND are all its premises actually true in the real world?"'
    ],
    analogy: 'Think of a calculator: the wiring is validity (if you feed in the right numbers, you always get the right answer), while the numbers you type in are the truth of the premises. Garbage in, garbage out is still valid wiring—just not a sound calculation.',
    workedExample: {
      title: 'Separating Validity from Soundness',
      setup: 'Evaluate this argument: (1) All birds can fly. (2) Penguins are birds. Therefore, (3) Penguins can fly.',
      steps: [
        'Test validity first by imagining a pretend world where (1) and (2) are both true. Could (3) possibly be false there? No—if every bird flies and penguins are birds, penguins must fly.',
        'So the deductive structure is **valid** (it follows the airtight pattern: All A are B; x is A; therefore x is B).',
        'Now check the real world for premise truth: premise (1) is false because ostriches, emus, and penguins do not fly.',
        'Because at least one premise is false, the argument is **unsound** even though its logical form is spotless.'
      ],
      result: 'Valid, but unsound. Rejecting the conclusion requires attacking premise (1), not the reasoning step.'
    },
    deepDive: [
      'Formally, deductive consequence ($\\Gamma \\models \\varphi$) means there is no valuation or structure under which every sentence in the premise set $\\Gamma$ evaluates to true while $\\varphi$ evaluates to false. This makes validity a universal negative claim about the *absence* of counterexamples—which is why a single countermodel refutes validity immediately, whereas proving validity requires ruling out every admissible model.',
      'Notice also the principle of explosion (ex falso quodlibet) inside classical consequence: if $\\Gamma$ contains a contradiction, no model satisfies $\\Gamma$ at all, so every conclusion $\\varphi$ vacuously follows. Likewise, any necessary truth (tautology) is vacuously entailed by any premises whatsoever, even completely unrelated ones—a quirk called the paradox of entailment that motivates relevance logic.'
    ],
    commonPitfall: 'Calling an argument "valid" just because its conclusion happens to be true. "The sky is blue, therefore 2 + 2 = 4" is invalid if treated as depending on the premise, though classical entailment treats necessary conclusions as a degenerate special case; in everyday reasoning, always look for a scenario making premises true and conclusion false.',
    frontier: 'How should we evaluate arguments whose premises are partly true, probabilistic, or contradictory without triggering explosion? That drives non-classical consequence relations (log-10) and Bayesian confirmation (log-11).'
  },
  'log-02': {
    fromScratch: [
      'Propositional logic breaks complex claims down into atomic yes/no statements—like "it is raining" ($P$) or "the street is wet" ($Q$)—and glues them together with simple operators: NOT ($\\neg$), AND ($\\land$), OR ($\\lor$), IF–THEN ($\\to$), and IF-AND-ONLY-IF ($\\leftrightarrow$).',
      'Because every operator depends purely on whether its inputs are True or False (not on *why* they are true), you can check any compound statement mechanically with a truth table—a complete grid listing every possible combination of True and False.'
    ],
    analogy: 'Treat propositions like light switches wired into logic gates: AND turns the bulb on only when both switches are up, OR when at least one is up, and NOT flips the switch. The truth table simply tests every switch pattern in the room.',
    workedExample: {
      title: 'Testing Contraposition with a Truth Table',
      setup: 'Check whether "$P \\to Q$" ("if it rains, the ground gets wet") always says the exact same thing as "$\\neg Q \\to \\neg P$" ("if the ground is not wet, it did not rain").',
      steps: [
        'List all four truth assignments for $(P, Q)$: $(T,T), (T,F), (F,T), (F,F)$.',
        'Evaluate $P \\to Q$ (false only when $P$ is $T$ and $Q$ is $F$): gives $T, F, T, T$.',
        'Evaluate $\\neg Q \\to \\neg P$ (false only when $\\neg Q$ is $T$ and $\\neg P$ is $F$, meaning $Q=F, P=T$): gives $T, F, T, T$.',
        'Compare every single row: the output columns match identically.'
      ],
      result: '$(P \\to Q) \\equiv (\\neg Q \\to \\neg P)$ is a tautology—proving a conditional and proving its contrapositive are logically indistinguishable.'
    },
    deepDive: [
      'The material conditional $P \\to Q$ is defined truth-functionally as $\\neg P \\lor Q$. That guarantees modus ponens ($P, P \\to Q \\models Q$) and deduction theorem ($\\Gamma, P \\models Q \\iff \\Gamma \\models P \\to Q$), yet makes $P \\to Q$ automatically true whenever $P$ is false—diverging from English causal conditionals ("if I had struck the match...").',
      'A set of connectives is *functionally complete* if it can express every Boolean function $f: \\{0,1\\}^n \\to \\{0,1\\}$. Both $\\{\\neg, \\land\\}$ and the single Sheffer stroke NAND ($\\uparrow$) suffice, proved via Disjunctive Normal Form (DNF). Checking whether an arbitrary formula has *at least one* true row is SAT—the first proven NP-complete problem (Cook–Levin theorem, 1971).'
    ],
    commonPitfall: 'Confusing the contrapositive ($\\neg Q \\to \\neg P$, logically equivalent) with the converse ($Q \\to P$, *not* equivalent). Wet ground does not guarantee rain—someone could have run a sprinkler.',
    frontier: 'Propositional logic is directly realized in silicon hardware (cs-01) and drives modern CDCL SAT solvers capable of verifying millions of variables in industrial chip design and planning.'
  },
  'log-03': {
    fromScratch: [
      'Propositional logic cannot look inside a sentence—so it cannot see why "All humans are mortal; Socrates is human; therefore Socrates is mortal" works. First-order predicate logic (FOL) fixes this by introducing objects (like Socrates), properties/relations (like $\\mathrm{Human}(x)$), and two quantifiers: $\\forall$ ("for every object") and $\\exists$ ("there exists at least one object").',
      'Putting quantifiers together lets you express remarkably precise statements, from everyday rules ("every door has a key") to rigorous calculus definitions, simply by ordering $\\forall$ and $\\exists$ carefully.'
    ],
    analogy: 'Imagine a giant spreadsheet of everything in a universe: constants pick a specific row, predicates check a column value or pair of rows, $\\forall$ checks that every row passes a test, and $\\exists$ checks that at least one row does.',
    workedExample: {
      title: 'Why Quantifier Order Changes Meaning',
      setup: 'Compare $\\forall x \\exists y\\, \\mathrm{Loves}(x, y)$ against $\\exists y \\forall x\\, \\mathrm{Loves}(x, y)$ over a domain of people.',
      steps: [
        'Read the first formula left to right: "For every person $x$, there exists some person $y$ (possibly a different $y$ for each $x$) such that $x$ loves $y$." Everyone loves somebody.',
        'Read the second left to right: "There exists one specific person $y$ such that for every person $x$, $x$ loves $y$." There is a single universally beloved person.',
        'Construct a countermodel: Alice loves Bob and Bob loves Alice (two-person world). The first formula is TRUE (each has someone they love), while nobody is loved by *both*—wait, if self-love is false, neither is loved by everyone. So the second formula is FALSE.',
        'Notice the one-way implication: $\\exists y \\forall x\\, R(x,y) \\models \\forall x \\exists y\\, R(x,y)$, never the reverse.'
      ],
      result: 'Swapping $\\forall$ and $\\exists$ flips meaning dramatically—the exact distinction separating pointwise continuity from uniform continuity in analysis.'
    },
    deepDive: [
      'A first-order *structure* $\\mathcal{M} = (D, I)$ pairs a non-empty domain $D$ with an interpretation $I$ mapping constants to elements of $D$, $n$-ary functions to maps $D^n \\to D$, and $n$-ary predicates to subsets of $D^n$. Tarski’s recursive truth definition evaluates formulas relative to a variable assignment $s: \\mathrm{Var} \\to D$, handling bound variables without circularity.',
      'Unlike propositional logic, first-order validity is *undecidable* (Church–Turing theorem, 1936): no algorithm can decide every FOL sentence in finite time. Crucially, FOL also lacks the expressive power to pin down finiteness or the standard natural numbers up to isomorphism (by Compactness and Löwenheim–Skolem theorems)—giving rise to non-standard models of arithmetic with "infinite" integers.'
    ],
    commonPitfall: 'Pairing $\\forall$ with $\\land$ instead of $\\to$: "$\\forall x\\,(\\mathrm{Cat}(x) \\land \\mathrm{Furry}(x))$" says *everything in the universe* is a furry cat. Universal rules almost always use $\\to$; existential claims almost always use $\\land$.',
    frontier: 'Database query languages like SQL and formal software specifications rely directly on first-order logic and its guarded/decidable fragments (such as description logics).'
  },
  'log-04': {
    fromScratch: [
      'Instead of testing infinitely many possible worlds, a proof system gives you a small set of mechanical rewriting rules—like a board game with legal moves—that let you build a conclusion step by step from premises.',
      'Natural deduction organizes rules symmetrically around each connective: an *introduction* rule tells you how to build a statement with that symbol (e.g., prove $A$, then prove $B$, to conclude $A \\land B$), and an *elimination* rule tells you how to use one you already have.'
    ],
    analogy: 'Think of packing and unpacking a shipping box: introduction rules seal facts into a labeled package ($A \\land B$), while elimination rules open a sealed package to pull out the piece you need ($A$).',
    workedExample: {
      title: 'Deriving Modus Tollens in Natural Deduction',
      setup: 'From premises $P \\to Q$ and $\\neg Q$, derive $\\neg P$ using only introduction/elimination rules.',
      steps: [
        'To prove $\\neg P$, open a temporary assumption: suppose $P$ (for $\\neg$-introduction / proof by contradiction).',
        'Apply $\\to$-elimination to $P$ and $P \\to Q$ to deduce $Q$.',
        'Combine $Q$ with premise $\\neg Q$ via $\\neg$-elimination to reach absurdity ($\\bot$).',
        'Close the temporary assumption: since assuming $P$ forces $\\bot$, discharge $P$ and conclude $\\neg P$.'
      ],
      result: '$\\{P \\to Q, \\neg Q\\} \\vdash \\neg P$. Notice we did *not* even need Double Negation Elimination—so this proof is intuitionistically valid too.'
    },
    deepDive: [
      'Gentzen’s sequent calculus ($\\Gamma \\vdash \\Delta$) makes structural assumptions explicit (weakening, contraction, exchange). Its crowning result is the *Cut-Elimination Theorem* (Hauptsatz): any proof that uses an intermediate lemma (Cut) can be transformed into a direct cut-free proof obeying the *subformula property*, proving consistency of pure logic immediately because the empty sequent $\\vdash$ has no cut-free derivation.',
      'Through the Curry–Howard correspondence, natural deduction *is* simply typed lambda calculus: propositions correspond to types, proofs correspond to terminating programs, and proof normalization (eliminating detours where you introduce a connective only to eliminate it right away) corresponds exactly to program evaluation ($\\beta$-reduction).'
    ],
    commonPitfall: 'Forgetting to *discharge* a temporary assumption—claiming something proved "under the assumption $P$" holds unconditionally after closing the subproof.',
    frontier: 'Interactive proof assistants (Lean, Coq, Isabelle) execute natural-deduction variants directly on computers to mechanically verify cutting-edge math proofs and bug-free aerospace/cryptographic software.'
  },
  'log-05': {
    fromScratch: [
      'There are two completely different ways to think about "following logically": *semantic* truth ($\\models$, checking every possible world) and *syntactic* provability ($\\vdash$, shuffling symbols by rule).',
      'Model theory builds the bridge between them. Soundness guarantees your proof rules never invent a fake truth ($\\vdash \\implies \\models$). Completeness guarantees your rules are strong enough to prove every universal truth ($\\models \\implies \\vdash$).'
    ],
    analogy: 'Imagine a city map (proof rules) and the actual streets (mathematical truth). Soundness means no road drawn on the map runs through a brick wall; completeness means every real street in the city actually appears on the map.',
    workedExample: {
      title: 'Using Compactness to Prove Non-Standard Numbers Exist',
      setup: 'Show that first-order arithmetic cannot rule out an "infinite" number greater than $0, 1, 2, 3, \\dots$ simultaneously.',
      steps: [
        'Take all true first-order sentences $T$ of standard arithmetic $(\\mathbb{N}, +, \\times, <)$.',
        'Add a brand-new constant symbol $c$ and an infinite list of axioms: $c > 0$, $c > 1$, $c > 2$, $c > 3$, and so on.',
        'Pick any *finite* subset of these axioms. It mentions only finitely many numerals, with some largest one $M$. Standard $\\mathbb{N}$ satisfies that finite subset simply by setting $c = M + 1$.',
        'By the Compactness Theorem (a direct consequence of Gödel’s Completeness Theorem), because every finite subset has a model, the *entire infinite set* has a model—containing an element $c$ larger than every ordinary natural number.'
      ],
      result: 'Non-standard models of arithmetic exist, proving first-order logic cannot uniquely characterize $\\mathbb{N}$ up to isomorphism.'
    },
    deepDive: [
      'Henkin’s proof of Gödel’s Completeness Theorem (1949) constructs a model straight out of syntax: starting from any consistent set $\\Gamma$, it adds "witness" constants for every existential sentence, extends the set to a maximal consistent set (via Zorn’s Lemma / Lindenbaum’s Lemma), and builds a term model out of equivalence classes of closed terms. Therefore, syntactic consistency and semantic satisfiability coincide for FOL.',
      'Two immediate corollaries reveal the remarkable limits of first-order expressiveness: *Compactness* ($\\Gamma$ is satisfiable iff every finite subset is satisfiable) and *Löwenheim–Skolem* (any infinite-model countable theory has models of every infinite cardinality, generating Skolem’s paradox inside countable models of uncountable set theory).'
    ],
    commonPitfall: 'Confusing *Gödel’s Completeness Theorem* (1929: first-order logic *as a proof system* IS complete—all logically valid sentences are provable) with *Gödel’s Incompleteness Theorem* (1931: specific axiom systems for arithmetic are NOT complete—some truths about numbers resist proof).',
    frontier: 'Model theory now drives algebraic geometry and number theory via o-minimality and stability theory—measuring how "tame" definable sets are across mathematical universes.'
  },
  'log-06': {
    fromScratch: [
      'Ordinary logic only asks whether something is true or false *right now*. Modal logic adds operators for *necessity* ($\\Box$: true in every reachable scenario) and *possibility* ($\\Diamond$: true in at least one reachable scenario).',
      'By changing what the "reachable scenarios" represent, the exact same machinery captures physics (possible worlds), knowledge (epistemic logic: "Alice knows $p$"), time (temporal logic: "$p$ always holds in the future"), and obligations (deontic logic: "it is mandatory to pay taxes").'
    ],
    analogy: 'Picture a board of rooms connected by one-way or two-way doors (a Kripke frame). $\\Box p$ says "$p$ is true in every room you can step into from here"; $\\Diamond p$ says "$p$ is true in at least one adjacent room."',
    workedExample: {
      title: 'Checking Knowledge vs. Belief via Frame Conditions',
      setup: 'Why does the axiom $\\Box p \\to p$ hold for knowledge ("if you know $p$, then $p$ is true") yet fail for mere belief?',
      steps: [
        'Write a Kripke frame where each state $w$ connects to the states $v$ compatible with your current information.',
        'For $\\Box p \\to p$ to hold at *every* state $w$ regardless of what facts are assigned, the actual world $w$ must itself be reachable from $w$ (reflexivity: $wRw$).',
        'If $w$ is *not* reflexive (say Alice falsely believes it is sunny in $w$, so her accessible belief-world $v$ has sun while $w$ has rain), then $\\Box \\text{Sunny}$ is true at $w$ even though $\\text{Sunny}$ is false at $w$.',
        'Adding reflexivity rules out false knowledge; adding transitivity ($\\Box p \\to \\Box\\Box p$) models positive introspection ("if you know $p$, you know that you know $p$").'
      ],
      result: 'Modal axioms correspond cleanly to graph geometry: **T** ($\\Box p \\to p$) $\\leftrightarrow$ reflexive, **4** $\\leftrightarrow$ transitive, **B** $\\leftrightarrow$ symmetric, yielding **S5** for equivalence relations.'
    },
    deepDive: [
      'Saul Kripke’s possible-worlds semantics turns modal reasoning into relational frame theory $(W, R, V)$. Different axiom systems enforce distinct first-order frame conditions (correspondence theory via Sahlqvist formulas). Notably, some validities like the McKinsey axiom correspond to second-order properties, showing modal logic sits quietly between first-order and monadic second-order expressive power.',
      'Temporal logics (LTL and CTL) verify concurrent hardware and distributed protocols: safety properties ("bad state never occurs": $\\Box \\neg \\text{error}$) and liveness properties ("good state eventually occurs": $\\Box\\Diamond \\text{grant}$). Unlike full FOL, basic modal logic is *decidable*—explained by the tree-model property and bisimulation invariance (van Benthem’s theorem).'
    ],
    commonPitfall: 'Assuming $\\Box(P \\to Q)$ allows you to conclude $P \\to \\Box Q$ (the modal scope fallacy). "Necessarily, if someone is a bachelor they are unmarried" is true, yet "if someone is a bachelor, they are necessarily unmarried" is absurd—they could marry tomorrow.',
    frontier: 'Multi-agent dynamic epistemic logic models public announcements, common knowledge (the Muddy Children puzzle), and distributed consensus limits in computer networks (cs-17).'
  },
  'log-07': {
    fromScratch: [
      'Set theory is the universal filing cabinet of mathematics: almost every object—numbers, shapes, functions, graphs—can be defined as a collection (set) of elements. Two sets are equal if they contain the exact same members.',
      'Around 1874 Georg Cantor proved a counterintuitive fact: infinities come in *different sizes*. You can pair up all counting numbers $\\{1,2,3,\\dots\\}$ with all fractions $\\mathbb{Q}$ (same infinite size), yet the real numbers $\\mathbb{R}$ are strictly *more* numerous—no list can ever hold them all.'
    ],
    analogy: 'Think of Hilbert’s Hotel with infinitely many rooms, all full. One new guest arrives? Shift every guest from room $n$ to room $n+1$. Infinitely many arrive? Shift every guest to room $2n$—leaving infinitely many odd rooms open. Yet even Hilbert’s Hotel cannot check in every real number between 0 and 1.',
    workedExample: {
      title: 'Cantor’s Diagonal Proof That $\\mathbb{R}$ Is Uncountable',
      setup: 'Prove no numbered list $r_1, r_2, r_3, \\dots$ can contain every real number between $0$ and $1$.',
      steps: [
        'Suppose for contradiction someone hands you a complete infinite list of decimal expansions in $(0,1)$: $r_1 = 0.d_{11}d_{12}\\dots$, $r_2 = 0.d_{21}d_{22}\\dots$, etc.',
        'Walk down the diagonal digits ($d_{11}, d_{22}, d_{33}, \\dots$) and build a new number $x = 0.x_1 x_2 x_3 \\dots$ by changing each digit: if $d_{nn} = 4$ set $x_n = 5$, otherwise set $x_n = 4$ (avoiding $0$ and $9$ prevents duplicate expansions like $0.4999\\dots = 0.5$).',
        'Can $x$ be equal to $r_n$ for any position $n$ on the list? No—because $x$ differs from $r_n$ at the $n$-th decimal place.',
        'Therefore $x$ is a real number missing from the supposed "complete" list—contradiction.'
      ],
      result: '$|\\mathbb{N}| = \\aleph_0 < 2^{\\aleph_0} = |\\mathbb{R}|$. The exact same diagonal trick proves $|S| < |\\mathcal{P}(S)|$ for every set $S$, creating an endless ladder of infinities.'
    },
    deepDive: [
      'Naive comprehension ("every property defines a set") explodes into Russell’s paradox: let $R = \\{x : x \\notin x\\}$; then $R \\in R \\iff R \\notin R$. Zermelo–Fraenkel set theory with Choice (ZFC) prevents this by replacing unrestricted comprehension with the Axiom Schema of Separation (only carving subsets out of already-existing sets) plus Foundation, Replacement, Power Set, and Infinity.',
      'The Axiom of Choice (AC)—stating every family of non-empty sets has a selector function—is independent of ZF (Gödel 1938, Cohen 1963) yet powers Zorn’s Lemma, bases for all vector spaces, and also counterintuitive results like the Banach–Tarski paradox. The Continuum Hypothesis (whether any cardinality lies strictly between $\\aleph_0$ and $2^{\\aleph_0}$) is similarly independent of ZFC—proved via inner models ($L$) and forcing.'
    ],
    commonPitfall: 'Treating infinity as a big number obeying finite arithmetic. $\\infty - \\infty$ is undefined, and a proper subset (like the even numbers) can have the exact same cardinality as the whole set $\\mathbb{N}$.',
    frontier: 'Modern set theorists test large cardinal axioms and multiverse views of ZFC to ask whether independent statements like the Continuum Hypothesis have a definite truth value.'
  },
  'log-08': {
    fromScratch: [
      'Computability asks the starkest question in all of math and CS: given an unlimited amount of time and scratch paper, can a step-by-step recipe (algorithm) solve *every* well-defined yes/no question? The surprising answer is no.',
      'Alan Turing formalized "algorithm" with an ultra-simple imaginary tape machine (a Turing machine). He proved that no single program can inspect any *other* program and reliably tell in advance whether it will eventually stop or loop forever (the Halting Problem).'
    ],
    analogy: 'Imagine trying to hire an infallible critic who reads any recipe book and instantly says "this recipe finishes" or "this recipe loops forever." Now hand the critic a mischievous book that reads the critic’s verdict and deliberately does the *exact opposite*.',
    workedExample: {
      title: 'Turing’s Proof That the Halting Problem Is Undecidable',
      setup: 'Assume a program $H(P, x)$ always returns TRUE if program $P$ halts on input $x$, and FALSE if $P$ runs forever.',
      steps: [
        'Build a tiny wrapper program $D(P)$: run $H(P, P)$. If $H$ says TRUE (halts), enter an infinite loop. If $H$ says FALSE (loops forever), stop immediately and return DONE.',
        'Now feed $D$ its own source code: run $D(D)$.',
        'Case 1: If $D(D)$ halts, then $H(D, D)$ returned TRUE—which forced $D(D)$ into an infinite loop. Contradiction.',
        'Case 2: If $D(D)$ loops forever, then $H(D, D)$ returned FALSE—which forced $D(D)$ to halt immediately. Contradiction.'
      ],
      result: 'No such universal decider $H$ can exist. Any problem you can *reduce* the Halting Problem into (like checking arbitrary program equivalence or Rice’s Theorem) is instantly proved undecidable too.'
    },
    deepDive: [
      'The Church–Turing thesis observes that Turing machines, Alonzo Church’s $\\lambda$-calculus, Gödel’s $\\mu$-recursive functions, and modern CPUs all compute the exact same class of partial recursive functions. While *semi-decidable* (recursively enumerable, $\\Sigma_1^0$) problems allow halting on YES instances—like the Halting Problem itself—their complements ($\\Pi_1^0$) cannot even be semi-decided.',
      'Post’s theorem places problems inside the *arithmetical hierarchy* by alternating unbounded quantifiers ($\\Sigma_n^0, \\Pi_n^0$). Rice’s theorem closes the door on general static analysis: every *non-trivial semantic property* of a Turing-computable function is undecidable. Many-one reductions ($A \\le_m B$) act as information-preserving lower-bound transfers across the entire hierarchy.'
    ],
    commonPitfall: 'Confusing *undecidable* (impossible for ANY algorithm, regardless of speed or memory) with *intractable / NP-hard* (solvable in principle by brute force, just wildly slow for large inputs).',
    frontier: 'Hypercomputation theory studies oracle machines and Turing degrees, while practical compilers use conservative sound approximations (abstract interpretation) that safely answer "maybe" to dodge Rice’s theorem.'
  },
  'log-09': {
    fromScratch: [
      'In 1900 mathematicians hoped to write down one master rulebook of axioms from which *every* true mathematical statement could be proven—and to prove the rulebook would never contradict itself. In 1931 Kurt Gödel showed both goals are impossible at once.',
      'His trick was clever self-reference: he assigned every symbol, formula, and proof its own unique ID number (Gödel numbering), turning claims *about proofs* into ordinary arithmetic statements about multiplying and dividing integers—allowing arithmetic to construct a sentence that effectively says, "This sentence has no proof in this system."'
    ],
    analogy: 'Think of a printing press with strict grammar rules that prints only true sentences. If you teach it how to describe its own printed books by catalog numbers, you can write a grammatically valid book whose content states: "This press will never print this exact sentence." If it prints it, it lied; if it doesn’t, that sentence is true yet unprinted.',
    workedExample: {
      title: 'Reading Gödel’s Sentence $G$ Without Paradox',
      setup: 'Inside a consistent, rule-based arithmetic system $S$ (such as Peano Arithmetic), let $G$ encode the arithmetic statement $\\neg \\exists p\\,\\mathrm{Proof}_S(p, \\ulcorner G \\urcorner)$ ("there is no valid proof-code $p$ of $G$").',
      steps: [
        'Suppose $S$ proves $G$. Then there actually exists a proof-code $p$ proving $G$, so $S$ can verify $\\mathrm{Proof}_S(p, \\ulcorner G \\urcorner)$ and prove $\\neg G$—making $S$ inconsistent.',
        'Therefore, assuming $S$ is **consistent**, $S$ *cannot* prove $G$.',
        'Because $S$ cannot prove $G$, there truly is no proof-code $p$ of $G$—meaning $G$ is actually **TRUE** in standard arithmetic $\\mathbb{N}$.',
        'Adding $G$ as a new axiom yields a stronger system $S + G$—which simply produces its own brand-new unprovable true sentence $G_2$.'
      ],
      result: 'No consistent, computably enumerable axiom system capable of basic arithmetic can ever prove all true sentences of arithmetic (First Theorem), nor prove its own consistency $\\mathrm{Con}(S)$ (Second Theorem).'
    },
    deepDive: [
      'Gödel’s original proof required $\\omega$-consistency; J. Barkley Rosser (1936) sharpened it to plain consistency via a sentence saying "for every proof of me, there is a smaller proof of my negation." The *Diagonal Lemma* (fixed-point theorem) guarantees that for *any* predicate $\\Phi(x)$, there exists a sentence $\\psi$ with $S \\vdash \\psi \\leftrightarrow \\Phi(\\ulcorner \\psi \\urcorner)$.',
      'Applying the Diagonal Lemma to a hypothetical truth predicate $\\mathrm{True}(x)$ gives the Liar Sentence and yields *Tarski’s Undefinability Theorem*: no sufficiently expressive consistent language can define its own truth predicate. Note that *real closed fields* (elementary Euclidean geometry / algebra over $\\mathbb{R}$, Tarski) and *Presburger arithmetic* (addition without multiplication) *are* complete and decidable—incompleteness kicks in only once both $+$ and $\\times$ allow self-encoding.'
    ],
    commonPitfall: 'Using Gödel’s theorems to argue "all truth is relative" or "computers cannot think." The theorems apply strictly to *consistent, computably enumerable formal systems* encoding basic arithmetic—and a human mathematician would have to *know* they are consistent to outperform $S$, which Gödel’s Second Theorem also limits.',
    frontier: 'Reverse mathematics and proof-theoretic ordinals measure exact axiom strength needed for real theorems (e.g., Paris–Harrington, Goodstein’s theorem) that are true in $\\mathbb{N}$ yet unprovable in Peano Arithmetic.'
  },
  'log-10': {
    fromScratch: [
      'Classical logic rests on rigid rules: every sentence is either True or False (Law of Excluded Middle), nothing can be both (Non-Contradiction), and you can reuse any fact as many times as you like. Non-classical logics drop one rule at a time to match real-world problems.',
      'For example, *intuitionistic logic* demands a constructive recipe before accepting "$A \\lor \\neg A$"; *paraconsistent logic* contains messy real-world contradictions without letting everything explode; *linear logic* treats facts like single-use subway tickets; and *fuzzy logic* uses smooth truth degrees from $0$ to $1$.'
    ],
    analogy: 'If classical logic is a strict light switch (pure ON/OFF with infinite copies), fuzzy logic is a dimmer dial, linear logic is a coin you spend once, and intuitionistic logic is refusing to say "there is a key in that house" until you actually find and hold it.',
    workedExample: {
      title: 'Why Classical Proof Fails Constructively (Irrational Power)',
      setup: 'Prove there exist irrational numbers $a, b$ such that $a^b$ is rational—and compare the classical vs. constructive proof.',
      steps: [
        'Consider the number $x = \\sqrt{2}^{\\sqrt{2}}$. By classical Law of Excluded Middle, either $x$ is rational or $x$ is irrational.',
        'If $x$ is rational, pick $a = b = \\sqrt{2}$. Done.',
        'If $x$ is irrational, pick $a = x$ and $b = \\sqrt{2}$. Then $a^b = (\\sqrt{2}^{\\sqrt{2}})^{\\sqrt{2}} = \\sqrt{2}^2 = 2$, which is rational. Done.',
        'Notice the non-constructive gap: this classical proof establishes *existence* without telling you *which* of the two pairs actually works (Gelfond–Schneider later proved $\\sqrt{2}^{\\sqrt{2}}$ is transcendental).'
      ],
      result: 'Intuitionistic logic rejects non-constructive shortcuts so every proved $\\exists x\\,P(x)$ carries an explicit algorithm producing $x$.'
    },
    deepDive: [
      'In Heyting’s BHK semantics (Brouwer–Heyting–Kolmogorov), intuitionistic truth means possessing a *construction*: a proof of $A \\to B$ is a computable function turning proofs of $A$ into proofs of $B$, dropping $A \\lor \\neg A$ and double negation elimination ($\\neg\\neg A \\to A$). Kripke models for intuitionistic logic enforce *monotonicity* of knowledge over time (once proved, always proved).',
      'Substructural logics (like Girard’s Linear Logic) drop structural rules from sequent calculus: removing *contraction* ($A$ cannot be duplicated freely) and *weakening* ($A$ cannot be discarded unused) creates exact resource accounting—directly inspiring Rust’s ownership/borrow checker and session types in programming languages.'
    ],
    commonPitfall: 'Thinking fuzzy logic is the same as probability. "The bottle is 0.5 full" is a *degree of membership* (fuzzy vagueness), whereas "there is a 50% chance the bottle is full" is *uncertainty about a sharp outcome* (probability).',
    frontier: 'Paraconsistent databases tolerate inconsistent sensor feeds or conflicting legal rules gracefully, while linear/affine type systems guarantee memory safety and quantum no-cloning compliance at compile time.'
  },
  'log-11': {
    fromScratch: [
      'Deductive logic guarantees 100% certainty when premises are true, yet most real-life knowledge is *ampliative*—we go beyond what we directly saw. Three tools handle uncertainty: *induction* (generalizing from repeated observations), *abduction* (inference to the best explanation), and *probability* (putting precise numbers on belief).',
      'Instead of asking "Is it proven?", Bayesian probability asks: "Before seeing this clue, how likely was my hypothesis—and how much more or less likely should this clue make it?"'
    ],
    analogy: 'Think of a detective balancing scales: your prior suspicion sets the initial tilt, while each new piece of evidence adds weight to the side that *predicts* that evidence best.',
    workedExample: {
      title: 'Why Induction Alone Needs Background Structure',
      setup: 'Evaluate Nelson Goodman’s "grue" paradox: define *grue* as "green if observed before year 3000, and blue otherwise."',
      steps: [
        'Every emerald observed so far (before year 3000) is green—confirming the hypothesis "All emeralds are green."',
        'Wait: every emerald observed so far was also observed before year 3000 and is green—so every single one is *also* **grue**.',
        'Both hypotheses match 100% of past data identically, yet they predict opposite colors for an emerald dug up in year 3001.',
        'Simple rule-counting ("more matching instances = more probable") cannot tell them apart without a *prior preference* for simpler, natural, projectible predicates (Occam’s razor / Solomonoff induction).'
      ],
      result: 'Evidence confirms a hypothesis only relative to prior plausibility—never in a purely neutral vacuum.'
    },
    deepDive: [
      'Cox’s theorem and Dutch-book arguments prove that any agent whose numerical degrees of belief obey basic coherence rules (cannot be exploited into a guaranteed financial loss by a set of simultaneous bets) must satisfy Kolmogorov’s probability axioms and update by conditioning ($P(H\\mid E) = P(E\\mid H)P(H)/P(E)$).',
      'Yet probabilistic coherence does not solve Hume’s Problem of Induction entirely: it dictates *consistency of updating*, not which initial prior $P(H)$ to pick. Algorithmic information theory (Solomonoff induction) offers a universal mathematical prior proportional to $2^{-K(H)}$, where $K(H)$ is the shortest program length generating the hypothesis—formalizing Occam’s razor, though $K(H)$ itself is uncomputable.'
    ],
    commonPitfall: 'Confusing *diagnostic likelihood* $P(\\text{evidence} \\mid \\text{hypothesis})$ with *posterior belief* $P(\\text{hypothesis} \\mid \\text{evidence})$—the base-rate fallacy. Even a clue seen in 99% of guilty cases does not imply 99% guilt if innocent suspects far outnumber guilty ones.',
    frontier: 'How do humans and AI systems approximate optimal Bayesian updating under bounded compute and misspecified models (where the true explanation is not even inside the hypothesis space)?'
  },
  'log-12': {
    fromScratch: [
      'Real conversations, debates, and headlines rarely look like clean textbook formulas—they rely on hidden assumptions, loaded words, and emotional shortcuts. Informal logic trains you to spot *bad reasoning patterns* (fallacies) while staying fair to what a speaker actually meant.',
      'The golden rule of analysis is the *Principle of Charity*: before poking holes in an opponent’s argument, restate the strongest, most reasonable version of it ("steelmanning"). Only then check for relevance, missing premises, or circularity.'
    ],
    analogy: 'Formal logic inspects the welded joints of a bridge; informal logic checks whether the builder picked the right river, used honest blueprints, and didn’t distract the inspector while hiding rusty bolts.',
    workedExample: {
      title: 'Unpacking a Stacked Everyday Argument',
      setup: 'Analyze: "Nobody has ever proved that aliens do NOT visit Earth, and the professor proposing skepticism got fired last year anyway—so clearly alien visitation is real."',
      steps: [
        'Separate the two claims being smuggled together: (a) lack of disproof, and (b) the skeptic’s employment status.',
        'Diagnose (a): **Appeal to Ignorance** (*ad ignorantiam*). Failing to disprove a claim is zero positive evidence for it—otherwise the same logic proves invisible dragons exist.',
        'Diagnose (b): **Ad Hominem**. Firing or criticizing the messenger does not affect the empirical evidence (unless the firing exposed fabricated data directly relevant to the claim).',
        'Apply the Principle of Charity: the fair underlying point is simply "absence of proof isn’t conclusive disproof either," which supports *agnosticism*, not confident belief.'
      ],
      result: 'Two classic informal fallacies detected; even the charitable reading yields suspended judgment, not confirmation.'
    },
    deepDive: [
      'Informal fallacies are notoriously *defeasible*—unlike formal fallacies (affirming the consequent), the same surface pattern can be rational or fallacious depending on dialogue context. An appeal to authority (*ad verecundiam*) is fallacious when citing a celebrity outside their field, yet entirely rational when deferring to a consensus of domain experts reviewing replicated evidence.',
      'Even *begging the question* (circular reasoning: $P \\vdash P$) is formally *valid*—proof that informal relevance and epistemic progress matter beyond truth preservation. Pragmatic argumentation theory (Walton, pragma-dialectics) treats fallacies as violations of cooperative inquiry rules—like shifting the burden of proof or smuggling contested claims inside presuppositions.'
    ],
    commonPitfall: 'Using the *Fallacy Fallacy*: dismissing a speaker’s conclusion as automatically false just because they made a bad argument for it. Spot a fallacy to withdraw support from the *reasoning*, then check the underlying evidence separately.',
    frontier: 'Automated argument mining and media-literacy frameworks combine informal logic with cognitive-bias psychology (psych-07) to diagnose persuasion techniques across digital platforms.'
  }
};
