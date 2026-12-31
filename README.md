# Sakthi B — Developer Portfolio

**Live Portfolio:** [https://sakthib.pages.dev/](https://sakthib.pages.dev/)

Personal software engineering portfolio built with **Next.js App Router**, **TypeScript**, and **Tailwind CSS**, exported as a static site (`output: "export"`) for **Cloudflare Pages** and paired with a **Cloudflare Worker + D1** backend for contact submissions, Telegram alerts, analytics, and an admin inbox.

## Architecture & Routes

- `/` — Home (Hero, Featured Projects, Open Source Contributions, About & Skills overview, Contact CTA)
- `/about/` — Background, engineering focus, and education
- `/projects/` — Project gallery (`LinLearn`, `SystemLab`, `RetailIQ`, `CinTic`, `Smart Water Hydro System`, `Tandora`)
- `/projects/[slug]/` — Static-generated project case studies and architecture diagrams
- `/open-source/` — Merged upstream open-source contributions (`Mic92/gitea-mq` `#165`, `kubernetes-sigs/cluster-api-ipam-provider-in-cluster` `#432`)
- `/skills/` — Categorized technical stack
- `/experience/` — Education, certifications, and project contribution scope
- `/contact/` — Contact form integrated with Cloudflare Worker + D1 + Telegram notifications
- `/resume/` — Printable resume view

## Tech Stack

- **Frontend:** Next.js 16 (App Router, static export), React 19, TypeScript, Tailwind CSS v4, Framer Motion, Lucide React
- **Typography:** Space Grotesk, Inter, JetBrains Mono (`next/font/google`)
- **Backend & Edge:** Cloudflare Workers, Cloudflare D1
- **Hosting & CI/CD:** Cloudflare Pages, GitHub Actions

## Centralized Token Bucket Rate Limiting

Every public, admin, and unmatched `404` route in the Cloudflare Worker is protected by a distributed **Token Bucket** rate limiter in [worker/src/rate-limit.ts](worker/src/rate-limit.ts), which combines Cloudflare Worker `[[ratelimits]]` edge bindings with an atomic **Cloudflare D1** `rate_limits` table (`tokens`, `last_refill`, `last_allowed`) for continuous token refill across Worker isolates and accurate `Retry-After` headers. Client IPs are identified strictly via Cloudflare's trusted `CF-Connecting-IP` header (spoofed `X-Forwarded-For` headers are ignored), and D1 errors fail closed with HTTP `429`.

| Endpoint | Method(s) | Bucket Capacity | Refill Rate |
| --- | --- | --- | --- |
| `/api/contact` | `POST` | 5 tokens | 5 tokens / 600s (10 min) per IP |
| `/api/admin/auth` | `POST` | 5 tokens | 5 tokens / 300s (5 min) per IP |
| `/api/admin/*` (mutations) | `POST`, `PATCH`, `DELETE` | 30 tokens | 30 tokens / 60s per IP |
| `/api/admin/*` (reads) | `GET` | 60 tokens | 60 tokens / 60s per IP |
| `/api/health`, `/api/analytics/visit`, `/api/admin/logout`, `404` probes | `GET`, `POST` | 60 tokens | 60 tokens / 60s per IP |

## Environment Variables & Cloudflare Setup

1. **Frontend (`.env.example`):**
   - `NEXT_PUBLIC_SITE_URL` — Canonical site URL (e.g. `https://sakthib.pages.dev`)
   - `NEXT_PUBLIC_WORKER_URL` — Deployed Cloudflare Worker URL
2. **Cloudflare Worker (`worker/.dev.vars.example`):**
   - `ADMIN_TOKEN`, `SESSION_SECRET`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`
3. **Apply D1 Schema (required before deploying the updated Worker):**
   ```bash
   cd worker
   npx wrangler d1 execute databsa --remote --file=schema.sql
   ```

## Local Development

```bash
cp .env.example .env.local
npm install
npm run dev
```

To run the Cloudflare Worker locally with D1:

```bash
cd worker
cp .dev.vars.example .dev.vars
npx wrangler d1 execute databsa --local --file=schema.sql
npx wrangler dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Verification & Static Build

```bash
npx tsc --noEmit
npm run lint
npm test
npm run build
```

`npm run build` outputs the static bundle to `out/`.

## CI/CD Pipeline (GitHub Actions + Cloudflare)

The repository uses [.github/workflows/ci-cd.yml](.github/workflows/ci-cd.yml) to validate and deploy the static frontend (`out/`) to **Cloudflare Pages** and the API backend (`/worker`) to **Cloudflare Workers** as independent deployments:

- **Pull requests to `main`:** Runs CI only (`npm ci`, `npm run lint`, `npx tsc --noEmit`, `npm test`, `npm run build`, `out/` verification, and `wrangler deploy --dry-run` on `worker/wrangler.toml`).
- **Pushes to `main` / manual dispatch on `main`:** Runs all CI checks, then independently runs `deploy-frontend` (`wrangler pages deploy out`) and `deploy-worker` (`wrangler deploy --config wrangler.toml` inside `worker/`).

### Required GitHub Secrets & Variables

Add these in **GitHub → Repository → Settings → Secrets and variables → Actions**:

- **Secrets (required):**
  - `CLOUDFLARE_API_TOKEN`: Scoped Cloudflare API token.
  - `CLOUDFLARE_ACCOUNT_ID`: Your Cloudflare Account ID.
- **Variables (optional):**
  - `CLOUDFLARE_PAGES_PROJECT`: Cloudflare Pages project name (defaults to `sakthib` if unset).

> Never store `ADMIN_TOKEN`, `SESSION_SECRET`, `TELEGRAM_BOT_TOKEN`, or `TELEGRAM_CHAT_ID` in GitHub Actions `NEXT_PUBLIC_*` variables. Manage those exclusively as Cloudflare Worker secrets (`npx wrangler secret put <NAME>` inside `worker/`).

### Least-Privilege Cloudflare API Token Permissions

Create a custom token in **Cloudflare Dashboard → My Profile → API Tokens → Create Token** with only:

- **Account → Cloudflare Pages → Edit** (for deploying `out/`)
- **Account → Workers Scripts → Edit** (for deploying `sakthi-portfolio-contact-worker`)
- **Account → D1 → Read** (for binding validation during Worker deploy; no database creation or automatic migrations are run)
- **Account → Account Settings → Read** (for Wrangler account verification)

### How to Enable GitHub Actions

1. Push [.github/workflows/ci-cd.yml](.github/workflows/ci-cd.yml) to `main`.
2. In GitHub, open the repository **Actions** tab and enable workflows if prompted.
3. Add `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` under **Settings → Secrets and variables → Actions**.

### How to Trigger a Manual Deployment

1. Open **Actions → Portfolio CI/CD** in GitHub.
2. Click **Run workflow**, select branch `main`, and click **Run workflow**.

### How to Inspect Failed Builds & Deployments

1. Open **Actions → Portfolio CI/CD** and select the failed workflow run.
2. Expand the failing job (`CI (Frontend & Worker Checks)`, `Deploy Frontend (Cloudflare Pages)`, or `Deploy Backend (Cloudflare Worker)`) to inspect step logs.
3. For runtime or Worker binding errors, check **Cloudflare Dashboard → Workers & Pages → `sakthi-portfolio-contact-worker` → Logs**.

### How to Roll Back a Deployment

- **Frontend (Cloudflare Pages):** In **Cloudflare Dashboard → Workers & Pages → your Pages project → Deployments**, open the menu (`...`) on a previous healthy deployment and select **Rollback to this deployment**.
- **Backend (Cloudflare Worker):** In **Cloudflare Dashboard → Workers & Pages → `sakthi-portfolio-contact-worker` → Deployments**, select a previous healthy version and choose **Rollback**, or revert the commit on `main` and let the workflow redeploy.
