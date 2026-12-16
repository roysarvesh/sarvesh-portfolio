export type PillarCategory =
  | "all"
  | "agentic-ai"
  | "data-process"
  | "vision-ml";

export type AccentTone = "indigo" | "emerald";

export type FilmGrade = "obsidian" | "blueprint" | "phosphor";

export type ExhibitId = "manim" | "pixelfx" | "librosa" | "physics";

export type ExplorationMilestone =
  | "hero-flow"
  | "motion-lab"
  | "pillars"
  | "blueprint"
  | "credentials"
  | "console-contact";

export interface TechnicalPillar {
  id: Exclude<PillarCategory, "all">;
  title: string;
  tag: string;
  accent: AccentTone;
  headline: string;
  description: string;
  capabilities: string[];
  toolchains: string[];
  architecturalPatterns: string[];
  proofPoints: {
    label: string;
    value: string;
  }[];
  spanClass?: string;
}

export type PipelineModeId = "mcp" | "celonis" | "vision";

export interface PipelineNode {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  accent: AccentTone;
  protocol: string;
  latencyMs: number;
  inputSpec: string;
  transformation: string;
  outputSpec: string;
}

export interface PipelineEdge {
  id: string;
  from: string;
  to: string;
  label: string;
  accent: AccentTone;
  packetDurationSec: number;
}

export interface PipelineMode {
  id: PipelineModeId;
  tabId: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  accent: AccentTone;
  telemetry: {
    p95Latency: string;
    throughput: string;
    reliability: string;
    protocol: string;
  };
  nodes: PipelineNode[];
  edges: PipelineEdge[];
}

export interface BlueprintNode {
  id: string;
  label: string;
  layer: string;
  x: number;
  y: number;
  accent: AccentTone;
}

export interface BlueprintEdge {
  from: string;
  to: string;
  label: string;
}

export interface FlagshipProject {
  id: string;
  indexLabel?: string;
  title: string;
  subtitle: string;
  category: Exclude<PillarCategory, "all">;
  categoryLabel: string;
  accent: AccentTone;
  repoName: string;
  githubUrl: string;
  liveUrl?: string;
  paperUrl?: string;
  problemStatement: string;
  summary: string;
  architecturalDecisions: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  stack: string[];
  asciiArchitecture: string;
  blueprintNodes: BlueprintNode[];
  blueprintEdges: BlueprintEdge[];
}

export interface BadgeItem {
  title: string;
  earned: string;
  category: string;
  deprecated?: boolean;
}

export interface CertificationEntry {
  title: string;
  issuer: string;
  category: "Process Mining & ETL" | "Cloud & GenAI" | "Databases & Analytics" | "Internship & Research";
  periodOrStatus: string;
  highlight: string;
  accent: AccentTone;
  link?: string;
}

export interface RepoItem {
  name: string;
  description: string;
  language: string;
  domain: Exclude<PillarCategory, "all"> | "systems";
  topics: string[];
  stars: number;
  forks: number;
  updatedAt: string;
  url: string;
  homepageUrl?: string;
}
