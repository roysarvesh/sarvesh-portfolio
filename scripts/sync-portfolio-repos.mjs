#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const OUTPUT_FILE = path.join(ROOT_DIR, "src", "data", "projects.generated.json");

const USERNAME = process.env.GITHUB_OWNER || "roysarvesh";
const EXCLUDED_REPOS = new Set(["sarvesh-portfolio", "roysarvesh"]);
const TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || "";

function buildHeaders() {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "sarvesh-portfolio-repo-sync",
  };
  if (TOKEN) {
    headers.Authorization = `Bearer ${TOKEN}`;
  }
  return headers;
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: buildHeaders() });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status} for ${url}`);
  }
  return res.json();
}

async function fetchTextIfExists(url) {
  const res = await fetch(url, { headers: buildHeaders() });
  if (!res.ok) return null;
  return res.text();
}

function inferCategory(text, language) {
  const lower = `${text} ${language || ""}`.toLowerCase();
  if (
    /(langchain|langgraph|mcp|agent|rag|ollama|chromadb|llm|genai|openai|rl|ppo|split)/.test(
      lower
    )
  ) {
    return "agentic";
  }
  if (
    /(opencv|yolo|deepface|mediapipe|mtcnn|vision|face|drowsiness|species|image|speech-to-image)/.test(
      lower
    )
  ) {
    return "vision";
  }
  return "data";
}

function humanizeRepoName(name) {
  return name
    .replace(/--+/g, " — ")
    .replace(/-/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseDepsFromManifests(pkgJsonRaw, reqTxtRaw) {
  const deps = [];
  if (pkgJsonRaw) {
    try {
      const pkg = JSON.parse(pkgJsonRaw);
      const all = Object.keys({
        ...(pkg.dependencies || {}),
        ...(pkg.devDependencies || {}),
      });
      for (const dep of all) {
        if (!dep.startsWith("@types/") && deps.length < 4) {
          deps.push(dep);
        }
      }
    } catch {
      // Ignore malformed package.json
    }
  }
  if (reqTxtRaw) {
    for (const line of reqTxtRaw.split("\n")) {
      const clean = line.trim().split(/[<>=!~[]/)[0].trim();
      if (clean && !clean.startsWith("#") && deps.length < 4) {
        deps.push(clean);
      }
    }
  }
  return deps.slice(0, 4);
}

function extractFirstReadmeSentence(readmeRaw) {
  if (!readmeRaw) return null;
  const lines = readmeRaw
    .split("\n")
    .map((l) => l.trim())
    .filter(
      (l) =>
        l &&
        !l.startsWith("#") &&
        !l.startsWith("![") &&
        !l.startsWith("[![") &&
        !l.startsWith("<") &&
        !l.startsWith("---") &&
        !l.startsWith("```")
    );
  if (lines.length === 0) return null;
  const joined = lines.slice(0, 2).join(" ").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  return joined.length > 175 ? `${joined.slice(0, 172).trimEnd()}...` : joined;
}

async function inspectNewRepo(repo) {
  const ownerRepo = `${USERNAME}/${repo.name}`;
  let treePaths = [];
  try {
    const branch = repo.default_branch || "main";
    const treeData = await fetchJson(
      `https://api.github.com/repos/${ownerRepo}/git/trees/${branch}?recursive=1`
    );
    if (Array.isArray(treeData.tree)) {
      treePaths = treeData.tree
        .filter((item) => item.type === "blob")
        .map((item) => item.path);
    }
  } catch {
    treePaths = [];
  }

  const branch = repo.default_branch || "main";
  const rawBase = `https://raw.githubusercontent.com/${ownerRepo}/${branch}`;

  const [readmeRaw, pkgRaw, reqRaw] = await Promise.all([
    fetchTextIfExists(`${rawBase}/README.md`),
    treePaths.includes("package.json")
      ? fetchTextIfExists(`${rawBase}/package.json`)
      : Promise.resolve(null),
    treePaths.includes("requirements.txt")
      ? fetchTextIfExists(`${rawBase}/requirements.txt`)
      : Promise.resolve(null),
  ]);

  const sourceFiles = treePaths.filter((p) =>
    /\.(py|ts|tsx|js|jsx|php|sql|ipynb|go|rs)$/i.test(p)
  );
  const codeStatus =
    treePaths.length === 0
      ? "scaffold"
      : sourceFiles.length === 0
        ? "docs-only"
        : sourceFiles.length >= 6
          ? "verified"
          : "prototype";

  const manifestDeps = parseDepsFromManifests(pkgRaw, reqRaw);
  const rawTopics = Array.isArray(repo.topics) ? repo.topics : [];
  const stack = [...new Set([repo.language, ...manifestDeps, ...rawTopics].filter(Boolean))].slice(
    0,
    4
  );
  if (stack.length === 0) {
    stack.push(codeStatus === "scaffold" ? "Empty Repo" : "Docs / Archive");
  }

  const readmeSummary = extractFirstReadmeSentence(readmeRaw);
  const tagline =
    codeStatus === "scaffold"
      ? "Public repository currently initialized without committed source files."
      : repo.description ||
        readmeSummary ||
        `Public ${repo.language || "documentation"} repository inspected from ${treePaths.length} files.`;

  const homepage =
    repo.homepage && !repo.homepage.toLowerCase().includes("lingayasvidyapeeth")
      ? repo.homepage
      : undefined;

  return {
    id: repo.name.toLowerCase(),
    title: humanizeRepoName(repo.name),
    repoName: repo.name,
    repoUrl: repo.html_url,
    ...(homepage ? { liveUrl: homepage } : {}),
    domainTag:
      codeStatus === "scaffold"
        ? "Repository Scaffold"
        : codeStatus === "docs-only"
          ? "Documentation & BI"
          : `${repo.language || "Software"} Project`,
    category: inferCategory(`${repo.name} ${tagline} ${stack.join(" ")}`, repo.language),
    codeStatus,
    featured: false,
    tagline,
    language: repo.language || null,
    stack,
    verifiedFiles: sourceFiles.slice(0, 8),
    updatedAt: repo.pushed_at || repo.updated_at,
  };
}

async function main() {
  const existing = fs.existsSync(OUTPUT_FILE)
    ? JSON.parse(fs.readFileSync(OUTPUT_FILE, "utf8"))
    : { generatedAt: null, owner: USERNAME, projects: [] };

  const existingByRepo = new Map(
    (existing.projects || []).map((p) => [p.repoName.toLowerCase(), p])
  );

  const remoteRepos = await fetchJson(
    `https://api.github.com/users/${USERNAME}/repos?sort=updated&per_page=100`
  );

  const publicRepos = remoteRepos.filter(
    (r) =>
      !r.private &&
      !r.fork &&
      !EXCLUDED_REPOS.has(r.name.toLowerCase())
  );

  let addedCount = 0;
  const merged = [];

  for (const repo of publicRepos) {
    const key = repo.name.toLowerCase();
    const prev = existingByRepo.get(key);
    if (prev) {
      merged.push({
        ...prev,
        ...(repo.description && !prev.featured ? { tagline: repo.description } : {}),
        updatedAt: repo.pushed_at || repo.updated_at || prev.updatedAt,
        stack: Array.isArray(prev.stack) ? prev.stack.slice(0, 4) : [],
      });
    } else {
      const inspected = await inspectNewRepo(repo);
      merged.push(inspected);
      addedCount += 1;
    }
  }

  merged.sort((a, b) => {
    if (Boolean(a.featured) !== Boolean(b.featured)) {
      return a.featured ? -1 : 1;
    }
    return String(b.updatedAt || "").localeCompare(String(a.updatedAt || ""));
  });

  const output = {
    generatedAt: new Date().toISOString(),
    owner: USERNAME,
    projects: merged,
  };

  fs.writeFileSync(OUTPUT_FILE, `${JSON.stringify(output, null, 2)}\n`, "utf8");
  console.log(
    `Synced ${merged.length} public repositories (${addedCount} newly inspected).`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
