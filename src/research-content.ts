import type { LinkItem } from "./content";
import { mentors } from "./mentors";

export const articles = {
  halo: {
    title: "When should a language model trust its own answer?",
    href: "https://huggingface.co/spaces/Pritish92/halo-when-to-verify",
    date: "December 2026",
    dateTime: "2026-12",
    description:
      "I trained a model to decide when to double-check its work. What I didn’t expect was that a pair of parentheses could change whether it answered at all.",
    image: "/images/research/halo-live-comparison.png",
  },
  grpo: {
    title: "Predictive Is Not Actionable",
    href: "https://pritishsaha92.github.io/predictive-is-not-actionable/",
    date: "November 2026",
    dateTime: "2026-11",
    description:
      "If two solutions to a maths problem are both wrong, does it matter which one gets the larger penalty? I shuffled the penalties to see what changed inside GRPO.",
    image: "/images/research/grpo-credit-assignment.png",
  },
};

export const marsProgramme = { label: "MARS 4.0", href: "https://caish.org/mars" };
export const gritPreprint = { label: "Preprint", href: "https://arxiv.org/abs/2601.00231" };

export const btpLinks: LinkItem[] = [
  {
    label: "Paper",
    href: "https://pritishsaha92.github.io/predictive-is-not-actionable/assets/paper/grpo-reward-shaping.pdf",
  },
  { label: "Code", href: "https://github.com/PritishSaha92/grpo-reward-shaping" },
  { label: "Illustrated article", href: articles.grpo.href },
];

export type ResearchProject = {
  id: string;
  shortTitle: string;
  programme?: LinkItem;
  status: string;
  organization: string;
  supervisor?: LinkItem;
  title: string;
  question: string;
  summary: string;
  findings: string[];
  highlight: string;
  note?: { label: string; text: string };
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  caption?: string;
  links: LinkItem[];
};

export const currentResearch = {
  id: "mtp",
  title: "Coordinating maintenance decisions",
  status: "Master’s thesis · IIT Kharagpur",
  supervisor: mentors.kumar,
  description:
    "Combining several repairs in one visit can save money. Waiting for the next visit can also make a fault more expensive to fix. I study how an RL agent can use what we know about these shared costs to decide when to act, especially when its estimates are uncertain.",
};

export const researchProjects: ResearchProject[] = [
  {
    id: "halo",
    shortTitle: "Halo",
    status: "White Circle Halo Competition · December 2026",
    organization: "Independent research · gpt-oss track",
    title: "Learning when to verify an answer",
    question: "When is it worth checking an answer?",
    summary:
      "If a model makes an arithmetic mistake, I’d like it to try the calculation again. If it gets a town’s name wrong, I’d rather it look it up. I kept gpt-oss-20b frozen and trained a small LoRA adapter to choose whether to keep the answer, check it, search Wikipedia, or abstain.",
    findings: [
      "I modified Halo’s offline GRPO trainer to subtract the mean reward in each group. I compared it with supervised fine-tuning on the same 11,111 examples across three training seeds.",
      "On 1,500 held-out questions, the selected GRPO checkpoint gave 12.6 more correct answers per 100 attempts than prompting under the original grader. It generated 20% fewer tokens.",
      "I held stated confidence at 99% for 100 development questions. Putting the same answer in parentheses raised the abstention rate by 53 percentage points for GRPO, 25 for supervised fine-tuning and 18 for prompting.",
    ],
    note: {
      label: "How much did the grader matter?",
      text: "In a separate comparison, I gave credit for plausible answers the grader had rejected. GRPO’s lead over supervised fine-tuning was no longer clear. Those grading decisions still need an independent check.",
    },
    highlight: "Even with stated confidence fixed at 99%, putting the same answer in parentheses made the policy much more likely to withhold it.",
    image: articles.halo.image,
    imageWidth: 1920,
    imageHeight: 960,
    imageAlt: "Utility rose in all three question categories. Correct answers per 100 attempts rose from 26.7 to 39.3 under the original grader.",
    caption: "Each policy had 4,500 attempts across 1,500 questions. The score rewards correct answers and accounts for mistakes, tokens and searches.",
    links: [
      { label: "Write-up", href: articles.halo.href },
      { label: "Code", href: "https://github.com/PritishSaha92/halo/tree/submission/competition" },
      { label: "Model", href: "https://huggingface.co/Pritish92/halo-gpt-oss-20b-verification" },
      { label: "Training data", href: "https://huggingface.co/datasets/Pritish92/halo-verification-training-linked" },
    ],
  },
  {
    id: "lavida",
    shortTitle: "Reward shaping in GRPO",
    status: "Bachelor’s thesis · Manuscript",
    organization: "Complex Networks Research Group · IIT Kharagpur",
    supervisor: mentors.goyal,
    title: "Reward shaping and credit assignment",
    question: "If two solutions are wrong, does it matter which one gets the larger penalty?",
    summary:
      "For my bachelor’s thesis, I studied how rewards assign credit to mathematical solutions after GRPO normalizes the rewards for each problem.",
    findings: [
      "I extended TRL’s GRPO trainer to fine-tune Qwen2.5-Math-7B with LoRA and audited 4,000 MATH-500 completions.",
      "I derived an exact baseline for the expected squared norm of the residual gradient when penalties are assigned at random. At a fixed checkpoint, I replayed the 185 groups that contained both correct and incorrect answers.",
      "Shuffling penalties among wrong answers to the same problem preserved alignment with correctness. Across 32 shuffles, the median change in the full gradient was 24.8% of its original norm.",
    ],
    highlight: "In a replay at one checkpoint, shuffling penalties among wrong answers changed the gradient by a median of 24.8% of its original norm.",
    image: articles.grpo.image,
    imageWidth: 1485,
    imageHeight: 648,
    imageAlt:
      "Two-panel gradient audit: penalty shuffles change residual-gradient direction; learned and length-based penalties are compared with their own exact random-assignment references.",
    caption:
      "The grey points show shuffled penalties. The replay shows how credit assignment changes. Whether that helps the model solve new problems remains open.",
    links: btpLinks,
  },
  {
    id: "predictive-state",
    shortTitle: "MARS",
    programme: marsProgramme,
    status: "Ongoing research",
    organization: "Cambridge AI Safety Hub",
    supervisor: mentors.rosas,
    title: "Predictive memory for decisions",
    question: "Can an agent reuse what it remembers when its goal changes?",
    summary:
      "When an agent can only see part of its environment, it has to rely on memory. In MARS, I study how training it to earn a reward changes what it remembers.",
    findings: [
      "In early experiments, I could recover Bayesian beliefs from a transformer’s hidden states. I’m now interested in what happens when an agent struggles with a new goal. Has it forgotten something useful, or has it simply not learned how to use what it remembers?",
      "I built benchmarks where I can calculate what an agent should believe and how it should act, including when it’s worth paying for another observation.",
    ],
    highlight: "I’m studying how learning from rewards changes what an agent remembers and how it uses that memory when its goal changes.",
    image: "/images/research/mars-observation-regimes.png",
    imageWidth: 1512,
    imageHeight: 840,
    imageAlt: "Two scatter plots show similar clusters near the edges and corners. The beliefs decoded from the transformer are more spread out.",
    caption: "The exact belief states are on the left. On the right are the beliefs I recovered from the transformer’s hidden states.",
    links: [],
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
    findings: [
      "The architecture scales to 262,208 learned memory tokens across 4,097 chapters, with sparse top-k routing.",
      "After instruction tuning, ARC-C accuracy fell by 2.68 percentage points for our model, compared with 6.69 for a dense transformer trained with similar estimated compute.",
    ],
    highlight: "We split a learned memory bank into chapters so a transformer can read just the chapters most relevant to each query.",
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
    organization: "RAAPID INC",
    supervisor: mentors.das,
    title: "GRIT: geometry-aware fine-tuning",
    question: "Which parts of a model need more room to adapt?",
    summary:
      "With LoRA, we can fine-tune a language model by training small adapters while keeping the original weights fixed. In GRIT, we use the curvature of the loss to choose which directions to update and how much capacity each adapter needs.",
    findings: [
      "We used K-FAC to precondition gradients in each adapter’s low-dimensional space. During training, we periodically estimated the Fisher information to adjust the adapter’s directions and effective rank.",
      "I evaluated GRIT on two Llama models across five tasks. On GSM8K, Llama-3.1-8B scored 66.19% with GRIT and 63.38% with LoRA. GRIT used 27.8% fewer effective update parameters.",
    ],
    highlight: "We let the rank of each LoRA adapter change during training so that some layers have more room to adapt than others.",
    image: "/images/research/grit-pipeline.png",
    imageWidth: 1127,
    imageHeight: 207,
    imageAlt:
      "GRIT pipeline from low-rank updates through K-FAC preconditioning and Fisher-guided reprojection",
    caption: "Even when the effective rank drops, training still allocates the full tensors. Measuring GPU memory and training time requires a separate benchmark.",
    links: [
      gritPreprint,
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
