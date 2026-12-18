import projectsPayload from "./projects.generated.json";
import type {
  CapabilityCard,
  GeneratedProject,
  MilestoneRow,
  OrganizationCell,
} from "../types/portfolio";

export const PROFILE = {
  name: "Sarvesh Kumar Roy",
  monogram: "SKR",
  currentRole: "Junior AI/ML Engineer",
  currentCompany: "ThirdEye AI",
  parentCompany: "A JBM Group Company",
  roleSince: "October 2026",
  eyebrow: "JUNIOR AI/ML ENGINEER · THIRDEYE AI (A JBM GROUP COMPANY)",
  location: "FARIDABAD, IN",
  portraitPath: "./sarvesh-portrait.png",
  email: "sarveshkumarroy007@gmail.com",
  github: "https://github.com/roysarvesh",
  linkedin: "https://www.linkedin.com/in/sarveshkumarroy/",
  googleSkillsUrl:
    "https://www.skills.google/public_profiles/71184704-f99d-4cda-8cc3-6702b5f6c405",
  googleDevUrl: "https://me.developers.google.com/u/sarveshkumarroy_lingayasviydap",
  codeforcesUrl: "https://codeforces.com/profile/roysarvesh",
  hackerrankUrl: "https://www.hackerrank.com/sarveshkumarroy2",
};

export const ORGANIZATIONS_GRID: OrganizationCell[] = [
  { id: "org-thirdeye", name: "ThirdEye AI", roleOrContext: "Junior AI/ML Engineer · Oct 2026", accent: "indigo" },
  { id: "org-jbm", name: "JBM Group", roleOrContext: "Parent Enterprise", accent: "indigo" },
  { id: "org-celonis", name: "Celonis", roleOrContext: "Process Mining Intern", accent: "emerald" },
  { id: "org-alteryx", name: "Alteryx", roleOrContext: "SparkED ETL Intern", accent: "emerald" },
  { id: "org-gcp", name: "Google Cloud", roleOrContext: "Diamond · 43 Badges", accent: "indigo" },
  { id: "org-gdev", name: "Google Dev", roleOrContext: "Premium · 38 Badges", accent: "emerald" },
  { id: "org-oci", name: "Oracle Cloud", roleOrContext: "OCI 2025 GenAI & DS", accent: "indigo" },
  { id: "org-infosys", name: "Infosys", roleOrContext: "Springboard Intern", accent: "indigo" },
  { id: "org-oppo", name: "OPPO · 1M1B", roleOrContext: "Sustainability Intern", accent: "emerald" },
  { id: "org-ibm", name: "IBM SkillsBuild", roleOrContext: "Job Simulation", accent: "indigo" },
  { id: "org-hackerrank", name: "HackerRank", roleOrContext: "5-Star SQL", accent: "emerald" },
  { id: "org-codeforces", name: "Codeforces", roleOrContext: "@roysarvesh", accent: "indigo" },
];

export const CAPABILITY_CARDS: CapabilityCard[] = [
  {
    id: "cup-agentic",
    title: "Agentic AI & MCP",
    subtitle: "Multi-agent orchestration, RAG & tool protocols",
    accent: "indigo",
    previewLabel: "LangGraph · MCP · ChromaDB",
    hoverPills: ["Agentic AI", "GenAI", "LangChain", "LangGraph", "MCP", "ChromaDB"],
  },
  {
    id: "cup-data",
    title: "Data & Process Mining",
    subtitle: "Operational event logs, ETL & cloud schemas",
    accent: "emerald",
    previewLabel: "Celonis · Alteryx · GCP",
    hoverPills: ["Celonis", "Alteryx", "GCP", "Google Firebase", "Data Analytics", "Data Engineering"],
  },
  {
    id: "cup-vision",
    title: "Vision & Full-Stack ML",
    subtitle: "Geometric OpenCV pipelines & production web UI",
    accent: "indigo",
    previewLabel: "OpenCV · PyTorch · React",
    hoverPills: ["OpenCV", "Deep Learning", "Machine Learning", "AI/ML Software Eng", "React", "FastAPI"],
  },
];

export const ALSO_GOOD_AT_PILLS: string[] = [
  "Python",
  "FastAPI",
  "Flask",
  "TypeScript",
  "PostgreSQL",
  "SQLAlchemy 2",
  "Alembic",
  "PyTorch",
  "TensorFlow",
  "Prophet",
  "DeepFace",
  "MediaPipe",
  "YOLO11",
  "Ollama",
  "Power BI",
  "Docker",
];

export const MILESTONE_KEY_VALUES = [
  { label: "CURRENT ROLE", value: "Junior AI/ML Engineer" },
  { label: "ORGANIZATION", value: "ThirdEye AI (JBM)" },
  { label: "GOOGLE SKILLS", value: "43 Badges · Diamond" },
  { label: "OPEN SOURCE", value: "33 Public Repos" },
];

export const CAREER_MILESTONES: MilestoneRow[] = [
  {
    id: "ms-thirdeye",
    year: "Oct 2026",
    title: "ThirdEye AI (A JBM Group Company)",
    organization: "Junior AI/ML Engineer",
    summary:
      "Engineering production Agentic AI workflows, RAG pipelines, and OpenCV vision systems for industrial and enterprise applications.",
    pills: ["Agentic AI", "GenAI", "LangGraph", "MCP", "OpenCV", "FastAPI", "GCP"],
  },
  {
    id: "ms-process",
    year: "2024 – 2025",
    title: "Process Mining & Data Automation",
    organization: "Celonis & Alteryx SparkED (AICTE)",
    summary:
      "Completed structured process conformance analysis in Celonis and repeatable ETL data preparation workflows in Alteryx Designer.",
    pills: ["Celonis", "Alteryx", "Data Engineering", "Data Analytics", "SQL", "Power BI"],
  },
  {
    id: "ms-cloud",
    year: "2025",
    title: "Google Cloud Diamond & OCI Dual Pro",
    organization: "43 Google Skill Badges · 38 Dev Badges · OCI 2025",
    summary:
      "Earned Diamond League (27,029 pts) on Google Cloud Skills Boost alongside Oracle Cloud 2025 Generative AI and Data Science Professional certifications.",
    pills: ["Vertex AI", "Gemini RAG", "BigQuery ML", "Firebase", "OCI GenAI", "5-Star SQL"],
    verifyUrl: PROFILE.googleSkillsUrl,
    verifyLabel: "See Google Skills ↗",
  },
  {
    id: "ms-internships",
    year: "2024 – 2025",
    title: "Applied ML & Sustainability Programs",
    organization: "Infosys Springboard · OPPO India (1M1B) · Slash Mark IT",
    summary:
      "Built applied Python, ML classification, and sustainability analytics projects alongside B.Tech CSE (2025) studies in Faridabad.",
    pills: ["Python", "Scikit-learn", "PyTorch", "React", "Streamlit", "GitHub Actions"],
  },
];

export const PROJECTS: GeneratedProject[] = projectsPayload.projects as GeneratedProject[];
