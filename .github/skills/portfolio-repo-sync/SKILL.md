---
name: portfolio-repo-sync
description: Inspect newly created or updated public GitHub repositories under roysarvesh, extract verified README/code/dependency facts without fabricating metrics, and update src/data/projects.generated.json in alignment with the portfolio's anti-clutter and 4-tag-per-card rules.
---

# Portfolio Repository Sync Skill

Use this skill whenever a new public repository is created under `https://github.com/roysarvesh` or when `sync-portfolio-repos.yml` detects repositories missing from `src/data/projects.generated.json`.

## Core Inspection Rules

1. **Public Repositories Only:**
   - Never index private repositories, forks, or the portfolio repository itself (`sarvesh-portfolio`).
2. **Code-Grounded Verification (Zero Fabrication):**
   - Inspect the repository's actual file tree (`git/trees/HEAD?recursive=1`), `README.md`, and dependency manifests (`package.json`, `requirements.txt`, `pyproject.toml`, `Procfile`).
   - Summarize **only** what is verified in the files and docs.
   - Never invent latency numbers, accuracy percentages, user counts, or endpoints not present in the repository.
   - If a repository has 0 source files (`scaffold`) or only documentation/BI workbooks (`docs-only`), label its `codeStatus` and `tagline` explicitly and honestly.
3. **Anti-Clutter & Copy Standards:**
   - Keep `tagline` concise (1–2 sentences, `<= 180` characters) and readable at `16px` / `1.65` line height.
   - Limit `stack` tags to **at most 4 concise labels** (`<= 4`) per project card.
   - Never include generic template codes (`FIG_*`, `CASE STUDIES & SYSTEM BLUEPRINTS`) or duplicate bio copy.
   - Exclude academic paper URLs or unverified third-party links.

## Output Schema (`src/data/projects.generated.json`)

Each entry in `projects` must conform to:

```json
{
  "id": "repo-slug",
  "title": "Human-Readable Project Title",
  "repoName": "Exact-GitHub-Repo-Name",
  "repoUrl": "https://github.com/roysarvesh/Exact-GitHub-Repo-Name",
  "liveUrl": "https://optional-verified-homepage",
  "domainTag": "Concise Domain",
  "category": "agentic | data | vision",
  "codeStatus": "verified | prototype | docs-only | scaffold",
  "featured": false,
  "tagline": "Factual 1-2 sentence summary grounded in inspected files.",
  "language": "Python",
  "stack": ["Up to 4 concise tags"],
  "verifiedFiles": ["key/file/paths"],
  "verifiedEndpoints": ["OPTIONAL /routes"],
  "updatedAt": "2026-12-17T00:00:00Z"
}
```

## Automated Sync Workflow

- Automated execution: `node scripts/sync-portfolio-repos.mjs`
- Triggered by `.github/workflows/sync-portfolio-repos.yml` on `schedule`, `workflow_dispatch`, and `repository_dispatch`.
- Always validate with `npm run lint && npm run build` before committing changes to `src/data/projects.generated.json`.
