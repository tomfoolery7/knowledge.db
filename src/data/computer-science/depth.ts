import type { ChapterDepthMap } from '../depthHelper';

export const COMPUTER_SCIENCE_DEPTH: ChapterDepthMap = {
  'cs-08': {
    1: [
      'The decision-tree lower bound proves why comparison-based sorts cannot beat $\\Omega(n \\log n)$ in the worst case: there are $n!$ distinct input permutations, each binary comparison splits surviving permutations at most in half, so worst-case depth must satisfy $\\lceil \\log_2(n!) \\rceil = \\Theta(n \\log n)$ by Stirling’s approximation. Practical standard libraries use hybrid algorithms (Timsort, Introsort) that exploit real-world partial ordering, cache-friendly insertion sort on tiny slices, and heap fallback to prevent quicksort’s quadratic worst case.',
    ],
  },
  'cs-09': {
    0: [
      'Shortest-path selection turns entirely on edge-weight structure: breadth-first search solves unweighted graphs in $O(V + E)$; Dijkstra’s greedy priority-queue expansion settles vertices permanently only when all weights are non-negative; and Bellman–Ford handles negative edges in $O(VE)$ while detecting reachable negative cycles. For road networks and grids, $A^*$ adds an admissible heuristic lowering popped nodes sharply without sacrificing optimality.',
    ],
    1: [
      'The Max-Flow Min-Cut Theorem links optimization directly to duality: the maximum feasible flow from source $s$ to sink $t$ equals the exact capacity of the narrowest separating $s$–$t$ cut. Beyond routing pipelines, bipartite matching, image segmentation, and project scheduling all reduce cleanly to polynomial-time flow networks—often turning seemingly combinatorial allocation problems into fast residual-graph updates.',
    ],
  },
  'cs-16': {
    1: [
      'B+ trees optimize read-heavy workloads by keeping all leaf tuples sorted in fixed-size pages (typically 4–16 KiB) with predictable logarithmic disk seeks, paying write amplification on random in-place updates. Log-Structured Merge (LSM) trees flip the trade-off: incoming writes append sequentially into an in-memory memtable and immutable sorted string tables (SSTables) flushed asynchronously via compaction—maximizing write throughput at the cost of extra read fan-out mitigated by Bloom filters.',
    ],
  },
  'cs-20': {
    0: [
      'In $A^*$ search ($f(n) = g(n) + h(n)$), optimality holds whenever heuristic $h(n)$ is admissible (never overestimates true remaining cost to goal), and graph-search efficiency holds without re-expanding nodes when $h(n)$ is consistent ($h(n) \\le c(n, n\') + h(n\')$). For zero-sum two-player games, alpha–beta pruning eliminates entire subtrees provably irrelevant to minimax outcome—cutting effective branching factor toward $\\sqrt{b}$ under good move ordering.',
    ],
    1: [
      'Bayesian networks encode joint probability distributions compactly via directed acyclic graphs (DAGs) capturing conditional independence: rather than storing $2^n - 1$ table entries for $n$ binary variables, each node stores only its probability conditioned on direct parents. Inference algorithms (variable elimination, belief propagation, MCMC sampling) support both forward causal prediction and backward diagnostic updating from observed symptoms.',
    ],
    2: [
      'Markov Decision Processes (MDPs) formalize sequential planning under uncertainty via states, actions, transition probabilities $P(s\' \\mid s, a)$, rewards $R$, and discount factor $\\gamma$. Value iteration solves the Bellman optimality equation recursively by backing up expected future rewards until policy converges—providing the mathematical bedrock linking classical dynamic programming directly to modern reinforcement learning.',
    ],
  },
  'cs-21': {
    1: [
      'Gradient-boosted decision trees (XGBoost, LightGBM, CatBoost) remain dominant on heterogeneous tabular data because axis-aligned splits handle mixed scales, missing values, and sharp threshold interactions naturally without extensive feature scaling. Regularized linear and kernel methods shine when sample size is small relative to dimensionality, where low variance and strong convex optimization guarantees outpace high-capacity over-parameterized learners.',
    ],
  },
  'cs-22': {
    0: [
      'Transformers replaced sequential recurrent hidden states with scaled dot-product self-attention, $\\text{Attention}(Q,K,V) = \\text{softmax}(QK^\\top / \\sqrt{d_k})V$, allowing every token to attend directly to every other token in constant path length while maximizing GPU matrix-multiplication parallelism. The trade-off is quadratic $O(n^2)$ memory/compute in sequence length, motivating flash attention (tiled SRAM kernels), KV-caching, grouped-query attention, and sparse/linear context approximations.',
    ],
  },
};
