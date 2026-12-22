import type { Chapter } from '../types';

export const CS_CHAPTERS_PART_1: Chapter[] = [
  {
    id: 'cs-01',
    number: '01',
    slug: 'information-representation',
    part: 'Theory & Computation',
    domain: 'Foundations',
    title: 'Information, Bits & Boolean Logic',
    subtitle: 'How physical voltages encode numbers, text, truth values, and error-resilient messages.',
    summary: 'Binary, two’s complement, IEEE 754 floating point, UTF-8, Boolean algebra, universal gates, Shannon entropy, and Hamming error correction.',
    readTime: '8 min read',
    sections: [
      {
        id: 'representation',
        title: 'Encoding Numbers and Text in Binary',
        paragraphs: [
          'Digital computers operate on discrete two-state signals (bits) because wide voltage margins resist thermal noise and amplify cleanly across billions of transistors. Every higher abstraction—integers, floats, text, images, machine code—is strictly a convention assigning meaning to bit patterns.',
          'Signed integers almost universally use two’s complement: the top bit carries negative weight (−2ⁿ⁻¹), unifying addition and subtraction inside the same adder circuit and eliminating duplicate representations of zero. Real numbers use IEEE 754 floating point (sign, biased exponent, normalized significand), trading uniform precision for vast dynamic range—which is why 0.1 + 0.2 deviates slightly from 0.3 in base-2 arithmetic. Text uses Unicode code points encoded predominantly in UTF-8, a self-synchronizing variable-width scheme preserving ASCII backward compatibility.'
        ],
        keyPoints: [
          { term: 'Integer Overflow', detail: 'Unsigned overflow wraps modulo 2ⁿ; signed overflow wraps in hardware two’s complement (Java/Rust wrapping ops) but is undefined behavior in C/C++, letting optimizers remove checks.' },
          { term: 'Catastrophic Cancellation', detail: 'Subtracting two nearly equal floating-point numbers discards leading matching digits and amplifies relative rounding error.' },
          { term: 'Endianness', detail: 'Big-endian stores the most significant byte first (standard in network headers); little-endian stores the least significant byte first (dominant on x86/ARM CPUs).' },
        ]
      },
      {
        id: 'boolean-gates',
        title: 'Boolean Algebra and Combinational Logic',
        paragraphs: [
          'Claude Shannon demonstrated in 1937 that switching relays implement George Boole’s two-valued algebra—turning logical propositions directly into hardware circuits. Both NAND and NOR are functionally complete: any arbitrary Boolean truth table can be synthesized using copies of just one gate type.',
          'Combining gates yields combinational circuits without memory (add/shift ALUs, multiplexers, decoders). Adding feedback loops creates sequential memory elements (SR latches, D flip-flops) synchronized to a clock edge—bridging pure algebra to stateful machines.'
        ],
        comparison: {
          heading: 'Core Representations and Trade-Offs',
          columns: ['Representation', 'Bit Layout', 'Key Constraint'],
          rows: [
            ['Two’s Complement (n-bit)', 'MSB weighted −2ⁿ⁻¹, remaining bits positive', 'Range [−2ⁿ⁻¹, 2ⁿ⁻¹ − 1]; asymmetric by 1'],
            ['IEEE 754 Float64', '1 sign · 11 exponent · 52 significand', '53 bits precision (~15–17 decimal digits); NaN/±∞'],
            ['UTF-8 Text', '1 to 4 bytes with leading-bit length prefix', 'ASCII stays 1 byte; self-synchronizing byte boundaries'],
            ['Hamming(7,4) Code', '4 data bits + 3 overlapping parity bits', 'Detects 2-bit errors, corrects any single-bit flip'],
          ],
        }
      },
      {
        id: 'entropy-coding',
        title: 'Shannon Entropy and Error Control',
        paragraphs: [
          'Claude Shannon quantified information content via entropy H(X) = −∑ p(x) log₂ p(x): the average minimum bits required to encode an outcome drawn from distribution X. Redundant predictable streams compress sharply (lossless via Huffman or arithmetic coding; LZ77 dictionary matching); noisy channels require structured redundancy—parity checks, CRCs for burst error detection, and Reed–Solomon or LDPC codes for active error correction. Algorithmic information theory (Kolmogorov complexity) measures an object’s intrinsic randomness by the length of the shortest program generating it.'
        ],
        principle: {
          label: 'Channel Capacity Limit',
          statement: 'For a bandlimited channel with additive white Gaussian noise, the Shannon–Hartley theorem proves arbitrarily reliable communication is possible below capacity $$C = B \\log_2(1 + \\mathrm{SNR})$$ and impossible above it regardless of clever coding.',
        }
      }
    ],
    thinkers: [
      { name: 'George Boole', years: '1815–1864', contribution: 'Algebraized deductive logic into binary operators (AND, OR, NOT) later realized in silicon.' },
      { name: 'Claude Shannon', years: '1916–2001', contribution: 'Founded digital circuit design and information theory, defining entropy and channel capacity.' },
      { name: 'Richard Hamming', years: '1915–1998', contribution: 'Invented self-correcting codes enabling reliable computation and storage across noisy media.' }
    ],
    coreTerms: ['Two’s Complement', 'IEEE 754', 'UTF-8', 'NAND Completeness', 'Shannon Entropy', 'Hamming Distance'],
    takeaways: [
      'Bits have no intrinsic meaning—interpretation conventions separate integers, floats, text, and instructions.',
      'Floating-point arithmetic represents binary approximations, never exact decimal fractions.',
      'Adding carefully structured redundancy turns unreliable physical media into trustworthy digital channels.'
    ]
  },
  {
    id: 'cs-02',
    number: '02',
    slug: 'automata-formal-languages',
    part: 'Theory & Computation',
    domain: 'Automata',
    title: 'Automata & Formal Languages',
    subtitle: 'Abstract machines of escalating memory and the exact languages each class can recognize.',
    summary: 'DFAs/NFAs, regular expressions, pumping lemma, context-free grammars, pushdown automata, and the Chomsky hierarchy.',
    readTime: '7 min read',
    sections: [
      {
        id: 'finite-automata',
        title: 'Finite Automata and Regular Languages',
        paragraphs: [
          'A deterministic finite automaton (DFA) processes input one symbol at a time across a fixed finite set of states, reading no backward steps and storing zero auxiliary memory beyond its current state. Remarkably, nondeterministic finite automata (NFAs)—which conceptually branch across multiple paths or follow empty ε-transitions—recognize the exact same class of regular languages, convertible to DFAs via subset construction (at worst exponentially larger in state count).',
          'Kleene’s theorem proves regular expressions correspond precisely to finite automata. That equivalence guarantees linear-time scanning O(n) in lexers, protocol filters, and safe regex engines—whereas modern backtracking regex extensions (backreferences) exit the regular class and expose exponential worst-case ReDoS vulnerability.'
        ],
        keyPoints: [
          { term: 'Pumping Lemma', detail: 'Because a finite machine must eventually revisit states on sufficiently long inputs, any language requiring unbounded exact counting—such as balanced parentheses aⁿbⁿ—cannot be regular.' },
          { term: 'DFA Minimization', detail: 'Every regular language has a unique smallest DFA (Myhill–Nerode theorem), computed efficiently by merging indistinguishable state equivalence classes.' },
        ]
      },
      {
        id: 'chomsky-hierarchy',
        title: 'The Chomsky Hierarchy of Expressive Power',
        paragraphs: [
          'Adding structured memory transforms what syntax a machine can parse. Context-free grammars (CFGs) pair cleanly with pushdown automata holding one unbounded LIFO stack—enough to match arbitrarily nested expressions and programming-language syntax, yet insufficient to enforce cross-cutting constraints like matching three equal blocks aⁿbⁿcⁿ or checking variable declaration before use.'
        ],
        comparison: {
          heading: 'Chomsky Hierarchy of Formal Languages',
          columns: ['Language Class', 'Recognizing Automaton', 'Representative Example'],
          rows: [
            ['Regular (Type 3)', 'Finite Automaton (DFA / NFA)', 'Identifiers, literals, lexical tokens'],
            ['Context-Free (Type 2)', 'Pushdown Automaton (1 Stack)', 'Balanced parentheses, nested JSON & AST syntax'],
            ['Context-Sensitive (Type 1)', 'Linear-Bounded Automaton (LBA)', 'aⁿbⁿcⁿ; equal-length correlated structures'],
            ['Recursively Enumerable (Type 0)', 'Unrestricted Turing Machine', 'Any haltingly recognizable computation'],
          ],
        }
      },
      {
        id: 'ambiguity-parsing',
        title: 'Ambiguity and Grammar Engineering',
        paragraphs: [
          'A grammar is ambiguous if a single valid string admits multiple distinct parse trees (the classic "dangling else" or unprecedenced 1 + 2 × 3). Because parse structure drives evaluation order, language designers rewrite grammars with explicit precedence tiers or disambiguating rules before generating deterministic LL or LR parsers.'
        ]
      }
    ],
    thinkers: [
      { name: 'Stephen Kleene', years: '1909–1994', contribution: 'Introduced regular expressions and proved equivalence with finite state machines.' },
      { name: 'Noam Chomsky', years: '1928–', contribution: 'Classified formal grammars into the nested four-tier hierarchy connecting linguistics and compilers.' },
      { name: 'Michael Rabin & Dana Scott', years: '1931– / 1932–', contribution: 'Formalized nondeterministic finite automata and subset equivalence (Turing Award 1976).' }
    ],
    coreTerms: ['DFA / NFA', 'Subset Construction', 'Pumping Lemma', 'Context-Free Grammar', 'Pushdown Automaton', 'Ambiguity'],
    takeaways: [
      'A machine’s memory structure dictates exactly which patterns it can recognize.',
      'True regular expressions scan in guaranteed linear time; backtracking extensions forfeit that guarantee.',
      'Balanced nesting requires at least a stack, lifting syntax from regular to context-free.'
    ]
  },
  {
    id: 'cs-03',
    number: '03',
    slug: 'computability-decidability',
    part: 'Theory & Computation',
    domain: 'Computability',
    title: 'Computability & Decidability',
    subtitle: 'What algorithms can ever solve in principle—regardless of infinite time, memory, or speed.',
    summary: 'Turing machines, Universal TM, Church–Turing thesis, diagonalization, the Halting Problem, reductions, and Rice’s theorem.',
    readTime: '7 min read',
    sections: [
      {
        id: 'turing-machine',
        title: 'Turing Machines and Universality',
        paragraphs: [
          'In 1936, Alan Turing stripped computation to minimal parts: a finite control table, an unbounded linear tape of cells, and a read/write head moving left or right. The profound breakthrough was the Universal Turing Machine (UTM)—treating a program’s description as data sitting on the exact same tape as its inputs. Every stored-program computer descending from von Neumann physically realizes that insight.'
        ],
        principle: {
          label: 'Church–Turing Thesis',
          statement: 'Every effectively computable procedure definable by any intuitive rule set—lambda calculus, recursive functions, cellular automata, modern GPUs—can be simulated by a Turing machine. It is a thesis about physical/mathematical computability, not a formal theorem.',
        }
      },
      {
        id: 'halting-diagonalization',
        title: 'The Halting Problem and Diagonalization',
        paragraphs: [
          'Can a program inspect any arbitrary program P and input x and always declare correctly whether P(x) terminates or loops forever? By self-referential diagonalization, Turing proved no such decider H can exist: construct a paradoxical program D(M) that runs H(M, M) and deliberately loops if H predicts "halts," or halts immediately if H predicts "loops." Feeding D its own code forces a direct logical contradiction.',
          'Crucially, the Halting Problem is recognizable (semi-decidable): a simulator can confirm "halts" whenever P actually terminates, yet can never guarantee "loops forever" in finite time.'
        ],
        comparison: {
          heading: 'Decidability Categories',
          columns: ['Category', 'Machine Behavior', 'Example'],
          rows: [
            ['Decidable (Recursive)', 'Always halts and answers Yes or No', 'Does a DFA accept string w? Graph connectivity'],
            ['Recognizable (RE)', 'Halts with Yes on members; may loop on non-members', 'Halting Problem; valid first-order logic proofs'],
            ['Co-Recognizable', 'Halts with No on non-members; may loop on members', 'Complement of Halting Problem'],
            ['Neither RE nor co-RE', 'Cannot reliably confirm membership or exclusion', 'Program equivalence; total Turing machine check'],
          ],
        }
      },
      {
        id: 'rices-theorem',
        title: 'Rice’s Theorem and Static Analysis Limits',
        paragraphs: [
          'Rice’s theorem generalizes undecidability dramatically: every non-trivial semantic property of a program’s runtime input–output behavior (will it ever divide by zero, leak a secret, return true on all inputs, or match another program?) is strictly undecidable in general. That is why real compilers and static analyzers must approximate conservatively—accepting either occasional false warnings or missed bugs.'
        ]
      }
    ],
    thinkers: [
      { name: 'Alan Turing', years: '1912–1954', contribution: 'Defined the Turing machine, universal computation, and proved the undecidability of the Halting Problem.' },
      { name: 'Alonzo Church', years: '1903–1995', contribution: 'Invented lambda calculus and independently proved undecidability of first-order logic.' },
      { name: 'Henry Gordon Rice', years: '1920–2003', contribution: 'Proved that all non-trivial semantic properties of computable functions are undecidable.' }
    ],
    coreTerms: ['Universal Turing Machine', 'Church–Turing Thesis', 'Halting Problem', 'Diagonalization', 'Reduction', 'Rice’s Theorem'],
    takeaways: [
      'Code is data—one universal machine can simulate every other machine given its description.',
      'Some precisely defined problems have zero possible algorithmic solution, independent of hardware speed.',
      'Static analyzers trade exact completeness against false positives because of Rice’s theorem.'
    ]
  },
  {
    id: 'cs-04',
    number: '04',
    slug: 'computational-complexity',
    part: 'Theory & Computation',
    domain: 'Complexity',
    title: 'Computational Complexity',
    subtitle: 'Measuring the intrinsic time and memory scaling separating tractable computation from combinatorial explosion.',
    summary: 'Asymptotic notation, P vs. NP, polynomial reductions, NP-completeness, Cook–Levin theorem, PSPACE, BPP, and coping with hardness.',
    readTime: '8 min read',
    relatedModel: 'big-o',
    sections: [
      {
        id: 'asymptotics',
        title: 'Asymptotic Growth and Complexity Classes',
        paragraphs: [
          'Absolute runtimes depend on clock speed and language overhead, so complexity theory measures how resource requirements scale with input size n. Big-O denotes an asymptotic upper bound, Ω a lower bound, and Θ a tight bound—abstracting away constant factors while preserving dominant growth (though real systems still care deeply about cache constants at small n).'
        ],
        comparison: {
          heading: 'Core Complexity Classes',
          columns: ['Class', 'Intuition / Resource Bound', 'Representative Problem'],
          rows: [
            ['P', 'Decidable in deterministic polynomial time O(nᵏ)', 'Sorting, shortest paths, linear programming'],
            ['NP', 'Candidate certificates verifiable in polynomial time', 'SAT, graph 3-coloring, traveling salesman decision'],
            ['NP-Complete', 'In NP and at least as hard as every problem in NP', '3-SAT, CLIQUE, Vertex Cover, Subset Sum'],
            ['co-NP', 'No-instances have polynomial-time verifiable certificates', 'TAUTOLOGY, UNSAT'],
            ['#P', 'Counting the number of accepting solutions to NP problems', '#SAT, matrix permanent'],
            ['PSPACE', 'Solvable in polynomial memory (time may be exponential)', 'Quantified Boolean Formulas (QBF), generalized chess'],
            ['BPP', 'Polynomial-time randomized with bounded error probability', 'Polynomial identity testing (in coRP ⊆ BPP)'],
          ],
        }
      },
      {
        id: 'p-vs-np',
        title: 'P vs. NP, Reductions, and Cook–Levin',
        paragraphs: [
          'The central open question in theoretical computer science asks whether P = NP: if a proposed solution can be checked quickly, can it always be found quickly? Stephen Cook and Leonid Levin proved in 1971 that Boolean Satisfiability (SAT) is NP-complete—every problem in NP converts into SAT in polynomial time. Richard Karp then showed 21 diverse combinatorial puzzles reduce from SAT, proving that solving any single NP-complete task efficiently solves all of them at once.',
          'Crucially, strong consensus favors P ≠ NP, yet proving separation defeats simple diagonalization (relativization), natural proofs, and algebrization barriers.'
        ]
      },
      {
        id: 'coping-hardness',
        title: 'Practical Ways to Handle NP-Hardness',
        paragraphs: [
          'NP-completeness describes worst-case instances, not inevitable defeat. Engineers solve large industrial instances routinely using four pragmatic strategies: approximation algorithms with provable ratios (e.g., 2× metric TSP), fixed-parameter tractability (exploiting small structural widths), heuristics/local search, and modern CDCL SAT/SMT solvers handling millions of variables.'
        ]
      }
    ],
    thinkers: [
      { name: 'Stephen Cook & Leonid Levin', years: '1939– / 1948–', contribution: 'Independently proved Boolean satisfiability (SAT) is NP-complete (1971).' },
      { name: 'Richard Karp', years: '1935–', contribution: 'Reduced 21 classic combinatorial problems to SAT, demonstrating the ubiquity of NP-completeness.' },
      { name: 'Donald Knuth', years: '1938–', contribution: 'Standardized asymptotic analysis and rigorous algorithmic analysis in The Art of Computer Programming.' }
    ],
    coreTerms: ['Big-O / Ω / Θ', 'P vs. NP', 'Polynomial Reduction', 'NP-Completeness', 'Cook–Levin Theorem', 'Approximation Ratio'],
    takeaways: [
      'Polynomial scaling remains feasible as inputs grow; exponential growth hits hard physical walls fast.',
      'Checking is believed fundamentally easier than searching, though P ≠ NP remains unproven.',
      'Use the interactive Big-O Growth model to feel asymptotic divergence directly.'
    ]
  },
  {
    id: 'cs-05',
    number: '05',
    slug: 'logic-types-verification',
    part: 'Theory & Computation',
    domain: 'Logic & Types',
    title: 'Logic, Proofs & Type Theory',
    subtitle: 'How static types, mathematical induction, and automated provers eliminate entire classes of software defects.',
    summary: 'Loop invariants, structural induction, lambda calculus, Curry–Howard correspondence, Hindley–Milner inference, and formal verification.',
    readTime: '7 min read',
    sections: [
      {
        id: 'correctness-proofs',
        title: 'Invariants and Correctness Proofs',
        paragraphs: [
          'Testing reveals the presence of bugs, never their absence. Formal reasoning proves correctness for all valid inputs via induction: loop invariants establish a property holding before iteration 0, preserved across every step, and guaranteeing the target postcondition upon termination (combined with a strictly decreasing variant proving termination).'
        ]
      },
      {
        id: 'curry-howard',
        title: 'Lambda Calculus and Curry–Howard Correspondence',
        paragraphs: [
          'Alonzo Church’s untyped lambda calculus represents all computation using just three constructs: variables, anonymous functions (abstraction), and application. Adding static types forbids nonsensical compositions before code ever executes.',
          'The Curry–Howard correspondence uncovers a remarkable structural isomorphism: logical propositions are types, mathematical proofs are well-typed programs, and proof simplification is evaluation. Implication A → B corresponds literally to a function accepting A and producing B; conjunction A ∧ B is a pair; disjunction A ∨ B is a tagged union (sum type).'
        ],
        comparison: {
          heading: 'Curry–Howard Propositions-as-Types Mapping',
          columns: ['Logic', 'Type System', 'Meaning in Code'],
          rows: [
            ['Implication (A → B)', 'Function type A -> B', 'Transforms an A into a B'],
            ['Conjunction (A ∧ B)', 'Product type (A, B) / struct', 'Holds both A and B simultaneously'],
            ['Disjunction (A ∨ B)', 'Sum type Either<A, B> / enum', 'Tagged union holding A or B'],
            ['False (⊥)', 'Empty / Never type', 'Uninhabited type marking unreachable code'],
          ],
        }
      },
      {
        id: 'inference-verification',
        title: 'Type Inference and Automated Verification',
        paragraphs: [
          'Hindley–Milner type inference (powering ML, OCaml, and Haskell) computes the most general principal type automatically via unification—delivering strong static guarantees with minimal annotations. Beyond types, model checking explores finite state transitions exhaustively for concurrency deadlocks (e.g., TLA+), while proof assistants (Lean, Coq/Rocq) verify critical OS kernels (seL4) and cryptographic primitives mathematically.'
        ],
        keyPoints: [
          { term: 'Type Soundness ("Well-Typed Programs Cannot Go Wrong")', detail: 'Combines progress (well-typed terms never get stuck) and preservation (evaluation steps maintain types). Soundness forbids runtime type errors, while Rice’s theorem guarantees every decidable static checker stays incomplete—rejecting some harmless programs.' },
          { term: 'Dependent Types', detail: 'Allow types to depend on runtime values (e.g., Vec<T, n> encoding exact length), turning invariants like bounds-check elimination directly into compile-time proofs.' },
        ]
      }
    ],
    thinkers: [
      { name: 'Haskell Curry & William Howard', years: '1900–1982 / 1926–', contribution: 'Articulated the direct correspondence linking intuitionistic logic proofs to typed lambda terms.' },
      { name: 'Robin Milner', years: '1934–2010', contribution: 'Created ML, Hindley–Milner type inference, and foundational concurrency calculi.' },
      { name: 'Tony Hoare', years: '1934–', contribution: 'Developed Hoare logic (preconditions/postconditions) and Quicksort; cautioned against null references.' }
    ],
    coreTerms: ['Loop Invariant', 'Lambda Calculus', 'Curry–Howard', 'Sum & Product Types', 'Hindley–Milner', 'Model Checking'],
    takeaways: [
      'A well-designed type system makes illegal runtime states unrepresentable at compile time.',
      'Algebraic data types mirror logical conjunction and disjunction directly.',
      'Formal methods are pragmatic for critical invariants where rare failures cost catastrophically.'
    ]
  },
  {
    id: 'cs-06',
    number: '23',
    slug: 'quantum-computing',
    part: 'Intelligence, Security & Interaction',
    domain: 'Quantum',
    title: 'Quantum Computing Foundations',
    subtitle: 'Exploiting superposition, interference, and entanglement—and separating proven speedups from hype.',
    summary: 'Qubits, unitary evolution, Born rule, entanglement, Grover & Shor algorithms, BQP vs. NP, decoherence, and quantum error correction.',
    readTime: '7 min read',
    sections: [
      {
        id: 'qubits-interference',
        title: 'Qubits, Unitary Gates, and Interference',
        paragraphs: [
          'A classical bit sits cleanly at 0 or 1. A qubit resides in a normalized complex vector $|\\psi\\rangle = \\alpha|0\\rangle + \\beta|1\\rangle$ where $|\\alpha|^2 + |\\beta|^2 = 1$. Measurement collapses this state probabilistically according to Born’s rule—yielding 0 with probability $|\\alpha|^2$ and $1$ with probability $|\\beta|^2$. Crucially, quantum computing does not achieve speedups merely by "trying all answers in parallel": extracting any answer collapses the register to a single sample.',
          'Real quantum advantage comes from interference. Complex probability amplitudes can cancel wrong paths destructively while reinforcing correct paths constructively before final measurement. All closed quantum operations must be reversible unitary matrices, preserving total probability norm.'
        ]
      },
      {
        id: 'algorithms-limits',
        title: 'Major Algorithms and Complexity Boundaries',
        paragraphs: [
          'Across n entangled qubits, the state space expands to 2ⁿ complex amplitudes—driving intractable classical simulation. Yet quantum circuits grant exponential speedup only for structured problems exposing global periodicity or linear algebraic symmetry.'
        ],
        comparison: {
          heading: 'Proven Quantum Algorithmic Speedups',
          columns: ['Algorithm', 'Speedup vs. Classical', 'Core Impact'],
          rows: [
            ['Shor’s Algorithm (1994)', 'Exponential (period finding via QFT)', 'Breaks RSA, Diffie–Hellman, and elliptic-curve crypto'],
            ['Grover’s Algorithm (1996)', 'Quadratic $O(\\sqrt{N})$ vs. $O(N)$', 'Unstructured search; halves symmetric key strength'],
            ['Quantum Simulation', 'Exponential for local Hamiltonians', 'Modeling molecular chemistry & material catalysts'],
          ],
        },
        principle: {
          label: 'Complexity Reality',
          statement: 'BQP (bounded-error quantum polynomial time) is NOT known to contain NP-complete problems. Quantum computers accelerate structured factoring and physics simulation—not brute-force solutions to arbitrary NP-hard puzzles.',
        }
      },
      {
        id: 'error-correction',
        title: 'Decoherence and Fault Tolerance',
        paragraphs: [
          'Unwanted interaction with the environment destroys phase coherence (decoherence), injecting continuous errors far noisier than silicon transistors. Because the no-cloning theorem forbids copying an unknown qubit state, quantum error correction (e.g., surface codes) spreads one logical qubit redundantly across hundreds to thousands of entangled physical qubits—measuring parity syndromes without collapsing the encoded data.'
        ]
      }
    ],
    thinkers: [
      { name: 'Richard Feynman', years: '1918–1988', contribution: 'Proposed simulating quantum physics directly on controllable quantum hardware (1982).' },
      { name: 'Peter Shor', years: '1959–', contribution: 'Discovered polynomial-time quantum integer factoring and early quantum error-correcting codes.' },
      { name: 'Lov Grover', years: '1961–', contribution: 'Proved quadratic quantum speedup for unstructured database search via amplitude amplification.' }
    ],
    coreTerms: ['Qubit', 'Superposition', 'Entanglement', 'Interference', 'No-Cloning Theorem', 'BQP'],
    takeaways: [
      'Quantum speedup stems from engineered amplitude interference, not magical parallel readout.',
      'Shor threatens public-key cryptography; Grover merely nudges symmetric keys to double bit length.',
      'Scaling fault-tolerant logical qubits past decoherence remains the central engineering challenge.'
    ]
  }
];
