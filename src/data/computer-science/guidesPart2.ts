import type { ChapterGuideMap } from '../depthHelper';

export const CS_GUIDES_PART_2: ChapterGuideMap = {
  'cs-13': {
    fromScratch: [
      'Inside every CPU chip sits a tiny factory floor: **registers** (hands holding one number right now), an **ALU** (calculator adding/multiplying), a **control unit** (foreman reading instructions), and a pyramid of **caches** (L1, L2, L3) acting as increasingly bigger desks between the blazingly fast CPU and slower main memory (RAM).',
      'Why does that pyramid matter so much? Fetching from RAM takes roughly **100 nanoseconds**—an eternity when a 3 GHz CPU ticks every **0.3 nanoseconds**! Keeping data you just touched close by (*locality*) speeds programs up by $10\\times$ to $100\\times$.'
    ],
    analogy: 'Think of a carpenter: L1 cache is the screwdriver in your hand (1 second), RAM is the toolbox across the garage (3 minutes), an SSD is the hardware store down the street (2 hours), and the network is shipping a part from another city (days).',
    workedExample: {
      title: 'Row-Major vs. Column-Major Matrix Sum Speedup',
      setup: 'Sum a giant $8{,}192 \\times 8{,}192$ grid of 4-byte integers stored row by row in memory (`256 MB`).',
      steps: [
        'Each CPU cache fetch pulls a **64-byte cache line** = 16 consecutive integers at once.',
        '**Row-by-row loop (`a[i][j]`):** uses all 16 numbers from every fetched line before grabbing the next—only $1/16$ cache miss rate, plus automatic hardware prefetching.',
        '**Column-by-column loop (`a[j][i]`):** jumps forward by $32{,}768$ bytes every single read—uses just **1 integer per 64-byte fetch** and throws the other 15 away!',
        'Exact same code, exact same $O(N^2)$ Big-O complexity—yet row-by-row typically runs **$8$–$20\\times$ faster**!'
      ],
      result: 'Respecting physical memory layout turns "slow code" into blazing speed without changing a single math operation.'
    },
    deepDive: [
      'Modern superscalar CPUs squeeze instruction-level parallelism via deep *pipelines*, out-of-order execution (Tomasulo’s algorithm), register renaming, and *speculative branch prediction*—guessing which `if` branch runs before the condition finishes computing. (Mispredictions flush the pipeline costing ~15–20 cycles; Spectre/Meltdown exploited transient execution side-channels in those caches!)',
      'As Dennard voltage scaling ended around 2006, single-core clocks plateaued around 3–5 GHz, shifting industry toward multicore chips, SIMD vector lanes (AVX/NEON), and massively parallel GPUs/TPUs tuned for matrix multiplication density.'
    ],
    commonPitfall: 'Optimizing micro-instructions before checking memory access patterns or algorithmic complexity. One extra cache miss costs hundreds of arithmetic additions!',
    frontier: 'Chiplets, high-bandwidth stacked memory (HBM), and neuromorphic/optical interconnects attack the "memory wall"—where moving bytes now burns far more energy than computing on them.'
  },
  'cs-14': {
    fromScratch: [
      'Your laptop feels like it runs 20 apps at once smoothly—even on a 4-core CPU—because the **Operating System (OS)** plays master juggler. It slices time into tiny millisecond turns (*processes/threads*), isolates apps inside private pretend memory addresses (*virtual memory*), and protects hardware from buggy or malicious code.',
      '**Concurrency** is the hard part: when two threads update the same bank balance at the exact same nanosecond, one update can silently overwrite the other (*race condition*)!'
    ],
    analogy: 'Virtual memory gives every apartment tenant the illusion they own the entire building floor; the OS kernel acts as landlord, mapping each private door cleanly onto real physical rooms while locking neighbors out.',
    workedExample: {
      title: 'Catching a Classic Two-Thread Lost-Update Race',
      setup: 'Shared `balance = 100`. Thread A and Thread B both run `balance = balance + 10` simultaneously.',
      steps: [
        'Each line compiles into 3 separate CPU steps: `LOAD` balance into register, `ADD 10`, `STORE` back to memory.',
        'Interleaving: Thread A runs `LOAD` ($100$). OS switches to Thread B, which runs `LOAD` ($100$), `ADD` ($110$), `STORE` ($110$).',
        'OS switches back to Thread A, which still holds stale `100` in its register—runs `ADD` ($110$) and `STORE` ($110$)!',
        'Two deposits of $10 occurred, yet final balance is **`110` instead of `120`**—\\$10 vanished into thin air!'
      ],
      result: 'Protect shared mutations with atomic CPU instructions (`fetch_add`), mutex locks, or message passing—never assume `x += 1` is indivisible!'
    },
    deepDive: [
      'Deadlocks require all four Coffman conditions simultaneously: *mutual exclusion*, *hold and wait*, *no preemption*, and *circular wait*—breaking just one (most cleanly, imposing a strict global lock-acquisition order) guarantees deadlock freedom. Hardware page tables paired with the TLB translate virtual-to-physical pages on every memory access, enabling copy-on-write forks, demand paging, and memory-mapped files.',
      'Scheduling trades throughput against tail latency (CFS/EEVDF fair queueing in Linux); asynchronous event loops (`epoll`/`io_uring`) avoid thread-stack overhead when juggling tens of thousands of mostly-idle network sockets.'
    ],
    commonPitfall: 'Assuming adding more locks makes concurrent code automatically safe—acquiring lock A then B on one thread and B then A on another reliably freezes the entire program in deadlock!',
    frontier: 'Unikernels, WebAssembly sandboxes, and `io_uring` zero-copy kernel rings are reshaping cloud isolation and microsecond I/O overhead.'
  },
  'cs-15': {
    fromScratch: [
      'When you type a web address, your message is chopped into tiny labeled envelopes called **packets**. Routers across the globe bounce each envelope independently toward its destination—much like postcards taking slightly different highway routes and getting reassembled in order on arrival.',
      'The Internet succeeds because of **layering**: *IP* just handles best-effort addressing and routing; *TCP* guarantees missing packets are resent in exact order while backing off politely during congestion; *TLS* encrypts contents privately; *HTTP* formats web requests cleanly.'
    ],
    analogy: 'Think of postal mail: you write a letter (HTTP), seal it in a tamper-proof lockbox (TLS), track numbered boxes with return receipts (TCP), slap on street addresses (IP), and let trucks, planes, and ships carry them (Ethernet/Wi-Fi).',
    workedExample: {
      title: 'Why Latency Hurts Even on a 1 Gbps Fiber Line',
      setup: 'Download a tiny `100 KB` webpage from a server $100\\text{ ms}$ round-trip away (e.g., across an ocean) using naive serial round-trips.',
      steps: [
        'Actual data transfer time at $1\\text{ Gbps}$: $800{,}000\\text{ bits} / 10^9\\text{ bps} = \\mathbf{0.8\\text{ ms}}$!',
        'Setup handshakes first: DNS lookup ($100\\text{ ms}$) + TCP handshake ($100\\text{ ms}$) + TLS 1.3 handshake ($100\\text{ ms}$) + HTTP request/response ($100\\text{ ms}$) = **$400\\text{ ms}$**!',
        'Even paying for $10\\times$ faster bandwidth cuts the load from $400.8\\text{ ms}$ to $400.08\\text{ ms}$—virtually zero improvement!',
        'Real speedup comes from cutting *round-trips* (CDNs closer to users, HTTP/2 multiplexing, TLS 0-RTT, QUIC/HTTP/3).'
      ],
      result: 'Speed of light caps latency; bandwidth helps big video files, while round-trip distance dominates everyday web snappiness.'
    },
    deepDive: [
      'TCP congestion control relies on AIMD (Additive Increase, Multiplicative Decrease): ramping the sending window linearly by $+1$ MSS/RTT while probing capacity, then halving immediately on loss (Reno/CUBIC)—provably converging toward fair bandwidth sharing across competing flows. Newer BBR estimates bottleneck bandwidth and minimum RTT directly to avoid filling router queues (*bufferbloat*).',
      'Global routing uses **BGP** (Border Gateway Protocol) across Autonomous Systems using policy-based path vectors—famously lacking built-in cryptographic origin verification historically, motivating RPKI route-origin validation.'
    ],
    commonPitfall: 'Confusing **bandwidth** (width of the pipe: gallons/sec) with **latency** (travel time through the pipe: seconds from faucet to glass). Doubling fiber speed does *not* make light travel faster across the Pacific!',
    frontier: 'QUIC (HTTP/3 over UDP) collapses TCP+TLS handshakes and eliminates head-of-line blocking when a single packet drops, while low-Earth-orbit satellite meshes shorten intercontinental routes.'
  },
  'cs-16': {
    fromScratch: [
      'A database’s core promise is breathtakingly hard: let thousands of users read and edit data at once, survive a sudden power plug being yanked mid-sentence, and *never* lose or scramble a single confirmed dollar!',
      'To deliver **ACID** guarantees (*Atomicity, Consistency, Isolation, Durability*), databases write every intent first to an append-only notebook called a **Write-Ahead Log (WAL)** before touching main files—and maintain fast sorted indexes (**B-trees** or **LSM-trees**) so queries find one row in millions instantly.'
    ],
    analogy: 'Think of a bank teller writing every deposit in a numbered permanent ink journal (*WAL*) *before* updating the filing cabinet (*B-tree*). If the lights go out halfway through filing, the teller reads the ink journal when power returns and finishes cleanly.',
    workedExample: {
      title: 'Why an Unindexed Query Crawls—and One Index Makes It Instant',
      setup: 'Search `SELECT * FROM orders WHERE email = "ada@example.org"` on $10{,}000{,}000$ rows (~2 GB table).',
      steps: [
        'Without an index: database performs a **Full Table Scan**—reading all 2 GB from storage (~250,000 disk pages, taking several seconds).',
        'Add a B+ tree index on `email` with branching factor ~500: tree height is just $\\lceil \\log_{500}(10^7)\\rceil = \\mathbf{3}$ levels!',
        'Lookup traverses Root $\\to$ Branch $\\to$ Leaf $\\to$ Exact Row: **4 page reads** instead of 250,000—finishing in **$<1\\text{ ms}$**!',
        'Trade-off: every `INSERT`/`UPDATE` must now update the index too, slowing writes slightly and using extra disk space.'
      ],
      result: 'Indexing shifts cost from every read to occasional writes—turning seconds into sub-milliseconds.'
    },
    deepDive: [
      'Storage engines bifurcate into **B+ trees** (update-in-place, superior read latency and range scans; PostgreSQL, InnoDB) and **LSM-trees** (append-only memtable + sorted SSTables + background compaction; RocksDB, Cassandra—turning random writes into fast sequential disk I/O at the cost of read/write amplification trade-offs).',
      'Isolation levels (`Read Committed`, `Snapshot Isolation / MVCC`, `Serializable`) prevent distinct anomalies: dirty reads, fuzzy reads, *write skew* (two transactions read overlapping rows and write disjoint rows violating an invariant!). Multi-Version Concurrency Control keeps old row snapshots so readers never block writers; true serializability uses 2PL or Serializable Snapshot Isolation (SSI).'
    ],
    commonPitfall: 'Trusting `Read Committed` (Postgres default) or `Snapshot Isolation` to prevent double-spending or overbooking! Always enforce uniqueness/balance invariants via DB constraints, `SELECT ... FOR UPDATE`, atomic conditional updates, or `SERIALIZABLE` retries.',
    frontier: 'Disaggregated cloud-native databases decouple stateless compute from shared log-structured object storage, while hybrid HTAP engines serve transactional writes and columnar analytics simultaneously.'
  },
  'cs-17': {
    fromScratch: [
      'On a single computer, memory is reliable and clocks agree. Spread your app across 50 servers in 3 cities and *everything* breaks weirdly: cables cut in half, packets arrive twice or 10 seconds late, server clocks drift out of sync, and a silent frozen machine looks identical to a dead one!',
      'The **CAP theorem** sums up the painful trade-off when a network cable snaps (**Partition**): you must choose between **Consistency** (refuse to answer until everyone agrees on the newest truth) or **Availability** (keep answering right away using possibly stale data).'
    ],
    analogy: 'Two cashiers managing one store ledger during a phone outage: either they freeze sales until the line reconnects (CP—safe, temporarily unavailable) or both keep selling from their last known sheet and reconcile oversold items later (AP—available, eventually consistent).',
    workedExample: {
      title: 'How Raft Reaches Safe Majority Agreement (Quorum)',
      setup: 'A 5-server database cluster stores one critical config value. Two servers lose power right as a write arrives.',
      steps: [
        'Raft requires a **strict majority quorum**: $\\lfloor 5/2 \\rfloor + 1 = \\mathbf{3}$ servers must save a log entry before confirming it committed.',
        'With 3 healthy servers still running, the leader writes the new value to all 3—majority reached! Write succeeds safely.',
        'Why is 2-of-5 forbidden? Because two *split-brain* islands (2 servers vs. 3 servers) can never both hold a majority—by Pigeonhole Principle, **any two majorities overlap on at least 1 server**!',
        'When the 2 downed servers reboot, that overlapping survivor forces them to catch up to the exact winning log.'
      ],
      result: 'Quorum math ($Q_R + Q_W > N$) prevents split-brain corruption automatically—tolerating $f$ crashes with $2f + 1$ nodes.'
    },
    deepDive: [
      'The FLP Impossibility result (Fischer–Lynch–Paterson, 1985) proves no deterministic protocol guarantees both safety and liveness in a *fully asynchronous* network with even one unannounced crash failure. Consensus protocols (Paxos, Raft, PBFT for Byzantine malicious actors tolerating $f$ traitors with $3f+1$ nodes) guarantee **safety always** and achieve liveness using randomized election timeouts assuming partial synchrony.',
      'PACELC refines CAP for normal healthy days: *even with no partition (E)*, distributed stores trade **Latency** (answer locally fast) against **Consistency** (wait for cross-ocean quorum sync). CRDTs (Conflict-free Replicated Data Types) enable offline-first collaborative editors (Google Docs/Figma alternatives) to merge concurrent edits mathematically identically in any order without central coordination!'
    ],
    commonPitfall: 'Comparing raw wall-clock timestamps (`Date.now()`) across different servers to decide "which edit happened last." NTP clock skew jumps forward and backward—use logical **Lamport clocks**, **vector clocks**, or sequence numbers from a consensus log instead.',
    frontier: 'Formal specification languages (TLA+) and deterministic network fault simulators verify subtle consensus edge cases before a single production byte is written.'
  },
  'cs-18': {
    fromScratch: [
      'Performance engineering starts with **measuring, never guessing**. Intuition lies constantly about where time goes; profilers, flame graphs, and latency percentiles reveal the real bottleneck in seconds.',
      'A crucial rule of user experience is tracking **tail latency** ($p99$: the slowest 1% of requests), not just averages! If one webpage triggers 20 backend calls in parallel, even a 1% chance of a slow call hits nearly **1 in 5 real users**!'
    ],
    analogy: 'Checking your average travel time across 100 commutes hides the 3 days a bridge closed and made you 2 hours late—tail latency measures those painful worst-case trips explicitly.',
    workedExample: {
      title: 'Why Parallel Fan-Out Multiplies $p99$ Tail Latency',
      setup: 'A single search request queries $m = 50$ independent shard servers in parallel. Each shard responds fast $99\\%$ of the time, and takes 2 seconds $1\\%$ of the time ($p99 = 2\\text{ s}$).',
      steps: [
        'Chance one single shard finishes fast: $0.99$.',
        'Chance **all 50** shards finish fast simultaneously: $0.99^{50} \\approx 0.605$ ($60.5\\%$).',
        'Chance at least one shard stalls and forces the *entire* user page to wait 2 seconds: $1 - 0.605 = \\mathbf{39.5\\%}$!',
        'Fix with *hedged requests* (send a duplicate request to a replica if the first doesn’t reply in $p95$ time) or degrade partial results cleanly.'
      ],
      result: 'In fan-out architectures, the **median user** experiences the shards’ **$p99$** tail latency!'
    },
    deepDive: [
      'Little’s Law ($L = \\lambda W$) links average concurrency ($L$), arrival rate ($\\lambda$), and response time ($W$) cleanly for *any* stable queueing system. Crucially, Kingman’s queueing approximation shows wait times explode nonlinearly as utilization $\\rho \\to 100\\%$ (proportional to $\\frac{\\rho}{1 - \\rho}$)—explaining why running servers at 95% CPU causes catastrophic queue spikes compared to 70%!',
      'Amdahl’s Law caps parallel speedup: if fraction $s$ of a task is strictly sequential, even infinite CPUs cap speedup at $1/s$ (e.g., 10% serial work caps speedup at **$10\\times$** max!). Cloud architectures rely on horizontal autoscaling, idempotent retries with exponential backoff + jitter (avoiding thundering herds), and circuit breakers.'
    ],
    commonPitfall: 'Retrying failed backend requests immediately in a tight loop during an outage. That creates a **retry storm** multiplying traffic $10\\times$ right when the struggling service needs breathing room—always add jittered exponential backoff and retry budgets!',
    frontier: 'eBPF kernel-level continuous profiling and serverless microVMs (Firecracker) give sub-100 ms cold starts with near-zero observability overhead across fleet-scale clusters.'
  },
  'cs-19': {
    fromScratch: [
      'Cryptography turns hard mathematical puzzles into digital locks. **Symmetric encryption** (like AES) uses one shared secret key—blazingly fast, ideal for bulk files. **Asymmetric / public-key encryption** (like RSA, Diffie–Hellman, Elliptic Curves) splits keys in two: share your *public* padlock freely so anyone can lock a box to you, while only your *private* key opens it!',
      'Meanwhile, **cryptographic hash functions** (like SHA-256) act as tamper-proof digital fingerprints: change a single comma in a 10 GB movie and its 64-character fingerprint scrambles completely.'
    ],
    analogy: 'Diffie–Hellman key exchange is like mixing paint in public: you and a friend start with shared yellow, each mix in a secret private color, swap the mixes openly, and mix your secret again—both end up holding the *exact same muddy brown* while eavesdroppers cannot un-mix either pot!',
    workedExample: {
      title: 'Step-by-Step Diffie–Hellman Shared Secret Exchange',
      setup: 'Public prime $p = 23$, generator $g = 5$. Alice picks secret $a = 6$; Bob picks secret $b = 15$.',
      steps: [
        'Alice computes public share $A = g^a \\bmod p = 5^6 \\bmod 23 = 15625 \\bmod 23 = \\mathbf{8}$, sends `8` openly.',
        'Bob computes public share $B = g^b \\bmod p = 5^{15} \\bmod 23 = \\mathbf{19}$, sends `19` openly.',
        'Alice computes shared secret $s = B^a \\bmod 23 = 19^6 \\bmod 23 = \\mathbf{2}$.',
        'Bob computes shared secret $s = A^b \\bmod 23 = 8^{15} \\bmod 23 = \\mathbf{2}$—exact match!'
      ],
      result: 'Both arrive at secret key `2` over a tapped wire—using real 2048-bit groups or Curve25519 makes recovering $a$ or $b$ computationally infeasible.'
    },
    deepDive: [
      'Modern authenticated encryption (AEAD: AES-GCM, ChaCha20-Poly1305) guarantees both *confidentiality* and *integrity*—preventing silent ciphertext malleability/padding-oracle attacks. Digital signatures (Ed25519, ECDSA) hash messages and sign digests, anchored to real identities via X.509 certificate chains and Certificate Transparency logs. Passwords must *never* be stored encrypted or plain-hashed—only salted memory-hard KDFs (**Argon2id**, scrypt).',
      'Security engineering follows Kerckhoffs’s principle (security lies strictly in key secrecy, never hidden algorithms) and *defense in depth*: least privilege, zero-trust identity, parameterized SQL queries (killing injection), CSP/escaping (killing XSS), and constant-time comparisons (killing timing side-channels).'
    ],
    commonPitfall: 'Rolling your own cryptography—or reusing a nonce/IV under AES-GCM or ChaCha20-Poly1305 (nonce reuse catastrophically leaks XOR of plaintexts and breaks authentication keys immediately!).',
    frontier: 'Zero-Knowledge Proofs (zk-SNARKs/STARKs) let a prover verify computation honestly without revealing private inputs, while NIST post-quantum standards (ML-KEM / ML-DSA lattice schemes) protect today’s secrets against future quantum computers.'
  },
  'cs-20': {
    fromScratch: [
      'Before modern neural networks, Artificial Intelligence solved games, puzzles, and logistics using **explicit search and logic**: map out possible future moves like a branching tree, prune hopeless branches early, and use smart rules of thumb (*heuristics*) to spot promising paths without testing every dead end.',
      'In two-player games like Chess or Go, **Minimax** assumes your opponent plays as smartly as you do—picking the move that gives you the best worst-case outcome!'
    ],
    analogy: 'Playing chess in your head: instead of moving randomly, you imagine your top 3 moves, your rival’s sharpest replies, and pick the path that still leaves you ahead even when your rival tries to crush you.',
    workedExample: {
      title: 'How Alpha–Beta Pruning Skips Pointless Game Branches',
      setup: 'You (MAX) choose Left or Right; your opponent (MIN) picks between two scores below each branch. Left branch leaves give `[5, 8]`; Right branch first leaf gives `3`, second leaf is `???`.',
      steps: [
        'Explore Left branch: MIN minimizes `[5, 8]` and chooses **`5`**. So MAX already guarantees **at least `5`** ($\\alpha = 5$).',
        'Explore Right branch first leaf: **`3`**. MIN will pick *at most `3`* down the Right branch.',
        'Could MAX ever prefer "at most `3`" over the guaranteed **`5`**? **Never!**',
        'Immediately **prune** (skip) Right’s second leaf—even if it were `100` or `-1000`, MIN would still force `<= 3`!'
      ],
      result: 'Alpha–Beta returns the exact same optimal move as full Minimax while cutting search depth work from $O(b^d)$ down toward $O(b^{d/2})$—**doubling lookahead depth**!'
    },
    deepDive: [
      'Classical AI spans constraint satisfaction (CSP backtracking + arc consistency), STRIPS/PDDL automated planning, probabilistic graphical models (Bayesian networks, HMMs, Viterbi decoding), and **Monte Carlo Tree Search (MCTS)**—balancing exploration vs. exploitation via UCB1 bounds without needing hand-crafted static evaluation functions.',
      'Pure symbolic GOFAI struggles with brittle manual rules and messy perceptual ambiguity (*symbol grounding problem*), whereas neuro-symbolic architectures fuse learned neural perception/intuition (e.g., AlphaGo’s policy/value nets) with exact tree search and formal verification.'
    ],
    commonPitfall: 'Confusing an *optimal* heuristic planner (A* / Minimax over exact states) with a *greedy* best-first search that sprints straight toward low $h(n)$ and gets trapped in dead-end corridors.',
    frontier: 'Verifier-guided test-time search pairs large generative models with formal theorem provers, sandboxes, and MCTS to solve olympiad math and multi-step planning reliably.'
  },
  'cs-21': {
    fromScratch: [
      'In traditional coding, humans write explicit `if/else` rules. In **machine learning (ML)**, you hand the computer thousands of examples (input + right answer) and let it adjust internal knobs (*parameters*) automatically to minimize prediction mistakes.',
      'The central balancing act of all ML is **underfitting vs. overfitting**: a model too simple misses the real pattern (*high bias*); a model too flexible memorizes quirky training noise and flops on brand-new real-world data (*high variance*).'
    ],
    analogy: 'Studying for a math exam: *underfitting* is barely skimming the cover; *overfitting* is memorizing exact homework answers word-for-word without understanding the formula—acing the old sheet and failing the real test!',
    workedExample: {
      title: 'One Step of Gradient Descent by Hand',
      setup: 'Minimize simple squared loss $L(w) = (w - 3)^2$ starting at wrong guess $w_0 = 0$ with learning rate $\\eta = 0.2$.',
      steps: [
        'Compute gradient (slope of loss): $L\'(w) = 2(w - 3)$. At $w_0 = 0$: slope $= -6$ (steeply downhill toward the right!).',
        'Step *opposite* the slope: $w_1 = w_0 - \\eta L\'(w_0) = 0 - 0.2(-6) = \\mathbf{1.2}$.',
        'Next step at $w_1 = 1.2$: slope $= 2(1.2 - 3) = -3.6 \\implies w_2 = 1.2 - 0.2(-3.6) = \\mathbf{1.92}$.',
        'Repeat: $1.92 \\to 2.35 \\to 2.61 \\to \\dots \\to \\mathbf{3.00}$ (loss hits zero!).'
      ],
      result: 'If $\\eta$ is too tiny, training crawls forever; if $\\eta > 1.0$, updates overshoot past $3$ and explode!'
    },
    deepDive: [
      'Supervised learning splits cleanly into regression and classification (logistic regression, SVMs maximizing margin via dual kernels, decision trees, and gradient-boosted ensembles like XGBoost/LightGBM—still dominant on structured tabular data!). Unsupervised learning discovers latent structure ($k$-means, EM/GMMs, PCA, autoencoders); reinforcement learning maximizes cumulative discounted reward via Bellman equations and TD/policy-gradient updates.',
      'Always evaluate strictly via *out-of-sample* validation splits (respecting groups and time!) and match metrics to asymmetric costs: accuracy wildly misleads on $99:1$ imbalanced fraud/disease detection, where Precision–Recall AUC and calibration curves tell the real story.'
    ],
    commonPitfall: '**Data leakage**: accidentally normalizing features, selecting variables, or encoding target averages across the *combined* train + test set before splitting. Your validation score looks miraculous—and collapses in production!',
    frontier: 'Distribution shift robustness, causal representation learning, and algorithmic fairness constraints tackle the gap between i.i.d. benchmark scores and messy shifting real-world populations.'
  },
  'cs-22': {
    fromScratch: [
      'A **deep neural network** stacks simple layers of weighted sums followed by gentle nonlinear bends (like `ReLU(x) = max(0, x)`). Raw pixels or words enter at the bottom; early layers spot tiny edges or syllables, middle layers combine shapes or grammar, and top layers recognize whole faces or nuanced meanings!',
      'Modern **Transformers** (powering large language and multimodal models) add one breakthrough mechanism—**self-attention**: every word or patch looks directly at *every other* word in context to decide what matters right now (linking "it" straight back to "trophy" vs. "suitcase").'
    ],
    analogy: 'Think of **backpropagation** like a team post-game blame assignment: when the final prediction misses the target, each layer asks "which knob just below me contributed most to that error?" and nudges it slightly in the right direction.',
    workedExample: {
      title: 'Computing One Tiny Dot-Product Attention Weight',
      setup: 'In `"The animal crossed the street because it was tired"`, word `"it"` has Query $q = [1, 0]$. Candidates: `"animal"` has Key $k_1 = [2, 0]$, `"street"` has Key $k_2 = [0, 2]$ ($d_k = 2$).',
      steps: [
        'Compute dot products scaled by $\\sqrt{d_k} = \\sqrt{2} \\approx 1.414$: score(`animal`) $= 2 / 1.414 = \\mathbf{1.414}$; score(`street`) $= 0 / 1.414 = \\mathbf{0}$.',
        'Apply softmax to convert scores into weights summing to $1$: $e^{1.414} \\approx 4.11$, $e^0 = 1$.',
        'Normalize: weight(`animal`) $= 4.11 / 5.11 \\approx \\mathbf{80.4\\%}$; weight(`street`) $= 1 / 5.11 \\approx \\mathbf{19.6\\%}$.',
        'Output vector blends $80.4\\%$ of `"animal"`’s Value vector with $19.6\\%$ of `"street"`’s—resolving the pronoun dynamically from context!'
      ],
      result: 'Self-attention routes information between distant tokens in $O(1)$ path length—eliminating the forgetting bottleneck of older recurrent nets.'
    },
    deepDive: [
      'Reverse-mode automatic differentiation (**backpropagation**) applies the multivariate chain rule backward through computation graphs in roughly $2\\times$ forward-pass cost regardless of parameter count! Vanishing/exploding gradients in deep stacks are tamed by *residual skip connections* ($y = x + F(x)$), normalization layers (LayerNorm/RMSNorm), and adaptive optimizers (AdamW with decoupled weight decay).',
      'Generative families split cleanly: *autoregressive Transformers* predict next-token probabilities via cross-entropy ($O(n^2)$ attention), while *diffusion / flow-matching models* learn to iteratively reverse Gaussian noise into crisp images, audio, and protein structures. Empirical *scaling laws* (Chinchilla) reveal smooth power-law drops in loss balancing parameters vs. training tokens.'
    ],
    commonPitfall: 'Assuming fluent generated text implies verified factual truth or grounded causal reasoning. Next-token likelihood models optimize plausibility—always ground critical facts via retrieval, tools, or verification.',
    frontier: 'Mechanistic interpretability (sparse autoencoders), state-space linear-time architectures, test-time compute scaling, and multimodal embodied world models are reshaping modern AI.'
  },
  'cs-23': {
    fromScratch: [
      '**Computer graphics** turns mathematical 3D shapes into glowing 2D pixels on your screen (forward: *model $\\to$ image*). **Computer vision** runs the exact opposite direction (inverse: *image $\\to$ 3D geometry & meaning*).',
      'Both run on fast linear algebra: $4 \\times 4$ homogeneous matrices move, rotate, and shrink distant objects onto a virtual camera window—while modern GPU shaders color millions of tiny triangles in parallel 120 times every second!'
    ],
    analogy: 'Imagine holding a clear glass pane in front of a window and tracing what your eye sees onto the glass—that perspective projection math is identical for a Renaissance painter, a video game GPU, and a smartphone camera!',
    workedExample: {
      title: 'Computing Perspective Foreshortening in One Division',
      setup: 'A tree stands $h = 10\\text{ m}$ tall, photographed with a camera focal length $f = 50\\text{ mm}$. Compare its image size at distance $z = 20\\text{ m}$ vs. $z = 100\\text{ m}$.',
      steps: [
        'Use the pinhole camera projection formula: $y\' = f \\cdot \\frac{h}{z}$.',
        'At **$z = 20\\text{ m}$**: $y\' = 50\\text{ mm} \\times \\frac{10}{20} = \\mathbf{25\\text{ mm}}$ tall on the sensor.',
        'At **$z = 100\\text{ m}$**: $y\' = 50\\text{ mm} \\times \\frac{10}{100} = \\mathbf{5\\text{ mm}}$ tall—$5\\times$ smaller!',
        'Notice this single **perspective divide by $z$** explains why train tracks converge toward a vanishing point and why distant mountains look tiny.'
      ],
      result: 'Projective $4 \\times 4$ matrices make rotation, translation, and perspective divide uniform across entire GPU pipelines.'
    },
    deepDive: [
      'Real-time rasterization projects triangles and solves visibility via a *Z-buffer*, shading surfaces with physically based BRDFs (Cook–Torrance microfacet reflectance conserving energy). *Ray tracing* traces photons backward recursively (solving the Rendering Equation $\\int L_i f_r \\cos\\theta\\,d\\omega$ via Monte Carlo path tracing) for exact shadows, caustics, and global illumination.',
      'In vision, epipolar geometry ($x\'^\\top F x = 0$) recovers 3D structure from two camera viewpoints (SLAM, photogrammetry), while Vision Transformers (ViTs), NeRFs, and **3D Gaussian Splatting** synthesize photorealistic novel views in real time from sparse photographs.'
    ],
    commonPitfall: 'Confusing **sRGB gamma-encoded** image values with **linear light intensity**. Adding or blurring colors directly in sRGB produces dark, muddy seams; always convert to linear light before lighting math, then gamma-encode back for display!',
    frontier: 'Differentiable rendering bridges graphics and vision directly—letting gradient descent invert physics to infer material roughness, lighting, and 3D shape straight from raw video.'
  },
  'cs-06': {
    fromScratch: [
      'A classical bit is strictly either `0` or `1`. A **qubit** can sit in a *superposition*—a blend of `0` and `1` with complex-number weights (*amplitudes*) that can **add together or cancel out** like overlapping ripples on a pond (**interference**)!',
      'Quantum computers are *not* magic machines that "try all answers at once in parallel"—if you just measure a superposition, you get one random answer! Instead, quantum algorithms carefully choreograph ripples so wrong answers cancel out destructively and the **right answer amplifies constructively**.'
    ],
    analogy: 'Think of noise-canceling headphones: flip an unwanted sound wave upside down so it hits zero when added to the original. Quantum algorithms cancel wrong paths the exact same way so only the solution survives when you listen.',
    workedExample: {
      title: 'Why Applying Hadamard Twice Recovers $|0\\rangle$ (Not Randomness!)',
      setup: 'Apply the Hadamard gate $H = \\frac{1}{\\sqrt{2}}\\begin{pmatrix}1 & 1\\\\ 1 & -1\\end{pmatrix}$ twice to $|0\\rangle = \\begin{pmatrix}1\\\\0\\end{pmatrix}$.',
      steps: [
        'First $H$: $H|0\\rangle = \\frac{1}{\\sqrt{2}}(|0\\rangle + |1\\rangle)$. Measuring *now* gives 50% `0`, 50% `1` (looks like a coin flip!).',
        'Do **not** measure! Apply a second $H$: $\\frac{1}{\\sqrt{2}} H|0\\rangle + \\frac{1}{\\sqrt{2}} H|1\\rangle$.',
        'Expand: $\\frac{1}{2}\\bigl[(|0\\rangle + |1\\rangle) + (|0\\rangle - |1\\rangle)\\bigr]$.',
        'Watch interference happen: $+|1\\rangle$ and $-|1\\rangle$ **cancel to zero**, leaving **$|0\\rangle$ with $100\\%$ certainty**!'
      ],
      result: 'Unlike two coin flips (which stay 50/50 forever), complex amplitudes interfere reversibly—recovering `0` every single time!'
    },
    deepDive: [
      'State space scales exponentially ($n$ qubits live in $\\mathbb{C}^{2^n}$ unit sphere); **entanglement** produces non-factorizable states (e.g., Bell state $\\frac{|00\\rangle+|11\\rangle}{\\sqrt{2}}$) with correlations stronger than any local hidden-variable theory (Bell’s theorem). All valid quantum gates are strictly *unitary* ($U^\\dagger U = I$, hence reversible), and the *no-cloning theorem* forbids duplicating unknown states.',
      'Two flagship speedups anchor quantum algorithms: **Grover’s search** amplifies unstructured target amplitude in $O(\\sqrt{N})$ queries (provably quadratic ceiling!), while **Shor’s algorithm** exploits the Quantum Fourier Transform to find modular periods in polynomial time—threatening RSA/ECC while leaving symmetric AES largely intact (doubling key size restores margin).'
    ],
    commonPitfall: 'Saying "quantum computers solve NP-complete problems instantly by checking all branches at once." There is zero evidence $\\mathrm{NP} \\subseteq \\mathrm{BQP}$; quantum computers shine specifically on structured problems (factoring, hidden subgroups, simulating quantum chemistry/molecules!).',
    frontier: 'Physical qubits lose coherence rapidly, making **fault-tolerant logical qubits** via surface codes and qLDPC error correction (pushing physical error rates far below threshold) the defining engineering race of the decade.'
  },
  'cs-24': {
    fromScratch: [
      'The cleverest algorithm in the world fails if real humans cannot understand, trust, or operate it. **Human–Computer Interaction (HCI)** combines cognitive psychology, visual design, and empirical testing to build tools that fit how human eyes, memory, and hands actually work.',
      'And **ethics** asks the question engineering alone never answers: just because we *can* build a system that maximizes clicks or automates a loan decision, *should* we—and who bears the harm when it gets things wrong?'
    ],
    analogy: 'A **"Norman door"** with a flat pull-handle that actually needs pushing makes clever adults look foolish—it’s not user error, it’s a mismatch between visual signifier and real mechanism.',
    workedExample: {
      title: 'Why Bigger, Closer Buttons Feel Effortless (Fitts’s Law)',
      setup: 'Predict aiming time $T = a + b \\log_2(1 + D/W)$ when clicking a toolbar button of width $W$ at distance $D$.',
      steps: [
        'Compare a tiny menu link ($W = 10\\text{ px}$) vs. a generous button ($W = 40\\text{ px}$) both at distance $D = 200\\text{ px}$.',
        'Tiny target index of difficulty: $\\log_2(1 + 200/10) = \\log_2(21) \\approx \\mathbf{4.39\\text{ bits}}$.',
        'Larger target index of difficulty: $\\log_2(1 + 200/40) = \\log_2(6) \\approx \\mathbf{2.58\\text{ bits}}$—nearly twice as easy to hit cleanly!',
        'Put menus flush against the **screen edge** (macOS top bar / Windows Start corner): the cursor hits a physical wall, making effective width **$W = \\infty$** and overshoot impossible!'
      ],
      result: 'Screen edges and corners are the fastest click targets in all of interface design—straight from logarithmic motor-control math.'
    },
    deepDive: [
      'Usability builds on Don Norman’s *affordances, signifiers, constraints, feedback,* and *conceptual models*, paired with Hick’s Law (decision time grows logarithmically with choice count) and working-memory limits (chunking, progressive disclosure). Accessibility (WCAG contrast, keyboard focus rings, screen-reader semantics) is not an optional add-on—it expands design quality for everyone.',
      'Computing ethics navigates concrete tension points: algorithmic fairness impossibility theorems (you generally cannot satisfy calibration, equal false-positive rates, and equal false-negative rates *simultaneously* when base rates differ across groups!), differential privacy ($\\varepsilon$-DP), dark-pattern persuasion, and human-in-the-loop accountability for autonomous high-stakes systems.'
    ],
    commonPitfall: 'Skipping usability testing because "it feels super obvious to me!" Creators suffer the *curse of knowledge*—watching just 5 fresh users try a task silently uncovers roughly $80\\%$ of severe interface friction.',
    frontier: 'Designing verifiable, calibrated interfaces for uncertain AI systems—preventing both *automation bias* (blindly trusting bad outputs) and needless friction—is HCI’s central modern challenge.'
  }
};
