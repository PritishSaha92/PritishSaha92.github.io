import type { LinkItem } from "./content";
import { mentors } from "./mentors";

export const articles = {
  halo: {
    title: "When should a language model trust its own answer?",
    href: "https://huggingface.co/spaces/Pritish92/halo-when-to-verify",
    date: "Dec 2026",
    dateTime: "2026-12",
    description:
      "I trained a policy to decide when to answer. Why did it so often hold back when the answer contained parentheses?",
    image: "/images/research/halo-live-comparison.png",
  },
  grpo: {
    title: "Which Wrong Answers Get Rewarded?",
    href: "https://pritishsaha92.github.io/predictive-is-not-actionable/",
    date: "Nov 2026",
    dateTime: "2026-11",
    description:
      "I penalised 650 wrong maths answers. Why did 32 still get positive credit under GRPO? And when does it help to reward a near miss?",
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
  note?: {
    label: string;
    text: string;
    comparison?: {
      caption: string;
      columns: string[];
      rows: string[][];
      takeaway: string;
    };
  };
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
    "A maintenance crew can save money by doing several repairs in one visit, but waiting to group them together can increase the risk of failure. I study when accounting for shared visit costs helps an RL agent decide what to inspect or repair now and what can wait.",
};

export const researchProjects: ResearchProject[] = [
  {
    id: "halo",
    shortTitle: "Halo",
    status: "White Circle Halo Competition · December 2026",
    organization: "Independent research · gpt-oss track",
    title: "Learning when to answer",
    question: "How much did the grading rules shape the policy I trained?",
    summary:
      "I trained a LoRA policy to decide whether to keep a frozen gpt-oss-20b model’s first answer, check it, search Wikipedia or abstain.",
    findings: [
      "I modified Halo’s offline GRPO trainer to subtract each group’s mean reward without rescaling. I compared GRPO with supervised fine-tuning on the same 11,111 examples across three training seeds.",
      "My grader rejected “Monkey (a type of primate)” when the answer key said “Monkey”. Across TriviaQA and HotpotQA, the policy withheld all 306 first answers that contained parentheses.",
      "Was it reacting to the extra words or just the punctuation? On 100 development questions, I changed answers like “Silicon” to “(Silicon)” and held stated confidence at 99%. Abstention rose by 53 percentage points for GRPO, 25 for supervised fine-tuning and 18 for prompting.",
      "Under the original grader, one selected GRPO checkpoint got 12.6 more answers right per 100 attempts than prompting alone and generated 20% fewer tokens.",
      "How much did checking and searching help? In a separate replay, I kept the policy’s abstentions but used its first answer whenever it chose to check or search. Utility barely changed, from 0.291 to 0.285.",
    ],
    note: {
      label: "What if the grader had accepted those answers?",
      text: "When I gave credit for plausible answers the grader had rejected, GRPO’s lead over supervised fine-tuning was no longer clear. Those grading decisions still need an independent check.",
    },
    highlight: "I held stated confidence at 99% and put the same answers in parentheses. Across 100 questions, my GRPO policy’s abstention rate rose by 53 percentage points.",
    image: articles.halo.image,
    imageWidth: 1920,
    imageHeight: 960,
    imageAlt: "Compared with prompting, the trained policy gained 0.300 utility per decision on maths, 0.268 on factual questions and 0.101 on multi-hop questions. Correct answers per 100 attempts rose from 26.7 to 39.3 and wrong answers fell from 6.6 to 3.3.",
    caption: "I compared the full policy with prompting on 1,500 held-out questions. Across 4,500 attempts per policy, correct answers rose from 26.7 to 39.3 per 100 attempts.",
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
    question: "If two answers are wrong, does it matter which one gets more credit?",
    summary:
      "For my bachelor’s thesis, I trained a scorer on a maths model’s hidden states to tell right from wrong. I then used it to decide which of two wrong solutions deserved more credit. What bothered me was that I’d never trained it to make that second judgement.",
    findings: [
      "With one run per method, I saw no clear accuracy gain over rewarding correctness alone. I later found a bug in the trainer. It neither cleared nor clipped the scorer’s gradients.",
      "I went back through 4,000 solutions from Qwen2.5-Math-7B on MATH-500. Of the 650 wrong answers I penalised, 32 still had positive advantages under GRPO because they scored above the mean for their problem.",
      "I derived an exact baseline for randomly assigned penalties. At one checkpoint, I replayed gradients for 185 groups containing both right and wrong answers. Across 32 shuffles of the penalties among wrong answers, the median change was 24.8% of the original gradient’s norm. Two random shuffles differed by almost as much, with a median of 23.9% on the same scale.",
    ],
    note: {
      label: "Does partial credit help learning?",
      text: "The replay couldn’t tell me which ranking would help the model learn. So I built a four-bit lock that only 1111 opens. I gave smaller penalties to codes with fewer wrong bits and compared that with shuffling the penalties or rewarding only the correct code.",
      comparison: {
        caption: "Effect of partial credit on success after 50 updates, in percentage points averaged over 256 paired seeds.",
        columns: ["Policy", "vs. shuffled penalties", "vs. binary rewards"],
        rows: [
          ["One score per bit", "+22.8", "+13.0"],
          ["One score per code", "−1.0", "−9.3"],
        ],
        takeaway: "A policy that learns each bit separately can reuse the first three bits of 1110. When the policy scored each code separately, pass/fail rewards worked best. I knew which mistakes were near misses on the lock. Can a scorer recognise them in a maths solution?",
      },
    },
    highlight: "If only 1111 opens a lock, should 1110 get more credit than 0000? I found that the answer depends on how the policy represents the problem.",
    image: articles.grpo.image,
    imageWidth: 1485,
    imageHeight: 648,
    imageAlt:
      "Shuffling penalties changes the direction of the residual gradient. The second plot compares the learned and length-based penalties with their own random baselines.",
    caption:
      "Each grey dot represents one shuffle of the penalties among wrong answers. The left panel shows the size and direction of the residual gradient. The right panel compares its squared length with the exact average under random assignment for each rule.",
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
      "In early experiments, I could recover Bayesian beliefs from a transformer’s hidden states. I’m interested in whether those beliefs still guide its decisions after reward training.",
    findings: [
      "If an agent struggles with a new goal, has it forgotten something useful, or has it simply not learnt how to use what it remembers?",
      "I built benchmarks where I can calculate what an agent should believe and how it should act, including when it’s worth paying for another observation.",
    ],
    highlight: "When an agent’s goal changes, a drop in accuracy alone can’t tell me whether it forgot something useful or had trouble using what it remembered.",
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
