import type { Chapter } from '../types';

export const LOGIC_CHAPTERS_PART_2: Chapter[] = [
  {
    id: 'log-07',
    number: '07',
    slug: 'set-theory-ordinals',
    part: 'Foundations & Limits',
    domain: 'Set Theory',
    title: 'Set Theory, Relations, Cardinals & Ordinals',
    subtitle: 'ZFC axioms, Russell’s paradox, Cantor’s diagonalization, cardinalities, and choice.',
    summary: 'Naive vs. axiomatic set theory, equivalence and order relations, infinite sizes, and independence results.',
    readTime: '9 min read',
    relatedModel: 'set-algebra',
    sections: [
      {
        id: 'russell-and-zfc',
        title: 'Russell’s Paradox and the ZFC Axioms',
        paragraphs: [
          'Georg Cantor defined a set intuitively as any collection of definite objects. Gottlob Frege formalized that idea with unrestricted comprehension: every predicate $\\varphi(x)$ defines a set $\\{x : \\varphi(x)\\}$. In 1901, Bertrand Russell collapsed the system in one line by taking $R = \\{x : x \\notin x\\}$; asking whether $R \\in R$ forces $R \\in R \\iff R \\notin R$.',
          'Zermelo–Fraenkel set theory with the Axiom of Choice (ZFC) restores safety via restricted comprehension (Separation): you may only carve subsets out of an already-existing set. Paired with Extensionality, Pairing, Union, Power Set, Infinity, Replacement, and Foundation (which rules out $x \\in x$ and infinite descending membership chains), ZFC builds all of classical mathematics from the empty set $\\emptyset$.'
        ],
        keyPoints: [
          { term: 'Extensionality', detail: 'Two sets are identical iff they share exactly the same members: $\\forall z\\,(z \\in A \\leftrightarrow z \\in B) \\implies A = B$.' },
          { term: 'Axiom of Separation', detail: 'Replaces unrestricted comprehension so predicates can only filter existing sets, blocking Russell’s paradox.' },
          { term: 'Axiom of Choice', detail: 'Every family of non-empty sets admits a choice function; equivalent to Zorn’s Lemma and the Well-Ordering Theorem, yet implies counterintuitive Banach–Tarski decompositions.' },
        ],
      },
      {
        id: 'relations-and-functions',
        title: 'Relations, Functions, and Orderings',
        paragraphs: [
          'Using Kuratowski’s ordered pair $(a, b) = \\{\\{a\\}, \\{a, b\\}\\}$, binary relations $R \\subseteq A \\times B$ and functions are ordinary sets. Equivalence relations (reflexive, symmetric, transitive) partition a set into disjoint equivalence classes—the exact mechanism behind modular arithmetic, rational numbers, and quotient groups.',
          'Partial orders (reflexive, antisymmetric, transitive) model dependency graphs and subset inclusion ($\\subseteq$). Total orders add comparability, and well-orders further guarantee every non-empty subset has a least element—unlocking transfinite induction beyond the natural numbers.'
        ],
        comparison: {
          heading: 'Core Properties of Binary Relations',
          columns: ['Relation Type', 'Defining Axioms', 'Canonical Role'],
          rows: [
            ['Equivalence Relation', 'Reflexive, symmetric, transitive', 'Partitions set into quotient classes ($a \\equiv b \\pmod n$)'],
            ['Partial Order (Poset)', 'Reflexive, antisymmetric, transitive', 'Subset lattices, task DAGs, divisibility'],
            ['Total Order', 'Partial order + $\\forall x, y\\,(x \\le y \\lor y \\le x)$', 'Real line $(\\mathbb{R}, \\le)$, lexicographic sorting'],
            ['Well-Order', 'Total order + every non-empty subset has a min', 'Natural numbers $\\mathbb{N}$, ordinals, transfinite induction'],
          ],
        },
      },
      {
        id: 'cantor-ordinals-ch',
        title: 'Cantor’s Paradise, Ordinals, and Independence',
        paragraphs: [
          'Two sets have equal cardinality ($|A| = |B|$) when there is a bijection between them. Cantor proved $\\mathbb{Q}$ is countable ($|\\mathbb{Q}| = |\\mathbb{N}| = \\aleph_0$), yet $\\mathbb{R}$ is strictly larger via his diagonal argument: any list of real numbers differs from the newly constructed diagonal number in every slot.',
          'More generally, Cantor’s theorem proves $|A| < |\\mathcal{P}(A)|$ for every set—creating an endless tower of infinities ($\\aleph_0 < 2^{\\aleph_0} < \\dots$). The Continuum Hypothesis (CH) asks whether any set lies strictly between $|\\mathbb{N}|$ and $|\\mathbb{R}|$. Gödel (1940) showed CH is consistent with ZFC, and Paul Cohen (1963) used forcing to show $\\neg$CH is also consistent—making CH formally independent of ZFC.'
        ],
        principle: {
          label: 'Cantor’s Theorem',
          statement: '$$|A| < |\\mathcal{P}(A)| \\quad \\text{for every set } A \\text{ (no surjection } f: A \\to \\mathcal{P}(A) \\text{ exists)}$$',
        },
        keyPoints: [
          { term: 'Diagonalization', detail: 'Constructs an element disagreeing with the $n$-th listed object at position $n$, proving uncountability and driving undecidability proofs.' },
          { term: 'Continuum Hypothesis', detail: 'The conjecture $2^{\\aleph_0} = \\aleph_1$, proved independent of ZFC by Gödel and Cohen.' },
          { term: 'Ordinal Numbers', detail: 'Transfinite order types generalizing counting ($0, 1, \\dots, \\omega, \\omega+1, \\dots, \\omega^2, \\dots$) built as transitive well-ordered sets (von Neumann ordinals).' },
        ],
      },
    ],
    thinkers: [
      { name: 'Georg Cantor', years: '1845–1918', contribution: 'Founded set theory, transfinite arithmetic, and proved uncountability of $\\mathbb{R}$ via diagonalization.' },
      { name: 'Bertrand Russell', years: '1872–1970', contribution: 'Exposed naive comprehension’s contradiction and developed ramified type theory.' },
      { name: 'Paul Cohen', years: '1934–2007', contribution: 'Invented forcing to prove independence of both AC and the Continuum Hypothesis.' },
    ],
    coreTerms: ['Russell’s Paradox', 'ZFC Axioms', 'Equivalence Relation', 'Diagonalization', 'Axiom of Choice', 'Continuum Hypothesis'],
    takeaways: [
      'Self-referential comprehension breaks naive set theory; ZFC avoids paradox by restricting comprehension to subsets of existing sets.',
      'Not all infinities are equal: Cantor’s power-set theorem produces an unbounded hierarchy of strictly larger cardinals.',
      'The Continuum Hypothesis can neither be proved nor disproved from standard ZFC axioms.',
    ],
  },
  {
    id: 'log-08',
    number: '08',
    slug: 'computability-formal-languages',
    part: 'Foundations & Limits',
    domain: 'Computability',
    title: 'Computability, Decidability & Reductions',
    subtitle: 'Turing machines, $\\lambda$-calculus, the halting problem, Rice’s theorem, and decidability.',
    summary: 'Church–Turing thesis, recursive vs. r.e. sets, reductions, undecidability, and arithmetical hierarchy.',
    readTime: '8 min read',
    sections: [
      {
        id: 'models-of-computation',
        title: 'Formalizing "Effective Procedure"',
        paragraphs: [
          'In 1936, three independent formalizations of mechanical calculation—Alan Turing’s tape-and-head machines, Alonzo Church’s untyped $\\lambda$-calculus, and Kurt Gödel/Stephen Kleene’s $\\mu$-recursive functions—were proved to compute the exact same class of functions. This convergence grounds the Church–Turing thesis: any intuitively computable procedure can be executed by a Turing machine.',
          'Because every Turing machine has a finite description, all programs can be listed ($M_0, M_1, M_2, \\dots$). Universal Turing machines simulate any listed program on any input, erasing the boundary between program code and data—the theoretical ancestor of every stored-program computer.'
        ],
        keyPoints: [
          { term: 'Church–Turing Thesis', detail: 'Empirical-conceptual hypothesis identifying intuitive algorithmic computability with Turing-computable functions (not formally provable because "intuitive algorithm" is informal).' },
          { term: 'Universal Machine', detail: 'A single fixed machine simulating any encoded machine description $\\langle M, x \\rangle$ on arbitrary inputs.' },
        ],
      },
      {
        id: 'halting-and-rice',
        title: 'The Halting Problem and Rice’s Theorem',
        paragraphs: [
          'Diagonalization kills the dream of universal automated verification. Suppose a decider $H(M, x)$ halted on every input and returned whether $M$ halts on $x$. Construct a paradoxical machine $D(M)$ that runs $H(M, M)$: if $H$ says "halts", $D$ loops forever; if $H$ says "loops", $D$ halts. Evaluating $D(D)$ yields a direct contradiction.',
          'Rice’s theorem sweeps far wider: every non-trivial semantic property of a program’s input–output behavior (whether it ever outputs 0, accepts a finite language, or is equivalent to another program) is undecidable. Syntactic checks like type checking remain decidable precisely because they constrain form rather than arbitrary runtime behavior.'
        ],
        principle: {
          label: 'Undecidability of Halting',
          statement: '$$\\neg \\exists H \\text{ computable}: \\forall \\langle M, x \\rangle,\\; H(\\langle M, x \\rangle) = 1 \\iff M \\text{ halts on } x$$',
        },
        comparison: {
          heading: 'Key Decidability Boundaries',
          columns: ['Class / Problem', 'Status', 'Core Mechanism'],
          rows: [
            ['Propositional Validity', 'Decidable (coNP-complete)', 'Finite truth table of $2^n$ valuations'],
            ['First-Order Validity (FOL)', 'Semi-decidable (undecidable)', 'Proof search finds valid proofs; loops on invalid ones'],
            ['Presburger Arithmetic ($(\\mathbb{N}, +)$)', 'Decidable (doubly exponential)', 'Quantifier elimination without multiplication'],
            ['Peano Arithmetic ($(\\mathbb{N}, +, \\times)$)', 'Undecidable & Incomplete', 'Encodes arbitrary Turing computations'],
          ],
        },
      },
      {
        id: 're-sets-hierarchy',
        title: 'Decidable, Semi-Decidable, and Reductions',
        paragraphs: [
          'A set $A \\subseteq \\mathbb{N}$ is decidable (recursive) if a machine halts with yes/no for every input; it is semi-decidable (recursively enumerable, r.e.) if a machine halts and accepts members of $A$, though it may loop on non-members. Post’s theorem shows $A$ is decidable iff both $A$ and its complement $\\overline{A}$ are semi-decidable.',
          'Many-one reductions ($A \\le_m B$) prove new problems undecidable by converting instances of a known hard problem (like Halting) into $B$. Repeatedly adding halting oracles climbs the arithmetical hierarchy ($\\Sigma_n^0, \\Pi_n^0$), measuring logical complexity by alternating quantifier blocks.'
        ],
        keyPoints: [
          { term: 'Semi-Decidable (r.e.)', detail: 'Accepts every member in finite time, but may run forever on non-members (e.g., valid FOL theorems, halting programs).' },
          { term: 'Rice’s Theorem', detail: 'No algorithm can decide any non-trivial property of the partial function computed by an arbitrary Turing machine.' },
          { term: 'Decision Problem (Entscheidungsproblem)', detail: 'Hilbert’s 1928 challenge asking for an algorithm deciding first-order validity; answered negatively by Church and Turing in 1936.' },
        ],
      },
    ],
    thinkers: [
      { name: 'Alan Turing', years: '1912–1954', contribution: 'Defined Turing machines, universal simulation, and proved undecidability of the halting problem.' },
      { name: 'Alonzo Church', years: '1903–1995', contribution: 'Developed $\\lambda$-calculus and independently proved undecidability of first-order validity.' },
      { name: 'Henry Gordon Rice', years: '1920–2003', contribution: 'Generalized halting undecidability to all non-trivial semantic program properties.' },
    ],
    coreTerms: ['Church–Turing Thesis', 'Halting Problem', 'Rice’s Theorem', 'Semi-Decidable', 'Entscheidungsproblem', 'Universal Machine'],
    takeaways: [
      'Every known mechanical computation model defines the exact same class of computable functions.',
      'Diagonalization proves halting is undecidable; reductions spread that barrier across all non-trivial semantic properties of programs.',
      'Removing multiplication from arithmetic (Presburger arithmetic) keeps it decidable; adding multiplication crosses the Turing boundary.',
    ],
  },
  {
    id: 'log-09',
    number: '09',
    slug: 'godel-incompleteness-tarski',
    part: 'Foundations & Limits',
    domain: 'Metamathematics',
    title: 'Gödel’s Incompleteness & Tarski’s Truth',
    subtitle: 'Arithmetization of syntax, fixed-point self-reference, both incompleteness theorems, and undefinability.',
    summary: 'Hilbert’s program, Gödel numbering, Diagonal Lemma, First and Second Incompleteness, and Tarski’s theorem.',
    readTime: '9 min read',
    sections: [
      {
        id: 'hilbert-and-godel-numbering',
        title: 'Hilbert’s Program and Gödel Numbering',
        paragraphs: [
          'In the 1920s, David Hilbert proposed securing mathematics once and for all with a formal axiomatic system that was complete (deciding every sentence), consistent (free of contradiction), and provably consistent using only safe finitary means.',
          'In 1931, Kurt Gödel dismantled that plan using a brilliant encoding trick—Gödel numbering—assigning each symbol, formula, and finite proof a unique natural number via prime factorizations. Because checking whether a number encodes a valid proof is purely primitive recursive, arithmetic can make exact statements about its own provability via a predicate $\\mathrm{Prov}_T(x)$.'
        ],
        keyPoints: [
          { term: 'Gödel Numbering', detail: 'Injective arithmetic encoding mapping formulas and proofs uniquely to integers $\\ulcorner \\varphi \\urcorner \\in \\mathbb{N}$.' },
          { term: 'Diagonal Lemma', detail: 'For any single-variable formula $\\psi(x)$ in a sufficiently strong theory $T$, there exists a sentence $G$ such that $T \\vdash G \\leftrightarrow \\psi(\\ulcorner G \\urcorner)$.' },
        ],
      },
      {
        id: 'first-second-incompleteness',
        title: 'The First and Second Incompleteness Theorems',
        paragraphs: [
          'Applying the Diagonal Lemma to $\\neg \\mathrm{Prov}_T(x)$ constructs a Gödel sentence $G$ asserting: "$G$ is not provable in $T$." If $T$ is consistent, $T$ cannot prove $G$ (else $T$ would prove a false sentence about its own proofs, contradicting consistency). Thus $G$ is unprovable—yet true in the standard natural numbers! (Rosser’s 1936 refinement removes Gödel’s extra $\\omega$-consistency assumption.)',
          'The Second Incompleteness Theorem internalizes this reasoning inside $T$: writing $\\mathrm{Con}(T)$ for $\\neg \\mathrm{Prov}_T(\\ulcorner 0=1 \\urcorner)$, $T$ proves $\\mathrm{Con}(T) \\to G$. Therefore, if $T$ is consistent, $T$ cannot prove its own consistency $\\mathrm{Con}(T)$.'
        ],
        principle: {
          label: 'Gödel’s First Incompleteness Theorem (1931)',
          statement: '$$\\text{For any consistent, r.e. } T \\supseteq Q: \\quad \\exists G \\text{ such that } T \\nvdash G \\text{ and } T \\nvdash \\neg G$$',
        },
        keyPoints: [
          { term: 'Robinson Arithmetic ($Q$)', detail: 'Tiny finitely axiomatized fragment of arithmetic already strong enough to trigger incompleteness.' },
          { term: 'Second Incompleteness', detail: 'No consistent, effectively axiomatized theory interpreting $Q$ can prove its own consistency sentence $\\mathrm{Con}(T)$.' },
          { term: 'Common Misreading', detail: 'Incompleteness does not mean "no truth can be known" or "all logic is flawed"—it applies specifically to effectively axiomatized theories capable of basic arithmetic.' },
        ],
      },
      {
        id: 'tarski-undefinability',
        title: 'Tarski’s Undefinability of Truth',
        paragraphs: [
          'Soon after, Alfred Tarski proved an even sharper semantic barrier. If an arithmetical language could define its own truth predicate $\\mathrm{True}(x)$ such that $T \\vdash \\varphi \\leftrightarrow \\mathrm{True}(\\ulcorner \\varphi \\urcorner)$, applying the Diagonal Lemma to $\\neg \\mathrm{True}(x)$ produces the formal Liar sentence $L \\leftrightarrow \\neg \\mathrm{True}(\\ulcorner L \\urcorner)$—an immediate contradiction.',
          'Thus "truth in arithmetic" cannot be defined inside arithmetic itself; it requires stepping up to a strictly stronger metalanguage. Together, Gödel, Tarski, and Turing revealed a unified trio of diagonal limitations separating provability, truth, and computation.'
        ],
        comparison: {
          heading: 'Three Unified Diagonal Limit Theorems',
          columns: ['Theorem', 'Object Language Cannot Internalize', 'Workaround / Escape'],
          rows: [
            ['Gödel (1931)', 'Complete provability & self-consistency', 'Pass to stronger axioms (e.g., transfinite induction up to $\\varepsilon_0$)'],
            ['Tarski (1933)', 'Its own semantic truth predicate', 'Stratify into object language and metalanguage'],
            ['Turing (1936)', 'A universal halting decider', 'Restrict syntax, require bounds, or accept semi-decidability'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'David Hilbert', years: '1862–1943', contribution: 'Launched the formalist consistency program that spurred modern proof theory.' },
      { name: 'Kurt Gödel', years: '1906–1978', contribution: 'Proved both incompleteness theorems via arithmetization and self-reference.' },
      { name: 'J. Barkley Rosser', years: '1907–1989', contribution: 'Strengthened First Incompleteness to require only plain consistency.' },
    ],
    coreTerms: ['Gödel Numbering', 'Diagonal Lemma', 'Robinson Arithmetic', 'Second Incompleteness', 'Tarski’s Undefinability', 'Hilbert’s Program'],
    takeaways: [
      'Gödel sentences are not mystical puzzles: they are concrete arithmetic polynomials asserting that no number codes a proof of themselves.',
      'Adding an unprovable sentence $G$ as a new axiom produces a stronger theory $T+G$ that immediately spawns a new unprovable sentence $G\'$.',
      'First-order logic is complete (no gaps across all models), whereas arithmetic is incomplete (no r.e. axiom set captures all true statements in $\\mathbb{N}$).',
    ],
  },
  {
    id: 'log-10',
    number: '10',
    slug: 'non-classical-logics',
    part: 'Non-Classical & Informal',
    domain: 'Non-Classical Logic',
    title: 'Intuitionistic, Paraconsistent, Substructural & Fuzzy Logics',
    subtitle: 'Dropping excluded middle, containing contradictions, substructural resources, and graded truth.',
    summary: 'Constructivism, Heyting algebras, explosion principle, relevance logic, linear logic, and many-valued semantics.',
    readTime: '8 min read',
    sections: [
      {
        id: 'intuitionistic-logic',
        title: 'Intuitionistic Logic and Constructive Proof',
        paragraphs: [
          'Classical logic accepts the Law of Excluded Middle ($p \\lor \\neg p$) and non-constructive proofs by contradiction ("assume no such object exists; derive absurdity; therefore it exists"). L. E. J. Brouwer argued that in infinite mathematics, proving a statement means constructing an explicit witness or procedure—not merely refuting its negation.',
          'Intuitionistic logic drops $p \\lor \\neg p$ and double-negation elimination ($\\neg\\neg p \\to p$), while retaining $\\neg(p \\land \\neg p)$. Its Kripke semantics models growing states of knowledge (persistent monotonic truth along an accessibility tree), and its algebraic models are Heyting algebras rather than Boolean algebras.'
        ],
        keyPoints: [
          { term: 'Law of Excluded Middle', detail: '$p \\lor \\neg p$: valid classically, rejected in intuitionistic logic unless $p$ is decidable.' },
          { term: 'Constructive Witness', detail: 'In intuitionistic logic, proving $\\exists x\\, P(x)$ guarantees an explicit term $t$ witnessing $P(t)$ (the existence property).' },
          { term: 'Heyting Algebra', detail: 'Bounded distributive lattice with relative pseudocomplement generalizing Boolean algebra to intuitionistic truth values.' },
        ],
      },
      {
        id: 'paraconsistent-relevance',
        title: 'Paraconsistent and Relevance Logics',
        paragraphs: [
          'In classical and intuitionistic logic, the Principle of Explosion (*ex falso quodlibet*) states that from a contradiction $p \\land \\neg p$, every formula $q$ follows validly. Real databases, legal codes, and evolving scientific theories often contain localized inconsistencies that must not trivialize everything else.',
          'Paraconsistent logics block explosion so a theory can be inconsistent without being trivial (e.g., Priest’s Logic of Paradox adds a third truth value "both true and false"). Relevance logics go further, banning paradoxes of material implication like $p \\to (q \\to p)$ by requiring premises to genuinely participate in deriving conclusions.'
        ],
        principle: {
          label: 'Principle of Explosion (Rejected by Paraconsistent Logics)',
          statement: '$$p, \\neg p \\vdash q \\quad \\text{(for arbitrary } q\\text{)}$$',
        },
      },
      {
        id: 'fuzzy-and-linear',
        title: 'Many-Valued, Fuzzy, and Linear Logics',
        paragraphs: [
          'Many-valued logics (Łukasiewicz, Kleene) replace $\\{0, 1\\}$ with three or more values (true, false, indeterminate/unknown), handling undefined computations and vague predicates like "heap" (sorites paradox). Fuzzy logic takes the continuous unit interval $[0, 1]$, interpreting conjunction via t-norms (e.g., $\\min(x, y)$) and negation as $1 - x$.',
          'Linear logic (Jean-Yves Girard, 1987) restricts structural Weakening and Contraction so assumptions act like consumable resources: having $A$ once lets you use it exactly once—modeling chemical reactions, memory ownership (Rust-style borrow semantics), and quantum no-cloning.'
        ],
        comparison: {
          heading: 'Classical vs. Major Non-Classical Logics',
          columns: ['Logic Family', 'Classical Law Dropped / Altered', 'Primary Domain'],
          rows: [
            ['Intuitionistic', 'Drops $p \\lor \\neg p$ and $\\neg\\neg p \\to p$', 'Constructive math, proof assistants, typed FP'],
            ['Paraconsistent', 'Drops explosion ($p, \\neg p \\vdash q$)', 'Inconsistent databases, law, dialetheism'],
            ['Fuzzy / Łukasiewicz', 'Replaces $\\{0,1\\}$ with $[0, 1]$', 'Vagueness, control systems, soft classification'],
            ['Linear Logic', 'Drops weakening & contraction', 'Resource accounting, concurrency, quantum types'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'L. E. J. Brouwer', years: '1881–1966', contribution: 'Founded intuitionism rejecting non-constructive existence proofs.' },
      { name: 'Jan Łukasiewicz', years: '1878–1956', contribution: 'Built the first modern three- and many-valued formal logics.' },
      { name: 'Jean-Yves Girard', years: '1947–', contribution: 'Invented linear logic modeling formulas as consumable resources.' },
    ],
    coreTerms: ['Law of Excluded Middle', 'Principle of Explosion', 'Paraconsistent Logic', 'Heyting Algebra', 'Fuzzy Logic', 'Linear Logic'],
    takeaways: [
      'Non-classical logics are not mistakes—each deliberately adjusts one structural or semantic rule to capture a real reasoning domain.',
      'Intuitionistic proofs yield algorithms and witnesses because they refuse double-negation shortcuts.',
      'Dropping explosion isolates contradictions locally; dropping weakening/contraction turns formulas into tracked resources.',
    ],
  },
  {
    id: 'log-11',
    number: '11',
    slug: 'induction-abduction-probability',
    part: 'Non-Classical & Informal',
    domain: 'Inductive Logic',
    title: 'Induction, Abduction & Probability',
    subtitle: 'Ampliative inference, Hume’s problem, Bayesian coherence, Dutch books, and confirmation.',
    summary: 'Deduction vs. induction vs. abduction, Cox’s theorem, Goodman’s grue paradox, and falsification.',
    readTime: '8 min read',
    sections: [
      {
        id: 'three-modes-inference',
        title: 'Deduction, Induction, and Abduction',
        paragraphs: [
          'Deductive arguments are non-ampliative: the conclusion cannot contain information absent from the premises. Most real-world inquiry is ampliative—conclusions reach beyond observed data. Inductive inference generalizes patterns from observed samples to unseen cases; abductive inference (Charles Sanders Peirce) selects the best causal hypothesis explaining surprising evidence.',
          'All ampliative reasoning is defeasible: new evidence can rationally overturn a previously well-supported conclusion without making the earlier inference irrational.'
        ],
        comparison: {
          heading: 'Three Modes of Rational Inference',
          columns: ['Mode', 'Inference Direction', 'Guarantee'],
          rows: [
            ['Deduction', 'Rule + Case $\\to$ Result', 'Necessary truth preservation (monotonic)'],
            ['Induction', 'Cases + Results $\\to$ General Rule', 'Probable generalization (defeasible)'],
            ['Abduction', 'Result + Candidate Rules $\\to$ Best Explanation', 'Explanatory plausibility (defeasible)'],
          ],
        },
      },
      {
        id: 'hume-and-grue',
        title: 'Hume’s Problem and the New Riddle of Induction',
        paragraphs: [
          'David Hume noted that justifying induction inductively ("induction worked before, so it will work tomorrow") is circular, while deductive justification fails because nature could logically change course. Nelson Goodman sharpened this in 1955 with the predicate *grue*: "observed before time $t$ and green, or not observed before $t$ and blue." Every green emerald observed before $t$ confirms both "all emeralds are green" and "all emeralds are grue"—showing pure syntactic logic alone cannot select projectible hypotheses.',
          'Karl Popper tried replacing induction with deductive falsification (modus tollens: if $H \\to E$ and $\\neg E$, then $\\neg H$), yet the Duhem–Quine thesis showed hypotheses are tested only alongside auxiliary assumptions.'
        ],
        keyPoints: [
          { term: 'Defeasible Reasoning', detail: 'Inference whose conclusion can be rationally retracted when stronger counter-evidence arrives (non-monotonic).' },
          { term: 'Grue Paradox', detail: 'Demonstrates that confirmation depends on natural, projectible predicates—not purely syntactic instance counting.' },
          { term: 'Duhem–Quine Thesis', detail: 'Observations never falsify a single hypothesis in isolation, only a connected web of theory plus auxiliary assumptions.' },
        ],
      },
      {
        id: 'probability-as-logic',
        title: 'Probability as Generalized Deductive Logic',
        paragraphs: [
          'Frank Ramsey, Bruno de Finetti, and Richard Cox recast degrees of belief as continuous extensions of Boolean logic. A Dutch book argument proves that anyone whose betting odds violate the Kolmogorov axioms of probability can be guaranteed a net loss regardless of which outcome occurs—enforcing coherence.',
          'Bayes’ theorem then prescribes exact belief revision under new evidence $E$: $$P(H \\mid E) = \\frac{P(E \\mid H)\\,P(H)}{P(E)}.$$ When $P(H \\mid E) = 1$, Bayesian updating reduces directly to classical deductive entailment; when uncertainty persists, likelihood ratios measure exactly how strongly evidence favors competing hypotheses.'
        ],
        principle: {
          label: 'Bayes’ Rule for Evidence Updating',
          statement: '$$P(H \\mid E) = \\frac{P(E \\mid H)\\,P(H)}{P(E \\mid H)\\,P(H) + P(E \\mid \\neg H)\\,P(\\neg H)}$$',
        },
        keyPoints: [
          { term: 'Dutch Book Argument', detail: 'Shows incoherent credences violating probability axioms expose an agent to a guaranteed betting loss.' },
          { term: 'Cox’s Theorem', detail: 'Proves any continuous plausibility calculus satisfying basic consistency axioms is isomorphic to probability theory.' },
        ],
      },
    ],
    thinkers: [
      { name: 'David Hume', years: '1711–1776', contribution: 'Diagnosed the logical gap preventing deductive justification of induction.' },
      { name: 'Charles Sanders Peirce', years: '1839–1914', contribution: 'Distinguished abduction from deduction and induction and pioneered relational logic.' },
      { name: 'Bruno de Finetti', years: '1906–1985', contribution: 'Grounded subjective probability in operational Dutch-book coherence.' },
    ],
    coreTerms: ['Abduction', 'Defeasible Reasoning', 'Grue Paradox', 'Duhem–Quine Thesis', 'Dutch Book Argument', 'Cox’s Theorem'],
    takeaways: [
      'Induction and abduction extend knowledge beyond premises, so they are necessarily defeasible rather than airtight.',
      'Pure syntax cannot distinguish projectible properties from artificial gerrymandered ones like "grue".',
      'Coherent degrees of belief obey probability theory—making Bayesian updating the continuous generalization of deductive logic.',
    ],
  },
  {
    id: 'log-12',
    number: '12',
    slug: 'informal-reasoning-fallacies',
    part: 'Non-Classical & Informal',
    domain: 'Informal Logic',
    title: 'Informal Reasoning & Fallacies',
    subtitle: 'Structural errors, relevance gaps, ambiguity, principle of charity, and argument mapping.',
    summary: 'Formal vs. informal fallacies, steel-manning, Toulmin model, burden of proof, and cognitive debiasing.',
    readTime: '7 min read',
    sections: [
      {
        id: 'formal-vs-informal',
        title: 'Formal Failures vs. Informal Fallacies',
        paragraphs: [
          'A formal fallacy breaks a rule of deductive validity regardless of subject matter: affirming the consequent ($p \\to q, q \\vdash p$) and denying the antecedent ($p \\to q, \\neg p \\vdash \\neg q$) are structurally broken in every language. Informal fallacies remain syntactically salvageable or obscurely phrased, failing instead through irrelevant premises, hidden presuppositions, or shifting word meanings.',
          'Naming a fallacy is not a magic refutation—and committing the fallacy fallacy means assuming that a conclusion must be false simply because a poor argument was offered for it.'
        ],
        comparison: {
          heading: 'Taxonomy of High-Frequency Fallacies',
          columns: ['Category', 'Representative Errors', 'Diagnostic Question'],
          rows: [
            ['Formal', 'Affirming consequent, denying antecedent, undistributed middle', 'Does a simple countermodel satisfy premises and break conclusion?'],
            ['Relevance', 'Ad hominem, straw man, red herring, appeal to popularity', 'Would the premise change truth if the speaker were swapped out?'],
            ['Presumption', 'Begging the question, false dilemma, loaded question', 'Does the premise already assume the contested conclusion?'],
            ['Ambiguity', 'Equivocation, composition, division, motte-and-bailey', 'Did a key term silently shift definition mid-argument?'],
          ],
        },
      },
      {
        id: 'toulmin-argument-mapping',
        title: 'The Toulmin Model and Argument Mapping',
        paragraphs: [
          'Real prose rarely arrives in neat numbered premises. Stephen Toulmin decomposed everyday arguments into six parts: the Claim (conclusion), Grounds (data/evidence), Warrant (the implicit rule connecting grounds to claim), Backing (support for the warrant), Qualifier (degree of confidence), and Rebuttal (conditions defeating the claim).',
          'Making the hidden warrant explicit exposes most disagreements instantly: opponents often agree on every single data point while rejecting the unspoken bridge linking evidence to policy.'
        ],
        keyPoints: [
          { term: 'Warrant', detail: 'The often-unstated inference bridge explaining why given grounds justify the claim.' },
          { term: 'Principle of Charity', detail: 'Interpreting an opponent’s argument in its strongest, most coherent form ("steel-manning") before evaluating it.' },
          { term: 'Fallacy Fallacy', detail: 'Invalidly inferring that a claim is false purely because an argument supporting it contains a fallacy.' },
        ],
      },
      {
        id: 'burden-of-proof-and-precision',
        title: 'Burden of Proof, Vagueness, and Intellectual Hygiene',
        paragraphs: [
          'Formal systems strip away context; informal critique restores it. Pragmatic norms decide who bears the burden of proof (typically the party proposing an extraordinary or affirmative claim), distinguish useful analogies from false ones, and resist rhetorical traps such as the motte-and-bailey (retreating from a bold claim to a trivial truism when challenged).',
          'Paired with formal logic, informal argument analysis trains the core habit of thinking clearly: isolate the claim, surface the hidden assumptions, test for counterexamples, and calibrate confidence to evidence.'
        ],
        keyPoints: [
          { term: 'Motte-and-Bailey', detail: 'Conflating a controversial thesis ("bailey") with a defensible platitude ("motte"), swapping seamlessly under scrutiny.' },
          { term: 'Equivocation', detail: 'Using the same word in two distinct senses across premises to manufacture an invalid conclusion.' },
          { term: 'Composition & Division', detail: 'Invalidly projecting properties from parts to the whole (composition) or from the whole back onto individual parts (division).' },
        ],
      },
    ],
    thinkers: [
      { name: 'Stephen Toulmin', years: '1922–2009', contribution: 'Developed the six-part practical argument diagram (claim, grounds, warrant, backing, qualifier, rebuttal).' },
      { name: 'Donald Davidson', years: '1917–2003', contribution: 'Articulated the principle of charity as a requirement for rational interpretation.' },
    ],
    coreTerms: ['Formal Fallacy', 'Equivocation', 'Warrant', 'Principle of Charity', 'Fallacy Fallacy', 'Motte-and-Bailey'],
    takeaways: [
      'Surface hidden warrants first: most heated disputes rest on unstated assumptions rather than conflicting facts.',
      'A bad argument proves nothing about the falsity of its conclusion—always evaluate the strongest charitable version of a claim.',
      'Watch for silent shifts in definitions (equivocation) and scope (composition/division) that mimic valid deduction.',
    ],
  },
];
