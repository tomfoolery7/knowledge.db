import type { Chapter } from '../types';

export const LOGIC_CHAPTERS_PART_4: Chapter[] = [
  {
    id: 'log-19',
    number: '19',
    slug: 'ordinal-analysis-arithmetical-hierarchy',
    part: 'Foundations & Limits',
    domain: 'Proof & Recursion Theory',
    title: 'Ordinal Analysis, Transfinite Induction & Arithmetical Hierarchy',
    subtitle: 'Measuring the exact strength of axiomatic systems and the undecidability tier of mathematical statements.',
    summary: 'Gentzen broke past Gödel’s barrier by proving the consistency of Peano Arithmetic via transfinite induction up to $\\varepsilon_0$, while the arithmetical hierarchy grades undecidable formulas by alternating quantifier blocks.',
    readTime: '11 min read',
    relatedModel: 'ordinal-hierarchy',
    sections: [
      {
        id: 'log-19-s1',
        title: 'Transfinite Ordinals & $\\varepsilon_0$',
        paragraphs: [
          'Ordinals extend counting past finite numbers: after all $0, 1, 2, \\dots$ comes the first limit ordinal $\\omega$, followed by $\\omega + 1$, $\\omega \\cdot 2$, $\\omega^2$, $\\omega^\\omega$, and towers $\\omega^{\\omega^\\omega}$. The smallest ordinal satisfying $\\omega^\\alpha = \\alpha$ is **$\\varepsilon_0$**—still countable, yet unreachable by finite exponentiation towers.',
          'Every ordinal below $\\varepsilon_0$ has a unique **Cantor Normal Form** base-$\\omega$ tree representation. **Transfinite induction** states: if holding for all $\\beta < \\alpha$ forces $P(\\alpha)$, then $P$ holds universally—even across infinite limit jumps.',
        ],
        keyPoints: [
          { term: 'Successor vs. Limit', detail: 'Successors take the form $\\alpha + 1$; limits (like $\\omega, \\omega^2, \\varepsilon_0$) have no immediate predecessor.' },
          { term: 'Well-Ordering', detail: 'Every non-empty set of ordinals has a least element—no infinite strictly descending chain can exist.' },
          { term: 'Proof-Theoretic Ordinal', detail: 'Smallest ordinal $\\alpha$ such that a theory $T$ cannot prove transfinite induction up to $\\alpha$ (e.g., $\\mathrm{PA} \\mapsto \\varepsilon_0$).' },
          { term: 'Goodstein’s Theorem', detail: 'True in $\\mathbb{N}$ via $\\varepsilon_0$ well-ordering yet unprovable inside first-order Peano Arithmetic.' },
        ],
      },
      {
        id: 'log-19-s2',
        title: 'Gentzen’s Consistency Proof',
        paragraphs: [
          'Gödel’s Second Incompleteness Theorem proves $\\mathrm{PA}$ cannot prove $\\mathrm{Con}(\\mathrm{PA})$. In 1936, **Gerhard Gentzen** asked *how much* extra reasoning suffices: attaching ordinals below $\\varepsilon_0$ to proof trees, every cut-reduction step strictly decreases the proof’s ordinal.',
          'Since no infinite descending sequence of ordinals exists, a hypothetical proof of $0 = 1$ can never reduce forever—so $\\mathrm{PA}$ is consistent! This inaugurated **ordinal analysis**, calibrating stronger theories (predicative analysis $\\Gamma_0$, $\\Pi^1_1\\text{-CA}_0$) onto exact countable ordinal rulers.',
        ],
        comparison: {
          heading: 'Arithmetical Hierarchy Levels',
          columns: ['Class', 'Quantifier Prefix', 'Canonical Example'],
          rows: [
            ['$\\Delta^0_1$ (Recursive)', 'Bounded only', 'Primality, arithmetic equality'],
            ['$\\Sigma^0_1$ (r.e.)', '$\\exists n\\, R(x, n)$', 'Halting problem $K$'],
            ['$\\Pi^0_1$ (co-r.e.)', '$\\forall n\\, R(x, n)$', 'Consistency $\\mathrm{Con}(\\mathrm{PA})$'],
            ['$\\Pi^0_2$', '$\\forall x\\exists y\\, R(x, y, z)$', 'Program halts on *all* inputs ($\\mathrm{TOT}$)'],
          ],
        },
      },
      {
        id: 'log-19-s3',
        title: 'The Arithmetical Hierarchy & Turing Jumps',
        paragraphs: [
          'Not all undecidable problems are equally hard. Grouping formulas in prenex normal form by alternating unbounded quantifier blocks defines the **arithmetical hierarchy**: $\\Sigma^0_n$ (starts with $\\exists$), $\\Pi^0_n$ (starts with $\\forall$), and $\\Delta^0_n = \\Sigma^0_n \\cap \\Pi^0_n$.',
          'Post’s Theorem links syntax straight to computability: $\\Sigma^0_{n+1}$ corresponds precisely to problems semi-decidable given an oracle for the **$n$-th Turing jump** $0^{(n)}$, and true first-order arithmetic $\\mathrm{Th}(\\mathbb{N})$ escapes the entire hierarchy (Tarski).',
        ],
        principle: {
          label: 'Gentzen’s Measure of PA',
          statement: '$\\mathrm{PRA} + \\mathrm{TI}(\\varepsilon_0) \\vdash \\mathrm{Con}(\\mathrm{PA})$, while $\\mathrm{PA} \\not\\vdash \\mathrm{TI}(\\varepsilon_0)$.',
        },
      },
    ],
    thinkers: [
      { name: 'Georg Cantor', years: '1845–1918', contribution: 'Created transfinite ordinal numbers and well-ordering arithmetic.' },
      { name: 'Gerhard Gentzen', years: '1909–1945', contribution: 'Proved consistency of Peano Arithmetic via transfinite induction up to $\\varepsilon_0$.' },
      { name: 'Stephen Kleene & Emil Post', years: '1943–1948', contribution: 'Classified undecidable sets via the arithmetical hierarchy and Turing jumps.' },
    ],
    coreTerms: ['Epsilon-Zero', 'Transfinite Induction', 'Proof-Theoretic Ordinal', 'Arithmetical Hierarchy', 'Turing Jump'],
    takeaways: [
      'Ordinals calibrate the exact transfinite well-ordering strength beyond a system’s own reach.',
      'Gentzen proved $\\mathrm{Con}(\\mathrm{PA})$ by reducing proof ordinals strictly downward below $\\varepsilon_0$.',
      'Alternating quantifier blocks organize undecidable problems into strictly harder Turing-jump tiers.',
    ],
  },
  {
    id: 'log-20',
    number: '20',
    slug: 'forcing-inner-models-independence',
    part: 'Foundations & Limits',
    domain: 'Set Theory',
    title: 'Forcing, Inner Models & Independence Proofs',
    subtitle: 'How mathematicians manufacture brand-new universes of sets to prove axioms neither follow nor fail.',
    summary: 'Gödel’s constructible universe $L$ and Cohen’s forcing technique build distinct models of ZFC—proving the Axiom of Choice and Continuum Hypothesis are formally independent and launching modern large-cardinal set theory.',
    readTime: '12 min read',
    sections: [
      {
        id: 'log-20-s1',
        title: 'Gödel’s Constructible Universe $L$',
        paragraphs: [
          'To prove an axiom $A$ cannot be *disproved* from $\\mathrm{ZF}$, build a model where $\\mathrm{ZF} + A$ holds. In 1938, Kurt Gödel constructed the lean inner model **$L$**: starting from $\\emptyset$, each step $L_{\\alpha+1}$ keeps *only* subsets definable by first-order formulas over $L_\\alpha$, taking unions at limits.',
          'Inside $L$, every set sits along a canonical global well-ordering, so the **Axiom of Choice (AC)** holds automatically. Moreover, definable subsets grow so thriftily that the **Generalized Continuum Hypothesis (GCH: $2^{\\aleph_\\alpha} = \\aleph_{\\alpha+1}$)** holds too—proving $\\mathrm{Con}(\\mathrm{ZF}) \\implies \\mathrm{Con}(\\mathrm{ZFC} + \\mathrm{GCH})$.',
        ],
        keyPoints: [
          { term: 'Inner Model', detail: 'Transitive proper class containing all ordinals that satisfies ZF (e.g., $L$ inside $V$).' },
          { term: 'Relative Consistency', detail: 'Proves $\\mathrm{Con}(T) \\implies \\mathrm{Con}(T + \\varphi)$ without needing an absolute consistency proof.' },
          { term: 'Forcing Poset $(\\mathbb{P}, \\le)$', detail: 'Partial order of finite partial "conditions" approximating a new generic object.' },
          { term: 'Generic Filter $G$', detail: 'Coherent collection of conditions meeting every dense set definable in the ground model $M$.' },
        ],
      },
      {
        id: 'log-20-s2',
        title: 'Paul Cohen & The Method of Forcing',
        paragraphs: [
          'Inner models can only shrink $V$, so they cannot easily violate CH. In 1963, **Paul Cohen** invented **forcing** to *enlarge* a countable transitive model $M$ of $\\mathrm{ZFC}$ into a wider model $M[G]$ without collapsing cardinals or breaking any ZFC axiom.',
          'To break CH, pick conditions consisting of finite partial functions adding $\\aleph_2$ distinct Cohen-generic subsets of $\\mathbb{N}$ simultaneously. Because $\\mathbb{P}$ satisfies the **countable chain condition (ccc)**—no uncountable antichains—every cardinal in $M$ stays a cardinal in $M[G]$, yet $M[G] \\models 2^{\\aleph_0} \\ge \\aleph_2$!',
        ],
        comparison: {
          heading: 'Inner Models ($L$) vs. Forcing Extensions ($M[G]$)',
          columns: ['Feature', 'Constructible Universe $L$', 'Cohen Forcing $M[G]$'],
          rows: [
            ['Direction', 'Shrinks/thins ambient $V$', 'Expands ground model $M$'],
            ['CH status', 'Forces CH (and GCH) true', 'Can make $2^{\\aleph_0}$ $\\aleph_2, \\aleph_{17}, \\dots$'],
            ['AC status', 'Forces AC true', 'Symmetric submodels falsify AC'],
            ['Big picture', 'Minimal rigid core', 'Rich multiverse of extensions'],
          ],
        },
      },
      {
        id: 'log-20-s3',
        title: 'Large Cardinals & Independence Beyond ZFC',
        paragraphs: [
          'Forcing proved ZFC leaves a vast landscape undecided—Suslin’s hypothesis, Whitehead’s problem in group theory, and Borel determinacy boundaries. Modern set theorists add **large cardinal axioms** (inaccessible, measurable, Woodin, supercompact) arranged in a remarkably linear consistency-strength hierarchy.',
          'Surprisingly, large cardinals tame definable sets of reals (projective determinacy) while remaining powerless to settle CH directly via standard forcing—fueling deep philosophical debate between **Platonist universism** (seeking one true $V$) and **set-theoretic pluralism/multiversism**.',
        ],
        principle: {
          label: 'Cohen Independence Theorem (1963)',
          statement: 'If $\\mathrm{ZFC}$ is consistent, then both $\\mathrm{ZFC} + \\mathrm{CH}$ and $\\mathrm{ZFC} + \\neg\\mathrm{CH}$ are consistent.',
        },
      },
    ],
    thinkers: [
      { name: 'Kurt Gödel', years: '1906–1978', contribution: 'Built the constructible universe $L$, proving relative consistency of AC and GCH.' },
      { name: 'Paul Cohen', years: '1934–2007', contribution: 'Invented forcing (Fields Medal 1966) to prove independence of AC and CH.' },
      { name: 'Hugh Woodin', years: 'b. 1955', contribution: 'Advanced inner-model theory, determinacy, and candidate frameworks addressing CH.' },
    ],
    coreTerms: ['Constructible Universe', 'Forcing', 'Generic Filter', 'Countable Chain Condition', 'Large Cardinal'],
    takeaways: [
      'Gödel’s lean universe $L$ verifies AC and GCH inside any model of ZF.',
      'Cohen’s forcing carefully adjoins a generic filter $G$ to expand a model while preserving ZFC and cardinals.',
      'Large cardinals rank consistency strengths linearly yet still leave CH fiercely debated.',
    ],
  },
  {
    id: 'log-21',
    number: '21',
    slug: 'reverse-mathematics-constructive-foundations',
    part: 'Foundations & Limits',
    domain: 'Foundations',
    title: 'Reverse Mathematics & Constructive Foundations',
    subtitle: 'Running proofs backward to discover the exact minimal axioms a theorem truly requires.',
    summary: 'Instead of assuming all of ZFC, reverse mathematics works inside a tiny base system ($\\mathrm{RCA}_0$) and proves theorems *equivalent* to specific set-existence axioms—astonishingly clustering almost all classical analysis into just the "Big Five" tiers.',
    readTime: '11 min read',
    sections: [
      {
        id: 'log-21-s1',
        title: 'The Reverse Mathematics Program',
        paragraphs: [
          'Ordinary mathematics asks: "Given axioms $A$, prove theorem $T$." Harvey Friedman and Stephen Simpson inverted the arrow: over the weak computable base theory **$\\mathrm{RCA}_0$** (Recursive Comprehension Axiom—recognizing computable sets only), find the weakest axiom $A$ such that **$\\mathrm{RCA}_0 \\vdash (A \\leftrightarrow T)$**.',
          'Rather than splintering into thousands of incomparable axioms, classical theorems in analysis, algebra, and combinatorics collapse overwhelmingly onto five linearly ordered tiers—the **Big Five**.',
        ],
        keyPoints: [
          { term: '$\\mathrm{RCA}_0$ (Computable Base)', detail: 'Proves Intermediate Value Theorem, countability of $\\mathbb{Q}$, and existence of algebraic closures.' },
          { term: '$\\mathrm{WKL}_0$ (Weak König’s Lemma)', detail: 'Equivalent to Heine–Borel compactness, extreme value theorem, and Gödel completeness.' },
          { term: '$\\mathrm{ACA}_0$ (Arithmetical Comp.)', detail: 'Equivalent to Bolzano–Weierstrass, monotone convergence, and König’s lemma.' },
          { term: '$\\mathrm{ATR}_0$ & $\\Pi^1_1\\text{-CA}_0$', detail: 'Capture transfinite recursion, perfect-set theorem, and Cantor–Bendixson decomposition.' },
        ],
      },
      {
        id: 'log-21-s2',
        title: 'Constructive Analysis (Bishop) & Computability',
        paragraphs: [
          'Classical proofs often prove existence by contradiction—showing non-existence is impossible without telling you how to compute the object. **Errett Bishop** (1967) rebuilt measure theory, Banach spaces, and complex analysis entirely constructively: every theorem carries a hidden algorithm computing answers to arbitrary rational tolerance.',
          'Crucially, Bishop rejected anti-classical axioms (unlike Brouwer’s continuity principle), keeping constructive theorems simultaneously valid in classical mathematics, intuitionistic realizability, and computable analysis.',
        ],
        comparison: {
          heading: 'Reverse Math Big Five Snapshot',
          columns: ['Tier', 'Core Principle', 'Equivalent Classic Theorem'],
          rows: [
            ['$\\mathrm{RCA}_0$', 'Computable sets exist', 'Intermediate Value Theorem'],
            ['$\\mathrm{WKL}_0$', 'Infinite binary tree has a path', 'Heine–Borel / Extreme Value Thm'],
            ['$\\mathrm{ACA}_0$', 'Turing jumps / $\\Sigma^0_n$ sets exist', 'Bolzano–Weierstrass'],
            ['$\\Pi^1_1\\text{-CA}_0$', '$\\Pi^1_1$ comprehension', 'Cantor–Bendixson theorem'],
          ],
        },
      },
      {
        id: 'log-21-s3',
        title: 'Realizability & Program Extraction',
        paragraphs: [
          'Outside the Big Five lies a rich **"reverse-math zoo"** of combinatorial gems—chief among them **Ramsey’s Theorem for Pairs ($\\mathrm{RT}^2_2$)**, strictly weaker than $\\mathrm{ACA}_0$ yet unprovable in $\\mathrm{WKL}_0$.',
          'In computer science, **Kleene realizability** and constructive proof assistants extract verified running code straight out of constructive existence proofs—eliminating the gap between mathematical specification and executable software.',
        ],
        principle: {
          label: 'Equivalence Goal',
          statement: 'Reverse math seeks the minimal axiom $A$ such that $\\mathrm{RCA}_0 \\vdash (A \\leftrightarrow T)$, calibrating logical necessity exactly.',
        },
      },
    ],
    thinkers: [
      { name: 'Harvey Friedman', years: 'b. 1948', contribution: 'Launched reverse mathematics in 1974 to classify classical theorems by axiom strength.' },
      { name: 'Stephen Simpson', years: 'b. 1945', contribution: 'Systematized Subsystems of Second Order Arithmetic and the Big Five hierarchy.' },
      { name: 'Errett Bishop', years: '1928–1983', contribution: 'Showed deep modern analysis can be rebuilt completely constructively without sacrificing generality.' },
    ],
    coreTerms: ['Reverse Mathematics', 'Big Five', 'Weak König’s Lemma', 'Bishop Constructivism', 'Realizability'],
    takeaways: [
      'Most classical analysis theorems prove strictly equivalent to just five hierarchical set-existence tiers.',
      'Even basic theorems like Bolzano–Weierstrass hide non-computable Turing jumps inside $\\mathrm{ACA}_0$.',
      'Constructive proofs double directly as verified algorithms under realizability and proof extraction.',
    ],
  },
  {
    id: 'log-22',
    number: '22',
    slug: 'deontic-dynamic-game-logics',
    part: 'Non-Classical & Informal',
    domain: 'Applied Modal Logics',
    title: 'Deontic, Dynamic & Game-Theoretic Logics',
    subtitle: 'Applying modal machinery to duties, computer program actions, and strategic interaction.',
    summary: 'Beyond necessity and time, modal logic models norms (**deontic logic**: obligatory/permitted), state-changing actions (**dynamic logic**: Hoare triples and programs), and multi-agent strategy (**game logic / ATL**).',
    readTime: '11 min read',
    relatedModel: 'deontic-square',
    sections: [
      {
        id: 'log-22-s1',
        title: 'Deontic Logic & Normative Paradoxes',
        paragraphs: [
          'Standard Deontic Logic (SDL) mirrors normal modal logic **$KD$**: replacing $\\square$ with **$O$ (obligatory)** and $\\diamond$ with **$P$ (permitted)**, while defining **Forbidden** $Fp \\equiv O\\neg p$. Critically, it drops reflexive Axiom $T$ ($Op \\not\\to p$—people break rules!), substituting **Seriality Axiom $D$** ($Op \\to Pp$: nothing can be simultaneously obligatory and forbidden).',
          'Yet SDL hits notorious puzzles: **Ross’s Paradox** ($O(\\text{mail}) \\to O(\\text{mail} \\lor \\text{burn})$), **Contrary-to-Duty obligations** (Chisholm’s paradox: rules about what you *should* do after already breaking a rule), and **free-choice permission**—spurring dyadic conditional-obligation logics $O(p \\mid q)$ and input/output logic.',
        ],
        keyPoints: [
          { term: 'Seriality ($D$)', detail: '$\\neg(Op \\land O\\neg p)$: requires every state to have at least one morally ideal accessible world.' },
          { term: 'Deontic Square', detail: 'Mirrors Aristotle’s square: $Op$ (contrary to $Fp$), $Pp$ (subcontrary to $P\\neg p$).' },
          { term: 'Chisholm’s Paradox', detail: 'Exposes SDL’s inability to handle nested obligations after an initial violation.' },
          { term: 'Normative Conflict', detail: 'Real legal codes sometimes create dilemmas $Op \\land O\\neg p$, motivating paraconsistent deontic models.' },
        ],
      },
      {
        id: 'log-22-s2',
        title: 'Propositional Dynamic Logic (PDL) & Hoare Logic',
        paragraphs: [
          '**Dynamic logic** attaches an explicit program $\\alpha$ inside modal brackets: **$[\\alpha]\\varphi$** reads "after *every* terminating run of program $\\alpha$, $\\varphi$ holds." Programs build cleanly from assignment, sequence ($\\alpha;\\beta$), choice ($\\alpha \\cup \\beta$), iteration ($\\alpha^*$), and test ($\\varphi?$).',
          'Classic **Hoare triples** $\\{P\\}\\,S\\,\\{Q\\}$ translate verbatim as $P \\to [S]Q$. Remarkably, PDL itself is **decidable (EXPTIME-complete)**—unlike full first-order dynamic logic—because regular program structure behaves like finite automata.',
        ],
        comparison: {
          heading: 'Modal Operators Across Applied Domains',
          columns: ['Logic Family', 'Box ($\\square$)', 'Diamond ($\\diamond$)'],
          rows: [
            ['Alethic Modal', 'Necessary ($\\square p$)', 'Possible ($\\diamond p$)'],
            ['Deontic (SDL)', 'Obligatory ($Op$)', 'Permitted ($Pp$)'],
            ['Epistemic', 'Agent knows ($Kp$)', 'Consistent w/ knowledge ($Mp$)'],
            ['Dynamic (PDL)', 'Always after $\\alpha$ ($[\\alpha]p$)', 'Some run yields $p$ ($\\langle\\alpha\\rangle p$)'],
          ],
        },
      },
      {
        id: 'log-22-s3',
        title: 'Game-Theoretic Semantics & Alternating-Time Logic',
        paragraphs: [
          'Hintikka’s **game-theoretic semantics** reads first-order quantifiers as a two-player game between **Verifier** (picking $\\exists$ witnesses and $\\lor$ branches) and **Falsifier** (picking $\\forall$ challenges and $\\land$ branches): a sentence is true iff Verifier has a winning strategy.',
          '**Alternating-Time Temporal Logic (ATL)** generalizes CTL to strategic coalitions: $\\langle\\langle C \\rangle\\rangle \\mathbf{F}\\,\\varphi$ asserts coalition $C$ has a joint strategy guaranteeing $\\varphi$ regardless of how adversaries move—central to autonomous robotics and security protocols.',
        ],
        principle: {
          label: 'Deontic Duality',
          statement: '$Pp \\equiv \\neg O\\neg p,\\quad Fp \\equiv O\\neg p,\\quad \\text{Optional}(p) \\equiv \\neg Op \\land \\neg O\\neg p$.',
        },
      },
    ],
    thinkers: [
      { name: 'Georg Henrik von Wright', years: '1916–2003', contribution: 'Founded modern deontic logic analyzing obligation, permission, and prohibition.' },
      { name: 'Vaughan Pratt & Dexter Kozen', years: '1976–1981', contribution: 'Formalized Propositional Dynamic Logic (PDL) and proved its decidability.' },
      { name: 'Jaakko Hintikka', years: '1929–2015', contribution: 'Developed epistemic logic and game-theoretic semantics for quantifiers.' },
    ],
    coreTerms: ['Deontic Logic', 'Axiom D', 'Chisholm’s Paradox', 'Dynamic Logic', 'Hoare Triple'],
    takeaways: [
      'Replacing Axiom $T$ with seriality $D$ adapts modal logic from truth to normative obligations.',
      'Dynamic logic encodes Hoare program verification as $[\\alpha]\\varphi$, remaining decidable in PDL.',
      'Game-theoretic semantics interprets truth directly as existence of a winning strategy.',
    ],
  },
  {
    id: 'log-23',
    number: '23',
    slug: 'probabilistic-epistemic-belief-revision',
    part: 'Non-Classical & Informal',
    domain: 'Epistemic & Graded Logic',
    title: 'Probabilistic, Epistemic & Belief-Revision Logics',
    subtitle: 'Modeling partial belief, vague predicates, changing evidence, and rational updates over time.',
    summary: 'Real agents rarely possess crisp eternal certainty. Fuzzy logic grades vague boundaries via t-norms, dynamic epistemic logic tracks shifting multi-agent knowledge, and AGM belief revision governs how theories absorb conflicting new facts.',
    readTime: '11 min read',
    relatedModel: 'fuzzy-membership',
    sections: [
      {
        id: 'log-23-s1',
        title: 'Fuzzy Logics & Continuous T-Norms',
        paragraphs: [
          'Unlike probability (which measures *uncertainty* about a sharp yes/no event), **fuzzy logic** measures *degree of truth* for vague predicates like "tall" or "warm" across $[0, 1]$. Conjunction generalizes via a **t-norm** $T(a, b)$ (associative, commutative, monotone, with identity $1$).',
          'Hájek’s **Basic Fuzzy Logic (BL)** proves three canonical continuous t-norms generate the whole family: **Gödel** ($\\min(a,b)$), **Product** ($a \\cdot b$), and **Łukasiewicz** ($\\max(0, a + b - 1)$). Only Łukasiewicz preserves classical involutive negation $\\neg\\neg a = a$, while losing idempotence ($a \\land a < a$).',
        ],
        keyPoints: [
          { term: 'Fuzzy vs. Probability', detail: '"$0.5$ full bottle" (degree of fullness) vs. "$0.5$ chance the bottle is full" (uncertainty).' },
          { term: 'Gödel T-Norm', detail: '$\\min(a, b)$; idempotent ($a \\land a = a$), preserves order strictly.' },
          { term: 'Product T-Norm', detail: '$a \\cdot b$; matches independent probabilistic conjunction.' },
          { term: 'Łukasiewicz T-Norm', detail: '$\\max(0, a+b-1)$; nilpotent—repeating a slightly false claim drives it to $0$.' },
        ],
      },
      {
        id: 'log-23-s2',
        title: 'AGM Belief Revision & Entrenchment',
        paragraphs: [
          'When new observation $\\varphi$ contradicts current beliefs $K$, classical logic blows up via explosion. **AGM theory** (Alchourrón, Gärdenfors, Makinson, 1985) defines three rational update operations: **Expansion** ($K + \\varphi$), **Contraction** ($K \\div \\varphi$, deleting $\\varphi$ minimally), and **Revision** ($K * \\varphi = (K \\div \\neg\\varphi) + \\varphi$, the **Levi identity**).',
          'Eight rationality postulates demand minimal mutilation: preserve every belief compatible with $\\varphi$ while discarding the *least entrenched* assumptions first—echoing Quine’s web of belief and formal database repairs.',
        ],
        comparison: {
          heading: 'Three Frameworks for Partial / Changing Belief',
          columns: ['Framework', 'Representation', 'Update Rule'],
          rows: [
            ['Fuzzy Logic (BL)', 'Truth degree $\\in [0, 1]$', 'T-norm / residuum calculus'],
            ['Bayesian Probability', 'Normalized measure $P(H)$', 'Conditionalization $P(H \\mid E)$'],
            ['AGM Belief Revision', 'Deductively closed set $K$', 'Minimal contraction + expansion'],
            ['Dynamic Epistemic (DEL)', 'Multi-agent Kripke model', 'Public announcement / product update'],
          ],
        },
      },
      {
        id: 'log-23-s3',
        title: 'Dynamic Epistemic Logic (DEL)',
        paragraphs: [
          'In classic puzzles like the **Muddy Children** or Byzantine consensus, knowledge *changes* through communication. **Public Announcement Logic (PAL)** adds operator $[!\\varphi]\\psi$: "after $\\varphi$ is truthfully announced to all, $\\psi$ holds"—literally pruning every $\\neg\\varphi$-world out of the Kripke model.',
          'Remarkably, even a true announcement can falsify itself (**Moore sentences**: "$p$ holds and you don’t know it" becomes false the instant you announce it!), showing epistemic updates are fundamentally non-monotonic.',
        ],
        principle: {
          label: 'Levi Identity (AGM Revision)',
          statement: '$K * \\varphi \\;=\\; (K \\div \\neg\\varphi) + \\varphi$: first retract $\\neg\\varphi$ minimally, then add $\\varphi$.',
        },
      },
    ],
    thinkers: [
      { name: 'Lotfi Zadeh', years: '1921–2017', contribution: 'Introduced fuzzy sets and graded membership for vague linguistic concepts.' },
      { name: 'Carlos Alchourrón, Peter Gärdenfors & David Makinson', years: '1985', contribution: 'Created the AGM postulates governing rational belief contraction and revision.' },
      { name: 'Petr Hájek', years: '1940–2016', contribution: 'Unified mathematical fuzzy logics via continuous t-norms and BL-algebras.' },
    ],
    coreTerms: ['T-Norm', 'Fuzzy Logic', 'AGM Belief Revision', 'Levi Identity', 'Public Announcement Logic'],
    takeaways: [
      'Fuzzy truth degrees measure vagueness, distinct from probabilities measuring epistemic uncertainty.',
      'AGM postulates formalize minimal belief change via contraction before expansion (Levi identity).',
      'Public Announcement Logic models how truthful broadcasts reshape nested multi-agent knowledge.',
    ],
  },
  {
    id: 'log-24',
    number: '24',
    slug: 'argumentation-frameworks-dialectics-law',
    part: 'Non-Classical & Informal',
    domain: 'Argumentation & Law',
    title: 'Argumentation Frameworks, Dialectics & Legal Reasoning',
    subtitle: 'Formalizing attack, defeat, burden of proof, and competing interpretations when arguments collide.',
    summary: 'Dung’s abstract argumentation frameworks model debates as directed attack graphs with exact extension semantics—bridging defeasible AI reasoning, courtroom burdens of proof, and structured dialectical norms.',
    readTime: '11 min read',
    sections: [
      {
        id: 'log-24-s1',
        title: 'Dung’s Abstract Argumentation Frameworks',
        paragraphs: [
          'Real-world reasoning in medicine, policy, and law rarely enjoys deductive certainty; instead, **reasons attack other reasons**. Phan Minh Dung (1995) stripped arguments down to a directed graph $AF = (\\mathcal{A}, \\mathcal{R})$, where arrow $a \\to b$ means argument $a$ attacks argument $b$.',
          'A subset of arguments $S \\subseteq \\mathcal{A}$ is **conflict-free** if no member attacks another, and **admissible** if it defends every member against outside attackers (counter-attacking every attacker). **Grounded** semantics captures the unique skeptical core; **preferred** semantics captures maximal defensible stances; **stable** semantics cleanly divides every argument into accepted or defeated.',
        ],
        keyPoints: [
          { term: 'Rebuttal vs. Undercutting', detail: 'Rebutting attacks the conclusion directly; undercutting attacks the inferential link between premise and conclusion.' },
          { term: 'Grounded Extension', detail: 'Unique minimal complete fixed point—safely captures universally defensible arguments.' },
          { term: 'Preferred Extension', detail: 'Maximal admissible sets—handles symmetric ties like "he said / she said" via multiple valid extensions.' },
          { term: 'Odd-Cycle Instability', detail: 'A 3-argument attack loop ($a \\to b \\to c \\to a$) has no stable extension, analogous to the Liar paradox.' },
        ],
      },
      {
        id: 'log-24-s2',
        title: 'Legal Logic, Precedent & Burden of Proof',
        paragraphs: [
          'Legal reasoning combines **statute interpretation**, **analogical precedent (stare decisis)**, and **defeasible exceptions** ("contracts bind *unless* procured by duress"). Formal legal AI models case law through factor-based hierarchies—where a later court can distinguish an earlier precedent by pointing to an unshared material factor.',
          'Crucially, **burdens of proof** invert default logic: in criminal trials, the presumption of innocence assigns the prosecution both the burden of production and persuasion (*beyond reasonable doubt*), breaking symmetric uncertainty decisively in favor of the defendant.',
        ],
        comparison: {
          heading: 'Dung Argumentation Extension Semantics',
          columns: ['Semantics', 'Attitude', 'Uniqueness'],
          rows: [
            ['Grounded', 'Skeptical (minimal defensible)', 'Always unique & polynomial'],
            ['Preferred', 'Credulous (maximal admissible)', 'Always exists; may be multiple'],
            ['Stable', 'Attacks every outsider', 'May not exist (odd cycles)'],
            ['Complete', 'Self-consistent fixed points', 'Encloses grounded & preferred'],
          ],
        },
      },
      {
        id: 'log-24-s3',
        title: 'Pragma-Dialectics & Critical Discussion Rules',
        paragraphs: [
          'Moving beyond fallacy checklists, **pragma-dialectics** (van Eemeren & Grootendorst) defines fallacies functionally as violations of ten rules for rational dispute resolution: freedom to advance doubts, obligation to defend claims, faithful representation (no straw men), shared starting points, and retraction when conclusively defeated.',
          'Together with Dung semantics and defeasible logic, formal argumentation drives **explainable AI**, automated policy checking, and structured intelligence analysis (Analysis of Competing Hypotheses).',
        ],
        principle: {
          label: 'Defense Criterion',
          statement: 'Set $S$ defends $a$ iff for every attacker $b \\to a$, there exists $c \\in S$ such that $c \\to b$.',
        },
      },
    ],
    thinkers: [
      { name: 'Phan Minh Dung', years: 'b. 1953', contribution: 'Defined abstract argumentation frameworks unifying defeasible logic, logic programming, and games.' },
      { name: 'Stephen Toulmin', years: '1922–2009', contribution: 'Replaced rigid syllogisms with grounds, warrants, backing, qualifiers, and rebuttals.' },
      { name: 'Frans van Eemeren & Rob Grootendorst', years: '1984', contribution: 'Built pragma-dialectics framing fallacies as breaches of rational discourse rules.' },
    ],
    coreTerms: ['Argumentation Framework', 'Admissible Set', 'Grounded Extension', 'Undercutting Defeater', 'Pragma-Dialectics'],
    takeaways: [
      'Attack graphs compute which arguments survive scrutiny even amid cycles and incomplete facts.',
      'Rebutting challenges conclusions directly; undercutting disables the supporting inference link.',
      'Legal defaults and burdens of proof settle ties where symmetric evidence yields multiple preferred views.',
    ],
  },
];
