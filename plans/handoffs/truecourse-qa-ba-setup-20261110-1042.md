---
handoff-version: 1
generated: 2026-11-10T03:42:00Z
generator: ak:handoff@2.0.0
focus: "lại đi để sang claude làm tiếp dùng omp hiện tại sợ ban acc quá"
workspace: D:/study/advance-be
branch: main
head: b21919eb3791d11fb28cbc17a9c1b03aef3165a9
---

# HANDOFF: TrueCourse QA & Reverse-BA Setup with Official Antigravity CLI (`agy.exe`)

## Mission and current status
Focus: "lại đi để sang claude làm tiếp dùng omp hiện tại sợ ban acc quá".
Desired outcome: Run an out-of-repo, zero-import AI QA & Product Spec verification platform (`truecourse-ai/truecourse`) on the local Windows machine, powered strictly through the official Google Antigravity IDE CLI binary (`C:\Users\DAT\AppData\Local\agy\bin\agy.exe` via `tools/agy-bridge.mjs` — NEVER routing through `omp` to avoid account ban risks), connected to the user's projects (`D:\study\job\quan-ly-hop-dong` and `D:\study\advance-be\omnipos-finledger-hub`), plus optional reverse-engineering of source code (`src/`) into BA specification files (`.md`) with interactive Option A/B/C ambiguity resolution.
Done:
- Researched and documented top open-source QA & Code-to-BA reverse-engineering repos (`anrylu/infer-spec`, `AI-Unified-Process/marketplace`, `github/spec-kit`, `NihadMemmedli/quorvex_ai`, `EvolvingAgentsLabs/qa`, `truecourse-ai/truecourse`, `dmux/speckit-assistant`) in `plans/reports/research-261109-qa-code-to-ba-reverse-spec-repos.md`.
- Packed and evaluated `truecourse-ai/truecourse` (`457` files, `1,426,404` tokens) in `plans/reports/truecourse-pack/truecourse-scoped-pack.md` and `plans/reports/research-261110-truecourse-full-evaluation.md`.
- Cloned official `truecourse-ai/truecourse` into `tools/truecourse`, built all 19 packages (including `ee/` Enterprise features: multiple workspaces and document connections), installed Playwright Chromium, and started PostgreSQL 16 (`truecourse-db-1`) on port `5435` (avoiding port `5432` Windows Service `postgres.exe`, `5433` `quan-ly-hop-dong-postgres-1`, and `5434` `omnipos-hub-pg`).
- Patched `tools/truecourse/apps/dashboard/server/src/services/run-clone.service.ts` to exclude `node_modules`, `.next`, and `.turbo` during `fs.cpSync` on Windows so local folder copies do not fail with `EPERM: operation not permitted, symlink`.
- Removed `omp` gateway usage completely and created `tools/agy-bridge.mjs` (`http://127.0.0.1:4010/v1`), which routes `/v1/messages` directly to the official `C:\Users\DAT\AppData\Local\agy\bin\agy.exe` binary (`gemini-3.8-flash-high` primary, `gemini-4-argon-high` fallback).
- Connected `D:\study\job\quan-ly-hop-dong` (`local/quan-ly-hop-dong`) into TrueCourse, synced `94` Markdown documents, and started the `context.scan` (`Document scan`) background job (`7d83eecc-2cb9-4978-9b11-69c78a513767`).
Remaining:
- Monitor or finalize the `context.scan` and `repo.guard-setup` jobs for `local/quan-ly-hop-dong` in TrueCourse (`http://localhost:3000`).
- Optionally generate a consolidated reverse-engineered Business Spec (`.md`) directly from the 13 backend modules in `D:\study\job\quan-ly-hop-dong\apps\api\src\modules` (`lease-contracts`, `payment-schedules`, `payment-anchor`, `sap-export`, `sap-master-data`, `alerts`, `dashboard`, `audit-logs`, `access-control`, etc.) and exclude the stale base-template `README.md` from TrueCourse's Context source so TrueCourse does not flag false conflicts against the old skeleton README.
Urgency: high (session handoff requested immediately to switch away from `omp` runtime).

## Scope and guardrails
Workspace: `D:/study/advance-be` (with external read-only local repository connection to `D:/study/job/quan-ly-hop-dong`).
In scope:
- `tools/truecourse/` (local TrueCourse installation and configuration)
- `tools/agy-bridge.mjs` and `tools/start-truecourse.ps1`
- `.mcp.json` and `.gitignore` in `D:/study/advance-be`
- Reverse-engineered BA documentation or Context source configuration for `local/quan-ly-hop-dong`
Out of scope:
- Modifying source code or running `git commit` / `git push` inside `D:/study/job/quan-ly-hop-dong` without explicit user permission (strictly forbidden by `D:/study/job/quan-ly-hop-dong/CLAUDE.md`).
Constraints:
- **NEVER route LLM calls through `omp` (`omp auth-gateway` or `omp` CLI)** — the user explicitly forbade using `omp` due to account ban risk. Always use `C:\Users\DAT\AppData\Local\agy\bin\agy.exe` (`tools/agy-bridge.mjs`) or official Claude Code / Antigravity IDE directly.
- **Project-Local Only**: All generated files, runtime directories (`TRUECOURSE_RUNTIME_DIR=D:/study/advance-be/tools/truecourse/.runtime`), reports, and scripts MUST stay inside `D:/study/advance-be`. Never write to `~` or global folders.
Safety boundaries:
- Do not modify or commit inside `D:/study/job/quan-ly-hop-dong` without explicit user approval.
- Do not expose any credentials or tokens in reports or logs.

## Current state
Branch: `main`
HEAD: `b21919eb3791d11fb28cbc17a9c1b03aef3165a9`
Working tree: dirty (intentional local setup changes)
Changed files:
- `M .gitignore` (added `/tools/truecourse/` exclusion)
Untracked files:
- `?? .mcp.json` (project-local MCP config pointing to `http://localhost:3001/mcp`)
- `?? plans/261031-1651-lesson-06-redis-teacher-guide/.claude/`
- `?? plans/reports/brainstorm-261110-truecourse-local-setup.md`
- `?? plans/reports/research-261109-qa-code-to-ba-reverse-spec-repos.md`
- `?? plans/reports/research-261110-truecourse-full-evaluation.md`
- `?? plans/reports/truecourse-pack/`
- `?? tools/` (`tools/agy-bridge.mjs`, `tools/start-truecourse.ps1`, and `tools/truecourse/` which is gitignored)
Intentional local modifications: yes

## Decisions and rationale
- **Use official `truecourse-ai/truecourse` verbatim instead of an AI-built custom web app** — User wanted a proven, real open-source multi-project QA & Spec platform rather than a custom prototype — Rejected building a scratch web studio — `plans/reports/brainstorm-261110-truecourse-local-setup.md`.
- **Route local Gemini/Antigravity model calls strictly through `C:\Users\DAT\AppData\Local\agy\bin\agy.exe` via `tools/agy-bridge.mjs` (`http://127.0.0.1:4010/v1`)** — User does not have a paid Google AI Studio API key and explicitly forbade routing through `omp` to prevent account bans — Rejected `tools/omp-gemini-gateway.mjs` (deleted) — `tools/agy-bridge.mjs`.
- **Run TrueCourse PostgreSQL 16 on port `5435`** — Port `5432` is occupied by Windows Service `postgres.exe` (PID `6932`), port `5433` by `quan-ly-hop-dong-postgres-1`, and port `5434` by `omnipos-hub-pg` — Rejected default `5432` mapping — `tools/truecourse/docker-compose.yml`.
- **Filter out `node_modules`, `.next`, `.turbo` in `createRunCopy`** — On Windows without Administrator symlink privileges, copying `.pnpm` symlinks inside `D:\study\job\quan-ly-hop-dong\node_modules` throws `EPERM: operation not permitted, symlink` — Rejected raw unfiltered `fs.cpSync` — `tools/truecourse/apps/dashboard/server/src/services/run-clone.service.ts`.

## Work performed
- Cloned `https://github.com/truecourse-ai/truecourse.git` into `tools/truecourse`, ran `pnpm install`, installed Playwright Chromium (`pnpm --filter @truecourse/guard-runner exec playwright install chromium`), and ran `pnpm build` (19/19 packages built, including `@truecourse/ee-server`).
- Configured `tools/truecourse/.env` with `POSTGRES_PORT=5435`, `DATABASE_URL=[REDACTED:db-url]`, `TRUECOURSE_SECRET_KEY=[REDACTED:env-value]`, `TRUECOURSE_MODE=local`, `TRUECOURSE_RUNTIME_DIR=D:/study/advance-be/tools/truecourse/.runtime`, `POSTHOG_DISABLED=1`, and `TRUECOURSE_GUARD_VISUAL_JUDGE=1`.
- Started Docker container `truecourse-db-1` on `127.0.0.1:5435`, TrueCourse server on `http://127.0.0.1:3001`, TrueCourse Vite Web UI on `http://localhost:3000`, and `tools/agy-bridge.mjs` on `http://127.0.0.1:4010/v1`.
- Saved LLM configuration in TrueCourse (`PATCH /api/llm/config`) with `provider: "anthropic"`, `baseURL: "http://127.0.0.1:4010/v1"`, `apiKey: "[REDACTED:api-key]"`, `model: "gemini-3.8-flash-high"`, and `fallbackModel: "gemini-4-argon-high"`.
- Connected local repository `D:\study\job\quan-ly-hop-dong` (`local/quan-ly-hop-dong`) via `POST /api/local/repos` and added its Markdown documentation source (`repo-local-quan-ly-hop-dong`) via `POST /api/context/sources`, syncing `94` documents and starting `context.scan` (`jobId: 7d83eecc-2cb9-4978-9b11-69c78a513767`).
3 redactions applied.

## Verification
| Check | Command | Outcome | When |
|---|---|---|---|
| TrueCourse API Health | `curl -s http://127.0.0.1:3001/api/health` | `{"status":"ok"}` (200 OK) | 2026-11-10T03:30Z |
| TrueCourse Web UI | `curl -s http://localhost:3000` | `200 OK` (`<title>TrueCourse</title>`) | 2026-11-10T03:00Z |
| Official `agy.exe` Bridge Health & Live Probe | `curl -s http://127.0.0.1:4010/health` & `PATCH http://127.0.0.1:3001/api/llm/config` | `200 OK` — live probe passed via `agy.exe` and stored config in DB | 2026-11-10T03:19Z |
| `quan-ly-hop-dong` Doc Sync (Windows symlink fix) | `curl -s http://127.0.0.1:3001/api/context/sources` | `status: "synced"`, `docCount: 94` | 2026-11-10T03:36Z |
| `context.scan` Job Execution via `agy.exe` | `curl -s http://127.0.0.1:3001/api/jobs?active=1` | `status: "running"`, `progress: "Tagging doc areas (12/81 docs)"` | 2026-11-10T03:38Z |

Not run:
- Full end-to-end `Flow generation` and `Flow run` on `local/quan-ly-hop-dong` — waiting for the in-progress `context.scan` job (`7d83eecc-2cb9-4978-9b11-69c78a513767`) to finish scanning the 81 documents first.

## Open risks and blockers
- Type: risk. Owner: successor agent / user. Impact: `D:\study\job\quan-ly-hop-dong\README.md` still contains stale base-template text claiming *"only the User table and `/login` screen exist"*, which contradicts the 13 real modules implemented under `apps/api/src/modules/` (`lease-contracts`, `payment-schedules`, `sap-export`, etc.) and the 80 plan files under `plans/`. TrueCourse's `Document scan` will likely surface this contradiction under `Context › Conflicts` (or `README.md` can be excluded from the Context source).
- Type: risk. Owner: successor agent. Impact: TrueCourse's `Document scan` only extracts business `Claims` from `.md` / OpenAPI files (`docs/`, `plans/`), not directly from undocumented `.ts` files in `src/`. If the user wants a complete BA Spec file reverse-engineered directly from `D:\study\job\quan-ly-hop-dong\apps\api\src\modules` with Option A/B/C ambiguity prompts, the successor agent should generate that `.md` spec from `src/` (using `/reverse-engineer` or `/inferspec-scan` patterns) and feed it into TrueCourse.

## Exact next actions
1. **First safe step** — Run `curl -s http://127.0.0.1:3001/api/jobs` and `curl -s http://127.0.0.1:3001/api/context/sources` to check whether the `context.scan` job (`7d83eecc-2cb9-4978-9b11-69c78a513767`) has completed and inspect any detected `Conflicts` at `http://localhost:3000`.
2. If services were stopped after reboot, start Postgres (`5435`), `tools/agy-bridge.mjs` (`4010`), and TrueCourse (`3000`/`3001`) using `powershell -ExecutionPolicy Bypass -File tools/start-truecourse.ps1`.
3. Ask the user if they want to reverse-engineer a consolidated BA Specification Markdown file (plus Option A/B/C ambiguity table) directly from the 13 modules in `D:\study\job\quan-ly-hop-dong\apps\api\src\modules` and feed it into TrueCourse's Context source (while excluding the stale root `README.md`).
4. Trigger or verify `Flow setup` (`repo.guard-setup`) and `Flow generation` (`repo.guard-generate`) for `local/quan-ly-hop-dong` on `http://localhost:3000`.

## Source pointers
- `plans/reports/research-261109-qa-code-to-ba-reverse-spec-repos.md`
- `plans/reports/research-261110-truecourse-full-evaluation.md`
- `plans/reports/brainstorm-261110-truecourse-local-setup.md`
- `plans/reports/truecourse-pack/truecourse-scoped-pack.md`
- `tools/agy-bridge.mjs`
- `tools/start-truecourse.ps1`
- `tools/truecourse/.env`
- `tools/truecourse/docker-compose.yml`
- `tools/truecourse/apps/dashboard/server/src/services/run-clone.service.ts`
- `.mcp.json`
