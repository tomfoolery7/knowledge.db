import type { Chapter } from '../types';

export const CS_CHAPTERS_PART_4: Chapter[] = [
  {
    id: 'cs-19',
    number: '18',
    slug: 'cryptography-security',
    part: 'Intelligence, Security & Interaction',
    domain: 'Security',
    title: 'Cryptography & Applied Security',
    subtitle: 'Engineering secrecy, integrity, and identity assuming an active adversary controls the wire.',
    summary: 'Symmetric AEAD, Diffie–Hellman/RSA/ECC, hashing & MACs, PKI, zero-knowledge proofs, post-quantum lattices, and threat modeling.',
    readTime: '8 min read',
    relatedModel: 'diffie-hellman',
    sections: [
      {
        id: 'crypto-primitives',
        title: 'Symmetric, Asymmetric, and Authenticated Primitives',
        paragraphs: [
          'Modern cryptography relies on Kerckhoffs’s principle: security depends strictly on keeping keys secret, never hiding the algorithm. Fast symmetric AEAD ciphers (AES-GCM, ChaCha20-Poly1305) guarantee confidentiality and tamper-detection simultaneously. Asymmetric systems solve key distribution over public wires using hard algebraic traps—Diffie–Hellman key exchange, RSA factoring, and Elliptic Curve Cryptography (ECC).',
          'Cryptographic hash functions (SHA-256, BLAKE3) compress inputs deterministically with preimage and collision resistance. Passwords require deliberately memory-hard key-derivation functions (Argon2id, scrypt) plus unique salts—never bare fast hashes.'
        ],
        comparison: {
          heading: 'Core Cryptographic Building Blocks',
          columns: ['Primitive', 'Security Goal', 'Standard Modern Choice'],
          rows: [
            ['AEAD Cipher', 'Confidentiality + tamper detection', 'AES-256-GCM, ChaCha20-Poly1305'],
            ['Key Exchange', 'Agree shared secret over public wire', 'X25519 (ECDH) + hybrid ML-KEM'],
            ['Digital Signature', 'Authenticity & non-repudiation', 'Ed25519, ECDSA, ML-DSA'],
            ['Password KDF', 'Resist GPU brute-force guessing', 'Argon2id with per-user salt'],
          ],
        }
      },
      {
        id: 'pki-zkp-pq',
        title: 'PKI, Zero-Knowledge Proofs, and Post-Quantum Shifts',
        paragraphs: [
          'Encryption alone cannot stop a man-in-the-middle pretending to be your bank. Public Key Infrastructure (PKI) binds identities to public keys via signed Certificate Authority chains verified inside TLS 1.3. Zero-knowledge proofs (zk-SNARKs, zk-STARKs) let a prover demonstrate knowledge of a secret or validity of a computation without revealing the underlying data.',
          'Because Shor’s algorithm breaks RSA and ECC on future fault-tolerant quantum hardware, NIST standardized lattice-based post-quantum algorithms (ML-KEM, ML-DSA) deployed increasingly in hybrid mode to defeat "harvest now, decrypt later" adversaries.'
        ]
      },
      {
        id: 'applied-security',
        title: 'Threat Modeling and Defense-in-Depth',
        paragraphs: [
          'Real breaches rarely crack AES—they exploit software bugs, leaked tokens, or confused boundaries: injection flaws (solved by parameterized queries), cross-site scripting (contextual output encoding + CSP), broken authorization checks, memory corruption, and microarchitectural side channels (Spectre/Meltdown leaking secrets via CPU cache timing).'
        ],
        keyPoints: [
          { term: 'Least Privilege & Zero Trust', detail: 'Grant every service, user, and token strictly the narrowest scope needed; verify identity and authorization per request rather than trusting implicit private-network location.' },
          { term: 'STRIDE Threat Modeling', detail: 'Systematic design checklist enumerating Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, and Elevation of privilege before shipping code.' },
          { term: 'CSRF, SSRF & Supply-Chain Attacks', detail: 'Block cross-site request forgery via SameSite cookies/Origin checks, server-side request forgery via egress allowlists and metadata blocking, and dependency tampering via locked cryptographic hashes and reproducible builds.' },
        ]
      }
    ],
    thinkers: [
      { name: 'Whitfield Diffie & Martin Hellman', years: '1944– / 1945–', contribution: 'Introduced public-key cryptography and key exchange over insecure channels (1976).' },
      { name: 'Ron Rivest, Adi Shamir & Leonard Adleman', years: 'Contemporary', contribution: 'Created RSA public-key encryption and signatures anchored in integer factoring (1977).' },
      { name: 'Shafi Goldwasser & Silvio Micali', years: '1958– / 1954–', contribution: 'Formalized probabilistic encryption and zero-knowledge interactive proofs (Turing Award 2012).' }
    ],
    coreTerms: ['Kerckhoffs’s Principle', 'AEAD', 'ECDH / X25519', 'Argon2id', 'Zero-Knowledge Proof', 'Side-Channel Attack'],
    takeaways: [
      'Never roll custom cryptography—compose audited AEAD, standard curves, and parameterized APIs.',
      'Encryption protects secrecy; authentication tags and PKI certificates defeat active tampering.',
      'Compute a live shared secret without transmitting secrets in the Diffie–Hellman model.'
    ]
  },
  {
    id: 'cs-20',
    number: '19',
    slug: 'classical-ai-search',
    part: 'Intelligence, Security & Interaction',
    domain: 'Classical AI',
    title: 'Classical AI, Search & Reasoning',
    subtitle: 'Explicit planning, adversarial game trees, constraint satisfaction, and probabilistic graphical inference.',
    summary: 'State-space search, minimax & alpha–beta pruning, CSPs, Bayesian networks, Markov decision processes, and value iteration.',
    readTime: '7 min read',
    sections: [
      {
        id: 'search-games',
        title: 'Heuristic Search and Adversarial Trees',
        paragraphs: [
          'Early AI formalized intelligence as navigating discrete state spaces toward goal states. Informed heuristics (A*) slash exponential branching when admissible; in two-player zero-sum games (chess, Go), Minimax assumes optimal opponent replies while alpha–beta pruning discards provably irrelevant subtrees without changing the final decision. Modern game engines combine pruning or Monte Carlo Tree Search (MCTS) with learned evaluation functions.'
        ]
      },
      {
        id: 'csp-bayes',
        title: 'Constraints and Bayesian Networks',
        paragraphs: [
          'Constraint Satisfaction Problems (scheduling, routing, Sudoku) exploit backtracking paired with arc consistency (AC-3) and minimum-remaining-values heuristics to fail fast. Under uncertainty, Bayesian networks factor high-dimensional joint distributions into sparse directed acyclic graphs of conditional independencies—enabling exact diagnostic reasoning and causal intervention modeling (Pearl’s do-calculus).'
        ]
      },
      {
        id: 'mdp-rl',
        title: 'Markov Decision Processes & Sequential Decisions',
        paragraphs: [
          'When actions yield stochastic transitions and delayed rewards, Markov Decision Processes (MDPs) define states, actions, transition probabilities, and discount γ. Bellman’s optimality equation solves optimal policies via value iteration or reinforcement learning (Q-learning, policy gradients) balancing exploration against exploitation.'
        ],
        principle: {
          label: 'Symbolic Trade-Off',
          statement: 'Explicit logic and planning excel at verifiable precision, hard constraints, and exact combinatorics—yet turn brittle against messy raw pixels, unscripted language, and noisy physical sensors.',
        }
      }
    ],
    thinkers: [
      { name: 'John McCarthy', years: '1927–2011', contribution: 'Coined "Artificial Intelligence" (1956) and pioneered symbolic reasoning and planning.' },
      { name: 'Judea Pearl', years: '1936–', contribution: 'Developed Bayesian networks and formal causal inference (do-calculus, Turing Award 2011).' },
      { name: 'Richard Sutton & Andrew Barto', years: 'Contemporary', contribution: 'Systematized temporal-difference reinforcement learning and value-based control.' }
    ],
    coreTerms: ['Alpha–Beta Pruning', 'MCTS', 'Arc Consistency', 'Bayesian Network', 'Bellman Equation', 'Exploration–Exploitation'],
    takeaways: [
      'Factoring problems via conditional independence or heuristics turns impossible trees tractable.',
      'Bellman recursion links immediate rewards cleanly to discounted long-run future value.',
      'Neuro-symbolic hybrids pair learned perception with exact search and hard constraint verification.'
    ]
  },
  {
    id: 'cs-21',
    number: '20',
    slug: 'machine-learning-foundations',
    part: 'Intelligence, Security & Interaction',
    domain: 'Machine Learning',
    title: 'Machine Learning Foundations',
    subtitle: 'Learning generalizable predictive functions from finite noisy samples without memorizing noise.',
    summary: 'ERM, bias–variance tradeoff, regularization, linear/tree/ensemble models, cross-validation, data leakage, and distribution shift.',
    readTime: '8 min read',
    relatedModel: 'bias-variance',
    sections: [
      {
        id: 'generalization',
        title: 'Generalization and the Bias–Variance Trade-Off',
        paragraphs: [
          'Unlike deterministic programs coding explicit rules, machine learning minimizes expected loss over unseen future data drawn from distribution P(X, Y). Because we only observe a finite training sample, Empirical Risk Minimization risks overfitting noise. Total squared prediction error decomposes into three forces: irreducible noise, bias (systematic error from overly rigid hypotheses), and variance (sensitivity to quirks of a particular training draw).',
          'Regularization constrains model complexity explicitly—L2 (Ridge) shrinks large weights smoothly, while L1 (Lasso) drives irrelevant feature weights exactly to zero for sparsity.'
        ]
      },
      {
        id: 'model-families',
        title: 'Core Classical Model Families',
        paragraphs: [
          'Across structured tabular data, gradient-boosted decision trees routinely outperform deep neural networks with far less tuning.'
        ],
        comparison: {
          heading: 'Classical ML Families Compared',
          columns: ['Family', 'Inductive Bias', 'Best Fit'],
          rows: [
            ['Linear / Logistic', 'Additive global hyperplane boundary', 'Interpretable baselines & high-dim sparse text'],
            ['Support Vector Machine', 'Maximum-margin separating boundary + kernels', 'Medium-scale structured classification'],
            ['Random Forest (Bagging)', 'Averages uncorrelated deep trees to slash variance', 'Noisy tabular features with minimal tuning'],
            ['Gradient Boosting (XGBoost)', 'Sequentially fits residual errors to lower bias', 'State-of-the-art heterogeneous tabular prediction'],
            ['k-Means / PCA', 'Cluster centroids / orthogonal variance axes', 'Unsupervised exploration & compression'],
          ],
        }
      },
      {
        id: 'evaluation-leakage',
        title: 'Validation Rigor, Leakage, and Shift',
        paragraphs: [
          'Reliable ML hinges more on clean evaluation than clever math. Always partition strict holdout/cross-validation splits (grouped by user or timestamp for sequential data) before computing scalers, imputers, or feature selectors—preventing data leakage that fabricates illusory accuracy. Even leak-free models degrade silently under covariate shift (input drift) or concept drift (changing world rules), requiring continuous post-deployment monitoring.'
        ]
      }
    ],
    thinkers: [
      { name: 'Vladimir Vapnik', years: '1936–', contribution: 'Co-created statistical learning theory (VC dimension) and Support Vector Machines.' },
      { name: 'Leo Breiman', years: '1928–2005', contribution: 'Invented Random Forests and championed predictive validation over opaque model assumptions.' },
      { name: 'Trevor Hastie & Robert Tibshirani', years: 'Contemporary', contribution: 'Co-developed Lasso regularization and generalized additive modeling.' }
    ],
    coreTerms: ['Bias–Variance Trade-Off', 'Regularization (L1/L2)', 'Gradient Boosting', 'Cross-Validation', 'Data Leakage', 'Distribution Shift'],
    takeaways: [
      'Training accuracy measures memory; held-out test loss measures generalization.',
      'Data leakage invalidates otherwise pristine experiments far more often than optimizer bugs.',
      'Explore live underfitting vs. overfitting curves in the interactive Bias–Variance model.'
    ]
  },
  {
    id: 'cs-22',
    number: '21',
    slug: 'deep-learning-generative',
    part: 'Intelligence, Security & Interaction',
    domain: 'Deep Learning',
    title: 'Deep Learning & Generative Models',
    subtitle: 'Composing differentiable layers, reverse-mode autodiff, self-attention, and probabilistic generation.',
    summary: 'Backpropagation, SGD/Adam, residual networks, CNNs, Transformers & attention, diffusion models, RLHF, scaling laws, and limits.',
    readTime: '8 min read',
    sections: [
      {
        id: 'autodiff-archs',
        title: 'Differentiable Architectures and Backpropagation',
        paragraphs: [
          'Deep networks stack parameterized linear projections with smooth nonlinearities (ReLU, GELU, SiLU) to learn hierarchical representations directly from raw inputs. Reverse-mode automatic differentiation (backpropagation) computes exact gradients of scalar loss with respect to billions of parameters in one backward pass matching forward cost. Residual skip connections (x + F(x)), layer normalization, and adaptive optimizers (AdamW) prevent vanishing gradients across deep stacks.'
        ],
        comparison: {
          heading: 'Major Neural Architecture Families',
          columns: ['Architecture', 'Structural Inductive Bias', 'Primary Domain'],
          rows: [
            ['CNN (Convolutional)', 'Local receptive fields & translation equivariance', 'Spatial images, audio spectrograms, medical scans'],
            ['RNN / State-Space', 'Recurrent hidden state stepping sequentially', 'Streaming signals, low-memory long sequences'],
            ['Transformer', 'Content-based self-attention over all pairs $O(n^2)$', 'Language, code, multimodal tokens, protein folding'],
            ['VAE / GAN / Diffusion', 'Latent priors, adversarial games, or iterative denoising', 'High-fidelity image, audio, video & molecule generation'],
          ],
        }
      },
      {
        id: 'transformers-alignment',
        title: 'Transformers, Scaling Laws, and Post-Training',
        paragraphs: [
          'The Transformer replaced sequential recurrence with parallel scaled dot-product attention: $$\\mathrm{Softmax}\\!\\left(\\frac{QK^\\top}{\\sqrt{d_k}}\\right)V$$ dynamically routing information between any two tokens regardless of distance (accelerated in practice by IO-aware FlashAttention, KV-caching during decoding, and sparse Mixture-of-Experts routing). Across large language models, compute-optimal scaling laws (Chinchilla) balance parameter count against training tokens roughly proportionally. Post-training shapes raw next-token predictors into assistants via supervised fine-tuning (SFT) and preference optimization (RLHF / DPO).'
        ]
      },
      {
        id: 'limits-interpretability',
        title: 'Known Limitations and Epistemic Humility',
        paragraphs: [
          'Despite striking fluency, autoregressive generators optimize conditional token plausibility rather than grounded factual truth—producing confident hallucinations, sensitivity to prompt framing, and uneven multi-step reliability outside verification loops. Mechanistic interpretability seeks to decompose opaque weights into understandable circuits, yet full transparency of frontier models remains an open research problem.'
        ],
        keyPoints: [
          { term: 'Positional Encodings (RoPE)', detail: 'Because bare self-attention is permutation-invariant, Transformers inject token order—modern Rotary Position Embeddings (RoPE) encode relative distance directly by rotating query and key vectors.' },
          { term: 'RAG & Tool Augmentation', detail: 'Retrieval-Augmented Generation grounds responses in live external citations fetched at query time, while tool execution delegates arithmetic, search, and code checks to deterministic software.' },
        ]
      }
    ],
    thinkers: [
      { name: 'Geoffrey Hinton, Yann LeCun & Yoshua Bengio', years: 'Contemporary', contribution: 'Pioneered backpropagation, convolutional networks, and deep representation learning (Turing Award 2018).' },
      { name: 'Ashish Vaswani & Attention Co-Authors', years: 'Contemporary', contribution: 'Introduced the Transformer architecture eliminating recurrence via self-attention (2017).' },
      { name: 'Kaiming He', years: 'Contemporary', contribution: 'Created Residual Networks (ResNet), enabling stable optimization of ultra-deep networks.' }
    ],
    coreTerms: ['Backpropagation', 'Residual Connection', 'Self-Attention', 'Chinchilla Scaling', 'RLHF / DPO', 'Hallucination'],
    takeaways: [
      'Deep learning turns feature engineering into differentiable end-to-end representation learning.',
      'Self-attention trades quadratic sequence length cost for direct long-range routing and massive parallelism.',
      'Fluency is not verification—pair generative models with retrieval, tools, or formal checks.'
    ]
  },
  {
    id: 'cs-23',
    number: '22',
    slug: 'graphics-vision-geometry',
    part: 'Intelligence, Security & Interaction',
    domain: 'Graphics & Vision',
    title: 'Computer Graphics, Vision & Geometry',
    subtitle: 'Projecting 3D physical light transport onto 2D pixels—and inverting pixels back into 3D structure.',
    summary: 'Homogeneous transforms, rasterization vs. ray tracing, GPU SIMT architecture, PBR/BRDF lighting, Nyquist aliasing, and SLAM.',
    readTime: '7 min read',
    sections: [
      {
        id: 'rendering',
        title: 'Coordinate Pipelines: Rasterization vs. Ray Tracing',
        paragraphs: [
          'Graphics maps 3D vertices through homogeneous 4×4 matrices (model → view → perspective projection) into screen coordinates. Rasterization projects triangles forward onto pixels using depth buffers (Z-buffer), achieving real-time 60–240 fps across massively parallel GPU shader cores running SIMT warps (Single Instruction, Multiple Threads).',
          'Path/ray tracing simulates the rendering equation (Kajiya) backward from camera rays bouncing off surfaces—capturing accurate global illumination, caustics, and soft reflections naturally, accelerated spatially via Bounding Volume Hierarchies (BVH) and modern denoisers.'
        ],
        comparison: {
          heading: 'Forward Rendering vs. Inverse Vision',
          columns: ['Task', 'Direction', 'Core Mathematical Challenge'],
          rows: [
            ['Rasterization / Ray Tracing', '3D Scene → 2D Image', 'Visibility, physically based BRDF shading, anti-aliasing'],
            ['Image Filtering & Edges', '2D Image → 2D Features', 'Convolution, frequency sampling (Nyquist theorem)'],
            ['Stereo / Structure from Motion', 'Multiple 2D Views → 3D Geometry', 'Epipolar geometry, camera calibration, bundle adjustment'],
            ['Visual SLAM', 'Video Stream → Pose + Map', 'Drift correction & loop closure under real-time compute'],
          ],
        }
      },
      {
        id: 'sampling-pbr',
        title: 'Sampling Theory and Physically Based Materials',
        paragraphs: [
          'Converting continuous scenes to discrete pixel grids obeys the Nyquist–Shannon sampling theorem: frequencies exceeding half the sampling rate fold backward as jagged aliasing artifacts, suppressed by pre-filtering or multisampling (MSAA/TAA). Physically Based Rendering (PBR) models energy-conserving Bidirectional Reflectance Distribution Functions (BRDFs)—separating dielectric diffuse scatter from metallic Fresnel mirror reflections.'
        ]
      },
      {
        id: 'neural-vision-3d',
        title: 'Neural Vision, 3D Reconstruction, and Rotations',
        paragraphs: [
          'Modern computer vision fuses classical projective geometry with deep architectures: convolutional detectors and U-Net/Transformer segmenters localize objects at pixel precision, while Vision Transformers (ViTs) treat image patches directly as attention tokens. For photorealistic 3D capture from sparse photographs, Neural Radiance Fields (NeRFs) and 3D Gaussian Splatting optimize differentiable scene representations yielding real-time novel-view synthesis.',
          'Representing 3D orientation reliably matters across both graphics and robotics: Euler angles suffer gimbal lock (losing a rotational degree of freedom when two axes align), so engines store rotations as unit quaternions supporting smooth spherical linear interpolation (SLERP) without singularities.'
        ]
      }
    ],
    thinkers: [
      { name: 'Ivan Sutherland', years: '1938–', contribution: 'Built Sketchpad (1963), pioneering interactive computer graphics and object-oriented constraints.' },
      { name: 'Jim Kajiya', years: '1950–', contribution: 'Formulated the rendering equation unifying global illumination and path tracing (1986).' },
      { name: 'Edwin Catmull & Pat Hanrahan', years: '1945– / 1954–', contribution: 'Created Z-buffer/texture fundamentals and programmable GPU shading (Turing Award 2019).' }
    ],
    coreTerms: ['Homogeneous Matrix', 'Z-Buffer', 'BVH', 'BRDF / PBR', 'Nyquist Aliasing', 'Epipolar Geometry'],
    takeaways: [
      'Rasterization excels at raw triangle throughput; ray tracing models light bounces faithfully.',
      'Aliasing happens whenever discrete pixels undersample sharp edges or high-frequency textures.',
      'Computer vision solves the ill-posed inverse problem of graphics—recovering 3D reality from flat projections.'
    ]
  },
  {
    id: 'cs-24',
    number: '24',
    slug: 'hci-ethics-society',
    part: 'Intelligence, Security & Interaction',
    domain: 'HCI & Ethics',
    title: 'Human–Computer Interaction & Ethics',
    subtitle: 'Designing interfaces aligned with human motor/cognitive limits and governing algorithmic power responsibly.',
    summary: 'Fitts’s law, Hick’s law, Norman’s gulfs, accessibility/WCAG, fairness impossibility, differential privacy, and AI safety.',
    readTime: '7 min read',
    relatedModel: 'fitts-law',
    sections: [
      {
        id: 'interaction-laws',
        title: 'Cognitive & Motor Laws of Interface Design',
        paragraphs: [
          'Effective software fits human bandwidth rather than forcing users to memorize hidden machine state. Fitts’s law models pointing movement time quantitatively as $$\\mathrm{MT} = a + b \\log_2\\!\\left(\\frac{2D}{W}\\right)$$ closer, wider targets (and infinitely tall screen edges) dramatically cut effort. Hick’s law notes choice reaction time rises logarithmically with equally likely options. Don Norman framed friction through two gaps: the Gulf of Execution (figuring out what action triggers intent) and the Gulf of Evaluation (verifying what state actually changed).'
        ]
      },
      {
        id: 'accessibility-privacy',
        title: 'Accessibility and Mathematical Privacy',
        paragraphs: [
          'Universal design treats keyboard navigation, semantic ARIA hierarchies, screen-reader focus order, reduced motion, and high-contrast legibility (WCAG standards) as core engineering invariants rather than afterthoughts.',
          'At population scale, removing names fails privacy: combining ZIP code, birthdate, and sex re-identifies most individuals. Differential privacy guarantees mathematically bounded leakage: injecting calibrated Laplace or Gaussian noise ensures any single person’s inclusion changes aggregate query outputs by at most eᵋ.'
        ]
      },
      {
        id: 'fairness-impossibility',
        title: 'Algorithmic Fairness and Sociotechnical Responsibility',
        paragraphs: [
          'Automated decisions affect hiring, credit, healthcare, and criminal risk scoring—carrying structural feedback loops. Crucially, fairness impossibility theorems (Chouldechova; Kleinberg et al.) prove that whenever base rates differ between groups, no imperfect classifier can simultaneously satisfy calibration, equal false-positive rates, and equal false-negative rates. Technical optimization therefore never substitutes for explicit human value judgments, contestability, and transparent governance.'
        ],
        keyPoints: [
          { term: 'Usability Heuristics & Cognitive Load', detail: 'Nielsen’s principles—visible system status, error prevention, recognition over recall, and forgiving undo—cut extraneous working-memory load so users stay focused on their goal.' },
          { term: 'Dark Patterns & Informed Agency', detail: 'Deceptive layouts exploit confirmation bias and friction asymmetry (easy opt-in, buried opt-out) to override user intent—turning interaction design from usability into an ethical boundary.' },
        ]
      }
    ],
    thinkers: [
      { name: 'Douglas Engelbart', years: '1925–2013', contribution: 'Pioneered the mouse, hypertext, video conferencing, and augmenting human intellect.' },
      { name: 'Don Norman', years: '1935–', contribution: 'Defined affordances, signifiers, conceptual models, and gulfs of execution/evaluation.' },
      { name: 'Cynthia Dwork', years: '1958–', contribution: 'Co-invented differential privacy, quantifying individual privacy bounds mathematically.' }
    ],
    coreTerms: ['Fitts’s Law', 'Hick’s Law', 'Gulf of Execution', 'WCAG Accessibility', 'Differential Privacy', 'Fairness Impossibility'],
    takeaways: [
      'Target size, proximity, and immediate feedback directly govern human speed and error rates.',
      'True privacy demands formal noise bounds like differential privacy, never naive de-identification.',
      'Test Fitts’s pointing equation directly with your cursor inside the interactive Fitts’s Law model.'
    ]
  }
];
