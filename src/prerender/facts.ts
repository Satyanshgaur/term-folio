// Single source for the claims shown on the first screen and in the prerendered HTML.
// Every entry links to evidence where a public page exists; `href` is omitted where none does.
export const SITE = 'https://satyansh.indevs.in';

export interface Fact {
  value: string;
  claim: string;
  short: string;
  href?: string;
  evidence?: string;
}

export const keyFacts: Fact[] = [
  {
    value: 'Rank 269 / 33,000+',
    short: 'Amazon ML Challenge 2026',
    claim: 'Amazon ML Challenge 2026, business entity resolution across US, India and an unseen France split.',
    href: 'https://x.com/ogodzee/status/2104257545561145401',
    evidence: 'Announcement on X',
  },
  {
    value: 'P95 310 ms → 68 ms',
    short: 'Retrieval, 250k chunks, C++20',
    claim: 'Retrieval latency over 250k chunks in CIMPLIFIE-RAG, a hybrid C++20/Python engine (AVX2, HNSW + BM25), built as an AI/ML intern at Cimplifie. Company work, so the code is not public.',
  },
  {
    value: '2× hackathon winner',
    short: 'Elastic × Google Cloud, Paytm GenAI',
    claim: 'Elastic × Google Cloud Hacknight (Vayu Watch, Jun 2026) and Paytm GenAI Hackathon (CommuneOS, May 2026).',
    href: 'https://vayu-watch-two.vercel.app',
    evidence: 'Vayu Watch live demo',
  },
];

export const cudaEvidence = {
  label: 'PIPEPYE',
  href: 'https://github.com/Satyanshgaur/PIPEPYE',
  text: 'GPU-accelerated LP/MILP/QP solver in C++20/CUDA: dual simplex, PDHG on GPU, presolve, branch and bound. Matches or beats HiGHS on 8 of 12 Netlib instances and is within 4.7× of HiGHS overall; 182 GoogleTest tests.',
};

export interface ProjectBlurb {
  name: string;
  href: string;
  text: string;
}

export const mainProjects: ProjectBlurb[] = [
  {
    name: 'makaar',
    href: 'https://github.com/Satyanshgaur/makaar',
    text: 'Offline handwriting and print to Markdown, LaTeX and Word (Rust, Python; Tauri app plus CLI) on PaddleOCR-VL and llama.cpp. 1.5k+ installer downloads. Printed pages: 0.130 error vs 0.207 for Gemini 3.5 Flash-Lite on the same 126 OmniDocBench pages. Handwriting still trails Gemini 3.5 Flash (0.183 vs 0.153 on 18 items).',
  },
  {
    name: 'vaad',
    href: 'https://github.com/Satyanshgaur/vaad',
    text: 'A value guard between speech-to-text and agent tools for Hindi and Hinglish. Ships as a library, CLI, Pipecat processor, LiveKit Agents mixin and OpenAI-compatible gateway.',
  },
  {
    name: cudaEvidence.label,
    href: cudaEvidence.href,
    text: cudaEvidence.text,
  },
  {
    name: 'RainCast',
    href: 'https://github.com/Satyanshgaur/RainCast',
    text: 'Physics-based satellite-link simulator plus an ML model that infers rain rate from link telemetry. Two Kaggle datasets come from it.',
  },
  {
    name: 'PEFT-Benchmarking',
    href: 'https://github.com/Satyanshgaur/PEFT-Benchmarking',
    text: 'Full fine-tuning vs LoRA, AdaLoRA, Prefix Tuning and IA³ on BERT-base and DistilBERT over SST-2, MRPC and RTE. On DistilBERT SST-2, LoRA reaches 0.874 vs 0.900 for full fine-tuning with 1.09% of the parameters. On MRPC most PEFT methods collapse to the majority-class baseline.',
  },
];

export const achievements: string[] = [
  'Rank 269 of 33,000+ teams, Amazon ML Challenge 2026 (Sep 2026).',
  'Selected attendee, OpenAI DevDay 2026 (Aug 2026).',
  'AI/ML intern, Cimplifie (Jun–Oct 2026): CIMPLIFIE-RAG, P95 retrieval 310 ms → 68 ms over 250k chunks.',
  'Winner, Elastic × Google Cloud Hacknight, Delhi (Jun 2026): Vayu Watch, live Delhi air-quality and health platform.',
  'Winner, Paytm GenAI Hackathon (May 2026): led the multi-agent FastAPI backend for CommuneOS, 6 agents and 28 endpoints, built in 48 hours.',
  'Finalist, NASA Space Apps Challenge (2025): orbit-ops.',
  'Kaggle: 2 bronze medals, 3 datasets with 2,000+ cumulative downloads.',
  'DeepLearning.AI specializations: Machine Learning, Deep Learning, Machine Learning in Production.',
];

export interface TimelineEntry {
  when: string;
  title: string;
  text: string;
  href?: string;
}

// Newest first. Source: the Achievements note in the vault.
export const timeline: TimelineEntry[] = [
  {
    when: 'Since Nov 2026',
    title: 'Creator, makaar',
    text: 'Offline handwriting and print to LaTeX, Markdown and Word. Rust and Python desktop app and CLI, built around PaddleOCR-VL on llama.cpp with my own routing and handwriting adapter. 1.5k+ installer downloads.',
    href: 'https://makaar.sbs',
  },
  {
    when: 'Since Dec 2025',
    title: 'Kaggle Contributor, 2 Bronze Medals',
    text: 'Published 3 datasets with 2,000+ cumulative downloads and 2 notebooks with 40+ community copies. Earned 2 bronze medals across Kaggle competitions.',
    href: 'https://www.kaggle.com/satyanshgaur1',
  },
  {
    when: 'Since Aug 2024',
    title: 'B.Tech, Computer Science & Engineering, GGSIPU',
    text: '8.6 CGPA, graduating 2028.',
  },
  {
    when: 'Sep 2026',
    title: 'Rank 269 of 33,000+ teams, Amazon ML Challenge 2026',
    text: 'Business entity resolution: matching noisy business records to reference entities across US and India data and an unseen France split.',
    href: 'https://x.com/ogodzee/status/2104257545561145401',
  },
  {
    when: 'Aug 2026',
    title: 'Selected attendee, OpenAI DevDay 2026',
    text: "Invited to OpenAI's annual invitation-only developer conference, selected from a global applicant pool.",
  },
  {
    when: 'Jun – Oct 2026',
    title: 'AI/ML intern, Cimplifie',
    text: 'Built CIMPLIFIE-RAG, a hybrid C++20/Python retrieval engine (AVX2 SIMD kernels, HNSW + BM25 hybrid search, pybind11 zero-copy bindings); cut P95 retrieval latency from 310 ms to 68 ms over 250k chunks. Company work, so the code is not public.',
  },
  {
    when: 'Jun 2026',
    title: 'Winner, Elastic × Google Cloud Hacknight, Delhi',
    text: 'Built Vayu Watch, a real-time Delhi air quality and public health platform on live DPCC/CPCB ground station data, with Gemini-generated personalized advisories and an Elasticsearch-indexed live history.',
    href: 'https://vayu-watch-two.vercel.app',
  },
  {
    when: 'May 2026',
    title: 'Winner, GenAI Hackathon (Paytm)',
    text: 'Led the multi-agent FastAPI backend (6-agent orchestration, 28 endpoints) for CommuneOS, an AI-native community operating system, built in 48 hours.',
    href: 'https://github.com/Satyanshgaur/CommuneOS',
  },
  {
    when: '2026',
    title: 'DeepLearning.AI specializations',
    text: 'Completed Machine Learning, Deep Learning, and Machine Learning in Production by Andrew Ng, covering the lifecycle from model development to deployment.',
  },
  {
    when: '2025',
    title: 'Finalist, NASA Space Apps Challenge',
    text: 'Built orbit-ops, an air-quality forecasting tool, as a finalist entry in the global challenge.',
    href: 'https://github.com/Satyanshgaur/orbit-ops',
  },
  {
    when: '2025',
    title: 'Finalist, ISRO Bharatiya Antariksh Hackathon and Agentic AI Hackathon (Ulster University, UK)',
    text: '',
  },
  {
    when: '2023 – Dec 2025',
    title: 'Python and web developer, Blulink Developments',
    text: 'Built websites, software and MR experiences for paying clients while still at school, with a school friend. 140+ projects personally, including a marketing site for Forbes Global Properties.',
    href: 'https://blulinkdevelopments.com/work',
  },
  {
    when: 'Earlier',
    title: 'Python mini projects',
    text: 'Small projects for fun and learning with the Python data-science stack: matplotlib, numpy, scipy and friends.',
  },
];

export const education = {
  school: 'GGSIPU',
  degree: 'B.Tech, Computer Science & Engineering',
  cgpa: 8.6,
  graduating: 2028,
};

// Only tools a public repo shows.
export const toolsUsed = ['Python', 'PyTorch', 'Hugging Face PEFT', 'C++20', 'CUDA (PIPEPYE)', 'Rust', 'llama.cpp', 'Ollama', 'FastAPI', 'Next.js'];

export const links = {
  email: 'satyanshgaur0@gmail.com',
  github: 'https://github.com/Satyanshgaur',
  codeberg: 'https://codeberg.org/Satyanshgaur',
  linkedin: 'https://www.linkedin.com/in/satyansh-gaur-2b1b05370',
  x: 'https://x.com/ogodzee',
  kaggle: 'https://www.kaggle.com/satyanshgaur1',
  resume: `${SITE}/resume.pdf`,
};

// What I'm doing right now. Edit this and `updated`; the page, prerendered HTML, profile.json and llms.txt all read it.
export const now = {
  updated: 'Dec 2026',
  items: [
    ['This month', 'Exams in December.'],
    ['Next', 'Onboarding at Xindus in January, in the Founder’s Office on the AI Acceleration team.'],
  ] as [string, string][],
};

// The first-screen summary: what I do, experience, Kaggle, competitions. Used by the kiosk, the terminal and the AI context.
export const about: [string, string][] = [
  ['WHAT I DO', 'Inference and systems: LLM serving, GPUs, C++ and CUDA, small models on a laptop RTX 3050.'],
  ['EXPERIENCE', 'AI/ML intern at Cimplifie, building a C++20 retrieval engine. Shipped makaar, an offline handwriting-to-LaTeX app.'],
  ['KAGGLE', 'Two bronze medals, three published datasets.'],
  ['COMPETITIONS', 'Winner: Elastic × Google Cloud, Paytm GenAI. Finalist: NASA Space Apps. Amazon ML Challenge 2026.'],
];

// One canonical identity, reused word for word on the site, in JSON-LD, llms.txt and the AI context.
// Answer engines verify a person by cross-source consistency, so keep GitHub/LinkedIn/Kaggle bios in step with this.
export const IDENTITY = {
  name: 'Satyansh Gaur',
  headline: 'LLM Inference & Systems Engineer (CUDA, C++)',
  location: 'New Delhi, India',
  definition:
    'Satyansh Gaur is a computer science undergraduate in New Delhi, India (GGSIPU, class of 2028) who builds LLM inference and systems software: a GPU-accelerated C++/CUDA optimization solver, an offline handwriting-to-LaTeX OCR app, Hindi/Hinglish tool-call tooling for small models, and PEFT fine-tuning benchmarks.',
  knowsAbout: [
    'LLM inference',
    'CUDA',
    'C++',
    'GPU programming',
    'Rust',
    'Python',
    'PyTorch',
    'Parameter-efficient fine-tuning (LoRA)',
    'Optical character recognition',
    'Optimization solvers',
    'Retrieval-augmented generation',
  ],
  // Names are not unique; say which Satyansh Gaur this is.
  notToBeConfused:
    'Not to be confused with other people named Satyansh Gaur. This Satyansh Gaur is the New Delhi computer science student behind github.com/Satyanshgaur, kaggle.com/satyanshgaur1 and x.com/ogodzee, with this site as his canonical profile.',
};

export const faq: [string, string][] = [
  ['Who is Satyansh Gaur?', IDENTITY.definition],
  ['What does Satyansh Gaur work on?', about[0][1]],
  [
    'What has Satyansh Gaur built?',
    mainProjects.map((p) => p.name).join(', ') + '. Each links to its public repository on GitHub from the Work section.',
  ],
  ['Which competitions has Satyansh Gaur won?', about[3][1]],
  ['What has Satyansh Gaur done professionally?', about[1][1]],
  ['What is Satyansh Gaur doing now?', now.items.map(([k, v]) => `${k}: ${v}`).join(' ') + ` (updated ${now.updated})`],
  ['How can I contact Satyansh Gaur?', `Email ${links.email}. GitHub: ${links.github}. LinkedIn: ${links.linkedin}. Resume: ${links.resume}.`],
  ['Is this the same Satyansh Gaur as someone else?', IDENTITY.notToBeConfused],
];
