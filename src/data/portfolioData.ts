import type {
  CloudCredential,
  ExperienceEntry,
  FlagshipProject,
  GoogleSkillBadgeItem,
  PipelineMode,
  ProfilePortalStat,
  RepoCodeStatus,
  RepoItem,
  SkillCluster,
} from "../types/portfolio";

export const PROFILE = {
  name: "Sarvesh Kumar Roy",
  currentRole: "Junior AI/ML Engineer",
  currentCompany: "ThirdEye AI",
  parentCompany: "A JBM Group Company",
  roleSince: "October 2026",
  headline: "Junior AI/ML Engineer — Agentic AI, Data Engineering & Process Systems",
  subheadline:
    "Building production Agentic AI workflows, MCP & LangGraph orchestration, Celonis & Alteryx ETL pipelines, and OpenCV vision systems at ThirdEye AI (A JBM Group Company) since October 2026.",
  location: "Faridabad, India",
  availability: "Junior AI/ML Engineer @ ThirdEye AI (JBM Group) · Oct 2026 – Present",
  email: "sarveshkumarroy007@gmail.com",
  github: "https://github.com/roysarvesh",
  githubUsername: "roysarvesh",
  linkedin: "https://www.linkedin.com/in/sarveshkumarroy/",
  googleSkillsUrl:
    "https://www.skills.google/public_profiles/71184704-f99d-4cda-8cc3-6702b5f6c405",
  googleDevUrl: "https://me.developers.google.com/u/sarveshkumarroy_lingayasviydap",
  codeforcesUrl: "https://codeforces.com/profile/roysarvesh",
  codeforcesHandle: "roysarvesh",
  hackerrankUrl: "https://www.hackerrank.com/sarveshkumarroy2",
};

export const EXPERIENCE_TIMELINE: ExperienceEntry[] = [
  {
    id: "thirdeye-ai-jbm",
    role: "Junior AI/ML Engineer",
    organization: "ThirdEye AI",
    parentGroup: "A JBM Group Company",
    period: "October 2026 – Present",
    location: "India · Full-Time",
    status: "Current Role",
    accent: "indigo",
    summary:
      "Engineering applied AI/ML, Agentic AI workflows, RAG services, and computer vision pipelines for industrial and enterprise operations within JBM Group's ThirdEye AI division.",
    focusAreas: [
      "Agentic AI & GenAI",
      "LangChain & LangGraph",
      "Model Context Protocol (MCP)",
      "OpenCV & Deep Learning",
      "Data Pipelines & GCP",
      "AI/ML Software Engineering",
    ],
  },
  {
    id: "celonis-alteryx-analytics",
    role: "Process Mining & Data Automation Virtual Internships",
    organization: "Celonis & Alteryx SparkED (AICTE)",
    period: "2024 – 2025",
    location: "Remote · Certified Cohort",
    status: "Internship & Training",
    accent: "emerald",
    summary:
      "Completed structured process mining, event-log throughput modeling, and repeatable no-code/low-code ETL workflow automation across enterprise case datasets.",
    focusAreas: [
      "Celonis Process Mining",
      "Alteryx Designer Core",
      "Data Analytics",
      "Data Engineering",
    ],
  },
  {
    id: "infosys-1m1b-slashmark",
    role: "AI/ML, Sustainability Data & Python Engineering Programs",
    organization: "Infosys Springboard · 1M1B (OPPO India) · Slash Mark IT",
    period: "2024 – 2025",
    location: "Remote · Technical Internships",
    status: "Internship & Training",
    accent: "indigo",
    summary:
      "Delivered applied Python, ML modeling, and data visualization tracks documented across public repositories (`1M1B-Job-Simulation-In-colloboration-with-IBM-SkillsBuild`, `ChurnIQ`, `SentinelIQ`) alongside B.Tech CSE (2025) coursework.",
    focusAreas: [
      "Python & FastAPI",
      "Machine Learning",
      "Google Cloud & Firebase",
      "React & Streamlit",
    ],
  },
];

export const CAPABILITY_MARQUEE: string[] = [
  "Agentic AI",
  "GenAI",
  "LangChain",
  "LangGraph",
  "Model Context Protocol (MCP)",
  "React",
  "Celonis Process Mining",
  "Alteryx ETL",
  "Google Cloud Platform (GCP)",
  "Google Firebase",
  "Data Analytics",
  "Data Engineering",
  "OpenCV",
  "Deep Learning",
  "Machine Learning",
  "AI/ML Software Engineering",
  "FastAPI",
  "PyTorch",
  "ChromaDB",
];

export const PIPELINE_MODES: Record<PipelineMode["key"], PipelineMode> = {
  solvogrid: {
    key: "solvogrid",
    title: "Agentic RAG & MCP Flow",
    shortLabel: "Agentic MCP",
    accent: "indigo",
    repoRef: "roysarvesh/SolvoGrid",
    description:
      "Clean-architecture FastAPI runtime pairing intent classification, bge-small ChromaDB retrieval, Ollama generation, confidence gating, and SQLite pending-answer approval.",
    facts: [
      { label: "Entry Points", value: "FastAPI + Node" },
      { label: "Vector Store", value: "ChromaDB + bge" },
      { label: "Review Queue", value: "SQLite Pending" },
    ],
    nodes: [
      { id: "chat", label: "POST /chat", sublabel: "Query + Memory", x: 54, y: 120, kind: "input" },
      { id: "intent", label: "Intent + Retrieval", sublabel: "ChromaDB bge", x: 185, y: 55, kind: "agent" },
      { id: "rerank", label: "LLM + Confidence", sublabel: "Ollama / Prompt", x: 185, y: 185, kind: "agent" },
      { id: "gate", label: "Approval Queue", sublabel: "pending_answers", x: 325, y: 120, kind: "storage" },
      { id: "reply", label: "Grounded Reply", sublabel: "Feedback + Citations", x: 458, y: 120, kind: "output" },
    ],
    edges: [
      { from: "chat", to: "intent" },
      { from: "chat", to: "rerank" },
      { from: "intent", to: "gate" },
      { from: "rerank", to: "gate" },
      { from: "gate", to: "reply" },
    ],
    logs: [
      "[app/api/routes/chat.py] POST /chat -> intent & context memory lookup",
      "[app/infrastructure/] bge-small ChromaDB similarity search across md/pdf/docx",
      "[app/services/] Ollama prompt assembly + confidence scorer evaluation",
      "[app/db/] Low-confidence answers routed to SQLite pending_answers table",
      "[app/api/routes/admin.py] Admin approve/reject promotes verified knowledge",
    ],
  },
  process: {
    key: "process",
    title: "Celonis & EstateMind Data ETL",
    shortLabel: "Celonis & ETL",
    accent: "emerald",
    repoRef: "roysarvesh/EstateMind-AI-Smart-Real-Estate-Insight-Platform",
    description:
      "End-to-end data ingestion, schema versioning, and analytics pipeline combining Celonis/Alteryx operational ETL patterns with EstateMind's Alembic, PostgreSQL, scikit-learn, and Prophet backend.",
    facts: [
      { label: "Data Tools", value: "Celonis · Alteryx" },
      { label: "Database", value: "Postgres + Alembic" },
      { label: "Forecasting", value: "Sklearn + Prophet" },
    ],
    nodes: [
      { id: "ingest", label: "Event & Tabular ETL", sublabel: "Alteryx / CSV / API", x: 54, y: 120, kind: "input" },
      { id: "schema", label: "SQLAlchemy + Alembic", sublabel: "0001_initial_schema", x: 185, y: 55, kind: "storage" },
      { id: "infer", label: "ML + Prophet Engine", sublabel: "inference.py", x: 185, y: 185, kind: "agent" },
      { id: "routes", label: "FastAPI Service", sublabel: "/predict_price /forecast", x: 325, y: 120, kind: "agent" },
      { id: "ui", label: "React 19 + Recharts", sublabel: "Analytics & EMS View", x: 458, y: 120, kind: "output" },
    ],
    edges: [
      { from: "ingest", to: "schema" },
      { from: "ingest", to: "infer" },
      { from: "schema", to: "routes" },
      { from: "infer", to: "routes" },
      { from: "routes", to: "ui" },
    ],
    logs: [
      "[alembic/versions/] Migration 0001_initial_schema applied to PostgreSQL",
      "[backend/app/ml/model_loader.py] Loaded scikit-learn 1.7.1 & Prophet artifact",
      "[backend/app/api/routes/prediction.py] POST /predict_price validated via Pydantic v2",
      "[backend/app/api/routes/forecasting.py] GET /available_regions + POST /forecast",
      "[frontend/src/components/ForecastChart.js] Rendered interactive Recharts 3 view",
    ],
  },
  vision: {
    key: "vision",
    title: "OpenCV Dual-Stage Vision Pipeline",
    shortLabel: "OpenCV Vision",
    accent: "indigo",
    repoRef: "roysarvesh/FaceVerify--Two-Stage-Face-Recognition-Geometric-Verification",
    description:
      "Multi-stage computer vision architecture decoupling DeepFace biometric embeddings from MediaPipe/MTCNN facial landmark geometry and learned gate classification.",
    facts: [
      { label: "Stage 1 Model", value: "DeepFace" },
      { label: "Stage 2 Gate", value: "MediaPipe + MTCNN" },
      { label: "Runtime UI", value: "OpenCV + Streamlit" },
    ],
    nodes: [
      { id: "frame", label: "OpenCV Frame Lab", sublabel: "src/image_lab.py", x: 54, y: 120, kind: "input" },
      { id: "embed", label: "Stage 1: Embeddings", sublabel: "embedding_engine.py", x: 185, y: 55, kind: "agent" },
      { id: "landmark", label: "Stage 2: Landmarks", sublabel: "landmark_engine.py", x: 185, y: 185, kind: "agent" },
      { id: "gate", label: "Learned Verifier", sublabel: "learned_gate.py", x: 325, y: 120, kind: "storage" },
      { id: "match", label: "Identity Decision", sublabel: "recognize.py / app.py", x: 458, y: 120, kind: "output" },
    ],
    edges: [
      { from: "frame", to: "embed" },
      { from: "frame", to: "landmark" },
      { from: "embed", to: "gate" },
      { from: "landmark", to: "gate" },
      { from: "gate", to: "match" },
    ],
    logs: [
      "[src/image_lab.py] Preprocessing camera/upload frame with OpenCV headless",
      "[src/embedding_engine.py] Extracted candidate face vector via DeepFace",
      "[src/landmark_engine.py] Extracted MediaPipe & MTCNN facial geometry ratios",
      "[src/learned_gate.py] Evaluated fused similarity against pairs threshold",
      "[src/verifier.py] Returned identity match status & person metadata to app.py",
    ],
  },
};

export const TECHNICAL_PILLARS: SkillCluster[] = [
  {
    id: "pillar-agentic",
    category: "agentic",
    title: "Agentic AI, GenAI & Orchestration",
    subtitle: "RAG, Tool Use & Multi-Agent State Graphs",
    accent: "indigo",
    colSpan: "lg:col-span-5",
    badgeText: "Core Specialization",
    summary:
      "Designing stateful multi-agent workflows, Model Context Protocol (MCP) tool servers, vector retrieval pipelines, and confidence-gated human-in-the-loop review loops.",
    skills: [
      "Agentic AI",
      "GenAI",
      "LangChain",
      "LangGraph",
      "Model Context Protocol (MCP)",
      "Multi-Agent Orchestration",
      "RAG (ChromaDB / bge)",
      "Ollama & OpenAI Responses API",
    ],
    highlightedModules: [
      "SolvoGrid: FastAPI + ChromaDB + SQLite pending approval gate",
      "TransitSplit: /api/agents/parse-split & settlement planner",
      "Multi-Agent RL: PettingZoo + Stable-Baselines3 PPO market agents",
    ],
  },
  {
    id: "pillar-data",
    category: "data",
    title: "Data Engineering, Celonis & Cloud",
    subtitle: "Process Mining, ETL & Relational Schemas",
    accent: "emerald",
    colSpan: "lg:col-span-4",
    badgeText: "Enterprise Data",
    summary:
      "Connecting transactional event logs, Alteryx analytical workflows, PostgreSQL/SQLite schemas, GCP Vertex AI workloads, and Firebase backends into reliable analytical pipelines.",
    skills: [
      "Celonis (Process Mining)",
      "Alteryx (ETL & Automation)",
      "Google Cloud Platform (GCP)",
      "Google Firebase",
      "Data Analytics",
      "Data Engineering",
      "PostgreSQL & Alembic",
      "SQLAlchemy 2 & Pydantic v2",
    ],
    highlightedModules: [
      "EstateMind: Alembic 0001_initial_schema + Prophet forecasting",
      "SentinelIQ: SQL schema/views/queries + VADER sentiment analytics",
      "ChurnIQ: SQLite + SQLAlchemy multi-page retention telemetry",
    ],
  },
  {
    id: "pillar-vision",
    category: "vision",
    title: "AI/ML, OpenCV & Full-Stack Software",
    subtitle: "Deep Learning, Vision & Modern React UI",
    accent: "indigo",
    colSpan: "lg:col-span-3",
    badgeText: "End-to-End Delivery",
    summary:
      "Shipping complete ML and vision products from PyTorch/OpenCV inference engines through FastAPI/Flask APIs to interactive React + TypeScript interfaces.",
    skills: [
      "OpenCV",
      "Deep Learning",
      "Machine Learning",
      "AI/ML Software Engineering",
      "Python",
      "React & TypeScript",
      "PyTorch & TensorFlow/Keras",
      "FastAPI & Flask",
    ],
    highlightedModules: [
      "FaceVerify: DeepFace + MediaPipe geometric landmark gate",
      "VisionX: Ultralytics YOLO11 training & webcam inference",
      "Portfolio & EstateMind: React + Tailwind + Framer Motion / Recharts",
    ],
  },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: "solvogrid",
    domainTag: "Agentic RAG & Human-in-the-Loop Support",
    title: "SolvoGrid (formerly Third-Eye-AI)",
    repoName: "SolvoGrid",
    repoUrl: "https://github.com/roysarvesh/SolvoGrid",
    category: "agentic",
    codeStatus: "verified",
    accent: "indigo",
    tagline:
      "Clean-architecture FastAPI RAG + knowledge-approval backend paired with a Node HTTP image-triage server.",
    problemStatement:
      "Support chatbots hallucinate when documentation is incomplete or ambiguous; high-risk answers require explicit confidence gating and moderator sign-off before entering persistent memory.",
    solutionSummary:
      "Organized into pure Python `app/domain/` (zero third-party imports), `app/services/` (intent, retrieval, rerank, prompt, confidence scoring, conversation memory), `app/infrastructure/` (Ollama, HuggingFace, ChromaDB with bge embeddings, md/pdf/docx/html loaders), SQLite `pending_answers` governance via `/admin/pending`, plus a `node:http` `server.js` service on port 3000 forwarding screenshot-attached triage prompts to OpenAI `/v1/responses`.",
    highlightFact: "FastAPI · ChromaDB · Ollama · SQLite · Node HTTP",
    stack: [
      "Python 3.12",
      "FastAPI",
      "ChromaDB",
      "Ollama",
      "HuggingFace bge",
      "SQLAlchemy / SQLite",
      "Node.js",
      "pytest / httpx",
    ],
    verifiedFiles: [
      "app/main.py",
      "app/core/",
      "app/domain/",
      "app/services/",
      "app/infrastructure/",
      "app/db/",
      "app/api/routes/chat.py",
      "app/api/routes/admin.py",
      "app/api/routes/documents.py",
      "app/api/routes/feedback.py",
      "server.js",
      "tests/conftest.py",
    ],
    verifiedEndpoints: [
      "POST /chat",
      "POST /feedback",
      "GET /admin/pending",
      "POST /admin/pending/{id}/approve",
      "POST /admin/pending/{id}/reject",
      "POST /documents/upload",
      "GET /health",
    ],
    architectureBlocks: [
      {
        layer: "API Layer",
        title: "Modular FastAPI + Node Triage",
        detail:
          "`app/api/router.py` mounts chat, feedback, admin, document upload, and health routes alongside standalone `server.js` multipart image triage.",
      },
      {
        layer: "Services & Domain",
        title: "Zero-Dependency Domain Rules",
        detail:
          "`app/domain/` keeps business entities free of third-party frameworks while `app/services/` runs intent classification, retrieval, reranking, and confidence checks.",
      },
      {
        layer: "Storage & Review",
        title: "ChromaDB + Pending Queue",
        detail:
          "Document loaders ingest markdown, PDF, DOCX, and HTML into ChromaDB; unverified answers sit in SQLAlchemy `pending_answers` until admin approval.",
      },
    ],
    asciiDiagram: `[POST /chat] -> [Intent & Memory] -> [ChromaDB (bge) + Rerank]
                                           |
                                           v
 [Admin Approve] <- [SQLite pending_answers] <- [Ollama + Confidence Gate]`,
    colSpan: "lg:col-span-6",
  },
  {
    id: "estatemind",
    domainTag: "Full-Stack ML & Time-Series Forecasting",
    title: "EstateMind AI Real Estate Platform",
    repoName: "EstateMind-AI-Smart-Real-Estate-Insight-Platform",
    repoUrl: "https://github.com/roysarvesh/EstateMind-AI-Smart-Real-Estate-Insight-Platform",
    liveUrl: "https://estate-mind-ai-smart-real-estate-insight-platform-oqtyhlga4.vercel.app/",
    category: "data",
    codeStatus: "verified",
    accent: "emerald",
    tagline:
      "FastAPI + PostgreSQL + scikit-learn + Prophet real estate valuation and regional forecasting platform with a React 19 UI.",
    problemStatement:
      "Property buyers and analysts need unified access to point-in-time regression valuations, multi-horizon regional time-series forecasts, and persisted watchlists.",
    solutionSummary:
      "97-file monorepo separating FastAPI (`backend/app/main.py`), SQLAlchemy 2 + Alembic (`0001_initial_schema.py`), ML artifact loader (`scikit-learn 1.7.1`, `Prophet`), 9 exploratory notebooks (`Notebooks/`), and a 6-page React 19 frontend (`Dashboard`, `PricePrediction`, `MarketForecasting`, `PredictionHistory`, `SavedProperties`, `Settings`) visualizing trajectories via `Recharts 3.2.1`.",
    highlightFact: "97 Files · FastAPI · Prophet · React 19",
    stack: [
      "FastAPI",
      "PostgreSQL (psycopg)",
      "SQLAlchemy 2 + Alembic",
      "scikit-learn 1.7.1",
      "Prophet",
      "React 19.2",
      "Recharts 3.2",
    ],
    verifiedFiles: [
      "backend/app/main.py",
      "backend/app/api/routes/prediction.py",
      "backend/app/api/routes/forecasting.py",
      "backend/app/api/routes/dashboard.py",
      "backend/app/ml/inference.py",
      "backend/app/ml/model_loader.py",
      "backend/alembic/versions/0001_initial_schema.py",
      "frontend/src/pages/MarketForecasting.js",
      "frontend/src/components/ForecastChart.js",
    ],
    verifiedEndpoints: [
      "POST /predict_price",
      "POST /forecast",
      "GET /available_regions",
      "GET /api/forecast/history",
      "GET /stats",
      "GET / POST / PUT / DELETE /properties",
      "GET /api/predictions",
      "GET /api/activity",
      "GET /healthz",
    ],
    architectureBlocks: [
      {
        layer: "ML & Forecasting",
        title: "Regression + Prophet Inference",
        detail:
          "`model_loader.py` and `inference.py` serve house price estimates (`POST /predict_price`) and regional Prophet trends (`POST /forecast`).",
      },
      {
        layer: "Persistence",
        title: "Alembic Schema + Activity Audit",
        detail:
          "PostgreSQL tables managed by Alembic track saved properties, prediction history, forecast logs, and user activity via `/stats` and `/api/activity`.",
      },
      {
        layer: "Frontend",
        title: "React 19 + Recharts Dashboard",
        detail:
          "Six dedicated pages in `frontend/src/pages/` render interactive forecasting charts and valuation history.",
      },
    ],
    asciiDiagram: `[React 19 UI + Recharts] <---> [FastAPI Backend Routes]
                                  |-- /predict_price --> [scikit-learn 1.7.1]
                                  |-- /forecast      --> [Prophet Model]
                                  '-- /properties    --> [PostgreSQL / Alembic]`,
    colSpan: "lg:col-span-6",
  },
  {
    id: "transitsplit",
    domainTag: "Agentic Fintech & Settlement Planner",
    title: "TransitSplit — Shared Ride & Splitwise Agent",
    repoName: "TransitSplit",
    repoUrl: "https://github.com/roysarvesh/TransitSplit",
    liveUrl: "https://transitsplit.onrender.com",
    category: "agentic",
    codeStatus: "verified",
    accent: "indigo",
    tagline:
      "Flask + Stripe hold/capture + Splitwise OAuth expense-splitting app with AI split parsing and settlement planning routes.",
    problemStatement:
      "Coordinating group transit bookings requires authorizing individual payment holds, reconciling external group expenses, and computing minimal settlement transfers.",
    solutionSummary:
      "Compact 17-file production Flask service (`app.py`, Gunicorn `Procfile`, SQLite, `tests/test_app.py`) exposing Google/session auth, Stripe authorization holds & webhook reconciliation (`/webhooks/stripe`), full Splitwise OAuth sync & import, and three agentic planning endpoints under `/api/agents/*`.",
    highlightFact: "Flask · Stripe Webhooks · Splitwise OAuth · Agent APIs",
    stack: ["Python", "Flask", "Stripe API", "Splitwise OAuth", "SQLite", "Gunicorn", "pytest"],
    verifiedFiles: [
      "app.py",
      "templates/index.html",
      "static/app.js",
      "static/styles.css",
      "tests/test_app.py",
      "Procfile",
    ],
    verifiedEndpoints: [
      "POST /api/agents/parse-split",
      "POST /api/agents/plan-settlement",
      "POST /api/agents/nudge/<bookingid>",
      "POST /webhooks/stripe",
      "POST /api/bookings/<bookingid>/capture",
      "GET /api/splitwise/groups",
      "GET /api/health",
    ],
    architectureBlocks: [
      {
        layer: "Payment Lifecycle",
        title: "Stripe Holds & Capture",
        detail:
          "Issues itemized share holds (`/api/bookings/<id>/capture` & `/cancel-holds`) with webhook signature verification.",
      },
      {
        layer: "Agentic Endpoints",
        title: "Split Parser & Settlement Plan",
        detail:
          "`/api/agents/parse-split`, `/plan-settlement`, and `/nudge/<id>` automate expense parsing and minimal-transfer calculation.",
      },
      {
        layer: "Group Sync",
        title: "Splitwise OAuth Integration",
        detail:
          "Imports groups/expenses via `/api/splitwise/*` alongside admin diagnostics in `/api/admin/overview`.",
      },
    ],
    asciiDiagram: `[Group Booking] --> [/api/agents/parse-split] --> [Stripe Hold Share]
                                                        |
 [Minimal Settlement] <-- [/api/agents/plan-settlement] <-- [Splitwise OAuth Sync]`,
    colSpan: "lg:col-span-4",
  },
  {
    id: "marl-trading",
    domainTag: "Multi-Agent Reinforcement Learning",
    title: "Multi-Agent RL Trading Simulation",
    repoName: "A-Multi-Agent-Trading-Simulation-using-Reinforcement-Learning",
    repoUrl:
      "https://github.com/roysarvesh/A-Multi-Agent-Trading-Simulation-using-Reinforcement-Learning",
    liveUrl:
      "https://a-multi-agent-trading-simulation-using-reinforcement-learning.streamlit.app/",
    category: "agentic",
    codeStatus: "verified",
    accent: "indigo",
    tagline:
      "PyTorch + PettingZoo + Stable-Baselines3 PPO multi-agent market simulation with LSTM forecasting, risk engine, and 8 Streamlit dashboard views.",
    problemStatement:
      "Evaluating automated trading strategies requires coupled multi-agent order interactions, volatility/drawdown guardrails, and reproducible out-of-sample backtesting.",
    solutionSummary:
      "63-file research & simulation suite separating `agents/` (PPO trainer, agent manager, paper trading), `environment/` (Gymnasium & PettingZoo market simulation), `forecasting/` (`lstm_model.py`), `risk/` (`risk_engine.py`), `backtesting/` (`backtester.py`, `performance_metrics.py`), `database/`, 8 unit test files, and an 8-page Streamlit/Plotly UI.",
    highlightFact: "63 Files · PyTorch · SB3 PPO · PettingZoo · 8 Tests",
    stack: [
      "PyTorch",
      "Gymnasium",
      "Stable-Baselines3 (PPO)",
      "PettingZoo",
      "LSTM",
      "Streamlit & Plotly",
      "yfinance",
    ],
    verifiedFiles: [
      "agents/ppo_agent.py",
      "agents/agent_manager.py",
      "environment/trading_environment.py",
      "forecasting/lstm_model.py",
      "risk/risk_engine.py",
      "backtesting/backtester.py",
      "dashboard/",
      "tests/",
    ],
    architectureBlocks: [
      {
        layer: "MARL Policy",
        title: "PPO + PettingZoo Environment",
        detail:
          "`ppo_agent.py` and `agent_manager.py` train competing policies inside `environment/trading_environment.py`.",
      },
      {
        layer: "Forecast & Risk",
        title: "LSTM Signals + Risk Engine",
        detail:
          "Combines `forecasting/lstm_model.py` predictions with position/exposure limits enforced by `risk/risk_engine.py`.",
      },
      {
        layer: "Verification",
        title: "Backtester + 8 Test Modules",
        detail:
          "Dedicated `backtesting/backtester.py` and 8 test suites in `tests/` drive the 8-page Plotly analytics app.",
      },
    ],
    asciiDiagram: `[yfinance / Features] --> [LSTM Forecaster] --> [PettingZoo / Gymnasium Env]
                                                         |
  [8-Page Dashboard] <-- [Backtester & DB] <-- [Risk Engine] <-- [SB3 PPO Agents]`,
    colSpan: "lg:col-span-4",
  },
  {
    id: "sentineliq",
    domainTag: "SQL Analytics & NLP Customer Intelligence",
    title: "SentinelIQ Customer Intelligence Engine",
    repoName: "SentinelIQ-AI-Powered-Customer-Intelligence-Engine",
    repoUrl:
      "https://github.com/roysarvesh/SentinelIQ-AI-Powered-Customer-Intelligence-Engine",
    category: "data",
    codeStatus: "verified",
    accent: "emerald",
    tagline:
      "Six-page Streamlit analytical intelligence suite pairing relational SQL views with NLTK/VADER sentiment and keyword extraction.",
    problemStatement:
      "Product teams struggle to correlate quantitative star ratings and geographic segments with unstructured customer review narratives.",
    solutionSummary:
      "41-file analytics system (`app.py`, `src/`, `sql/{schema,views,queries}.sql`, 6 `dashboard/` modules, `render.yaml`, `Procfile`) merging SQLAlchemy views with NLTK + vaderSentiment polarity analysis, TF-IDF/keyword extraction, recommendation scoring, and Plotly visualizations.",
    highlightFact: "41 Files · SQL Views · NLTK/VADER · 6 Dashboards",
    stack: [
      "Python",
      "Streamlit",
      "SQLAlchemy",
      "SQL Views",
      "NLTK & VADER",
      "scikit-learn",
      "Plotly",
    ],
    verifiedFiles: [
      "app.py",
      "config.py",
      "sql/schema.sql",
      "sql/views.sql",
      "sql/queries.sql",
      "src/sentiment.py",
      "src/recommendation_engine.py",
      "dashboard/",
    ],
    architectureBlocks: [
      {
        layer: "Relational Layer",
        title: "SQL Schema, Views & Queries",
        detail:
          "`sql/` defines normalized analytical schemas and pre-aggregated views consumed via `src/database.py`.",
      },
      {
        layer: "NLP & Recommendations",
        title: "VADER Sentiment + Keywords",
        detail:
          "`src/sentiment.py` and `src/keyword_extraction.py` score review polarity and extract recurring issue themes.",
      },
      {
        layer: "Dashboards",
        title: "6 Multi-Perspective Views",
        detail:
          "Covers executive overview, comparisons, feedback drilldowns, geography, ratings, and temporal trends.",
      },
    ],
    asciiDiagram: `[Raw Feedback] --> [src/preprocessing.py] --> [SQL Schema & Views]
                                                        |
 [6 Plotly Pages] <-- [src/recommendation_engine] <-- [VADER + Keywords]`,
    colSpan: "lg:col-span-4",
  },
  {
    id: "faceverify",
    domainTag: "Two-Stage Biometric & Geometric Vision",
    title: "FaceVerify Geometric Verification",
    repoName: "FaceVerify--Two-Stage-Face-Recognition-Geometric-Verification",
    repoUrl:
      "https://github.com/roysarvesh/FaceVerify--Two-Stage-Face-Recognition-Geometric-Verification",
    category: "vision",
    codeStatus: "verified",
    accent: "indigo",
    tagline:
      "Two-stage identity verifier combining DeepFace embeddings with MediaPipe/MTCNN landmark geometry and a learned verification gate.",
    problemStatement:
      "Single-pass cosine embedding similarity can accept false lookalikes or degraded lighting crops when spatial facial proportions are ignored.",
    solutionSummary:
      "Modular 29-file vision codebase (`app.py`, `build_database.py`, `recognize.py`, `evaluate.py`, `train_classifier.py`, `src/`) separating DeepFace vector extraction (`embedding_engine.py`) from MediaPipe & MTCNN facial geometry checks (`landmark_engine.py`), paired with `learned_gate.py` and archived LBPH baselines.",
    highlightFact: "29 Core Files · DeepFace · MediaPipe · OpenCV",
    stack: [
      "OpenCV",
      "DeepFace",
      "MediaPipe",
      "MTCNN",
      "TensorFlow CPU",
      "Streamlit",
      "Pillow / Pandas",
    ],
    verifiedFiles: [
      "app.py",
      "build_database.py",
      "recognize.py",
      "evaluate.py",
      "train_classifier.py",
      "src/embedding_engine.py",
      "src/landmark_engine.py",
      "src/learned_gate.py",
      "src/verifier.py",
    ],
    architectureBlocks: [
      {
        layer: "Stage 1 — Appearance",
        title: "DeepFace Vector Indexing",
        detail:
          "`build_database.py` and `src/embedding_engine.py` encode enrolled faces into searchable biometric vectors.",
      },
      {
        layer: "Stage 2 — Geometry",
        title: "MediaPipe & MTCNN Landmarks",
        detail:
          "`src/landmark_engine.py` extracts normalized inter-ocular, nose, and jawline ratios for spatial verification.",
      },
      {
        layer: "Fusion Gate",
        title: "Learned Pair Verifier",
        detail:
          "`train_classifier.py` and `src/learned_gate.py` combine appearance distance and landmark geometry before final `verifier.py` decision.",
      },
    ],
    asciiDiagram: `[Input Frame / image_lab.py]
    |-- Stage 1 --> [DeepFace embedding_engine.py] --.
    '-- Stage 2 --> [MediaPipe landmark_engine.py] --> [learned_gate.py] -> [verifier.py]`,
    colSpan: "lg:col-span-6",
  },
];

export const GOOGLE_SKILL_BADGES: GoogleSkillBadgeItem[] = [
  {
    id: "badge-gemini-multimodal",
    title: "Inspect Rich Documents with Gemini Multimodality and Multimodal RAG",
    track: "GenAI & Multimodal RAG",
    accent: "indigo",
  },
  {
    id: "badge-gemini-api",
    title: "Explore Generative AI with the Vertex AI Gemini API",
    track: "Vertex AI & Gemini",
    accent: "indigo",
  },
  {
    id: "badge-gemini-streamlit",
    title: "Develop GenAI Apps with Gemini and Streamlit",
    track: "Applied GenAI UI",
    accent: "indigo",
  },
  {
    id: "badge-prompt-design",
    title: "Prompt Design in Vertex AI",
    track: "Prompt Engineering",
    accent: "indigo",
  },
  {
    id: "badge-imagen-gemini",
    title: "Build Real World AI Applications with Gemini and Imagen",
    track: "Vision + Language AI",
    accent: "indigo",
  },
  {
    id: "badge-vertex-mlops",
    title: "Build and Deploy Machine Learning Solutions on Vertex AI",
    track: "GCP MLOps",
    accent: "emerald",
  },
  {
    id: "badge-bigquery-ml",
    title: "Analyze BigQuery Data and Build ML Models",
    track: "BigQuery Data & ML",
    accent: "emerald",
  },
  {
    id: "badge-dataflow-streaming",
    title: "Build a Data Mesh / Streaming Analytics Pipelines on Google Cloud",
    track: "Data Engineering",
    accent: "emerald",
  },
  {
    id: "badge-cloud-run",
    title: "Build and Deploy Cloud Run Services with IAM & Pub/Sub",
    track: "Cloud Architecture",
    accent: "emerald",
  },
  {
    id: "badge-tf-vision",
    title: "Build Computer Vision Models with TensorFlow on Vertex AI",
    track: "Computer Vision",
    accent: "indigo",
  },
];

export const PORTAL_STATS: ProfilePortalStat[] = [
  {
    id: "portal-google-skills",
    platform: "Google Skills (Cloud Skills Boost)",
    handle: "Sarvesh Kumar Roy",
    tierOrRank: "Diamond League · 27,029 Points",
    primaryMetricLabel: "Verified Skill Badges",
    primaryMetricValue: "43 Badges",
    secondaryMetric: "Member since 2024 · Vertex AI, Gemini RAG, BigQuery ML & Cloud Engineering",
    profileUrl: PROFILE.googleSkillsUrl,
    accent: "indigo",
    highlights: [
      "Diamond League standing with 27,029 verified hands-on lab points",
      "43 completed skill badges across Vertex AI, Gemini Multimodal RAG, BigQuery & Cloud Run",
      "Practical Google Cloud lab execution backing GCP and Firebase engineering skills",
    ],
  },
  {
    id: "portal-google-dev",
    platform: "Google Developer Program",
    handle: "sarveshkumarroy_lingayasviydap",
    tierOrRank: "Premium Tier · Gemini Agent Ready",
    primaryMetricLabel: "Badges & Communities",
    primaryMetricValue: "38 Earned",
    secondaryMetric: "AI/ML Developer Communities, Firebase, Android & Cloud Study Jams",
    profileUrl: PROFILE.googleDevUrl,
    accent: "emerald",
    highlights: [
      "Active Google Developer Premium Tier member with Gemini & Cloud track badges",
      "Covers Firebase authentication/hosting, Gemini APIs, and ML developer tooling",
    ],
  },
  {
    id: "portal-codeforces",
    platform: "Codeforces Competitive Programming",
    handle: "@roysarvesh",
    tierOrRank: "Live API Lookup Supported",
    primaryMetricLabel: "Public Handle",
    primaryMetricValue: "roysarvesh",
    secondaryMetric: "Algorithmic problem solving in C++ / Python (graphs, DP, greedy, data structures)",
    profileUrl: PROFILE.codeforcesUrl,
    accent: "indigo",
    highlights: [
      "Live profile status & rating fetched directly from Codeforces public API when reachable",
      "Applies algorithmic discipline to production latency, batching, and search complexity",
    ],
  },
];

export const CLOUD_CREDENTIALS: CloudCredential[] = [
  {
    id: "cred-oci-ds-genai",
    title: "OCI 2025 Certified Data Science & Generative AI Professional",
    issuer: "Oracle Cloud Infrastructure",
    category: "Google Cloud & AI",
    badge: "Dual Professional Cert",
    dateOrStatus: "2025",
    accent: "indigo",
    highlights: [
      "OCI 2025 Certified Generative AI Professional (LLM fine-tuning, RAG, OCI GenAI deployments)",
      "OCI 2025 Certified Data Science Professional (model lifecycle, pipelines, MLOps)",
    ],
  },
  {
    id: "cred-celonis-alteryx",
    title: "Celonis Process Mining & Alteryx Designer Core Certified",
    issuer: "Celonis Academy & Alteryx SparkED (AICTE)",
    category: "Enterprise & Algorithms",
    badge: "Process & ETL",
    dateOrStatus: "2024 – 2025",
    accent: "emerald",
    highlights: [
      "AICTE Virtual Internships in Celonis Process Mining & Alteryx Data Automation",
      "Enterprise event-log conformance, bottleneck discovery, and automated ETL prep",
    ],
  },
  {
    id: "cred-hackerrank-sql",
    title: "5-Star SQL Badge & SQL (Advanced) Certification",
    issuer: "HackerRank",
    category: "Enterprise & Algorithms",
    badge: "SQL (Advanced)",
    dateOrStatus: "Verified",
    accent: "emerald",
    verifyUrl: PROFILE.hackerrankUrl,
    highlights: [
      "5-Star SQL rating with window functions, CTEs, query optimization, and analytical aggregations",
      "Applied across PostgreSQL (EstateMind), SQLite (SolvoGrid/TransitSplit), and SQL views (SentinelIQ)",
    ],
  },
  {
    id: "cred-google-cloud-skills",
    title: "Google Cloud Diamond League — 43 Verified Lab Badges",
    issuer: "Google Cloud Skills Boost",
    category: "Google Cloud & AI",
    badge: "27,029 Points",
    dateOrStatus: "Member since 2024",
    accent: "indigo",
    verifyUrl: PROFILE.googleSkillsUrl,
    highlights: [
      "Multimodal Gemini RAG, Vertex AI MLOps, BigQuery ML, Cloud Run & Dataflow labs",
    ],
  },
  {
    id: "cred-google-dev-program",
    title: "Google Developer Program — 38 Earned Badges",
    issuer: "Google Developers",
    category: "Google Developer",
    badge: "Premium Tier",
    dateOrStatus: "Active Profile",
    accent: "emerald",
    verifyUrl: PROFILE.googleDevUrl,
    highlights: [
      "Verified badges spanning Firebase integration, Gemini API tooling, and Google Cloud communities",
    ],
  },
];

export const EXCLUDED_REPO_NAMES = new Set<string>(["sarvesh-portfolio"]);

export const REPO_AUDIT_METADATA: Record<
  string,
  { codeStatus: RepoCodeStatus; verifiedDescription: string }
> = {
  solvogrid: {
    codeStatus: "verified",
    verifiedDescription:
      "Clean-architecture FastAPI RAG + knowledge-approval API (ChromaDB, bge embeddings, Ollama, SQLite pending queue) paired with Node.js HTTP image-triage server.",
  },
  "estatemind-ai-smart-real-estate-insight-platform": {
    codeStatus: "verified",
    verifiedDescription:
      "FastAPI + PostgreSQL + Alembic + scikit-learn 1.7.1 + Prophet forecasting backend paired with a 6-page React 19 + Recharts 3 dashboard.",
  },
  transitsplit: {
    codeStatus: "verified",
    verifiedDescription:
      "Flask + Stripe holds/webhooks + Splitwise OAuth app with `/api/agents/parse-split`, `/plan-settlement`, and `/nudge` routes.",
  },
  "a-multi-agent-trading-simulation-using-reinforcement-learning": {
    codeStatus: "verified",
    verifiedDescription:
      "PyTorch + Gymnasium + Stable-Baselines3 PPO + PettingZoo multi-agent simulator with LSTM forecasting, RiskEngine, backtester, and 8-page Streamlit app.",
  },
  "sentineliq-ai-powered-customer-intelligence-engine": {
    codeStatus: "verified",
    verifiedDescription:
      "6-page Streamlit + SQLAlchemy + SQL views customer intelligence suite using NLTK/VADER sentiment scoring, keyword extraction, and Plotly charts.",
  },
  "faceverify--two-stage-face-recognition-geometric-verification": {
    codeStatus: "verified",
    verifiedDescription:
      "Two-stage facial identity pipeline combining DeepFace embeddings with MediaPipe/MTCNN landmark geometry and a learned gate verifier.",
  },
  "churniq-customer-retention-analytics-platform": {
    codeStatus: "verified",
    verifiedDescription:
      "Multi-page Streamlit + SQLAlchemy + Plotly retention platform covering overview, customer, churn, revenue, SQL analysis, and insights modules.",
  },
  "ai-driven-biodiversity-monitoring-and-species-classification-system-": {
    codeStatus: "verified",
    verifiedDescription:
      "Streamlit + TensorFlow/Keras MobileNetV2 wildlife species classifier (`app.py`) with confidence breakdown and dataset exploration.",
  },
  "visionx-real-time-multi-object": {
    codeStatus: "prototype",
    verifiedDescription:
      "Ultralytics YOLO11 training, evaluation, prediction, and OpenCV webcam scripts (`train.py`, `predict.py`, `evaluate.py`, `webcam.py`) on coco128.",
  },
  "speech-to-image-live-conversion-using-deep-learning": {
    codeStatus: "prototype",
    verifiedDescription:
      "Streamlit + PyTorch/Diffusers/Transformers + sounddevice + librosa pipeline translating spoken prompts into sentiment-guided generated images.",
  },
  audioinsight: {
    codeStatus: "prototype",
    verifiedDescription:
      "Single-script Python audio pipeline (`Audio_Insight.py`) pairing OpenAI Whisper transcription with downstream search lookup.",
  },
  intelliallergen: {
    codeStatus: "prototype",
    verifiedDescription:
      "Random Forest allergen prediction model (`.pkl`) exposed through Flask API and Streamlit UI scripts under `Scripts/`.",
  },
  "secure-data-hiding-in-images-using-steganography": {
    codeStatus: "prototype",
    verifiedDescription:
      "Streamlit PNG/LSB image steganography tool (`Steganography.py`) encoding and decoding hidden payloads with key checks.",
  },
  "gender-and-age-prediction": {
    codeStatus: "prototype",
    verifiedDescription:
      "OpenCV DNN Caffe model inference (`app.py`, `detect.py`) estimating face age brackets and gender in Streamlit.",
  },
  "driver-drowsiness-detection-system": {
    codeStatus: "prototype",
    verifiedDescription:
      "OpenCV + dlib 68-landmark eye aspect ratio fatigue detector (`de.py`) triggering audio alerts.",
  },
  "complete-opencv-with-projects": {
    codeStatus: "prototype",
    verifiedDescription:
      "71 modular Python OpenCV scripts organized across `In Depth/` fundamentals and practical computer vision `Projects/`.",
  },
  "sms-spam-detection-system-using-nlp": {
    codeStatus: "prototype",
    verifiedDescription:
      "Streamlit + scikit-learn + NLTK TF-IDF SMS spam classifier (`app.py`) backed by serialized `model.pkl`.",
  },
  "task-scheduler": {
    codeStatus: "prototype",
    verifiedDescription:
      "Core PHP task reminder scheduler (`index.php`, `functions.php`, `cron.php`, `setup_cron.sh`) using JSON storage and UNIX cron.",
  },
  "agentic-ai-for-sellers": {
    codeStatus: "scaffold",
    verifiedDescription:
      "Public placeholder repository currently initialized with 0 committed source files.",
  },
  "health-wellness-marketplace": {
    codeStatus: "scaffold",
    verifiedDescription:
      "Public repository currently containing only a LICENSE scaffold (no application source committed).",
  },
  "sahara---ai-mental-wellness-ally": {
    codeStatus: "docs-only",
    verifiedDescription:
      "Public concept repository currently containing README.md documentation without committed source code.",
  },
  "ecc-secured-challenge-response-protocol-for-keyless-vehicle-access-": {
    codeStatus: "docs-only",
    verifiedDescription:
      "Public repository containing README.md, LICENSE, and protocol archive (`EEC.zip`) without unpacked source modules.",
  },
  roysarvesh: {
    codeStatus: "docs-only",
    verifiedDescription:
      "GitHub profile README documenting B.Tech CSE 2025 background, internships, certifications, and tech stack.",
  },
};

export const FALLBACK_REPOS: RepoItem[] = [
  {
    id: 1,
    name: "SolvoGrid",
    htmlUrl: "https://github.com/roysarvesh/SolvoGrid",
    description: REPO_AUDIT_METADATA.solvogrid.verifiedDescription,
    language: "Python",
    topics: ["fastapi", "chromadb", "ollama", "rag", "nodejs"],
    stars: 0,
    updatedAt: "2026-07-01T00:00:00Z",
    isFeatured: true,
    codeStatus: "verified",
  },
  {
    id: 2,
    name: "EstateMind-AI-Smart-Real-Estate-Insight-Platform",
    htmlUrl:
      "https://github.com/roysarvesh/EstateMind-AI-Smart-Real-Estate-Insight-Platform",
    description:
      REPO_AUDIT_METADATA["estatemind-ai-smart-real-estate-insight-platform"]
        .verifiedDescription,
    language: "Python",
    topics: ["fastapi", "prophet", "postgresql", "alembic", "react"],
    stars: 0,
    updatedAt: "2026-06-15T00:00:00Z",
    homepageUrl:
      "https://estate-mind-ai-smart-real-estate-insight-platform-oqtyhlga4.vercel.app/",
    isFeatured: true,
    codeStatus: "verified",
  },
  {
    id: 3,
    name: "TransitSplit",
    htmlUrl: "https://github.com/roysarvesh/TransitSplit",
    description: REPO_AUDIT_METADATA.transitsplit.verifiedDescription,
    language: "Python",
    topics: ["flask", "stripe", "splitwise", "agentic-ai", "sqlite"],
    stars: 0,
    updatedAt: "2026-05-28T00:00:00Z",
    homepageUrl: "https://transitsplit.onrender.com",
    isFeatured: true,
    codeStatus: "verified",
  },
  {
    id: 4,
    name: "A-Multi-Agent-Trading-Simulation-using-Reinforcement-Learning",
    htmlUrl:
      "https://github.com/roysarvesh/A-Multi-Agent-Trading-Simulation-using-Reinforcement-Learning",
    description:
      REPO_AUDIT_METADATA[
        "a-multi-agent-trading-simulation-using-reinforcement-learning"
      ].verifiedDescription,
    language: "Python",
    topics: ["pytorch", "pettingzoo", "ppo", "lstm", "streamlit"],
    stars: 0,
    updatedAt: "2026-05-10T00:00:00Z",
    homepageUrl:
      "https://a-multi-agent-trading-simulation-using-reinforcement-learning.streamlit.app/",
    isFeatured: true,
    codeStatus: "verified",
  },
  {
    id: 5,
    name: "SentinelIQ-AI-Powered-Customer-Intelligence-Engine",
    htmlUrl:
      "https://github.com/roysarvesh/SentinelIQ-AI-Powered-Customer-Intelligence-Engine",
    description:
      REPO_AUDIT_METADATA["sentineliq-ai-powered-customer-intelligence-engine"]
        .verifiedDescription,
    language: "Python",
    topics: ["streamlit", "sqlalchemy", "vader", "nlp", "plotly"],
    stars: 0,
    updatedAt: "2026-04-22T00:00:00Z",
    isFeatured: true,
    codeStatus: "verified",
  },
  {
    id: 6,
    name: "FaceVerify--Two-Stage-Face-Recognition-Geometric-Verification",
    htmlUrl:
      "https://github.com/roysarvesh/FaceVerify--Two-Stage-Face-Recognition-Geometric-Verification",
    description:
      REPO_AUDIT_METADATA[
        "faceverify--two-stage-face-recognition-geometric-verification"
      ].verifiedDescription,
    language: "Python",
    topics: ["opencv", "deepface", "mediapipe", "mtcnn", "biometrics"],
    stars: 0,
    updatedAt: "2026-04-08T00:00:00Z",
    isFeatured: true,
    codeStatus: "verified",
  },
  {
    id: 7,
    name: "ChurnIQ-Customer-Retention-Analytics-Platform",
    htmlUrl:
      "https://github.com/roysarvesh/ChurnIQ-Customer-Retention-Analytics-Platform",
    description:
      REPO_AUDIT_METADATA["churniq-customer-retention-analytics-platform"]
        .verifiedDescription,
    language: "Python",
    topics: ["streamlit", "sqlalchemy", "plotly", "retention", "analytics"],
    stars: 0,
    updatedAt: "2026-03-20T00:00:00Z",
    codeStatus: "verified",
  },
  {
    id: 8,
    name: "AI-Driven-Biodiversity-Monitoring-and-Species-Classification-System-",
    htmlUrl:
      "https://github.com/roysarvesh/AI-Driven-Biodiversity-Monitoring-and-Species-Classification-System-",
    description:
      REPO_AUDIT_METADATA[
        "ai-driven-biodiversity-monitoring-and-species-classification-system-"
      ].verifiedDescription,
    language: "Python",
    topics: ["mobilenetv2", "tensorflow", "keras", "streamlit", "vision"],
    stars: 0,
    updatedAt: "2026-03-10T00:00:00Z",
    codeStatus: "verified",
  },
  {
    id: 9,
    name: "VisionX-Real-Time-Multi-Object",
    htmlUrl: "https://github.com/roysarvesh/VisionX-Real-Time-Multi-Object",
    description:
      REPO_AUDIT_METADATA["visionx-real-time-multi-object"].verifiedDescription,
    language: "Python",
    topics: ["yolo11", "ultralytics", "opencv", "coco128"],
    stars: 0,
    updatedAt: "2026-02-26T00:00:00Z",
    codeStatus: "prototype",
  },
  {
    id: 10,
    name: "Speech-to-Image-Live-Conversion-using-Deep-Learning",
    htmlUrl:
      "https://github.com/roysarvesh/Speech-to-Image-Live-Conversion-using-Deep-Learning",
    description:
      REPO_AUDIT_METADATA["speech-to-image-live-conversion-using-deep-learning"]
        .verifiedDescription,
    language: "Python",
    topics: ["diffusers", "pytorch", "librosa", "transformers", "streamlit"],
    stars: 0,
    updatedAt: "2026-02-12T00:00:00Z",
    codeStatus: "prototype",
  },
  {
    id: 11,
    name: "AudioInsight",
    htmlUrl: "https://github.com/roysarvesh/AudioInsight",
    description: REPO_AUDIT_METADATA.audioinsight.verifiedDescription,
    language: "Python",
    topics: ["whisper", "speech-to-text", "python"],
    stars: 0,
    updatedAt: "2026-01-24T00:00:00Z",
    codeStatus: "prototype",
  },
  {
    id: 12,
    name: "IntelliAllergen",
    htmlUrl: "https://github.com/roysarvesh/IntelliAllergen",
    description: REPO_AUDIT_METADATA.intelliallergen.verifiedDescription,
    language: "Python",
    topics: ["scikit-learn", "random-forest", "flask", "streamlit"],
    stars: 0,
    updatedAt: "2026-01-10T00:00:00Z",
    codeStatus: "prototype",
  },
  {
    id: 13,
    name: "Complete-OpenCV-with-Projects",
    htmlUrl: "https://github.com/roysarvesh/Complete-OpenCV-with-Projects",
    description:
      REPO_AUDIT_METADATA["complete-opencv-with-projects"].verifiedDescription,
    language: "Python",
    topics: ["opencv", "computer-vision", "python"],
    stars: 0,
    updatedAt: "2025-12-18T00:00:00Z",
    codeStatus: "prototype",
  },
  {
    id: 14,
    name: "SMS-Spam-Detection-System-Using-NLP",
    htmlUrl:
      "https://github.com/roysarvesh/SMS-Spam-Detection-System-Using-NLP",
    description:
      REPO_AUDIT_METADATA["sms-spam-detection-system-using-nlp"]
        .verifiedDescription,
    language: "Python",
    topics: ["nlp", "nltk", "tfidf", "streamlit"],
    stars: 0,
    updatedAt: "2025-12-02T00:00:00Z",
    codeStatus: "prototype",
  },
  {
    id: 15,
    name: "Driver-Drowsiness-Detection-System",
    htmlUrl: "https://github.com/roysarvesh/Driver-Drowsiness-Detection-System",
    description:
      REPO_AUDIT_METADATA["driver-drowsiness-detection-system"]
        .verifiedDescription,
    language: "Python",
    topics: ["opencv", "dlib", "facial-landmarks", "safety"],
    stars: 0,
    updatedAt: "2025-11-18T00:00:00Z",
    codeStatus: "prototype",
  },
  {
    id: 16,
    name: "Gender-And-Age-Prediction",
    htmlUrl: "https://github.com/roysarvesh/Gender-And-Age-Prediction",
    description:
      REPO_AUDIT_METADATA["gender-and-age-prediction"].verifiedDescription,
    language: "Python",
    topics: ["opencv", "caffe", "streamlit"],
    stars: 0,
    updatedAt: "2025-11-04T00:00:00Z",
    codeStatus: "prototype",
  },
  {
    id: 17,
    name: "Secure-Data-Hiding-in-Images-Using-Steganography",
    htmlUrl:
      "https://github.com/roysarvesh/Secure-Data-Hiding-in-Images-Using-Steganography",
    description:
      REPO_AUDIT_METADATA["secure-data-hiding-in-images-using-steganography"]
        .verifiedDescription,
    language: "Python",
    topics: ["steganography", "lsb", "streamlit", "security"],
    stars: 0,
    updatedAt: "2025-10-20T00:00:00Z",
    codeStatus: "prototype",
  },
  {
    id: 18,
    name: "Task-Scheduler",
    htmlUrl: "https://github.com/roysarvesh/Task-Scheduler",
    description: REPO_AUDIT_METADATA["task-scheduler"].verifiedDescription,
    language: "PHP",
    topics: ["php", "cron", "scheduler"],
    stars: 0,
    updatedAt: "2025-10-05T00:00:00Z",
    codeStatus: "prototype",
  },
  {
    id: 19,
    name: "Customer-Segmentation-Using-K-Means-Clustering",
    htmlUrl:
      "https://github.com/roysarvesh/Customer-Segmentation-Using-K-Means-Clustering",
    description:
      "Exploratory unsupervised K-Means clustering analysis segmenting mall consumer spending behavior.",
    language: "Jupyter Notebook",
    topics: ["k-means", "clustering", "scikit-learn"],
    stars: 0,
    updatedAt: "2025-09-22T00:00:00Z",
    codeStatus: "prototype",
  },
  {
    id: 20,
    name: "Advanced-Weather-App",
    htmlUrl: "https://github.com/roysarvesh/Advanced-Weather-App",
    description:
      "Interactive weather web application consuming meteorological forecasts and condition visualizations.",
    language: "JavaScript",
    topics: ["javascript", "weather-api", "frontend"],
    stars: 0,
    updatedAt: "2025-09-10T00:00:00Z",
    codeStatus: "prototype",
  },
  {
    id: 21,
    name: "1M1B-Job-Simulation-In-colloboration-with-IBM-SkillsBuild",
    htmlUrl:
      "https://github.com/roysarvesh/1M1B-Job-Simulation-In-colloboration-with-IBM-SkillsBuild",
    description:
      "Sustainability analytics & green skills project artifacts completed for the 1M1B + OPPO India + IBM SkillsBuild program.",
    language: "Jupyter Notebook",
    topics: ["ibm-skillsbuild", "1m1b", "sustainability", "analytics"],
    stars: 0,
    updatedAt: "2025-08-29T00:00:00Z",
    codeStatus: "docs-only",
  },
  {
    id: 22,
    name: "Financial-Data-AnalysisUsing-PowerBI",
    htmlUrl:
      "https://github.com/roysarvesh/Financial-Data-AnalysisUsing-PowerBI",
    description:
      "Power BI financial performance dashboard workbook and variance reporting artifacts.",
    language: null,
    topics: ["power-bi", "financial-analytics", "bi"],
    stars: 0,
    updatedAt: "2025-08-14T00:00:00Z",
    codeStatus: "docs-only",
  },
  {
    id: 23,
    name: "S-P-500-Stock-Performance-Analytics-Dashboard-using-Power-BI",
    htmlUrl:
      "https://github.com/roysarvesh/S-P-500-Stock-Performance-Analytics-Dashboard-using-Power-BI",
    description:
      "Power BI equity market performance dashboard analyzing sector returns and volume metrics.",
    language: null,
    topics: ["power-bi", "sp500", "equity-analytics"],
    stars: 0,
    updatedAt: "2025-07-30T00:00:00Z",
    codeStatus: "docs-only",
  },
  {
    id: 24,
    name: "STUDENT-RESULT-ANALYSIS--USING-POWERBI",
    htmlUrl:
      "https://github.com/roysarvesh/STUDENT-RESULT-ANALYSIS--USING-POWERBI",
    description:
      "Power BI academic performance analytics workbook tracking cohorts and pass rates.",
    language: null,
    topics: ["power-bi", "education-analytics"],
    stars: 0,
    updatedAt: "2025-07-12T00:00:00Z",
    codeStatus: "docs-only",
  },
  {
    id: 25,
    name: "Football-Analysis",
    htmlUrl: "https://github.com/roysarvesh/Football-Analysis",
    description:
      "Exploratory match and player performance statistics analysis notebooks.",
    language: "Jupyter Notebook",
    topics: ["data-analytics", "pandas", "sports-analytics"],
    stars: 0,
    updatedAt: "2025-06-25T00:00:00Z",
    codeStatus: "prototype",
  },
  {
    id: 26,
    name: "ICC-Tournament-Analysis",
    htmlUrl: "https://github.com/roysarvesh/ICC-Tournament-Analysis",
    description:
      "ICC cricket tournament statistical exploration notebooks and visualizations.",
    language: "Jupyter Notebook",
    topics: ["data-analytics", "cricket", "pandas"],
    stars: 0,
    updatedAt: "2025-06-11T00:00:00Z",
    codeStatus: "prototype",
  },
  {
    id: 27,
    name: "Monthly-Rainfall-Analysis",
    htmlUrl: "https://github.com/roysarvesh/Monthly-Rainfall-Analysis",
    description:
      "Seasonal meteorological precipitation trend analysis and visualization scripts.",
    language: "Jupyter Notebook",
    topics: ["time-series", "weather", "analytics"],
    stars: 0,
    updatedAt: "2025-05-20T00:00:00Z",
    codeStatus: "prototype",
  },
  {
    id: 28,
    name: "Weather-Data-Analysis",
    htmlUrl: "https://github.com/roysarvesh/Weather-Data-Analysis",
    description:
      "Exploratory meteorological cleaning and correlation analysis across temperature readings.",
    language: "Jupyter Notebook",
    topics: ["eda", "weather", "python"],
    stars: 0,
    updatedAt: "2025-05-08T00:00:00Z",
    codeStatus: "prototype",
  },
  {
    id: 29,
    name: "ECC-SECURED-CHALLENGE-RESPONSE-PROTOCOL-FOR-KEYLESS-VEHICLE-ACCESS-",
    htmlUrl:
      "https://github.com/roysarvesh/ECC-SECURED-CHALLENGE-RESPONSE-PROTOCOL-FOR-KEYLESS-VEHICLE-ACCESS-",
    description:
      REPO_AUDIT_METADATA[
        "ecc-secured-challenge-response-protocol-for-keyless-vehicle-access-"
      ].verifiedDescription,
    language: null,
    topics: ["ecc", "cryptography", "protocol-archive"],
    stars: 0,
    updatedAt: "2025-04-16T00:00:00Z",
    codeStatus: "docs-only",
  },
  {
    id: 30,
    name: "Sahara---AI-Mental-Wellness-Ally",
    htmlUrl: "https://github.com/roysarvesh/Sahara---AI-Mental-Wellness-Ally",
    description:
      REPO_AUDIT_METADATA["sahara---ai-mental-wellness-ally"]
        .verifiedDescription,
    language: null,
    topics: ["docs-only", "wellness-concept"],
    stars: 0,
    updatedAt: "2025-03-30T00:00:00Z",
    codeStatus: "docs-only",
  },
  {
    id: 31,
    name: "Health-Wellness-Marketplace",
    htmlUrl: "https://github.com/roysarvesh/Health-Wellness-Marketplace",
    description:
      REPO_AUDIT_METADATA["health-wellness-marketplace"].verifiedDescription,
    language: null,
    topics: ["scaffold"],
    stars: 0,
    updatedAt: "2025-03-14T00:00:00Z",
    codeStatus: "scaffold",
  },
  {
    id: 32,
    name: "Agentic-Ai-for-sellers",
    htmlUrl: "https://github.com/roysarvesh/Agentic-Ai-for-sellers",
    description:
      REPO_AUDIT_METADATA["agentic-ai-for-sellers"].verifiedDescription,
    language: null,
    topics: ["scaffold"],
    stars: 0,
    updatedAt: "2025-02-28T00:00:00Z",
    codeStatus: "scaffold",
  },
];
