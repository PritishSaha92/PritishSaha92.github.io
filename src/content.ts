export type LinkItem = {
  label: string;
  href: string;
};

export { researchFocus, researchProjects, currentResearch } from "./research-content";
export type { ResearchProject } from "./research-content";

export const contactEmail = "pritish171@gmail.com";

export const profileLinks: LinkItem[] = [
  { label: "CV", href: "/cv/" },
  { label: "Email", href: `mailto:${contactEmail}` },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/pritish-saha-436a1922a/" },
  { label: "GitHub", href: "https://github.com/PritishSaha92" },
  { label: "Scholar", href: "https://scholar.google.com/citations?user=gmXhzpMAAAAJ&hl=en" },
];

export const interests = [
  "Reinforcement learning",
  "Reasoning",
  "Predictive state",
  "Agent memory",
  "Model internals",
  "Efficient learning & adaptation",
];

export const updates = [
  {
    date: "Nov 2026",
    dateTime: "2026-11",
    text: "I submitted my bachelor’s thesis paper on reward shaping and credit assignment in GRPO to the MATH4AI workshop at AAAI 2027.",
  },
  {
    date: "Jul 2026",
    dateTime: "2026-07",
    text: "I finished my internships at RAAPID INC and Axis Bank, where I worked on fine-tuning, clinical NLP, and transaction graphs.",
  },
  {
    date: "Mar 2026",
    dateTime: "2026-03",
    text: "Our paper, Mixture of Chapters, was accepted at the ICLR 2026 NFAM Workshop.",
  },
  { date: "Jan 2026", dateTime: "2026-01", text: "Our GRIT preprint is on arXiv. I’m the first author." },
];

export const publications = [
  {
    year: "2026",
    title: "What Survives Group Normalization? A Credit-Assignment Audit of Reward Shaping in GRPO",
    status: "Submitted",
    venue: "MATH4AI · AAAI 2027 workshop submission",
    role: "Author",
    description:
      "I examine what reward shaping changes after group normalization. Shuffling penalties can preserve alignment with correctness while changing training gradients, exposing a gap between outcome discrimination and credit assignment.",
    links: [
      { label: "Manuscript on OpenReview", href: "https://openreview.net/forum?id=9MBGtZ4dvo" },
      { label: "Workshop", href: "https://sites.google.com/view/math4aiworkshop2027/call-of-papers" },
    ],
  },
  {
    year: "2026",
    title: "Mixture of Chapters: Scaling Learnt Memory in Transformers",
    status: "Workshop paper",
    venue: "ICLR 2026 NFAM Workshop",
    role: "Co-author",
    description:
      "We use sparse chapter routing to let transformers query a much larger learned memory bank, and study how well they retain knowledge after instruction fine-tuning.",
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2603.21096" },
      { label: "OpenReview", href: "https://openreview.net/forum?id=uwnwGYICWe" },
      { label: "Code", href: "https://github.com/Tasmay-Tibrewal/Memory" },
    ],
  },
  {
    year: "2026",
    title:
      "GRIT: Geometry-Aware PEFT with K-FAC Preconditioning, Fisher-Guided Reprojection, and Dynamic Rank Adaptation",
    status: "Preprint",
    venue: "arXiv preprint",
    role: "First author",
    description:
      "GRIT uses curvature information to guide low-rank updates and allocate adapter capacity during fine-tuning.",
    links: [
      { label: "Preprint", href: "https://arxiv.org/abs/2601.00231" },
      {
        label: "RAAPID article",
        href: "https://www.raapidinc.com/labs/grit-geometry-aware-peft-kfac-fisher-rank-adaptation/",
      },
    ],
  },
];

export const experiences = [
  {
    period: "Aug 2026–Present",
    title: "Master’s Thesis",
    place: "Industrial and Systems Engineering, IIT Kharagpur · Prof. Sri Krishna Kumar",
    description:
      "I study how problem structure helps RL agents coordinate decisions, using maintenance planning as a test case. I built a recurrent controller and evaluate it against learned and rule-based alternatives, examining which gains come from the representation and which depend on training.",
  },
  {
    period: "Dec 2025–Present",
    title: "MARS 4.0 Fellow",
    place: "Cambridge AI Safety Hub · Prof. Fernando Rosas · Hybrid",
    description:
      "I study how RL adapts predictive memory for decisions and new goals. My work includes transformer representation probes, exact Bayesian filters, and control benchmarks for decisions under partial observability.",
  },
  {
    period: "Jul 2025–May 2026",
    title: "Bachelor’s Thesis",
    place: "Complex Networks Research Group (CNeRG), IIT Kharagpur · Prof. Pawan Goyal",
    description:
      "I studied learning signals for mathematical reasoning using GRPO and LoRA. The work led to a manuscript auditing how reward shaping changes credit assignment after group normalization, now submitted to MATH4AI at AAAI 2027.",
    links: [
      { label: "Manuscript on OpenReview", href: "https://openreview.net/forum?id=9MBGtZ4dvo" },
    ],
  },
  {
    period: "Mar 2025–Jul 2026",
    title: "Research Intern",
    place: "RAAPID INC · Prof. Amitava Das · Remote",
    description:
      "I developed GRIT for parameter-efficient fine-tuning and prototyped Triton kernels and CUDA scheduling for its optimization. I also worked on clinical named-entity recognition, rebuilding the evaluation pipeline and adding checks for malformed outputs and incorrect text spans.",
    links: [
      {
        label: "Research",
        href: "https://www.raapidinc.com/labs/grit-geometry-aware-peft-kfac-fisher-rank-adaptation/",
      },
      {
        label: "Technical disclosure",
        href: "https://www.raapidinc.com/labs/geometric-reprojection-instruction-tuning-language-model/",
      },
    ],
  },
  {
    period: "May–Jul 2026",
    title: "Data Science Intern",
    place: "Axis Bank, Business Intelligence Unit · Mumbai",
    description:
      "I built a transaction-graph pipeline to help analysts review suspected loan fraud, working with 224.8M accounts and 1.31B transfers. I evaluated it on monthly cohorts; without fraud-confirmation dates, those results don’t establish how it would perform in live use.",
    bullets: [
      "Built a 3.22M-node scope graph connecting about 80% of September candidate accounts.",
      "The top 1% of the review queue achieved 5.49× mean lift across three retrospective monthly cohorts.",
    ],
    links: [
      {
        label: "Final presentation",
        href: "https://drive.google.com/file/d/1sOSdI06d-h-Mi6OKhAklsaRF8sPu17tN/view?usp=sharing",
      },
    ],
  },
];

export const appliedProjects = [
  {
    title: "GenAI analytics dashboard",
    meta: "3rd Place · General Championship Data Analytics, IIT Kharagpur",
    description:
      "I led Patel Hall’s team in building a dashboard for asking questions about data in plain language. It generates and repairs SQL and helps identify useful business metrics. We evaluated it on synthetic data.",
    tags: ["LangGraph", "FastAPI", "analytics"],
    links: [
      {
        label: "Presentation",
        href: "https://drive.google.com/file/d/1VRiHxlmjm4wJ9ezu4tE9BwB5iGUvbngH/view?usp=sharing",
      },
    ],
  },
  {
    title: "DRISHTI: multimodal remote sensing",
    meta: "4th Place · ISRO GeoNLI · Inter IIT Tech Meet 14.0",
    description:
      "I worked with the team on DRISHTI, a competition prototype for answering questions about RGB, SAR, and infrared imagery. It combines vision-language models with SAM3-based grounding for tasks such as captioning, counting, and estimating area.",
    tags: ["vision-language models", "remote sensing", "multimodal"],
    links: [
      {
        label: "Report",
        href: "https://drive.google.com/file/d/1wV529gO1rOvvg5_gR5nNmlEWt_f33v0g/view?usp=sharing",
      },
    ],
  },
  {
    title: "Amazon ML Challenge 2026",
    meta: "Business entity resolution",
    description:
      "My team built a system to match noisy business records across the US, India, and France. We combined multilingual retrieval, LightGBM, and cross-encoders, then resolved competing matches so each target record was assigned to at most one business. Our submission scored 0.990689 macro F0.5 on the public leaderboard.",
    tags: ["multilingual retrieval", "LightGBM", "cross-encoders"],
    links: [
      { label: "Code", href: "https://github.com/PritishSaha92/Amazon-ML-26" },
      {
        label: "Solution report",
        href: "https://github.com/PritishSaha92/Amazon-ML-26/blob/main/docs/SOLUTION.md",
      },
    ],
  },
  {
    title: "American Express Campus Challenge",
    meta: "National Finalist · Decision Science Track",
    description:
      "My team built an offer-ranking system using customer history, boosted trees, and a residual Transformer. We used point-in-time joins and kept customers separate between training and validation to limit leakage.",
    tags: ["ranking", "temporal ML", "ensembles"],
    links: [{ label: "Code", href: "https://github.com/PritishSaha92/AmEX-Spacebar-Sketchers-2025" }],
  },
];

export const tools = [
  "Python",
  "C/C++",
  "SQL",
  "PyTorch",
  "JAX",
  "FSDP/DTensor",
  "CUDA",
  "Triton",
  "Transformers",
  "PEFT/LoRA",
  "bitsandbytes",
  "TRL",
  "vLLM",
  "FlashAttention-2",
  "PySpark",
  "Spark SQL",
  "Hadoop/HDFS",
  "GraphFrames",
  "SLURM",
  "Docker",
  "Linux",
  "Git",
  "WebDataset",
  "LangGraph",
];
