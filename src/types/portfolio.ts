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

export interface OrganizationCell {
  id: string;
  name: string;
  roleOrContext: string;
  accent: "indigo" | "emerald";
}

export interface CapabilityCard {
  id: string;
  title: string;
  subtitle: string;
  accent: "indigo" | "emerald";
  previewLabel: string;
  hoverPills: string[];
}

export interface MilestoneRow {
  id: string;
  year: string;
  title: string;
  organization: string;
  summary: string;
  pills: string[];
  verifyUrl?: string;
  verifyLabel?: string;
}
