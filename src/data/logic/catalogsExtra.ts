import type { CatalogEntry } from '../types';

export const LOGIC_EXTRA_RULES: CatalogEntry[] = [
  {
    id: 'shannon-expansion',
    name: 'Shannon Expansion',
    group: 'Equivalence',
    summary: 'Splits any Boolean function cleanly into positive and negative cofactors along one variable.',
    fields: [
      { label: 'Schema', value: '$f(x,\\vec{y}) \\equiv (x \\land f(1,\\vec{y})) \\lor (\\neg x \\land f(0,\\vec{y}))$' },
      { label: 'Role', value: 'Foundation of binary decision diagrams (ROBDDs) and multiplexer synthesis.' },
      { label: 'Hardware', value: 'Maps directly onto 2-to-1 hardware MUX cells.' },
    ],
    relatedChapter: '13',
  },
  {
    id: 'consensus-thm',
    name: 'Consensus Theorem',
    group: 'Equivalence',
    summary: 'Eliminates redundant consensus terms from sums of products (dual of resolution).',
    fields: [
      { label: 'Schema', value: '$xy \\lor \\neg x z \\lor yz \\equiv xy \\lor \\neg x z$' },
      { label: 'Caveat', value: 'Retaining the redundant term $yz$ eliminates static-1 glitch hazards in async circuits.' },
    ],
    relatedChapter: '13',
  },
  {
    id: 'leibniz-identity',
    name: 'Leibniz’s Law (Indiscernibility)',
    group: 'Quantifier & Modal',
    summary: 'Defines identity as sharing every expressible property in higher-order logic.',
    fields: [
      { label: 'Schema', value: '$x = y \\iff \\forall P\\,(P(x) \\leftrightarrow P(y))$' },
      { label: 'Note', value: 'Substitutivity of identicals fails inside opaque intensional/epistemic contexts.' },
    ],
    relatedChapter: '14',
  },
  {
    id: 'beta-reduction',
    name: 'β-Reduction & α-Conversion',
    group: 'Equivalence',
    summary: 'Core computation rule substituting argument terms into anonymous lambda abstractions.',
    fields: [
      { label: 'Schema', value: '$(\\lambda x.\\,M)\\,N \\to_\\beta M[x := N]$ (capture-avoiding)' },
      { label: 'Guarantee', value: 'Church–Rosser confluence guarantees unique normal forms when they exist.' },
    ],
    relatedChapter: '16',
  },
  {
    id: 'unit-propagation',
    name: 'Unit Propagation',
    group: 'Propositional',
    summary: 'Deterministic CNF simplification forcing any single-literal remaining clause true.',
    fields: [
      { label: 'Schema', value: '$(l),\\; (\\neg l \\lor C) \\;\\vdash\\; (C)$' },
      { label: 'Role', value: 'Accounts for the vast majority of runtime inside CDCL SAT solvers.' },
    ],
    relatedChapter: '17',
  },
  {
    id: 'pure-literal',
    name: 'Pure Literal Elimination',
    group: 'Propositional',
    summary: 'Sets variables occurring in only one polarity globally without losing satisfiability.',
    fields: [
      { label: 'Condition', value: 'If $x$ appears only positively across all clauses, set $x = 1$.' },
      { label: 'Property', value: 'Equisatisfiability-preserving (may discard some models).' },
    ],
    relatedChapter: '17',
  },
  {
    id: 'deontic-d',
    name: 'Deontic Axiom D',
    group: 'Quantifier & Modal',
    summary: 'Guarantees moral consistency by forbidding simultaneous obligation and prohibition.',
    fields: [
      { label: 'Schema', value: '$Op \\to Pp \\;\\;(\\equiv \\neg(Op \\land O\\neg p))$' },
      { label: 'Frame Rule', value: 'Corresponds to serial Kripke frames ($\\forall w \\exists v\\, wRv$).' },
    ],
    relatedChapter: '22',
  },
  {
    id: 'cut-rule',
    name: 'Cut Rule',
    group: 'Propositional',
    summary: 'Chains a proved lemma directly into a subsequent sequent derivation.',
    fields: [
      { label: 'Schema', value: '$\\Gamma \\vdash \\Delta, \\varphi$ and $\\varphi, \\Pi \\vdash \\Sigma \\;\\implies\\; \\Gamma, \\Pi \\vdash \\Delta, \\Sigma$' },
      { label: 'Hauptsatz', value: 'Eliminable in LK/LJ (Gentzen), though cut-free proofs may grow hyper-exponentially.' },
    ],
    relatedChapter: '04',
  },
  {
    id: 'contraction-weakening',
    name: 'Weakening & Contraction',
    group: 'Propositional',
    summary: 'Structural rules letting proofs ignore unused premises or duplicate existing premises.',
    fields: [
      { label: 'Role', value: 'Dropping both creates linear logic; dropping contraction creates affine logic.' },
      { label: 'CS Link', value: 'Maps directly to Rust ownership/borrowing and non-duplicable quantum qubits.' },
    ],
    relatedChapter: '10',
  },
  {
    id: 'barcan-formula',
    name: 'Barcan Formula',
    group: 'Quantifier & Modal',
    summary: 'Interchanges universal quantification and necessity across variable vs. constant domains.',
    fields: [
      { label: 'Schema', value: '$\\forall x\\,\\square P(x) \\to \\square \\forall x\\, P(x)$' },
      { label: 'Semantics', value: 'Valid iff the domain does not expand along accessibility arrows.' },
    ],
    relatedChapter: '06',
  },
  {
    id: 'transfinite-ind',
    name: 'Transfinite Induction',
    group: 'Quantifier & Modal',
    summary: 'Extends ordinary induction seamlessly across limit ordinals using well-ordering.',
    fields: [
      { label: 'Schema', value: '$\\forall \\alpha\\, ((\\forall \\beta < \\alpha\\, P(\\beta)) \\to P(\\alpha)) \\;\\vdash\\; \\forall \\alpha\\, P(\\alpha)$' },
      { label: 'Key Use', value: 'Gentzen’s consistency proof for Peano Arithmetic via $\\varepsilon_0$.' },
    ],
    relatedChapter: '19',
  },
  {
    id: 'levi-identity',
    name: 'Levi Identity (AGM Revision)',
    group: 'Equivalence',
    summary: 'Defines rational belief revision as minimal contraction followed by expansion.',
    fields: [
      { label: 'Schema', value: '$K * \\varphi \\equiv (K \\div \\neg\\varphi) + \\varphi$' },
      { label: 'Purpose', value: 'Absorbs contradictory new facts without triggering classical explosion.' },
    ],
    relatedChapter: '23',
  },
  {
    id: 'dung-defense',
    name: 'Argument Defense (Dung)',
    group: 'Propositional',
    summary: 'Defines when a set of arguments shields a claim against every incoming attack.',
    fields: [
      { label: 'Schema', value: '$\\forall b\\,(b \\to a \\implies \\exists c \\in S,\\, c \\to b)$' },
      { label: 'Semantics', value: 'Underpins grounded, complete, preferred, and stable extensions.' },
    ],
    relatedChapter: '24',
  },
  {
    id: 'double-negation',
    name: 'Double-Negation Elimination',
    group: 'Equivalence',
    summary: 'Derives $p$ from $\\neg\\neg p$; accepted classically and rejected constructively.',
    fields: [
      { label: 'Schema', value: '$\\neg\\neg p \\;\\vdash\\; p$' },
      { label: 'Equivalence', value: 'Over intuitionistic logic, equivalent to Law of Excluded Middle and Peirce’s Law.' },
    ],
    relatedChapter: '10',
  },
];

export const LOGIC_EXTRA_PARADOXES: CatalogEntry[] = [
  {
    id: 'chisholm-paradox',
    name: 'Chisholm’s Paradox',
    group: 'Paradox',
    summary: 'Contrary-to-duty obligations generate a formal contradiction in Standard Deontic Logic (KD).',
    fields: [
      { label: 'Core Conflict', value: 'Four intuitive moral norms about an obligation plus its violation yield $Ot \\land O\\neg t$.' },
      { label: 'Resolution', value: 'Dyadic conditional-obligation logics ranking ideal vs. sub-ideal worlds.' },
    ],
    relatedChapter: '22',
  },
  {
    id: 'ross-paradox',
    name: 'Ross’s Paradox',
    group: 'Paradox',
    summary: 'In SDL, "you ought to mail the letter" entails "you ought to mail the letter or burn it."',
    fields: [
      { label: 'Schema', value: '$Om \\;\\vdash\\; O(m \\lor b)$' },
      { label: 'Cause', value: 'Modal monotonicity conflicts with everyday free-choice permission pragmatics.' },
    ],
    relatedChapter: '22',
  },
  {
    id: 'moore-paradox',
    name: 'Moore’s Paradox',
    group: 'Paradox',
    summary: 'Sentences like "$p$ is true, yet I don’t believe it" are logically consistent yet pragmatically absurd.',
    fields: [
      { label: 'Form', value: '$p \\land \\neg K p$' },
      { label: 'DEL Twist', value: 'Truthfully publicly announcing it instantly makes the announced sentence false.' },
    ],
    relatedChapter: '23',
  },
  {
    id: 'grue-paradox',
    name: 'Goodman’s Grue Paradox',
    group: 'Paradox',
    summary: 'Time-indexed predicates confirm incompatible future predictions from identical past evidence.',
    fields: [
      { label: 'Definition', value: 'Grue = green if observed before $t$, else blue.' },
      { label: 'Lesson', value: 'Induction depends on projectible natural predicates, not syntactic form alone.' },
    ],
    relatedChapter: '11',
  },
  {
    id: 'banach-tarski',
    name: 'Banach–Tarski Paradox',
    group: 'Paradox',
    summary: 'Using the Axiom of Choice, a solid 3D ball splits into 5 pieces reassembled into two identical balls.',
    fields: [
      { label: 'Cause', value: 'Non-measurable pieces constructed via AC and the free group $F_2 \\le \\mathrm{SO}(3)$.' },
      { label: 'Resolution', value: 'Refutes universal finite volume additivity—does not apply to physical atoms.' },
    ],
    relatedChapter: '07',
  },
  {
    id: 'burali-forti',
    name: 'Burali-Forti Paradox',
    group: 'Paradox',
    summary: 'The collection of all ordinals would itself have a strictly larger successor ordinal.',
    fields: [
      { label: 'Impact', value: 'Demonstrated that ordinals form a proper class, not a set inside ZFC.' },
      { label: 'Parallel', value: 'Companion to Cantor’s and Russell’s paradoxes of size.' },
    ],
    relatedChapter: '19',
  },
  {
    id: 'berry-paradox',
    name: 'Berry’s Paradox',
    group: 'Paradox',
    summary: '"The smallest integer not nameable in under sixty letters" names itself in fewer letters.',
    fields: [
      { label: 'Connection', value: 'Direct inspiration for Chaitin’s algorithmic incompressibility theorem.' },
      { label: 'Cause', value: 'Mixing object-level arithmetic with unrestricted metalanguage denotation.' },
    ],
    relatedChapter: '09',
  },
  {
    id: 'straw-man',
    name: 'Straw Man Fallacy',
    group: 'Informal Fallacy',
    summary: 'Refuting a distorted, weaker caricature of an opponent’s claim rather than their actual thesis.',
    fields: [
      { label: 'Antidote', value: 'Apply Principle of Charity / Steelmanning before raising counterarguments.' },
      { label: 'Pragma-Dialectics', value: 'Violates Rule 3 (faithful standpoint representation).' },
    ],
    relatedChapter: '24',
  },
  {
    id: 'ad-hominem',
    name: 'Ad Hominem (Genetic)',
    group: 'Informal Fallacy',
    summary: 'Dismissing an argument’s validity purely by attacking its speaker’s traits or origin.',
    fields: [
      { label: 'Nuance', value: 'Character *is* relevant when evaluating witness reliability or expert credibility.' },
      { label: 'Trap', value: 'Irrelevant when judging a self-contained mathematical or logical derivation.' },
    ],
    relatedChapter: '12',
  },
  {
    id: 'composition-division',
    name: 'Fallacy of Composition / Division',
    group: 'Informal Fallacy',
    summary: 'Transferring a property from parts to the whole (or whole to parts) without justification.',
    fields: [
      { label: 'Counterexample', value: 'Every brick is light, yet the wall is heavy; each atom is invisible, yet the chair is visible.' },
      { label: 'Link', value: 'Emergence and non-additive statistical aggregations routinely block composition.' },
    ],
    relatedChapter: '12',
  },
  {
    id: 'survivorship-selection',
    name: 'Affirming a Disjunct',
    group: 'Formal Fallacy',
    summary: 'Mistaking inclusive OR ($\\lor$) for exclusive OR ($\\oplus$) to reject a true alternative.',
    fields: [
      { label: 'Schema', value: '$p \\lor q,\\; p \\;\\not\\vdash\\; \\neg q$' },
      { label: 'Fix', value: 'State exclusivity explicitly as $(p \\lor q) \\land \\neg(p \\land q)$.' },
    ],
    relatedChapter: '02',
  },
  {
    id: 'post-hoc',
    name: 'Post Hoc Ergo Propter Hoc',
    group: 'Informal Fallacy',
    summary: 'Inferring causation strictly from temporal sequence ($A$ preceded $B$).',
    fields: [
      { label: 'Missing Step', value: 'Ignores confounding common causes, coincidence, and reverse expectation effects.' },
      { label: 'Fix', value: 'Demand counterfactual evidence, randomization, or causal DAG identification.' },
    ],
    relatedChapter: '11',
  },
  {
    id: 'fallacy-fallacy',
    name: 'Fallacy Fallacy',
    group: 'Informal Fallacy',
    summary: 'Claiming a conclusion must be false purely because a flawed argument was given for it.',
    fields: [
      { label: 'Diagnosis', value: 'Confuses absence of proof with proof of negation ($\\not\\vdash p$ vs. $\\vdash \\neg p$).' },
      { label: 'Example', value: 'Correct mathematical facts are frequently backed initially by buggy drafts.' },
    ],
    relatedChapter: '12',
  },
  {
    id: 'quantifier-shift',
    name: 'Quantifier Shift Fallacy',
    group: 'Formal Fallacy',
    summary: 'Illegitimately swapping $\\forall x \\exists y\\, R(x, y)$ into $\\exists y \\forall x\\, R(x, y)$.',
    fields: [
      { label: 'Example', value: 'Everyone has a mother $\\not\\vdash$ one single mother bore everyone.' },
      { label: 'Analogue', value: 'Uniform vs. pointwise continuity/convergence in real analysis.' },
    ],
    relatedChapter: '03',
  },
];

export const LOGIC_EXTRA_SYSTEMS: CatalogEntry[] = [
  {
    id: 'sys-hol',
    name: 'Church’s Simple Type Theory (HOL)',
    group: 'Extended',
    summary: 'Stratified higher-order logic over base types $\\iota, o$ and function arrows $\\alpha \\to \\beta$.',
    fields: [
      { label: 'Properties', value: 'Prevents Russell’s paradox syntactically; categorical $\\mathbb{N}$ in full semantics.' },
      { label: 'Tools', value: 'Isabelle/HOL, HOL Light, HOL4.' },
    ],
    relatedChapter: '14',
  },
  {
    id: 'sys-cic',
    name: 'Calculus of Inductive Constructions',
    group: 'Extended',
    summary: 'Dependently typed constructive logic unifying propositions, proofs, and executable functions.',
    fields: [
      { label: 'Tools', value: 'Rocq (Coq) and Lean 4.' },
      { label: 'Feature', value: 'Small trusted kernel verifies arbitrarily complex tactic proofs.' },
    ],
    relatedChapter: '18',
  },
  {
    id: 'sys-pdl',
    name: 'Propositional Dynamic Logic (PDL)',
    group: 'Extended',
    summary: 'Modal logic indexing boxes and diamonds by regular programs $\\alpha$ for verification.',
    fields: [
      { label: 'Complexity', value: 'Decidable (EXPTIME-complete).' },
      { label: 'Link', value: 'Encodes Hoare partial-correctness triples $\\{P\\}S\\{Q\\}$ as $P \\to [S]Q$.' },
    ],
    relatedChapter: '22',
  },
  {
    id: 'sys-sdl',
    name: 'Standard Deontic Logic (KD)',
    group: 'Extended',
    summary: 'Normative modal logic formalizing obligation ($O$), permission ($P$), and prohibition ($F$).',
    fields: [
      { label: 'Axioms', value: 'K + Seriality D ($Op \\to Pp$); drops reflexive T.' },
      { label: 'Limits', value: 'Faces Ross’s and Chisholm’s contrary-to-duty paradoxes.' },
    ],
    relatedChapter: '22',
  },
  {
    id: 'sys-pal',
    name: 'Public Announcement Logic (PAL)',
    group: 'Extended',
    summary: 'Dynamic epistemic logic updating multi-agent Kripke models after truthful broadcasts.',
    fields: [
      { label: 'Operator', value: '$[!\\varphi]\\psi$: after truthful announcement $\\varphi$, $\\psi$ holds.' },
      { label: 'Surprise', value: 'Handles self-refuting Moore sentences and Muddy Children puzzles.' },
    ],
    relatedChapter: '23',
  },
  {
    id: 'sys-bl',
    name: 'Basic Fuzzy Logic (BL)',
    group: 'Non-Classical',
    summary: 'Continuous t-norm logic unifying Gödel, Product, and Łukasiewicz many-valued systems.',
    fields: [
      { label: 'Truth Values', value: 'Continuous unit interval $[0, 1]$.' },
      { label: 'Role', value: 'Separates vagueness degrees from epistemic probability.' },
    ],
    relatedChapter: '23',
  },
  {
    id: 'sys-lp',
    name: 'Priest’s Logic of Paradox (LP)',
    group: 'Non-Classical',
    summary: 'Three-valued paraconsistent logic allowing truth "gluts" (both true and false) without explosion.',
    fields: [
      { label: 'Values', value: '$\\{T, B, F\\}$ with designated $\\{T, B\\}$.' },
      { label: 'Cost', value: 'Modus ponens for material implication fails in raw LP.' },
    ],
    relatedChapter: '10',
  },
  {
    id: 'sys-rca0',
    name: 'Subsystem $\\mathrm{RCA}_0$',
    group: 'Classical',
    summary: 'Weak computable base theory of second-order arithmetic anchoring reverse mathematics.',
    fields: [
      { label: 'Strength', value: 'Proves IVT; calibrates $\\mathrm{WKL}_0, \\mathrm{ACA}_0, \\mathrm{ATR}_0, \\Pi^1_1\\text{-CA}_0$.' },
      { label: 'Use', value: 'Measures exact axiom fuel required by classical theorems.' },
    ],
    relatedChapter: '21',
  },
  {
    id: 'sys-hott',
    name: 'Homotopy Type Theory (HoTT)',
    group: 'Non-Classical',
    summary: 'Reads dependent types as topological spaces and equality proofs as continuous paths.',
    fields: [
      { label: 'Axiom', value: 'Univalence: $(A \\simeq B) \\simeq (A = B)$.' },
      { label: 'Variant', value: 'Cubical Type Theory restores constructive computation.' },
    ],
    relatedChapter: '18',
  },
  {
    id: 'sys-atl',
    name: 'Alternating-Time Temporal Logic',
    group: 'Extended',
    summary: 'Strategic modal logic asking whether a coalition guarantees a temporal outcome against adversaries.',
    fields: [
      { label: 'Operator', value: '$\\langle\\langle C \\rangle\\rangle \\mathbf{F}\\,\\varphi$' },
      { label: 'Domain', value: 'Multi-agent protocols, games, and autonomous safety synthesis.' },
    ],
    relatedChapter: '22',
  },
  {
    id: 'sys-agm',
    name: 'AGM Belief Revision',
    group: 'Non-Classical',
    summary: 'Axiomatic framework for minimal rational update of deductively closed belief sets.',
    fields: [
      { label: 'Operations', value: 'Expansion ($+$), Contraction ($\\div$), Revision ($*$).' },
      { label: 'Identity', value: 'Levi identity: $K * \\varphi = (K \\div \\neg\\varphi) + \\varphi$.' },
    ],
    relatedChapter: '23',
  },
  {
    id: 'sys-dung',
    name: 'Dung Argumentation Framework',
    group: 'Non-Classical',
    summary: 'Directed attack-graph formalism computing defeated and defensible stances under conflict.',
    fields: [
      { label: 'Semantics', value: 'Grounded, complete, preferred, and stable extensions.' },
      { label: 'Domain', value: 'Legal reasoning, defeasible AI, policy debate audits.' },
    ],
    relatedChapter: '24',
  },
];
