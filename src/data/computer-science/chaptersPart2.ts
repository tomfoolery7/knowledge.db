import type { Chapter } from '../types';

export const CS_CHAPTERS_PART_2: Chapter[] = [
  {
    id: 'cs-07',
    number: '06',
    slug: 'core-data-structures',
    part: 'Algorithms & Languages',
    domain: 'Data Structures',
    title: 'Core Data Structures',
    subtitle: 'Organizing memory layout to align hardware cache lines with algorithmic access patterns.',
    summary: 'Arrays vs. linked lists, hash tables, binary heaps, balanced search trees, B-trees, tries, and probabilistic structures.',
    readTime: '8 min read',
    relatedModel: 'hash-collision',
    sections: [
      {
        id: 'linear-cache',
        title: 'Contiguous Arrays vs. Pointer-Based Lists',
        paragraphs: [
          'Asymptotic Big-O hides a decisive physical truth: CPUs fetch memory in 64-byte cache lines. Contiguous dynamic arrays support O(1) indexed lookup, sequential prefetching, and amortized O(1) append (doubling capacity). Linked lists grant O(1) splice once positioned, yet scatter nodes across heap memory—triggering costly cache misses on traversal and extra pointer overhead per element.'
        ]
      },
      {
        id: 'associative-hierarchical',
        title: 'Hash Tables, Heaps, and Balanced Trees',
        paragraphs: [
          'Hash tables map arbitrary keys through a deterministic hash function into array buckets, delivering O(1) expected lookup, insert, and delete—provided the load factor α = n/m stays bounded via resizing and collisions resolve cleanly (separate chaining or open addressing such as linear probing / Robin Hood hashing). Poor or adversarial hash inputs degrade naive tables to O(n), motivating randomized keyed hashes (e.g., SipHash).',
          'When ordering matters, self-balancing binary search trees (AVL, Red–Black) maintain O(log n) height guaranteeing sorted iteration and range queries. On disks and SSDs where node seeks dominate, high-fanout B-trees / B+ trees pack hundreds of keys per page, shrinking multi-billion-row indexes to 3–4 disk reads.'
        ],
        comparison: {
          heading: 'Core Data Structure Guarantees',
          columns: ['Structure', 'Lookup / Insert', 'Primary Strength'],
          rows: [
            ['Dynamic Array', 'O(1) index / O(1)* append', 'Cache locality, contiguous iteration'],
            ['Hash Table', 'O(1) expected / O(n) worst', 'Unordered exact-key dictionary access'],
            ['Balanced BST (Red–Black)', 'O(log n) worst-case', 'Ordered keys, predecessor/successor, range scan'],
            ['Binary Heap', 'O(1) peek / O(log n) push-pop', 'Priority queue min/max extraction'],
            ['Bloom Filter', 'O(k) bit probes', 'Tiny probabilistic set membership (no false negatives)'],
          ],
        }
      },
      {
        id: 'specialized',
        title: 'Tries and Probabilistic Structures',
        paragraphs: [
          'Tries (prefix trees) index strings character by character so lookup scales with key length rather than dictionary size—enabling prefix autocomplete and IP longest-prefix routing. At massive scale, probabilistic structures trade tiny bounded error for dramatic memory savings: Bloom filters test set membership with zero false negatives, and HyperLogLog estimates cardinality of billions of unique items inside kilobytes.'
        ]
      }
    ],
    thinkers: [
      { name: 'Rudolf Bayer & Edward McCreight', years: '1939– / 1945–', contribution: 'Invented the B-tree (1970), anchoring virtually every relational database and filesystem index.' },
      { name: 'Burton Bloom', years: '1931–', contribution: 'Introduced the space-efficient Bloom filter for approximate membership queries (1970).' },
      { name: 'John McCarthy', years: '1927–2011', contribution: 'Popularized linked list structures and recursive symbolic data representation in Lisp.' }
    ],
    coreTerms: ['Cache Locality', 'Load Factor', 'Open Addressing', 'Red–Black Tree', 'B+ Tree', 'Bloom Filter'],
    takeaways: [
      'Flat contiguous arrays routinely outpace pointer-heavy structures in real CPU benchmarks.',
      'Hash tables trade ordered traversal for average constant-time keyed access.',
      'Test probing clusters and load-factor spikes inside the interactive Hash Load Factor model.'
    ]
  },
  {
    id: 'cs-08',
    number: '07',
    slug: 'sorting-searching-recursion',
    part: 'Algorithms & Languages',
    domain: 'Algorithms',
    title: 'Sorting, Searching & Recursion',
    subtitle: 'Divide-and-conquer recurrences, lower bounds on comparison, and amortized cost accounting.',
    summary: 'Binary search, Master theorem, mergesort, quicksort, heapsort, counting/radix sort, Ω(n log n) lower bound, and amortized analysis.',
    readTime: '7 min read',
    relatedModel: 'sorting-steps',
    sections: [
      {
        id: 'binary-divide',
        title: 'Binary Search and Divide-and-Conquer',
        paragraphs: [
          'Any monotonic search space halves every step under binary search, yielding $O(\\log n)$ lookup—one billion sorted items require at most 30 comparisons. Divide-and-conquer solves recurrences of the form $T(n) = aT(n/b) + f(n)$, summarized cleanly by the Master theorem comparing work done at the leaves versus merging at the root—powering mergesort, Strassen matrix multiplication, and the Fast Fourier Transform (FFT, dropping polynomial multiplication and spectral analysis from $O(n^2)$ to $O(n \\log n)$).'
        ]
      },
      {
        id: 'sorting-bound',
        title: 'Comparison Sorts and the Ω(n log n) Barrier',
        paragraphs: [
          'Any algorithm distinguishing all n! possible permutations solely via pairwise comparisons traces a binary decision tree of height at least $\\log_2(n!) = \\Omega(n \\log n)$ (Stirling’s approximation). Mergesort guarantees O(n log n) worst-case and stability using O(n) buffer; Heapsort runs in-place O(n log n) with weaker cache locality; Quicksort averages blazing O(n log n) in-place with randomized pivots (hybridized into Introsort/Timsort in standard libraries).'
        ],
        comparison: {
          heading: 'Sorting Algorithms Compared',
          columns: ['Algorithm', 'Time (Avg / Worst)', 'Stability & Memory'],
          rows: [
            ['Insertion Sort', '$O(n^2)$ / $O(n^2)$; $O(n)$ nearly sorted', 'Stable · O(1) extra (fast for tiny slices)'],
            ['Mergesort / Timsort', 'O(n log n) / O(n log n)', 'Stable · O(n) buffer (exploits existing runs)'],
            ['Quicksort (random pivot)', '$O(n \\log n)$ / $O(n^2)$', 'Unstable · O(log n) stack; great cache speed'],
            ['Heapsort', 'O(n log n) / O(n log n)', 'Unstable · O(1) extra memory'],
            ['Counting / LSD Radix Sort', 'O(n + k) / O(d · (n + b))', 'Stable · bypasses comparisons using integer digits/range'],
          ],
        }
      },
      {
        id: 'amortized',
        title: 'Non-Comparison Sorting and Amortized Analysis',
        paragraphs: [
          'When keys are bounded integers or fixed-width bitstrings, counting and radix sort bypass comparison limits completely by bucketing digits in linear time relative to input width. Separately, amortized analysis evaluates average cost across a worst-case sequence of operations (accounting or potential method)—showing why occasional O(n) array resizes still yield O(1) amortized append cost.'
        ]
      }
    ],
    thinkers: [
      { name: 'John von Neumann', years: '1903–1957', contribution: 'Co-formulated the stored-program architecture and wrote the first merge sort (1945).' },
      { name: 'Robert Tarjan', years: '1948–', contribution: 'Formalized amortized potential analysis and near-linear Union–Find bounds.' },
      { name: 'Tim Peters', years: 'Contemporary', contribution: 'Engineered Timsort, blending merge and insertion sorts to exploit real-world partial order.' }
    ],
    coreTerms: ['Binary Search', 'Master Theorem', 'Decision-Tree Bound', 'Stability', 'Radix Sort', 'Amortized O(1)'],
    takeaways: [
      'No comparison-based sort can beat $\\Omega(n \\log n)$ comparisons in the worst case.',
      'Real-world library sorts hybridize algorithms—pairing Timsort/Introsort with insertion sort on small runs.',
      'Step through the interactive Sorting Stepper model to compare swaps directly.'
    ]
  },
  {
    id: 'cs-09',
    number: '08',
    slug: 'graph-algorithms-optimization',
    part: 'Algorithms & Languages',
    domain: 'Graphs & DP',
    title: 'Graph Algorithms & Optimization',
    subtitle: 'Modeling dependencies, networks, shortest paths, flows, and overlapping subproblems.',
    summary: 'BFS/DFS, topological sort, Dijkstra/Bellman–Ford/A*, MST, Union–Find, max-flow min-cut, dynamic programming, and greedy proofs.',
    readTime: '8 min read',
    relatedModel: 'graph-search',
    sections: [
      {
        id: 'traversal-paths',
        title: 'Traversal, Ordering, and Shortest Paths',
        paragraphs: [
          'Graphs model arbitrary pairwise relationships as vertices V and edges E—represented sparsely via adjacency lists O(V + E) or densely via matrices O(V²). Breadth-first search (BFS) uses a queue to discover minimum-hop paths layer by layer; depth-first search (DFS) uses a stack/recursion to detect cycles, compute topological orders on DAGs, and isolate strongly connected components (Tarjan’s algorithm).'
        ],
        comparison: {
          heading: 'Shortest-Path & Connectivity Algorithms',
          columns: ['Algorithm', 'Edge Assumption', 'Time Complexity'],
          rows: [
            ['BFS', 'Unweighted edges', 'O(V + E)'],
            ['Dijkstra', 'Non-negative weights', 'O((V + E) log V) with binary heap'],
            ['A* Search', 'Non-negative + admissible heuristic h(v)', 'Prunes search sharply toward target'],
            ['Bellman–Ford', 'Allows negative weights; detects neg cycles', 'O(V · E)'],
            ['Floyd–Warshall', 'All-pairs shortest paths (no neg cycles)', 'O(V³) time · O(V²) space'],
            ['Kruskal MST + Union–Find', 'Undirected weighted spanning tree', 'O(E log E)'],
            ['Tarjan SCC', 'Maximal directed cycles in one DFS pass', 'O(V + E)'],
          ],
        }
      },
      {
        id: 'flows-matching',
        title: 'Spanning Trees and Max-Flow Min-Cut',
        paragraphs: [
          'Minimum spanning trees (Kruskal, Prim) connect all nodes with minimum total edge weight without creating cycles. Ford–Fulkerson’s max-flow min-cut theorem proves that maximum throughput from source to sink equals the capacity of the tightest bottleneck cut—solving bipartite matching, scheduling, and network routing cleanly.'
        ]
      },
      {
        id: 'dp-greedy',
        title: 'Dynamic Programming vs. Greedy Strategy',
        paragraphs: [
          'Dynamic programming (DP) eliminates exponential recomputation whenever problems exhibit optimal substructure and overlapping subproblems—caching sub-results top-down (memoization) or filling tables bottom-up (tabulation). By contrast, greedy algorithms commit irrevocably to a local optimum without backtracking—valid strictly when an exchange argument proves the greedy choice preserves global optimality (e.g., Huffman coding, Dijkstra, Kruskal).'
        ]
      }
    ],
    thinkers: [
      { name: 'Edsger W. Dijkstra', years: '1930–2002', contribution: 'Created shortest-path search, championed structured programming, and pioneered concurrent correctness.' },
      { name: 'Richard Bellman', years: '1920–1984', contribution: 'Formulated dynamic programming and the principle of optimality.' },
      { name: 'Lester Ford & Delbert Fulkerson', years: '1927–2017 / 1924–1976', contribution: 'Proved the max-flow min-cut duality unifying network routing and combinatorial matching.' }
    ],
    coreTerms: ['Adjacency List', 'Topological Sort', 'Admissible Heuristic', 'Union–Find', 'Max-Flow Min-Cut', 'Optimal Substructure'],
    takeaways: [
      'Choosing adjacency lists vs. matrices follows edge density—most real graphs are sparse.',
      'Dijkstra requires non-negative edges; A* accelerates it whenever an underestimate heuristic guides direction.',
      'Explore live BFS, DFS, and A* expansion in the interactive Graph Search model.'
    ]
  },
  {
    id: 'cs-10',
    number: '09',
    slug: 'programming-paradigms',
    part: 'Algorithms & Languages',
    domain: 'Languages',
    title: 'Programming Paradigms & Semantics',
    subtitle: 'Contrasting mental models for structuring state, abstraction, concurrency, and memory ownership.',
    summary: 'Imperative, OOP, functional purity, closures, lazy evaluation, declarative/logic, actor/CSP concurrency, and ownership borrowing.',
    readTime: '7 min read',
    sections: [
      {
        id: 'paradigms',
        title: 'Core Paradigms of Expressing Computation',
        paragraphs: [
          'Programming paradigms shape how developers contain complexity—especially mutable shared state. Imperative code mutates memory step by step; object-oriented design encapsulates state alongside dynamic dispatch interfaces; functional programming treats computation as composing pure mathematical functions over immutable values (referential transparency makes reasoning and parallelizing dramatically safer); declarative languages (SQL, Prolog) specify what result satisfies constraints rather than how to loop.'
        ],
        comparison: {
          heading: 'Dominant Concurrency & Memory Models',
          columns: ['Model', 'Core Coordination Primitive', 'Key Benefit / Risk'],
          rows: [
            ['Shared-Memory Threads', 'Mutexes, condition variables, atomics', 'Zero-copy speed; risks data races & deadlocks'],
            ['Actors (Erlang/Elixir)', 'Isolated mailboxes & async messages', 'Fault isolation; message copy overhead'],
            ['CSP Channels (Go)', 'Typed synchronous/buffered channels', 'Clear handoff semantics; channel leak risks'],
            ['Async / Event Loop (JS/Rust)', 'Cooperative tasks & non-blocking I/O', 'Tiny per-task memory; CPU work blocks loop'],
          ],
        }
      },
      {
        id: 'closures-ownership',
        title: 'Closures, Evaluation Strategy, and Memory Safety',
        paragraphs: [
          'A closure bundles a function with references to its enclosing lexical scope—enabling callbacks, higher-order composition, and lightweight encapsulation. Eager languages evaluate arguments before calls; lazy languages (Haskell) defer evaluation via thunks until demanded, enabling infinite data structures.',
          'Manual memory management (C/C++) risks use-after-free, double-free, and buffer overflows—source of most severe memory-corruption vulnerabilities. Modern languages prevent them via either runtime garbage collection (Java, Go, Python) or compile-time ownership and borrow checking (Rust), enforcing at most one mutable reference OR any number of shared immutable references statically with zero GC pauses.'
        ]
      },
      {
        id: 'polymorphism-subtyping',
        title: 'Polymorphism, Subtyping, and Effect Boundaries',
        paragraphs: [
          'Abstraction scales via three distinct mechanisms: parametric polymorphism (generics reusing one algorithm across arbitrary types), ad-hoc polymorphism (operator overloading, typeclasses, or traits dispatching behavior per type), and subtype polymorphism (interfaces/inheritance resolved via virtual tables at runtime). Generics compile either via monomorphization (fast specialized copies, larger binaries) or type erasure (compact bytecode, boxed primitives).',
          'Under the Liskov Substitution Principle (LSP), a subtype must honor every behavioral contract promised by its supertype—variance rules keep function parameters contravariant and return types covariant to prevent silent runtime crashes. Emerging effect systems track I/O, exceptions, and async suspension directly in function signatures alongside types.'
        ]
      }
    ],
    thinkers: [
      { name: 'Barbara Liskov', years: '1939–', contribution: 'Pioneered data abstraction, CLU, and the Liskov Substitution Principle for behavioral subtyping.' },
      { name: 'Alan Kay', years: '1940–', contribution: 'Coined object-oriented programming around isolated message-passing objects (Smalltalk).' },
      { name: 'Carl Hewitt', years: '1945–', contribution: 'Introduced the Actor model for concurrent, distributed asynchronous messaging (1973).' }
    ],
    coreTerms: ['Referential Transparency', 'Closure', 'Dynamic Dispatch', 'Actor Model', 'CSP Channels', 'Ownership & Borrowing'],
    takeaways: [
      'Controlling where and how state mutates is the primary lever for taming software complexity.',
      'Most severe C/C++ security bugs vanish under garbage collection or static borrow checking.',
      'Share memory by communicating, rather than communicating by unsafely sharing mutable memory.'
    ]
  },
  {
    id: 'cs-11',
    number: '10',
    slug: 'compilers-interpreters-runtimes',
    part: 'Algorithms & Languages',
    domain: 'Compilers',
    title: 'Compilers, Interpreters & Runtimes',
    subtitle: 'Translating human-readable source trees into optimized machine instructions and managed memory.',
    summary: 'Lexing, LL/LR parsing, ASTs, semantic checks, SSA intermediate representation, optimizations, JIT compilation, and garbage collection.',
    readTime: '8 min read',
    sections: [
      {
        id: 'pipeline',
        title: 'The Compiler Pipeline: Front-End to Back-End',
        paragraphs: [
          'Modern compilers separate source understanding from target hardware emission via an intermediate representation (IR), allowing M languages and N CPU targets to share M + N modules instead of M × N. The front-end lexes characters into tokens (regular expressions), parses tokens into an Abstract Syntax Tree (context-free grammars, LL/LR/Pratt), and runs semantic passes (scope resolution, type checking).',
          'The middle-end converts code into Static Single Assignment (SSA) form—where every variable is assigned exactly once—making dataflow analyses clean for dead-code elimination, constant folding, loop-invariant code motion, and inlining. The back-end performs instruction selection, scheduling, and graph-coloring register allocation onto finite CPU registers.'
        ]
      },
      {
        id: 'execution-jit',
        title: 'Interpreters, Bytecode VMs, and JIT Compilation',
        paragraphs: [
          'Pure AST interpreters launch instantly yet incur heavy dispatch overhead. Bytecode VMs (JVM, CPython, V8 Ignition) compile source once into compact stack or register opcodes. Just-In-Time (JIT) compilers profile runtime execution, compiling hot loops into speculative native machine code specialized for observed types—and deoptimizing gracefully back to bytecode whenever hidden type assumptions fail.'
        ],
        comparison: {
          heading: 'Garbage Collection Strategies',
          columns: ['Strategy', 'Core Mechanism', 'Primary Trade-Off'],
          rows: [
            ['Reference Counting', 'Frees object immediately when count hits 0', 'Low pause jitter; leaks reference cycles without collector'],
            ['Mark–Sweep / Compact', 'Traces live roots, sweeps/compacts dead heap', 'Handles cycles cleanly; stop-the-world pause spikes'],
            ['Generational GC', 'Separates young short-lived vs. tenured objects', 'Exploits weak generational hypothesis (most die young)'],
            ['Concurrent Tri-Color', 'Marks concurrently with mutator via write barriers', 'Millisecond tail pauses; modest CPU/memory overhead'],
          ],
        }
      },
      {
        id: 'linking-abi-wasm',
        title: 'ABIs, Linking, and Portable Sandboxed Targets',
        paragraphs: [
          'Compiling individual files produces relocatable object code; static linkers resolve symbols into a single self-contained binary, whereas dynamic linkers load shared libraries at launch (trading smaller binaries and live security patches for runtime lookup overhead). The Application Binary Interface (ABI) fixes calling conventions—which registers pass arguments, who saves volatile registers, and how stack frames align—so separately compiled modules (e.g., C, Rust, Python extensions) interoperate safely.',
          'Portable bytecode targets extend that contract across hardware and operating systems. WebAssembly (Wasm) defines a compact, typed stack-machine binary format achieving near-native ahead-of-time (AOT) execution inside memory-isolated sandboxes—running safely across browsers, serverless edge runtimes, and plugin hosts.'
        ]
      }
    ],
    thinkers: [
      { name: 'Grace Hopper', years: '1906–1992', contribution: 'Built A-0, the first linker/compiler concept proving humans could program above raw numeric opcodes.' },
      { name: 'Alfred Aho & Jeffrey Ullman', years: '1941– / 1942–', contribution: 'Systematized parsing theory and compiler construction in the landmark Dragon Book.' },
      { name: 'Frances Allen', years: '1932–2020', contribution: 'Pioneered control-flow graph analysis and optimizing compiler transformations (first woman Turing Award).' }
    ],
    coreTerms: ['AST', 'SSA Form', 'Register Allocation', 'JIT Deoptimization', 'Weak Generational Hypothesis', 'Write Barrier'],
    takeaways: [
      'A shared IR decouples front-end language design from back-end CPU instruction generation.',
      'SSA turns tricky mutable flow problems into transparent mathematical definitions.',
      'Modern generational and concurrent collectors cut pause latencies down to single milliseconds.'
    ]
  },
  {
    id: 'cs-12',
    number: '11',
    slug: 'software-engineering',
    part: 'Algorithms & Languages',
    domain: 'Engineering',
    title: 'Software Engineering & Design',
    subtitle: 'Sustaining correctness, clarity, and evolvability across teams and multi-year code lifetimes.',
    summary: 'Modularity, coupling & cohesion, API contracts, testing pyramid, property-based testing, Git DAGs, CI/CD, and observability.',
    readTime: '7 min read',
    sections: [
      {
        id: 'modularity',
        title: 'Abstraction, Coupling, and Cohesion',
        paragraphs: [
          'Software engineering manages change over time across multiple human minds. Strong modules exhibit high cohesion (elements inside belong together around one clear responsibility) and low coupling (minimal hidden dependencies across module boundaries). David Parnas emphasized information hiding: hide volatile implementation choices behind narrow, stable interfaces so future swaps ripple locally instead of cascading globally.'
        ]
      },
      {
        id: 'testing-vcs',
        title: 'Verification Strategy and Version Control DAGs',
        paragraphs: [
          'Automated tests balance speed, fidelity, and maintenance cost: fast unit tests exercise pure logic, integration tests verify database/network boundaries, and targeted end-to-end checks guard critical user paths. Property-based testing (QuickCheck) generates hundreds of randomized adversarial inputs to verify invariant laws directly—exposing edge cases hand-written examples routinely miss.',
          'Distributed version control (Git) models project history as an immutable content-addressed Merkle DAG: commits reference parent hashes and file-tree SHA digests, guaranteeing tamper-evident lineage, cheap branching, and deterministic merges.'
        ],
        comparison: {
          heading: 'Operational Pillars of Reliable Delivery',
          columns: ['Practice', 'Mechanism', 'Failure Mode Prevented'],
          rows: [
            ['CI / CD Automation', 'Automated build, lint, test, and staged canary rollout', 'Manual deployment drift and late integration breaks'],
            ['Feature Flags', 'Decouple code deployment from user exposure', 'High-blast-radius releases; enables instant kill switches'],
            ['Observability', 'Structured logs, RED/USE metrics, distributed traces', 'Blind debugging inside opaque distributed systems'],
            ['Blameless Postmortems', 'Trace systemic triggers & safeguards, not individual blame', 'Hidden incidents and recurring fragile processes'],
          ],
        }
      },
      {
        id: 'conways-debt',
        title: 'Technical Debt and Brooks’ Law',
        paragraphs: [
          'Deliberate architectural shortcuts behave like financial debt: occasionally rational to ship and learn quickly, destructive when left unserviced until interest stalls delivery. Fred Brooks noted that adding engineers to a late software project often slows it further due to quadratic communication overhead n(n − 1)/2, while Conway’s law observes that system architectures invariably mirror the communication boundaries of the teams building them.'
        ]
      }
    ],
    thinkers: [
      { name: 'David Parnas', years: '1941–', contribution: 'Defined modular information hiding to isolate likely design changes behind clean interfaces.' },
      { name: 'Fred Brooks', years: '1931–2022', contribution: 'Captured essential vs. accidental complexity and team scaling limits in The Mythical Man-Month.' },
      { name: 'Linus Torvalds', years: '1969–', contribution: 'Created Linux and Git’s content-addressed Merkle DAG version-control model.' }
    ],
    coreTerms: ['Information Hiding', 'Property-Based Testing', 'Merkle DAG', 'Observability', 'Conway’s Law', 'Technical Debt'],
    takeaways: [
      'Deep, narrow interfaces absorb change far better than sprawling brittle abstractions.',
      'Tests prove specific paths; property testing and static types guard whole families of edge cases.',
      'Deploying code safely differs from releasing features—observability and rollbacks close the loop.'
    ]
  }
];
