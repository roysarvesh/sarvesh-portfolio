import type {
  BadgeItem,
  CertificationEntry,
  FlagshipProject,
  PipelineMode,
  RepoItem,
  TechnicalPillar,
} from "../types/portfolio";

export const PROFILE = {
  name: "Sarvesh Kumar Roy",
  monogram: "SKR // SYS",
  headline: "Agentic AI, Data Engineering & Process Mining Software Engineer",
  availability: "Available for SWE, Agentic AI & Process Mining Engineering",
  location: "Faridabad, Haryana, India",
  education: "B.Tech CSE (Class of 2025) · Lingaya's Vidyapeeth",
  email: "sarveshkumarroy007@gmail.com",
  github: "https://github.com/roysarvesh",
  githubHandle: "roysarvesh",
  linkedin: "https://www.linkedin.com/in/sarveshkumarroy/",
  skillsGoogle: "https://www.skills.google/public_profiles/71184704-f99d-4cda-8cc3-6702b5f6c405",
  googleDev: "https://me.developers.google.com/u/sarveshkumarroy_lingayasviydap",
  codeforces: "https://codeforces.com/profile/roysarvesh",
  codeforcesHandle: "roysarvesh",
  researchPaperUrl: "https://www.lingayasvidyapeeth.edu.in/IJISIE/papers/vol1_1/1.pdf",
  summary:
    "I architect deterministic-first AI agent orchestration (LangGraph, MCP, RAG), enterprise process intelligence pipelines (Celonis, Alteryx, GCP/Firebase), and real-time OpenCV deep learning backends that ship cleanly from notebook to production.",
  heroMetrics: [
    { label: "PUBLIC REPOS", value: "36+", accent: "indigo" as const },
    { label: "GOOGLE SKILLS", value: "27,029 PTS · DIAMOND", accent: "emerald" as const },
    { label: "VERIFIED BADGES", value: "81 CLOUD & DEV", accent: "indigo" as const },
    { label: "CERTIFIED STACK", value: "CELONIS · OCI · ALTERYX", accent: "emerald" as const },
  ],
};

export const PIPELINE_MODES: PipelineMode[] = [
  {
    id: "mcp",
    tabId: "mode-tab-mcp",
    shortLabel: "Agentic MCP Flow",
    title: "LangGraph + Model Context Protocol Orchestrator",
    subtitle: "Stateful multi-agent tool routing, hybrid RAG retrieval, and deterministic safety verification.",
    accent: "indigo",
    telemetry: {
      p95Latency: "142 ms",
      throughput: "1.8k req/m",
      reliability: "99.4% grounded",
      protocol: "MCP / JSON-RPC",
    },
    nodes: [
      {
        id: "ingest",
        label: "Query Gateway",
        sublabel: "FastAPI / Intent",
        x: 70,
        y: 155,
        accent: "indigo",
        protocol: "HTTP/2 + Zod",
        latencyMs: 14,
        inputSpec: "User query + session memory context",
        transformation: "Schema validation, intent classification, PII redaction",
        outputSpec: "Normalized GraphState payload -> LangGraph Router",
      },
      {
        id: "rag",
        label: "Vector RAG",
        sublabel: "ChromaDB / BGE",
        x: 232,
        y: 78,
        accent: "emerald",
        protocol: "Hybrid Cosine",
        latencyMs: 38,
        inputSpec: "Embedded query vector (bge-small-en)",
        transformation: "Top-K semantic search + lexical reranking across curated chunks",
        outputSpec: "Ranked context snippets + confidence delta",
      },
      {
        id: "mcp",
        label: "MCP Tool Bus",
        sublabel: "Git / SQL / Firebase",
        x: 232,
        y: 232,
        accent: "indigo",
        protocol: "MCP stdio/SSE",
        latencyMs: 44,
        inputSpec: "Structured tool invocation request from planner node",
        transformation: "Least-privilege schema execution against repo/DB resources",
        outputSpec: "Deterministic JSON tool observations",
      },
      {
        id: "guard",
        label: "Confidence Gate",
        sublabel: "LangGraph Edge",
        x: 398,
        y: 155,
        accent: "emerald",
        protocol: "Policy Rubric",
        latencyMs: 18,
        inputSpec: "Candidate answer + retrieval similarity score",
        transformation: "Evaluates grounding threshold; routes low-confidence cases to HITL queue",
        outputSpec: "Verified response or human-review ticket",
      },
      {
        id: "emit",
        label: "React + Firebase",
        sublabel: "Stream + Audit",
        x: 568,
        y: 155,
        accent: "indigo",
        protocol: "SSE / Firestore",
        latencyMs: 28,
        inputSpec: "Grounded response + citation pointers",
        transformation: "Streams UI tokens and persists immutable telemetry audit log",
        outputSpec: "Interactive React state + Firestore event",
      },
    ],
    edges: [
      { id: "e1", from: "ingest", to: "rag", label: "embed", accent: "emerald", packetDurationSec: 2.4 },
      { id: "e2", from: "ingest", to: "mcp", label: "tools", accent: "indigo", packetDurationSec: 2.7 },
      { id: "e3", from: "rag", to: "guard", label: "chunks", accent: "emerald", packetDurationSec: 2.3 },
      { id: "e4", from: "mcp", to: "guard", label: "obs", accent: "indigo", packetDurationSec: 2.6 },
      { id: "e5", from: "guard", to: "emit", label: "verified", accent: "indigo", packetDurationSec: 2.1 },
    ],
  },
  {
    id: "celonis",
    tabId: "mode-tab-celonis",
    shortLabel: "Celonis Process Mining",
    title: "Alteryx ETL -> GCP BigQuery -> Celonis Execution Graph",
    subtitle: "Event-log ingestion, PQL conformance checking, and automated bottleneck remediation.",
    accent: "emerald",
    telemetry: {
      p95Latency: "310 ms",
      throughput: "2.4M events/hr",
      reliability: "98.2% conformance",
      protocol: "PQL / BigQuery",
    },
    nodes: [
      {
        id: "erp",
        label: "ERP / Logs",
        sublabel: "Case ID + Timestamp",
        x: 70,
        y: 155,
        accent: "emerald",
        protocol: "SQL / CDC",
        latencyMs: 42,
        inputSpec: "Raw transactional tables & operational activity traces",
        transformation: "Extracts Case ID, Activity Key, Resource, and ISO timestamps",
        outputSpec: "Staged raw event batches",
      },
      {
        id: "alteryx",
        label: "Alteryx ETL",
        sublabel: "Clean & Normalize",
        x: 232,
        y: 78,
        accent: "emerald",
        protocol: "Workflow Macro",
        latencyMs: 95,
        inputSpec: "Heterogeneous CSV/SQL multi-source schemas",
        transformation: "Deduplication, null imputation, SLA bucketing, schema normalization",
        outputSpec: "Conforming Event Log schema -> BigQuery",
      },
      {
        id: "bigquery",
        label: "GCP BigQuery",
        sublabel: "Streaming Warehouse",
        x: 232,
        y: 232,
        accent: "indigo",
        protocol: "Storage Write API",
        latencyMs: 64,
        inputSpec: "Normalized activity records partitioned by event_date",
        transformation: "Windowed aggregations, CTE throughput KPIs, cohort joins",
        outputSpec: "Materialized Process Data Model",
      },
      {
        id: "celonis",
        label: "Celonis EMS",
        sublabel: "Variant & PQL",
        x: 398,
        y: 155,
        accent: "emerald",
        protocol: "PQL Engine",
        latencyMs: 71,
        inputSpec: "Activity graph + target BPMN reference model",
        transformation: "Detects rework loops, maverick buying, and throughput bottlenecks",
        outputSpec: "Conformance score + Action Flow triggers",
      },
      {
        id: "action",
        label: "Action Flow",
        sublabel: "Alert & Remediate",
        x: 568,
        y: 155,
        accent: "indigo",
        protocol: "Webhook / BI",
        latencyMs: 38,
        inputSpec: "SLA violation signal from Celonis EMS",
        transformation: "Dispatches automated escalation & updates executive KPI deck",
        outputSpec: "Closed-loop process execution fix",
      },
    ],
    edges: [
      { id: "c1", from: "erp", to: "alteryx", label: "extract", accent: "emerald", packetDurationSec: 2.5 },
      { id: "c2", from: "erp", to: "bigquery", label: "stream", accent: "indigo", packetDurationSec: 2.8 },
      { id: "c3", from: "alteryx", to: "celonis", label: "event log", accent: "emerald", packetDurationSec: 2.4 },
      { id: "c4", from: "bigquery", to: "celonis", label: "SQL CTE", accent: "emerald", packetDurationSec: 2.6 },
      { id: "c5", from: "celonis", to: "action", label: "remediate", accent: "indigo", packetDurationSec: 2.1 },
    ],
  },
  {
    id: "vision",
    tabId: "mode-tab-vision",
    shortLabel: "OpenCV Vision Pipeline",
    title: "3XO Multi-Camera Stitching, YOLO & Geometric Verification",
    subtitle: "Industrial machine-vision capture, homography fusion, and sub-50ms PLC OK/NG dispatch.",
    accent: "indigo",
    telemetry: {
      p95Latency: "46 ms",
      throughput: "60 FPS / 5 cams",
      reliability: "12 part SKUs",
      protocol: "MVS / PLC TCP",
    },
    nodes: [
      {
        id: "cams",
        label: "5x MVS Cams",
        sublabel: "Conveyor Trigger",
        x: 70,
        y: 155,
        accent: "indigo",
        protocol: "GigE / MVS SDK",
        latencyMs: 8,
        inputSpec: "Hardware proximity sensor trigger on assembly line",
        transformation: "Synchronized 5-angle frame buffer grab with exposure lock",
        outputSpec: "5 calibrated raw frames (BGR tensors)",
      },
      {
        id: "opencv",
        label: "OpenCV Stitch",
        sublabel: "ROI & Perspective",
        x: 232,
        y: 78,
        accent: "emerald",
        protocol: "NumPy / CUDA",
        latencyMs: 12,
        inputSpec: "Multi-angle calibrated camera frames",
        transformation: "Feature alignment, crop masking, lighting normalization",
        outputSpec: "Unified stitched inspection canvas",
      },
      {
        id: "geom",
        label: "Landmark Gate",
        sublabel: "MediaPipe / Ratio",
        x: 232,
        y: 232,
        accent: "indigo",
        protocol: "Geometric Hash",
        latencyMs: 7,
        inputSpec: "Detected ROI bounding regions",
        transformation: "Scale-invariant geometric ratio & alignment verification",
        outputSpec: "Structural integrity confidence vector",
      },
      {
        id: "yolo",
        label: "YOLO DL Model",
        sublabel: "Hole / Nut / MIG",
        x: 398,
        y: 155,
        accent: "indigo",
        protocol: "PyTorch / ONNX",
        latencyMs: 14,
        inputSpec: "Stitched tensor + ROI crops",
        transformation: "Multi-class defect inference (holes, nuts, MIG patches, child parts)",
        outputSpec: "OK / NG classification matrix + bounding overlays",
      },
      {
        id: "plc",
        label: "PLC + Dashboard",
        sublabel: "Actuate & Log",
        x: 568,
        y: 155,
        accent: "emerald",
        protocol: "PLC Socket / REST",
        latencyMs: 5,
        inputSpec: "Deterministic OK / NG boolean verdict",
        transformation: "Triggers pneumatic diverter gate and archives telemetry PDF/logs",
        outputSpec: "Physical part sort + real-time dashboard state",
      },
    ],
    edges: [
      { id: "v1", from: "cams", to: "opencv", label: "frames", accent: "emerald", packetDurationSec: 2.1 },
      { id: "v2", from: "cams", to: "geom", label: "roi", accent: "indigo", packetDurationSec: 2.5 },
      { id: "v3", from: "opencv", to: "yolo", label: "stitched", accent: "indigo", packetDurationSec: 2.2 },
      { id: "v4", from: "geom", to: "yolo", label: "ratios", accent: "emerald", packetDurationSec: 2.4 },
      { id: "v5", from: "yolo", to: "plc", label: "OK / NG", accent: "emerald", packetDurationSec: 1.9 },
    ],
  },
];

export const TECHNICAL_PILLARS: TechnicalPillar[] = [
  {
    id: "agentic-ai",
    title: "Agentic AI & GenAI Orchestration",
    tag: "PILLAR 01 // AGENTIC SYSTEMS",
    accent: "indigo",
    headline: "Stateful multi-agent graphs with deterministic guardrails",
    description:
      "Designing tool-augmented agent systems using LangChain, LangGraph, and Model Context Protocol (MCP) backed by grounded RAG pipelines, confidence gating, and human-in-the-loop approval workflows.",
    capabilities: [
      "Agentic AI Workflows",
      "GenAI",
      "LangChain",
      "LangGraph",
      "Model Context Protocol (MCP)",
      "Multi-Agent Orchestration",
      "RAG",
    ],
    toolchains: [
      "FastAPI + Clean Architecture",
      "ChromaDB & Vector Embeddings",
      "Gemini / Qwen2.5 / OpenAI",
      "PettingZoo ParallelEnv (PPO)",
    ],
    architecturalPatterns: [
      "Confidence-gated LLM fallback with admin-verified KB updates",
      "Two-stage AST + LLM evaluation CI hooks across 36 repositories",
      "Strict domain/infrastructure inversion for zero vendor lock-in",
    ],
    proofPoints: [
      { label: "CI Deployment", value: "36 GitHub Repos" },
      { label: "OCI GenAI", value: "2025 Pro Certified" },
    ],
    spanClass: "lg:col-span-1",
  },
  {
    id: "data-process",
    title: "Data Engineering & Process Mining",
    tag: "PILLAR 02 // EXECUTION & ANALYTICS",
    accent: "emerald",
    headline: "Event-log intelligence, ETL automation & cloud warehouses",
    description:
      "Transforming noisy operational data into conforming process graphs and executive analytics using Celonis Execution Management, Alteryx ETL workflows, Google Cloud Platform, Firebase, and SQL window analytics.",
    capabilities: [
      "Celonis (Process Mining, Execution Management)",
      "Alteryx (ETL & Workflow Automation)",
      "Google Cloud Platform (GCP)",
      "Google Firebase",
      "Data Analytics",
      "Data Pipelines",
    ],
    toolchains: [
      "BigQuery + Cloud Storage Lakes",
      "Cloud Run & Serverless Functions",
      "SQL CTEs / Window Functions",
      "Power BI & Document AI",
    ],
    architecturalPatterns: [
      "Automated Alteryx data cleansing feeding normalized event logs",
      "30+ analytical SQL window/CTE queries on 800K+ review records",
      "Least-privilege DLP & Cloud Storage security pipelines",
    ],
    proofPoints: [
      { label: "Celonis", value: "Rising Star Tech & Biz" },
      { label: "HackerRank SQL", value: "5-Star (Advanced)" },
    ],
    spanClass: "lg:col-span-1",
  },
  {
    id: "vision-ml",
    title: "AI/ML & Computer Vision Engineering",
    tag: "PILLAR 03 // REAL-TIME PERCEPTION",
    accent: "indigo",
    headline: "Multi-camera industrial inspection, biometrics & full-stack UI",
    description:
      "Shipping low-latency computer vision and deep learning systems combining OpenCV image stitching, YOLO object detection, MediaPipe geometric landmark verification, Python backends, and interactive React interfaces.",
    capabilities: [
      "OpenCV",
      "Deep Learning",
      "Machine Learning",
      "AI/ML Software Engineering",
      "Python",
      "React",
    ],
    toolchains: [
      "YOLOv11 / PyTorch / Scikit-learn",
      "DeepFace (FaceNet512) + MediaPipe",
      "React + TypeScript + Tailwind",
      "MVS Industrial Cameras + PLC",
    ],
    architecturalPatterns: [
      "Two-stage appearance + geometry verification reducing false positives",
      "5-camera conveyor stitching -> YOLO -> deterministic PLC actuation",
      "Prophet time-series forecasting & VaR/CVaR quantitative simulation",
    ],
    proofPoints: [
      { label: "Industrial SKUs", value: "12 Part Lines (3XO)" },
      { label: "Biometric Pipeline", value: "468-pt MediaPipe Gate" },
    ],
    spanClass: "lg:col-span-2",
  },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: "third-eye-ai",
    title: "Third Eye AI — Enterprise RAG Support Agent",
    subtitle: "Clean Architecture RAG + Confidence-Gated Fallback & Human Approval Loop",
    category: "agentic-ai",
    categoryLabel: "Agentic AI & RAG",
    accent: "indigo",
    repoName: "Third-Eye-AI",
    githubUrl: "https://github.com/roysarvesh/Third-Eye-AI",
    problemStatement:
      "Enterprise support chatbots frequently hallucinate when vector retrieval similarity drops or overwrite curated knowledge bases with unverified LLM generations.",
    summary:
      "Built a production-oriented FastAPI RAG agent using strict Clean Architecture where `app/domain` has zero third-party dependencies. Queries pass through memory, intent detection, ChromaDB vector search, and lexical+vector reranking before Qwen2.5 synthesis and confidence scoring.",
    architecturalDecisions: [
      "Strict dependency inversion: ChromaDB, Ollama (Qwen2.5), and HuggingFace adapters live strictly in `app/infrastructure/`.",
      "Confidence gating flags uncertain outputs via HuggingFace fallback and stages them in SQLite `pending_answers` rather than polluting the KB.",
      "Admin `/approve` triggers automated markdown/PDF/DOCX chunking, BGE embedding, and ChromaDB upsert.",
      "Fake infrastructure overrides in `tests/conftest.py` execute full API integration tests without external LLM keys.",
    ],
    metrics: [
      { label: "Architecture", value: "Clean Hexagonal" },
      { label: "Primary LLM", value: "Ollama Qwen2.5" },
      { label: "Vector Store", value: "ChromaDB + BGE" },
      { label: "KB Safety", value: "HITL Admin Gate" },
    ],
    stack: ["Python", "FastAPI", "ChromaDB", "Ollama Qwen2.5", "HuggingFace", "SQLAlchemy", "Pytest"],
    asciiArchitecture: `User Query ─▶ Memory ─▶ Intent ─▶ ChromaDB Vector Search ─▶ Reranker
                                                                │
   ┌────────────────────────────────────────────────────────────┘
   ▼
Qwen2.5 (Ollama) ─▶ Confidence Scorer
   ├── score >= threshold ──▶ Grounded Response + Audit Log
   └── score <  threshold ──▶ HuggingFace Fallback ("unverified")
                                 │
                       Admin /approve (HITL)
                                 ▼
                    Re-chunk ─▶ BGE Embed ─▶ ChromaDB Upsert`,
    blueprintNodes: [
      { id: "api", label: "FastAPI /chat", layer: "Entry", x: 74, y: 120, accent: "indigo" },
      { id: "chroma", label: "ChromaDB RAG", layer: "Retrieval", x: 236, y: 58, accent: "emerald" },
      { id: "qwen", label: "Qwen2.5 Gate", layer: "Engine", x: 236, y: 182, accent: "indigo" },
      { id: "hitl", label: "Pending HITL", layer: "Governance", x: 406, y: 120, accent: "emerald" },
      { id: "kb", label: "Trusted KB", layer: "Storage", x: 566, y: 120, accent: "indigo" },
    ],
    blueprintEdges: [
      { from: "api", to: "chroma", label: "search" },
      { from: "api", to: "qwen", label: "prompt" },
      { from: "chroma", to: "hitl", label: "low conf" },
      { from: "qwen", to: "hitl", label: "audit" },
      { from: "hitl", to: "kb", label: "approve" },
    ],
  },
  {
    id: "codebase-delta-evaluator",
    title: "Agentic Codebase Delta Evaluator (Skill + CI)",
    subtitle: "Two-Stage AST, Secret-Redaction & Gemini Rubric Push Evaluator",
    category: "agentic-ai",
    categoryLabel: "Agentic AI & MCP CI",
    accent: "indigo",
    repoName: "roysarvesh",
    githubUrl: "https://github.com/roysarvesh/roysarvesh",
    problemStatement:
      "Post-push code reviews often conflate legacy technical debt with newly introduced regressions, leak raw secrets into logs, or fail on shallow git clones.",
    summary:
      "Engineered a portable `SKILL.md` + GitHub Actions pipeline deployed across 36 live repositories. Stage 1 performs Python AST signature diffing, line-origin attribution (`introduced_by_push` vs `pre_existing`), test-to-source pairing, and automated secret redaction before invoking Stage-2 Gemini rubric evaluation.",
    architecturalDecisions: [
      "Deterministic Stage-1 invariants prevent Stage-2 LLM responses from ever overriding verified secret leaks or failed builds.",
      "Safely resolves initial commits, new feature branches via `merge-base`, and zero-diff pushes without crashing.",
      "Zero external pip dependencies—runs natively on Python 3.10+ stdlib across polyglot Python/Node/Go/Rust repos.",
      "Outputs structured JSON (`v1.0.0` schema), Markdown reports, and `$GITHUB_STEP_SUMMARY` scorecards.",
    ],
    metrics: [
      { label: "Live Rollout", value: "36/36 Active Repos" },
      { label: "Dimensions", value: "4 Weighted Axes" },
      { label: "Runtime Deps", value: "Zero (Stdlib)" },
      { label: "Secret Guard", value: "Auto-Redacted" },
    ],
    stack: ["Python AST", "GitHub Actions", "SKILL.md", "Gemini 2.5 API", "Static Security", "React/CI"],
    asciiArchitecture: `git push (base_sha..head_sha)
   │
   ▼
[Stage 1: extract_delta.py]
   ├── Safe ref resolution (merge-base / empty-tree fallback)
   ├── AST symbol & signature drift analysis
   ├── Origin-tagged static security & <REDACTED:TYPE:len=N>
   └── Test-to-source delta pairing
   │
   ▼
[Stage 1.5: run_repo_checks.py] ──▶ build / test / lint
   │
   ▼
[Stage 2: evaluate_delta.py] ──▶ Gemini Rubric (or Deterministic Fallback)
   └── artifacts/codebase-eval-report.{json,md} + $GITHUB_STEP_SUMMARY`,
    blueprintNodes: [
      { id: "push", label: "GitHub Push", layer: "Trigger", x: 74, y: 120, accent: "indigo" },
      { id: "ast", label: "AST & Diff", layer: "Stage 1", x: 236, y: 58, accent: "emerald" },
      { id: "checks", label: "Test Runner", layer: "Verify", x: 236, y: 182, accent: "emerald" },
      { id: "llm", label: "Gemini Rubric", layer: "Stage 2", x: 406, y: 120, accent: "indigo" },
      { id: "out", label: "Scorecard", layer: "Artifact", x: 566, y: 120, accent: "indigo" },
    ],
    blueprintEdges: [
      { from: "push", to: "ast", label: "base..head" },
      { from: "push", to: "checks", label: "verify" },
      { from: "ast", to: "llm", label: "redacted" },
      { from: "checks", to: "llm", label: "telemetry" },
      { from: "llm", to: "out", label: "report" },
    ],
  },
  {
    id: "multi-agent-rl-trading",
    title: "Multi-Agent RL Trading & Risk Platform",
    subtitle: "4 Autonomous PPO Agents + LSTM Forecasting + VaR/CVaR Telemetry",
    category: "agentic-ai",
    categoryLabel: "Multi-Agent RL",
    accent: "indigo",
    repoName: "A-Multi-Agent-Trading-Simulation-using-Reinforcement-Learning",
    githubUrl: "https://github.com/roysarvesh/A-Multi-Agent-Trading-Simulation-using-Reinforcement-Learning",
    liveUrl: "https://a-multi-agent-trading-simulation-using-reinforcement-learning.streamlit.app/",
    problemStatement:
      "Single-agent trading simulators fail to capture heterogeneous risk appetites or quantify tail-risk exposure under identical transaction-cost regimes.",
    summary:
      "Designed a multi-agent reinforcement learning simulation using Stable-Baselines3 PPO and PettingZoo `ParallelEnv`, pitting four distinct policy archetypes (conservative, aggressive, momentum, mean-reversion) against shared market state enriched with LSTM forecasting and Value-at-Risk (VaR/CVaR) diagnostics.",
    architecturalDecisions: [
      "Normalized shared PettingZoo `ParallelEnv` guarantees identical capital, slippage, and fee constraints across all 4 PPO policies.",
      "Integrates sequence-based LSTM directional signals into observation tensors without lookahead leakage.",
      "Computes portfolio VaR and Conditional VaR (CVaR) alongside Sharpe/drawdown benchmarks.",
    ],
    metrics: [
      { label: "Agents", value: "4 PPO Policies" },
      { label: "Env Engine", value: "PettingZoo Parallel" },
      { label: "Forecasting", value: "LSTM Sequence" },
      { label: "Risk Metrics", value: "VaR / CVaR" },
    ],
    stack: ["Python", "Stable-Baselines3", "PettingZoo", "PyTorch LSTM", "VaR/CVaR", "Streamlit"],
    asciiArchitecture: `Market OHLCV + Technical Indicators ──▶ LSTM Forecast Feature Stream
                                                   │
                                                   ▼
                                     PettingZoo ParallelEnv State
               ┌───────────────────┬───────────────┴───────────────┬───────────────────┐
               ▼                   ▼                               ▼                   ▼
       [Conservative PPO]   [Aggressive PPO]               [Momentum PPO]     [Mean-Rev PPO]
               └───────────────────┴───────────────┬───────────────┴───────────────────┘
                                                   ▼
                            VaR / CVaR Risk Engine + Streamlit Telemetry`,
    blueprintNodes: [
      { id: "mkt", label: "Market + LSTM", layer: "Signals", x: 74, y: 120, accent: "emerald" },
      { id: "env", label: "PettingZoo", layer: "Simulation", x: 236, y: 120, accent: "indigo" },
      { id: "ppo", label: "4x PPO Agents", layer: "Policies", x: 406, y: 58, accent: "indigo" },
      { id: "risk", label: "VaR / CVaR", layer: "Risk", x: 406, y: 182, accent: "emerald" },
      { id: "ui", label: "Telemetry UI", layer: "Output", x: 566, y: 120, accent: "indigo" },
    ],
    blueprintEdges: [
      { from: "mkt", to: "env", label: "features" },
      { from: "env", to: "ppo", label: "obs" },
      { from: "env", to: "risk", label: "state" },
      { from: "ppo", to: "ui", label: "actions" },
      { from: "risk", to: "ui", label: "pnl/var" },
    ],
  },
  {
    id: "sentineliq-churniq",
    title: "SentinelIQ & ChurnIQ — Data & Process Intelligence",
    subtitle: "800K-Review SQL Analytics, Celonis/Alteryx ETL Patterns & Retention Engine",
    category: "data-process",
    categoryLabel: "Data Eng & Process Mining",
    accent: "emerald",
    repoName: "SentinelIQ-AI-Powered-Customer-Intelligence-Engine",
    githubUrl: "https://github.com/roysarvesh/SentinelIQ-AI-Powered-Customer-Intelligence-Engine",
    liveUrl: "https://churniq-customer-retention-analytics-platform-y3qjgs4woqe9rrvc.streamlit.app/",
    problemStatement:
      "Organizations sitting on hundreds of thousands of customer reviews and churn events struggle to connect raw ETL pipelines to prescriptive operational interventions.",
    summary:
      "Architected dual modular intelligence engines combining Alteryx-style ETL normalization, 5-table normalized SQLite/SQLAlchemy schemas, 30+ CTE & Window Function queries (`LAG`, `NTILE`, `DENSE_RANK`), VADER + TF-IDF NLP theme extraction, and automated executive action directives.",
    architecturalDecisions: [
      "Decoupled preprocessing, normalized 5-table ORM ingestion, SQL-first analytics, and Plotly visual factories.",
      "Built a self-healing CSV-to-SQLite loader (`ChurnIQ`) with read-only cloud filesystem fallback for serverless deployments.",
      "Integrated Revenue-at-Risk segmentation and built-in interactive SQL Explorer with CSV export.",
    ],
    metrics: [
      { label: "Review Scale", value: "800K+ Records" },
      { label: "SQL Engine", value: "30+ CTE/Window Queries" },
      { label: "Schema", value: "5 Normalized Tables" },
      { label: "Analytics", value: "VADER + TF-IDF" },
    ],
    stack: ["Python", "SQL CTE/Window", "SQLAlchemy", "Alteryx/Celonis Patterns", "NLTK VADER", "Plotly"],
    asciiArchitecture: `Raw 800K Reviews / Telco Churn CSV
   │
   ▼
[preprocessing.py] (HTML strip, date parse, city/tier standardization)
   │
   ▼
[database.py] ──▶ 5 Normalized SQL Tables ──▶ [analytics.py] (CTEs, LAG, NTILE)
                                                    │
   ┌────────────────────────────────────────────────┴────────────────────┐
   ▼                                                                     ▼
[NLP Pipeline: VADER + TF-IDF]                           [Recommendation Engine]
   └─────────────────────────▶ Multi-Page Executive BI + SQL Explorer ◀──┘`,
    blueprintNodes: [
      { id: "raw", label: "800K Reviews", layer: "Source", x: 74, y: 120, accent: "emerald" },
      { id: "etl", label: "ETL Cleanse", layer: "Pipeline", x: 236, y: 58, accent: "emerald" },
      { id: "sql", label: "5-Table SQL", layer: "Warehouse", x: 236, y: 182, accent: "indigo" },
      { id: "nlp", label: "VADER + TF-IDF", layer: "ML/NLP", x: 406, y: 120, accent: "indigo" },
      { id: "bi", label: "Directives UI", layer: "BI Output", x: 566, y: 120, accent: "emerald" },
    ],
    blueprintEdges: [
      { from: "raw", to: "etl", label: "ingest" },
      { from: "raw", to: "sql", label: "schema" },
      { from: "etl", to: "nlp", label: "clean" },
      { from: "sql", to: "nlp", label: "cohort" },
      { from: "nlp", to: "bi", label: "insights" },
    ],
  },
  {
    id: "3xo-industrial-vision",
    title: "3XO — Multi-Camera Industrial Vision & PLC Engine",
    subtitle: "5-Camera OpenCV Stitching, YOLO Defect Detection & Automated PLC Rejection",
    category: "vision-ml",
    categoryLabel: "Computer Vision & Edge AI",
    accent: "indigo",
    repoName: "3xo_p",
    githubUrl: "https://github.com/roysarvesh/3xo_p",
    problemStatement:
      "Manual assembly-line inspection of complex automotive components misses micro-defects (missing nuts, holes, MIG weld patches, child parts) at conveyor speeds.",
    summary:
      "Engineered a production-grade industrial inspection backend coordinating 5 machine-vision cameras via MVS frame grabbing, OpenCV multi-angle image stitching, custom YOLO defect detection across 12 automobile part SKUs, and direct PLC hardware communication for automated OK/NG part sorting.",
    architecturalDecisions: [
      "Synchronized 5-camera capture pipeline stitches multi-angle views into a single unified inspection tensor per part trigger.",
      "Decoupled part-configuration schemas (`parts_config.json`, `crop_settings.json`) enable rapid onboarding of 12 distinct part types without model code rewrites.",
      "Direct `plcController.py` TCP/protocol bridge issues deterministic rejection signals alongside REST telemetry to the operator dashboard.",
    ],
    metrics: [
      { label: "Cameras", value: "5x Machine Vision" },
      { label: "Part Coverage", value: "12 Automotive SKUs" },
      { label: "Defects", value: "Hole / Nut / MIG / Child" },
      { label: "Actuation", value: "Live PLC OK/NG" },
    ],
    stack: ["Python", "OpenCV", "YOLO Deep Learning", "MVS SDK", "FastAPI/Flask", "PLC Protocol"],
    asciiArchitecture: `Conveyor Sensor Trigger ─▶ 5x Machine Vision Cameras (MVS_frameGrab.py)
                                     │
                                     ▼
                       OpenCV Multi-Angle Stitching & Crop
                                     │
                                     ▼
                 YOLO Deep Learning Inference (12 Part SKUs)
                                     │
              ┌──────────────────────┴──────────────────────┐
              ▼                                             ▼
    [OK / NG Decision Engine]                     [Dashboard Telemetry & PDF]
              │
              ▼
   plcController.py ──▶ Automated Conveyor Sorting Gate`,
    blueprintNodes: [
      { id: "mvs", label: "5x MVS Cams", layer: "Capture", x: 74, y: 120, accent: "indigo" },
      { id: "stitch", label: "OpenCV Stitch", layer: "Preprocess", x: 236, y: 58, accent: "emerald" },
      { id: "cfg", label: "12-SKU Config", layer: "Rules", x: 236, y: 182, accent: "emerald" },
      { id: "yolo", label: "YOLO Inference", layer: "Detection", x: 406, y: 120, accent: "indigo" },
      { id: "plc", label: "PLC + Logs", layer: "Actuation", x: 566, y: 120, accent: "emerald" },
    ],
    blueprintEdges: [
      { from: "mvs", to: "stitch", label: "grab" },
      { from: "mvs", to: "cfg", label: "sku" },
      { from: "cfg", to: "yolo", label: "roi" },
      { from: "stitch", to: "yolo", label: "canvas" },
      { from: "yolo", to: "plc", label: "OK/NG" },
    ],
  },
  {
    id: "faceverify-biometric",
    title: "FaceVerify — Two-Stage Biometric Verification",
    subtitle: "FaceNet512 Appearance Embeddings + MediaPipe 468-Point Geometric Gate",
    category: "vision-ml",
    categoryLabel: "Computer Vision & ML",
    accent: "indigo",
    repoName: "FaceVerify--Two-Stage-Face-Recognition-Geometric-Verification",
    githubUrl: "https://github.com/roysarvesh/FaceVerify--Two-Stage-Face-Recognition-Geometric-Verification",
    problemStatement:
      "Appearance-only face embedding recognizers (FaceNet512) suffer false positives on look-alikes, siblings, poor lighting, and low-resolution crops.",
    summary:
      "Built a dual-stage facial verification pipeline pairing Stage-1 DeepFace/FaceNet512 512-D embeddings with a scale- and translation-invariant Stage-2 MediaPipe 468-landmark facial geometry verifier normalized by inter-ocular distance, complete with ROC/EER classifier training and Streamlit image diagnostics.",
    architecturalDecisions: [
      "Normalizes eye-to-nose, jaw, and mouth ratios by inter-ocular distance to decouple proportion invariants from pixel appearance.",
      "Promotes borderline Stage-1 matches with strong geometric agreement while rejecting confident embedding false positives.",
      "Ships standalone `learned_gate.py` inference wrapper plus automated genuine/impostor pair mining and ROC evaluation.",
    ],
    metrics: [
      { label: "Stage 1", value: "FaceNet512 (512-D)" },
      { label: "Stage 2", value: "468-pt MediaPipe" },
      { label: "Invariance", value: "Inter-Ocular Norm" },
      { label: "Evaluation", value: "ROC / EER Suite" },
    ],
    stack: ["Python", "DeepFace", "FaceNet512", "MediaPipe", "OpenCV", "Scikit-learn", "Streamlit"],
    asciiArchitecture: `Probe Image ─▶ [Stage 1: FaceNet512 Embedding Nearest-Neighbor]
                       │
      ┌────────────────┼────────────────┐
      ▼ (<= thr)       ▼ (borderline)   ▼ (> thr)
  Confident        Uncertain         Reject
      │                │
      └───────┬────────┘
              ▼
   [Stage 2: MediaPipe 468-Point Inter-Ocular Geometry Gate]
      ├── Geometry Agrees    ──▶ MATCH (False-Positives Filtered)
      └── Geometry Disagrees ──▶ NO_MATCH / UNCERTAIN`,
    blueprintNodes: [
      { id: "probe", label: "Probe Frame", layer: "Input", x: 74, y: 120, accent: "indigo" },
      { id: "emb", label: "FaceNet512", layer: "Appearance", x: 236, y: 58, accent: "indigo" },
      { id: "mesh", label: "MediaPipe 468", layer: "Geometry", x: 236, y: 182, accent: "emerald" },
      { id: "gate", label: "Dual Gate", layer: "Verifier", x: 406, y: 120, accent: "indigo" },
      { id: "verdict", label: "Match Decision", layer: "Decision", x: 566, y: 120, accent: "emerald" },
    ],
    blueprintEdges: [
      { from: "probe", to: "emb", label: "embed" },
      { from: "probe", to: "mesh", label: "landmarks" },
      { from: "emb", to: "gate", label: "cosine" },
      { from: "mesh", to: "gate", label: "ratios" },
      { from: "gate", to: "verdict", label: "verify" },
    ],
  },
];

export const GOOGLE_SKILLS_SUMMARY = {
  league: "Diamond League",
  points: "27,029",
  memberSince: "2024",
  totalBadges: 43,
  profileUrl: PROFILE.skillsGoogle,
};

export const GOOGLE_SKILLS_BADGES: BadgeItem[] = [
  { title: "Build Serverless Applications with Cloud Run Functions", earned: "Dec 29, 2025", category: "Serverless & Cloud Run" },
  { title: "Develop Serverless Applications on Cloud Run", earned: "Dec 29, 2025", category: "Serverless & Cloud Run" },
  { title: "Develop Serverless Apps with Firebase", earned: "Dec 29, 2025", category: "Serverless & Cloud Run" },
  { title: "Streaming Analytics into BigQuery", earned: "Dec 28, 2025", category: "Data & BigQuery" },
  { title: "Store, Process, and Manage Data on Google Cloud - Command Line", earned: "Dec 28, 2025", category: "Data & BigQuery" },
  { title: "Share Data Using Google Data Cloud", earned: "Dec 28, 2025", category: "Data & BigQuery" },
  { title: "Manage Kubernetes in Google Cloud", earned: "Dec 28, 2025", category: "Serverless & Cloud Run" },
  { title: "Implement CI/CD Pipelines on Google Cloud", earned: "Dec 28, 2025", category: "Serverless & Cloud Run" },
  { title: "Create a Secure Data Lake on Cloud Storage", earned: "Dec 26, 2025", category: "Data & BigQuery" },
  { title: "Implement Sensitive Data Protection on Google Cloud", earned: "Dec 26, 2025", category: "Cloud Security & Network" },
  { title: "Build a Secure Google Cloud Network", earned: "Dec 26, 2025", category: "Cloud Security & Network" },
  { title: "Develop Your Google Cloud Network", earned: "Dec 26, 2025", category: "Cloud Security & Network" },
  { title: "Automate Data Capture at Scale with Document AI", earned: "Dec 26, 2025", category: "Data & BigQuery" },
  { title: "Prepare Data for ML APIs on Google Cloud", earned: "Dec 25, 2025", category: "Data & BigQuery" },
  { title: "The Basics of Google Cloud Compute", earned: "Jul 4, 2025", category: "Cloud Security & Network" },
  { title: "Explore Generative AI in Agent Platform", earned: "Jun 20, 2025", category: "Agentic AI & Gemini" },
  { title: "Build Real World AI Applications with Gemini and Imagen", earned: "Jun 11, 2025", category: "Agentic AI & Gemini" },
  { title: "Google Cloud Computing Foundations: Cloud Computing Fundamentals", earned: "Jun 11, 2025", category: "Cloud Security & Network" },
  { title: "Inspect Rich Documents with Gemini Multimodality and Multimodal RAG", earned: "Mar 9, 2025", category: "Agentic AI & Gemini" },
  { title: "Responsible AI for Developers: Privacy & Safety", earned: "Mar 9, 2025", category: "Responsible AI & DL" },
  { title: "Responsible AI for Developers: Interpretability & Transparency", earned: "Mar 9, 2025", category: "Responsible AI & DL" },
  { title: "Responsible AI for Developers: Fairness & Bias", earned: "Mar 9, 2025", category: "Responsible AI & DL" },
  { title: "Vector Search and Embeddings", earned: "Mar 9, 2025", category: "Agentic AI & Gemini" },
  { title: "Introduction to Vertex AI Studio", earned: "Mar 8, 2025", category: "Agentic AI & Gemini" },
  { title: "Develop Gen AI Apps with Gemini and Streamlit", earned: "Mar 8, 2025", category: "Agentic AI & Gemini" },
  { title: "Machine Learning Operations (MLOps) for Generative AI", earned: "Mar 8, 2025", category: "Agentic AI & Gemini" },
  { title: "Prompt Design in Agent Platform", earned: "Mar 8, 2025", category: "Agentic AI & Gemini" },
  { title: "Responsible AI: Applying AI Principles with Google Cloud", earned: "Mar 8, 2025", category: "Responsible AI & DL" },
  { title: "Create Image Captioning Models", earned: "Mar 8, 2025", category: "Responsible AI & DL" },
  { title: "Transformer Models and BERT Model", earned: "Mar 8, 2025", category: "Responsible AI & DL" },
  { title: "Encoder-Decoder Architecture", earned: "Mar 8, 2025", category: "Responsible AI & DL" },
  { title: "Attention Mechanism", earned: "Mar 8, 2025", category: "Responsible AI & DL" },
  { title: "Introduction to Image Generation", earned: "Mar 8, 2025", category: "Responsible AI & DL" },
  { title: "Introduction to Large Language Models", earned: "Mar 8, 2025", category: "Agentic AI & Gemini" },
  { title: "Introduction to Generative AI", earned: "Mar 8, 2025", category: "Agentic AI & Gemini" },
  { title: "Gemini for DevOps Engineers", earned: "Mar 8, 2025", category: "Legacy Track", deprecated: true },
  { title: "Gemini for end-to-end SDLC", earned: "Mar 8, 2025", category: "Legacy Track", deprecated: true },
  { title: "Gemini for Network Engineers", earned: "Mar 8, 2025", category: "Legacy Track", deprecated: true },
  { title: "Gemini for Security Engineers", earned: "Mar 8, 2025", category: "Legacy Track", deprecated: true },
  { title: "Gemini for Data Scientists and Analysts", earned: "Mar 8, 2025", category: "Legacy Track", deprecated: true },
  { title: "Gemini for Cloud Architects", earned: "Mar 8, 2025", category: "Legacy Track", deprecated: true },
  { title: "Gemini for Application Developers", earned: "Mar 8, 2025", category: "Legacy Track", deprecated: true },
  { title: "Introduction to Responsible AI", earned: "Mar 8, 2025", category: "Legacy Track", deprecated: true },
];

export const GOOGLE_DEV_SUMMARY = {
  tier: "Google Developer Program Premium Tier",
  agentStatus: "Gemini Agent Ready",
  totalBadges: 38,
  profileUrl: PROFILE.googleDev,
};

export const GOOGLE_DEV_BADGES: BadgeItem[] = [
  { title: "12H Virtual DevFest Attendee", earned: "Dec 16, 2026", category: "Communities & Events" },
  { title: "Google Developer Program Premium Tier", earned: "Dec 16, 2026", category: "Program Membership" },
  { title: "Gemini Agent Ready", earned: "Jul 15, 2026", category: "AI & Agents" },
  { title: "Cloud Forums User", earned: "Jul 23, 2025", category: "Communities & Events" },
  { title: "Go Further with Image Classification", earned: "Jul 21, 2025", category: "TensorFlow & Vision" },
  { title: "Go Further with Product Image Search", earned: "Jul 21, 2025", category: "TensorFlow & Vision" },
  { title: "Get Started with Product Image Search", earned: "Jul 21, 2025", category: "TensorFlow & Vision" },
  { title: "Go Further with Object Detection", earned: "Jul 21, 2025", category: "TensorFlow & Vision" },
  { title: "Get Started with Object Detection", earned: "Jul 21, 2025", category: "TensorFlow & Vision" },
  { title: "First Learning Pathway and Quiz", earned: "Jul 21, 2025", category: "TensorFlow & Vision" },
  { title: "TensorFlow Badge", earned: "Jul 21, 2025", category: "TensorFlow & Vision" },
  { title: "Firebase Studio Developer Community", earned: "Jun 20, 2025", category: "Communities & Events" },
  { title: "Code Wiki", earned: "Jun 20, 2025", category: "Communities & Events" },
  { title: "Google Maps Platform Innovators", earned: "Jun 20, 2025", category: "Communities & Events" },
  { title: "Google Cloud & NVIDIA Community Member", earned: "Jun 20, 2025", category: "Communities & Events" },
  { title: "Adaptive Layouts", earned: "Jun 8, 2025", category: "Android & Kotlin" },
  { title: "Navigation in Jetpack Compose", earned: "Jun 8, 2025", category: "Android & Kotlin" },
  { title: "Architecture Components", earned: "Jun 8, 2025", category: "Android & Kotlin" },
  { title: "Store and Access Data Using Keys with DataStore", earned: "Jun 8, 2025", category: "Android & Kotlin" },
  { title: "Use Room for Data Persistence", earned: "Jun 8, 2025", category: "Android & Kotlin" },
  { title: "Introduction to SQL", earned: "Jun 8, 2025", category: "Data & SQL" },
  { title: "Load and Display Images from the Internet", earned: "Jun 8, 2025", category: "Android & Kotlin" },
  { title: "Get Data from the Internet", earned: "Jun 8, 2025", category: "Android & Kotlin" },
  { title: "Schedule Tasks with WorkManager", earned: "Jun 8, 2025", category: "Android & Kotlin" },
  { title: "Views in Compose", earned: "Jun 8, 2025", category: "Android & Kotlin" },
  { title: "Android Views and Compose in Views", earned: "Jun 8, 2025", category: "Android & Kotlin" },
  { title: "Add Theme and Animation", earned: "Jun 8, 2025", category: "Android & Kotlin" },
  { title: "Build a Scrollable List", earned: "Jun 8, 2025", category: "Android & Kotlin" },
  { title: "More Kotlin Fundamentals", earned: "Jun 8, 2025", category: "Android & Kotlin" },
  { title: "Interacting with UI and State", earned: "Jun 8, 2025", category: "Android & Kotlin" },
  { title: "Add a Button to an App", earned: "Jun 8, 2025", category: "Android & Kotlin" },
  { title: "Kotlin Fundamentals", earned: "Jun 8, 2025", category: "Android & Kotlin" },
  { title: "Build a Basic Layout", earned: "May 3, 2025", category: "Android & Kotlin" },
  { title: "Set Up Android Studio", earned: "Apr 22, 2025", category: "Android & Kotlin" },
  { title: "Introduction to Programming in Kotlin", earned: "Apr 11, 2025", category: "Android & Kotlin" },
  { title: "Learning Pathway Member", earned: "Apr 11, 2025", category: "Android & Kotlin" },
  { title: "Google Skills Member", earned: "Mar 8, 2025", category: "Program Membership" },
  { title: "Google Cloud Innovator", earned: "Jan 26, 2025", category: "Communities & Events" },
];

export const ENTERPRISE_CERTIFICATIONS: CertificationEntry[] = [
  {
    title: "Celonis Rising Star — Technical & Business + Process Mining Intern",
    issuer: "Celonis · AICTE Academic Alliance",
    category: "Process Mining & ETL",
    periodOrStatus: "Certified + Virtual Internship",
    highlight: "Event-log transformation, PQL conformance modeling, and execution management.",
    accent: "emerald",
  },
  {
    title: "OCI 2025 Certified Generative AI Professional & Data Science Professional",
    issuer: "Oracle Cloud Infrastructure",
    category: "Cloud & GenAI",
    periodOrStatus: "Dual 2025 Certified",
    highlight: "LLM deployment pipelines, vector RAG architectures, and enterprise ML lifecycle.",
    accent: "indigo",
  },
  {
    title: "Alteryx Core Certified & Data Analyst Intern",
    issuer: "Alteryx SparkED · AICTE",
    category: "Process Mining & ETL",
    periodOrStatus: "Certified + Internship",
    highlight: "Automated multi-source ETL blending, cleansing, and workflow automation.",
    accent: "emerald",
  },
  {
    title: "5-Star SQL Programmer & SQL (Advanced) Certified",
    issuer: "HackerRank",
    category: "Databases & Analytics",
    periodOrStatus: "Verified Assessment",
    highlight: "Complex CTEs, window aggregations, query optimization, and relational design.",
    accent: "emerald",
    link: "https://www.hackerrank.com/sarveshkumarroy2",
  },
  {
    title: "ECC-Secured Challenge-Response Protocol for Keyless Vehicle Access",
    issuer: "IJISIE Journal (Vol. 1, Issue 1) · Lingaya's Vidyapeeth",
    category: "Internship & Research",
    periodOrStatus: "Published Paper",
    highlight: "Lightweight elliptic-curve cryptographic challenge-response protocol for automotive access.",
    accent: "indigo",
    link: "https://www.lingayasvidyapeeth.edu.in/IJISIE/papers/vol1_1/1.pdf",
  },
  {
    title: "Deep Learning Project Intern (Speech-to-Image) & Sustainability / DS Internships",
    issuer: "Infosys Springboard · OPPO India (1M1B / IBM SkillsBuild) · Slash Mark",
    category: "Internship & Research",
    periodOrStatus: "2024 – 2025",
    highlight: "Real-time Speech-to-Image DL pipeline, IBM/1M1B urban sustainability analytics, and ML modeling.",
    accent: "indigo",
  },
];

export const FALLBACK_REPOS: RepoItem[] = [
  {
    name: "Third-Eye-AI",
    description:
      "Production-oriented Enterprise RAG support agent built with FastAPI, Ollama (Qwen2.5), ChromaDB, Clean Architecture, and a human-gated HuggingFace fallback.",
    language: "Python",
    domain: "agentic-ai",
    topics: ["rag", "fastapi", "chromadb", "clean-architecture", "qwen2-5"],
    stars: 0,
    forks: 0,
    updatedAt: "2026-07-30T05:32:59Z",
    url: "https://github.com/roysarvesh/Third-Eye-AI",
  },
  {
    name: "3xo_p",
    description:
      "AI-powered industrial inspection backend for 12 automobile part SKUs using 5-angle machine vision cameras, OpenCV stitching, YOLO defect detection, and PLC actuation.",
    language: "Python",
    domain: "vision-ml",
    topics: ["opencv", "yolo", "machine-vision", "industrial-ai", "plc"],
    stars: 0,
    forks: 0,
    updatedAt: "2026-12-16T04:42:14Z",
    url: "https://github.com/roysarvesh/3xo_p",
  },
  {
    name: "A-Multi-Agent-Trading-Simulation-using-Reinforcement-Learning",
    description:
      "Full-stack multi-agent RL trading framework using Stable-Baselines3 PPO, PettingZoo ParallelEnv, LSTM forecasting, VaR/CVaR risk modeling, and Streamlit telemetry.",
    language: "Jupyter Notebook",
    domain: "agentic-ai",
    topics: ["ai-agents", "reinforcement-learning", "pettingzoo", "lstm"],
    stars: 0,
    forks: 0,
    updatedAt: "2026-02-12T11:07:16Z",
    url: "https://github.com/roysarvesh/A-Multi-Agent-Trading-Simulation-using-Reinforcement-Learning",
    homepageUrl: "https://a-multi-agent-trading-simulation-using-reinforcement-learning.streamlit.app/",
  },
  {
    name: "SentinelIQ-AI-Powered-Customer-Intelligence-Engine",
    description:
      "End-to-end analytics engine built on 800K Google Maps reviews featuring 30+ SQL CTE/Window queries, VADER sentiment, TF-IDF theme extraction, and automated recommendations.",
    language: "Python",
    domain: "data-process",
    topics: ["sql", "analytics", "nlp", "vader", "streamlit"],
    stars: 0,
    forks: 0,
    updatedAt: "2026-09-11T06:09:23Z",
    url: "https://github.com/roysarvesh/SentinelIQ-AI-Powered-Customer-Intelligence-Engine",
  },
  {
    name: "FaceVerify--Two-Stage-Face-Recognition-Geometric-Verification",
    description:
      "Two-stage face recognition pipeline combining DeepFace/FaceNet512 embeddings with MediaPipe 468-landmark geometric ratios to eliminate look-alike false positives.",
    language: "Python",
    domain: "vision-ml",
    topics: ["opencv", "mediapipe", "facenet", "biometrics"],
    stars: 0,
    forks: 0,
    updatedAt: "2026-09-11T05:10:17Z",
    url: "https://github.com/roysarvesh/FaceVerify--Two-Stage-Face-Recognition-Geometric-Verification",
  },
  {
    name: "TransitSplit",
    description:
      "Cross-border group bill-splitting and settlement engine built with Flask, SQLite, Stripe Checkout/Payment Links, idempotent webhooks, and Splitwise OAuth sync.",
    language: "Python",
    domain: "systems",
    topics: ["flask", "stripe-webhooks", "sqlite", "payments"],
    stars: 0,
    forks: 0,
    updatedAt: "2026-12-12T08:48:18Z",
    url: "https://github.com/roysarvesh/TransitSplit",
  },
  {
    name: "ChurnIQ-Customer-Retention-Analytics-Platform",
    description:
      "Enterprise customer retention analytics dashboard powered by SQLite, SQLAlchemy, Plotly, and automated revenue-at-risk business directives.",
    language: "Python",
    domain: "data-process",
    topics: ["churn-analytics", "sqlite", "plotly", "data-engineering"],
    stars: 0,
    forks: 0,
    updatedAt: "2026-07-23T08:31:09Z",
    url: "https://github.com/roysarvesh/ChurnIQ-Customer-Retention-Analytics-Platform",
    homepageUrl: "https://churniq-customer-retention-analytics-platform-y3qjgs4woqe9rrvc.streamlit.app/",
  },
  {
    name: "EstateMind-AI-Smart-Real-Estate-Insight-Platform",
    description:
      "AI-powered real estate analytics platform delivering regional price predictions and Prophet time-series market forecasting.",
    language: "Jupyter Notebook",
    domain: "data-process",
    topics: ["prophet", "time-series", "machine-learning", "real-estate"],
    stars: 0,
    forks: 0,
    updatedAt: "2026-12-01T06:49:56Z",
    url: "https://github.com/roysarvesh/EstateMind-AI-Smart-Real-Estate-Insight-Platform",
    homepageUrl: "https://estate-mind-ai-smart-real-estate-insight-platform-oqtyhlga4.vercel.app/",
  },
  {
    name: "VisionX-Real-Time-Multi-Object",
    description:
      "End-to-end real-time multi-object detection pipeline powered by Ultralytics YOLO11 and COCO128 training workflows.",
    language: "Python",
    domain: "vision-ml",
    topics: ["yolo11", "object-detection", "computer-vision"],
    stars: 0,
    forks: 0,
    updatedAt: "2026-08-11T05:44:01Z",
    url: "https://github.com/roysarvesh/VisionX-Real-Time-Multi-Object",
  },
  {
    name: "ECC-SECURED-CHALLENGE-RESPONSE-PROTOCOL-FOR-KEYLESS-VEHICLE-ACCESS-",
    description:
      "Published cryptographic protocol implementation & IJISIE research paper securing keyless vehicle entry against relay attacks using Elliptic Curve Cryptography.",
    language: "Python",
    domain: "systems",
    topics: ["cryptography", "ecc", "vehicle-security", "research"],
    stars: 0,
    forks: 0,
    updatedAt: "2026-12-16T10:01:36Z",
    url: "https://github.com/roysarvesh/ECC-SECURED-CHALLENGE-RESPONSE-PROTOCOL-FOR-KEYLESS-VEHICLE-ACCESS-",
    homepageUrl: "https://www.lingayasvidyapeeth.edu.in/IJISIE/papers/vol1_1/1.pdf",
  },
  {
    name: "Agentic-Ai-for-sellers",
    description:
      "Agentic AI workflow assistant automating seller catalog analysis, pricing insights, and merchant operations.",
    language: "Python",
    domain: "agentic-ai",
    topics: ["agentic-ai", "llm", "automation"],
    stars: 0,
    forks: 0,
    updatedAt: "2026-12-16T10:01:22Z",
    url: "https://github.com/roysarvesh/Agentic-Ai-for-sellers",
  },
  {
    name: "IntelliAllergen",
    description:
      "AI-powered food allergen classification and detection engine built with scikit-learn and deployed via Streamlit Cloud.",
    language: "Jupyter Notebook",
    domain: "vision-ml",
    topics: ["machine-learning", "classification", "streamlit"],
    stars: 0,
    forks: 0,
    updatedAt: "2026-02-12T15:25:41Z",
    url: "https://github.com/roysarvesh/IntelliAllergen",
    homepageUrl: "https://intelliallergen-dersed6g6a64x9vy8x82et.streamlit.app/",
  },
  {
    name: "AI-Driven-Biodiversity-Monitoring-and-Species-Classification-System-",
    description:
      "Deep learning species classification pipeline aligned with UN SDG 15 for automated ecological and wildlife image monitoring.",
    language: "Python",
    domain: "vision-ml",
    topics: ["deep-learning", "image-classification", "un-sdg-15"],
    stars: 0,
    forks: 0,
    updatedAt: "2026-02-11T09:46:39Z",
    url: "https://github.com/roysarvesh/AI-Driven-Biodiversity-Monitoring-and-Species-Classification-System-",
    homepageUrl: "https://ai-driven-biodiversity-monitoring-2wvhjjdxf8h2geoy3sxqfr.streamlit.app/",
  },
  {
    name: "Speech-to-Image-Live-Conversion-using-Deep-Learning",
    description:
      "Infosys Springboard internship deep learning pipeline converting live spoken audio prompts into generated visual outputs.",
    language: "Python",
    domain: "agentic-ai",
    topics: ["speech-to-image", "deep-learning", "genai"],
    stars: 0,
    forks: 0,
    updatedAt: "2024-11-15T10:00:00Z",
    url: "https://github.com/roysarvesh/Speech-to-Image-Live-Conversion-using-Deep-Learning",
  },
  {
    name: "AudioInsight",
    description:
      "Python audio transcription and insight extraction pipeline leveraging OpenAI Whisper for structured speech analysis.",
    language: "Python",
    domain: "agentic-ai",
    topics: ["whisper", "speech-recognition", "nlp"],
    stars: 0,
    forks: 0,
    updatedAt: "2026-02-11T16:38:43Z",
    url: "https://github.com/roysarvesh/AudioInsight",
  },
  {
    name: "Sahara---AI-Mental-Wellness-Ally",
    description:
      "Confidential, empathetic AI mental wellness conversational assistant tailored for youth support.",
    language: "Python",
    domain: "agentic-ai",
    topics: ["nlp", "chatbot", "wellness-ai"],
    stars: 0,
    forks: 0,
    updatedAt: "2025-05-01T10:00:00Z",
    url: "https://github.com/roysarvesh/Sahara---AI-Mental-Wellness-Ally",
  },
  {
    name: "Complete-OpenCV-with-Projects",
    description:
      "Collection of modular OpenCV computer vision pipelines covering filtering, contour tracking, and real-time geometric transforms.",
    language: "Python",
    domain: "vision-ml",
    topics: ["opencv", "computer-vision", "python"],
    stars: 0,
    forks: 0,
    updatedAt: "2026-07-03T17:05:51Z",
    url: "https://github.com/roysarvesh/Complete-OpenCV-with-Projects",
  },
  {
    name: "Gender-And-Age-Prediction",
    description:
      "Real-time webcam and image demographic inference system combining OpenCV DNN models with a Streamlit interface.",
    language: "Python",
    domain: "vision-ml",
    topics: ["opencv", "deep-learning", "streamlit"],
    stars: 0,
    forks: 0,
    updatedAt: "2026-02-11T16:37:11Z",
    url: "https://github.com/roysarvesh/Gender-And-Age-Prediction",
  },
  {
    name: "Driver-Drowsiness-Detection-System",
    description:
      "Real-time eye-aspect-ratio (EAR) fatigue alert engine using OpenCV facial landmark tracking.",
    language: "Python",
    domain: "vision-ml",
    topics: ["opencv", "safety-ai", "landmarks"],
    stars: 0,
    forks: 0,
    updatedAt: "2025-03-01T07:53:39Z",
    url: "https://github.com/roysarvesh/Driver-Drowsiness-Detection-System",
  },
  {
    name: "1M1B-Job-Simulation-In-colloboration-with-IBM-SkillsBuild",
    description:
      "IBM SkillsBuild & 1M1B collaboration solving urban plastic waste management through data analysis and AI chatbot tooling.",
    language: "Python",
    domain: "data-process",
    topics: ["job-simulation", "data-analysis", "ai", "chatbot"],
    stars: 1,
    forks: 1,
    updatedAt: "2025-07-23T11:36:08Z",
    url: "https://github.com/roysarvesh/1M1B-Job-Simulation-In-colloboration-with-IBM-SkillsBuild",
  },
  {
    name: "S-P-500-Stock-Performance-Analytics-Dashboard-using-Power-BI",
    description:
      "Comprehensive 5-year S&P 500 equity performance, sector volatility, and portfolio return dashboard in Power BI.",
    language: "Power BI",
    domain: "data-process",
    topics: ["power-bi", "financial-analytics", "dax"],
    stars: 0,
    forks: 0,
    updatedAt: "2025-04-01T10:00:00Z",
    url: "https://github.com/roysarvesh/S-P-500-Stock-Performance-Analytics-Dashboard-using-Power-BI",
  },
  {
    name: "Secure-Data-Hiding-in-Images-Using-Steganography",
    description:
      "LSB pixel steganography toolkit encrypting and embedding confidential payloads inside lossless image channels.",
    language: "Python",
    domain: "systems",
    topics: ["steganography", "security", "image-processing"],
    stars: 0,
    forks: 0,
    updatedAt: "2025-02-15T10:00:00Z",
    url: "https://github.com/roysarvesh/Secure-Data-Hiding-in-Images-Using-Steganography",
  },
  {
    name: "Fake-News-Detection",
    description:
      "TF-IDF vectorized text classification pipeline detecting misinformation across news corpora.",
    language: "Python",
    domain: "vision-ml",
    topics: ["nlp", "tfidf", "scikit-learn"],
    stars: 0,
    forks: 0,
    updatedAt: "2025-02-27T12:10:17Z",
    url: "https://github.com/roysarvesh/Fake-News-Detection",
  },
  {
    name: "roysarvesh",
    description:
      "GitHub profile repository & automated Codebase Delta Evaluation skill/CI workflow deployed across 36 repositories.",
    language: "Python",
    domain: "agentic-ai",
    topics: ["github-actions", "agentic-eval", "ci-cd"],
    stars: 0,
    forks: 0,
    updatedAt: "2026-12-16T10:01:00Z",
    url: "https://github.com/roysarvesh/roysarvesh",
  },
];
