export const description =
  "Machine learning engineer at Avaamo in Bengaluru, working on unstructured data, low-latency model serving, and evaluation.";

export const profile = {
  name: "Siddhartha Bhat",
  role: "Machine Learning Engineer",
  company: "Avaamo",
  location: "Bengaluru, India",
  email: "work.siddharthabhat@gmail.com",
  phoneDisplay: "+91 63624 17789",
  phoneHref: "tel:+916362417789",
  github: "https://github.com/SBhat2615",
  githubHandle: "SBhat2615",
  linkedin: "https://www.linkedin.com/in/siddhartha-bhat-9236b11b6",
  linkedinHandle: "siddhartha-bhat-9236b11b6",
  twitter: "https://x.com/Siddhar93196627",
  twitterHandle: "@Siddhar93196627",
  resumePath: "/Siddhartha-Bhat-Resume.pdf",
};

export const verse = {
  lines: [
    "युक्तः कर्मफलं त्यक्त्वा शान्तिमाप्नोति नैष्ठिकीम्\u00a0।",
    "अयुक्तः कामकारेण फले सक्तो निबध्यते\u00a0॥",
  ],
  source: "Bhagavad Gītā 5.12",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "capabilities", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "highlights", label: "Highlights" },
  { id: "contact", label: "Contact" },
] as const;

export const about = [
  "At Avaamo, I work on turning unstructured enterprise data into answers people can find and trust. My work spans document processing, search and retrieval, and low-latency model serving. I also focus on making these systems efficient and reliable in production through caching, autoscaling, continuous evaluation, and observability.",
  "Before Avaamo, I was a PRISM intern at Samsung R&D Institute India, where I fine-tuned CodeT5 for code generation from CVE security patches. At IoTracX, I trained a YOLOv8 model to detect people in drone imagery from forest-fire zones and deployed it on an edge device.",
];

export type HighlightGroup = {
  heading: string;
  items: string[];
};

export type Role = {
  period: string;
  title: string;
  org: string;
  orgUrl?: string;
  location?: string;
  project?: { name: string; href: string };
  groups: HighlightGroup[];
};

export const roles: Role[] = [
  {
    period: "Jan 2024 — Present",
    title: "Machine Learning Engineer",
    org: "Avaamo",
    orgUrl: "https://avaamo.ai",
    location: "Bengaluru, Karnataka",
    groups: [
      {
        heading: "Search and retrieval",
        items: [
          "Built a document extraction pipeline across more than 20 PDF and HTML parsers, with section hierarchy kept through token-budget chunking. Prototyped LLM-based structure correction for malformed documents.",
          "Improved retrieval recall by 20% on identifier- and keyword-heavy queries with hybrid Milvus dense retrieval and Elasticsearch BM25, using weighted reciprocal rank fusion and denormalized attribute filtering.",
          "Added LLM-based query correction, NER-driven spell correction, and alternate-query generation, with alternate fan-out capped by retriever score before reranking.",
          "Built a text-to-SQL tool for PostgreSQL, MySQL, and CSV/Excel, with LLM-guided table filtering, foreign-key graphs, and generated table and column descriptions.",
        ],
      },
      {
        heading: "Model serving and scaling",
        items: [
          "Built a self-hosted vLLM service on Kubernetes for an FP8-quantized 27B model, exposed as an OpenAI-compatible streaming API. It handles 100K+ requests a day. Moving that traffic off a hosted API reduced LLM spend from about $7,000 to $1,000 a month, and batch-size and KV-cache tuning increased throughput per GPU by 67%.",
          "Moved reranker and embedding serving from ONNX Runtime to NVIDIA Triton, with gRPC connection pooling, dynamic batching, and separate priority for query and ingestion. Query latency fell by up to 40×.",
          "Added exact and semantic caching of generated answers, and a citations-only generation mode that cut output tokens by 60%. Concurrent identical requests are de-duplicated with Redis stream replay.",
          "Added KEDA autoscaling for Celery workers across four Kubernetes clusters, scaling from Redis queue depth.",
        ],
      },
      {
        heading: "Evaluation",
        items: [
          "Set up LLM-as-a-judge regression tests across customer deployments, checking correctness and semantic faithfulness. This cut manual QA effort by 70%.",
        ],
      },
      {
        heading: "Contributions",
        items: [
          "Streaming ASR over WebSocket using faster-whisper and Qwen3-ASR, with a wav2vec2 check to drop hallucinated transcripts during silence.",
          "PII detection covering 40+ entity types, moving from GLiNER to LLM-based extraction and adding Redis caching.",
        ],
      },
    ],
  },
  {
    period: "Sep 2023 — Dec 2023",
    title: "PRISM Intern",
    org: "Samsung R&D Institute India",
    location: "Remote",
    project: { name: "Research paper", href: "https://www.researchgate.net/publication/392877166_Secure_Code_Generation_with_CodeT5_Leveraging_Large_Language_Models_and_CVE_Dataset" },
    groups: [
      {
        heading: "",
        items: [
          "Fine-tuned CodeT5 for text-to-code generation on CVE security patches. CodeBLEU improved by 2% over the baseline. Built and cleaned a multi-task training dataset.",
          "Co-authored a 2025 conference paper on secure code generation with CodeT5 and CVE data.",
          "Received a Certificate of Excellence, ranked among the top five projects in the internship.",
        ],
      },
    ],
  },
  {
    period: "Jun 2023 — Aug 2023",
    title: "AI Intern",
    org: "IoTracX Pvt. Ltd.",
    location: "Manipal, Karnataka",
    groups: [
      {
        heading: "",
        items: [
          "Built a YOLOv8 person-detection model for drone imagery from forest-fire zones, reaching 93.4% test accuracy.",
          "Adapted the model for an edge deployment path, exporting it to TensorFlow Lite and packaging the inference service in Docker for an NVIDIA Torizon device.",
          "Delivered an on-device detection workflow designed to help locate people in difficult-to-access emergency areas without depending on cloud inference.",
        ],
      },
    ],
  },
  {
    period: "May 2023",
    title: "NLP Intern",
    org: "MIT AI Lab",
    location: "Manipal, Karnataka",
    project: { name: "Kannada NLP", href: "https://github.com/SBhat2615/Kannada-NLP" },
    groups: [
      {
        heading: "",
        items: [
          "Contributed to NLP research for South Indian Dravidian languages, with a focus on machine translation and Kannada language processing.",
          "Built part-of-speech taggers using Bi-LSTM and BERT models.",
        ],
      },
    ],
  },
];

export type Project = {
  name: string;
  href: string;
  detail: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    name: "Job board",
    href: "https://github.com/SBhat2615/job-board",
    detail:
      "A local tracker for job applications. Each saved posting keeps the referral contact and a follow-up date, and moves through feed, outreach, applied, or discarded. It can pull roles from public Greenhouse, Lever, and Ashby boards and merges the same role listed on two boards. Development is paused.",
    tags: ["FastAPI", "SQLite", "pytest"],
  },
  {
    name: "Fungus ROI Detection",
    href: "https://github.com/SBhat2615/Fungus-ROI-Detection",
    detail:
      "YOLOv8 experiments for finding fungal regions in microscopy images. The repository has prediction scripts that load an Ultralytics checkpoint, notes comparing that path with YOLOv5, and work on polygon labels and a segmentation model.",
    tags: ["Python", "YOLOv8"],
  },
  {
    name: "StudyHub",
    href: "https://github.com/SBhat2615/StudyHub",
    detail:
      "A Django app with topics, rooms, and messages, plus search, profiles, and email login. Django REST framework exposes the same records. Realtime chat was left unfinished.",
    tags: ["Django", "Django REST framework"],
  },
];

export const highlights = [
  {
    period: "Sep 2021 — Oct 2023",
    title: "Coding Subsystem Lead",
    org: "Robotics and Circuits",
    kind: "Student club",
    location: "Manipal",
    points: [
      "Global top-12 finish in the 2022 International Virtual RobotX Competition, on a real-time perception system.",
      "Project lead for the team that placed 2nd of 42 at MIT Techfest. Led a 25-member computer vision team.",
    ],
  },
  {
    period: "Feb 2026",
    title: "InsightX — Deriv × lablab.ai AI Talent Sprint",
    org: "longbottom_universe",
    kind: "Hackathon team",
    location: "Remote",
    href: "https://lablab.ai/ai-hackathons/deriv-ai-talent-sprint/longbottomuniverse",
    points: [
      "Built an AI-powered trading education concept that turns a trader’s own past trades into personalised learning moments, using behavioural insight and market context rather than generic tutorials.",
      "Collaborated with Balaji Kartheek and Nevil Shah during the sprint.",
    ],
  },
];

export const capabilities = [
  {
    title: "Retrieval systems",
    summary: "Grounded answers from messy enterprise data.",
    tools: ["Milvus", "Elasticsearch", "Reranking", "Redis"],
    proof: "Improved retrieval recall by 20% with hybrid dense and keyword search, reciprocal-rank fusion, and attribute filtering.",
  },
  {
    title: "LLM serving",
    summary: "Production inference optimized for latency and cost.",
    tools: ["vLLM", "Triton", "gRPC", "KV cache"],
    proof: "Runs a self-hosted 27B model serving 100K+ daily requests while reducing monthly LLM spend from about $7K to $1K.",
  },
  {
    title: "ML infrastructure",
    summary: "Reliable platforms that scale with demand.",
    tools: ["Kubernetes", "KEDA", "Docker", "Prometheus"],
    proof: "Built autoscaling across four Kubernetes clusters and cut query latency by up to 40× through optimized model serving.",
  },
  {
    title: "Applied AI",
    summary: "Evaluation and models built for real-world use.",
    tools: ["PyTorch", "Hugging Face", "FastAPI", "SQL"],
    proof: "Built LLM regression evaluation that reduced manual QA effort by 70%, alongside computer-vision and code-generation work.",
  },
];
