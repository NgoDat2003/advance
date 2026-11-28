# Báo Cáo Đánh Giá Toàn Diện Repository `truecourse-ai/truecourse` (Đóng Gói & Giải Phẫu Bằng Repomix)

- **Thời điểm thực hiện:** 2026-11-10
- **Nguồn & Phiên bản (Source / Revision):** [`https://github.com/truecourse-ai/truecourse`](https://github.com/truecourse-ai/truecourse) — nhánh `main`, commit `HEAD` `e66173d8e77e07edb17e86941672db7b4f383b88`
- **Tài liệu chính thức đối chiếu:** [`https://docs.truecourse.dev`](https://docs.truecourse.dev)
- **File Repomix Pack đã lưu:** `plans/reports/truecourse-pack/truecourse-scoped-pack.md`
- **Báo cáo phân tích lưu tại:** `plans/reports/research-261110-truecourse-full-evaluation.md`

---

## Mục Lục

1. [Báo Cáo Kết Quả Đóng Gói Repomix (Repomix Pack Summary)](#1-báo-cáo-kết-quả-đóng-gói-repomix-repomix-pack-summary)
2. [Tổng Quan `truecourse-ai/truecourse` Là Gì & Giải Quyết Bài Toán Nào?](#2-tổng-quan-truecourse-aitruecourse-là-gì--giải-quyết-bài-toán-nào)
3. [Kiến Trúc Monorepo 15 Packages Bên Trong Source Code](#3-kiến-trúc-monorepo-15-packages-bên-trong-source-code)
4. [Toàn Bộ Tính Năng Mang Lại (Giải Phẫu Từng Màn Hình & 5 Luồng Chạy Ngầm)](#4-toàn-bộ-tính-năng-mang-lại-giải-phẫu-từng-màn-hình--5-luồng-chạy-ngầm)
5. [Hệ Thống 20 Công Cụ MCP Tích Hợp Sẵn (`/mcp`) Cho Claude Code](#5-hệ-thống-20-công-cụ-mcp-tích-hợp-sẵn-mcp-cho-claude-code)
6. [Sự Thật Kỹ Thuật: Điểm Mạnh Tuyệt Đối vs. Giới Hạn Cần Biết Trước Khi Cài](#6-sự-thật-kỹ-thuật-điểm-mạnh-tuyệt-đối-vs-giới-hạn-cần-biết-trước-khi-cài)

---

## 1. Báo Cáo Kết Quả Đóng Gói Repomix (Repomix Pack Summary)

Theo chuẩn quy trình `ak-repomix`, mình đã đóng gói toàn bộ phần lõi thực thi của `truecourse-ai/truecourse` (bỏ qua thư mục `tests/fixtures`, trang marketing `apps/landing` và phần khóa bản quyền `ee/` để tập trung 100% vào kiến trúc sản phẩm Open-Source MIT):

| Chỉ số Repomix | Giá trị thực tế |
| :--- | :--- |
| **Nguồn & Commit** | `truecourse-ai/truecourse` @ `e66173d8e77e07edb17e86941672db7b4f383b88` |
| **Phạm vi Include** | `README.md`, `CLAUDE.md`, `CONTRIBUTING.md`, `packages/*/package.json`, `packages/shared/src/**/*.ts`, `packages/core/src/**/*.ts`, `packages/guard-generator/src/**/*.ts`, `packages/guard-runner/src/**/*.ts`, `apps/dashboard/server/src/**/*.ts` |
| **Phạm vi Ignore** | `tests/**`, `**/*.test.ts`, `**/*.spec.ts`, `apps/landing/**`, `ee/**` |
| **Đường dẫn Output** | `plans/reports/truecourse-pack/truecourse-scoped-pack.md` |
| **Tổng số file đóng gói** | **457 files** (kèm 3 file bị bộ lọc nhị phân loại trừ tự động: `validate.ts`, `cookies.ts`, `dependencies.ts`) |
| **Tổng dung lượng & Token** | **1,426,404 tokens** (`5,947,249` ký tự / `~5.7 MB`) |
| **Kiểm tra Bảo mật (Secretlint)** | **✔ Passed** — `0` file đáng ngờ, không lộ khoá mật khẩu hay credentials |
| **Top 5 File lớn nhất** | 1. `packages/guard-generator/src/generate.ts` (60,414 tokens)<br/>2. `packages/guard-generator/src/prompts.ts` (39,475 tokens)<br/>3. `packages/core/src/commands/guard-read.ts` (28,749 tokens)<br/>4. `packages/guard-generator/src/setup.ts` (28,113 tokens)<br/>5. `packages/shared/src/interfaces.ts` (26,039 tokens) |

---

## 2. Tổng Quan `truecourse-ai/truecourse` Là Gì & Giải Quyết Bài Toán Nào?

**TrueCourse** tự định vị là **"An IDE for Product Owners / QA Verification Engine"**. Nó giải quyết bài toán đau đầu nhất của mọi dự án phần mềm:
- Đội ngũ có **Tài liệu (PRDs, SRS, ADRs, READMEs, OpenAPI/Swagger)** và có **Source Code**.
- Nhưng không ai biết **Code hiện tại có thực sự chạy đúng như Tài liệu hứa hẹn hay không**, hay **các file Tài liệu đang tự mâu thuẫn với nhau ở chỗ nào**.

**Cách TrueCourse giải quyết (Zero-Import — Không cài bất cứ thứ gì vào code dự án của bạn):**
1. Nó đọc toàn bộ tài liệu & OpenAPI của dự án, gom thành một **Kho ngữ cảnh chuẩn (Corpus)**, tự động tìm ra các chỗ **mâu thuẫn giữa các tài liệu (Conflicts)** và bắt BA/PO bấm nút phân xử trên Web trước.
2. Nó tự động đọc **Source Code** của dự án để tìm ra cách cài đặt, cách build, cách bật server, danh sách các **Màn hình Web (Web screens)**, **API Endpoints**, **CLI Commands**, các **Dịch vụ bên thứ 3 (External dependencies)** và tự viết **Seed script** tạo tài khoản đăng nhập mẫu.
3. Nó bóc tách từng câu khẳng định trong tài liệu thành **Claims (Quy tắc nghiệp vụ)** $\rightarrow$ ghép thành các **Flows (Hành trình người dùng qua các cột mốc `M1, M2...`)** $\rightarrow$ tự viết kịch bản kiểm thử (Playwright Web, HTTP API, CLI) và **chạy thật trên sản phẩm đang sống** để thu về bằng chứng (**Ảnh chụp màn hình từng bước, Video Replay, Transcript HTTP/DB**).

---

## 3. Kiến Trúc Monorepo 15 Packages Bên Trong Source Code

Từ file đóng gói Repomix, hệ thống được chia thành **2 ứng dụng (`apps/`)** và **15 gói thư viện (`packages/`)** cực kỳ bài bản:

```mermaid
flowchart TD
    subgraph UI["Tầng Giao Diện & Điều Phối (apps/dashboard)"]
        Client["apps/dashboard/client<br/>(React 19 + Vite + Tailwind UI)"]
        Server["apps/dashboard/server<br/>(Express + WebSocket + /mcp Server)"]
    end

    subgraph Core["Tầng Động Cơ Trung Tâm (packages/core & shared)"]
        PCore["@truecourse/core<br/>(Spec Scan, Guard Setup, Generate, Adjudicate)"]
        PShared["@truecourse/shared<br/>(Schemas, Types, Work-tree Contract)"]
        PJobs["@truecourse/jobs<br/>(Background Job Queue & Workers)"]
    end

    subgraph Engine["Tầng Phân Tích Code, Sinh Test & Thực Thi"]
        PMapper["@truecourse/interface-mapper<br/>& @truecourse/source-facts<br/>(Quét AST/Code tìm Screens, APIs, CLIs)"]
        PConsolidator["@truecourse/spec-consolidator<br/>(Gom cụm tài liệu & bắt Conflicts)"]
        PGen["@truecourse/guard-generator<br/>(Biến Claims → Flows → Viết & Chứng minh Test)"]
        PRun["@truecourse/guard-runner<br/>(Chạy Web Playwright, API Sandbox, CLI PTY & Proxy)"]
    end

    subgraph Infra["Tầng AI & Lưu Trữ"]
        PLLM["@truecourse/llm + agent-loop<br/>(llm-claude-agent & llm-api)"]
        PDB["@truecourse/db + data-store<br/>(PostgreSQL 16 + Drizzle ORM)"]
    end

    Client <--> Server
    Server --> PCore & PJobs
    PCore --> PMapper & PConsolidator & PGen & PRun
    PGen & PCore --> PLLM
    Server & PCore --> PDB
```

| Nhóm | Tên Package | Nhiệm vụ cụ thể trong source code |
| :--- | :--- | :--- |
| **1. Giao diện & Server** | `apps/dashboard/client` | Giao diện Web 7 phân khu (Home, Context, Code, Flows, Agent, Notifications, Settings). |
| | `apps/dashboard/server` | Server Express cổng `3001`, quản lý WebSocket thời gian thực, Background Jobs và cổng `/mcp`. |
| **2. Lõi Nghiệp vụ** | `@truecourse/core` | Chứa toàn bộ điều phối viên: `spec-scan`, `guard-setup`, `guard-generate`, `guard-adjudicate` (phân xử lỗi), `interface-author` và `product-world`. |
| | `@truecourse/shared` | Định nghĩa toàn bộ kiểu dữ liệu chung, trạng thái Flow, cấu trúc cây thư mục tạm (`.truecourse/`). |
| **3. Đọc Tài liệu & Code** | `@truecourse/spec-consolidator` | Đọc Markdown & OpenAPI/Swagger, phân vùng theo Area, gom cụm và phát hiện mâu thuẫn (`Conflicts`). |
| | `@truecourse/interface-mapper` | Quét source code kết hợp probe thực tế để lập danh mục toàn bộ màn hình Web, đường dẫn API và lệnh CLI. |
| | `@truecourse/source-facts` | Trích xuất thông tin tĩnh từ cây mã nguồn của dự án đích. |
| **4. Sinh & Chạy Test** | `@truecourse/guard-generator` | Rút trích `Claims` $\rightarrow$ dựng `Flows` (`Milestones` & `Cases`) $\rightarrow$ viết kịch bản kiểm thử và tự chạy thử để chứng minh kịch bản đúng (`proof-grounding.ts`). |
| | `@truecourse/guard-runner` | Máy thực thi tất định (Deterministic Runner) có 3 bộ lái: `web-driver.ts` (Playwright Chromium), `api-driver.ts` (HTTP Sandbox riêng), `cli-driver.ts` (`node-pty`), kèm `external-proxy.ts` (giả lập/bơm lỗi dịch vụ thứ 3). |
| **5. AI & Hạ tầng** | `@truecourse/agent-loop` | Vòng lặp điều khiển Agent đa bước (tool-calling loop, timeout, retry, cache theo stage version). |
| | `@truecourse/llm-claude-agent` | Kết nối trực tiếp với binary `claude` (Claude Code CLI) trên máy mà không cần API key ngoài (`TRUECOURSE_LLM_TRANSPORT=claude-code`). |
| | `@truecourse/llm-api` & `llm` | Hỗ trợ gọi trực tiếp API của Anthropic, OpenAI, AWS Bedrock, GitHub Copilot, Google Gemini. |
| | `@truecourse/db` & `data-store` | Quản lý cơ sở dữ liệu PostgreSQL 16 (lưu lịch sử có đánh phiên bản, không bao giờ ghi đè mất dữ liệu cũ). |
| | `@truecourse/jobs` | Hệ thống chạy tác vụ nền tuần tự/song song và ghi nhật ký hội thoại của Agent. |
| | `@truecourse/github-app` | Tích hợp kiểm tra tự động trên từng Pull Request của GitHub (`repo-pr-check.ts`). |

---

## 4. Toàn Bộ Tính Năng Mang Lại (Giải Phẫu Từng Màn Hình & 5 Luồng Chạy Ngầm)

### Tính năng 1: Cấu Hình Quy Tắc Gốc & Quản Lý Nguồn Tài Liệu (`Context › Sources & Documents`)
- **Cổng chặn Workspace Định hình Sản phẩm (`Settings › Workspace`):** Bạn phải mô tả sản phẩm của mình trong 1 câu định hướng trước tiên. AI dùng định nghĩa này làm bộ lọc gốc: mọi tài liệu không mô tả sản phẩm sẽ bị loại bỏ ngay từ vòng gửi xe.
- **Thu thập đa nguồn:**
  - Tự động đọc toàn bộ file `docs/**`, `**/*.md` và cả file **`openapi.yaml` / `swagger.json`** trong repo của bạn (tôn trọng `.truecourseignore`).
  - Hỗ trợ đọc cả một trang web tài liệu bên ngoài thông qua đường dẫn `llms.txt`.
  - *(Bản Enterprise hỗ trợ kéo thẳng ticket từ **Jira** và trang **Confluence**).*
- **Bản đồ Tài liệu trực quan:** Mở bất kỳ file tài liệu nào trên Web UI, từng đoạn văn (Section) được tô màu theo trạng thái thực tế của code: **Proved (Đã chứng minh chạy đúng)**, **Failed (Code đang làm sai đoạn này)**, **Blocked (Thiếu tài khoản/dịch vụ ngoài)**, **Not testable**, hoặc **Not run**.

### Tính năng 2: Phát Hiện Mâu Thuẫn & Bấm Chọn Option Trên Web (`Context › Conflicts`)
Đây chính là tính năng **"có vấn đề gì thì đưa ra Option để BA tự chọn"** mà bạn nghe kể:
- Khi chạy **Document Scan**, AI gom các đoạn văn viết về cùng một chủ đề (ví dụ: *quy định hoàn tiền*, *giới hạn số lượng*, *phân quyền*) từ các file khác nhau (hoặc 2 đoạn trong cùng 1 file) để so sánh chéo (`compare-claims.ts`).
- Nếu thấy 2 nơi quy định vênh nhau, nó tạo ra một **Conflict** và **TẠM DỪNG không cho phép sinh test** ở phân khu đó để tránh viết test sai!
- Trên màn hình **`SpecConflictDetail.tsx`**, giao diện hiển thị 2 tài liệu song song (đánh dấu bản nào *Newer / Mới hơn*, bản nào *Older / Cũ hơn*), tô sáng đúng câu đang cãi nhau, kèm theo **Thẻ Đánh Giá của Trọng Tài AI (Judge's Assessment & Recommendation)** và **3 nút bấm quyết định**:
  1. **`[<Tên Tài liệu A> is right]`** (Chọn A là chuẩn $\rightarrow$ tự động loại bỏ quy tắc sai của B khi sinh test).
  2. **`[<Tên Tài liệu B> is right]`** (Chọn B là chuẩn $\rightarrow$ loại bỏ quy tắc của A).
  3. **`[Not a real conflict]`** (Hai bên không thực sự mâu thuẫn $\rightarrow$ bỏ qua).
  - Có nút **`Undo`** để hoàn tác bất cứ lúc nào. Ngay khi bạn bấm giải quyết xong Conflict cuối cùng, hệ thống **tự động kích hoạt chạy lại Flow Generation**!

### Tính năng 3: Tự Động Đọc Source Code, Dựng Server, Quét Màn Hình/API & Viết Seed (`Flow Setup`)
Ngay khi bạn nối thư mục code dự án vào mục **Code**, TrueCourse chạy ngầm 7 bước hoàn toàn tự động (`packages/core/src/services/guard-setup/`):
1. **Tự tìm công thức chạy dự án (`Deriving the recipe`):** Đọc `package.json`, `docker-compose.yml`, `pyproject.toml`... để suy ra cách `install`, `build` và `start` server, sau đó **tự chạy thử trong thư mục nháp** để chứng minh dự án bật lên được! Nếu lỗi, Agent tự đọc log sửa lại công thức.
2. **Phát hiện dịch vụ phụ thuộc (`Detecting & Cataloguing dependencies`):** Quét toàn bộ SDK và URL trong code để biết dự án cần Postgres, Redis, hay gọi API bên thứ 3 nào (như Stripe, SendGrid, SAP...).
3. **Lập danh mục Giao diện (`Authoring the interface catalog`):** Kết hợp đọc tĩnh source code (`source-evidence.ts`) và **bật ứng dụng lên thăm dò trực tiếp (`live-screen.ts`, `endpoint-probe.ts`)** để lập bản đồ tất cả:
   - Các **Màn hình Web (Web screens)** và các nút/form trên đó.
   - Các **API Operations** (method, path, payload).
   - Các **CLI Commands**.
4. **Tự viết và chạy thử Script Tạo Tài Khoản Mẫu (`Preparing data + principals / Seeding`):** AI tự viết script `seed` để tạo sẵn tài khoản đăng nhập (User, Admin, Cashier...), token và dữ liệu mồi vào Database thật rồi chạy kiểm chứng (`seed-cold-proof.ts`).

### Tính năng 4: Biến Quy Tắc Nghiệp Vụ Thành Luồng Test & Tự Phân Xử Lỗi (`Flow Generation & Adjudication`)
- **Bóc tách cấu trúc 4 tầng:**
  `Document Section` $\rightarrow$ **`Claim`** (Lời hứa/Quy tắc nghiệp vụ cụ thể) $\rightarrow$ **`Flow`** (Hành trình người dùng xuyên qua sản phẩm) $\rightarrow$ **`Milestones (M1, M2...)` & `Cases`**.
- **Vừa viết test vừa chạy chứng minh (`Write and prove tests`):** Một đàn Worker AI (`flow-worker.ts`) viết kịch bản test cho từng Flow và chạy thử ngay trên ứng dụng thật. Trước khi lưu bất kỳ bài test nào, một **Reviewer Agent với ngữ cảnh mới tinh (fresh context)** sẽ đọc đối chiếu bài test với tài liệu gốc để chống việc AI tự viết test gian lận!
- **Tự động Phân xử nguyên nhân lỗi (`guard-adjudicate` — Triage Verdict):**
  Khi một bài test thất bại, TrueCourse không chỉ báo "Đỏ" mà phân loại rõ 1 trong 3 bản án:
  - 🔴 **`code drift` (Lỗi do Code):** Tài liệu quy định đúng, nhưng lập trình viên code sai hoặc làm gãy tính năng!
  - 🟡 **`doc drift` (Lỗi do Tài liệu):** Code đã được nâng cấp hợp lý, nhưng tài liệu BA chưa được cập nhật theo.
  - ⚪ **`our defect` (Lỗi do Test):** Bài test viết sai cách bấm, hệ thống sẽ tự sửa lại bài test.

### Tính năng 5: Chạy Kiểm Thử Tất Định Đa Bề Mặt, Giả Lập Lỗi Mạng & Chụp Bằng Chứng (`Flow Run`)
- **Không tốn 1 token AI nào khi chạy lại (`Deterministic Flow Run`):** Khi đã có kịch bản, mỗi lần bạn bấm **Run** (hoặc khi mở Pull Request), `guard-runner` chạy thuần túy bằng máy với tốc độ cao trên một bản sao cô lập của repo (tuyệt đối không làm bẩn thư mục code gốc của bạn).
- **3 Bộ lái thực thi (`Drivers`):**
  - **Web Driver:** Điều khiển trình duyệt Chromium (Playwright) bấm nút, điền form, tải file, kiểm tra giao diện.
  - **API Driver:** Bật server riêng trong sandbox cô lập và bắn các kịch bản HTTP.
  - **CLI Driver:** Chạy qua thiết bị đầu cuối ảo (`pty.ts`).
- **Controllable Proxy & Fault Injection (`external-proxy.ts`):** Mọi cuộc gọi từ app của bạn ra dịch vụ bên thứ 3 đều đi qua một Proxy do TrueCourse kiểm soát. Nó có thể:
  - Dựng **Stub (`${HTTP_STUB:name}`)** giả lập phản hồi của đối tác.
  - **Bơm lỗi (`Faults`):** Cố tình ép dịch vụ bên thứ 3 trả về lỗi `503`, làm chậm mạng `delayMs`, hoặc ngắt kết nối `refuse` ở lần gọi đầu tiên (`once: true`) để xem code của bạn có xử lý retry/rollback đúng như tài liệu hứa không!
- **Kho Bằng Chứng Không Thể Chối Cãi (`Evidence & Visual Judge`):**
  - Lưu lại toàn bộ **Transcript** (request/response/output đã tự động che mật khẩu bằng `«external:...»`).
  - Lưu **Dải ảnh chụp màn hình từng bước (Filmstrip of screenshots)** đánh dấu đúng bước `M<n>` bị gãy.
  - Cho phép xem lại **Replay (Video ghi hình phiên trình duyệt)**.
  - Có **Visual Judge (`guard-visual-judge.ts`):** Nếu bật `TRUECOURSE_GUARD_VISUAL_JUDGE=1`, Vision AI sẽ nhìn vào bức ảnh chụp màn hình lúc test chết để giải thích bằng lời xem trên giao diện đang hiện thông báo lỗi hay vỡ khung gì.

---

## 5. Hệ Thống 20 Công Cụ MCP Tích Hợp Sẵn (`/mcp`) Cho Claude Code

Một tính năng cực mạnh mà mình tìm thấy trong `apps/dashboard/server/src/mcp/` (`repository-tools.ts` và `workspace-tools.ts`) là khi bạn chạy lệnh:
```bash
claude mcp add --transport http truecourse http://localhost:3001/mcp
```
Trợ lý AI trong terminal của bạn sẽ có thêm **20 công cụ (Tools)** để đọc thẳng vào TrueCourse và ra quyết định giống hệt như bấm trên Web:

| Nhóm | Tên Tool MCP | Chức năng |
| :--- | :--- | :--- |
| **Workspace & Tài liệu (11 tools)** | `list_repositories` | Liệt kê mọi dự án đang kết nối vào TrueCourse. |
| | `list_sources` / `get_source` | Xem các nguồn tài liệu và lịch sử đồng bộ (thêm/sửa/xóa file nào). |
| | `add_source` / `edit_source` / `pause_source` | Thêm nguồn tài liệu mới (Markdown trong repo hoặc `llms.txt` của web), sửa phạm vi glob hoặc tạm dừng. |
| | `list_documents` / `read_document` | Liệt kê tài liệu theo trạng thái (`proved`, `failed`, `blocked`...) và đọc từng dòng. |
| | `set_document_decision` | Ép đưa vào (`include`) hoặc loại bỏ (`exclude`) một tài liệu khỏi kho ngữ cảnh. |
| | `list_conflicts` | Liệt kê mọi điểm mâu thuẫn giữa các tài liệu kèm đánh giá của AI. |
| | **`resolve_conflict`** / `undo_conflict_resolution` | Chốt phương án cho điểm mâu thuẫn (`verdict: 'a' | 'b' | 'dismissed'`). |
| **Repository, Flows & Test Runs (9 tools)** | `list_flows` / `get_flow` | Xem danh sách các luồng người dùng (`flows`), các cột mốc (`milestones`) và bài test. |
| | `set_flow_dismissed` | Bỏ qua một luồng không muốn kiểm thử nữa hoặc khôi phục lại. |
| | `get_coverage` / `undismiss_claim` | Xem độ phủ của từng quy tắc nghiệp vụ (`claims`) xem cái nào đã chứng minh, cái nào đang lỗi. |
| | `list_runs` / `get_run` | Xem lịch sử các lần chạy test và kết quả từng kịch bản (`pass`, `fail`, `blocked`, `stale`). |
| | **`get_failures`** | Lấy chi tiết mọi bài test bị lỗi kèm **bản án phân xử (`adjudication`)** và **bằng chứng (`evidence` transcript)**. |
| | `list_dependencies` / `set_dependency_values` | Xem các tài khoản/API key mà luồng test đang thiếu và điền giá trị vào (được mã hóa bằng `TRUECOURSE_SECRET_KEY`). |

---

## 6. Sự Thật Kỹ Thuật: Điểm Mạnh Tuyệt Đối vs. Giới Hạn Cần Biết Trước Khi Cài

Là người cố vấn kỹ thuật cho bạn, mình luôn nêu rõ cả **2 mặt** dựa trên code thật vừa đóng gói:

### ✅ Điểm mạnh tuyệt đối (Tại sao repo này được 537 stars và viết cực kỳ đẳng cấp)
1. **Kiến trúc cực kỳ sạch và an toàn:** Mọi lần quét và chạy test đều diễn ra trên một **bản sao tạm thời (`.truecourse/` work-tree)** rồi tự xóa sau khi lưu kết quả vào Postgres — **100% không bao giờ làm hỏng hay làm bẩn code trong dự án chính của bạn**.
2. **Chạy miễn phí trên tài khoản Claude Code sẵn có (`TRUECOURSE_LLM_TRANSPORT=claude-code`):** Không bắt bạn phải nạp tiền mua API key ngoài, và khi chạy lại test (`Flow run`) thì chạy 100% bằng máy không tốn 1 token nào.
3. **Không bao giờ "nói miệng":** Mọi quy tắc đều phải được chứng minh bằng việc tự dựng server lên, tự chạy seed tạo tài khoản, tự mở trình duyệt Chromium bấm thử và thu về ảnh chụp màn hình + HTTP/DB transcript.

### ⚠️ Giới hạn duy nhất cần lưu ý (Để bạn không bị bất ngờ)
1. **TrueCourse đi theo chiều `Tài liệu + Code → Claims & Conflicts → Tự động Test`, chứ KHÔNG tự viết file PRD văn xuôi từ một repo hoàn toàn không có chữ tài liệu nào:**
   - Ở bước **Flow Setup**, nó đọc **Code 100%** để tìm ra toàn bộ màn hình Web, API endpoints, DB dependencies và viết Seed script.
   - Nhưng ở bước **Flow Generation**, nó cần đọc ít nhất một nguồn tài liệu (`README.md`, `docs/*.md`, `business-srs-portfolio.md`, hoặc `openapi.yaml`) để rút trích ra các **Claims (Quy tắc nghiệp vụ)**.
   - **Giải pháp cho bạn:**
     - Với dự án `omnipos-finledger-hub` của bạn: Đã có sẵn bộ tài liệu `README.md` và `docs/omnipos-finledger-hub/business-srs-portfolio.md` cực kỳ chi tiết $\rightarrow$ TrueCourse đọc vào sẽ bóc tách được hàng loạt Claims, Flows và tự viết Playwright/API test ngay!
     - Với một dự án mới tinh bên ngoài mà chỉ có code trần (chưa có 1 dòng `.md` nào): Bạn chỉ cần bảo mình (hoặc chạy 1 lệnh `/reverse-engineer`) quét code xuất ra 1 file `docs/spec.md` trong 2 phút, rồi đưa cho TrueCourse quét là chạy trọn vẹn từ A–Z!
2. **Yêu cầu khi chạy trên Windows của bạn:**
   - Cần có 1 database PostgreSQL 16 (hoặc bật Docker Desktop chạy container Postgres của nó ở cổng `5435`, hoặc tạo DB `truecourse` ngay trên dịch vụ `postgres.exe` đang chạy sẵn ở cổng `5432` trên máy bạn).
