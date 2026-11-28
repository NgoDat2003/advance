---
handoff-version: 1
generated: 2026-11-28T17:37:00+07:00
generator: ak-handoff@2.1.1
focus: "3-day hometown laptop bootstrap (advance-be, nest, env auto-generation, career-ops) and 140-question 7-day sprint pair-coaching"
workspace: D:/study/advance-be
branch: main
head: 590ea1a
---

# HANDOFF: 3-Day Hometown Laptop Full Bootstrap & 140-Question 7-Day Sprint Execution

## Mission and current status
Focus: "3-day hometown laptop bootstrap (advance-be, nest, env auto-generation, career-ops) and 140-question 7-day sprint pair-coaching".

Done:
- Upgraded `plans/reports/brainstorm-261127-fulltime-7day-sprint-ultra.html` (and `.md`) to **140-Question Practical Mode + Guided Recall**: dimmed/badged `22` low-probability Senior system-design rows (`app-28, app-29, app-15, app-18, app-19, app-9, app-10, app-60, app-20, app-32, app-37, app-46..54, nextjs-43, app-44`), preserved `140` active questions (`21+25+27+17+26+24`), added `7` copy-ready toggleable `.sample-code-box` guides (`Patch 1..7`), and switched 260-question SRS links to `./phong-on-phong-van-fullstack-260-cau.html`.
- Mirrored `phong-on-phong-van-fullstack-260-cau.html` into `advance-be/plans/reports/` and synced cockpit HTML/MD + `AGENTS.md` + `CLAUDE.md` + `HUONG_DAN_KEO_VE_LAPTOP_VE_QUE.md` into `D:/study/hoc/nest`.
- Packaged filtered `career-ops` data (`321` files, `5.65 MB`: `interview-prep`, `local/fb-groups`, `plans`, `jds`, `config`, `reports`, `data/`, `cv-tools/`) at `career-ops-laptop-pack/` with `restore-career-ops-on-laptop.ps1` (excluding `.fb-browser-profile` cookies/logs).
- Created `docker-compose.yml` (Postgres `:5436`, Redis `:6380`) and `.env.example` in `D:/study/hoc/nest` matching all keys in `src/shared/config.ts`, plus 1-command `setup-laptop-all.ps1` that clones/pulls both repos, generates a working `.env` with fresh random dev secrets, restores `career-ops`, runs `pnpm install`, `npx prisma generate`, and starts Docker containers when Docker is running.
- Pushed initial consolidated commits (`5293ac6` to `NgoDat2003/nest.git`, `590ea1a` to `NgoDat2003/advance.git`).

Remaining:
- On the hometown laptop: clone/pull both repos, run `setup-laptop-all.ps1` (auto-generating `.env` and restoring `career-ops`), bring up Docker/Postgres/Redis, verify `pnpm test` and `pnpm build`, and coach Đạt through the 3-day study/coding cadence.
- User will manually log into Facebook / configure FB token for `career-ops` browser scraping tomorrow.

Urgency: high — user travels home tomorrow morning for 3 days.

## Scope and guardrails
Workspace: `D:/study/advance-be` (paired with `D:/study/hoc/nest` and `D:/study/career-ops`).

In scope:
- Full laptop workspace provisioning via `setup-laptop-all.ps1` and `career-ops-laptop-pack/restore-career-ops-on-laptop.ps1`.
- Generating local `.env` files on the laptop from `.env.example` (never committing raw `.env` secrets to Git).
- Bootstrapping Docker (`postgres:17-alpine` on `127.0.0.1:5436`, `redis:7-alpine` on `127.0.0.1:6380`), Prisma client/migrations, Jest verification, and launching the `career-ops` FB Radar dashboard (`node local/fb-groups/fb-tracker.mjs serve --port 4321`).
- Guided pair-coaching on Days 1–3+ of `brainstorm-261127-fulltime-7day-sprint-ultra.html`.

Out of scope:
- Editing `D:/study/nest` (explicitly frozen Nov 13 clone per `AGENTS.md`).
- Auto-writing `Patch 1..7` directly into `D:/study/hoc/nest/src` or completing `labs/lesson-06-redis/my-solution.mjs` / `labs/lesson-12-transaction/homework-predictions.mine.mjs` for the student — keep those unpatched so Đạt practices Guided Recall typing by hand.
- Logging into Facebook or bypassing browser/session auth autonomously.

Constraints:
- Private repos are hosted at `https://github.com/NgoDat2003/advance.git` (`main`) and `https://github.com/NgoDat2003/nest.git` (`master`).
- Student rules (`AGENTS.md` in both repos): concise Vietnamese guidance, 1 step at a time when coaching, no Copilot/AI generation during Patch `1..7` typing unless Đạt explicitly asks for hint rungs (`0..3`).

Safety boundaries:
- Never commit `.env` or `data/.fb-browser-profile/`.
- Never fabricate test results or claim migrations applied before running against live Postgres.

## Current state
Branch: `main` (`D:/study/advance-be`) and `master` (`D:/study/hoc/nest`).
HEAD: `590ea1af33c4e6d189c4b0c22a75d72090d18f6a` (`D:/study/advance-be`), `5293ac63d0b19aae038074f61ad42d83e196c079` (`D:/study/hoc/nest`).
Working tree (`D:/study/advance-be`): dirty with pending handoff/bootstrap updates + intentionally untracked local files.
Changed files (`D:/study/advance-be`): `.claude/agent-memory/kongming/MEMORY.md` (local agent scratch — exclude from push), `HUONG_DAN_KEO_VE_LAPTOP_VE_QUE.md`.
Untracked files (`D:/study/advance-be`): `setup-laptop-all.ps1`, `plans/handoffs/laptop-3day-sprint-full-setup-20261128-1735.md`, plus local-only `.claude/agent-memory/kongming/project-curriculum-report-traps.md`, `.mcp.json`, `tools/`.
Working tree (`D:/study/hoc/nest`): dirty with `.env.example`, `docker-compose.yml`, `setup-laptop-all.ps1`, `HUONG_DAN_KEO_VE_LAPTOP_VE_QUE.md`, `plans/handoffs/laptop-3day-sprint-full-setup-20261128-1735.md`.
Intentional local modifications: yes — `.env.example`, `docker-compose.yml`, `setup-laptop-all.ps1`, `HUONG_DAN_KEO_VE_LAPTOP_VE_QUE.md`, and this handoff are being committed/pushed immediately after validation; `.mcp.json`, `tools/`, and `.claude/agent-memory/` remain local only.

## Decisions and rationale
- Decision: Do not commit desktop `.env` plaintext secrets to Git; instead push complete `.env.example` + `docker-compose.yml` + `setup-laptop-all.ps1` that auto-generates `.env` with fresh cryptographic hex keys. Rationale: satisfies `GEMINI.md` secret protection while giving 100% zero-effort laptop onboarding. Alternative rejected: committing raw `.env` to Git (violates secret hygiene and GitHub push protection). Reference: `D:/study/hoc/nest/src/shared/config.ts`.
- Decision: Standardize laptop runtime on `docker-compose.yml` (`postgres:17-alpine` on `:5436`, `redis:7-alpine` on `:6380`) with `PORT=4000` (`stress-cache.js` and `main.ts` expect `4000`; `config.ts` validates `PORT`, `DATABASE_URL`, `ACCESS_TOKEN_SECRET`, `ACCESS_TOKEN_EXPIRES_IN`, `REFRESH_TOKEN_SECRET`, `REFRESH_TOKEN_EXPIRES_IN`, `SECRET_API_KEY`, `REDIS_HOST`, `REDIS_PORT`). Desktop `.env` previously pointed `DATABASE_URL` at `[REDACTED:db-url]` (`localhost:5432/ecom`), which would fail on a fresh laptop without local Postgres `:5432`. Rationale: Docker `:5436` guarantees portability across machines. Alternative rejected: assuming preinstalled Windows PostgreSQL on `:5432`.
- Decision: Defer Facebook browser login and token configuration for `career-ops` FB Group Radar (`local/fb-groups/`) to user setup tomorrow. Rationale: `.fb-browser-profile` holds personal cookies and cannot be safely synced; login flows cannot be bypassed by an agent.

## Work performed
- Probed live git state on `D:/study/advance-be` (`main` at `590ea1af33c4e6d189c4b0c22a75d72090d18f6a`) and `D:/study/hoc/nest` (`master` at `5293ac63d0b19aae038074f61ad42d83e196c079`).
- Inspected `D:/study/hoc/nest/.env` (`[REDACTED:db-url]` and `[REDACTED:env-value]`) against `D:/study/hoc/nest/src/shared/config.ts` (`configSchema`) and confirmed required keys: `PORT`, `DATABASE_URL`, `ACCESS_TOKEN_SECRET`, `ACCESS_TOKEN_EXPIRES_IN`, `REFRESH_TOKEN_SECRET`, `REFRESH_TOKEN_EXPIRES_IN`, `SECRET_API_KEY`, optional `API_SECRET`, `REDIS_HOST`, `REDIS_PORT`.
- Copied `docker-compose.yml` from `D:/study/nest/docker-compose.yml` to `D:/study/hoc/nest/docker-compose.yml`.
- Created `D:/study/hoc/nest/.env.example` covering all required `configSchema` variables plus `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`, and `PAYMENT_WEBHOOK_SECRET`.
- Authored and mirrored `setup-laptop-all.ps1` across both `D:/study/advance-be` and `D:/study/hoc/nest` (`[System.Management.Automation.Language.Parser]::ParseFile` -> `0` parse errors).
- Updated `HUONG_DAN_KEO_VE_LAPTOP_VE_QUE.md` Section 5 with the 1-command script and handoff continuation prompt.

2 redactions applied.

## Verification
| Check | Command | Outcome | When |
|---|---|---|---|
| Cockpit HTML 140Q integrity | Inline Node audit on `brainstorm-261127-fulltime-7day-sprint-ultra.html` | Pass (`162` rows, `22` skipped, `140` active, `7` sample boxes, `0` stale links, `jsSyntaxValid: true`) | After Day 5–7 HTML edits |
| PowerShell bootstrap parser | `[System.Management.Automation.Language.Parser]::ParseFile('D:\study\advance-be\setup-laptop-all.ps1', ...)` | Pass (`ps1_parse_errors=0`) | After writing `setup-laptop-all.ps1` |
| Initial Nest push | `git -C D:\study\hoc\nest push origin master` | Pass (`a47d393..5293ac6`, `25` files, `0` env/oversized files) | Before final handoff commit |
| Initial Advance push | `git -C D:\study\advance-be push origin main` | Pass (`655dee2..590ea1a`, `411` files, `9.77 MB`, `0` forbidden/oversized) | Before final handoff commit |

Not run:
- End-to-end execution of `setup-laptop-all.ps1` on the target hometown laptop (cannot run on the destination machine until user opens it there).
- `pnpm test` and `pnpm build` in `D:/study/hoc/nest` (not run during this packaging session; agent on the laptop must verify after `docker compose up -d` and `.env` creation).
- Docker container startup & `prisma migrate` on the laptop (`docker compose up -d` depends on Docker Desktop running on the laptop).

## Open risks and blockers
- Type: dependency. Owner: user. Impact: `career-ops` FB group scanning requires the user to sign into Facebook (or supply FB token) tomorrow inside Chrome on the laptop (`local/fb-groups/`). Dashboard viewing (`fb-tracker.mjs serve --port 4321`) works immediately offline without FB login.
- Type: risk. Owner: laptop coding agent. Impact: `D:/study/hoc/nest` currently uses `docker-compose.yml` Postgres port `5436`. If the laptop's Docker is already populated with an earlier DB or empty volume, check `npx prisma migrate status` and push/seed schema (`npx prisma db push && pnpm db:seed` only if DB is empty) before running Patch `1..7` or `labs/lesson-12-transaction`.
- Type: risk. Owner: laptop coding agent. Impact: Desktop `.env` used `localhost:5432/ecom`; `labs/lesson-12-transaction` needs `PG_URL` pointing to running Postgres (`:5436` with Docker credentials `nest`/`nest_dev_pw`/`nest_ecom` or laptop's local Postgres). Verify connection string before grading Day 2 homework.

## Exact next actions
1. **First safe step** — Verify repo state (`git -C D:\study\advance-be status -sb`, `git -C D:\study\hoc\nest status -sb`), then execute `powershell -ExecutionPolicy Bypass -File D:\study\advance-be\setup-laptop-all.ps1` to pull latest commits, auto-create `D:\study\hoc\nest\.env`, restore `D:\study\career-ops`, install packages, run `npx prisma generate`, and bring up Docker Postgres (`:5436`) + Redis (`:6380`).
2. Confirm database & app readiness inside `D:\study\hoc\nest`: inspect `docker compose ps`, verify Postgres schema state (`npx prisma db push` and `pnpm db:seed` if fresh empty container), run `pnpm build` and `pnpm test` (specifically confirming existing unit tests pass without modifying `src/`).
3. Launch or smoke-check `D:\study\career-ops\local\fb-groups\fb-tracker.mjs serve --port 4321` so the user can view saved JDs/CVs immediately (leaving Facebook login/token configuration for the user tomorrow).
4. Verify Day 1 & Day 2 lab connectivity (`labs/lesson-06-redis` against Redis `:6380`, `labs/lesson-12-transaction` against Postgres) without solving the `TODO` exercises.
5. Present a concise checklist to Đạt in Vietnamese with direct file links to the 140-question cockpit HTML and start Day 1 when ready.

## Source pointers
- `D:/study/advance-be/setup-laptop-all.ps1`
- `D:/study/advance-be/HUONG_DAN_KEO_VE_LAPTOP_VE_QUE.md`
- `D:/study/advance-be/plans/reports/brainstorm-261127-fulltime-7day-sprint-ultra.html`
- `D:/study/advance-be/plans/reports/brainstorm-261127-fulltime-7day-sprint-ultra.md`
- `D:/study/advance-be/plans/reports/phong-on-phong-van-fullstack-260-cau.html`
- `D:/study/advance-be/career-ops-laptop-pack/restore-career-ops-on-laptop.ps1`
- `D:/study/hoc/nest/.env.example`
- `D:/study/hoc/nest/docker-compose.yml`
- `D:/study/hoc/nest/src/shared/config.ts`
- `D:/study/hoc/nest/AGENTS.md`
- `D:/study/hoc/nest/CLAUDE.md`
- `https://github.com/NgoDat2003/advance.git`
- `https://github.com/NgoDat2003/nest.git`
- `https://github.com/career-ops-hq/career-ops.git`
