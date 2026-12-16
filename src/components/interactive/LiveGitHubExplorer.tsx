import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, GitFork, Radio, Search, Star } from "lucide-react";
import { FALLBACK_REPOS, PROFILE } from "../../data/portfolioData";
import type { RepoItem } from "../../types/portfolio";
import { GitHubIcon } from "../layout/BrandIcons";
import { SpotlightCard } from "../layout/SpotlightCard";

interface GitHubApiRepo {
  name: string;
  description: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  updated_at: string;
  html_url: string;
  homepage: string | null;
  fork: boolean;
}

function inferDomain(name: string, desc: string, topics: string[]): RepoItem["domain"] {
  const haystack = `${name} ${desc} ${topics.join(" ")}`.toLowerCase();
  if (
    haystack.includes("agent") ||
    haystack.includes("rag") ||
    haystack.includes("llm") ||
    haystack.includes("whisper") ||
    haystack.includes("speech-to-image") ||
    haystack.includes("reinforcement")
  ) {
    return "agentic-ai";
  }
  if (
    haystack.includes("powerbi") ||
    haystack.includes("power-bi") ||
    haystack.includes("churn") ||
    haystack.includes("sentinel") ||
    haystack.includes("analytics") ||
    haystack.includes("rainfall") ||
    haystack.includes("weather") ||
    haystack.includes("tournament") ||
    haystack.includes("segmentation") ||
    haystack.includes("estate")
  ) {
    return "data-process";
  }
  if (
    haystack.includes("opencv") ||
    haystack.includes("3xo") ||
    haystack.includes("face") ||
    haystack.includes("vision") ||
    haystack.includes("drowsiness") ||
    haystack.includes("species") ||
    haystack.includes("allergen") ||
    haystack.includes("gender") ||
    haystack.includes("fake-news") ||
    haystack.includes("spam")
  ) {
    return "vision-ml";
  }
  return "systems";
}

export function LiveGitHubExplorer() {
  const [repos, setRepos] = useState<RepoItem[]>(FALLBACK_REPOS);
  const [sourceMode, setSourceMode] = useState<"curated" | "live">("curated");
  const [languageFilter, setLanguageFilter] = useState<string>("All");
  const [domainFilter, setDomainFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showAll, setShowAll] = useState<boolean>(false);

  useEffect(() => {
    const controller = new AbortController();

    async function hydrateGitHubRepos() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${PROFILE.githubHandle}/repos?sort=updated&per_page=100`,
          {
            signal: controller.signal,
            headers: { Accept: "application/vnd.github+json" },
          }
        );
        if (!res.ok) return;
        const data: GitHubApiRepo[] = await res.json();
        if (!Array.isArray(data) || data.length === 0) return;

        const curatedByName = new Map(FALLBACK_REPOS.map((r) => [r.name, r]));
        const merged: RepoItem[] = data
          .filter((item) => !item.fork || curatedByName.has(item.name))
          .map((item) => {
            const curated = curatedByName.get(item.name);
            const desc =
              item.description?.trim() ||
              curated?.description ||
              "Engineering repository on github.com/roysarvesh with automated CI codebase delta evaluation.";
            const topics =
              item.topics && item.topics.length > 0
                ? item.topics
                : curated?.topics ?? [];
            return {
              name: item.name,
              description: desc,
              language: item.language || curated?.language || "Python",
              domain: curated?.domain ?? inferDomain(item.name, desc, topics),
              topics,
              stars: item.stargazers_count ?? curated?.stars ?? 0,
              forks: item.forks_count ?? curated?.forks ?? 0,
              updatedAt: item.pushed_at || item.updated_at || curated?.updatedAt || "",
              url: item.html_url || `https://github.com/${PROFILE.githubHandle}/${item.name}`,
              homepageUrl: item.homepage || curated?.homepageUrl || undefined,
            };
          });

        if (merged.length > 0) {
          setRepos(merged);
          setSourceMode("live");
        }
      } catch {
        // Silent graceful fallback to FALLBACK_REPOS when offline or rate-limited
      }
    }

    void hydrateGitHubRepos();
    return () => controller.abort();
  }, []);

  const languages = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of repos) {
      counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
    }
    return ["All", ...Array.from(counts.keys()).slice(0, 5)];
  }, [repos]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return repos.filter((repo) => {
      if (languageFilter !== "All" && repo.language !== languageFilter) {
        return false;
      }
      if (domainFilter !== "all" && repo.domain !== domainFilter) {
        return false;
      }
      if (!q) return true;
      return (
        repo.name.toLowerCase().includes(q) ||
        repo.description.toLowerCase().includes(q) ||
        repo.topics.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [repos, languageFilter, domainFilter, searchQuery]);

  const visibleRepos = showAll ? filtered : filtered.slice(0, 9);

  return (
    <section id="repositories" className="border-t border-white/[0.08] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-indigo-400">
              <span>FIG_006 // GITHUB ACTIVITY · @ROYSARVESH</span>
              <span
                className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] ${
                  sourceMode === "live"
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "bg-white/[0.06] text-zinc-400"
                }`}
              >
                <Radio className="h-3 w-3" />
                {sourceMode === "live" ? "LIVE GITHUB API" : "CURATED SNAPSHOT"}
              </span>
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
              Repository Explorer ({filtered.length}{" "}
              {filtered.length === 1 ? "repository" : "repositories"})
            </h2>
          </div>

          <a
            href={`${PROFILE.github}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-[#121216] px-4 py-2 font-mono text-xs text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>Open github.com/roysarvesh</span>
            <ExternalLink className="h-3.5 w-3.5 text-zinc-400" />
          </a>
        </motion.div>

        {/* Filter Bar */}
        <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-white/[0.08] bg-[#121216] p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "all", label: "All Domains" },
              { id: "agentic-ai", label: "Agentic AI" },
              { id: "data-process", label: "Data & Analytics" },
              { id: "vision-ml", label: "Vision & ML" },
              { id: "systems", label: "Systems & Security" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setDomainFilter(tab.id)}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                  domainFilter === tab.id
                    ? "bg-indigo-500/20 text-indigo-200 border border-indigo-500/40"
                    : "border border-white/[0.06] bg-[#09090B] text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-1">
              {languages.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguageFilter(lang)}
                  className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    languageFilter === lang
                      ? "bg-emerald-500/20 text-emerald-200 border border-emerald-500/40"
                      : "border border-white/[0.06] bg-[#09090B] text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search repos or topics..."
                aria-label="Search GitHub repositories"
                className="w-full rounded-lg border border-white/[0.08] bg-[#09090B] py-1.5 pl-8 pr-3 font-mono text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-indigo-500/50 focus:outline-none sm:w-56"
              />
            </div>
          </div>
        </div>

        {/* Repository Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleRepos.map((repo) => (
            <SpotlightCard
              key={repo.name}
              accent={repo.domain === "data-process" ? "emerald" : "indigo"}
              className="flex flex-col justify-between p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="line-clamp-1 font-mono text-sm font-semibold text-zinc-100 transition-colors hover:text-indigo-300"
                    title={repo.name}
                  >
                    {repo.name}
                  </a>
                  <span className="shrink-0 rounded bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-zinc-300">
                    {repo.language}
                  </span>
                </div>

                <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-zinc-400">
                  {repo.description}
                </p>

                {repo.topics.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {repo.topics.slice(0, 4).map((topic) => (
                      <span
                        key={topic}
                        className="rounded border border-white/[0.06] bg-[#09090B] px-2 py-0.5 font-mono text-[10px] text-zinc-400"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3 font-mono text-[11px] text-zinc-500">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3 w-3" />
                    {repo.stars}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="h-3 w-3" />
                    {repo.forks}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  {repo.homepageUrl && (
                    <a
                      href={repo.homepageUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-emerald-400 transition-colors hover:text-emerald-300"
                    >
                      Live Demo
                    </a>
                  )}
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-zinc-300 transition-colors hover:text-white"
                  >
                    <span>Code</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {filtered.length > 9 && (
          <div className="mt-6 flex justify-center">
            <button
              id="toggle-all-repos"
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="rounded-xl border border-white/[0.1] bg-[#121216] px-5 py-2.5 font-mono text-xs text-zinc-200 transition-colors hover:border-indigo-500/40 hover:text-white"
            >
              {showAll
                ? "Collapse Repository List"
                : `Show All ${filtered.length} Repositories`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
