import { articles, btpLinks, gritPreprint, marsProgramme } from "./research-content";
import { mentors } from "./mentors";

export type LinkItem = {
  label: string;
  href: string;
};

export { researchProjects, currentResearch } from "./research-content";
export type { ResearchProject } from "./research-content";

export const contactEmail = "pritish171@gmail.com";

export const updates = [
  {
    date: articles.halo.date,
    dateTime: articles.halo.dateTime,
    text: "I released my model and experiments for the White Circle Halo competition.",
    href: articles.halo.href,
  },
  {
    date: articles.grpo.date,
    dateTime: articles.grpo.dateTime,
    text: "I shared the code and an illustrated write-up of my bachelor’s thesis on reward shaping in GRPO.",
    href: articles.grpo.href,
  },
  {
    date: "Jul 2026",
    dateTime: "2026-07",
    text: "I finished my internships at RAAPID, TurboML and Axis Bank.",
  },
  {
    date: "Mar 2026",
    dateTime: "2026-03",
    text: "Our paper, Mixture of Chapters, was accepted at the ICLR 2026 NFAM Workshop.",
  },
  { date: "Jan 2026", dateTime: "2026-01", text: "Our paper on GRIT is up on arXiv." },
];

export const publications = [
  {
    year: "2026",
    title: "What Survives Group Normalization? A Credit-Assignment Audit of Reward Shaping in GRPO",
    venue: "Manuscript · Bachelor’s thesis at IIT Kharagpur",
    authors: ["Pritish Saha"],
    description:
      "I show why some wrong answers still get positive advantages after GRPO normalizes rewards, then use a four-bit puzzle to test when giving partial credit helps a policy learn.",
    links: btpLinks,
  },
  {
    year: "2026",
    title: "Mixture of Chapters: Scaling Learnt Memory in Transformers",
    venue: "ICLR Workshop on New Frontiers in Associative Memories",
    authors: ["Tasmay Pankaj Tibrewal", "Pritish Saha", "Ankit Meda", "Kunal Singh", "Pradeep Moturi"],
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
    venue: "arXiv preprint",
    authors: [
      "Pritish Saha", "Chandrav Rajbangshi", "Rudra Goyal", "Mohit Goyal", "Anurag Deo",
      "Biswajit Roy", "Ningthoujam Dhanachandra Singh", "Raxit Goswami", "Amitava Das",
    ],
    description:
      "GRIT uses curvature information to guide low-rank updates and allocate adapter capacity during fine-tuning.",
    links: [
      gritPreprint,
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
    place: "Industrial and Systems Engineering, IIT Kharagpur",
    supervisor: mentors.kumar,
    description:
      "I study how to schedule repairs when several components can share a maintenance visit. I built an RL controller and compare its decisions with those of other learned policies and maintenance rules.",
  },
  {
    period: "Dec 2025–Present",
    title: `${marsProgramme.label} Fellow`,
    titleHref: marsProgramme.href,
    place: "Cambridge AI Safety Hub",
    supervisor: mentors.rosas,
    mode: "Hybrid",
    description:
      "I study how learning from rewards changes what an agent remembers. I use tasks where I can work out the best decision exactly and compare it with what the agent does.",
  },
  {
    period: "Jul 2025–May 2026",
    title: "Bachelor’s Thesis",
    place: "Complex Networks Research Group (CNeRG), IIT Kharagpur",
    supervisor: mentors.goyal,
    description:
      "I extended TRL’s GRPO trainer for Qwen2.5-Math-7B and replayed gradients on saved solutions to see how penalties changed the update. I then tested whether giving partial credit helped two simple policies learn to open a four-bit lock.",
    links: btpLinks,
  },
  {
    period: "Mar 2025–Jul 2026",
    title: "Research Intern",
    id: "raapid",
    place: "RAAPID INC",
    supervisor: mentors.das,
    mode: "Remote",
    description:
      "I worked on GRIT, a curvature-aware variant of LoRA. One engineering challenge was running many small matrix operations efficiently on the GPU.",
    bullets: [
      "I prototyped Triton kernels for covariance estimation, matrix inversion and gradient preconditioning. I used CUDA streams and events to overlap matrix operations with training.",
      "For a separate clinical NLP project, I rebuilt the evaluation pipeline to catch malformed outputs and incorrect text spans.",
    ],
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
  {
    period: "Jun–Jul 2026",
    title: "AI Engineering Intern",
    id: "turboml",
    place: "TurboML (Puch AI)",
    mentor: mentors.jain,
    mode: "Remote",
    description:
      "I explored how a language model could correct a mistake in its reasoning while keeping the steps it got right.",
  },
  {
    period: "May–Jul 2026",
    title: "Data Science Intern",
    id: "axis-bank",
    place: "Axis Bank, Business Intelligence Unit · Mumbai",
    description:
      "I built a transaction-graph pipeline to help analysts review suspected loan fraud, working with 224.8M accounts and 1.31B transfers. I tested it on historical data. Without fraud confirmation dates, I couldn’t tell how well it would perform in live use.",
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
      "I led Patel Hall’s team in building a dashboard that suggests business metrics and turns plain-language questions into SQL. It can also fix failed queries. Our text-to-SQL system achieved 90% execution accuracy on 50 queries from the BIRD benchmark.",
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
    links: [{ label: "Code", href: "https://github.com/PritishSaha92/AmEX-Spacebar-Sketchers-2025" }],
  },
];
