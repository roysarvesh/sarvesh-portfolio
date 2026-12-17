# Sarvesh Kumar Roy — Portfolio

Clean, dual-theme (Light Mode + Dark Mode) personal portfolio for **Sarvesh Kumar Roy**, **Junior AI/ML Engineer at ThirdEye AI (A JBM Group Company)** since **October 2026**.

- **Live Site:** https://roysarvesh.github.io/sarvesh-portfolio/
- **GitHub:** https://github.com/roysarvesh
- **LinkedIn:** https://www.linkedin.com/in/sarveshkumarroy/

---

## Automated New-Repository Sync (`.github/skills/portfolio-repo-sync/SKILL.md`)

New public repositories under `roysarvesh` are automatically inspected and added to [`src/data/projects.generated.json`](./src/data/projects.generated.json) by [`.github/workflows/sync-portfolio-repos.yml`](./.github/workflows/sync-portfolio-repos.yml) following [`.github/skills/portfolio-repo-sync/SKILL.md`](./.github/skills/portfolio-repo-sync/SKILL.md).

### How to Trigger Sync Immediately on New Repo Creation
1. **Manual Trigger (`workflow_dispatch`):**
   - Open **Actions -> Sync Portfolio Repositories -> Run workflow** in GitHub, or run:
     ```bash
     gh workflow run sync-portfolio-repos.yml -R roysarvesh/sarvesh-portfolio
     ```
2. **Webhook / Cross-Repo Trigger (`repository_dispatch`):**
   - From any new repository's workflow or CLI, dispatch `new-repo-created`:
     ```bash
     gh api repos/roysarvesh/sarvesh-portfolio/dispatches \
       -f event_type=new-repo-created
     ```
3. **Scheduled Sync:** Runs automatically every Monday at `07:00 UTC`.

---

## Local Development

```bash
npm install
npm run dev
npm run lint
npm run build
```
