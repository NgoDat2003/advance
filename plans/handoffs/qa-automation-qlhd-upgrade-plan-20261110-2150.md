---
handoff-version: 1
generated: 2026-11-10T21:52:00+07:00
generator: ak:handoff@2.1.0
focus: "tổng kết session này phân tích đc những gì (không tạo sẵn plan)"
workspace: D:/study/advance-be
branch: main
head: b21919eb3791d11fb28cbc17a9c1b03aef3165a9
---

# HANDOFF: Tổng kết phân tích `qa-automation`, đối chiếu 21 repo QA/Reverse-BA & bài toán áp dụng cho `quan-ly-hop-dong`

## Mission and current status
Focus: "tổng kết session này phân tích đc những gì (không tạo sẵn plan)".

Outcome: Cung cấp toàn bộ dữ kiện phân tích chuyên sâu từ phiên làm việc này (kiến trúc thật của `D:/study/qa-automation`, so sánh với 21 repo开源/outsource đã khảo sát, 6 lỗi nội tại phát hiện trong code, bức tranh Full-Auto 7 chặng kỳ vọng, cơ chế chống "ngợp bug" khi chạy vào dự án thật `D:/study/job/quan-ly-hop-dong`, và các khoảng trống công nghệ cần bù đắp) để session Claude tiếp theo đọc và tự thiết kế plan triển khai.

Done:
- Đã chạy `/ak:scout --ultra` (5 `Explore` subagents song song + 1 `kongming` Verifier, `union=30/32`) mổ xẻ toàn bộ repo `D:/study/qa-automation` (`https://github.com/CiaoTadaVN/qa-automation.git`).
- Đã đối chiếu trực diện `qa-automation` với 21 repo QA/QC & Reverse-BA ở phiên trước (`truecourse`, `AIUP`, `infer-spec`, `spec-kit`, `MinhThang1009/dotclaude` (`audit-logic`), `Rune-kit/rune`, `schemathesis`, `semgrep`, `desloppify`, `stryker-js`).
- Đã xác định rõ mục tiêu test thực tế là **`quan-ly-hop-dong` (`qlhd` tại `D:/study/job/quan-ly-hop-dong`)** gồm 15 module nghiệp vụ, KHÔNG phải `omnipos-finledger-hub`.
- Đã phân tích và chốt giải pháp cho nỗi sợ **"chạy tool ra mấy chục / mấy trăm con bug gây ngợp (alert fatigue)"** bằng bộ lọc 3 tầng (**Module-by-Module + Gom nhóm Root-Cause + Quy tắc "5 + 5"**).

Remaining:
- Session Claude tiếp theo đọc bản tổng kết phân tích này để tự lên kế hoạch (`/ak:plan`) nâng cấp `D:/study/qa-automation` cho `D:/study/job/quan-ly-hop-dong`.

Urgency: normal.

## Scope and guardrails
Workspace: `D:/study/advance-be` (nơi lưu tài liệu/báo cáo), `D:/study/qa-automation` (repo tool QA cần nâng cấp), và `D:/study/job/quan-ly-hop-dong` (dự án mục tiêu cần test).
In scope:
- Tổng hợp đầy đủ kết quả phân tích kỹ thuật, kiến trúc, lỗ hổng hiện tại của `qa-automation`, và yêu cầu thực tế của `quan-ly-hop-dong`.
Out of scope:
- Không áp đặt hay viết sẵn implementation plan trong tài liệu handoff này (để Claude tự lập plan ở phiên sau).
- Không test trên `omnipos-finledger-hub` (vì chưa có nghiệp vụ hoàn chỉnh).
Constraints:
- **100% Out-of-Repo đối với `quan-ly-hop-dong`**: Theo `D:/study/job/quan-ly-hop-dong/CLAUDE.md`, tuyệt đối không sửa code, không commit/push hay cài thêm thư viện rác vào trong repo `quan-ly-hop-dong`. Mọi hoạt động đọc code và bắn test từ `D:/study/qa-automation` sang đều đứng ngoài repo.
- **Zero `omp` LLM Routing**: Tuyệt đối không route lệnh gọi LLM qua `omp` (`omp auth-gateway`).
- **Port Isolation (`K-01`)**: `quan-ly-hop-dong` chạy Web ở port `3000`, API ở port `4000`, PostgreSQL ở port `5433`, Redis `6379`, MinIO `9000/9001`.
Safety boundaries:
- Không chạy các lệnh phá hủy dữ liệu (`DROP`, `TRUNCATE`, `prisma migrate reset`) lên DB `quan-ly-hop-dong`.

## Current state
Branch: `main` (`D:/study/advance-be`); `feat/core-layer` (`D:/study/qa-automation`); `main` (`D:/study/job/quan-ly-hop-dong`)
HEAD: `b21919eb3791d11fb28cbc17a9c1b03aef3165a9` (`D:/study/advance-be`); `562134a1b82d3df07b815869f7742321edfa54c9` (`D:/study/qa-automation`); `6da8c365fb658f8a45ec442069031058e73faa9f` (`D:/study/job/quan-ly-hop-dong`)
Working tree: dirty (`D:/study/advance-be` có các file báo cáo nghiên cứu/visuals; `D:/study/qa-automation` có thư mục untracked `plans/`)
Changed files:
- `.gitignore`
- `README.md`
- `TONG_QUAN_KHOA_HOC_ADVANCED_BACKEND.md`
Untracked files:
- `plans/reports/scout-261110-qa-automation-ultra.html`
- `plans/reports/brainstorm-261110-full-auto-qa-engine.html`
- `plans/reports/research-261109-qa-code-to-ba-reverse-spec-repos.md`
- `plans/reports/research-261110-1058-qa-qc-senior-flow.html`
- `plans/visuals/explain-qa-automation-scout-ultra.html`
- `plans/visuals/brainstorm-full-auto-qa-engine.html`
- `D:/study/qa-automation/plans/reports/scout-qa-automation-full-report.md`
- `D:/study/qa-automation/plans/visuals/scout-qa-automation-full-report.html`
Intentional local modifications: yes

## Decisions and rationale

| Decision | Rationale | Alternative rejected | Reference |
| :--- | :--- | :--- | :--- |
| **1. `D:/study/qa-automation` có gì mạnh hơn 21 repo开源 đã tìm?** | Phần giá trị nhất nằm ở **4 bộ Claude Code Skills trong `.claude/commands/`** (`/setup-project`, `/gen-tc`, `/review-tc`, `/implement-feature`) kết hợp với `runner.py` đa luồng và `FailureClassifier`. Đặc biệt: `/gen-tc` áp dụng toán học (Pairwise + 3-point BVA + Negative Library + công thức `totalPlanned = clamp(acBullets * 2 + 2, 8, 18)`); `/review-tc` chấm 36 tiêu chí Rubric độc lập; `/implement-feature` (Phase 7b) bật Playwright thật lên crawl DOM qua **8 trạng thái UI** trước khi sinh Page Object để chống bịa locator, và Phase 10 (`update_skill.py`) tự vá lại skill sau khi học pattern mới. Không có repo开源 nào trong 21 repo có sẵn pipeline 4 skill khép kín này. | Vứt bỏ `qa-automation` để dùng rời rạc từng repo开源. | `D:/study/qa-automation/.claude/commands/` |
| **2. Điểm mù lớn nhất của `qa-automation` so với nhóm repo Reverse-BA (`AIUP`, `infer-spec`, `dotclaude/audit-logic`) là gì?** | `qa-automation` mặc định **phải có sẵn tài liệu BA chuẩn (`docs/specs/<UC-ID>.md`)** làm đầu vào cho `/gen-tc`. Nếu dự án chưa có BA spec hoặc BA spec lệch với code thật, `/gen-tc` sẽ dừng lại (`stages/0-clarify.md`). Ngoài ra, nếu chỉ đọc code để sinh test mà không audit logic trước thì code sai đâu tool sẽ viết test Pass theo cái sai đó (**Garbage-In, Garbage-Out**). Do đó cần bổ sung tầng **Stage `-1` (Đọc code dịch ngược ra BA Spec + Audit logic/bảo mật trước khi viết test)**. | Chạy thẳng `/gen-tc` khi chưa có BA Spec hoặc chưa kiểm toán logic code. | `plans/reports/scout-261110-qa-automation-ultra.html` |
| **3. Mục tiêu áp dụng thực tế là dự án `quan-ly-hop-dong` (`qlhd`)** | `quan-ly-hop-dong` (`D:/study/job/quan-ly-hop-dong`) là hệ thống thực tế có đầy đủ 15 module Backend (`lease-contracts`, `payment-schedules`, `payment-anchor`, `sap-export`, `sap-master-data`, `auth`, `access-control`, `audit-logs`, `alerts`, `dashboard`, `geo`, `storage`, `users`, `auth-sessions`, `health`). Trong khi đó `omnipos-finledger-hub` mới chỉ là khung bài tập. | Mang tool đi test trên `omnipos-finledger-hub`. | Thảo luận trực tiếp với Đạt trong phiên brainstorm |
| **4. Giải quyết triệt để nỗi sợ "chạy ra mấy chục / mấy trăm con bug gây quãi (Alert Fatigue)"** | Các công cụ quét tự động truyền thống quét toàn repo một lượt và trộn lẫn lỗi cú pháp/style/lint với bug nghiệp vụ nên nhả ra 100–200 dòng cảnh báo vô hồn. Giải pháp đã thống nhất là **Cổng Lọc Chống Ngợp 3 Tầng (Anti-Fatigue Triage Gate)**: <br/>1. **Chỉ chạy theo từng Module (Module-by-Module)**, không bao giờ quét cả 15 module cùng lúc.<br/>2. **Gom nhóm theo Nguyên nhân gốc (Root-Cause Deduplication)** (ví dụ 12 API quên chặn trạng thái `PAID` thì gom thành 1 vấn đề duy nhất).<br/>3. **Quy tắc Trần cứng "5 + 5" (Hard Cap)**: Vứt bỏ 100% lỗi style/code smell; mỗi module chỉ được phép xuất tối đa **5–8 Bug P0/P1 thật sự làm sai tiền/lủng quyền/sập 500 (kèm payload tái hiện)** + tối đa **5 Câu hỏi trắc nghiệm Option A/B/C** cho các điểm code mập mờ để con người tích chọn trong 30 giây. | Quét toàn bộ repo một lần hoặc xuất danh sách hàng chục/hàng trăm cảnh báo thô. | `plans/reports/brainstorm-261110-full-auto-qa-engine.html` |
| **5. Các khoảng trống công nghệ (Stack Mismatch) giữa `qa-automation` hiện tại và `quan-ly-hop-dong`** | `qa-automation` hiện đang gắn chặt với dự án cũ (**Minh Tuấn Mobile**: giao diện **Frappe ERP** dùng selector `input[data-fieldname]`, `.awesomplete`, `.msgprint`, kèm nhánh Appium Android). Trong khi `quan-ly-hop-dong` dùng **Next.js 15/16 + React 19 + shadcn/ui (`@radix-ui/*`, `@base-ui/react`) + TanStack Table + React Hook Form/Zod + Sonner toast** ở Frontend, và **NestJS 10 + Prisma 7 + PostgreSQL (`5433`) + Passport-JWT Cookie/Bearer + PBAC `@RequirePermissions()`** ở Backend. Ngoài ra `qa-automation` hiện chưa có `DbClient` (chọc SQL kiểm tra bất biến DB sau khi gọi API/UI) và chưa có `ConcurrencyRunner` (bắn đa luồng kiểm tra Race Condition). | Giữ nguyên cấu hình Frappe ERP của `minhtuan` để chạy cho `qlhd`. | `D:/study/qa-automation/.claude/commands/implement-feature.md` |

## Tổng hợp 6 lỗi nội tại (Bugs) đã phát hiện trong `D:/study/qa-automation`

Khi mổ xẻ source code của `D:/study/qa-automation` (nhánh `feat/core-layer`, commit `562134a`), phiên này đã phát hiện chính xác **6 lỗi có sẵn trong repo** cần lưu ý khi lên plan:

1. **Crash trình duyệt mặc định tại `core/config_loader.py:110` & `core/driver/playwright_client.py:29`**:
   - `config_loader.py:110` gán mặc định `platform = userdata.get("platform", "android")` và `browser = userdata.get("browser", "chrome")`. Khi truyền `"chrome"` sang `PlaywrightContext.start()` (`getattr(self._playwright, "chrome")`), Playwright quăng lỗi `AttributeError: 'Playwright' object has no attribute 'chrome'` (Playwright chỉ nhận `"chromium"`, `"firefox"`, `"webkit"`).
2. **Lỗi `.gitignore:15` chặn nhầm thư mục cấu hình môi trường**:
   - Dòng 15 trong `.gitignore` viết `env/` (không có dấu `/` ở đầu) làm Git bỏ qua luôn `config/env/<customer>/**`. Khi chạy test, `ConfigLoader` rơi về `config/env/default/qa.yaml` (file này không có nhánh `web:`) dẫn tới lỗi `KeyError: 'web'` tại `screens/web/minhtuan/erp/login/login_page.py:28`.
3. **Lệch tên biến URL trong `steps/web/minhtuan/storefront/`**:
   - `steps/web/minhtuan/storefront/login_steps.py:9` đọc `config.env_config["web"]["sf_base_url"]`, nhưng `steps/web/minhtuan/storefront/home_steps.py:9` lại đọc `config.env_config["app"]["web_base_url"]` (key không tồn tại trong YAML).
4. **Unit test `tests/test_runner.py:22` bị gãy do lệch chữ ký hàm**:
   - `tests/test_runner.py:22` gọi `build_worker_env(worker_id=2, udid="emulator-5556", appium_port=4725, system_port=8202)` nhưng hàm `build_worker_env(worker_id: int)` trong `runner.py:25` đã đổi sang chỉ nhận 1 tham số `worker_id`.
5. **Trùng lặp 2 class `ApiClient`**:
   - `core/driver/api_client.py` là bản đầy đủ (có `urllib3.Retry`, che mật khẩu/token trong log, ép kiểu Pydantic `.model()`, và `PlaywrightApiClient` dùng chung cookie với trình duyệt), trong khi `api/clients/api_client.py` là bản sơ sài bị trùng lặp nhưng `AuthClient` (`api/clients/auth_client.py`) vẫn đang import bản sơ sài này.
6. **Bất tương thích lệnh trên Windows & nhánh `origin/TADA-Playwright`**:
   - `.pre-commit-config.yaml:27` và `lint/check_tc_ids.py:1` gọi cứng `python3` và `.venv/bin/activate` (gây lỗi trên Windows `.venv\Scripts\python.exe`).
   - Ngoài ra trên remote còn có nhánh `origin/TADA-Playwright` (`eb47908`) cần kiểm tra đối chiếu với `feat/core-layer` (`562134a`).

## Bức tranh tổng thể 7 Chặng sau khi nâng cấp (đã chốt với Đạt)

1. **Chặng 0 — Khởi tạo & Học Stack dự án (`qlhd`)**: Tự đăng nhập API đa Role (`Admin`, `Contract Manager`, `Accountant`, `Viewer`) lưu `storage_state_{role}.json`, đọc OpenAPI/Swagger + `schema.prisma` để sinh Pydantic v2 models.
2. **Chặng 1 — Đọc Code dịch ngược BA Spec & Audit Logic theo từng Module (Áp dụng cổng lọc "5 + 5")**:
   - Đọc Controller + Service + DTO + Prisma + Next.js Page của **1 module chỉ định** (ví dụ `lease-contracts` hoặc `payment-schedules`).
   - Xuất báo cáo tinh gọn: **Tối đa 5–8 Bug P0/P1 có sẵn trong code** (sai công thức tiền, sửa đè kỳ thanh toán đã `PAID`, thiếu `@RequirePermissions()`, thiếu `@Transactional()`) + **Tối đa 5 câu hỏi Option A/B/C** cho chỗ nghiệp vụ mập mờ.
3. **Chặng 2 — Chốt đáp án A/B/C trong 30 giây**:
   - Đạt chọn đáp án A/B/C: chỗ nào xác nhận code sai thì đẩy vào `BUG-BACKLOG.md` (cấm viết test Pass cho code sai); chỗ nào chốt đúng thì khóa thành tài liệu BA chuẩn `UC-XXX.md` (`R -> E -> A`).
4. **Chặng 3 — Sinh Test Matrix Toán học & Kịch bản Gherkin Tiếng Việt (`/gen-tc`)**:
   - Kết hợp Pairwise + 3-point Boundary Value Analysis + Negative Library + OWASP + Ma trận phân quyền PBAC để sinh file `.feature` và bảng truy vết `<UC-ID>-trace.md`.
5. **Chặng 4 — Chấm điểm độc lập 36 tiêu chí Rubric (`/review-tc`)**:
   - Kiểm tra tự động 36 tiêu chí (`C1..C11`, `S1..S7`, `M1..M7`, `N1..N7`, `R1..R4`) + `lint/check_tc_ids.py` + `behave --dry-run`.
6. **Chặng 5 — Mở Web thật dò DOM Next.js/shadcn qua 8 trạng thái & Sinh Code Python (`/implement-feature`)**:
   - Bật Playwright thật tương tác qua 8 trạng thái trên giao diện Next.js 15 / shadcn / Radix / TanStack Table / Sonner toast để lấy đúng selector thật rồi sinh `_const.py`, `_page.py`, `_steps.py`.
7. **Chặng 6 — Thực thi Đa luồng, Bắn Race Condition, Đối chiếu SQL (`5433`) & Xuất Báo cáo Allure**:
   - Chạy `runner.py` đa luồng + bắn `ConcurrencyRunner` kiểm tra trùng lặp giao dịch + dùng `DbClient` đối조 dữ liệu trong PostgreSQL (`5433`) + phân loại lỗi tự động qua `FailureClassifier` và xuất Allure HTML (kèm video `.mp4`, Playwright trace `.zip`, ảnh chụp màn hình).

## Work performed
- Đã chạy `/ak:scout --ultra` phân tích toàn diện `D:/study/qa-automation` và đối chiếu với 21 repo QA/Reverse-BA.
- Đã xuất báo cáo HTML trực quan cho kết quả Scout tại `D:/study/advance-be/plans/reports/scout-261110-qa-automation-ultra.html`.
- Đã xuất báo cáo HTML trực quan (giao diện chữ lớn, bảng quy trình 7 chặng + bộ lọc chống ngợp bug "5 + 5") tại `D:/study/advance-be/plans/reports/brainstorm-261110-full-auto-qa-engine.html`.
- Đã rà soát danh sách 15 module thực tế của `D:/study/job/quan-ly-hop-dong/apps/api/src/modules`.
0 redactions applied.

## Verification

| Check | Command | Outcome | When |
| :--- | :--- | :--- | :--- |
| Ultra Scout Verifier Gate | `kongming` đối chứng 5 báo cáo `Explore` trên `D:/study/qa-automation` | Pass (`ultra: union=30/32 single_candidate_only=9`) | 2026-11-10 |
| Kiểm tra cấu trúc 15 module của `quan-ly-hop-dong` | Kiểm tra thư mục `D:/study/job/quan-ly-hop-dong/apps/api/src/modules` | Pass (xác nhận đủ 15 module nghiệp vụ) | 2026-11-10 |
| Git State Probes | `git rev-parse` & `git status --short` trên cả 3 repo | Pass (exit code 0) | 2026-11-10 |

Not run:
- Chưa tạo plan triển khai và chưa sửa bất kỳ dòng code nào trong `D:/study/qa-automation` (đúng theo yêu cầu chỉ tổng kết kết quả phân tích để bàn giao cho Claude).

## Open risks and blockers
- Type: risk. Owner: Claude session tiếp theo. Impact: Trên remote của `D:/study/qa-automation` có nhánh `origin/TADA-Playwright` bên cạnh `feat/core-layer`; cần so sánh diff giữa 2 nhánh này khi bắt đầu lập plan.
- Type: risk. Owner: Claude session tiếp theo. Impact: Cần đảm bảo cấu hình kết nối sang `quan-ly-hop-dong` dùng đúng cổng PostgreSQL `5433`, API `4000`, Web `3000` và tuân thủ nguyên tắc Read-Only / Out-of-Repo đối với `D:/study/job/quan-ly-hop-dong`.

## Exact next actions
1. **First safe step** — Đọc file tổng kết phân tích này (`D:/study/advance-be/plans/handoffs/qa-automation-qlhd-upgrade-plan-20261110-2150.md`) cùng báo cáo chi tiết tại `D:/study/advance-be/plans/reports/scout-261110-qa-automation-ultra.html` và `D:/study/advance-be/plans/reports/brainstorm-261110-full-auto-qa-engine.html` để nắm toàn bộ bối cảnh trước khi lên plan.

## Source pointers
- `D:/study/advance-be/plans/handoffs/qa-automation-qlhd-upgrade-plan-20261110-2150.md`
- `D:/study/advance-be/plans/reports/scout-261110-qa-automation-ultra.html`
- `D:/study/advance-be/plans/reports/brainstorm-261110-full-auto-qa-engine.html`
- `D:/study/advance-be/plans/reports/research-261109-qa-code-to-ba-reverse-spec-repos.md`
- `D:/study/qa-automation/CLAUDE.md`
- `D:/study/qa-automation/.claude/commands/setup-project/SKILL.md`
- `D:/study/qa-automation/.claude/commands/gen-tc/SKILL.md`
- `D:/study/qa-automation/.claude/commands/review-tc/SKILL.md`
- `D:/study/qa-automation/.claude/commands/implement-feature.md`
- `D:/study/qa-automation/core/config_loader.py`
- `D:/study/qa-automation/core/driver/playwright_client.py`
- `D:/study/qa-automation/core/driver/api_client.py`
- `D:/study/qa-automation/runner.py`
- `D:/study/qa-automation/tests/test_runner.py`
- `D:/study/job/quan-ly-hop-dong/CLAUDE.md`
- `D:/study/job/quan-ly-hop-dong/apps/api/src/modules`
