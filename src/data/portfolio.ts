export type SafelightTheme = "crimson" | "amber" | "silver" | "proof" | "xray";

export interface ProjectFrame {
  slug: string;
  frameCode: string; // e.g., "01A"
  kanjiIndex: string; // e.g., "壱"
  title: string;
  subtitle: string;
  year: string;
  role: string;
  status: string;
  badge?: string;
  summary: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  aspectArt: string;
  accentTone: string;
  problem: string;
  solution: string;
  pipeline: { step: string; title: string; detail: string }[];
  outcome: string;
}

export interface BRollItem {
  code: string;
  title: string;
  note: string;
  stack: string;
  url?: string;
}

export interface StackLayer {
  code: string;
  bath: string;
  title: string;
  description: string;
  items: string[];
  usedIn: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  org: string;
  location: string;
  highlights: string[];
  current?: boolean;
}

export interface ExposureAward {
  code: string;
  event: string;
  issuer: string;
  placement: string;
  year: string;
  credentialId?: string;
  verifyUrl?: string;
}

export interface ServiceOffering {
  code: string;
  title: string;
  summary: string;
  deliverables: string[];
  proofSlug: string;
  proofTitle: string;
}

/**
 * ASHIT VIJAY — PORTFOLIO CONFIGURATION
 * Edit any field here to update the landing page, archive, case studies, and footer.
 */
export const PORTFOLIO = {
  brand: {
    name: "ASHIT VIJAY",
    handle: "darkmoon564",
    rollLabel: "ROLL 01 // 36 EXP",
    isoLabel: "ISO 400 · AI + FULL STACK",
    role: "AI Engineer & Full-Stack Developer",
    location: "Jaipur, India / Remote",
    availability: "Open for freelance & full-time roles",
    email: "ashitvijay192@gmail.com",
    taglinePrimary: "I architect intelligent systems in the dark,",
    taglineAccent: "and ship them to production.",
    heroBlurb:
      "AI Engineer & Full-Stack Developer building autonomous multi-agent workflows, governed enterprise context layers, computer vision pipelines, and high-craft TypeScript web applications.",
    now: "Building open-source AI agents & full-stack products · ex-AI Engineer at Algorizz",
    coreStack: ["Python", "TypeScript", "Next.js", "LangGraph", "FastAPI", "PostgreSQL"],
  },

  socials: [
    { label: "GitHub", handle: "@darkmoon564", href: "https://github.com/darkmoon564" },
    { label: "LinkedIn", handle: "in/ashitvijay", href: "https://linkedin.com/in/ashitvijay" },
    {
      label: "Resume / CV",
      handle: "Google Drive PDF",
      href: "https://drive.google.com/file/d/1-cdZnaCVOhPaFKc5lsG7R55fIhuhnEYr/view?usp=drivesdk",
    },
    { label: "Direct Mail", handle: "ashitvijay192@gmail.com", href: "mailto:ashitvijay192@gmail.com" },
  ],

  frames: [
    {
      slug: "truthtrace-ai",
      frameCode: "01A",
      kanjiIndex: "壱",
      title: "TRUTHTRACE AI",
      subtitle: "Autonomous Multimodal Video Verification & Deepfake Detection",
      year: "2026",
      role: "AI Engineer · Algorizz",
      status: "Production System",
      badge: "MULTIMODAL FORENSICS",
      summary:
        "End-to-end media verification engine that decomposes video, image, and news claims into atomic assertions, traces web provenance, detects deepfakes/C2PA tampering, and streams explainable verdicts via SSE.",
      metrics: [
        { label: "SIGNALS", value: "6+ Layers" },
        { label: "CLASSIFIER", value: "ResNeXt-101" },
        { label: "TELEMETRY", value: "Live SSE" },
      ],
      stack: ["Python", "FastAPI", "PyTorch", "ResNeXt-101", "Vision LLMs", "Google Vision", "Docker"],
      repoUrl: "https://github.com/darkmoon564",
      aspectArt: "/projects/01-truthtrace.jpg",
      accentTone: "crimson",
      problem:
        "Viral video misinformation combines recycled historical footage, AI-generated clips (Sora, Kling, Runway), and misleading captions—making manual fact-checking too slow for live news cycles.",
      solution:
        "Built an autonomous forensic pipeline that extracts spatio-temporal keyframes, runs dHash + Google Cloud Vision provenance traceback, parses C2PA manifests and facial forgery cues, cross-checks live news feeds, and synthesizes evidence-backed verdicts.",
      pipeline: [
        {
          step: "01",
          title: "Multimodal Claim Decomposition",
          detail: "Ingests MP4/WebM/URLs or text, extracts keyframes, transcribes audio via ASR, and runs OCR on news chyrons.",
        },
        {
          step: "02",
          title: "Provenance & Reuse Traceback",
          detail: "Runs perceptual dHash matching and Google Cloud Vision Web Detection to surface original publish dates and sources.",
        },
        {
          step: "03",
          title: "Deepfake & C2PA Inspection",
          detail: "Combines JUMBF/C2PA Content Credentials parsing, AI watermark scanning, local ResNeXt-101 forgery detection, and Vision LLM checks.",
        },
        {
          step: "04",
          title: "Explainable Verdict Dashboard",
          detail: "Streams live step-by-step telemetry over Server-Sent Events (SSE) into structured Supported / Misleading / False verdicts.",
        },
      ],
      outcome:
        "Delivered a Dockerized, audit-tested forensic verification platform capable of investigating real-world breaking clips with transparent, citation-backed evidence.",
    },
    {
      slug: "enterprise-context-layer",
      frameCode: "02A",
      kanjiIndex: "弐",
      title: "CONTEXT LAYER & RAILSOS",
      subtitle: "Governed AI Context Fabric, 6 Autonomous Genies & Neo4j Enforcement",
      year: "2026",
      role: "AI Systems Engineer · Algorizz",
      status: "Enterprise Build",
      badge: "GOVERNED MULTI-AGENT",
      summary:
        "Real-time governed context fabric and 6 autonomous AI Genie microservices for EV fleet/energy operations, paired with RailsOS—a Neo4j pre-action policy gate producing hash-chained audit packs.",
      metrics: [
        { label: "AI GENIES", value: "6 Services" },
        { label: "GRAPH", value: "Neo4j KG" },
        { label: "AUDIT", value: "Hash-Chained" },
      ],
      stack: ["Python", "FastAPI", "Neo4j", "React", "PostgreSQL", "LLM Agents", "OAuth"],
      repoUrl: "https://github.com/darkmoon564",
      aspectArt: "/projects/02-context-layer.jpg",
      accentTone: "amber",
      problem:
        "Enterprise AI agents operating across EV fleets, warranty claims, and supplier payments fail when they lack live relational context or execute non-compliant actions without guardrails.",
      solution:
        "Architected a unified Context Layer above operational databases and Neo4j knowledge graphs (eTOM, APQC) feeding 6 specialized AI Genies, enforced by a strict Pre-Action Gate that blocks policy violations before execution.",
      pipeline: [
        {
          step: "01",
          title: "Real-Time Context Fabric",
          detail: "Unifies IoT battery telemetry, business rules, and multi-agent memory into verified facts for downstream agents.",
        },
        {
          step: "02",
          title: "6 Autonomous Genie Microservices",
          detail: "Automates battery diagnostics, warranty dispute mitigation, parts routing, Zoho Mail claims dispatch, and outbound driver voice calls.",
        },
        {
          step: "03",
          title: "Pre-Action Enforcement Gate",
          detail: "RailsOS validates agent payment/telecom actions against Neo4j policy constraints before execution and emits tamper-evident audit packs.",
        },
        {
          step: "04",
          title: "Interactive Simulation Studio",
          detail: "React web frontend and live telemetry dashboards let operators test policy rules and agent scenarios safely.",
        },
      ],
      outcome:
        "Enabled mission-critical autonomous workflows across EV fleet operations and governed AP payment releases with full cryptographic auditability.",
    },
    {
      slug: "evofinance",
      frameCode: "03A",
      kanjiIndex: "参",
      title: "EVOFINANCE",
      subtitle: "Self-Improving AI Equity Analyst with Evolutionary Prompt Loop",
      year: "2026",
      role: "AI Engineer · Algorizz",
      status: "Research + Production PoC",
      badge: "SELF-EVOLVING AI",
      summary:
        "Autonomous financial research agent that evaluates its own equity reports across 9 dimensions, mutates its system prompt from failure memory, validates against 49 benchmarks, and exposes an A2A JSON-RPC 2.0 service.",
      metrics: [
        { label: "EVAL AXES", value: "9 Metrics" },
        { label: "BENCHMARK", value: "49 Cases" },
        { label: "PROTOCOL", value: "A2A RPC" },
      ],
      stack: ["Python", "FastAPI", "LLMs", "Operational RAG", "A2A Protocol", "Yahoo Finance"],
      repoUrl: "https://github.com/darkmoon564",
      aspectArt: "/projects/03-evofinance.jpg",
      accentTone: "crimson",
      problem:
        "Prompt engineering for complex financial analysis is brittle and manual—tweaking prompts often improves one metric while silently regressing accuracy on edge cases.",
      solution:
        "Designed an autonomous evolutionary prompt loop paired with a Devil's Advocate Critic Agent and strict dev/validation/holdout benchmark gates that promote mutated prompts only when they mathematically outperform baselines.",
      pipeline: [
        {
          step: "01",
          title: "Live Equity Analysis & Critic Agent",
          detail: "Pulls live Yahoo Finance market data and runs a Devil's Advocate Critic pass before emitting final research.",
        },
        {
          step: "02",
          title: "9-Dimension Evaluator & Failure Memory",
          detail: "Scores every response independently and logs recurring reasoning weaknesses into persistent failure memory.",
        },
        {
          step: "03",
          title: "Benchmark-Gated Prompt Evolution",
          detail: "Proposes targeted prompt mutations and promotes candidates only if they beat strict thresholds across 49 immutable cases.",
        },
        {
          step: "04",
          title: "Operational RAG & A2A Interop",
          detail: "Includes live side-by-side A/B prompt comparison, natural-language experiment querying, and `/.well-known/agent.json` A2A JSON-RPC 2.0.",
        },
      ],
      outcome:
        "Demonstrated measurable, regression-free autonomous prompt improvement alongside full Agent2Agent interoperability.",
    },
    {
      slug: "proctoring-ai",
      frameCode: "04A",
      kanjiIndex: "肆",
      title: "PROCTORING AI",
      subtitle: "Real-Time Multimodal Exam Integrity & Computer Vision Engine",
      year: "2026",
      role: "CV & Backend Engineer · Algorizz",
      status: "Production v2.0",
      badge: "YOLOV11 + 468 MESH",
      summary:
        "Automated real-time proctoring engine analyzing live webcam frames and 16 kHz audio for gaze deviation, unauthorized devices, and acoustic cheating—computing a temporally smoothed 0–100 Risk Score.",
      metrics: [
        { label: "LANDMARKS", value: "468 3D" },
        { label: "DETECTOR", value: "YOLOv11" },
        { label: "SCORING", value: "0–100 Live" },
      ],
      stack: ["Python", "YOLOv11", "MediaPipe", "OpenCV", "Audio DSP", "FastAPI"],
      repoUrl: "https://github.com/darkmoon564",
      aspectArt: "/projects/04-proctoring.jpg",
      accentTone: "amber",
      problem:
        "Remote exams and technical interviews suffer from noisy single-frame false positives and C-level concurrency crashes when running vision and audio models together in real time.",
      solution:
        "Engineered a thread-safe multimodal inference pipeline combining 468-landmark 3D head-pose estimation (Yaw/Pitch/Roll), YOLOv11 concealed-device detection, and 16 kHz spectral audio analysis with temporal smoothing.",
      pipeline: [
        {
          step: "01",
          title: "3D Gaze & Face Presence Tracking",
          detail: "Calibrates adaptive focal-length matrices over 468 facial landmarks to detect sustained screen deviation or multiple faces.",
        },
        {
          step: "02",
          title: "YOLOv11 Object & Edge-Zone Detection",
          detail: "Spots phones, second screens, tablets, and books—including partially concealed edge-of-frame devices.",
        },
        {
          step: "03",
          title: "16 kHz Acoustic Cheating Analysis",
          detail: "Detects multiple speakers, whispering via spectral flatness, and background Q&A patterns on serialized audio workers.",
        },
        {
          step: "04",
          title: "Temporal Risk Engine",
          detail: "Suppresses transient false alarms using sliding-window state to emit a reliable, normalized 0–100 Risk Score.",
        },
      ],
      outcome:
        "Eliminated native heap concurrency crashes under load while delivering accurate, real-time exam integrity telemetry.",
    },
    {
      slug: "hybrid-doc-engine",
      frameCode: "05A",
      kanjiIndex: "伍",
      title: "HYBRID DOC ENGINE",
      subtitle: "Docling + Marker + Vision LLM Document Intelligence & Tender Anomaly Pipeline",
      year: "2026",
      role: "AI Engineer · Algorizz",
      status: "Production API",
      badge: "HYBRID OCR + VLM",
      summary:
        "FastAPI document intelligence pipeline combining IBM Docling & Marker layout engines with confidence-scored GPT-4o/Mistral visual fallback, structured Markdown-to-JSON conversion, and automated tender anomaly detection.",
      metrics: [
        { label: "ENGINES", value: "Docling+Marker" },
        { label: "FALLBACK", value: "GPT-4o / Mistral" },
        { label: "GATE", value: "0.75 Conf." },
      ],
      stack: ["Python", "FastAPI", "IBM Docling", "Marker PDF", "GPT-4o Vision", "Mistral", "Gradio"],
      repoUrl: "https://github.com/darkmoon564",
      aspectArt: "/projects/05-hybrid-doc.jpg",
      accentTone: "silver",
      problem:
        "100+ page engineering design reports and government tender PDFs mix multi-page tables, scanned diagrams, and dense specifications that break standard OCR parsers and hide costly requirement anomalies.",
      solution:
        "Built a confidence-gated hybrid pipeline that runs Docling or Marker for fast layout parsing, scores every page's structural fidelity, automatically re-extracts low-confidence/complex table pages via GPT-4o or Mistral Vision, converts output into structured JSON rules, and flags tender anomalies.",
      pipeline: [
        {
          step: "01",
          title: "Dual-Engine Layout Extraction",
          detail: "Supports IBM Docling and Marker PDF engines with configurable DPI rendering, page ranges, and cropped diagram serving.",
        },
        {
          step: "02",
          title: "Per-Page Confidence Scoring",
          detail: "Evaluates extracted Markdown quality (`score_page`) and triggers Vision LLM fallback whenever confidence drops below 0.75.",
        },
        {
          step: "03",
          title: "Structured Markdown → JSON Rules",
          detail: "Transforms complex multi-page specs and tables into normalized JSON schemas for downstream search and validation.",
        },
        {
          step: "04",
          title: "Automated Tender Anomaly Detector",
          detail: "Scans extracted design reports and tender clauses to flag missing specifications, numeric inconsistencies, and risk items.",
        },
      ],
      outcome:
        "Delivered a production FastAPI service and side-by-side Gradio workbench that accurately parses complex 100-page technical PDFs with automated anomaly auditing.",
    },
    {
      slug: "fathom-ai-platform",
      frameCode: "06A",
      kanjiIndex: "陸",
      title: "FATHOM AI PLATFORM",
      subtitle: "Production Full-Stack AI Meeting Intelligence SaaS",
      year: "2026",
      role: "Solo Full-Stack Creator",
      status: "Live on Vercel",
      badge: "FULL-STACK SAAS",
      summary:
        "Production-grade meeting intelligence web platform built with React 19, TypeScript, Tailwind CSS v4, Three.js interactive graphics, Supabase PostgreSQL, and Google Identity Services.",
      metrics: [
        { label: "FRONTEND", value: "React 19" },
        { label: "GRAPHICS", value: "Three.js" },
        { label: "DEPLOY", value: "Live Vercel" },
      ],
      stack: ["React 19", "TypeScript", "Tailwind v4", "Three.js", "Supabase", "PostgreSQL"],
      liveUrl: "https://fathom-teal.vercel.app",
      repoUrl: "https://github.com/darkmoon564/fathom",
      aspectArt: "/projects/06-fathom.jpg",
      accentTone: "crimson",
      problem:
        "Modern AI meeting tools need both rock-solid full-stack auth/data architecture and an unforgettable, responsive product interface that communicates intelligence immediately.",
      solution:
        "Engineered a complete full-stack SaaS recreation and evolution pairing Three.js interactive visuals with Supabase PostgreSQL persistence, Google Identity auth, and clean modular TypeScript architecture.",
      pipeline: [
        {
          step: "01",
          title: "Interactive 3D & Modern UI System",
          detail: "Built responsive product views with React 19, Tailwind CSS v4, and hardware-accelerated Three.js elements.",
        },
        {
          step: "02",
          title: "Identity & Relational Backend",
          detail: "Integrated Google Identity Services with Supabase PostgreSQL schemas for meeting records and user workspaces.",
        },
        {
          step: "03",
          title: "Meeting Intelligence Workflows",
          detail: "Structured transcript views, AI summary cards, and action-item extraction into a fast, zero-lag dashboard.",
        },
      ],
      outcome:
        "Shipped live on Vercel as a flagship demonstration of end-to-end TypeScript full-stack engineering and visual craft.",
    },
  ] as ProjectFrame[],

  bRoll: [
    {
      code: "B01",
      title: "MemoryOS",
      note: "Local-first long-term memory framework for AI agents combining dense vectors, sparse search, and a relational knowledge graph.",
      stack: "Python · Vector + Graph",
      url: "https://github.com/darkmoon564/memoryOS",
    },
    {
      code: "B02",
      title: "Waygraph",
      note: "Evidence-bearing desire-path graph shortcuts with fail-closed SHA-256 invalidation and live rerouting.",
      stack: "Python · Graph Engine",
      url: "https://github.com/darkmoon564/waygraph",
    },
    {
      code: "B03",
      title: "PaperSwipe",
      note: "Tinder-style academic paper discovery app for swiping, filtering, and saving research papers.",
      stack: "TypeScript · Next.js · Vercel",
      url: "https://paperswipe-five.vercel.app",
    },
    {
      code: "B04",
      title: "ScribeAI",
      note: "Real-time Gemini 2.5 Flash audio transcription & summarization handling 1hr+ meetings via 30s chunking.",
      stack: "Next.js · Gemini 2.5 Flash",
      url: "https://github.com/darkmoon564/scribeai",
    },
    {
      code: "B05",
      title: "MCP Tools Server",
      note: "7 custom Model Context Protocol tools exposed via standard MCP SDK APIs for editors and AI agents.",
      stack: "Python · MCP SDK",
      url: "https://github.com/darkmoon564/mcp_tools",
    },
    {
      code: "B06",
      title: "AI Financial Close",
      note: "Algorizz enterprise reconciliation engine with 16 anomaly detectors, GST module, what-if simulator, and PDF commentary.",
      stack: "FastAPI · Azure OpenAI · Scikit-Learn",
      url: "https://github.com/darkmoon564",
    },
    {
      code: "B07",
      title: "DataVibe",
      note: "Self-healing GPT-4o automated EDA & data transformation platform with auto-retry sandbox and .ipynb export.",
      stack: "Python · GPT-4o · Azure Blob",
      url: "https://github.com/darkmoon564",
    },
    {
      code: "B08",
      title: "IoT Energy Forecasting",
      note: "12-hour industrial load forecasting and dual-method real-time anomaly detection with FastAPI & Plotly dashboards.",
      stack: "Python · FastAPI · ML Pipeline",
      url: "https://github.com/darkmoon564",
    },
  ] as BRollItem[],

  stackLayers: [
    {
      code: "01",
      bath: "AGENTIC AI",
      title: "LLMs & Orchestration",
      description: "Multi-agent state machines, RAG pipelines, governed tool-use, MCP servers, and self-evaluating loops.",
      items: ["LangGraph", "LangChain", "Azure OpenAI", "Google Gemini", "MCP SDK", "A2A Protocol"],
      usedIn: ["Hybrid Doc Engine", "EvoFinance", "Context Layer"],
    },
    {
      code: "02",
      bath: "ML & VISION",
      title: "Deep Learning & CV",
      description: "Production computer vision, deepfake forensics, time-series forecasting, and anomaly detection.",
      items: ["PyTorch", "TensorFlow", "YOLOv11", "Hugging Face", "MediaPipe", "Scikit-Learn"],
      usedIn: ["TruthTrace AI", "Proctoring AI", "MediSure AI"],
    },
    {
      code: "03",
      bath: "INTERFACE",
      title: "Full-Stack Frontend",
      description: "High-craft responsive web applications, interactive 3D/canvas UIs, and real-time streaming dashboards.",
      items: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Three.js", "Streamlit"],
      usedIn: ["Fathom AI", "PaperSwipe", "ScribeAI"],
    },
    {
      code: "04",
      bath: "DATA & GRAPH",
      title: "Databases & Retrieval",
      description: "Relational schemas, semantic vector indexes, and enterprise knowledge graphs for grounded reasoning.",
      items: ["PostgreSQL", "Neo4j", "Qdrant", "FAISS", "Supabase", "Azure Blob"],
      usedIn: ["Context Layer", "Hybrid Doc Engine", "MemoryOS"],
    },
    {
      code: "05",
      bath: "PRODUCTION",
      title: "APIs & Cloud Ship",
      description: "High-throughput async services, SSE/WebSocket streaming, containerization, and cloud deployments.",
      items: ["FastAPI", "Node.js", "Socket.IO", "Docker", "Microsoft Azure", "Vercel"],
      usedIn: ["TruthTrace AI", "AI Financial Close", "Fathom AI"],
    },
  ] as StackLayer[],

  experience: [
    {
      period: "JAN 2026 — OCT 2026",
      role: "AI Engineer",
      org: "Algorizz Technologies Pvt. Ltd.",
      location: "India",
      highlights: [
        "Engineered 12+ production AI & full-stack systems spanning multimodal deepfake verification (TruthTrace AI), governed EV-fleet AI Genies with Neo4j enforcement, and hybrid Docling/Marker + Vision LLM document pipelines.",
        "Built autonomous AI outreach & RAG document intelligence systems, real-time YOLOv11 exam proctoring, self-evolving financial research agents (EvoFinance), and industrial IoT energy forecasting APIs.",
        "Delivered scalable FastAPI microservices, SSE streaming dashboards, and Azure OpenAI / Qdrant / Docker deployments for enterprise clients.",
      ],
    },
    {
      period: "2025",
      role: "AI Intern",
      org: "Xebia",
      location: "India",
      highlights: [
        "Designed and built MediSure AI — an end-to-end medicine quality classification platform (Safe / Unsafe / Review) combining Logistic Regression, Random Forest, K-Means, and DBSCAN anomaly detection.",
        "Trained a TensorFlow Convolutional Neural Network (CNN) for visual defect classification and deployed an interactive Streamlit evaluation dashboard.",
      ],
    },
    {
      period: "2022 — 2026",
      role: "B.Tech — Computer Science Engineering (AIML)",
      org: "JECRC University",
      location: "Jaipur · CGPA 8.1",
      highlights: [
        "Specialized in Artificial Intelligence, Machine Learning, Deep Learning, and full-stack software engineering.",
        "Built 22+ public open-source AI, graph, MCP, and TypeScript web projects on GitHub (@darkmoon564).",
      ],
    },
  ] as ExperienceItem[],

  exposures: [
    {
      code: "CERT-01",
      event: "Oracle Certified Generative AI Professional",
      issuer: "Oracle",
      placement: "ORACLE",
      year: "SEP 2025",
      credentialId: "102567059OCI25GAIOCP",
    },
    {
      code: "CERT-02",
      event: "Applications of AI for Anomaly Detection",
      issuer: "NVIDIA",
      placement: "NVIDIA",
      year: "AUG 2025",
      credentialId: "lJ44E3TUQhqblyp8-CHK8Q",
      verifyUrl: "https://learn.nvidia.com/certificates?id=lJ44E3TUQhqblyp8-CHK8Q",
    },
    {
      code: "CERT-03",
      event: "Model Context Protocol: Advanced Topics",
      issuer: "Anthropic",
      placement: "ANTHROPIC",
      year: "AUG 2025",
      credentialId: "otcay8dpej7i",
      verifyUrl: "https://verify.skilljar.com/c/otcay8dpej7i",
    },
    {
      code: "CERT-04",
      event: "Develop Solutions for Microsoft Azure",
      issuer: "Microsoft",
      placement: "MICROSOFT",
      year: "JUN 2025",
    },
    {
      code: "CERT-05",
      event: "Machine Learning Bootcamp",
      issuer: "Udemy",
      placement: "UDEMY",
      year: "APR 2025",
      credentialId: "UC-39288f1d-c681-4a2f-93fe-31886b876ba0",
      verifyUrl: "https://ude.my/UC-39288f1d-c681-4a2f-93fe-31886b876ba0",
    },
  ] as ExposureAward[],

  services: [
    {
      code: "01",
      title: "Agentic AI & RAG Systems",
      summary: "Production multi-agent workflows, LangGraph orchestration, governed context layers, and grounded vector/graph RAG.",
      deliverables: ["LangGraph / MCP agents", "Qdrant / Neo4j retrieval", "Eval & policy guardrails"],
      proofSlug: "enterprise-context-layer",
      proofTitle: "Context Layer & RailsOS",
    },
    {
      code: "02",
      title: "Computer Vision & Multimodal AI",
      summary: "Real-time video/audio inference pipelines, YOLOv11 detection, deepfake forensics, and streaming telemetry APIs.",
      deliverables: ["PyTorch / YOLO pipelines", "FastAPI + SSE streaming", "Dockerized deployment"],
      proofSlug: "truthtrace-ai",
      proofTitle: "TruthTrace AI",
    },
    {
      code: "03",
      title: "Full-Stack AI Web Products",
      summary: "End-to-end Next.js, React 19, and TypeScript SaaS applications backed by PostgreSQL, Supabase, and live AI APIs.",
      deliverables: ["Next.js / TypeScript UI", "Auth, DB & API layer", "Vercel / Azure launch"],
      proofSlug: "fathom-ai-platform",
      proofTitle: "Fathom AI Platform",
    },
    {
      code: "04",
      title: "Enterprise ML & Automation",
      summary: "Forecasting, anomaly detection, financial reconciliation, and automated document/deck pipelines built to last.",
      deliverables: ["Trained ML models", "Automated eval suites", "Handover & API docs"],
      proofSlug: "hybrid-doc-engine",
      proofTitle: "Hybrid Doc Engine",
    },
  ] as ServiceOffering[],
};

export function getFrameBySlug(slug: string): ProjectFrame | undefined {
  return PORTFOLIO.frames.find((f) => f.slug === slug);
}
