import type { Chapter } from '../types';

export const LOGIC_CHAPTERS_PART_3: Chapter[] = [
  {
    id: 'log-13',
    number: '13',
    slug: 'boolean-algebra-duality-circuits',
    part: 'Classical Systems',
    domain: 'Algebraic Logic',
    title: 'Boolean Algebra, Duality & Switching Circuits',
    subtitle: 'How algebraic lattices turn propositional formulas directly into minimal digital hardware.',
    summary: 'Boolean algebra abstracts truth values, set operations, and electrical relay switches into one complemented distributive lattice—governed by duality, Stone representation, and Karnaugh/Quine–McCluskey minimization.',
    readTime: '11 min read',
    relatedModel: 'boolean-karnaugh',
    sections: [
      {
        id: 'log-13-s1',
        title: 'Boolean Axioms & Duality',
        paragraphs: [
          'A **Boolean algebra** $(B, \\land, \\lor, \\neg, 0, 1)$ is a complemented distributive lattice: both binary operators commute, associate, and distribute over each other (unlike ordinary arithmetic, where $+$ does *not* distribute over $\\times$). Absorption ($a \\lor (a \\land b) = a$) and complementation ($a \\lor \\neg a = 1$, $a \\land \\neg a = 0$) collapse redundant structure immediately.',
          '**Boolean duality** states that swapping $(\\land \\leftrightarrow \\lor)$ and $(0 \\leftrightarrow 1)$ turns every theorem into another valid theorem automatically. By **Stone’s Representation Theorem**, every Boolean algebra is isomorphic to a field of clopen subsets of a compact totally disconnected Hausdorff space—unifying logic, algebra, and topology.',
        ],
        keyPoints: [
          { term: 'Canonical DNF / CNF', detail: 'Every Boolean function expresses uniquely as a disjunction of minterms or conjunction of maxterms.' },
          { term: 'Atoms', detail: 'Minimal nonzero elements; every finite Boolean algebra has size $2^n$ and is isomorphic to $\\mathcal{P}(\\{1,\\dots,n\\})$.' },
          { term: 'Reed–Muller / ANF', detail: 'Unique polynomial over $\\mathbb{F}_2$ using XOR ($\\oplus$) and AND—central to cryptography and error coding.' },
          { term: 'Shannon Expansion', detail: '$f(x_1,\\dots,x_n) = (x_1 \\land f_{x_1=1}) \\lor (\\neg x_1 \\land f_{x_1=0})$ powers BDDs and multiplexers.' },
        ],
      },
      {
        id: 'log-13-s2',
        title: 'Minimization & Karnaugh Maps',
        paragraphs: [
          'Canonical sum-of-products formulas mirror truth tables faithfully yet waste gates. **Claude Shannon** (1938) proved that simplifying switching circuits is literally simplifying Boolean expressions. Adjacent minterms differing in a single variable merge via $XY \\lor X\\neg Y = X$.',
          'For up to $4$–$6$ variables, **Karnaugh maps** reorder rows and columns in **Gray code** ($00, 01, 11, 10$) so Hamming-distance-$1$ neighbors touch visually (including torus wrap-around edges). Larger circuits rely on Quine–McCluskey, Espresso heuristics, and SAT/synthesis optimizers.',
        ],
        comparison: {
          heading: 'Normal Forms & Hardware Trade-offs',
          columns: ['Representation', 'Core Operators', 'Best Application'],
          rows: [
            ['Sum of Products (DNF)', 'OR of ANDs', 'Two-level PLA logic, K-maps'],
            ['Product of Sums (CNF)', 'AND of ORs', 'SAT solvers & verification'],
            ['Algebraic Normal Form', 'XOR of ANDs', 'Cipher nonlinearity & parity'],
            ['ROBDD (Decision Diagram)', 'If-Then-Else DAG', 'Canonical equivalence checking'],
          ],
        },
      },
      {
        id: 'log-13-s3',
        title: 'Post’s Lattice & Functional Completeness',
        paragraphs: [
          'Emil Post completely classified all closed sets (clones) of Boolean functions in 1941. A set of connectives is **functionally complete** if and only if it escapes five maximal clones: truth-preserving, falsity-preserving, monotone, affine (linear mod $2$), and self-dual.',
          'Thus $\\{\\text{NAND}\\}$ and $\\{\\text{NOR}\\}$ are each complete solo, explaining why CMOS chip processes synthesize vast systems from just one universal gate family.',
        ],
        principle: {
          label: 'Shannon Switching Principle',
          statement: 'Series switches implement conjunction ($\\land$), parallel switches implement disjunction ($\\lor$), and normally-closed relays implement negation ($\\neg$).',
        },
      },
    ],
    thinkers: [
      { name: 'George Boole', years: '1815–1864', contribution: 'Encoded propositional logic as algebraic equations over $\\{0, 1\\}$.' },
      { name: 'Marshall Stone', years: '1903–1989', contribution: 'Proved Stone duality between Boolean algebras and totally disconnected compact spaces.' },
      { name: 'Claude Shannon', years: '1916–2001', contribution: 'Mapped Boolean algebra directly onto relay switching circuits in his 1938 master’s thesis.' },
    ],
    coreTerms: ['Boolean Algebra', 'Duality', 'Karnaugh Map', 'Shannon Expansion', 'Post’s Lattice'],
    takeaways: [
      'Finite Boolean algebras all take the form $\\mathcal{P}(S)$ with size $2^n$ and exact $\\land/\\lor$ duality.',
      'Gray-code Karnaugh maps exploit $XY \\lor X\\neg Y = X$ to strip redundant literals visually.',
      'Post’s five maximal clones give an exact checklist deciding functional completeness.',
    ],
  },
  {
    id: 'log-14',
    number: '14',
    slug: 'higher-order-logic-simple-types',
    part: 'Classical Systems',
    domain: 'Higher-Order Logic',
    title: 'Higher-Order Logic & Church’s Simple Types',
    subtitle: 'Quantifying over properties, functions, and relations safely without collapsing into Russell’s paradox.',
    summary: 'Higher-order logic (HOL) generalizes first-order logic by allowing variables and quantifiers to range over predicates and functions—recovering categorical definitions of $\\mathbb{N}$ and $\\mathbb{R}$ while enforcing simple type stratification.',
    readTime: '11 min read',
    sections: [
      {
        id: 'log-14-s1',
        title: 'From First-Order Limits to Higher-Order Expressiveness',
        paragraphs: [
          'First-order logic cannot pin down finiteness, graph connectivity, or the unique natural numbers $\\mathbb{N}$ (compactness always manufactures nonstandard models). **Second-order logic** lets quantifiers range directly over subsets $X \\subseteq D$ and relations, stating induction as a *single sentence*: $\\forall X\\,[(0 \\in X \\land \\forall n\\,(n \\in X \\to S(n) \\in X)) \\to \\forall n\\,(n \\in X)]$.',
          'Under **standard (full) semantics**, second-order Peano arithmetic is **categorical** (every model is isomorphic to true $\\mathbb{N}$), and real analysis becomes categorical too. The cost is brutal: standard second-order validity is neither complete, compact, nor even semi-decidable.',
        ],
        keyPoints: [
          { term: 'Categoricity', detail: 'Every model of a theory is isomorphic—impossible for infinite first-order theories (Löwenheim–Skolem).' },
          { term: 'Henkin Semantics', detail: 'Lets higher-order quantifiers range over an arbitrary specified collection of subsets, restoring completeness.' },
          { term: 'Peano vs. Dedekind', detail: 'Single second-order axioms replace infinite first-order axiom schemas for induction and completeness.' },
          { term: 'Finiteness Expressible', detail: 'In SOL, a set is finite iff every injection into itself is surjective (Dedekind-finite).' },
        ],
      },
      {
        id: 'log-14-s2',
        title: 'Church’s Simple Theory of Types (STT)',
        paragraphs: [
          'Frege’s unrestricted higher-order comprehension fell to Russell’s paradox ($R(x) \\leftrightarrow \\neg x(x)$). **Alonzo Church** (1940) solved this cleanly by combining simply typed $\\lambda$-calculus with two base types—individuals $\\iota$ and booleans $o$—forming function types $\\alpha \\to \\beta$.',
          'Predicates over individuals have type $\\iota \\to o$, predicates over predicates have type $(\\iota \\to o) \\to o$, and self-application $x(x)$ becomes **ill-typed** and ungrammatical before any paradox can even be written. This clean core powers Isabelle/HOL and HOL Light.',
        ],
        comparison: {
          heading: 'First-Order vs. Higher-Order Semantics',
          columns: ['Property', 'First-Order (FOL)', 'Full Higher-Order (SOL/HOL)'],
          rows: [
            ['Quantifiers', 'Individuals only', 'Individuals, sets, functions, functionals'],
            ['Completeness', 'Complete (Gödel 1929)', 'Incomplete (unless Henkin semantics)'],
            ['Compactness', 'Holds universally', 'Fails (expresses finiteness)'],
            ['Categoricity of $\\mathbb{N}$', 'Fails (nonstandard models)', 'Holds uniquely up to isomorphism'],
          ],
        },
      },
      {
        id: 'log-14-s3',
        title: 'Practical Higher-Order Proof & Automation',
        paragraphs: [
          'Adding **Extensionality** (equal functions/propositions are identical) and **Hilbert’s choice operator** $\\varepsilon$ makes Church’s HOL remarkably expressive for formalizing real analysis, hardware circuits, and security kernels.',
          'Although higher-order unification is undecidable in general (Huet 1973), semi-automated tools (Isabelle’s Sledgehammer, Leo-III, Zipperposition) combine first-order SMT/resolution backends with typed $\\lambda$-terms seamlessly.',
        ],
        principle: {
          label: 'Lindström’s Theorem',
          statement: 'First-order logic is the *strongest* abstract logic that simultaneously satisfies both Compactness and the Downward Löwenheim–Skolem property.',
        },
      },
    ],
    thinkers: [
      { name: 'Gottlob Frege', years: '1848–1925', contribution: 'First formulated higher-order quantification in Begriffsschrift before Russell’s paradox exposed type gaps.' },
      { name: 'Alonzo Church', years: '1903–1995', contribution: 'Built Simple Type Theory (STT) unifying typed $\\lambda$-calculus with higher-order logic.' },
      { name: 'Leon Henkin', years: '1921–2006', contribution: 'Introduced general (Henkin) models restoring completeness to higher-order logic.' },
    ],
    coreTerms: ['Second-Order Logic', 'Categoricity', 'Henkin Semantics', 'Simple Type Theory', 'Lindström’s Theorem'],
    takeaways: [
      'Quantifying over subsets makes $\\mathbb{N}$ and $\\mathbb{R}$ categorical—at the price of completeness and compactness.',
      'Church’s Simple Type Theory prevents paradoxes syntactically by forbidding self-application.',
      'Lindström’s theorem explains why no logic stronger than FOL keeps both compactness and Löwenheim–Skolem.',
    ],
  },
  {
    id: 'log-15',
    number: '15',
    slug: 'algebraic-logic-heyting-relation',
    part: 'Classical Systems',
    domain: 'Algebraic Logic',
    title: 'Algebraic Logic: Cylindric, Relation & Heyting Algebras',
    subtitle: 'Studying entire families of logical systems as equational varieties of ordered algebras.',
    summary: 'Algebraic logic (Lindenbaum–Tarski) converts logical formulas modulo provable equivalence into algebraic structures—Boolean for classical, Heyting for intuitionistic, MV for fuzzy, and relation/cylindric algebras for quantifiers.',
    readTime: '11 min read',
    sections: [
      {
        id: 'log-15-s1',
        title: 'The Lindenbaum–Tarski Bridge',
        paragraphs: [
          'Take any well-behaved logic and quotient its formulas by mutual provability: $[\\varphi] = [\\psi] \\iff \\vdash \\varphi \\leftrightarrow \\psi$. Logical implication turns into a partial order ($[\\varphi] \\le [\\psi]$), connectives turn into algebraic operations, and theorems become equations equal to top element $1$.',
          'This single functorial bridge translates metalogical questions into universal algebra: **classical logic** yields Boolean algebras, **intuitionistic logic** yields Heyting algebras, and **modal logic** yields Boolean algebras with operators (BAOs).',
        ],
        keyPoints: [
          { term: 'Heyting Implication', detail: 'Relative pseudocomplement $a \\to b$: greatest $c$ with $c \\land a \\le b$.' },
          { term: 'Topological Semantics', detail: 'Open sets of any topological space form a Heyting algebra, where $\\neg U = \\mathrm{int}(X \\setminus U)$.' },
          { term: 'Law of Excluded Middle', detail: 'Fails because $U \\cup \\mathrm{int}(X \\setminus U)$ misses the topological boundary $\\partial U$.' },
          { term: 'Lindenbaum Algebra', detail: 'Turns semantic completeness into algebraic representation theorems.' },
        ],
      },
      {
        id: 'log-15-s2',
        title: 'Relation Algebras & Cylindric Algebras',
        paragraphs: [
          'Propositional logic handles unary truth values; how do you algebraize *quantifiers* and *relations*? **Alfred Tarski** developed **Relation Algebras**—equipping Boolean sets of binary pairs with relational composition ($R ; S$), converse ($R^\\smile$), and identity ($\\mathrm{Id}$)—powering relational database algebra and program refinement.',
          'To capture arbitrary $n$-ary first-order logic, Tarski and Henkin introduced **Cylindric Algebras**, representing $\\exists x_k$ geometrically as projecting/extruding an $n$-dimensional set along coordinate axis $k$ (like sweeping a shape into a cylinder).',
        ],
        comparison: {
          heading: 'Dictionary Between Logics & Algebras',
          columns: ['Logical System', 'Algebraic Variety', 'Defining Failure / Twist'],
          rows: [
            ['Classical Propositional', 'Boolean Algebra', '$a \\lor \\neg a = 1$ always'],
            ['Intuitionistic (IPC)', 'Heyting Algebra', '$a \\lor \\neg a$ may be $< 1$'],
            ['Normal Modal ($K$)', 'Boolean Alg. w/ Operator', '$\\square(a \\land b) = \\square a \\land \\square b$'],
            ['First-Order Logic', 'Cylindric Algebra', 'Axis projection $= \\exists x_k$'],
          ],
        },
      },
      {
        id: 'log-15-s3',
        title: 'MV-Algebras & Residuated Lattices',
        paragraphs: [
          'Non-classical substructural and many-valued logics algebraize cleanly as **residuated lattices**, generalizing implication via the adjunction $a \\otimes b \\le c \\iff a \\le (b \\multimap c)$.',
          'Adding divisibility and prelinearity yields **MV-algebras** (Łukasiewicz infinite-valued logic) and **BL-algebras** (continuous t-norm fuzzy logics)—allowing uniform completeness proofs via subdirect irreducibility.',
        ],
        principle: {
          label: 'Heyting Adjunction',
          statement: 'In every Heyting algebra, $c \\land a \\le b \\iff c \\le (a \\to b)$, mirroring the deduction theorem.',
        },
      },
    ],
    thinkers: [
      { name: 'Adolf Lindenbaum & Alfred Tarski', years: '1930s', contribution: 'Created the quotient algebra translating provable equivalence into algebraic identity.' },
      { name: 'Arend Heyting', years: '1898–1980', contribution: 'Formalized intuitionistic axioms and algebraic lattice models.' },
      { name: 'Bjarni Jónsson & Alfred Tarski', years: '1951', contribution: 'Established Boolean algebras with operators, founding algebraic modal duality.' },
    ],
    coreTerms: ['Lindenbaum–Tarski', 'Heyting Algebra', 'Relation Algebra', 'Cylindric Algebra', 'Residuated Lattice'],
    takeaways: [
      'Quotienting formulas by provable equivalence turns logic directly into ordered universal algebra.',
      'Topological open sets interpret intuitionistic negation concretely, revealing boundaries as excluded-middle failures.',
      'Relation and cylindric algebras generalize Boolean algebra to binary composition and quantifiers.',
    ],
  },
  {
    id: 'log-16',
    number: '16',
    slug: 'lambda-calculus-combinators-normalization',
    part: 'Proof & Semantics',
    domain: 'Lambda Calculus',
    title: 'Lambda Calculus, Combinators & Normalization',
    subtitle: 'A three-rule syntax of abstraction and application powerful enough to express every computable function.',
    summary: 'Alonzo Church’s $\\lambda$-calculus encodes numbers, booleans, recursion, and proof execution using nothing but variables, anonymous functions $\\lambda x.M$, and application $(M\\,N)$, governed by $\\beta$-reduction and the Church–Rosser confluence theorem.',
    readTime: '11 min read',
    relatedModel: 'lambda-reducer',
    sections: [
      {
        id: 'log-16-s1',
        title: 'Syntax, $\\alpha$-Renaming & $\\beta$-Reduction',
        paragraphs: [
          'Every $\\lambda$-term is built from just three rules: a **variable** $x$, an **abstraction** $\\lambda x.\\,M$ (anonymous function), or an **application** $(M\\,N)$. Computation consists purely of **$\\beta$-reduction**: $(\\lambda x.\\,M)\\,N \\to_\\beta M[x := N]$, using **$\\alpha$-conversion** (renaming bound variables) to avoid accidental variable capture.',
          'Remarkably, **data structures vanish into pure functions**: Church booleans select first or second argument ($\\mathrm{TRUE} = \\lambda xy.\\,x$, $\\mathrm{FALSE} = \\lambda xy.\\,y$), and Church numerals encode integer $n$ as applying $f$ exactly $n$ times ($c_n = \\lambda fx.\\,f^n(x)$).',
        ],
        keyPoints: [
          { term: 'Free vs. Bound Variables', detail: 'Determines capture-avoiding substitution during $\\beta$-reduction.' },
          { term: 'Currying', detail: 'Multi-argument functions become nested single-argument lambdas $\\lambda x.\\lambda y.\\,M$.' },
          { term: 'Y Combinator', detail: '$Y = \\lambda f.(\\lambda x.\\,f(xx))(\\lambda x.\\,f(xx))$ encodes recursion without named functions.' },
          { term: 'Omega ($\\Omega$)', detail: '$(\\lambda x.\\,xx)(\\lambda x.\\,xx)$ reduces to itself forever—modeling non-termination.' },
        ],
      },
      {
        id: 'log-16-s2',
        title: 'Church–Rosser Confluence & Evaluation Strategies',
        paragraphs: [
          'A term may contain multiple reducible expressions (**redexes**) simultaneously. The **Church–Rosser Theorem** (diamond property) proves that order of reduction can never produce two *different* normal forms: if $M \\to^* N_1$ and $M \\to^* N_2$, both converge to a common term $P$.',
          'However, evaluation order governs *termination*: **normal-order** (leftmost-outermost, lazy) finds a normal form whenever one exists, whereas **applicative-order** (call-by-value, eager) can loop infinitely on unused divergent arguments like $(\\lambda x.\\,c_0)\\,\\Omega$.',
        ],
        comparison: {
          heading: 'Untyped vs. Simply Typed $\\lambda$-Calculus',
          columns: ['Property', 'Untyped $\\lambda$', 'Simply Typed $\\lambda^\\to$'],
          rows: [
            ['Strong normalization', 'No ($\\Omega$ diverges)', 'Yes—every term terminates'],
            ['Self-application $xx$', 'Permitted', 'Rejected (occurs check)'],
            ['Turing complete', 'Yes (Y combinator)', 'No (elementary/total functions)'],
            ['Logic counterpart', 'Paradoxical naive logic', 'Intuitionistic propositional logic'],
          ],
        },
      },
      {
        id: 'log-16-s3',
        title: 'SKI Combinators & System F',
        paragraphs: [
          'Schönfinkel and Curry eliminated variables altogether via **SKI combinatory logic**: $Sxyz = xz(yz)$, $Kxy = x$, and $Ix = x = SKKx$. Any $\\lambda$-term compiles mechanically into pure $S$ and $K$ trees.',
          'Adding **parametric polymorphism** ($\\forall\\alpha.\\,\\alpha \\to \\alpha$) yields **System F** (Girard–Reynolds), matching second-order intuitionistic logic and anchoring Hindley–Milner type inference across ML, OCaml, Haskell, and Rust generics.',
        ],
        principle: {
          label: 'Church–Rosser Theorem',
          statement: 'If $M \\to_\\beta^* N_1$ and $M \\to_\\beta^* N_2$, there exists $P$ with $N_1 \\to_\\beta^* P$ and $N_2 \\to_\\beta^* P$; hence normal forms are unique.',
        },
      },
    ],
    thinkers: [
      { name: 'Alonzo Church', years: '1903–1995', contribution: 'Invented $\\lambda$-calculus (1932) and used it to disprove Hilbert’s Entscheidungsproblem.' },
      { name: 'Haskell Curry', years: '1900–1982', contribution: 'Developed combinatory logic and identified the proof-to-program correspondence.' },
      { name: 'Jean-Yves Girard', years: 'b. 1947', contribution: 'Discovered System F (polymorphic $\\lambda$-calculus) and proved its strong normalization.' },
    ],
    coreTerms: ['Beta Reduction', 'Church Numeral', 'Church–Rosser', 'Y Combinator', 'SKI Combinators'],
    takeaways: [
      'Three grammar rules and substitution suffice to encode all arithmetic, data, and recursion.',
      'Church–Rosser guarantees uniqueness of normal forms regardless of reduction path.',
      'Simple types ban self-application, forcing guaranteed termination and matching intuitionistic proofs.',
    ],
  },
  {
    id: 'log-17',
    number: '17',
    slug: 'automated-deduction-sat-smt',
    part: 'Proof & Semantics',
    domain: 'Automated Reasoning',
    title: 'Automated Deduction, SAT & SMT Solving',
    subtitle: 'Turning NP-complete satisfiability and first-order verification into industrial engines running at millions of variables.',
    summary: 'Modern SAT solvers (DPLL + CDCL) and SMT solvers (combining SAT with linear arithmetic, arrays, and bitvectors) solve real-world chip verification, scheduling, and theorem-proving problems despite worst-case exponential bounds.',
    readTime: '11 min read',
    relatedModel: 'dpll-solver',
    sections: [
      {
        id: 'log-17-s1',
        title: 'From Resolution to DPLL',
        paragraphs: [
          'Every propositional formula converts in linear time (via **Tseitin encoding**, introducing helper variables) into equisatisfiable **Conjunctive Normal Form (CNF)**—a conjunction of disjunction clauses like $(x_1 \\lor \\neg x_2) \\land (x_2 \\lor x_3)$.',
          'The classic **DPLL algorithm** (Davis–Putnam–Logemann–Loveland, 1962) pairs backtracking search with two deterministic simplifications: **Unit Propagation** (any single-literal clause forces that literal true) and **Pure Literal Elimination** (variables appearing with only one polarity can be set immediately).',
        ],
        keyPoints: [
          { term: 'Unit Clause', detail: 'Clause with one unassigned literal left; forces immediate deterministic assignment.' },
          { term: 'Empty Clause ($\\square$)', detail: 'All literals falsified—signals a conflict forcing backtracking.' },
          { term: 'Tseitin Transformation', detail: 'Avoids exponential DNF/CNF blow-up by naming internal gate outputs.' },
          { term: 'DRAT Proof Certificates', detail: 'Compact logs letting independent checkers verify UNSAT answers with mathematical certainty.' },
        ],
      },
      {
        id: 'log-17-s2',
        title: 'CDCL: Why Modern SAT Flies',
        paragraphs: [
          'Starting in the mid-1990s (GRASP, Chaff, MiniSat), **Conflict-Driven Clause Learning (CDCL)** turned SAT into an engineering juggernaut. Whenever propagation hits a conflict, the solver traces the implication graph backward to learn a **new conflict clause** summarizing the root cause—preventing that dead end everywhere else in the search tree.',
          'Combined with **non-chronological backjumping**, **two-watched-literals** indexing, VSIDS branching heuristics, and frequent restarts, CDCL routinely solves industrial formulas with millions of variables and clauses.',
        ],
        comparison: {
          heading: 'DPLL vs. CDCL vs. SMT',
          columns: ['Engine', 'Core Mechanism', 'Domain Reach'],
          rows: [
            ['DPLL (1962)', 'Unit prop + chronological backtrack', 'Small/medium Boolean CNFs'],
            ['CDCL (1996+)', 'Implication-graph clause learning', 'Millions of Boolean vars; chip checks'],
            ['SMT (DPLL(T))', 'CDCL + decidable theory solvers', 'Integers, reals, bitvectors, arrays'],
            ['First-Order Prover', 'Superposition / resolution + indexing', 'Open mathematical conjectures'],
          ],
        },
      },
      {
        id: 'log-17-s3',
        title: 'SMT Solving & Software Verification',
        paragraphs: [
          '**Satisfiability Modulo Theories (SMT)**—exemplified by Z3 and CVC5—decouples Boolean structure from domain semantics via **DPLL(T)**. The CDCL core handles logical branching while dedicated theory solvers check **uninterpreted functions (EUF)**, **linear arithmetic (simplex)**, **bitvectors**, and **strings**.',
          'SMT powers cloud-network reachability proofs, smart-contract auditing, compiler optimizations, and bounded model checking—automatically discovering subtle edge-case bugs human testers miss.',
        ],
        principle: {
          label: 'Tseitin Equisatisfiability',
          statement: 'For any Boolean circuit $C$, Tseitin CNF $T(C)$ has size $O(|C|)$ and satisfies: $C$ is satisfiable $\\iff T(C)$ is satisfiable.',
        },
      },
    ],
    thinkers: [
      { name: 'Martin Davis & Hilary Putnam', years: '1960–1962', contribution: 'Created resolution-based DP and backtracking DPLL satisfiability procedures.' },
      { name: 'João Marques-Silva & Karem Sakallah', years: '1996', contribution: 'Introduced Conflict-Driven Clause Learning (CDCL) inside GRASP.' },
      { name: 'Leonardo de Moura & Nikolaj Bjørner', years: '2008', contribution: 'Built Z3, popularizing high-performance SMT across software engineering.' },
    ],
    coreTerms: ['CNF', 'Unit Propagation', 'DPLL', 'CDCL', 'SMT Solver'],
    takeaways: [
      'Tseitin encoding converts circuits to linear-sized CNF suitable for fast propagation.',
      'CDCL learns conflict clauses from implication graphs, jumping straight past whole regions of dead ends.',
      'SMT wraps CDCL around theory solvers (arithmetic, arrays, bitvectors) to verify real software.',
    ],
  },
  {
    id: 'log-18',
    number: '18',
    slug: 'dependent-type-theory-proof-assistants',
    part: 'Proof & Semantics',
    domain: 'Type Theory',
    title: 'Dependent Type Theory & Proof Assistants',
    subtitle: 'Unifying first-order quantifiers, programming types, and machine-checked mathematics inside one kernel.',
    summary: 'Dependent type theory lets types depend on runtime values (e.g., $\\mathrm{Vec}(A, n)$), elevating Curry–Howard from propositional logic to full predicate logic and powering Lean, Rocq (Coq), and Agda.',
    readTime: '11 min read',
    sections: [
      {
        id: 'log-18-s1',
        title: 'Types Depending on Values',
        paragraphs: [
          'Simply typed $\\lambda$-calculus captures propositional logic ($A \\to B$, $A \\times B$, $A + B$), yet cannot express universal claims like "$\\forall x : \\mathbb{N},\\, x + 0 = x$." **Dependent type theory** (Per Martin-Löf, 1972) removes the wall between values and types: a type family $P : A \\to \\mathrm{Type}$ assigns a distinct proposition to each value $x : A$.',
          'Universal quantification becomes a **dependent function type ($\\Pi$-type)** $\\Pi_{(x:A)} P(x)$ (a function mapping each $x$ to a proof of $P(x)$), and existential quantification becomes a **dependent pair type ($\\Sigma$-type)** $\\Sigma_{(x:A)} P(x)$ (a witness $x$ paired with a proof that $P(x)$ holds).',
        ],
        keyPoints: [
          { term: '$\\Pi$-Type ($\\forall$)', detail: 'Return type depends on input value; e.g., `zeros : (n : Nat) -> Vec Float n`.' },
          { term: '$\\Sigma$-Type ($\\exists$)', detail: 'Pairs a constructive witness with a certificate proving its property.' },
          { term: 'Identity Type ($a =_A b$)', detail: 'Encodes equality internally; witnessed by reflexivity `refl`.' },
          { term: 'De Bruijn Criterion', detail: 'Trust hinges solely on a tiny, auditable type-checking kernel—not on giant proof-search tactics.' },
        ],
      },
      {
        id: 'log-18-s2',
        title: 'Proof Assistants: LCF, Rocq, Lean & Isabelle',
        paragraphs: [
          'Modern **interactive theorem provers** separate *tactics* (clever automated search scripts) from a tiny **trusted kernel** that independently re-verifies every generated proof term. Landmark formalizations include the Four Color Theorem, Feit–Thompson Odd Order Theorem (Rocq), CompCert verified C compiler, seL4 microkernel, and Liquid Tensor / Polynomial Freiman–Ruzsa (Lean).',
          'Working mathematicians increasingly use Lean’s **Mathlib**—a unified community library linking algebra, analysis, and topology where type-checking enforces every implicit hypothesis.',
        ],
        comparison: {
          heading: 'Set Theory (ZFC) vs. Dependent Type Theory (DTT)',
          columns: ['Aspect', 'ZFC Set Theory', 'Dependent Type Theory'],
          rows: [
            ['Primitives', 'Sets + membership $\\in$', 'Terms, types, typing $t : T$'],
            ['Ill-formed questions', '$\\pi \\in \\{3\\}$ is false', '$\\pi + \\text{true}$ is a syntax/type error'],
            ['Computation', 'External to axioms', 'Built into definitional equality'],
            ['Default logic', 'Classical (LEM, Choice)', 'Constructive (optional classical axioms)'],
          ],
        },
      },
      {
        id: 'log-18-s3',
        title: 'Homotopy Type Theory (HoTT) & Univalence',
        paragraphs: [
          'Vladimir Voevodsky noticed that iterated identity types ($a = b$, proofs of equality between proofs) behave precisely like paths, homotopies, and higher cells in topological spaces. **Homotopy Type Theory** interprets types as spaces and proofs of equality as continuous paths.',
          'Its centerpiece **Univalence Axiom** asserts that *isomorphic/equivalent types are equal* ($(A \\simeq B) \\simeq (A = B)$)—formalizing the everyday mathematical habit of transporting theorems cleanly across isomorphic structures.',
        ],
        principle: {
          label: 'Propositions as Types (Predicate Level)',
          statement: '$\\forall x : A,\\, P(x) \\;\\cong\\; \\Pi_{x:A} P(x) \\qquad \\text{and} \\qquad \\exists x : A,\\, P(x) \\;\\cong\\; \\Sigma_{x:A} P(x)$.',
        },
      },
    ],
    thinkers: [
      { name: 'Per Martin-Löf', years: 'b. 1942', contribution: 'Created intuitionistic dependent type theory with $\\Pi$, $\\Sigma$, and identity types.' },
      { name: 'Thierry Coquand & Gérard Huet', years: '1988', contribution: 'Designed the Calculus of Constructions underpinning Rocq (Coq) and Lean.' },
      { name: 'Vladimir Voevodsky', years: '1966–2017', contribution: 'Introduced Univalent Foundations linking identity types directly to homotopy theory.' },
    ],
    coreTerms: ['Dependent Type', 'Pi-Type', 'Sigma-Type', 'Trusted Kernel', 'Univalence Axiom'],
    takeaways: [
      '$\\Pi$-types and $\\Sigma$-types lift Curry–Howard cleanly to full universal and existential quantification.',
      'A tiny trusted kernel verifies proof terms emitted by arbitrarily complex tactics (De Bruijn criterion).',
      'Homotopy Type Theory reads equality as paths and univalence treats equivalent structures as identical.',
    ],
  },
];
