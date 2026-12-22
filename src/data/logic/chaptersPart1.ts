import type { Chapter } from '../types';

export const LOGIC_CHAPTERS_PART_1: Chapter[] = [
  {
    id: 'log-01',
    number: '01',
    slug: 'arguments-validity',
    part: 'Classical Systems',
    domain: 'Core Logic',
    title: 'Arguments, Validity & Soundness',
    subtitle: 'Distinguishing truth from structural necessity across deductive and defeasible reasoning.',
    summary: 'Premises, conclusions, deductive validity, soundness, countermodels, and semantic entailment.',
    readTime: '7 min read',
    sections: [
      {
        id: 'validity-vs-truth',
        title: 'Separating Form From Content',
        paragraphs: [
          'Logic evaluates whether a conclusion follows from premises, not whether the premises themselves happen to be true in the world. An argument is deductively valid when it is impossible for every premise to be true while the conclusion is false—a structural guarantee written as $\\Gamma \\models \\varphi$.',
          'Soundness adds the empirical demand that the premises actually hold. A valid argument with a false premise can still produce a true conclusion by coincidence, whereas a sound argument guarantees a true conclusion by necessity. Separating these two layers prevents mistaking persuasive prose for valid inference.'
        ],
        principle: {
          label: 'Semantic Entailment',
          statement: '$$\\Gamma \\models \\varphi \\iff \\text{every interpretation satisfying all } \\psi \\in \\Gamma \\text{ also satisfies } \\varphi$$',
        },
        keyPoints: [
          { term: 'Validity', detail: 'Structural property: no possible interpretation makes all premises true and the conclusion false.' },
          { term: 'Soundness', detail: 'Combined property: the argument is valid and every premise is actually true.' },
          { term: 'Counterexample', detail: 'A single interpretation making every premise true and the conclusion false immediately refutes validity.' },
        ],
      },
      {
        id: 'logical-form',
        title: 'Substitution Instances and Logical Constants',
        paragraphs: [
          'To test validity without bias from familiar content, logicians partition vocabulary into logical constants (such as "not", "and", "or", "if…then", "all", "some") and non-logical content terms. Replacing content terms uniformly preserves logical form.',
          'Consider the schema: "All $A$ are $B$; all $B$ are $C$; therefore all $A$ are $C$." Replacing $A, B, C$ with arbitrary predicates yields infinitely many valid arguments because the form itself admits no counterexample. By contrast, "All $A$ are $B$; some $B$ are $C$; therefore some $A$ are $C$" fails—pick $A=$ dogs, $B=$ mammals, $C=$ whales.'
        ],
        comparison: {
          heading: 'Four Combinations of Validity and Premise Truth',
          columns: ['Status', 'Premises & Conclusion', 'Example Pattern'],
          rows: [
            ['Valid & Sound', 'All premises true; conclusion necessarily true', 'All mammals are warm-blooded; whales are mammals; whales are warm-blooded.'],
            ['Valid & Unsound', 'At least one premise false; conclusion may be true or false', 'All fish fly; salmon are fish; salmon fly.'],
            ['Invalid, True Conclusion', 'True premises and true conclusion, but form fails', 'If it rains, streets are wet; streets are wet; it rained.'],
            ['Invalid, False Conclusion', 'Counterexample directly witnessed', 'All cats are mammals; all dogs are mammals; all cats are dogs.'],
          ],
        },
      },
      {
        id: 'syntax-vs-semantics',
        title: 'Object Language, Metalanguage, and Turnstiles',
        paragraphs: [
          'Formal logic carefully separates the object language (the symbolic formulas under study) from the metalanguage (the mathematical language used to reason about those formulas). Confusing mention with use breeds paradoxes and hidden assumptions.',
          'Two turnstiles track the core divide in formal logic: syntactic derivability $\\Gamma \\vdash \\varphi$ asks whether a finite sequence of formal proof steps transforms $\\Gamma$ into $\\varphi$, while semantic entailment $\\Gamma \\models \\varphi$ asks whether every model satisfying $\\Gamma$ also satisfies $\\varphi$. Connecting those two notions is the central achievement of twentieth-century logic.'
        ],
        keyPoints: [
          { term: 'Syntactic Turnstile', detail: 'Written $\\Gamma \\vdash \\varphi$: $\\varphi$ is formally derivable from assumptions $\\Gamma$ by mechanical inference rules.' },
          { term: 'Semantic Turnstile', detail: 'Written $\\Gamma \\models \\varphi$: $\\varphi$ holds in every structure where all formulas in $\\Gamma$ hold.' },
          { term: 'Strength vs. Cogency', detail: 'Inductive analogues of validity and soundness: strong arguments make false conclusions improbable; cogent ones also start from true premises.' },
        ],
      },
    ],
    thinkers: [
      { name: 'Aristotle', years: '384–322 BCE', contribution: 'Systematized the first formal study of deductive syllogisms in the Prior Analytics.' },
      { name: 'Alfred Tarski', years: '1901–1983', contribution: 'Defined formal semantic consequence and truth relative to a metalanguage.' },
    ],
    coreTerms: ['Validity', 'Soundness', 'Semantic Entailment', 'Counterexample', 'Logical Form', 'Syntactic Turnstile'],
    takeaways: [
      'Validity tests whether truth is preserved across every possible interpretation, never whether premises are factually true.',
      'One concrete counterexample suffices to prove an argument schema invalid; proving validity requires ruling out all possible counterexamples.',
      'Formal logic splits syntactic proof ($\\vdash$) from semantic truth ($\\models$) so their equivalence can be proved rather than assumed.',
    ],
  },
  {
    id: 'log-02',
    number: '02',
    slug: 'propositional-logic',
    part: 'Classical Systems',
    domain: 'Propositional Logic',
    title: 'Propositional Logic & Truth Functions',
    subtitle: 'Boolean connectives, truth tables, normal forms, functional completeness, and SAT.',
    summary: 'Atomic propositions, connectives, material conditional, De Morgan laws, CNF/DNF, and compactness.',
    readTime: '8 min read',
    relatedModel: 'truth-table',
    sections: [
      {
        id: 'truth-functional-connectives',
        title: 'Truth-Functional Connectives and Semantics',
        paragraphs: [
          'Classical propositional logic treats whole declarative sentences as indivisible atoms ($p, q, r, \\dots$) assigned truth values in $\\{0, 1\\}$. Every compound formula is truth-functional: its value depends exclusively on the truth values of its immediate subformulas.',
          'The material conditional $p \\to q$ is defined strictly as $\\neg p \\lor q$: it is false only when $p$ is true and $q$ is false. This vacuous truth when $p$ is false diverges from everyday causal "if…then", yet it makes mathematical proofs tractable because $p \\to q$ is equivalent to its contrapositive $\\neg q \\to \\neg p$.'
        ],
        comparison: {
          heading: 'Core Boolean Connectives',
          columns: ['Connective', 'Syntax & Equivalent', 'False When'],
          rows: [
            ['Negation', '$\\neg p$', '$p = 1$'],
            ['Conjunction', '$p \\land q$', 'At least one operand is $0$'],
            ['Disjunction', '$p \\lor q$', 'Both operands are $0$'],
            ['Material Conditional', '$p \\to q \\equiv \\neg p \\lor q$', '$p = 1$ and $q = 0$'],
            ['Biconditional', '$p \\leftrightarrow q \\equiv (p \\to q) \\land (q \\to p)$', '$p \\neq q$'],
            ['Exclusive Or', '$p \\oplus q \\equiv (p \\lor q) \\land \\neg(p \\land q)$', '$p = q$'],
          ],
        },
      },
      {
        id: 'equivalences-normal-forms',
        title: 'Equivalences, Duality, and Normal Forms',
        paragraphs: [
          'With $n$ propositional variables, there are $2^n$ valuation rows and $2^{2^n}$ distinct Boolean functions. De Morgan’s laws, distributivity, and double negation transform any formula into canonical normal forms without changing its truth table.',
          'Disjunctive Normal Form (DNF) writes a formula as an OR of AND-clauses (reading off the true rows), whereas Conjunctive Normal Form (CNF) writes an AND of OR-clauses (forbidding each false row). CNF drives modern SAT solvers because unit propagation and resolution operate directly on clauses.'
        ],
        principle: {
          label: 'De Morgan’s Laws',
          statement: '$$\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q, \\qquad \\neg(p \\lor q) \\equiv \\neg p \\land \\neg q$$',
        },
        keyPoints: [
          { term: 'Tautology & Contradiction', detail: 'A tautology evaluates to $1$ on every row ($\\models \\varphi$); a contradiction evaluates to $0$ on every row.' },
          { term: 'Functional Completeness', detail: 'A connective set is adequate if it expresses every Boolean function: $\\{\\neg, \\land\\}$, $\\{\\neg, \\lor\\}$, $\\{\\text{NAND}\\}$, and $\\{\\text{NOR}\\}$ are all complete.' },
          { term: 'Disjunctive Normal Form', detail: 'Any satisfiable formula decomposes into a disjunction of minterms matching its true truth-table rows.' },
        ],
      },
      {
        id: 'resolution-compactness',
        title: 'Resolution and Propositional Compactness',
        paragraphs: [
          'Testing satisfiability (SAT) via brute-force truth tables takes $O(2^n)$ time, making it NP-complete (Cook–Levin theorem, 1971). Despite worst-case hardness, conflict-driven clause learning (CDCL) solvers routinely decide industrial instances with millions of variables by combining unit propagation, clause learning, and restarts.',
          'Propositional logic satisfies compactness: an infinite set of formulas $\\Gamma$ is satisfiable if and only if every finite subset of $\\Gamma$ is satisfiable. Compactness lifts finitary proof methods to infinite theories and underpins arguments across algebra, combinatorics, and graph coloring (e.g., De Bruijn–Erdős).'
        ],
        keyPoints: [
          { term: 'Resolution Rule', detail: 'From clauses $(A \\lor p)$ and $(B \\lor \\neg p)$, infer $(A \\lor B)$. Deriving the empty clause $\\square$ proves unsatisfiability.' },
          { term: 'Compactness', detail: 'If every finite subset of $\\Gamma$ has a satisfying valuation, then all of $\\Gamma$ has a simultaneous valuation.' },
        ],
      },
    ],
    thinkers: [
      { name: 'George Boole', years: '1815–1864', contribution: 'Algebraized logic over two values, turning deductive reasoning into symbolic calculation.' },
      { name: 'Augustus De Morgan', years: '1806–1871', contribution: 'Formulated the duality laws governing negation across conjunction and disjunction.' },
      { name: 'Emil Post', years: '1897–1954', contribution: 'Proved functional completeness criteria (Post’s lattice) and completeness of propositional calculus.' },
    ],
    coreTerms: ['Truth-Functional', 'Material Conditional', 'Tautology', 'Functional Completeness', 'Conjunctive Normal Form', 'Compactness'],
    takeaways: [
      'A single connective—NAND ($\\uparrow$) or NOR ($\\downarrow$)—suffices to express every possible Boolean truth function.',
      'The material conditional $p \\to q$ is false solely when $p$ is true and $q$ is false; it is logically identical to $\\neg q \\to \\neg p$.',
      'CNF turns arbitrary formulas into clause sets that resolution and CDCL SAT solvers manipulate directly.',
    ],
  },
  {
    id: 'log-03',
    number: '03',
    slug: 'predicate-logic',
    part: 'Classical Systems',
    domain: 'First-Order Logic',
    title: 'First-Order Predicate Logic',
    subtitle: 'Quantifiers, domains of discourse, relations, scope ambiguity, and identity.',
    summary: 'Variables, predicates, universal and existential quantification, Skolemization, and expressiveness limits.',
    readTime: '9 min read',
    relatedModel: 'syllogism-venn',
    sections: [
      {
        id: 'quantifiers-and-relations',
        title: 'From Propositions to Objects and Relations',
        paragraphs: [
          'Propositional logic cannot validate "All humans are mortal; Socrates is human; therefore Socrates is mortal" because it cannot look inside sentences. First-order logic (FOL) introduces a domain of discourse $D$, constants, variables, functions, predicates, and two quantifiers: universal ($\\forall$) and existential ($\\exists$).',
          'Gottlob Frege’s breakthrough in 1879 was allowing nested quantifiers over arbitrary multi-place relations. Whereas Aristotelian syllogisms handled monadic statements ("all $A$ are $B$"), FOL expresses order, adjacency, limits, and continuity—such as the $\\varepsilon$–$\\delta$ definition of continuity: $$\\forall x \\forall \\varepsilon > 0 \\; \\exists \\delta > 0 \\; \\forall y \\; (|x - y| < \\delta \\to |f(x) - f(y)| < \\varepsilon).$$'
        ],
        keyPoints: [
          { term: 'Quantifier Duality', detail: '$\\neg \\forall x\\, P(x) \\equiv \\exists x\\, \\neg P(x)$ and $\\neg \\exists x\\, P(x) \\equiv \\forall x\\, \\neg P(x)$ generalize De Morgan’s laws.' },
          { term: 'Free vs. Bound Variables', detail: 'A variable is bound if inside the scope of a matching quantifier; sentences have zero free variables and definite truth values in a structure.' },
          { term: 'Scope Order', detail: '$\\forall x \\exists y\\, R(x, y)$ ("everyone loves someone") is strictly weaker than $\\exists y \\forall x\\, R(x, y)$ ("there is one person everyone loves").' },
        ],
      },
      {
        id: 'aristotelian-syllogisms',
        title: 'Translating Syllogisms and Modern Existential Import',
        paragraphs: [
          'Classical categorical logic classified statements into four forms: A ("All $S$ are $P$"), E ("No $S$ are $P$"), I ("Some $S$ are $P$"), and O ("Some $S$ are not $P$"). Modern FOL translates A as $\\forall x(Sx \\to Px)$, which is vacuously true when no $S$ exists.',
          'Because FOL drops Aristotle’s assumption that categories are non-empty (existential import), some traditionally valid moods like Darapti fail unless an extra premise $\\exists x\\, Sx$ is explicitly supplied. Adding identity ($=$) lets FOL express exact numerical counts ("there exist exactly two solutions") without leaving first-order syntax.'
        ],
        comparison: {
          heading: 'Four Categorical Forms in First-Order Logic',
          columns: ['Form', 'Natural Language', 'FOL Translation'],
          rows: [
            ['A (Universal Affirmative)', 'All $S$ are $P$', '$\\forall x\\,(S(x) \\to P(x))$'],
            ['E (Universal Negative)', 'No $S$ are $P$', '$\\forall x\\,(S(x) \\to \\neg P(x))$'],
            ['I (Particular Affirmative)', 'Some $S$ are $P$', '$\\exists x\\,(S(x) \\land P(x))$'],
            ['O (Particular Negative)', 'Some $S$ are not $P$', '$\\exists x\\,(S(x) \\land \\neg P(x))$'],
          ],
        },
      },
      {
        id: 'prenex-and-limits',
        title: 'Prenex Form, Skolemization, and Expressive Boundaries',
        paragraphs: [
          'Any FOL formula can be rewritten in prenex normal form with all quantifiers moved to the front. Skolemization then eliminates existential quantifiers by introducing fresh Skolem functions capturing dependence on preceding universal quantifiers—preserving satisfiability (equisatisfiability) for automated theorem provers and resolution.',
          'First-order logic cannot express certain natural properties in a single formula: finiteness of the domain, graph connectivity, or the standard notion of "well-ordering" all exceed FOL’s expressive power due to compactness and Löwenheim–Skolem theorems. Second-order logic quantifies over predicates directly, gaining expressiveness at the cost of completeness.'
        ],
        keyPoints: [
          { term: 'Existential Import', detail: 'Assumption that a universal subject term denotes at least one object; modern FOL rejects this unless stated explicitly.' },
          { term: 'Skolemization', detail: 'Replacing $\\forall x \\exists y\\, R(x,y)$ with $\\forall x\\, R(x, f(x))$ removes existentials while preserving satisfiability.' },
          { term: 'First-Order Identity', detail: 'Axioms of reflexivity ($\\forall x\\, x=x$) and indiscernibility ($x=y \\to (\\varphi(x) \\leftrightarrow \\varphi(y))$) enable counting quantifiers.' },
        ],
      },
    ],
    thinkers: [
      { name: 'Gottlob Frege', years: '1848–1925', contribution: 'Invented quantifier-variable notation and predicate logic in Begriffsschrift (1879).' },
      { name: 'Thoralf Skolem', years: '1887–1963', contribution: 'Introduced Skolem normal forms and proved the downward Löwenheim–Skolem theorem.' },
    ],
    coreTerms: ['Universal Quantifier', 'Existential Quantifier', 'Domain of Discourse', 'Existential Import', 'Skolemization', 'Scope Ambiguity'],
    takeaways: [
      'Quantifier order is non-commutative: swapping $\\forall x \\exists y$ with $\\exists y \\forall x$ changes logical strength.',
      'Modern FOL rejects hidden existential import, translating "all $S$ are $P$" vacuously as $\\forall x(Sx \\to Px)$.',
      'First-order logic trades away direct expressibility of finiteness and connectivity to preserve completeness and compactness.',
    ],
  },
  {
    id: 'log-04',
    number: '04',
    slug: 'natural-deduction-sequents',
    part: 'Proof & Semantics',
    domain: 'Proof Theory',
    title: 'Natural Deduction & Sequent Calculus',
    subtitle: 'Introduction and elimination rules, structural rules, cut elimination, and Curry–Howard.',
    summary: 'Gentzen’s natural deduction, Fitch/tree proofs, sequents, cut elimination, and proofs as programs.',
    readTime: '8 min read',
    sections: [
      {
        id: 'intro-elim-rules',
        title: 'Meaning Through Introduction and Elimination Rules',
        paragraphs: [
          'Hilbert-style axiom systems minimize inference rules (often just Modus Ponens) at the cost of opaque, unreadable proofs. In 1934, Gerhard Gentzen invented natural deduction, mirroring how mathematicians actually reason: assume a hypothesis temporarily, derive a conclusion, and discharge the assumption.',
          'Each connective receives a matched pair of rules: an Introduction rule specifying how to prove a formula headed by that connective, and an Elimination rule specifying what follows from having proved it. For implication, assuming $A$ to derive $B$ introduces $A \\to B$; having $A \\to B$ and $A$ eliminates $\\to$ to yield $B$.'
        ],
        comparison: {
          heading: 'Natural Deduction Core Rule Pairs',
          columns: ['Connective', 'Introduction (Build)', 'Elimination (Use)'],
          rows: [
            ['Conjunction ($\\land$)', 'From $A$ and $B$, infer $A \\land B$', 'From $A \\land B$, infer $A$ (or $B$)'],
            ['Conditional ($\\to$)', 'Assuming $[A]$ derive $B$, discharge to $A \\to B$', 'Modus Ponens: $A \\to B, A \\vdash B$'],
            ['Disjunction ($\\lor$)', 'From $A$, infer $A \\lor B$ (or from $B$)', 'Case split: $A \\lor B$, $[A]\\vdash C$, $[B]\\vdash C \\Rightarrow C$'],
            ['Negation ($\\neg$)', 'Assuming $[A]$ derive $\\bot$, infer $\\neg A$', 'From $A$ and $\\neg A$, infer $\\bot$'],
            ['Universal ($\\forall$)', 'Derive $P(y)$ for arbitrary fresh $y \\Rightarrow \\forall x P(x)$', 'From $\\forall x P(x)$, infer $P(t)$ for any term $t$'],
          ],
        },
      },
      {
        id: 'sequent-calculus-cut',
        title: 'Sequent Calculus and Cut Elimination',
        paragraphs: [
          'Gentzen’s sequent calculus ($LK$ classical, $LJ$ intuitionistic) organizes proofs around sequents $\\Gamma \\vdash \\Delta$, interpreted as: if every formula in $\\Gamma$ holds, at least one formula in $\\Delta$ holds. Left rules decompose formulas in $\\Gamma$; right rules build formulas in $\\Delta$.',
          'Gentzen’s Hauptsatz (cut-elimination theorem) proves that the Cut rule—proving an intermediate lemma $A$ to connect $\\Gamma \\vdash A, \\Delta$ with $A, \\Gamma \\vdash \\Delta$—can always be removed without losing provability. Cut-free proofs satisfy the subformula property: every formula appearing in the proof is a subformula of the theorem itself, directly implying consistency.'
        ],
        principle: {
          label: 'The Cut Rule',
          statement: '$$\\frac{\\Gamma \\vdash A, \\Delta \\qquad A, \\Gamma \\vdash \\Delta}{\\Gamma \\vdash \\Delta}$$',
        },
        keyPoints: [
          { term: 'Structural Rules', detail: 'Weakening (adding unused assumptions), Contraction (merging duplicates), and Exchange (reordering). Dropping them yields substructural logics like linear logic.' },
          { term: 'Subformula Property', detail: 'In a cut-free sequent proof, no extraneous concepts enter; consistency follows because the empty sequent $\\vdash$ has no cut-free proof.' },
        ],
      },
      {
        id: 'curry-howard',
        title: 'The Curry–Howard Correspondence',
        paragraphs: [
          'Natural deduction harbors a profound isomorphism with typed lambda calculus, discovered by Haskell Curry and William Alvin Howard. Propositions correspond to types, constructive proofs correspond to executable programs, and simplifying a proof (removing an intro-then-elim detour) corresponds identically to evaluating a program ($\\beta$-reduction).',
          'Under this correspondence, conjunction $A \\land B$ is a product/pair type, disjunction $A \\lor B$ is a tagged sum type, implication $A \\to B$ is a function type, and universal quantification $\\forall x:T.\\, P(x)$ is a dependent function type ($\\Pi$-type). Modern proof assistants—Lean, Coq/Rocq, Agda, and Isabelle—execute mathematics directly on this bridge.'
        ],
        keyPoints: [
          { term: 'Proof Normalization', detail: 'Removing redundant introduction-immediately-followed-by-elimination detours mirrors $\\beta$-reduction in computation.' },
          { term: 'Curry–Howard Isomorphism', detail: 'Exact structural correspondence between intuitionistic logic proofs, typed lambda terms, and Cartesian closed categories.' },
          { term: 'Excluded Middle in Code', detail: 'Classical laws like Peirce’s law $((A \\to B) \\to A) \\to A$ correspond to non-local control operators such as continuations (`call/cc`).' },
        ],
      },
    ],
    thinkers: [
      { name: 'Gerhard Gentzen', years: '1909–1945', contribution: 'Created natural deduction, sequent calculus, and proved cut elimination and consistency of arithmetic via transfinite induction.' },
      { name: 'Haskell Curry', years: '1900–1982', contribution: 'Linked combinatory logic types directly to Hilbert-style axioms.' },
      { name: 'William Alvin Howard', years: '1926–', contribution: 'Extended the formulas-as-types correspondence to full intuitionistic natural deduction.' },
    ],
    coreTerms: ['Natural Deduction', 'Sequent Calculus', 'Cut Elimination', 'Subformula Property', 'Structural Rules', 'Curry–Howard Isomorphism'],
    takeaways: [
      'Gentzen defined logical constants cleanly via paired Introduction and Elimination rules.',
      'Eliminating cuts yields proofs containing only subformulas of the goal, establishing consistency and enabling automated proof search.',
      'Propositions are types and constructive proofs are programs—simplifying a proof runs the program.',
    ],
  },
  {
    id: 'log-05',
    number: '05',
    slug: 'model-theory-completeness',
    part: 'Proof & Semantics',
    domain: 'Model Theory',
    title: 'Model Theory, Soundness & Completeness',
    subtitle: 'Structures, satisfaction, Gödel’s completeness theorem, compactness, and nonstandard models.',
    summary: 'Tarski semantics, soundness, completeness, Henkin construction, and Löwenheim–Skolem.',
    readTime: '9 min read',
    sections: [
      {
        id: 'structures-satisfaction',
        title: 'Structures and Tarskian Truth',
        paragraphs: [
          'A first-order structure $\\mathcal{M} = (D, I)$ pairs a non-empty domain $D$ with an interpretation $I$ mapping constants to elements of $D$, function symbols to operations on $D$, and $n$-ary predicates to subsets of $D^n$. Tarski’s recursive definition specifies when $\\mathcal{M}$ satisfies a formula $\\varphi$ under variable assignment $s$, written $\\mathcal{M}, s \\models \\varphi$.',
          'Truth is always indexed to a model: the group axiom $\\forall x \\forall y\\,(x \\cdot y = y \\cdot x)$ is true in $(\\mathbb{Z}, +)$ and false in invertible $2 \\times 2$ matrices. Two structures are elementarily equivalent ($\\mathcal{M} \\equiv \\mathcal{N}$) if they satisfy the exact same first-order sentences—even when they are not isomorphic.'
        ],
        keyPoints: [
          { term: 'Soundness', detail: 'Every syntactically provable formula is semantically valid: $\\Gamma \\vdash \\varphi \\implies \\Gamma \\models \\varphi$.' },
          { term: 'Completeness', detail: 'Every semantically valid FOL formula is syntactically provable: $\\Gamma \\models \\varphi \\implies \\Gamma \\vdash \\varphi$ (Gödel, 1929).' },
          { term: 'Elementary Equivalence', detail: 'Two structures agree on every sentence expressible in the first-order language.' },
        ],
      },
      {
        id: 'henkin-completeness',
        title: 'Completeness and the Henkin Construction',
        paragraphs: [
          'Kurt Gödel’s 1929 completeness theorem established that first-order proof rules capture semantic entailment with zero gaps. Leon Henkin’s 1949 proof constructs a model directly out of syntax: starting from any consistent set of sentences $\\Gamma$, add "witness constants" for every existential sentence $\\exists x\\, \\varphi(x)$, extend to a maximally consistent set via Zorn’s lemma (or Lindenbaum’s lemma for countable languages), and quotient terms by provable equality.',
          'Crucially, completeness proves semi-decidability of FOL validity: a systematic prover will eventually halt on any valid theorem, yet may loop forever on invalid formulas (Church–Turing undecidability).'
        ],
        principle: {
          label: 'Gödel’s Completeness Theorem (1929)',
          statement: '$$\\Gamma \\vdash \\varphi \\iff \\Gamma \\models \\varphi \\quad \\text{(for first-order logic)}$$',
        },
      },
      {
        id: 'compactness-lowenheim',
        title: 'Compactness, Nonstandard Models, and Löwenheim–Skolem',
        paragraphs: [
          'Compactness falls straight out of completeness: since any formal proof uses only finitely many premises, $\\Gamma \\vdash \\bot$ only if a finite subset $\\Gamma_0 \\vdash \\bot$. Consequently, any theory with arbitrarily large finite models has an infinite model—and adding a new constant $c$ with sentences $c > 0, c > 1, c > 2, \\dots$ creates a nonstandard model of arithmetic containing infinite integers!',
          'The upward and downward Löwenheim–Skolem theorems show first-order logic cannot pin down infinite cardinalities: any countable theory with an infinite model has models of every infinite cardinality, generating Skolem’s paradox (even a countable model satisfies ZFC’s sentence asserting uncountable sets exist, because the bijection witnessing countability lies outside the model).'
        ],
        comparison: {
          heading: 'Consequences of First-Order Model Theory',
          columns: ['Theorem', 'Core Statement', 'Key Implication'],
          rows: [
            ['Completeness (1929)', '$\\Gamma \\models \\varphi \\Rightarrow \\Gamma \\vdash \\varphi$', 'First-order truth is captured by finite proof rules'],
            ['Compactness', 'All finite subsets satisfiable $\\Rightarrow$ full set satisfiable', 'No FOL sentence characterizes finiteness; creates infinitesimals'],
            ['Löwenheim–Skolem', 'Infinite models exist at every infinite cardinality', 'No infinite structure is uniquely pinned down up to isomorphism in FOL'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Kurt Gödel', years: '1906–1978', contribution: 'Proved completeness of first-order logic in his 1929 doctoral thesis.' },
      { name: 'Leon Henkin', years: '1921–2006', contribution: 'Devised the term-model completeness proof using witness constants.' },
      { name: 'Abraham Robinson', years: '1918–1974', contribution: 'Used compactness and nonstandard models to rigorously rehabilitate infinitesimals in nonstandard analysis.' },
    ],
    coreTerms: ['Structure', 'Soundness', 'Completeness', 'Henkin Construction', 'Löwenheim–Skolem', 'Elementary Equivalence'],
    takeaways: [
      'In first-order logic, provability ($\\vdash$) and semantic validity ($\\models$) coincide exactly—do not confuse Gödel’s Completeness Theorem with his Incompleteness Theorems for arithmetic.',
      'Because proofs are finite, compactness creates nonstandard models containing elements larger than every standard numeral.',
      'First-order theories cannot distinguish infinite cardinalities from the inside alone.',
    ],
  },
  {
    id: 'log-06',
    number: '06',
    slug: 'modal-temporal-logic',
    part: 'Proof & Semantics',
    domain: 'Modal & Temporal Logic',
    title: 'Modal, Epistemic & Temporal Logic',
    subtitle: 'Possible worlds, Kripke frames, frame conditions, knowledge operators, and LTL/CTL.',
    summary: 'Necessity and possibility, Kripke semantics, systems K/T/S4/S5, epistemic logic, and temporal verification.',
    readTime: '8 min read',
    relatedModel: 'kripke-modal',
    sections: [
      {
        id: 'kripke-semantics',
        title: 'Necessity, Possibility, and Kripke Frames',
        paragraphs: [
          'Classical logic evaluates truth in a single fixed world. Modal logic introduces two dual operators: necessity ($\\square \\varphi$, "it must be that $\\varphi$") and possibility ($\\diamond \\varphi \\equiv \\neg \\square \\neg \\varphi$, "it could be that $\\varphi$").',
          'Saul Kripke (1959) gave modal logic crisp relational semantics via a Kripke frame $(W, R)$—a set of possible worlds $W$ linked by an accessibility relation $R \\subseteq W \\times W$. At world $w$, $\\square \\varphi$ holds iff $\\varphi$ holds in every world $v$ accessible from $w$ ($wRv$). Changing simple graph properties of $R$ generates an entire landscape of modal axioms.'
        ],
        principle: {
          label: 'Kripke Satisfaction Clause for Necessity',
          statement: '$$(\\mathcal{M}, w) \\models \\square \\varphi \\iff \\forall v \\in W\\, (wRv \\implies (\\mathcal{M}, v) \\models \\varphi)$$',
        },
        comparison: {
          heading: 'Correspondence Between Axioms and Frame Properties',
          columns: ['System / Axiom', 'Formula', 'Required Property of $R$'],
          rows: [
            ['System $K$ (Distribution)', '$\\square(p \\to q) \\to (\\square p \\to \\square q)$', 'All frames (no restriction)'],
            ['Axiom $T$ (Reflexivity)', '$\\square p \\to p$', 'Reflexive ($\\forall w\\, wRw$)'],
            ['Axiom $B$ (Symmetry)', '$p \\to \\square\\diamond p$', 'Symmetric ($wRv \\Rightarrow vRw$)'],
            ['Axiom $4$ (Transitivity)', '$\\square p \\to \\square\\square p$', 'Transitive ($wRv \\land vRu \\Rightarrow wRu$)'],
            ['System $S5$ ($T+B+4$)', '$\\diamond p \\to \\square\\diamond p$', 'Equivalence relation (universal clusters)'],
          ],
        },
      },
      {
        id: 'epistemic-deontic',
        title: 'Epistemic, Deontic, and Provability Interpretations',
        paragraphs: [
          'The identical syntax adapts cleanly across disciplines by reinterpreting $R$. In epistemic logic, $K_a \\varphi$ reads "agent $a$ knows $\\varphi$", where $wRv$ means world $v$ is indistinguishable from $w$ given agent $a$’s information. Axiom $T$ encodes factivity (you can only know what is true), while positive introspection is Axiom $4$ and negative introspection is Axiom $5$ ($\\neg K_a \\varphi \\to K_a \\neg K_a \\varphi$).',
          'In deontic logic, $O\\varphi$ ("it is obligatory that $\\varphi$") drops Axiom $T$—since what ought to happen does not always occur—retaining only Axiom $D$ ($O\\varphi \\to P\\varphi$, "ought implies permitted"). In provability logic (GL), $\\square \\varphi$ reads "$\\varphi$ is provable in Peano Arithmetic", capturing Löb’s theorem directly.'
        ],
        keyPoints: [
          { term: 'Common Knowledge', detail: 'Group-level epistemic state: everyone knows $p$, everyone knows everyone knows $p$, ad infinitum ($C_G p$). Essential for distributed consensus and coordination games.' },
          { term: 'Logical Omniscience', detail: 'Limitation of basic epistemic logic: agents automatically know all tautologies and logical consequences of what they know.' },
        ],
      },
      {
        id: 'temporal-verification',
        title: 'Temporal Logic and Formal Verification',
        paragraphs: [
          'Linear Temporal Logic (LTL) treats $W$ as a timeline of system states, introducing operators $\\mathbf{X}$ (next), $\\mathbf{F}$ (eventually), $\\mathbf{G}$ (globally/always), and $\\mathbf{U}$ (until). Engineers specify hardware and distributed-protocol invariants rigorously: "every request is eventually granted" becomes $\\mathbf{G}(\\text{req} \\to \\mathbf{F}\\,\\text{grant})$.',
          'Computation Tree Logic (CTL) generalizes linear time to branching trees of future executions using path quantifiers $\\mathbf{A}$ (on all paths) and $\\mathbf{E}$ (on some path). Model checkers verify millions of finite system states against LTL/CTL formulas automatically, catching subtle concurrency deadlocks before silicon or software ships.'
        ],
        keyPoints: [
          { term: 'Safety vs. Liveness', detail: 'Safety properties assert "nothing bad ever happens" ($\\mathbf{G}\\,\\neg\\text{bad}$); liveness asserts "something good eventually happens" ($\\mathbf{F}\\,\\text{good}$).' },
          { term: 'Kripke Model', detail: 'A Kripke frame paired with a valuation assigning propositional truth values individually at each possible world.' },
        ],
      },
    ],
    thinkers: [
      { name: 'C. I. Lewis', years: '1883–1964', contribution: 'Founded modern modal logic systems $S1$–$S5$ to capture strict implication.' },
      { name: 'Saul Kripke', years: '1940–2022', contribution: 'Invented relational possible-worlds semantics uniting modal, intuitionistic, and temporal logics.' },
      { name: 'Amir Pnueli', years: '1941–2009', contribution: 'Introduced temporal logic for formally verifying reactive and concurrent programs.' },
    ],
    coreTerms: ['Kripke Frame', 'Accessibility Relation', 'System S5', 'Common Knowledge', 'Linear Temporal Logic', 'Safety vs. Liveness'],
    takeaways: [
      'Modal axioms mirror graph properties of accessibility: reflexivity yields $T$, transitivity yields $4$, equivalence relations yield $S5$.',
      'Reinterpreting $\\square$ turns the same formal machinery into necessity, knowledge, obligation, provability, or "always in the future".',
      'Temporal model checking turns safety and liveness requirements into exact symbolic specifications verifiable over state graphs.',
    ],
  },
];
