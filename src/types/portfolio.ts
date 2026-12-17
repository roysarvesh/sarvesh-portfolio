export type ThemeMode = "light" | "dark";

export type PillarCategory = "all" | "agentic" | "data" | "vision";

export type PipelineModeKey = "solvogrid" | "process" | "vision";

export type RepoCodeStatus = "verified" | "prototype" | "docs-only" | "scaffold";

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  parentGroup?: string;
  period: string;
  location: string;
  status: "Current Role" | "Internship & Training";
  accent: "indigo" | "emerald";
  summary: string;
  focusAreas: string[];
}

export interface PipelineNode {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  kind: "input" | "agent" | "storage" | "output";
}

export interface PipelineEdge {
  from: string;
  to: string;
}

export interface PipelineMode {
  key: PipelineModeKey;
  title: string;
  shortLabel: string;
  accent: "indigo" | "emerald";
  repoRef: string;
  description: string;
  facts: { label: string; value: string }[];
  nodes: PipelineNode[];
  edges: PipelineEdge[];
  logs: string[];
}

export interface SkillCluster {
  id: string;
  category: Exclude<PillarCategory, "all">;
  title: string;
  subtitle: string;
  accent: "indigo" | "emerald";
  colSpan: string;
  badgeText: string;
  summary: string;
  skills: string[];
  highlightedModules: string[];
}

export interface ArchitectureBlock {
  layer: string;
  title: string;
  detail: string;
}

export interface FlagshipProject {
  id: string;
  domainTag: string;
  title: string;
  repoName: string;
  repoUrl: string;
  liveUrl?: string;
  category: Exclude<PillarCategory, "all">;
  codeStatus: RepoCodeStatus;
  accent: "indigo" | "emerald";
  tagline: string;
  problemStatement: string;
  solutionSummary: string;
  highlightFact: string;
  stack: string[];
  verifiedFiles: string[];
  verifiedEndpoints?: string[];
  architectureBlocks: ArchitectureBlock[];
  asciiDiagram: string;
  colSpan: string;
}

export interface CloudCredential {
  id: string;
  title: string;
  issuer: string;
  category: "Google Cloud & AI" | "Google Developer" | "Enterprise & Algorithms";
  badge: string;
  dateOrStatus: string;
  accent: "indigo" | "emerald";
  verifyUrl?: string;
  highlights: string[];
}

export interface GoogleSkillBadgeItem {
  id: string;
  title: string;
  track: string;
  accent: "indigo" | "emerald";
}

export interface ProfilePortalStat {
  id: string;
  platform: string;
  handle: string;
  tierOrRank: string;
  primaryMetricLabel: string;
  primaryMetricValue: string;
  secondaryMetric: string;
  profileUrl: string;
  accent: "indigo" | "emerald";
  highlights: string[];
}

export interface RepoItem {
  id: number;
  name: string;
  htmlUrl: string;
  description: string;
  language: string | null;
  topics: string[];
  stars: number;
  updatedAt: string;
  homepageUrl?: string;
  isFeatured?: boolean;
  codeStatus: RepoCodeStatus;
}
