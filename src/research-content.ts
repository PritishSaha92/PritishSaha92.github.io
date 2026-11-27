import type { LinkItem } from "./content";

export const btpLinks: LinkItem[] = [
  {
    label: "Paper",
    href: "https://pritishsaha92.github.io/predictive-is-not-actionable/assets/paper/grpo-reward-shaping.pdf",
  },
  { label: "Code", href: "https://github.com/PritishSaha92/grpo-reward-shaping" },
  { label: "Illustrated article", href: "https://pritishsaha92.github.io/predictive-is-not-actionable/" },
  { label: "OpenReview", href: "https://openreview.net/forum?id=9MBGtZ4dvo" },
];

export type ResearchProject = {
  id: string;
  shortTitle: string;
  status: string;
  organization: string;
  title: string;
  question: string;
  summary: string;
  bullets: string[];
  tags: string[];
  note?: { label: string; text: string };
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  caption?: string;
  links: LinkItem[];
};

export const researchFocus = [
  {
    title: "State, memory, and model internals",
    question: "What is worth remembering?",
    description:
      "I’m interested in how reinforcement learning changes an agent’s memory, how that memory guides decisions, and whether it stays useful when goals change.",
    tags: ["belief states", "representation analysis", "agent memory"],
    links: [
      { label: "MARS", to: "/research/#predictive-state" },
      { label: "Mixture of Chapters", to: "/research/#mixture-of-chapters" },
    ],
  },
  {
    title: "Reinforcement learning for reasoning",
    question: "What makes a signal useful for reasoning?",
    description:
      "I study how learning signals assign credit to a model’s reasoning, and what evidence shows that they help it learn. I’m also interested in how agents learn reasoning skills from experience and combine them to solve new problems.",
    tags: ["RL", "reasoning", "credit assignment"],
    links: [{ label: "Bachelor’s thesis", to: "/research/#lavida" }],
  },
  {
    title: "Structure and coordination in RL",
    question: "How can problem structure help an agent learn?",
    description:
      "I’m interested in how RL agents use problem structure to coordinate decisions with limited data, and how uncertainty in their estimates should affect their choices.",
    tags: ["structured RL", "coordinated control", "sequential decisions"],
    links: [{ label: "Current master’s thesis", to: "/research/#mtp" }],
  },
];

export const currentResearch = {
  id: "mtp",
  title: "Master’s thesis",
  status: "Ongoing research · IIT Kharagpur",
  description:
    "For my master’s thesis, I’m studying how problem structure can help RL agents coordinate decisions over time, using maintenance planning as a test case.",
};

export const researchProjects: ResearchProject[] = [
  {
    id: "lavida",
    shortTitle: "Reward shaping in GRPO",
    status: "Bachelor’s thesis · Manuscript submitted",
    organization: "Complex Networks Research Group · IIT Kharagpur · Prof. Pawan Goyal",
    title: "Reward shaping and credit assignment",
    question: "What does a reward signal change about how a model learns?",
    summary:
      "My bachelor’s thesis led to a study of what reward shaping adds after GRPO normalizes rewards. I examine how rewards assign credit to mathematical answers, and why agreement with correctness alone does not tell us how a signal changes learning.",
    bullets: [
      "I trained Qwen2.5-Math-7B with GRPO and LoRA, then audited reward shaping on 4,000 MATH-500 completions.",
      "I derived a random-assignment reference for reward-shaping gradients. In a fixed-checkpoint replay, shuffling penalties among wrong answers preserved alignment with correctness while changing the gradients. This measures credit assignment, not an improvement in reasoning performance.",
    ],
    tags: ["reinforcement learning", "mathematical reasoning", "credit assignment"],
    image: "/images/research/grpo-credit-assignment.png",
    imageWidth: 1485,
    imageHeight: 648,
    imageAlt:
      "Two-panel gradient audit: penalty shuffles change residual-gradient direction; learned and length-based penalties are compared with their own exact random-assignment references.",
    caption:
      "Fixed-checkpoint replay across 185 mixed groups. Gray points shuffle penalties among incorrect answers, preserving alignment with correctness while changing gradients. The right panel compares each rule’s squared residual-gradient norm with its own random-assignment expectation. These measurements do not establish better reasoning performance.",
    note: {
      label: "Current status",
      text: "Submitted to the MATH4AI workshop at AAAI 2027.",
    },
    links: btpLinks,
  },
  {
    id: "predictive-state",
    shortTitle: "MARS",
    status: "MARS 4.0 · Ongoing research",
    organization: "Cambridge AI Safety Hub · Prof. Fernando Rosas",
    title: "Predictive memory for decisions",
    question: "What happens to an agent’s memory when its rewards change?",
    summary:
      "Through MARS, I’m studying how reinforcement learning adapts predictive memory for decisions, and whether that memory retains information useful for other goals. I use environments with exact belief and control benchmarks to distinguish what a model represents from what it uses.",
    bullets: [
      "In earlier sequence-prediction experiments, probes recovered Bayesian hidden-state probabilities from four-layer transformers given input and output streams (R² = 0.985–0.997). Being able to read these beliefs does not establish that a model uses them for decisions.",
      "I built exact Bayesian filters and optimal-policy benchmarks for a task where an agent can pay for another observation or stop and decide.",
    ],
    tags: ["predictive state", "representation analysis", "memory"],
    image: "/images/research/mars-observation-regimes.png",
    imageWidth: 2501,
    imageHeight: 843,
    imageAlt: "Analytical belief manifolds under three observation regimes",
    caption: "Bayesian belief geometry under different observation conditions.",
    links: [
      {
        label: "Early MARS presentation",
        href: "https://drive.google.com/file/d/1e1NrSwDkh5JacG8v2lmQSzG7bedZAJMd/view?usp=sharing",
      },
    ],
  },
  {
    id: "mixture-of-chapters",
    shortTitle: "Mixture of Chapters",
    status: "ICLR 2026 NFAM Workshop · Co-author",
    organization: "Learned memory in transformers",
    title: "Mixture of Chapters: learned memory",
    question: "How can we use a large memory bank without reading every entry?",
    summary:
      "We add a memory bank that is learned during training and queried by transformer layers through cross-attention. The bank is divided into chapters, so each query only needs to access a small part of it.",
    bullets: [
      "The architecture scales to 262,208 learned memory tokens across 4,097 chapters, with sparse top-k routing.",
      "We compare with standard transformers using roughly matched estimates of training compute, and test knowledge retention after instruction fine-tuning.",
    ],
    tags: ["learned memory", "transformers", "sparse routing"],
    image: "/images/research/moc-architecture.jpg",
    imageWidth: 800,
    imageHeight: 561,
    imageAlt: "Mixture of Chapters architecture showing chapter routing and memory cross-attention",
    caption: "Sparse chapter routing connects transformer layers to a learned memory bank.",
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2603.21096" },
      { label: "OpenReview", href: "https://openreview.net/forum?id=uwnwGYICWe" },
      { label: "Code", href: "https://github.com/Tasmay-Tibrewal/Memory" },
    ],
  },
  {
    id: "grit",
    shortTitle: "GRIT",
    status: "arXiv preprint · First author",
    organization: "RAAPID INC · Prof. Amitava Das",
    title: "GRIT: geometry-aware fine-tuning",
    question: "How should a low-rank adapter use its limited capacity?",
    summary:
      "In GRIT, we use curvature information to guide low-rank updates during fine-tuning. The method combines rank-space K-FAC preconditioning, Fisher-guided reprojection, and dynamic rank allocation.",
    bullets: [
      "The method adjusts how much effective rank is used by each LoRA module.",
      "The preprint reports 66.19% on GSM8K with Llama-3.1-8B, compared with 63.38% for LoRA, using a 27.8% smaller effective active update footprint.",
    ],
    tags: ["PEFT", "optimization geometry", "efficient adaptation"],
    note: {
      label: "About the reported reduction",
      text: "This measures the effective active update size. The full tensors are still allocated during training, so it should not be read as an equivalent saving in GPU memory or inference time.",
    },
    image: "/images/research/grit-pipeline.png",
    imageWidth: 1127,
    imageHeight: 207,
    imageAlt:
      "GRIT pipeline from low-rank updates through K-FAC preconditioning and Fisher-guided reprojection",
    caption: "Curvature-aware updates and Fisher-guided allocation of effective rank.",
    links: [
      { label: "Preprint", href: "https://arxiv.org/abs/2601.00231" },
      {
        label: "RAAPID article",
        href: "https://www.raapidinc.com/labs/grit-geometry-aware-peft-kfac-fisher-rank-adaptation/",
      },
      {
        label: "Technical disclosure",
        href: "https://www.raapidinc.com/labs/geometric-reprojection-instruction-tuning-language-model/",
      },
    ],
  },
];
