import projectsPayload from "./projects.generated.json";
import type {
  CapabilityGroup,
  CredentialItem,
  ExperienceItem,
  GeneratedProject,
} from "../types/portfolio";

export const PROFILE = {
  name: "Sarvesh Kumar Roy",
  currentRole: "Junior AI/ML Engineer",
  currentCompany: "ThirdEye AI",
  parentCompany: "A JBM Group Company",
  roleSince: "October 2026",
  valueStatement:
    "Engineering production Agentic AI workflows, enterprise process & data pipelines, and computer vision software—from model orchestration to clean web interfaces.",
  location: "Faridabad, India",
  email: "sarveshkumarroy007@gmail.com",
  github: "https://github.com/roysarvesh",
  linkedin: "https://www.linkedin.com/in/sarveshkumarroy/",
  googleSkillsUrl:
    "https://www.skills.google/public_profiles/71184704-f99d-4cda-8cc3-6702b5f6c405",
  googleDevUrl: "https://me.developers.google.com/u/sarveshkumarroy_lingayasviydap",
  codeforcesUrl: "https://codeforces.com/profile/roysarvesh",
  hackerrankUrl: "https://www.hackerrank.com/sarveshkumarroy2",
};

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    id: "cap-agentic",
    title: "Agentic AI & GenAI",
    summary:
      "Stateful multi-agent orchestration, tool protocols, and confidence-gated retrieval pipelines.",
    accent: "indigo",
    items: [
      { name: "Agentic AI & GenAI", context: "Autonomous tool-use & human approval loops" },
      { name: "LangChain & LangGraph", context: "Multi-step reasoning & stateful agent graphs" },
      { name: "Model Context Protocol (MCP)", context: "Structured tool & context integration" },
      { name: "RAG & Vector Stores", context: "ChromaDB, bge embeddings & Ollama runtimes" },
    ],
  },
  {
    id: "cap-data",
    title: "Data Engineering, Process Mining & Cloud",
    summary:
      "Operational event-log analytics, automated ETL workflows, and cloud-backed data schemas.",
    accent: "emerald",
    items: [
      { name: "Celonis & Alteryx", context: "Process mining conformance & automated ETL" },
      { name: "GCP & Google Firebase", context: "Vertex AI, BigQuery & app infrastructure" },
      { name: "Data Engineering", context: "PostgreSQL, SQLAlchemy 2, Alembic & SQL views" },
      { name: "Data Analytics", context: "Forecasting, retention telemetry & Power BI" },
    ],
  },
  {
    id: "cap-vision",
    title: "AI/ML, Computer Vision & Software",
    summary:
      "End-to-end model inference, geometric vision verification, and responsive React frontends.",
    accent: "indigo",
    items: [
      { name: "OpenCV & Computer Vision", context: "DeepFace, MediaPipe, MTCNN & YOLO11" },
      { name: "Deep Learning & Machine Learning", context: "PyTorch, TensorFlow, Scikit-learn & Prophet" },
      { name: "AI/ML Software Engineering", context: "FastAPI, Flask & pytest-verified services" },
      { name: "React & TypeScript", context: "Interactive dashboards & accessible UI systems" },
    ],
  },
];

export const PROJECTS_GENERATED_AT = projectsPayload.generatedAt;
export const PROJECTS: GeneratedProject[] = projectsPayload.projects as GeneratedProject[];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "exp-thirdeye",
    role: "Junior AI/ML Engineer",
    organization: "ThirdEye AI (A JBM Group Company)",
    period: "October 2026 – Present",
    location: "India · Full-Time",
    isCurrent: true,
    summary:
      "Developing applied AI/ML software, multi-agent RAG workflows, and computer vision pipelines across industrial and enterprise systems.",
  },
  {
    id: "exp-celonis-alteryx",
    role: "Process Mining & Data Automation Internships",
    organization: "Celonis & Alteryx SparkED (AICTE)",
    period: "2024 – 2025",
    location: "Remote · Certified Cohort",
    summary:
      "Analyzed operational event logs in Celonis and built repeatable ETL preparation workflows in Alteryx Designer.",
  },
  {
    id: "exp-applied-internships",
    role: "AI/ML, Sustainability Data & Python Programs",
    organization: "Infosys Springboard · 1M1B (OPPO India) · Slash Mark IT",
    period: "2024 – 2025",
    location: "Remote · Technical Internships",
    summary:
      "Delivered Python data pipelines, ML prototypes, and sustainability analytics alongside B.Tech CSE (2025) studies.",
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: "cred-google-skills",
    title: "Google Cloud Skills Boost",
    issuer: "Diamond League · 27,029 Points",
    detail: "43 Verified Skill Badges (Vertex AI, Gemini RAG, BigQuery ML)",
    url: PROFILE.googleSkillsUrl,
  },
  {
    id: "cred-google-dev",
    title: "Google Developer Program",
    issuer: "Premium Tier",
    detail: "38 Earned Badges across Firebase, Gemini & Cloud tracks",
    url: PROFILE.googleDevUrl,
  },
  {
    id: "cred-oci",
    title: "OCI 2025 Certified Professional",
    issuer: "Oracle Cloud Infrastructure",
    detail: "Generative AI Professional & Data Science Professional",
  },
  {
    id: "cred-hackerrank",
    title: "5-Star SQL & SQL (Advanced)",
    issuer: "HackerRank",
    detail: "Window functions, CTEs & analytical SQL optimization",
    url: PROFILE.hackerrankUrl,
  },
  {
    id: "cred-codeforces",
    title: "Competitive Programming",
    issuer: "Codeforces (@roysarvesh)",
    detail: "Algorithmic problem solving in C++ & Python",
    url: PROFILE.codeforcesUrl,
  },
];
