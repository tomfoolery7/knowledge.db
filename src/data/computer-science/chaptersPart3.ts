import type { Chapter } from '../types';

export const CS_CHAPTERS_PART_3: Chapter[] = [
  {
    id: 'cs-13',
    number: '12',
    slug: 'computer-architecture',
    part: 'Systems & Networks',
    domain: 'Architecture',
    title: 'Computer Architecture & Hardware',
    subtitle: 'How pipelined cores, speculation, and multi-tier caches squeeze performance from silicon physics.',
    summary: 'von Neumann bottleneck, RISC vs. CISC, pipelining & hazards, branch prediction, superscalar OoO, cache coherence, and Amdahl’s law.',
    readTime: '8 min read',
    relatedModel: 'cache-hierarchy',
    sections: [
      {
        id: 'isa-pipeline',
        title: 'Instruction Sets and Pipelining',
        paragraphs: [
          'The Instruction Set Architecture (ISA) forms the formal contract between software and silicon. RISC designs (ARM, RISC-V) favor fixed-width simple load/store instructions easing decode and power efficiency; CISC (x86-64) supports complex variable-length operations internally cracked into RISC-like micro-ops.',
          'Rather than executing one instruction end-to-end before starting the next, CPUs overlap stages (fetch, decode, execute, memory, write-back) like an assembly line. Hazards stall pipelines: structural (resource contention), data (needing a prior result—mitigated via forwarding/bypassing), and control (branches—mitigated via dynamic branch prediction and speculative execution).'
        ]
      },
      {
        id: 'memory-wall',
        title: 'The Memory Wall and Cache Coherence',
        paragraphs: [
          'Processor speeds outpaced DRAM access latency dramatically over decades, leaving CPUs waiting hundreds of cycles on main-memory misses. Hardware masks this via temporal and spatial locality inside tiered SRAM caches (L1 ~1 ns, L2 ~4 ns, L3 ~12 ns vs. DRAM ~80–100 ns). Across multiple cores holding private caches, coherence protocols (MESI: Modified, Exclusive, Shared, Invalid) broadcast invalidations so cores agree on a unified memory view—though false sharing occurs when unrelated variables share one 64-byte cache line.'
        ],
        comparison: {
          heading: 'Typical Modern Memory Hierarchy',
          columns: ['Tier', 'Approximate Latency', 'Typical Capacity'],
          rows: [
            ['CPU Registers', '< 0.5 ns (0–1 cycle)', 'Bytes to kilobytes'],
            ['L1 / L2 Cache (SRAM)', '~1–4 ns', '32 KB – 1 MB per core'],
            ['L3 Shared Cache', '~12–20 ns', '8 – 128 MB shared'],
            ['Main Memory (DRAM)', '~80–100 ns', '16 – 512 GB'],
            ['NVMe SSD', '~20–100 µs', 'Terabytes'],
          ],
        }
      },
      {
        id: 'parallel-amdahl',
        title: 'SIMD, Multicore, and Amdahl’s Law',
        paragraphs: [
          'When Dennard power scaling ended around 2005–2006, single-thread frequency stalled and architectures shifted toward multicore parallelism, wide SIMD vector lanes, and domain accelerators (GPUs executing SIMT warps, TPUs). Weak hardware memory models reorder loads and stores out of sight unless constrained by explicit fences/barriers. Amdahl’s law limits total speedup strictly by the serial fraction s remaining unparallelized: $$\\text{Speedup} \\le \\frac{1}{s + (1 - s)/N}$$—so even a 5% serial bottleneck caps maximum theoretical gain at 20× regardless of core count.'
        ],
        keyPoints: [
          { term: 'Superscalar Out-of-Order (OoO) Execution', detail: 'Modern cores fetch and decode multiple instructions per cycle, eliminate false dependencies via register renaming, execute independent ops out of order as operands arrive, and retire results strictly in program order via a Reorder Buffer (ROB).' },
          { term: 'Gustafson’s Law (Weak Scaling)', detail: 'Counterbalances Amdahl’s fixed-problem ceiling: when larger core counts tackle proportionally larger datasets in fixed wall time, scaled speedup rises nearly linearly with N.' },
        ]
      }
    ],
    thinkers: [
      { name: 'John von Neumann', years: '1903–1957', contribution: 'Co-authored the stored-program EDVAC report uniting data and instructions in memory.' },
      { name: 'Gene Amdahl', years: '1922–2015', contribution: 'Formulated Amdahl’s law bounding parallel speedup by serial execution fractions.' },
      { name: 'David Patterson & John Hennessy', years: '1947– / 1952–', contribution: 'Championed RISC architectures and quantitative hardware design (Turing Award 2017).' }
    ],
    coreTerms: ['Pipeline Hazard', 'Branch Prediction', 'Cache Line', 'MESI Coherence', 'False Sharing', 'Amdahl’s Law'],
    takeaways: [
      'Moving data across wires costs far more time and energy than computing arithmetic.',
      'Parallel scaling hits hard ceilings imposed by even tiny sequential bottlenecks.',
      'Test cache hit rates and Amdahl speedup curves in the interactive Cache & Amdahl model.'
    ]
  },
  {
    id: 'cs-14',
    number: '13',
    slug: 'operating-systems',
    part: 'Systems & Networks',
    domain: 'Operating Systems',
    title: 'Operating Systems & Concurrency',
    subtitle: 'Virtualizing scarce hardware safely so untrusted programs run in apparent isolation.',
    summary: 'Kernel/user privilege rings, syscalls, processes vs. threads, scheduling, virtual memory/TLB, filesystems, deadlocks, and synchronization.',
    readTime: '8 min read',
    sections: [
      {
        id: 'virtualization-cpu',
        title: 'Privilege Rings, Processes, and Scheduling',
        paragraphs: [
          'The OS kernel acts as referee and abstraction layer between hardware and applications. CPUs enforce privilege levels (user mode vs. kernel mode): applications invoke system calls triggering controlled hardware traps, while external devices signal readiness via interrupts and transfer bulk data straight to RAM via Direct Memory Access (DMA) without monopolizing the CPU.',
          'A process owns an isolated virtual address space and file descriptors; threads inside a process share memory and execute concurrently on separate stacks. Preemptive schedulers (e.g., Linux CFS/EEVDF) multiplex cores via timer interrupts—balancing throughput, fairness, and interactive tail latency.'
        ]
      },
      {
        id: 'virtual-memory',
        title: 'Virtual Memory, Page Tables, and TLB',
        paragraphs: [
          'Virtual memory grants each process the clean illusion of private contiguous memory while mapping 4 KB (or huge) pages onto scattered physical RAM frames—and spilling cold pages to disk swap. Multi-level page tables handle sparse 64-bit spaces, accelerated by the Translation Lookaside Buffer (TLB), a tiny hardware cache avoiding multiple memory lookups per load. Copy-on-write (COW) lets fork() duplicate giant address spaces instantaneously, copying physical pages only when mutated.'
        ],
        comparison: {
          heading: 'Four Coffman Conditions for Deadlock',
          columns: ['Condition', 'Meaning', 'Breaking Strategy'],
          rows: [
            ['Mutual Exclusion', 'Resource held exclusively by one thread', 'Share read-only or lock-free structures'],
            ['Hold and Wait', 'Thread holds A while waiting for B', 'Acquire all needed locks atomically upfront'],
            ['No Preemption', 'Locks cannot be forcibly revoked', 'Use timeouts and retry/backoff protocols'],
            ['Circular Wait', 'Cycle A→B→A in dependency graph', 'Impose a strict global lock acquisition order'],
          ],
        }
      },
      {
        id: 'synchronization-fs',
        title: 'Synchronization and Crash-Safe Filesystems',
        paragraphs: [
          'Preventing race conditions requires hardware atomic instructions (compare-and-swap, load-linked/store-conditional) underpinning mutexes, semaphores, and lock-free queues. Modern persistent filesystems (ext4, APFS, ZFS) protect metadata consistency across sudden power loss using write-ahead journaling or copy-on-write trees rather than naive in-place overwrites.'
        ],
        keyPoints: [
          { term: 'Thrashing & Working Set', detail: 'When active process pages exceed physical RAM, the kernel spends nearly all cycles swapping pages to disk rather than running code—dropping CPU utilization toward zero.' },
          { term: 'mmap & Async I/O (epoll / io_uring)', detail: 'Memory-mapped files let processes access disk pages through the virtual-memory cache with fewer copies; epoll and ring-buffer io_uring let a single thread multiplex tens of thousands of non-blocking sockets and storage requests.' },
        ]
      }
    ],
    thinkers: [
      { name: 'Ken Thompson & Dennis Ritchie', years: '1943– / 1941–2011', contribution: 'Co-created Unix and C, defining composable files, pipes, and portable systems kernels.' },
      { name: 'Fernando Corbató', years: '1926–2019', contribution: 'Pioneered time-sharing operating systems (CTSS/Multics) and hierarchical filesystems.' },
      { name: 'Maurice Herlihy', years: '1954–', contribution: 'Formalized wait-free synchronization and linearizability for concurrent data structures.' }
    ],
    coreTerms: ['System Call', 'Page Table & TLB', 'Copy-on-Write', 'Deadlock', 'Compare-and-Swap', 'Journaling'],
    takeaways: [
      'Operating systems turn limited physical devices into clean, isolated virtual machines for every process.',
      'Eliminating circular wait via canonical lock ordering prevents deadlocks deterministically.',
      'Power-safe storage depends on journaling or copy-on-write updates, never naive overwrites.'
    ]
  },
  {
    id: 'cs-15',
    number: '14',
    slug: 'computer-networks',
    part: 'Systems & Networks',
    domain: 'Networking',
    title: 'Computer Networks & The Internet',
    subtitle: 'Moving packets reliably across an unreliable, decentralized global mesh of autonomous routers.',
    summary: 'End-to-end principle, TCP/IP layering, packet switching, CIDR/BGP, DNS, TCP AIMD vs. UDP/QUIC, TLS 1.3, and HTTP semantics.',
    readTime: '8 min read',
    relatedModel: 'tcp-window',
    sections: [
      {
        id: 'layering-switching',
        title: 'Packet Switching and the End-to-End Principle',
        paragraphs: [
          'Unlike circuit-switched phone lines reserving idle wires, the Internet breaks messages into independent packets routed hop-by-hop across shared links. Guided by Saltzer, Reed, and Clark’s end-to-end principle, the core IP network stays simple and stateless ("best effort"), pushing reliability, ordering, congestion control, and encryption outward to endpoints.'
        ],
        comparison: {
          heading: 'TCP/IP Four-Layer Stack',
          columns: ['Layer', 'Core Protocols', 'Responsibility'],
          rows: [
            ['Application', 'HTTP/2/3, DNS, SMTP, SSH', 'Domain semantics, naming, content encoding'],
            ['Transport', 'TCP, UDP, QUIC', 'Ports, multiplexing, reliability, congestion control'],
            ['Internet (Network)', 'IPv4/IPv6, ICMP, BGP', 'Global addressing, CIDR routing across AS networks'],
            ['Link / Physical', 'Ethernet, Wi-Fi (802.11), Fiber', 'Framing, MAC addresses, electromagnetic signaling'],
          ],
        }
      },
      {
        id: 'tcp-quic',
        title: 'TCP Congestion Control, UDP, and QUIC',
        paragraphs: [
          'TCP creates an ordered, reliable byte stream using sequence numbers, cumulative ACKs, flow control (respecting receiver buffer window), and congestion control (preventing senders from collapsing intermediate router queues). Classic TCP uses Additive Increase, Multiplicative Decrease (AIMD)—growing the congestion window linearly until loss triggers a sharp halving—after an exponential slow-start phase.',
          'Head-of-line blocking occurs when one dropped packet stalls unrelated multiplexed streams inside a single TCP connection. HTTP/3 solves this by running QUIC directly over UDP, fusing TLS 1.3 encryption into a single 1-RTT handshake with independent per-stream recovery.'
        ]
      },
      {
        id: 'dns-bgp-tls',
        title: 'Naming, Routing, and Latency Physics',
        paragraphs: [
          'DNS translates human names hierarchically (root → TLD → authoritative) with aggressive TTL caching; BGP exchanges reachability policies between Autonomous Systems (vulnerable historically to prefix hijacks without RPKI validation). Above all, light traveling through glass fiber moves roughly 200,000 km/s—meaning a single trans-oceanic round trip faces irreducible physical latency floors measured in tens to hundreds of milliseconds.'
        ],
        keyPoints: [
          { term: 'ARP, DHCP & NAT', detail: 'ARP maps local IP addresses to link-layer MAC frames; DHCP leases subnet addresses dynamically; NAT rewrites private IP:port tuples onto shared public IPv4 addresses—conserving space while complicating direct peer-to-peer connections.' },
          { term: 'REST vs. gRPC vs. WebSockets', detail: 'REST maps stateless CRUD operations onto HTTP verbs and JSON; gRPC pairs strongly typed Protobuf schemas with HTTP/2 streaming for fast internal RPC; WebSockets upgrade HTTP into persistent full-duplex channels for live push updates.' },
        ]
      }
    ],
    thinkers: [
      { name: 'Vint Cerf & Bob Kahn', years: '1943– / 1938–', contribution: 'Co-designed TCP/IP, allowing heterogeneous local networks to interoperate globally.' },
      { name: 'Radia Perlman', years: '1951–', contribution: 'Invented the Spanning Tree Protocol (STP), enabling resilient loop-free Ethernet topologies.' },
      { name: 'Van Jacobson', years: '1950–', contribution: 'Authored TCP congestion avoidance algorithms saving the early Internet from congestion collapse (1988).' }
    ],
    coreTerms: ['End-to-End Principle', 'CIDR & BGP', 'AIMD', 'Head-of-Line Blocking', 'QUIC', 'Speed-of-Light RTT'],
    takeaways: [
      'A dumb resilient network core paired with smart endpoints lets new protocols evolve without rewiring routers.',
      'Bandwidth improves easily; speed-of-light round-trip latency demands fewer sequential handshakes.',
      'Simulate Slow Start and packet-loss halving inside the interactive TCP Congestion model.'
    ]
  },
  {
    id: 'cs-16',
    number: '15',
    slug: 'databases-storage-engines',
    part: 'Systems & Networks',
    domain: 'Databases',
    title: 'Databases & Storage Engines',
    subtitle: 'Durable indexing, transactional isolation, and the architectural split between OLTP and analytics.',
    summary: 'Relational algebra, SQL planning, normalization, ACID, MVCC & isolation anomalies, B+ trees vs. LSM trees, WAL, and columnar stores.',
    readTime: '8 min read',
    sections: [
      {
        id: 'relational-sql',
        title: 'Relational Algebra and Query Optimization',
        paragraphs: [
          'Edgar Codd’s relational model abstracts storage layout behind declarative tables, keys, and set-theoretic operations (selection, projection, join). SQL specifies what rows are needed; the cost-based query optimizer translates that declaration into an execution plan—choosing index scans vs. sequential scans and nested-loop vs. hash vs. merge joins based on table cardinality histograms.'
        ]
      },
      {
        id: 'storage-engines',
        title: 'B+ Trees vs. LSM-Trees and Write-Ahead Logging',
        paragraphs: [
          'OLTP engines balance read and write physics via two dominant structures. B+ trees mutate fixed-size pages in place (great predictable reads, write amplification on random updates), guarded by a sequential Write-Ahead Log (WAL) so committed transactions survive crashes cleanly. Log-Structured Merge (LSM) trees (RocksDB, Cassandra) buffer writes sequentially in memory (MemTable), flush sorted immutable SSTables to disk, and merge them via background compaction—maximizing write throughput at the cost of extra read amplification across levels.'
        ],
        comparison: {
          heading: 'SQL Transaction Isolation Levels & Anomalies',
          columns: ['Isolation Level', 'Prevented Anomalies', 'Mechanism / Trade-Off'],
          rows: [
            ['Read Committed', 'Dirty reads & dirty writes', 'Default in PostgreSQL/Oracle; allows non-repeatable & phantom reads'],
            ['Snapshot / Repeatable Read', 'Above + non-repeatable reads (phantoms in PG SI)', 'MVCC reads consistent version snapshot; write skew still possible'],
            ['Serializable', 'All anomalies including write skew & phantoms', '2PL locking or SSI conflict tracking; highest contention cost'],
          ],
        }
      },
      {
        id: 'olap-columnar',
        title: 'Row vs. Columnar Storage (OLTP vs. OLAP)',
        paragraphs: [
          'Transactional workloads read/write whole rows fast (row-oriented). Analytical queries aggregate two columns across billions of rows (SUM, GROUP BY). Columnar engines (Parquet, DuckDB, ClickHouse) pack identical data types together, enabling massive dictionary/run-length compression and SIMD vectorized scans skipping irrelevant columns completely. Across distributed shards, atomic commits require coordinators like Two-Phase Commit (2PC)—though coordinator crashes can block locks—while semantic search systems pair embeddings with approximate nearest-neighbor graphs such as HNSW.'
        ],
        keyPoints: [
          { term: 'Normalization (1NF–3NF / BCNF)', detail: 'Decomposing tables so every non-key attribute depends strictly on the whole candidate key eliminates update, insert, and delete anomalies; selective denormalization deliberately duplicates data when read-heavy paths outweigh write consistency costs.' },
          { term: 'Composite & Covering Indexes', detail: 'B+ tree indexes on (a, b) accelerate queries filtering leftmost prefix a; covering indexes include projected columns directly inside leaf pages to avoid extra table heap lookups.' },
          { term: 'Partitioning & Sharding', detail: 'Horizontal range or hash sharding splits rows across nodes to exceed single-machine write/storage limits—requiring explicit shard keys to avoid hot spots and expensive scatter–gather cross-shard joins.' },
        ]
      }
    ],
    thinkers: [
      { name: 'Edgar F. Codd', years: '1923–2003', contribution: 'Defined the relational model (1970), separating logical queries from physical pointer navigation.' },
      { name: 'Jim Gray', years: '1944–2012', contribution: 'Formalized database transactions, ACID guarantees, two-phase commit, and write-ahead recovery.' },
      { name: 'Michael Stonebraker', years: '1943–', contribution: 'Architected Ingres, PostgreSQL, and pioneered modern columnar analytic engines (Turing Award 2014).' }
    ],
    coreTerms: ['ACID', 'MVCC', 'Write-Ahead Log', 'B+ Tree vs. LSM-Tree', 'Write Skew', 'Columnar Storage'],
    takeaways: [
      'Always append durability sequentially to a WAL before mutating scattered index pages.',
      'Snapshot isolation prevents dirty reads cleanly yet still permits subtle write-skew bugs.',
      'Row storage accelerates individual records; columnar storage accelerates fleet-wide aggregations.'
    ]
  },
  {
    id: 'cs-17',
    number: '16',
    slug: 'distributed-systems-consensus',
    part: 'Systems & Networks',
    domain: 'Distributed',
    title: 'Distributed Systems & Consensus',
    subtitle: 'Coordinating agreement across fallible machines connected by an asynchronous, lossy network.',
    summary: 'Partial failure, logical & vector clocks, CAP & PACELC, quorum replication, Paxos & Raft consensus, BFT, and idempotency.',
    readTime: '9 min read',
    relatedModel: 'cap-pacelc',
    sections: [
      {
        id: 'time-failure',
        title: 'Partial Failure and Ordering Without Global Time',
        paragraphs: [
          'Unlike a single machine that runs or crashes cleanly, a distributed system faces partial failure: a sender cannot tell whether a silent remote node crashed, paused for garbage collection, or merely dropped the packet. Physical wall clocks drift unevenly (even under NTP), so causality uses logical Lamport timestamps or vector clocks tracking exact "happened-before" relationships.'
        ]
      },
      {
        id: 'cap-pacelc',
        title: 'CAP, PACELC, and Quorum Replication',
        paragraphs: [
          'Eric Brewer’s CAP theorem states that during a real network partition (P), a system must choose between strict Consistency (C: refusing stale reads or rejecting writes on isolated nodes) and Availability (A: serving requests from potentially divergent replicas). Daniel Abadi’s PACELC extends this to normal partition-free operation: Else, trade Latency (L) against Consistency (C).',
          'Leaderless quorum systems tune durability with N replicas, write quorum W, and read quorum R: setting W + R > N guarantees overlap with at least one up-to-date node (though subtle clock/sloppy-quorum races still prevent strict linearizability alone).'
        ],
        comparison: {
          heading: 'Consistency Guarantees (Weak to Strong)',
          columns: ['Model', 'Core Guarantee', 'Latency Cost'],
          rows: [
            ['Eventual Consistency', 'Replicas converge once writes cease', 'Minimal — local reads & writes'],
            ['Causal Consistency', 'Causally related operations seen in order', 'Low — tracks dependency vectors'],
            ['Linearizability', 'Behaves like one atomic copy in real time', 'High — requires consensus/quorum round trips'],
            ['Serializability', 'Multi-object transactions match some serial order', 'Highest — coordination across keys'],
          ],
        }
      },
      {
        id: 'raft-idempotency',
        title: 'Consensus (Paxos/Raft) and Idempotency',
        paragraphs: [
          'The FLP impossibility theorem (Fischer, Lynch & Paterson, 1985) proves no deterministic consensus protocol can guarantee termination in a purely asynchronous network if even a single node may crash silently—so real systems combine safety guarantees with partial synchrony (randomized election timeouts). Replicated state machines agree on one immutable log order despite minority crash failures using Raft or Paxos: term-numbered leader election, majority quorums (tolerating f crashes with 2f + 1 nodes), and log-matching invariants guaranteeing a split-brain leader can never commit conflicting entries. When nodes may act maliciously (Byzantine Fault Tolerance, PBFT), tolerating f liars requires 3f + 1 nodes. Finally, because networks drop acknowledgments unpredictably, "exactly-once delivery" is impossible in isolation—reliable systems deliver at-least-once paired with idempotent operations (unique request keys).'
        ],
        keyPoints: [
          { term: 'Split-Brain & Fencing Tokens', detail: 'A GC-paused leader can wake believing its expired lease is still valid and corrupt shared storage. Monotonically increasing fencing tokens let storage servers reject writes carrying stale leader epochs.' },
          { term: 'CRDTs vs. Consensus', detail: 'When operations form a mathematical join-semilattice (commutative, associative, idempotent), CRDTs achieve strong eventual convergence offline with zero coordination round trips—unlike uniqueness constraints or balances requiring consensus.' },
        ]
      }
    ],
    thinkers: [
      { name: 'Leslie Lamport', years: '1941–', contribution: 'Defined logical clocks, happened-before causality, Paxos consensus, and Byzantine generals.' },
      { name: 'Barbara Liskov & Miguel Castro', years: '1939– / Contemporary', contribution: 'Created Practical Byzantine Fault Tolerance (PBFT) enabling usable adversarial consensus.' },
      { name: 'Diego Ongaro & John Ousterhout', years: 'Contemporary', contribution: 'Designed Raft (2014) to make provably safe leader-based consensus understandable and implementable.' }
    ],
    coreTerms: ['Partial Failure', 'Vector Clock', 'CAP / PACELC', 'Linearizability', 'Raft Quorum', 'Idempotency'],
    takeaways: [
      'Partitions are physical inevitabilities—design explicitly for CP vs. AP behavior under split networks.',
      'Majority consensus requires 2f + 1 nodes for crash faults and 3f + 1 for Byzantine faults.',
      'Simulate quorum overlaps and partition splits inside the interactive CAP & PACELC model.'
    ]
  },
  {
    id: 'cs-18',
    number: '17',
    slug: 'performance-cloud-infrastructure',
    part: 'Systems & Networks',
    domain: 'Infrastructure',
    title: 'Systems Performance & Cloud Infrastructure',
    subtitle: 'Queueing physics, tail latency, container isolation, sharding, and resilient load distribution.',
    summary: 'Little’s law, p99 tail latency amplification, namespaces/cgroups, consistent hashing, caching patterns, and backpressure.',
    readTime: '7 min read',
    sections: [
      {
        id: 'queueing-tail',
        title: 'Queueing Theory and Tail-Latency Amplification',
        paragraphs: [
          'Little’s Law relates average concurrency L, arrival rate $\\lambda$, and latency $W$: $L = \\lambda W$. Near full utilization ($\\rho \\to 100\\%$), queueing delay explodes nonlinearly proportional to $\\rho / (1 - \\rho)$—explaining why servers at 95% CPU feel dramatically slower than at 60%. Worse, in fan-out services contacting 100 shards per request, even a 1% slow shard (p99) stalls $1 - 0.99^{100} \\approx 63\\%$ of overall user requests (tail-at-scale amplification).'
        ]
      },
      {
        id: 'containers-sharding',
        title: 'Virtualization, Containers, and Consistent Hashing',
        paragraphs: [
          'Hypervisors virtualize entire hardware stacks per guest OS (strong kernel boundary). Containers share the host Linux kernel while enforcing isolation via namespaces (private PID, network, filesystem views) and cgroups (CPU/memory/I/O quotas)—delivering millisecond startup with minimal overhead.',
          'To shard data across dynamically scaling nodes without reshuffling nearly every key (key % N), consistent hashing maps both nodes and keys onto a shared hash ring so adding or removing a node moves only ~K/N keys (smoothed via virtual nodes).'
        ],
        comparison: {
          heading: 'Resilience & Traffic Controls',
          columns: ['Pattern', 'Mechanism', 'Failure Mode Defused'],
          rows: [
            ['Exponential Backoff + Jitter', 'Randomized escalating delays between retries', 'Retry storms hammering recovering services'],
            ['Circuit Breaker', 'Trips open when error rate crosses threshold', 'Cascading thread exhaustion on dead downstreams'],
            ['Token Bucket Rate Limit', 'Caps sustained rate while permitting brief bursts', 'Unbounded load spikes & noisy neighbors'],
            ['Backpressure', 'Propagates queue saturation upstream', 'Out-of-memory crashes from unbounded buffers'],
          ],
        }
      },
      {
        id: 'caching-slo-profiling',
        title: 'Caching Strategies, SLOs, and Performance Profiling',
        paragraphs: [
          'Caches collapse repeated read costs across CDNs, reverse proxies, and in-memory tiers (Redis/Memcached), using distinct write policies: cache-aside (app fetches and populates on miss), write-through (updates cache and database together), and write-back (buffers dirty writes asynchronously for peak throughput at durability risk). Guard hot keys against cache stampedes (thundering herd) using request coalescing (singleflight) and jittered TTL expirations.',
          'Reliability engineering anchors targets quantitatively through SLIs (measured indicators like p99 latency or error rate), SLOs (target thresholds such as 99.9% over 30 days), and error budgets balancing release velocity against stability. When tuning throughput, always profile before optimizing—comparing workloads against hardware compute-to-bandwidth ceilings (the Roofline model) to separate CPU-bound loops from memory- or I/O-bound stalls.'
        ]
      }
    ],
    thinkers: [
      { name: 'John Little', years: '1928–2024', contribution: 'Proved Little’s Law ($L = \\lambda W$), linking arrival rate, concurrency, and queueing latency.' },
      { name: 'David Karger', years: '1967–', contribution: 'Co-invented consistent hashing, underpinning CDNs and partitioned key-value stores.' },
      { name: 'Jeffrey Dean & Luiz André Barroso', years: '1968– / 1964–2023', contribution: 'Articulated tail-at-scale latency amplification and warehouse-scale computing.' }
    ],
    coreTerms: ['Little’s Law', 'Tail Amplification', 'Namespaces & cgroups', 'Consistent Hashing', 'Circuit Breaker', 'Backpressure'],
    takeaways: [
      'Averages lie at scale—monitor p95/p99 latency where fan-out requests accumulate delays.',
      'Containers isolate via kernel namespaces and cgroups; VMs isolate via separate guest kernels.',
      'Retries without jitter and timeouts turn small blips into catastrophic cascading outages.'
    ]
  }
];
