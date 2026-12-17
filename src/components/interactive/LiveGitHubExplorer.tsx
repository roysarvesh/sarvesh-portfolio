import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, FolderGit2, RefreshCw, Search, Star } from "lucide-react";
import {
  EXCLUDED_REPO_NAMES,
  FALLBACK_REPOS,
  PROFILE,
  REPO_AUDIT_METADATA,
} from "../../data/portfolioData";
import type { RepoCodeStatus, RepoItem } from "../../types/portfolio";
import { renderWithInlineCode } from "../../utils/inlineCode";
import { SpotlightCard } from "../layout/SpotlightCard";

interface GitHubApiRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  updated_at: string;
  homepage?: string | null;
  private?: boolean;
}

const FEATURED_SET = new Set([
  "solvogrid",
  "estatemind-ai-smart-real-estate-insight-platform",
  "transitsplit",
  "a-multi-agent-trading-simulation-using-reinforcement-learning",
  "sentineliq-ai-powered-customer-intelligence-engine",
  "faceverify--two-stage-face-recognition-geometric-verification",
]);

function formatStatusBadge(status: RepoCodeStatus): {
  label: string;
  cls: string;
} {
  if (status === "verified") {
    return {
      label: "Verified App",
      cls: "border-emerald-600/30 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-200",
    };
  }
  if (status === "prototype") {
    return {
      label: "Prototype / Script",
      cls: "border-indigo-600/30 bg-indigo-500/10 text-indigo-800 dark:border-indigo-400/30 dark:bg-indigo-500/15 dark:text-indigo-200",
    };
  }
  if (status === "docs-only") {
    return {
      label: "Docs / BI Archive",
      cls: "border-amber-600/30 bg-amber-500/10 text-amber-900 dark:border-amber-400/30 dark:bg-amber-500/15 dark:text-amber-200",
    };
  }
  return {
    label: "Empty Scaffold",
    cls: "border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-muted)]",
  };
}

export function LiveGitHubExplorer() {
  const [repos, setRepos] = useState<RepoItem[]>(FALLBACK_REPOS);
  const [statusLabel, setStatusLabel] = useState<"syncing" | "live" | "cached">("syncing");
  const [search, setSearch] = useState("");
  const [selectedLang, setSelectedLang] = useState("All");
  const [showSparse, setShowSparse] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    fetch(
      `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=100`,
      { signal: controller.signal }
    )
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<GitHubApiRepo[]>;
      })
      .then((raw) => {
        if (!Array.isArray(raw) || raw.length === 0) return;

        const mapped: RepoItem[] = raw
          .filter((item) => !item.private && !EXCLUDED_REPO_NAMES.has(item.name.toLowerCase()))
          .map((item) => {
            const key = item.name.toLowerCase();
            const audited = REPO_AUDIT_METADATA[key];
            const cleanHomepage =
              item.homepage && !item.homepage.toLowerCase().includes("lingayasvidyapeeth")
                ? item.homepage
                : undefined;

            return {
              id: item.id,
              name: item.name,
              htmlUrl: item.html_url,
              description:
                audited?.verifiedDescription ??
                item.description ??
                "Public repository on github.com/roysarvesh.",
              language: item.language,
              topics: Array.isArray(item.topics) ? item.topics : [],
              stars: item.stargazers_count ?? 0,
              updatedAt: item.updated_at,
              homepageUrl: cleanHomepage,
              isFeatured: FEATURED_SET.has(key),
              codeStatus: audited?.codeStatus ?? (item.language ? "prototype" : "docs-only"),
            };
          });

        if (mapped.length > 0) {
          setRepos(mapped);
          setStatusLabel("live");
        } else {
          setStatusLabel("cached");
        }
      })
      .catch(() => {
        setStatusLabel("cached");
      });

    return () => controller.abort();
  }, []);

  const languages = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of repos) {
      const lang = r.language ?? "Docs / BI";
      counts.set(lang, (counts.get(lang) ?? 0) + 1);
    }
    return ["All", ...Array.from(counts.keys()).sort()];
  }, [repos]);

  const filteredRepos = useMemo(() => {
    const q = search.trim().toLowerCase();
    return repos.filter((repo) => {
      if (!showSparse && (repo.codeStatus === "scaffold" || repo.codeStatus === "docs-only")) {
        return false;
      }
      const lang = repo.language ?? "Docs / BI";
      if (selectedLang !== "All" && lang !== selectedLang) return false;
      if (!q) return true;
      return (
        repo.name.toLowerCase().includes(q) ||
        repo.description.toLowerCase().includes(q) ||
        repo.topics.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [repos, search, selectedLang, showSparse]);

  return (
    <section
      id="repositories"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
      aria-labelledby="repos-heading"
    >
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-emerald)]">
            Live Open-Source Explorer
          </p>
          <h2
            id="repos-heading"
            className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
          >
            Public GitHub Repositories ({repos.length})
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-secondary)]">
            Synced with public repositories under{" "}
            <code className="rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-xs text-[var(--text-primary)]">
              github.com/roysarvesh
            </code>{" "}
            with code-audited verification status and honest labels for scaffolds or docs-only repos.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)]">
            <RefreshCw
              className={`h-3 w-3 ${
                statusLabel === "syncing"
                  ? "animate-spin text-[var(--accent-indigo)]"
                  : statusLabel === "live"
                    ? "text-[var(--accent-emerald)]"
                    : "text-[var(--text-muted)]"
              }`}
              aria-hidden="true"
            />
            {statusLabel === "live"
              ? "GitHub REST API Live"
              : statusLabel === "syncing"
                ? "Syncing GitHub API..."
                : "Audited Catalog"}
          </span>

          <button
            type="button"
            onClick={() => setShowSparse((prev) => !prev)}
            className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {showSparse ? "Hide Docs & Scaffolds" : "Show Docs & Scaffolds"}
          </button>
        </div>
      </div>

      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
            aria-hidden="true"
          />
          <input
            id="repo-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter repositories by name, module, or library..."
            aria-label="Filter public GitHub repositories"
            className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] py-2 pl-9 pr-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
          />
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Language filter">
          {languages.map((lang) => {
            const active = selectedLang === lang;
            return (
              <button
                key={lang}
                type="button"
                onClick={() => setSelectedLang(lang)}
                className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                  active
                    ? "border-emerald-600/40 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/40 dark:bg-emerald-500/15 dark:text-emerald-200"
                    : "border-[var(--border-hairline)] bg-[var(--bg-elevated)]/65 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {lang}
              </button>
            );
          })}
        </div>
      </div>

      {filteredRepos.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 text-center">
          <p className="text-sm font-medium text-[var(--text-secondary)]">
            No public repositories matched your current search or language filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredRepos.map((repo) => {
            const statusBadge = formatStatusBadge(repo.codeStatus);
            return (
              <SpotlightCard
                key={repo.id}
                accent={repo.codeStatus === "verified" ? "emerald" : "indigo"}
                className="p-5"
              >
                <div className="flex h-full flex-col justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold ${statusBadge.cls}`}
                      >
                        {statusBadge.label}
                      </span>

                      <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                        {repo.stars > 0 ? (
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3 w-3 text-amber-500" aria-hidden="true" />
                            {repo.stars}
                          </span>
                        ) : null}
                        <span>{repo.language ?? "Docs / BI"}</span>
                      </div>
                    </div>

                    <h3 className="mt-3 flex items-start gap-2 text-sm font-bold leading-snug text-[var(--text-primary)] break-all sm:break-words">
                      <FolderGit2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-indigo)]"
                        aria-hidden="true"
                      />
                      <span>{repo.name}</span>
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {renderWithInlineCode(repo.description)}
                    </p>
                  </div>

                  <div>
                    {repo.topics.length > 0 ? (
                      <div className="mb-3 flex flex-wrap gap-1">
                        {repo.topics.slice(0, 4).map((topic) => (
                          <span
                            key={topic}
                            className="rounded border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    ) : null}

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3 text-xs font-semibold">
                      <a
                        href={repo.htmlUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--accent-indigo)] hover:underline"
                      >
                        <span>GitHub Repo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>

                      {repo.homepageUrl ? (
                        <a
                          href={repo.homepageUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[var(--accent-emerald)] hover:underline"
                        >
                          <span>Live App</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      )}
    </section>
  );
}
