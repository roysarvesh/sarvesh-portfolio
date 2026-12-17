export type ThemeMode = "light" | "dark";

export type ProjectCategory = "all" | "agentic" | "data" | "vision";

export type RepoCodeStatus = "verified" | "prototype" | "docs-only" | "scaffold";

export interface GeneratedProject {
  id: string;
  title: string;
  repoName: string;
  repoUrl: string;
  liveUrl?: string;
  domainTag: string;
  category: Exclude<ProjectCategory, "all">;
  codeStatus: RepoCodeStatus;
  featured: boolean;
  tagline: string;
  language: string | null;
  stack: string[];
  verifiedFiles: string[];
  verifiedEndpoints?: string[];
  problemStatement?: string;
  solutionSummary?: string;
  asciiDiagram?: string;
  updatedAt: string;
}

export interface CapabilityGroup {
  id: string;
  title: string;
  summary: string;
  accent: "indigo" | "emerald";
  items: { name: string; context: string }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  isCurrent?: boolean;
  summary: string;
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  detail: string;
  url?: string;
}
