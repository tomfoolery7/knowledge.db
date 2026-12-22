import type { GlossaryEntry, HistoricalEvent, QuizQuestion, SchoolOfThought } from '../types';
export { CS_CATALOGS } from './catalogs';

export const CS_SCHOOLS: SchoolOfThought[] = [
  {
    id: 'computability',
    name: 'Computability & Formal Logic',
    era: '1930s–Present',
    corePremise: 'Computation is a precise mathematical object independent of silicon, governed by strict decidability limits.',
    method: 'Diagonalization, reductions, abstract machines, lambda calculus, and structural proofs.',
    keyFigures: 'Alan Turing, Alonzo Church, Kurt Gödel, Stephen Kleene',
    legacy: 'Anchored universality, complexity bounds, and what software can ever guarantee.'
  },
  {
    id: 'stored-program',
    name: 'Stored-Program Systems',
    era: '1945–Present',
    corePremise: 'Instructions and data share unified addressable memory, orchestrated by layered OS and ISA abstractions.',
    method: 'Pipelining, caching, virtual memory, benchmarks, and quantitative hardware–software co-design.',
    keyFigures: 'John von Neumann, Maurice Wilkes, Gene Amdahl, David Patterson, John Hennessy',
    legacy: 'Drove exponential general-purpose computing performance across eight decades.'
  },
  {
    id: 'functional',
    name: 'Functional & Type-Driven',
    era: '1958–Present',
    corePremise: 'Programs compose pure mathematical functions checked statically via expressive algebraic types.',
    method: 'Immutable values, higher-order composition, type inference, and proof-carrying code.',
    keyFigures: 'John McCarthy, Haskell Curry, Robin Milner, Philip Wadler',
    legacy: 'Eliminated entire classes of aliasing, null, and concurrency mutation bugs.'
  },
  {
    id: 'structured',
    name: 'Structured & Modular Engineering',
    era: '1968–Present',
    corePremise: 'Human comprehension limits dictate strict decomposition, invariants, and narrow interfaces.',
    method: 'Information hiding, formal contracts, loop invariants, automated testing, and version control.',
    keyFigures: 'Edsger Dijkstra, David Parnas, Tony Hoare, Barbara Liskov, Fred Brooks',
    legacy: 'Turned ad-hoc coding into maintainable multi-decade engineering.'
  },
  {
    id: 'unix-opensource',
    name: 'Unix & Composable Systems',
    era: '1969–Present',
    corePremise: 'Build sharp, single-purpose tools communicating over uniform byte streams inside portable kernels.',
    method: 'Everything-is-a-file abstractions, pipelines, open-source peer review, and iterative release.',
    keyFigures: 'Ken Thompson, Dennis Ritchie, Richard Stallman, Linus Torvalds',
    legacy: 'Powers global servers, mobile kernels, containers, and collaborative software infrastructure.'
  },
  {
    id: 'relational',
    name: 'Relational Data Model',
    era: '1970–Present',
    corePremise: 'Decouple logical queries over sets of relations from physical storage indexes and pointers.',
    method: 'Relational algebra, cost-based query optimization, ACID transactions, and WAL recovery.',
    keyFigures: 'Edgar F. Codd, Jim Gray, Michael Stonebraker',
    legacy: 'Sustained five decades of reliable financial, enterprise, and analytical data.'
  },
  {
    id: 'oop',
    name: 'Object-Oriented Message Passing',
    era: '1970s–Present',
    corePremise: 'Model systems as encapsulated units hiding internal state behind polymorphic behavioral protocols.',
    method: 'Interfaces, dynamic dispatch, encapsulation, and composition over deep inheritance.',
    keyFigures: 'Alan Kay, Ole-Johan Dahl, Kristen Nygaard, Barbara Liskov',
    legacy: 'Shaped GUI frameworks, mainstream application ecosystems, and modular APIs.'
  },
  {
    id: 'distributed',
    name: 'Distributed & Fault-Tolerant',
    era: '1978–Present',
    corePremise: 'Individual machines inevitably fail and clocks drift; global correctness requires explicit consensus and quorums.',
    method: 'Logical clocks, replication protocols (Paxos/Raft), CAP/PACELC analysis, and idempotent RPC.',
    keyFigures: 'Leslie Lamport, Nancy Lynch, Barbara Liskov, Eric Brewer, Diego Ongaro',
    legacy: 'Enabled resilient planetary-scale clouds, databases, and edge networks.'
  },
  {
    id: 'statistical-ai',
    name: 'Probabilistic & Statistical AI',
    era: '1980s–Present',
    corePremise: 'Handle messy real-world uncertainty through Bayesian inference and regularized empirical risk minimization.',
    method: 'Cross-validation, graphical models, kernel methods, ensembles, and causal do-calculus.',
    keyFigures: 'Judea Pearl, Vladimir Vapnik, Leo Breiman, Michael I. Jordan',
    legacy: 'Replaced brittle hand-coded rules with calibrated, data-driven prediction.'
  },
  {
    id: 'deep-foundation',
    name: 'Deep & Foundation Models',
    era: '2012–Present',
    corePremise: 'Scale end-to-end differentiable architectures on massive multimodal data and parallel accelerators.',
    method: 'Backpropagation, residual blocks, self-attention Transformers, diffusion, and preference alignment.',
    keyFigures: 'Geoffrey Hinton, Yann LeCun, Yoshua Bengio, Kaiming He, Ashish Vaswani',
    legacy: 'Unified vision, language, code, and scientific modeling under general-purpose architectures.'
  },
  {
    id: 'symbolic-ai',
    name: 'Symbolic & Logic-Based AI',
    era: '1956–1980s',
    corePremise: 'Model intelligence by manipulating explicit symbols, formal logic rules, heuristics, and discrete state graphs.',
    method: 'Heuristic search (A*), minimax/alpha–beta, constraint propagation, knowledge bases, and automated theorem proving.',
    keyFigures: 'John McCarthy, Allen Newell, Herbert Simon, Marvin Minsky, Judea Pearl',
    legacy: 'Powers exact planning, SAT/SMT solvers, route navigation, and neuro-symbolic verification hybrids.'
  },
  {
    id: 'hci-augmentation',
    name: 'Human-Centered & Interactive Systems',
    era: '1963–Present',
    corePremise: 'Computers should amplify human cognition and agency rather than forcing people to adapt to rigid machine models.',
    method: 'Direct manipulation, interactive graphics, controlled usability experiments, accessibility standards, and formal fairness audits.',
    keyFigures: 'Ivan Sutherland, Douglas Engelbart, Alan Kay, Don Norman, Cynthia Dwork',
    legacy: 'Shaped graphical desktops, mobile touch interfaces, collaborative tools, and privacy-preserving computing.'
  }
];

export const CS_TIMELINE: HistoricalEvent[] = [
  {
    year: '1843',
    title: 'First Published Computer Algorithm',
    school: 'Foundations',
    figure: 'Ada Lovelace',
    significance: 'Wrote Note G computing Bernoulli numbers for Babbage’s Analytical Engine and foresaw general symbolic manipulation.',
    paradigmShift: 'Separated algorithmic logic from mere arithmetic calculation.'
  },
  {
    year: '1936',
    title: 'Turing Machine & Halting Proof',
    school: 'Computability',
    figure: 'Alan Turing & Alonzo Church',
    significance: 'Defined universal computation and proved exact mathematical boundaries of what algorithms can decide.',
    paradigmShift: 'Established computer science as a formal mathematical discipline.'
  },
  {
    year: '1945',
    title: 'Stored-Program Architecture',
    school: 'Architecture',
    figure: 'John von Neumann & EDVAC Team',
    significance: 'Outlined unified memory storing both executable instructions and mutable data.',
    paradigmShift: 'Replaced physical rewiring with programmable software.'
  },
  {
    year: '1948',
    title: 'A Mathematical Theory of Communication',
    school: 'Information Theory',
    figure: 'Claude Shannon',
    significance: 'Defined the bit, entropy, lossless compression limits, and noisy-channel capacity.',
    paradigmShift: 'Unified engineering physics with digital information measurement.'
  },
  {
    year: '1950',
    title: 'Hamming Error-Correcting Codes',
    school: 'Coding Theory',
    figure: 'Richard Hamming',
    significance: 'Enabled machines to detect and automatically repair single-bit memory and transmission flips.',
    paradigmShift: 'Made reliable computation feasible atop noisy physical components.'
  },
  {
    year: '1956',
    title: 'Chomsky Hierarchy & Dartmouth AI',
    school: 'Languages / AI',
    figure: 'Noam Chomsky & John McCarthy',
    significance: 'Formalized nested grammar classes while naming Artificial Intelligence as an explicit research field.',
    paradigmShift: 'Linked formal syntax directly to compilers and symbolic reasoning.'
  },
  {
    year: '1957',
    title: 'Fortran & Optimizing Compilers',
    school: 'Compilers',
    figure: 'John Backus & IBM Team',
    significance: 'Demonstrated that high-level symbolic notation could compile to machine code rivaling hand-written assembly.',
    paradigmShift: 'Proved compilers could trade manual opcode crafting for portable human-readable code.'
  },
  {
    year: '1958',
    title: 'Lisp & Recursive Symbolic Data',
    school: 'Functional',
    figure: 'John McCarthy',
    significance: 'Introduced garbage collection, code-as-data macros, conditionals, and recursive list processing.',
    paradigmShift: 'Elevated programming beyond rigid numeric Fortran loops.'
  },
  {
    year: '1959',
    title: 'Dijkstra’s Shortest-Path Algorithm',
    school: 'Algorithms',
    figure: 'Edsger W. Dijkstra',
    significance: 'Delivered efficient greedy routing for non-negative weighted graphs.',
    paradigmShift: 'Exemplified rigorous correctness proofs inside algorithmic design.'
  },
  {
    year: '1963',
    title: 'Sketchpad & Interactive Graphics',
    school: 'Graphics / HCI',
    figure: 'Ivan Sutherland',
    significance: 'Pioneered light-pen direct manipulation, geometric constraints, and early object-oriented data models.',
    paradigmShift: 'Transformed computers from batch calculators into interactive visual workspaces.'
  },
  {
    year: '1968',
    title: 'Structured Programming & Software Engineering',
    school: 'Engineering',
    figure: 'Edsger Dijkstra & NATO Conference',
    significance: 'Addressed the "software crisis" by advocating structured control flow, modular decomposition, and disciplined design.',
    paradigmShift: 'Reframed programming from solo craft into verifiable team engineering.'
  },
  {
    year: '1969',
    title: 'ARPANET & Unix Origins',
    school: 'Systems / Networks',
    figure: 'ARPA Team · Ken Thompson & Dennis Ritchie',
    significance: 'Transmitted initial packet-switched messages and began building portable Unix with pipes and files.',
    paradigmShift: 'Seeded both the Internet and modern multi-user operating systems.'
  },
  {
    year: '1970',
    title: 'Relational Model & B-Trees',
    school: 'Databases',
    figure: 'Edgar F. Codd · Rudolf Bayer & Edward McCreight',
    significance: 'Replaced brittle pointer databases with declarative relations and balanced disk-page trees.',
    paradigmShift: 'Decoupled query meaning from underlying physical layout.'
  },
  {
    year: '1971',
    title: 'Cook–Levin NP-Completeness',
    school: 'Complexity',
    figure: 'Stephen Cook & Leonid Levin',
    significance: 'Proved SAT is universal across NP, launching systematic polynomial reductions.',
    paradigmShift: 'Gave engineers a precise language for classifying intractable optimization.'
  },
  {
    year: '1973',
    title: 'Ethernet LAN & Xerox Alto GUI',
    school: 'Networking / HCI',
    figure: 'Robert Metcalfe · Alan Kay, Butler Lampson & PARC',
    significance: 'Combined packet-based local networking with bitmapped displays, windows, mouse pointers, and WYSIWYG editing.',
    paradigmShift: 'Defined the blueprint of modern personal and networked office computing.'
  },
  {
    year: '1974',
    title: 'TCP/IP Specification',
    school: 'Networking',
    figure: 'Vint Cerf & Bob Kahn',
    significance: 'Designed end-to-end internetworking unifying disparate local packet networks.',
    paradigmShift: 'Created the layered blueprint of the global Internet.'
  },
  {
    year: '1976',
    title: 'Public-Key Key Exchange',
    school: 'Cryptography',
    figure: 'Whitfield Diffie & Martin Hellman',
    significance: 'Showed two strangers can establish a shared secret across a monitored public channel.',
    paradigmShift: 'Unlocked scalable e-commerce, TLS, and internet authentication.'
  },
  {
    year: '1977',
    title: 'RSA Public-Key Cryptosystem',
    school: 'Cryptography',
    figure: 'Rivest, Shamir & Adleman',
    significance: 'Turned asymmetric encryption and digital signatures into practical software.',
    paradigmShift: 'Made identity verification over untrusted networks mathematically enforceable.'
  },
  {
    year: '1981',
    title: 'RISC Microprocessor Design',
    school: 'Architecture',
    figure: 'David Patterson, John Hennessy & John Cocke',
    significance: 'Simplified instruction sets to fixed-width load/store operations unlocking aggressive pipelining and efficiency.',
    paradigmShift: 'Dominated mobile, embedded, and modern ARM/RISC-V silicon.'
  },
  {
    year: '1984',
    title: 'End-to-End System Principle',
    school: 'Networking',
    figure: 'Saltzer, Reed & Clark',
    significance: 'Argued reliability and security belong at endpoints rather than bloated network cores.',
    paradigmShift: 'Kept Internet core routers simple, fast, and protocol-agnostic.'
  },
  {
    year: '1985',
    title: 'FLP Impossibility Result',
    school: 'Distributed Systems',
    figure: 'Michael Fischer, Nancy Lynch & Mike Paterson',
    significance: 'Proved no deterministic consensus protocol guarantees termination in a purely asynchronous network with even one crash.',
    paradigmShift: 'Forced practical consensus to adopt partial synchrony and randomized timeouts.'
  },
  {
    year: '1986',
    title: 'Backpropagation Popularized',
    school: 'Machine Learning',
    figure: 'Rumelhart, Hinton & Williams',
    significance: 'Demonstrated efficient multi-layer neural gradient learning over internal representations.',
    paradigmShift: 'Unlocked modern gradient-based deep learning.'
  },
  {
    year: '1989',
    title: 'World Wide Web Proposal',
    school: 'Application Layer',
    figure: 'Tim Berners-Lee',
    significance: 'Combined HTTP, HTML, and URLs atop TCP/IP to weave global hypertext.',
    paradigmShift: 'Transformed packet networks into a universal publishing platform.'
  },
  {
    year: '1991',
    title: 'Linux Kernel Released',
    school: 'Open Source',
    figure: 'Linus Torvalds',
    significance: 'Sparked global collaborative development of a free Unix-compatible kernel.',
    paradigmShift: 'Proved decentralized peer review can produce world-class core infrastructure.'
  },
  {
    year: '1994',
    title: 'Shor’s Factoring Algorithm',
    school: 'Quantum Computing',
    figure: 'Peter Shor',
    significance: 'Proved exponential quantum speedup for factoring integers and discrete logs.',
    paradigmShift: 'Forced long-horizon cryptography toward post-quantum lattice standards.'
  },
  {
    year: '2000',
    title: 'CAP Theorem Conjecture',
    school: 'Distributed Systems',
    figure: 'Eric Brewer (proved Gilbert & Lynch, 2002)',
    significance: 'Clarified that network partitions force explicit choices between consistency and availability.',
    paradigmShift: 'Moved distributed architecture past naïve single-machine illusions.'
  },
  {
    year: '2004',
    title: 'MapReduce Distributed Compute',
    school: 'Distributed Systems',
    figure: 'Jeffrey Dean & Sanjay Ghemawat',
    significance: 'Abstracted fault-tolerant parallel batch processing across thousands of commodity servers into map and reduce stages.',
    paradigmShift: 'Democratized warehouse-scale data analytics and spawned the big-data ecosystem.'
  },
  {
    year: '2005',
    title: 'Git Content-Addressed VCS',
    school: 'Software Engineering',
    figure: 'Linus Torvalds',
    significance: 'Modeled source history as a cryptographic Merkle DAG enabling offline branching.',
    paradigmShift: 'Standardized collaborative software workflows worldwide.'
  },
  {
    year: '2012',
    title: 'AlexNet GPU Breakthrough',
    school: 'Deep Learning',
    figure: 'Krizhevsky, Sutskever & Hinton',
    significance: 'Slashed ImageNet error dramatically by scaling CNNs across commodity GPUs.',
    paradigmShift: 'Ignited the modern hardware-driven deep learning era.'
  },
  {
    year: '2014',
    title: 'Raft Consensus Algorithm',
    school: 'Distributed Systems',
    figure: 'Diego Ongaro & John Ousterhout',
    significance: 'Decomposed Paxos-class fault tolerance into understandable leader election and log safety.',
    paradigmShift: 'Made strong replicated state machines widely deployable.'
  },
  {
    year: '2017',
    title: 'Transformer Architecture',
    school: 'Deep Learning',
    figure: 'Vaswani et al.',
    significance: 'Replaced sequential recurrence with fully parallel scaled dot-product self-attention.',
    paradigmShift: 'Unified language, code, vision, and multimodal foundation models.'
  },
  {
    year: '2018',
    title: 'Spectre & Meltdown Disclosures',
    school: 'Security / Architecture',
    figure: 'Kocher, Horn, Lipp, Gruss & Independent Teams',
    significance: 'Revealed that speculative execution and CPU cache timing can leak secret kernel/process memory across boundaries.',
    paradigmShift: 'Ended the illusion that performance microarchitecture is invisible to security.'
  },
  {
    year: '2020',
    title: 'AlphaFold 2 Protein Folding',
    school: 'Deep Learning / Science',
    figure: 'John Jumper, Demis Hassabis & DeepMind',
    significance: 'Predicted 3D atomic protein structures from amino-acid sequences at experimental accuracy via equivariant attention.',
    paradigmShift: 'Proved deep neural architectures can accelerate foundational scientific discovery.'
  },
  {
    year: '2024',
    title: 'NIST Post-Quantum Standards',
    school: 'Cryptography',
    figure: 'NIST (FIPS 203 / 204 / 205)',
    significance: 'Finalized ML-KEM, ML-DSA, and SLH-DSA replacing factoring/ECC primitives long term.',
    paradigmShift: 'Began global transition to quantum-resistant public-key security.'
  }
];

export const CS_GLOSSARY: GlossaryEntry[] = [
  { term: 'ACID', domain: 'Databases', chapterNumber: '15', definition: 'Atomicity, Consistency, Isolation, Durability—core transactional correctness properties.' },
  { term: 'Admissible Heuristic', domain: 'Graphs & DP', chapterNumber: '08', definition: 'A* cost estimate that never overestimates true remaining distance, preserving optimality.' },
  { term: 'AEAD', domain: 'Security', chapterNumber: '18', definition: 'Authenticated Encryption with Associated Data guaranteeing secrecy and integrity together.' },
  { term: 'AIMD', domain: 'Networking', chapterNumber: '14', definition: 'TCP Additive Increase, Multiplicative Decrease algorithm converging fairly to link capacity.' },
  { term: 'Amdahl’s Law', domain: 'Architecture', chapterNumber: '12', definition: 'Upper bound on parallel speedup determined strictly by the program’s unparallelizable serial fraction.' },
  { term: 'Amortized Analysis', domain: 'Algorithms', chapterNumber: '07', definition: 'Bounding average cost per operation across worst-case sequences rather than isolated spikes.' },
  { term: 'Argon2id', domain: 'Security', chapterNumber: '18', definition: 'Memory-hard password key-derivation function resisting GPU/ASIC brute-force cracking.' },
  { term: 'AST', domain: 'Compilers', chapterNumber: '10', definition: 'Abstract Syntax Tree capturing hierarchical program grammar stripped of punctuation noise.' },
  { term: 'B+ Tree', domain: 'Databases', chapterNumber: '15', definition: 'High-fanout disk-page tree keeping data inside linked leaves for fast point and range queries.' },
  { term: 'Backpressure', domain: 'Infrastructure', chapterNumber: '17', definition: 'Flow-control signal slowing upstream producers when downstream queues near saturation.' },
  { term: 'Backpropagation', domain: 'Deep Learning', chapterNumber: '21', definition: 'Reverse-mode automatic differentiation computing exact loss gradients for all weights in one pass.' },
  { term: 'Bayesian Network', domain: 'Classical AI', chapterNumber: '19', definition: 'Directed acyclic graph factoring high-dimensional probabilities via conditional independence.' },
  { term: 'Bellman Equation', domain: 'Classical AI', chapterNumber: '19', definition: 'Recursive optimality relation linking immediate reward to discounted future value in MDPs.' },
  { term: 'BGP', domain: 'Networking', chapterNumber: '14', definition: 'Border Gateway Protocol routing IP address prefixes across Autonomous Systems.' },
  { term: 'Bias–Variance Trade-Off', domain: 'Machine Learning', chapterNumber: '20', definition: 'Decomposition of prediction error into rigid underfitting bias versus sample-sensitive variance.' },
  { term: 'Big-O Notation', domain: 'Complexity', chapterNumber: '04', definition: 'Asymptotic upper bound describing resource growth rate as input size n diverges.' },
  { term: 'Bloom Filter', domain: 'Data Structures', chapterNumber: '06', definition: 'Space-efficient probabilistic bit array testing membership with zero false negatives.' },
  { term: 'BQP', domain: 'Quantum', chapterNumber: '23', definition: 'Class of decision problems solvable in polynomial time by a quantum computer with bounded error.' },
  { term: 'Branch Prediction', domain: 'Architecture', chapterNumber: '12', definition: 'Hardware speculation guessing conditional jump targets early to keep pipelines saturated.' },
  { term: 'BRDF', domain: 'Graphics & Vision', chapterNumber: '22', definition: 'Bidirectional Reflectance Distribution Function describing how surfaces scatter incoming light.' },
  { term: 'BVH', domain: 'Graphics & Vision', chapterNumber: '22', definition: 'Bounding Volume Hierarchy accelerating ray–scene intersections logarithmically.' },
  { term: 'Byzantine Fault Tolerance', domain: 'Distributed', chapterNumber: '16', definition: 'Consensus resilience against arbitrary or malicious nodes requiring 3f + 1 replicas.' },
  { term: 'Cache Line', domain: 'Architecture', chapterNumber: '12', definition: 'Fixed block (typically 64 bytes) transferred atomically between main memory and CPU caches.' },
  { term: 'CAP Theorem', domain: 'Distributed', chapterNumber: '16', definition: 'During a network partition, systems must choose between strict consistency and full availability.' },
  { term: 'Chinchilla Scaling', domain: 'Deep Learning', chapterNumber: '21', definition: 'Empirical law balancing model parameters and training tokens proportionally under fixed compute.' },
  { term: 'Chomsky Hierarchy', domain: 'Automata', chapterNumber: '02', definition: 'Four-tier classification of formal grammars by structural memory power.' },
  { term: 'Church–Turing Thesis', domain: 'Computability', chapterNumber: '03', definition: 'Hypothesis equating all intuitively computable procedures with Turing-machine simulation.' },
  { term: 'CIDR', domain: 'Networking', chapterNumber: '14', definition: 'Classless Inter-Domain Routing encoding variable-length IP subnet prefixes efficiently.' },
  { term: 'Circuit Breaker', domain: 'Infrastructure', chapterNumber: '17', definition: 'Resilience wrapper failing fast on unhealthy downstreams to halt cascading outages.' },
  { term: 'Closure', domain: 'Languages', chapterNumber: '09', definition: 'First-class function paired with captured references to its defining lexical scope.' },
  { term: 'Columnar Storage', domain: 'Databases', chapterNumber: '15', definition: 'Packing values per column to accelerate analytical compression and SIMD aggregation.' },
  { term: 'Compare-and-Swap', domain: 'Operating Systems', chapterNumber: '13', definition: 'Atomic hardware instruction conditionally updating memory only if it matches expected state.' },
  { term: 'Consistent Hashing', domain: 'Infrastructure', chapterNumber: '17', definition: 'Ring-based sharding mapping keys and nodes so resizing relocates only ~K/N keys.' },
  { term: 'Context-Free Grammar', domain: 'Automata', chapterNumber: '02', definition: 'Recursive production rules expressive enough to capture nested programming syntax.' },
  { term: 'Conway’s Law', domain: 'Engineering', chapterNumber: '11', definition: 'Observation that software architectures mirror the communication topology of their teams.' },
  { term: 'Copy-on-Write', domain: 'Operating Systems', chapterNumber: '13', definition: 'Sharing physical memory pages across forks or snapshots until a process mutates one.' },
  { term: 'CSP Channels', domain: 'Languages', chapterNumber: '09', definition: 'Communicating Sequential Processes coordinating concurrent tasks via typed message handoffs.' },
  { term: 'Curry–Howard', domain: 'Logic & Types', chapterNumber: '05', definition: 'Structural isomorphism equating logical propositions with types and proofs with programs.' },
  { term: 'Data Leakage', domain: 'Machine Learning', chapterNumber: '20', definition: 'Validation flaw where test-set information leaks into training, inflating illusory accuracy.' },
  { term: 'Deadlock', domain: 'Operating Systems', chapterNumber: '13', definition: 'Permanent stall where competing threads wait circularly for locks held by each other.' },
  { term: 'DFA / NFA', domain: 'Automata', chapterNumber: '02', definition: 'Deterministic and nondeterministic finite-state machines recognizing identical regular languages.' },
  { term: 'Diagonalization', domain: 'Computability', chapterNumber: '03', definition: 'Self-referential proof technique establishing uncountability and Halting undecidability.' },
  { term: 'Differential Privacy', domain: 'HCI & Ethics', chapterNumber: '24', definition: 'Calibrated noise guarantee limiting how much any single individual affects aggregate query output.' },
  { term: 'Dynamic Programming', domain: 'Graphs & DP', chapterNumber: '08', definition: 'Caching answers to overlapping optimal subproblems to avoid exponential recomputation.' },
  { term: 'End-to-End Principle', domain: 'Networking', chapterNumber: '14', definition: 'Design rule placing reliability and security at endpoints while keeping network cores minimal.' },
  { term: 'Fairness Impossibility', domain: 'HCI & Ethics', chapterNumber: '24', definition: 'Proof that unequal base rates bar simultaneous parity across calibration and error-rate metrics.' },
  { term: 'False Sharing', domain: 'Architecture', chapterNumber: '12', definition: 'Cache-coherence ping-pong caused when independent variables on separate cores share one cache line.' },
  { term: 'Fitts’s Law', domain: 'HCI & Ethics', chapterNumber: '24', definition: 'Quantitative pointing time law $\\mathrm{MT} = a + b \\log_2(2D/W)$ linking target distance and width.' },
  { term: 'Gradient Boosting', domain: 'Machine Learning', chapterNumber: '20', definition: 'Sequential ensemble fitting weak decision trees onto prior prediction residuals.' },
  { term: 'Gulf of Execution', domain: 'HCI & Ethics', chapterNumber: '24', definition: 'Friction gap between a user’s goal and discovering which interface action realizes it.' },
  { term: 'Hallucination', domain: 'Deep Learning', chapterNumber: '21', definition: 'Plausible-sounding yet factually fabricated output generated by probabilistic sequence models.' },
  { term: 'Halting Problem', domain: 'Computability', chapterNumber: '03', definition: 'Proven undecidable task of determining whether an arbitrary program terminates on a given input.' },
  { term: 'Hamming Distance', domain: 'Foundations', chapterNumber: '01', definition: 'Count of bit positions where two equal-length binary codewords differ.' },
  { term: 'Head-of-Line Blocking', domain: 'Networking', chapterNumber: '14', definition: 'Stalling unrelated streams behind a single lost packet awaiting in-order recovery.' },
  { term: 'Hindley–Milner', domain: 'Logic & Types', chapterNumber: '05', definition: 'Unification-based algorithm inferring most general polymorphic static types automatically.' },
  { term: 'Idempotency', domain: 'Distributed', chapterNumber: '16', definition: 'Property allowing repeated retried requests to produce the exact same state change as one.' },
  { term: 'IEEE 754', domain: 'Foundations', chapterNumber: '01', definition: 'Universal binary floating-point standard balancing dynamic range and rounding precision.' },
  { term: 'Information Hiding', domain: 'Engineering', chapterNumber: '11', definition: 'Isolating volatile implementation choices behind narrow, stable module interfaces.' },
  { term: 'JIT Compilation', domain: 'Compilers', chapterNumber: '10', definition: 'Translating hot bytecode paths into optimized native machine code during program execution.' },
  { term: 'Kerckhoffs’s Principle', domain: 'Security', chapterNumber: '18', definition: 'Rule stating a cryptosystem must stay secure when everything except the key is public.' },
  { term: 'Lambda Calculus', domain: 'Logic & Types', chapterNumber: '05', definition: 'Minimal Turing-complete formalism built from variable binding, abstraction, and application.' },
  { term: 'Linearizability', domain: 'Distributed', chapterNumber: '16', definition: 'Strongest single-object consistency making replicas behave as one atomic real-time copy.' },
  { term: 'Little’s Law', domain: 'Infrastructure', chapterNumber: '17', definition: 'Queueing identity $L = \\lambda W$ relating average concurrency, arrival rate, and latency.' },
  { term: 'Load Factor', domain: 'Data Structures', chapterNumber: '06', definition: 'Hash-table occupancy ratio α = n / m governing collision probability and resize triggers.' },
  { term: 'LSM-Tree', domain: 'Databases', chapterNumber: '15', definition: 'Log-Structured Merge tree optimizing write ingest via sequential SSTable flushes and compaction.' },
  { term: 'Master Theorem', domain: 'Algorithms', chapterNumber: '07', definition: 'Shortcut solving divide-and-conquer recurrences $T(n) = aT(n/b) + f(n)$ asymptotically.' },
  { term: 'Merkle DAG', domain: 'Engineering', chapterNumber: '11', definition: 'Content-addressed graph linking immutable commits and trees by cryptographic hash digests.' },
  { term: 'MESI Protocol', domain: 'Architecture', chapterNumber: '12', definition: 'Four-state cache coherence protocol synchronizing private core caches over shared memory.' },
  { term: 'Model Checking', domain: 'Logic & Types', chapterNumber: '05', definition: 'Exhaustively exploring finite protocol state graphs to find rare deadlocks or invariant violations.' },
  { term: 'MVCC', domain: 'Databases', chapterNumber: '15', definition: 'Multi-Version Concurrency Control allowing snapshot reads without blocking concurrent writes.' },
  { term: 'No-Cloning Theorem', domain: 'Quantum', chapterNumber: '23', definition: 'Quantum physics theorem forbidding exact duplication of an unknown arbitrary qubit state.' },
  { term: 'NP-Completeness', domain: 'Complexity', chapterNumber: '04', definition: 'Class of hardest problems in NP to which every NP problem reduces in polynomial time.' },
  { term: 'Nyquist Theorem', domain: 'Graphics & Vision', chapterNumber: '22', definition: 'Sampling rule requiring rate > 2× highest signal frequency to avoid aliasing distortion.' },
  { term: 'Ownership & Borrowing', domain: 'Languages', chapterNumber: '09', definition: 'Compile-time alias discipline preventing use-after-free and data races without garbage collection.' },
  { term: 'PACELC', domain: 'Distributed', chapterNumber: '16', definition: 'Extension of CAP stating normal partition-free operation still trades latency vs. consistency.' },
  { term: 'Page Table & TLB', domain: 'Operating Systems', chapterNumber: '13', definition: 'Virtual-to-physical memory translation structure accelerated by a dedicated hardware cache.' },
  { term: 'Pumping Lemma', domain: 'Automata', chapterNumber: '02', definition: 'Proof tool demonstrating a language requires unbounded counting beyond finite-state memory.' },
  { term: 'QUIC', domain: 'Networking', chapterNumber: '14', definition: 'Encrypted multiplexed transport atop UDP eliminating TCP head-of-line blocking.' },
  { term: 'Raft', domain: 'Distributed', chapterNumber: '16', definition: 'Understandable leader-based consensus algorithm replicating logs across majority quorums.' },
  { term: 'Referential Transparency', domain: 'Languages', chapterNumber: '09', definition: 'Property letting pure expressions be replaced safely by their evaluated value anywhere.' },
  { term: 'Regularization (L1/L2)', domain: 'Machine Learning', chapterNumber: '20', definition: 'Penalty terms constraining parameter magnitude to curb overfitting on finite datasets.' },
  { term: 'Rice’s Theorem', domain: 'Computability', chapterNumber: '03', definition: 'Proof that every non-trivial semantic runtime behavior property of programs is undecidable.' },
  { term: 'Self-Attention', domain: 'Deep Learning', chapterNumber: '21', definition: 'Content-addressable weighting $\\mathrm{Softmax}(QK^\\top / \\sqrt{d_k})V$ routing information across all token pairs.' },
  { term: 'Shannon Entropy', domain: 'Foundations', chapterNumber: '01', definition: 'Expected minimum bits needed to encode outcomes drawn from a probability distribution.' },
  { term: 'SSA Form', domain: 'Compilers', chapterNumber: '10', definition: 'Static Single Assignment IR assigning every variable once to simplify compiler optimization.' },
  { term: 'Tail Amplification', domain: 'Infrastructure', chapterNumber: '17', definition: 'Exponential rise in slow user requests when fan-out services await the slowest parallel shard.' },
  { term: 'Two’s Complement', domain: 'Foundations', chapterNumber: '01', definition: 'Signed binary integer representation unifying addition and subtraction with a single zero.' },
  { term: 'UTF-8', domain: 'Foundations', chapterNumber: '01', definition: 'Variable-width, self-synchronizing Unicode encoding backward-compatible with 7-bit ASCII.' },
  { term: 'Vector Clock', domain: 'Distributed', chapterNumber: '16', definition: 'Per-node logical counter array capturing exact causal ordering and concurrent writes.' },
  { term: 'Zero-Knowledge Proof', domain: 'Security', chapterNumber: '18', definition: 'Protocol proving truth of a statement or secret knowledge without leaking underlying data.' },
  { term: 'CRDT', domain: 'Distributed', chapterNumber: '16', definition: 'Conflict-Free Replicated Data Type converging deterministically across replicas via commutative, idempotent merges.' },
  { term: 'Diffie–Hellman', domain: 'Security', chapterNumber: '18', definition: 'Key-exchange protocol letting two parties derive a shared secret across a public channel via modular exponentiation.' },
  { term: 'Digital Signature', domain: 'Security', chapterNumber: '18', definition: 'Asymmetric cryptographic proof binding message integrity and origin authenticity to a private key.' },
  { term: 'Diffusion Model', domain: 'Deep Learning', chapterNumber: '21', definition: 'Generative architecture learning to reverse progressive Gaussian noise corruption into structured data.' },
  { term: 'DMA & Interrupts', domain: 'Operating Systems', chapterNumber: '13', definition: 'Direct Memory Access transfers device buffers straight to RAM while interrupts notify the CPU on completion.' },
  { term: 'FFT (Fast Fourier Transform)', domain: 'Algorithms', chapterNumber: '07', definition: 'O(n log n) divide-and-conquer algorithm transforming signals or polynomials into frequency components.' },
  { term: 'FLP Impossibility', domain: 'Distributed', chapterNumber: '16', definition: 'Theorem proving no deterministic asynchronous consensus guarantees termination under even one crash failure.' },
  { term: 'Garbage Collection', domain: 'Compilers', chapterNumber: '10', definition: 'Automatic runtime reclamation of unreachable heap memory via tracing or reference counting.' },
  { term: 'Hick’s Law', domain: 'HCI & Ethics', chapterNumber: '24', definition: 'Choice reaction time increases logarithmically with the number of equally likely interface options.' },
  { term: 'HNSW Vector Index', domain: 'Databases', chapterNumber: '15', definition: 'Hierarchical Navigable Small World graph enabling fast approximate nearest-neighbor embedding search.' },
  { term: 'Hoare Logic', domain: 'Logic & Types', chapterNumber: '05', definition: 'Formal axiomatic framework reasoning about correctness via {Precondition} Code {Postcondition} triples.' },
  { term: 'Huffman Coding', domain: 'Foundations', chapterNumber: '01', definition: 'Optimal prefix-free variable-length lossless code assigning shorter bitstrings to frequent symbols.' },
  { term: 'Kolmogorov Complexity', domain: 'Foundations', chapterNumber: '01', definition: 'Length of the shortest program capable of outputting a given string, quantifying intrinsic randomness.' },
  { term: 'Memory Barrier', domain: 'Architecture', chapterNumber: '12', definition: 'Hardware/compiler fence forbidding unsafe reordering of loads and stores across cores or threads.' },
  { term: 'Memory Corruption', domain: 'Security', chapterNumber: '09', definition: 'Bug class (buffer overflow, use-after-free) violating spatial or temporal memory safety invariants.' },
  { term: 'Minimax & Alpha–Beta', domain: 'Classical AI', chapterNumber: '19', definition: 'Adversarial game-tree search assuming optimal play, pruning provably dominated subtrees exactly.' },
  { term: 'OAuth 2.0 & OIDC', domain: 'Security', chapterNumber: '18', definition: 'Standard protocols separating delegated resource access (OAuth) from signed user identity (OIDC).' },
  { term: 'PKI & Certificate Authority', domain: 'Security', chapterNumber: '18', definition: 'Signed trust hierarchy binding domain or entity identities to verified public encryption keys.' },
  { term: 'Segment Tree / Fenwick Tree', domain: 'Data Structures', chapterNumber: '06', definition: 'Logarithmic trees supporting dynamic range queries alongside point updates over arrays.' },
  { term: 'Two-Phase Commit (2PC)', domain: 'Databases', chapterNumber: '15', definition: 'Blocking atomic commit protocol coordinating prepare votes before broadcasting global commit/abort.' },
  { term: 'ABI & Calling Convention', domain: 'Compilers', chapterNumber: '10', definition: 'Binary contract specifying register assignment, stack alignment, and symbol layout across compiled modules.' },
  { term: 'Adjacency List', domain: 'Graphs & DP', chapterNumber: '08', definition: 'Sparse graph layout storing per-vertex outgoing neighbor lists in O(V + E) space.' },
  { term: 'Ambiguity', domain: 'Automata', chapterNumber: '02', definition: 'Grammar flaw allowing a single valid input string to yield multiple distinct parse trees.' },
  { term: 'Approximation Ratio', domain: 'Complexity', chapterNumber: '04', definition: 'Provable worst-case multiplier bounding how far a fast heuristic solution deviates from optimal.' },
  { term: 'Binary Search', domain: 'Algorithms', chapterNumber: '07', definition: 'O(log n) algorithm halving any sorted or monotonic search interval on every comparison.' },
  { term: 'Cache Stampede', domain: 'Infrastructure', chapterNumber: '17', definition: 'Thundering-herd spike when an expired hot cache key triggers simultaneous redundant backend rebuilds.' },
  { term: 'Cook–Levin Theorem', domain: 'Complexity', chapterNumber: '04', definition: '1971 proof that Boolean satisfiability (SAT) is NP-complete, anchoring polynomial reductions.' },
  { term: 'Cross-Validation', domain: 'Machine Learning', chapterNumber: '20', definition: 'Partitioning data into k rotating train/validation folds to estimate out-of-sample generalization reliably.' },
  { term: 'Decision-Tree Bound', domain: 'Algorithms', chapterNumber: '07', definition: 'Proof that sorting n distinct elements via pairwise comparisons requires $\\Omega(n \\log n)$ worst-case steps.' },
  { term: 'Dependent Types', domain: 'Logic & Types', chapterNumber: '05', definition: 'Expressive types parameterized by runtime values, encoding invariants like exact array lengths statically.' },
  { term: 'Distribution Shift', domain: 'Machine Learning', chapterNumber: '20', definition: 'Degradation caused when deployed input or label distributions diverge from training samples.' },
  { term: 'ECDH / X25519', domain: 'Security', chapterNumber: '18', definition: 'Elliptic-curve Diffie–Hellman exchange providing compact fast key agreement with forward secrecy.' },
  { term: 'Endianness', domain: 'Foundations', chapterNumber: '01', definition: 'Byte-ordering convention placing either most-significant (big) or least-significant (little) byte first.' },
  { term: 'Entanglement', domain: 'Quantum', chapterNumber: '23', definition: 'Non-classical multi-qubit correlation whose joint state cannot factor into independent single qubits.' },
  { term: 'Epipolar Geometry', domain: 'Graphics & Vision', chapterNumber: '22', definition: 'Projective constraint linking corresponding image points across two stereo camera viewpoints.' },
  { term: 'Exploration–Exploitation', domain: 'Classical AI', chapterNumber: '19', definition: 'Sequential decision trade-off between gathering new information and acting on the best known reward.' },
  { term: 'Fencing Token', domain: 'Distributed', chapterNumber: '16', definition: 'Monotonically increasing lease ID letting storage servers reject delayed writes from stale leaders.' },
  { term: 'Gustafson’s Law', domain: 'Architecture', chapterNumber: '12', definition: 'Weak-scaling principle showing parallel speedup grows nearly linearly when problem size scales with cores.' },
  { term: 'Homogeneous Matrix', domain: 'Graphics & Vision', chapterNumber: '22', definition: '4×4 projective matrix unifying 3D translation, rotation, scaling, and perspective into one multiply.' },
  { term: 'Interference', domain: 'Quantum', chapterNumber: '23', definition: 'Cancellation and reinforcement of complex quantum amplitudes driving genuine algorithmic speedups.' },
  { term: 'io_uring / epoll', domain: 'Operating Systems', chapterNumber: '13', definition: 'Linux asynchronous I/O interfaces multiplexing thousands of non-blocking sockets and disk requests per thread.' },
  { term: 'Journaling', domain: 'Operating Systems', chapterNumber: '13', definition: 'Write-ahead filesystem log protecting metadata consistency across sudden crashes or power loss.' },
  { term: 'Liskov Substitution (LSP)', domain: 'Languages', chapterNumber: '09', definition: 'Subtyping contract guaranteeing derived types can safely replace supertypes without breaking callers.' },
  { term: 'Loop Invariant', domain: 'Logic & Types', chapterNumber: '05', definition: 'Assertion holding before and after every loop iteration, anchoring inductive correctness proofs.' },
  { term: 'Max-Flow Min-Cut', domain: 'Graphs & DP', chapterNumber: '08', definition: 'Duality theorem proving maximum network flow equals capacity of its tightest bottleneck cut.' },
  { term: 'MCTS', domain: 'Classical AI', chapterNumber: '19', definition: 'Monte Carlo Tree Search balancing exploration and rollout estimates inside massive game trees.' },
  { term: 'Namespaces & cgroups', domain: 'Infrastructure', chapterNumber: '17', definition: 'Linux kernel primitives isolating container visibility (PID/net/mount) and capping CPU/memory quotas.' },
  { term: 'NAND Completeness', domain: 'Foundations', chapterNumber: '01', definition: 'Property allowing any arbitrary Boolean logic function to be synthesized strictly from NAND gates.' },
  { term: 'NAT', domain: 'Networking', chapterNumber: '14', definition: 'Network Address Translation multiplexing private IPv4 hosts onto shared public addresses via port rewriting.' },
  { term: 'NeRF & Gaussian Splatting', domain: 'Graphics & Vision', chapterNumber: '22', definition: 'Differentiable 3D scene representations synthesizing photorealistic novel views from sparse photographs.' },
  { term: 'Normalization (BCNF)', domain: 'Databases', chapterNumber: '15', definition: 'Relational schema decomposition eliminating redundant dependencies and update/delete anomalies.' },
  { term: 'Observability', domain: 'Engineering', chapterNumber: '11', definition: 'Inspecting internal system behavior from outside via structured logs, metrics, and distributed traces.' },
  { term: 'Open Addressing', domain: 'Data Structures', chapterNumber: '06', definition: 'Hash collision resolution storing all entries inline in one array via probing sequences.' },
  { term: 'Optimal Substructure', domain: 'Graphs & DP', chapterNumber: '08', definition: 'Property where a global optimum builds cleanly from optimal solutions to smaller subproblems.' },
  { term: 'Partial Failure', domain: 'Distributed', chapterNumber: '16', definition: 'Distributed reality where some nodes fail or stall while others stay reachable, unlike atomic single hosts.' },
  { term: 'Pipeline Hazard', domain: 'Architecture', chapterNumber: '12', definition: 'Structural, data, or control dependency forcing a pipelined CPU to stall or speculate.' },
  { term: 'Polynomial Reduction', domain: 'Complexity', chapterNumber: '04', definition: 'Fast transformation mapping problem A onto B to prove B is at least as hard as A.' },
  { term: 'Property-Based Testing', domain: 'Engineering', chapterNumber: '11', definition: 'Testing universal invariants against hundreds of automatically generated randomized edge-case inputs.' },
  { term: 'Pushdown Automaton', domain: 'Automata', chapterNumber: '02', definition: 'Finite-state machine augmented with one unbounded LIFO stack, recognizing context-free languages.' },
  { term: 'Quaternion', domain: 'Graphics & Vision', chapterNumber: '22', definition: 'Four-component unit representation encoding 3D rotations smoothly without Euler gimbal lock.' },
  { term: 'Qubit', domain: 'Quantum', chapterNumber: '23', definition: 'Fundamental quantum information unit residing in normalized complex amplitude superposition $\\alpha|0\\rangle + \\beta|1\\rangle$.' },
  { term: 'Radix Sort', domain: 'Algorithms', chapterNumber: '07', definition: 'Non-comparison stable sort bucketing fixed-width integer digits in linear time relative to key width.' },
  { term: 'Red–Black Tree', domain: 'Data Structures', chapterNumber: '06', definition: 'Self-balancing binary search tree guaranteeing O(log n) worst-case height using colored rotations.' },
  { term: 'Reduction', domain: 'Computability', chapterNumber: '03', definition: 'Transforming one decision problem into another to transfer decidability or hardness proofs.' },
  { term: 'Register Allocation', domain: 'Compilers', chapterNumber: '10', definition: 'Mapping unlimited IR temporaries onto scarce physical CPU registers, often via graph coloring.' },
  { term: 'Residual Connection', domain: 'Deep Learning', chapterNumber: '21', definition: 'Identity skip pathway x + F(x) preserving clean gradient flow across very deep neural stacks.' },
  { term: 'RLHF / DPO', domain: 'Deep Learning', chapterNumber: '21', definition: 'Post-training methods aligning generative models with human preference rankings over candidate outputs.' },
  { term: 'RoPE', domain: 'Deep Learning', chapterNumber: '21', definition: 'Rotary Position Embedding injecting relative token distance into Transformer attention by vector rotation.' },
  { term: 'Side-Channel Attack', domain: 'Security', chapterNumber: '18', definition: 'Recovering secret keys or memory via indirect physical leaks such as cache timing or power draw.' },
  { term: 'SLI / SLO', domain: 'Infrastructure', chapterNumber: '17', definition: 'Service Level Indicators (measured metrics) and Objectives (reliability targets governing error budgets).' },
  { term: 'Speed-of-Light RTT', domain: 'Networking', chapterNumber: '14', definition: 'Irreducible propagation delay floor imposed by electromagnetic signals traveling inside optical fiber.' },
  { term: 'Stability (Sorting)', domain: 'Algorithms', chapterNumber: '07', definition: 'Sorting guarantee preserving original relative order among records sharing identical sort keys.' },
  { term: 'STRIDE', domain: 'Security', chapterNumber: '18', definition: 'Threat-modeling mnemonic checking Spoofing, Tampering, Repudiation, Info disclosure, DoS, and Elevation.' },
  { term: 'Subset Construction', domain: 'Automata', chapterNumber: '02', definition: 'Algorithm converting any NFA into an equivalent DFA whose states represent sets of active NFA states.' },
  { term: 'Sum & Product Types', domain: 'Logic & Types', chapterNumber: '05', definition: 'Algebraic data types pairing choices (tagged unions/OR) and combinations (tuples/structs/AND).' },
  { term: 'Superposition', domain: 'Quantum', chapterNumber: '23', definition: 'Coherent linear combination of basis states with complex amplitudes until measurement collapses output.' },
  { term: 'Superscalar OoO', domain: 'Architecture', chapterNumber: '12', definition: 'CPU design issuing multiple instructions per cycle out of order while retiring strictly in program order.' },
  { term: 'System Call', domain: 'Operating Systems', chapterNumber: '13', definition: 'Controlled hardware trap allowing unprivileged user code to request protected OS kernel services.' },
  { term: 'Technical Debt', domain: 'Engineering', chapterNumber: '11', definition: 'Accumulated design shortcuts trading immediate delivery speed for higher future maintenance friction.' },
  { term: 'Topological Sort', domain: 'Graphs & DP', chapterNumber: '08', definition: 'O(V + E) linear ordering of DAG vertices placing every dependency strictly before its dependents.' },
  { term: 'Union–Find', domain: 'Graphs & DP', chapterNumber: '08', definition: 'Disjoint-set structure answering connectivity queries and merges in near-constant O(α(n)) time.' },
  { term: 'Universal Turing Machine', domain: 'Computability', chapterNumber: '03', definition: 'Single programmable abstract machine simulating any other Turing machine from its encoded description.' },
  { term: 'WCAG Accessibility', domain: 'HCI & Ethics', chapterNumber: '24', definition: 'Web Content Accessibility Guidelines ensuring contrast, keyboard focus, semantics, and screen-reader usability.' },
  { term: 'Weak Generational Hypothesis', domain: 'Compilers', chapterNumber: '10', definition: 'Empirical observation that most allocated heap objects die quickly, driving generational GC efficiency.' },
  { term: 'WebAssembly (Wasm)', domain: 'Compilers', chapterNumber: '10', definition: 'Compact typed portable bytecode executing near-natively inside memory-isolated browser and edge sandboxes.' },
  { term: 'Write-Ahead Log (WAL)', domain: 'Databases', chapterNumber: '15', definition: 'Sequential append-only durability log flushed before mutating index pages so commits survive crashes.' },
  { term: 'Z-Buffer', domain: 'Graphics & Vision', chapterNumber: '22', definition: 'Per-pixel depth array resolving closest visible triangle surfaces during forward rasterization.' }
];

export const CS_QUIZ: QuizQuestion[] = [
  {
    id: 'csq01',
    chapterNumber: '01',
    domain: 'Foundations',
    prompt: 'Why does 0.1 + 0.2 === 0.3 evaluate to false in IEEE 754 binary floating-point arithmetic?',
    options: [
      'One-tenth and two-tenths are repeating fractions in base 2 and get rounded at finite precision.',
      'CPUs randomize least-significant bits for entropy.',
      'Two’s complement cannot represent positive fractions.',
      'Floating-point addition violates commutativity.'
    ],
    correctIndex: 0,
    explanation: 'Just as 1/3 repeats in decimal, 1/10 repeats in binary; rounding at 53 significand bits yields a tiny mismatch.'
  },
  {
    id: 'csq02',
    chapterNumber: '02',
    domain: 'Automata',
    prompt: 'Why can a pure deterministic finite automaton (DFA) never validate arbitrarily deeply nested parentheses?',
    options: [
      'DFAs lack access to ASCII punctuation symbols.',
      'Parentheses require Turing-undecidable diagonalization.',
      'Finite state count cannot count unbounded opening depth without overflowing memory.',
      'NFAs handle nesting while DFAs cannot.'
    ],
    correctIndex: 2,
    explanation: 'Balanced nesting needs unbounded memory (at least a stack in a pushdown automaton), lifting the language to context-free.'
  },
  {
    id: 'csq03',
    chapterNumber: '03',
    domain: 'Computability',
    prompt: 'What practical engineering consequence follows directly from Rice’s theorem?',
    options: [
      'All sorting algorithms require exponential time.',
      'CPUs cannot execute interpreted languages directly.',
      'Hash collisions cannot be reduced below 50%.',
      'No general static analyzer can detect every true semantic bug with zero false alarms.'
    ],
    correctIndex: 3,
    explanation: 'Non-trivial properties of runtime input–output behavior are undecidable, forcing static tools to over- or under-approximate.'
  },
  {
    id: 'csq04',
    chapterNumber: '04',
    domain: 'Complexity',
    prompt: 'If a researcher finds a polynomial-time algorithm for a single NP-complete problem (such as 3-SAT), what follows immediately?',
    options: [
      'Only Boolean logic speeds up; graph problems stay exponential.',
      'Every problem inside NP becomes solvable in polynomial time (P = NP).',
      'The Halting Problem becomes decidable.',
      'Quantum hardware becomes strictly obsolete for physics simulation.'
    ],
    correctIndex: 1,
    explanation: 'By definition, every NP problem reduces in polynomial time to any NP-complete problem.'
  },
  {
    id: 'csq05',
    chapterNumber: '04',
    domain: 'Complexity',
    prompt: 'Which growth class expands fastest as n grows from 10 to 1,000?',
    options: [
      'O(n log n)',
      '$O(n^2)$',
      '$O(2^n)$',
      'O(log n)'
    ],
    correctIndex: 2,
    explanation: 'Exponential growth 2¹⁰⁰⁰ vastly exceeds the number of atoms in the observable universe.'
  },
  {
    id: 'csq06',
    chapterNumber: '05',
    domain: 'Logic & Types',
    prompt: 'Under the Curry–Howard correspondence, what logical connective maps directly to a tagged union / sum type (Either<A, B>)?',
    options: [
      'Disjunction (A ∨ B)',
      'Conjunction (A ∧ B)',
      'Universal quantification (∀)',
      'Equality (=)'
    ],
    correctIndex: 0,
    explanation: 'A sum type holds either an A or a B—mirroring logical OR; structs/tuples mirror logical AND.'
  },
  {
    id: 'csq07',
    chapterNumber: '23',
    domain: 'Quantum',
    prompt: 'What physical mechanism enables genuine quantum algorithmic speedups over classical computation?',
    options: [
      'Reading every parallel superposition state simultaneously in one measurement.',
      'Cloning unknown qubits across unlimited registers.',
      'Eliminating Big-O scaling for every NP-hard problem.',
      'Constructive and destructive interference of complex probability amplitudes before measurement.'
    ],
    correctIndex: 3,
    explanation: 'Measurement collapses to one sample; unitary gates interfere wrong paths destructively to amplify right answers.'
  },
  {
    id: 'csq08',
    chapterNumber: '06',
    domain: 'Data Structures',
    prompt: 'Why do relational database indexes overwhelmingly use B+ trees rather than standard Red–Black trees?',
    options: [
      'Red–Black trees cannot keep keys sorted.',
      'High-fanout B+ tree pages align with disk/SSD blocks, cutting random reads to depth 3–4.',
      'B+ trees avoid storing any keys.',
      'Hash tables handle range scans faster.'
    ],
    correctIndex: 1,
    explanation: 'Minimizing disk/SSD page hops and linking leaf pages sequentially dominates real storage latency.'
  },
  {
    id: 'csq09',
    chapterNumber: '06',
    domain: 'Data Structures',
    prompt: 'If a Bloom filter returns "not present" for a queried key, what can you conclude with certainty?',
    options: [
      'The key might still exist in the set (1% false-negative rate).',
      'The hash table must resize immediately.',
      'The key is definitely absent from the set.',
      'All bits in the array are set to 1.'
    ],
    correctIndex: 2,
    explanation: 'Bloom filters never produce false negatives; a single unset bit proves the key was never inserted.'
  },
  {
    id: 'csq10',
    chapterNumber: '07',
    domain: 'Algorithms',
    prompt: 'What is the provable worst-case lower bound on pairwise comparisons required to sort n arbitrary distinct elements?',
    options: [
      '$\\Omega(n \\log n)$',
      '$\\Omega(n)$',
      '$\\Omega(n^2)$',
      '$\\Omega(\\log n)$'
    ],
    correctIndex: 0,
    explanation: 'A binary decision tree must separate n! leaves, requiring height at least $\\log_2(n!) = \\Omega(n \\log n)$.'
  },
  {
    id: 'csq11',
    chapterNumber: '08',
    domain: 'Graphs & DP',
    prompt: 'Why can Dijkstra’s algorithm produce incorrect shortest paths on graphs containing negative edge weights?',
    options: [
      'Binary heaps refuse negative integer comparisons.',
      'Negative weights force adjacency matrices to become dense.',
      'Breadth-first search solves negative weights faster.',
      'It locks in minimum tentative vertices irreversibly before a later negative edge can lower their true cost.'
    ],
    correctIndex: 3,
    explanation: 'Greedy settling assumes future path extensions never decrease total distance; Bellman–Ford handles negative edges.'
  },
  {
    id: 'csq12',
    chapterNumber: '08',
    domain: 'Graphs & DP',
    prompt: 'Which two properties justify applying dynamic programming instead of greedy search?',
    options: [
      'Random pivots and zero memory',
      'Optimal substructure and overlapping subproblems',
      'Constant space and stack overflow',
      'Negative cycles and bipartite matching'
    ],
    correctIndex: 1,
    explanation: 'Caching shared optimal sub-results converts redundant exponential recursion into polynomial tables.'
  },
  {
    id: 'csq13',
    chapterNumber: '09',
    domain: 'Languages',
    prompt: 'How does Rust’s ownership and borrow checker prevent data races and use-after-free bugs without a garbage collector?',
    options: [
      'By running every thread sequentially on one CPU core.',
      'By allocating all variables on disk swap.',
      'By enforcing statically that references are either uniquely mutable OR multiply shared immutable.',
      'By ignoring pointer aliasing inside loops.'
    ],
    correctIndex: 2,
    explanation: 'Excluding simultaneous shared + mutable aliasing at compile time eliminates races and dangling frees cleanly.'
  },
  {
    id: 'csq14',
    chapterNumber: '10',
    domain: 'Compilers',
    prompt: 'What key advantage motivates converting compiler code into Static Single Assignment (SSA) intermediate form?',
    options: [
      'Assigning each variable once makes def–use chains explicit, sharply simplifying dataflow optimizations.',
      'It compresses executables to zero bytes.',
      'It removes the need for registers on hardware.',
      'It prevents syntax errors during lexing.'
    ],
    correctIndex: 0,
    explanation: 'Explicit single definitions make dead-code removal, value numbering, constant propagation, and liveness analysis direct.'
  },
  {
    id: 'csq15',
    chapterNumber: '11',
    domain: 'Engineering',
    prompt: 'How does property-based testing complement traditional hand-written example unit tests?',
    options: [
      'It compiles code faster without assertions.',
      'It eliminates continuous integration pipelines.',
      'It proves total program halting formally.',
      'It generates hundreds of randomized adversarial inputs verifying universal algebraic invariants.'
    ],
    correctIndex: 3,
    explanation: 'Automated generators uncover subtle edge cases (empty slices, overflow boundaries, Unicode quirks) missed by examples.'
  },
  {
    id: 'csq16',
    chapterNumber: '12',
    domain: 'Architecture',
    prompt: 'By Amdahl’s law, if 10% of a workload must execute strictly sequentially, what is the maximum theoretical speedup even with infinite CPU cores?',
    options: [
      '90×',
      '10×',
      '100×',
      'Unlimited'
    ],
    correctIndex: 1,
    explanation: '$1 / (0.10 + 0.90/\\infty) = 1 / 0.10 = 10\\times$ hard ceiling.'
  },
  {
    id: 'csq17',
    chapterNumber: '13',
    domain: 'Operating Systems',
    prompt: 'Which practical rule deterministically breaks the circular-wait condition to prevent lock deadlocks?',
    options: [
      'Spin endlessly without backoff.',
      'Replace virtual memory with flat physical RAM.',
      'Acquire multiple locks strictly in one canonical global order.',
      'Spawn extra threads per request.'
    ],
    correctIndex: 2,
    explanation: 'Strict lock ordering forbids cycles inside the wait-for graph, making Coffman circular wait impossible.'
  },
  {
    id: 'csq18',
    chapterNumber: '14',
    domain: 'Networking',
    prompt: 'What major transport limitation of HTTP/2-over-TCP led HTTP/3 to adopt QUIC atop UDP?',
    options: [
      'TCP head-of-line blocking stalls every multiplexed stream behind a single lost packet.',
      'TCP cannot send JSON text.',
      'UDP automatically encrypts payloads without TLS.',
      'BGP drops all port 443 traffic.'
    ],
    correctIndex: 0,
    explanation: 'QUIC multiplexes independent streams over UDP so loss on one stream never stalls unrelated ones.'
  },
  {
    id: 'csq19',
    chapterNumber: '15',
    domain: 'Databases',
    prompt: 'Why do write-heavy databases like RocksDB and Cassandra favor LSM-trees over in-place B+ trees?',
    options: [
      'LSM-trees delete indexes entirely.',
      'B+ trees cannot survive crash recovery.',
      'LSM-trees guarantee zero disk space usage.',
      'They convert random mutations into sequential in-memory flushes and batched SSTable compactions.'
    ],
    correctIndex: 3,
    explanation: 'Sequential appends saturate write bandwidth far more efficiently than scattered random page overwrites.'
  },
  {
    id: 'csq20',
    chapterNumber: '16',
    domain: 'Distributed',
    prompt: 'How many total voting nodes are required to tolerate f crash failures in Raft or Paxos consensus?',
    options: [
      'f + 1',
      '2f + 1',
      '3f + 1',
      '$f^2$'
    ],
    correctIndex: 1,
    explanation: 'Majority quorums guarantee any two quorums intersect in at least one node (3f + 1 is for Byzantine malicious faults).'
  },
  {
    id: 'csq21',
    chapterNumber: '16',
    domain: 'Distributed',
    prompt: 'Because asynchronous networks drop ACKs unpredictably, how do reliable APIs approximate "exactly-once" payment execution?',
    options: [
      'By disabling all timeouts.',
      'By trusting wall-clock timestamps across servers.',
      'By combining at-least-once retries with idempotent server-side request keys.',
      'By lowering TCP window size to 1 byte.'
    ],
    correctIndex: 2,
    explanation: 'Retrying safely with a unique deduplicated operation ID guarantees the side effect executes once.'
  },
  {
    id: 'csq22',
    chapterNumber: '17',
    domain: 'Infrastructure',
    prompt: 'A request fans out in parallel to 100 microservices, each independently taking >50 ms only 1% of the time (p99 = 50 ms). Roughly what share of user requests wait >50 ms?',
    options: [
      '~63%',
      '~1%',
      '~10%',
      '~99%'
    ],
    correctIndex: 0,
    explanation: 'Tail-at-scale amplification: $1 - 0.99^{100} \\approx 0.634$ (~63% of overall requests hit at least one slow shard).'
  },
  {
    id: 'csq23',
    chapterNumber: '18',
    domain: 'Security',
    prompt: 'Why should password storage use Argon2id with unique random salts instead of bare SHA-256?',
    options: [
      'SHA-256 is reversible.',
      'Argon2id skips hashing entirely.',
      'Salts replace TLS encryption on the wire.',
      'SHA-256 is deliberately blazing fast on GPUs, enabling billions of guesses per second; Argon2id adds memory-hard cost.'
    ],
    correctIndex: 3,
    explanation: 'Unique salts defeat rainbow tables while memory-hard work sharply throttles offline brute-force rigs.'
  },
  {
    id: 'csq24',
    chapterNumber: '19',
    domain: 'Classical AI',
    prompt: 'How does alpha–beta pruning accelerate Minimax game-tree search?',
    options: [
      'It drops random leaf evaluations approximately.',
      'It skips provably irrelevant branches that cannot beat an already guaranteed bound, leaving the final move identical.',
      'It converts two-player games into linear regression.',
      'It eliminates evaluation heuristics completely.'
    ],
    correctIndex: 1,
    explanation: 'Pruning avoids wasted exploration without sacrificing exact Minimax optimality.'
  },
  {
    id: 'csq25',
    chapterNumber: '20',
    domain: 'Machine Learning',
    prompt: 'Normalizing features using the mean and standard deviation computed over the entire dataset BEFORE train/test splitting causes:',
    options: [
      'Reduced bias with zero downsides.',
      'Automatic L1 sparsity.',
      'Data leakage that inflates reported validation performance.',
      'Convexity guarantee.'
    ],
    correctIndex: 2,
    explanation: 'Fit scalers, imputers, and selectors strictly on training folds so test distributions stay unseen.'
  },
  {
    id: 'csq26',
    chapterNumber: '21',
    domain: 'Deep Learning',
    prompt: 'Which architectural innovation lets Transformers route information across distant tokens in parallel without sequential recurrence?',
    options: [
      'Scaled dot-product self-attention',
      '2×2 Max Pooling',
      'Random forest bagging',
      'Linear hash probing'
    ],
    correctIndex: 0,
    explanation: 'All-pairs attention computes contextual weights directly in parallel, replacing sequential RNN bottlenecks.'
  },
  {
    id: 'csq27',
    chapterNumber: '22',
    domain: 'Graphics & Vision',
    prompt: 'According to the Nyquist–Shannon sampling theorem, what causes jagged aliasing artifacts when rendering crisp diagonal edges?',
    options: [
      'GPU shader precision overflow.',
      'Missing TCP congestion control.',
      'Excessive Z-buffer depth bits.',
      'High-frequency visual transitions exceeding half the discrete pixel sampling rate.'
    ],
    correctIndex: 3,
    explanation: 'Undersampled high frequencies fold back into false low-frequency stair-stepping patterns.'
  },
  {
    id: 'csq28',
    chapterNumber: '24',
    domain: 'HCI & Ethics',
    prompt: 'What do algorithmic fairness impossibility theorems prove when two demographic groups have unequal base rates?',
    options: [
      'Collecting larger datasets automatically satisfies every fairness metric simultaneously.',
      'No imperfect classifier can simultaneously satisfy calibration, equal false-positive rates, and equal false-negative rates.',
      'Differential privacy removes all base-rate gaps.',
      'Fitts’s law predicts model bias.'
    ],
    correctIndex: 1,
    explanation: 'Competing mathematical fairness definitions conflict under differing base rates, requiring explicit human policy trade-offs.'
  },
  {
    id: 'csq29',
    chapterNumber: '16',
    domain: 'Distributed',
    prompt: 'What fundamental limit does the FLP impossibility theorem (1985) establish for distributed consensus?',
    options: [
      'Distributed nodes can never communicate over fiber optics.',
      'Byzantine nodes can be tolerated with f + 1 replicas.',
      'No deterministic consensus protocol guarantees termination in a purely asynchronous network if even one node may crash.',
      'Vector clocks consume exponential disk space.'
    ],
    correctIndex: 2,
    explanation: 'Safety can always be preserved, so real protocols (Raft, Paxos) rely on partial synchrony and randomized timeouts to achieve liveness.'
  },
  {
    id: 'csq30',
    chapterNumber: '07',
    domain: 'Algorithms',
    prompt: 'How does the Fast Fourier Transform (FFT) accelerate signal spectral analysis and polynomial multiplication?',
    options: [
      'By exploiting roots-of-unity symmetry via divide-and-conquer to lower complexity from $O(n^2)$ to $O(n \\log n)$.',
      'By rounding all coefficients to zero.',
      'By replacing recursion with a hash table.',
      'By running strictly on quantum qubits.'
    ],
    correctIndex: 0,
    explanation: 'Cooley–Tukey splits even and odd terms recursively, turning quadratic convolutions into O(n log n) pointwise multiplies.'
  },
  {
    id: 'csq31',
    chapterNumber: '15',
    domain: 'Databases',
    prompt: 'What major operational vulnerability occurs in Two-Phase Commit (2PC) if the coordinator crashes right after collecting "yes" votes?',
    options: [
      'Shards silently drop their historical tables.',
      'Read Committed automatically upgrades to Serializable.',
      'Write-ahead logs stop compressing.',
      'Participating shards must block holding locks indefinitely until the coordinator recovers.'
    ],
    correctIndex: 3,
    explanation: 'Once a participant votes prepared, it cannot unilaterally abort or commit safely—making 2PC a blocking protocol.'
  },
  {
    id: 'csq32',
    chapterNumber: '01',
    domain: 'Foundations',
    prompt: 'How does signed integer overflow in C and C++ differ from unsigned integer overflow?',
    options: [
      'Signed integers saturate cleanly at INT_MAX.',
      'Unsigned wraps modulo $2^n$ by standard definition, whereas signed overflow is undefined behavior permitting optimizers to discard checks.',
      'Signed overflow triggers automatic garbage collection.',
      'There is zero semantic difference under any compiler.'
    ],
    correctIndex: 1,
    explanation: 'Hardware two’s complement wraps, but C/C++ treat signed overflow as undefined behavior—use explicit bounds checks or wrapping primitives.'
  },
  {
    id: 'csq33',
    chapterNumber: '02',
    domain: 'Automata',
    prompt: 'Why can backtracking regex engines suffer catastrophic ReDoS slowdowns while pure DFA-based engines guarantee linear scanning?',
    options: [
      'Backtracking extensions exit the regular class and can explore exponentially many match paths on crafted inputs.',
      'DFAs run exclusively on GPUs.',
      'Pure regular expressions prohibit repetition operators.',
      'Backtracking engines ignore character encoding limits.'
    ],
    correctIndex: 0,
    explanation: 'Thompson NFA/DFA engines track active state sets in O(n·m) worst-case time, avoiding exponential backtracking.'
  },
  {
    id: 'csq34',
    chapterNumber: '05',
    domain: 'Logic & Types',
    prompt: 'What two properties together establish formal type soundness ("well-typed programs cannot go wrong")?',
    options: [
      'Recursion and laziness',
      'Polymorphism and inheritance',
      'Progress and preservation',
      'Soundness and completeness of SAT'
    ],
    correctIndex: 2,
    explanation: 'Progress ensures well-typed expressions are values or can step; preservation ensures stepping keeps their type valid.'
  },
  {
    id: 'csq35',
    chapterNumber: '23',
    domain: 'Quantum',
    prompt: 'What speedup does Grover’s quantum algorithm provide for unstructured search over N items?',
    options: [
      'Constant O(1) lookup',
      'Exponential O(log N)',
      'Zero improvement over classical search',
      'Quadratic $O(\\sqrt{N})$ via amplitude amplification'
    ],
    correctIndex: 3,
    explanation: 'Grover halves effective symmetric key entropy (e.g., AES-256 retains ~128-bit resistance), unlike Shor’s exponential factoring break.'
  },
  {
    id: 'csq36',
    chapterNumber: '10',
    domain: 'Compilers',
    prompt: 'Which empirical pattern allows generational garbage collectors to reclaim most dead memory rapidly?',
    options: [
      'Long-lived objects never contain pointers.',
      'Most allocated objects die very quickly (weak generational hypothesis).',
      'Heap memory allocates linearly on the CPU register file.',
      'Reference cycles occur only in static arrays.'
    ],
    correctIndex: 1,
    explanation: 'Concentrating frequent minor collections on a small nursery keeps GC throughput high and pause times short.'
  },
  {
    id: 'csq37',
    chapterNumber: '12',
    domain: 'Architecture',
    prompt: 'What causes "false sharing" slowdowns across two CPU cores updating completely independent variables?',
    options: [
      'Both cores accidentally overwrite the same memory address.',
      'Virtual memory maps both threads to identical stack pointers.',
      'Both variables sit inside the same 64-byte cache line, triggering coherence invalidation ping-pong.',
      'Branch prediction disables L1 caches globally.'
    ],
    correctIndex: 2,
    explanation: 'MESI tracks coherence per cache line, not per variable—padding or aligning hot per-thread counters prevents ping-pong.'
  },
  {
    id: 'csq38',
    chapterNumber: '13',
    domain: 'Operating Systems',
    prompt: 'Why is Unix fork() typically near-instantaneous even when a parent process occupies gigabytes of RAM?',
    options: [
      'Copy-on-write shares physical memory pages read-only until either process mutates a page.',
      'It moves all parent RAM synchronously to SSD swap first.',
      'It copies pages using UDP datagrams.',
      'Child processes share the parent’s mutable heap indefinitely.'
    ],
    correctIndex: 0,
    explanation: 'Marking shared page-table entries read-only defers physical duplication exclusively to pages that are actually written.'
  },
  {
    id: 'csq39',
    chapterNumber: '18',
    domain: 'Security',
    prompt: 'What specific protection does ephemeral ECDHE forward secrecy provide inside TLS 1.3?',
    options: [
      'It prevents phishing websites from registering lookalike domains.',
      'It eliminates the need for symmetric encryption after handshake.',
      'It makes passwords immune to reuse across sites.',
      'Compromising the server’s long-term private key later cannot decrypt previously recorded sessions.'
    ],
    correctIndex: 3,
    explanation: 'Discarding per-session ephemeral key pairs guarantees past traffic remains confidential even after future key theft.'
  },
  {
    id: 'csq40',
    chapterNumber: '22',
    domain: 'Graphics & Vision',
    prompt: 'Why do 3D game engines and robotics stacks generally store orientations as unit quaternions instead of Euler angles?',
    options: [
      'Euler angles cannot rotate objects around the Z axis.',
      'Quaternions avoid gimbal lock singularities and support smooth spherical linear interpolation (SLERP).',
      'Quaternions require half as many bytes as 2D coordinates.',
      'GPUs cannot multiply 4×4 matrices.'
    ],
    correctIndex: 1,
    explanation: 'When two Euler axes align, a degree of freedom vanishes (gimbal lock); unit quaternions represent SO(3) smoothly.'
  }
];
