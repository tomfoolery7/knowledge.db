import {
  LOGIC_EXTRA_PARADOXES,
  LOGIC_EXTRA_RULES,
  LOGIC_EXTRA_SYSTEMS,
} from './catalogsExtra';
import type { ReferenceCatalog } from '../types';

const BASE_LOGIC_CATALOGS: ReferenceCatalog[] = [
  {
    id: 'rules',
    label: 'Inference Rules',
    layout: 'accordion',
    groups: ['Propositional', 'Equivalence', 'Quantifier & Modal'],
    entries: [
      {
        id: 'modus-ponens',
        name: 'Modus Ponens',
        group: 'Propositional',
        summary: 'Detaches the consequent of a conditional once its antecedent is established.',
        fields: [
          { label: 'Schema', value: '$p \\to q,\\; p \\;\\vdash\\; q$' },
          { label: 'Role', value: 'Primary elimination rule for material and intuitionistic implication.' },
          { label: 'Failure Mode', value: 'Confusing with affirming the consequent ($p \\to q, q \\not\\vdash p$).' },
        ],
        relatedChapter: '04',
      },
      {
        id: 'modus-tollens',
        name: 'Modus Tollens',
        group: 'Propositional',
        summary: 'Refutes an antecedent whenever the conditional’s consequent fails.',
        fields: [
          { label: 'Schema', value: '$p \\to q,\\; \\neg q \\;\\vdash\\; \\neg p$' },
          { label: 'Role', value: 'Logical backbone of scientific falsification tests.' },
          { label: 'Failure Mode', value: 'Confusing with denying the antecedent ($p \\to q, \\neg p \\not\\vdash \\neg q$).' },
        ],
        relatedChapter: '04',
      },
      {
        id: 'hypothetical-syllogism',
        name: 'Hypothetical Syllogism',
        group: 'Propositional',
        summary: 'Chains two conditionals transitively into a single implication.',
        fields: [
          { label: 'Schema', value: '$p \\to q,\\; q \\to r \\;\\vdash\\; p \\to r$' },
          { label: 'Role', value: 'Builds multi-step deductive pipelines.' },
          { label: 'Failure Mode', value: 'Breaks in defeasible/non-monotonic conditionals with hidden exceptions.' },
        ],
        relatedChapter: '02',
      },
      {
        id: 'disjunctive-syllogism',
        name: 'Disjunctive Syllogism',
        group: 'Propositional',
        summary: 'Eliminates one disjunct to establish the remaining branch.',
        fields: [
          { label: 'Schema', value: '$p \\lor q,\\; \\neg p \\;\\vdash\\; q$' },
          { label: 'Role', value: 'Core unit-propagation step inside SAT solvers.' },
          { label: 'Caveat', value: 'Invalid in paraconsistent logics where $p$ and $\\neg p$ can both hold.' },
        ],
        relatedChapter: '02',
      },
      {
        id: 'resolution',
        name: 'Resolution',
        group: 'Propositional',
        summary: 'Cancels complementary literals across two clauses to infer their combined remainder.',
        fields: [
          { label: 'Schema', value: '$(A \\lor p),\\; (B \\lor \\neg p) \\;\\vdash\\; (A \\lor B)$' },
          { label: 'Role', value: 'Refutation-complete inference rule driving automated CNF provers.' },
          { label: 'Output', value: 'Deriving the empty clause $\\square$ proves the clause set unsatisfiable.' },
        ],
        relatedChapter: '02',
      },
      {
        id: 'reductio',
        name: 'Reductio ad Absurdum',
        group: 'Propositional',
        summary: 'Discharges a hypothesis after it entails a contradiction.',
        fields: [
          { label: 'Schema', value: 'If $\\Gamma, p \\vdash \\bot$, then $\\Gamma \\vdash \\neg p$' },
          { label: 'Nuance', value: 'Negation introduction is intuitionistically valid; deriving $p$ from $\\neg p \\vdash \\bot$ requires classical double negation.' },
          { label: 'Use', value: 'Proving irrationality of $\\sqrt{2}$ and infinitude of primes.' },
        ],
        relatedChapter: '10',
      },
      {
        id: 'de-morgan',
        name: 'De Morgan’s Laws',
        group: 'Equivalence',
        summary: 'Pushes negation inward across conjunction and disjunction by flipping the connective.',
        fields: [
          { label: 'Schema', value: '$\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q,\\quad \\neg(p \\lor q) \\equiv \\neg p \\land \\neg q$' },
          { label: 'Role', value: 'Converts arbitrary formulas into Negation Normal Form and CNF.' },
          { label: 'Exception', value: 'In intuitionistic logic, $\\neg(p \\land q) \\vdash \\neg p \\lor \\neg q$ fails in general.' },
        ],
        relatedChapter: '02',
      },
      {
        id: 'contraposition',
        name: 'Contraposition',
        group: 'Equivalence',
        summary: 'Exchanges and negates antecedent and consequent while preserving classical truth.',
        fields: [
          { label: 'Schema', value: '$p \\to q \\;\\equiv\\; \\neg q \\to \\neg p$' },
          { label: 'Role', value: 'Often yields much cleaner proofs when the negation of the goal gives concrete structure.' },
          { label: 'Warning', value: 'Distinct from converse ($q \\to p$) and inverse ($\\neg p \\to \\neg q$), neither of which is equivalent.' },
        ],
        relatedChapter: '02',
      },
      {
        id: 'peirces-law',
        name: 'Peirce’s Law',
        group: 'Equivalence',
        summary: 'Implicational tautology equivalent to the Law of Excluded Middle over intuitionistic logic.',
        fields: [
          { label: 'Schema', value: '$((p \\to q) \\to p) \\to p$' },
          { label: 'Role', value: 'Separates classical logic from intuitionistic logic using $\\to$ alone.' },
          { label: 'Curry–Howard', value: 'Corresponds to continuation control operators (`call/cc`).' },
        ],
        relatedChapter: '04',
      },
      {
        id: 'quantifier-negation',
        name: 'Quantifier Negation',
        group: 'Quantifier & Modal',
        summary: 'Moves negation across universal and existential quantifiers by swapping them.',
        fields: [
          { label: 'Schema', value: '$\\neg \\forall x\\, P(x) \\equiv \\exists x\\, \\neg P(x)$' },
          { label: 'Dual', value: '$\\neg \\exists x\\, P(x) \\equiv \\forall x\\, \\neg P(x)$' },
          { label: 'Intuitionistic Note', value: '$\\neg \\forall x P(x) \\to \\exists x \\neg P(x)$ is not constructively valid.' },
        ],
        relatedChapter: '03',
      },
      {
        id: 'universal-instantiation',
        name: 'Universal Instantiation',
        group: 'Quantifier & Modal',
        summary: 'Specializes a universally quantified claim to any valid term in the domain.',
        fields: [
          { label: 'Schema', value: '$\\forall x\\, P(x) \\;\\vdash\\; P(t)$ (for $t$ free for $x$)' },
          { label: 'Guard', value: 'Term $t$ must not suffer variable capture inside inner quantifiers.' },
          { label: 'Companion', value: 'Existential Elimination requires a fresh constant not occurring elsewhere.' },
        ],
        relatedChapter: '03',
      },
      {
        id: 'necessitation-k',
        name: 'Necessitation & Distribution (K)',
        group: 'Quantifier & Modal',
        summary: 'Core inference rule and axiom shared by every normal modal logic.',
        fields: [
          { label: 'Schema', value: 'If $\\vdash \\varphi$ then $\\vdash \\square \\varphi$; and $\\square(\\varphi \\to \\psi) \\to (\\square \\varphi \\to \\square \\psi)$' },
          { label: 'Caution', value: 'Necessitation applies only to logical theorems, never to contingent premises.' },
          { label: 'Semantics', value: 'Valid on every Kripke frame $(W, R)$ with zero restrictions.' },
        ],
        relatedChapter: '06',
      },
    ],
  },
  {
    id: 'paradoxes',
    label: 'Fallacies & Paradoxes',
    layout: 'accordion',
    groups: ['Paradox', 'Formal Fallacy', 'Informal Fallacy'],
    entries: [
      {
        id: 'liar-paradox',
        name: 'Liar Paradox',
        group: 'Paradox',
        summary: 'Self-referential sentence asserting its own falsity, driving Tarski’s undefinability theorem.',
        fields: [
          { label: 'Form', value: '$L \\iff \\neg \\mathrm{True}(\\ulcorner L \\urcorner)$' },
          { label: 'Contradiction', value: 'If $L$ is true it is false; if false it is true.' },
          { label: 'Resolutions', value: 'Tarski’s metalanguage hierarchy, Kripke grounded truth, or paraconsistent truth gluts.' },
        ],
        relatedChapter: '09',
      },
      {
        id: 'russell-paradox',
        name: 'Russell’s Paradox',
        group: 'Paradox',
        summary: 'Set of all sets not containing themselves, refuting naive unrestricted comprehension.',
        fields: [
          { label: 'Form', value: '$R = \\{x : x \\notin x\\} \\implies (R \\in R \\iff R \\notin R)$' },
          { label: 'Impact', value: 'Prompted ZFC Separation axioms and Russell’s type theory.' },
          { label: 'Analogue', value: 'Barber paradox and halting-problem diagonalization.' },
        ],
        relatedChapter: '07',
      },
      {
        id: 'curry-paradox',
        name: 'Curry’s Paradox',
        group: 'Paradox',
        summary: 'Proves any arbitrary claim $q$ using self-reference without even using negation.',
        fields: [
          { label: 'Form', value: '$C \\iff (C \\to q)$' },
          { label: 'Significance', value: 'Blocks naive paraconsistent fixes that only restrict negation.' },
          { label: 'Guard', value: 'Requires restricting Contraction or naive comprehension/T-schema.' },
        ],
        relatedChapter: '10',
      },
      {
        id: 'sorites-paradox',
        name: 'Sorites Paradox',
        group: 'Paradox',
        summary: 'Chain of tiny indiscernible steps collapsing a vague boundary into absurdity.',
        fields: [
          { label: 'Structure', value: '$P(n) \\land (P(n) \\to P(n-1))$ repeated from a heap down to $1$ grain.' },
          { label: 'Approaches', value: 'Fuzzy degrees of truth, epistemicism (unknown sharp cutoff), or supervaluationism.' },
          { label: 'Lesson', value: 'Classical bivalence strains under tolerant everyday predicates.' },
        ],
        relatedChapter: '10',
      },
      {
        id: 'skolem-paradox',
        name: 'Skolem’s Paradox',
        group: 'Paradox',
        summary: 'A countable model of ZFC still satisfies the sentence asserting uncountable sets exist.',
        fields: [
          { label: 'Source', value: 'Downward Löwenheim–Skolem theorem applied to first-order ZFC.' },
          { label: 'Resolution', value: 'The bijection showing the model’s "reals" are countable does not exist inside the model itself.' },
          { label: 'Lesson', value: 'Cardinality in first-order set theory is relative to the ambient model.' },
        ],
        relatedChapter: '05',
      },
      {
        id: 'affirming-consequent',
        name: 'Affirming the Consequent',
        group: 'Formal Fallacy',
        summary: 'Reversing a conditional to infer its antecedent from its consequent.',
        fields: [
          { label: 'Schema', value: '$p \\to q,\\; q \\;\\not\\vdash\\; p$' },
          { label: 'Counterexample', value: '$p = 0, q = 1$ makes both premises true and conclusion false.' },
          { label: 'Nuance', value: 'Deductively invalid, though confirming a predicted consequence can raise $P(p)$ inductively.' },
        ],
        relatedChapter: '12',
      },
      {
        id: 'undistributed-middle',
        name: 'Undistributed Middle',
        group: 'Formal Fallacy',
        summary: 'Inferring overlap between two categories merely because both sit inside a wider class.',
        fields: [
          { label: 'Schema', value: 'All $A$ are $M$; all $B$ are $M$; $\\not\\vdash$ some $A$ are $B$.' },
          { label: 'Counterexample', value: 'All dogs are mammals; all whales are mammals; no dogs are whales.' },
          { label: 'Diagnosis', value: 'Middle term $M$ never governs its full extension in either premise.' },
        ],
        relatedChapter: '03',
      },
      {
        id: 'denying-antecedent',
        name: 'Denying the Antecedent',
        group: 'Formal Fallacy',
        summary: 'Assuming falsifying a sufficient condition falsifies the result.',
        fields: [
          { label: 'Schema', value: '$p \\to q,\\; \\neg p \\;\\not\\vdash\\; \\neg q$' },
          { label: 'Counterexample', value: '$p = 0, q = 1$ satisfies both premises yet violates $\\neg q$.' },
          { label: 'Cure', value: 'Distinguish necessary ($q$ only if $p$) from sufficient (if $p$ then $q$) conditions.' },
        ],
        relatedChapter: '12',
      },
      {
        id: 'false-dilemma',
        name: 'False Dilemma',
        group: 'Informal Fallacy',
        summary: 'Presenting an incomplete disjunction as exhaustive to force one preferred option.',
        fields: [
          { label: 'Hidden Premise', value: '$p \\lor q$ asserted when third options, hybrids, or gradations exist.' },
          { label: 'Repair', value: 'Test whether $\\neg p \\land \\neg q$ is genuinely impossible.' },
          { label: 'Type', value: 'Fallacy of presumption.' },
        ],
        relatedChapter: '12',
      },
      {
        id: 'begging-question',
        name: 'Begging the Question',
        group: 'Informal Fallacy',
        summary: 'Circularly assuming the conclusion (often disguised via synonyms) inside a premise.',
        fields: [
          { label: 'Logical Status', value: 'Technically valid ($p \\vdash p$), yet dialectically worthless because it supplies zero independent support.' },
          { label: 'Detection', value: 'Ask whether someone doubting the conclusion could reasonably accept every premise.' },
          { label: 'Latin Name', value: 'Petitio principii.' },
        ],
        relatedChapter: '12',
      },
      {
        id: 'motte-bailey',
        name: 'Motte-and-Bailey',
        group: 'Informal Fallacy',
        summary: 'Equivocating between a sweeping controversial thesis and a trivial truism under pushback.',
        fields: [
          { label: 'Mechanism', value: 'Advance bold claim $B$; when questioned, defend weak claim $M$; later resume treating $B$ as proved.' },
          { label: 'Defense', value: 'Pin down one precise wording and ask explicitly whether $B$ or only $M$ is asserted.' },
          { label: 'Type', value: 'Fallacy of strategic ambiguity.' },
        ],
        relatedChapter: '12',
      },
      {
        id: 'equivocation',
        name: 'Equivocation',
        group: 'Informal Fallacy',
        summary: 'Exploiting a word with two meanings so a syntactically valid schema collapses semantically.',
        fields: [
          { label: 'Structure', value: 'Key term $T$ means $T_1$ in premise 1 and $T_2$ in premise 2.' },
          { label: 'Repair', value: 'Assign explicit subscripts ($T_1, T_2$) to test whether the deduction still holds.' },
          { label: 'Classic Site', value: 'Words like "law", "theory", "nothing", "free", and "natural".' },
        ],
        relatedChapter: '12',
      },
    ],
  },
  {
    id: 'systems',
    label: 'Logical Systems',
    layout: 'grid',
    groups: ['Classical', 'Non-Classical', 'Extended'],
    entries: [
      {
        id: 'sys-prop',
        name: 'Classical Propositional Logic',
        group: 'Classical',
        summary: 'Truth-functional calculus over atomic sentences with bivalent semantics $\\{0,1\\}$.',
        fields: [
          { label: 'Properties', value: 'Sound, complete, compact, and decidable (SAT is NP-complete).' },
          { label: 'Limit', value: 'Cannot inspect internal predicates, relations, or quantifiers.' },
        ],
        relatedChapter: '02',
      },
      {
        id: 'sys-fol',
        name: 'First-Order Logic (FOL)',
        group: 'Classical',
        summary: 'Quantifies over individuals in a domain with arbitrary multi-place relations and functions.',
        fields: [
          { label: 'Properties', value: 'Sound, complete (Gödel 1929), compact, semi-decidable.' },
          { label: 'Limit', value: 'Cannot express finiteness, connectivity, or unique infinite cardinality.' },
        ],
        relatedChapter: '03',
      },
      {
        id: 'sys-sol',
        name: 'Second-Order Logic (SOL)',
        group: 'Extended',
        summary: 'Quantifies directly over subsets and relations, pinning down $\\mathbb{N}$ and $\\mathbb{R}$ categorically.',
        fields: [
          { label: 'Trade-off', value: 'Standard semantics is incomplete and lacks compactness.' },
          { label: 'Rescue', value: 'Henkin semantics restores completeness by restricting the predicate domain.' },
        ],
        relatedChapter: '03',
      },
      {
        id: 'sys-s4',
        name: 'Modal Logic S4',
        group: 'Extended',
        summary: 'Normal modal system adding reflexivity ($T$) and transitivity ($4$).',
        fields: [
          { label: 'Axioms', value: '$K$, $\\square p \\to p$, $\\square p \\to \\square\\square p$' },
          { label: 'Connection', value: 'Gödel–McKinsey–Tarski translation embeds intuitionistic logic directly inside $S4$.' },
        ],
        relatedChapter: '06',
      },
      {
        id: 'sys-s5',
        name: 'Modal Logic S5',
        group: 'Extended',
        summary: 'Equivalence-relation modal logic where nested modalities collapse to a single outer layer.',
        fields: [
          { label: 'Axioms', value: '$T + B + 4$ (or $T + 5$: $\\diamond p \\to \\square\\diamond p$)' },
          { label: 'Use', value: 'Standard idealization for metaphysical necessity and multi-agent knowledge.' },
        ],
        relatedChapter: '06',
      },
      {
        id: 'sys-ltl',
        name: 'Linear Temporal Logic (LTL)',
        group: 'Extended',
        summary: 'Specifies properties along infinite discrete execution traces using next, eventually, and always.',
        fields: [
          { label: 'Operators', value: '$\\mathbf{X}, \\mathbf{F}, \\mathbf{G}, \\mathbf{U}$' },
          { label: 'Use', value: 'Hardware verification, protocol safety, and liveness model checking.' },
        ],
        relatedChapter: '06',
      },
      {
        id: 'sys-int',
        name: 'Intuitionistic Logic (IPC/IQC)',
        group: 'Non-Classical',
        summary: 'Constructive logic equating truth with provability and rejecting unrestricted excluded middle.',
        fields: [
          { label: 'Models', value: 'Heyting algebras and monotonic Kripke trees.' },
          { label: 'Bridge', value: 'Matches simply typed and dependently typed lambda calculi (Curry–Howard).' },
        ],
        relatedChapter: '10',
      },
      {
        id: 'sys-lin',
        name: 'Linear Logic',
        group: 'Non-Classical',
        summary: 'Substructural logic dropping weakening and contraction to track consumable resources.',
        fields: [
          { label: 'Connectives', value: 'Multiplicative ($\\otimes, \\multimap$), additive ($\\&, \\oplus$), exponential ($!$)' },
          { label: 'Use', value: 'Affine/ownership type systems, concurrency protocols, quantum state tracking.' },
        ],
        relatedChapter: '10',
      },
    ],
  },
];

export const LOGIC_CATALOGS: ReferenceCatalog[] = BASE_LOGIC_CATALOGS.map((cat) => {
  if (cat.id === 'rules') {
    return { ...cat, entries: [...cat.entries, ...LOGIC_EXTRA_RULES] };
  }
  if (cat.id === 'paradoxes') {
    return { ...cat, entries: [...cat.entries, ...LOGIC_EXTRA_PARADOXES] };
  }
  if (cat.id === 'systems') {
    return { ...cat, entries: [...cat.entries, ...LOGIC_EXTRA_SYSTEMS] };
  }
  return cat;
});

