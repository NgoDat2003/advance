# Báo Cáo Research & Scout: `mattpocock/skills` vs `AgentKit (ak v2.19.0)`

- **Ngày thực hiện:** `2026-11-23` (Asia/Ho_Chi_Minh)
- **Đối tượng đánh giá:** [`https://github.com/mattpocock/skills`](https://github.com/mattpocock/skills) (Plugin `v1.3.2`, commit `abeeaf9` ngày `2026-11-19`)
- **Hệ quy chiếu cục bộ:** `AgentKit (ak v2.19.0)` tại `C:\Users\DAT\.gemini\config\plugins\ak\` + Workspace `D:\study\advance-be` + Monorepo thực chiến `omnipos-finledger-hub`
- **Bản trực quan tương tác (`--html`):** [`mattpocock-skills-vs-agentkit-report.html`](./mattpocock-skills-vs-agentkit-report.html)

---

## Mục Lục

1. [Kết Luận Nhanh (Executive Verdict)](#1-kết-luận-nhanh-executive-verdict)
2. [Bản Đồ Scout Thực Tế (Repo & Môi Trường Cục Bộ)](#2-bản-đồ-scout-thực-tế-repo--môi-trường-cục-bộ)
3. [Giải Phẫu Kiến Trúc `mattpocock/skills`](#3-giải-phẫu-kiến-trúc-mattpocockskills)
4. [So Sánh Đối Đầu: `mattpocock/skills` vs `AgentKit v2.19.0`](#4-so-sánh-đối-đầu-mattpocockskills-vs-agentkit-v2190)
5. [7 Rủi Ro & Xung Đột Trực Tiếp Tại Workspace Này](#5-7-rủi-ro--xung-đột-trực-tiếp-tại-workspace-này)
6. [Bảng Phân Loại Toàn Bộ 39 Skill (Nên Nhặt vs Bỏ Qua)](#6-bảng-phân-loại-toàn-bộ-39-skill-nên-nhặt-vs-bỏ-qua)
7. [Kế Hoạch Áp Dụng Thực Chiến (Hybrid Playbook)](#7-kế-hoạch-áp-dụng-thực-chiến-hybrid-playbook)
8. [Câu Hỏi Chưa Khép & Nguồn Tham Khảo](#8-câu-hỏi-chưa-khép--nguồn-tham-khảo)

---

## 1. Kết Luận Nhanh (Executive Verdict)

> **KHÔNG nên cài nguyên bộ plugin `mattpocock-skills` (27 skills) vào global hay chạy `/setup-matt-pocock-skills` ở root `D:\study\advance-be`.**
>
> **CÓ — RẤT ĐÁNG để cherry-pick có chọn lọc 5 skill tinh hoa (`tdd`, `codebase-design`, `setup-ts-deep-modules`, `domain-modeling`, `retro` + tài liệu `writing-for-agents`) cho repo thực chiến `omnipos-finledger-hub` và để tối ưu bộ prompt nội bộ.**

### 3 lý do cốt lõi của phán quyết này

1. **AgentKit `v2.19.0` đã là "hệ điều hành AI" mạnh hơn về hạ tầng và chiều rộng:** Bạn đang có sẵn **110 skills**, **16 subagents** (`kongming`, `explore`, `debugger`, `code-reviewer`, `ui-ux-designer`...), **4 runtime hooks `.cjs`** chạy native trên Windows (chặn lộ secrets/env), cùng các trình biên dịch offline (`ak:diagram`, `ak:frontend-design`, `ak:retro` git-metrics). Cài full `mattpocock/skills` sẽ gây **trùng lặp ~70% workflow**.
2. **Môi trường của bạn đã chạm trần Context Budget:** Hiện hệ thống đang cài song song `110 ak:*` + `~65 ck:*` và runtime **đã phải cắt bớt >40 skills khỏi danh sách nạp ngữ cảnh**. Nhồi thêm 27 skill nữa vừa lãng phí token mỗi turn, vừa gây **đụng tên trực tiếp** (`research`, `code-review`, `handoff`, `retro`, `grill-me`, `prototype`).
3. **Nhưng `mattpocock/skills` thắng tuyệt đối ở 4 khoảng trống kỷ luật phần mềm mà AgentKit chưa có:**
   - **TDD theo seam & vertical slice (`tdd` + `codebase-design`)**: AgentKit hoàn toàn **không có `ak:tdd`** (chỉ có `ak:test` để chạy/kiểm thử).
   - **Khóa cứng ranh giới module bằng công cụ cơ học (`setup-ts-deep-modules` + `dependency-cruiser`)**: Cực khớp với monorepo TypeScript `omnipos-finledger-hub` (NestJS 11 + Next 16 + pnpm/Turbo).
   - **Ngôn ngữ chung DDD sống cùng code (`domain-modeling` -> `GLOSSARY.md` + 3-gate `docs/adr/`)**: Cực hữu ích cho domain POS / FinLedger nhiều thuật ngữ dễ nhầm lẫn.
   - **Retro tối ưu môi trường cho Agent (`retro` của Matt Pocock)**: Hoàn toàn khác `ak:retro` (vốn thống kê git velocity). Nó biến lỗi của AI trong phiên vừa rồi thành rule linter/CI hoặc sửa `CODING_STANDARDS.md`.

---

## 2. Bản Đồ Scout Thực Tế (Repo & Môi Trường Cục Bộ)

### 2.1. Chỉ số live của `github.com/mattpocock/skills` (truy xuất GitHub API ngày `2026-11-23`)

| Chỉ số | Giá trị thực tế | Ghi chú xác minh |
| :--- | :--- | :--- |
| **GitHub Stars / Forks** | **330,673 stars** / **27,787 forks** | Cực kỳ phổ biến trong cộng đồng AI engineering |
| **Open Issues / License** | **266 open issues** / **MIT License** | Tự do fork, trích xuất, chỉnh sửa cho dự án riêng |
| **Phiên bản Plugin** | `v1.3.2` (`.claude-plugin/plugin.json`) | Phát hành 27 skills ổn định trong plugin |
| **Nhịp độ bảo trì** | Tạo `2026-02-03` · Push gần nhất `2026-11-19` | Rất tích cực (CI kiểm YAML frontmatter, changesets) |
| **Tổng số `SKILL.md`** | **39 skills** chia làm 4 bucket | `engineering` (20), `productivity` (7), `in-progress` (8), `misc` (4 frozen) |
| **Runtime Dependencies** | Gần như 0 (Markdown + `agents/openai.yaml` + vài `.sh`) | Không cần `.venv`, không có engine orchestration riêng |

### 2.2. Bản đồ môi trường cục bộ đã scout tại máy của Đạt

| Thành phần cục bộ | Đường dẫn đã kiểm chứng | Đặc điểm quan trọng ảnh hưởng quyết định |
| :--- | :--- | :--- |
| **AgentKit Plugin (`ak`)** | `C:\Users\DAT\.gemini\config\plugins\ak\` | `v2.19.0`, **110 skills** (3,583 files), **16 subagents**, **4 hooks `.cjs`**, **9 rules**, Python `.venv` |
| **ClaudeKit Legacy (`ck`)** | `C:\Users\DAT\.gemini\config\skills\` | Bộ `ck:*` cài song song, góp phần làm tràn Context Budget |
| **Workspace Học Tập** | `D:\study\advance-be\` | 3 khóa học Backend/System Design/Kafka (`Tài Liệu/`, `labs/`, `reports/`, `summaries/`, `interview-bank/`) |
| **Skill Live Coding Nội Bộ** | `D:\study\advance-be\.claude\skills\thay\SKILL.md` & `scripts/teacher.mjs` | Watcher tự canh `Ctrl+S`, 3 Level, Lưới Đỡ 4 Nấc, chặn cổng cấm `K-01`, che secret `K-04` |
| **Luật Output Cục Bộ** | `D:\study\advance-be\AGENTS.md` & `CLAUDE.md` | Cấm tuyệt đối ghi file ra Global/`%TEMP%` (**Project-Local Only**) |
| **Monorepo Thực Chiến** | `D:\study\advance-be\omnipos-finledger-hub\` | `pnpm@11.2.2`, `turbo@2.10`, `TypeScript 5.9.3`, `NestJS 11 + Prisma 7 + Jest` (`apps/api`), `Next 16 + React 19 + TanStack Query + Orval` (`apps/web`) |

---

## 3. Giải Phẫu Kiến Trúc `mattpocock/skills`

Repo của Matt Pocock nổi lên không phải vì nhiều công cụ tích hợp, mà vì **kỷ luật thiết kế prompt ở mức kiến trúc phần mềm cổ điển** (kết hợp *The Pragmatic Programmer*, *Domain-Driven Design* của Eric Evans, *A Philosophy of Software Design* của John Ousterhout, *Working Effectively with Legacy Code* của Michael Feathers và *Refactoring* của Martin Fowler).

### 3.1. Trục phân quyền 2 lớp: User-invoked vs Model-invoked

- **User-invoked (`disable-model-invocation: true` / `allow_implicit_invocation: false`):** Đóng vai **nhạc trưởng điều phối (orchestrator)**, chỉ chạy khi người dùng chủ động gõ lệnh (`/grill-with-docs`, `/to-spec`, `/to-tickets`, `/implement`, `/implement-spec`, `/wayfinder`, `/triage`, `/improve-codebase-architecture`, `/retro`, `/teach`).
- **Model-invoked:** Đóng vai **kỷ luật hoặc bộ từ vựng dùng chung**, agent có thể tự kéo vào khi phù hợp (`grilling`, `tdd`, `codebase-design`, `domain-modeling`, `code-review`, `diagnosing-bugs`, `prototype`, `pr`, `wizard`, `writing-for-agents`).
- **Bất biến kiến trúc:** Một User-invoked skill được gọi Model-invoked skill, nhưng **không bao giờ tự động chuỗi sang một User-invoked skill khác**. Điều này triệt tiêu tình trạng agent tự chạy dây chuyền mất kiểm soát như các framework quá tự trị (GSD, BMAD, Spec-Kit).

### 3.2. Pipeline kỹ thuật cốt lõi (Idea -> Ship -> Tune Harness)

```mermaid
flowchart LR
    A["Ý tưởng / Bài toán"] --> B["/grill-with-docs\n(grilling + domain-modeling)"]
    B -->|"Lưu inline"| G["GLOSSARY.md + docs/adr/"]
    B -->|"Cần kiểm chứng UI/Logic"| P["/prototype\n(nhánh prototype/*)"]
    P --> B
    B --> C["/to-spec\n(chốt test seams)"]
    C --> D["/to-tickets\n(vertical tracer bullets + DAG)"]
    D --> E["/implement hoặc /implement-spec\n(worktree fresh context + /tdd)"]
    E --> F["/code-review\n(2 subagent song song: Standards | Spec)"]
    F -->|"Đạt"| H["/pr\n(visual + bằng chứng + one/two-way door)"]
    H --> I["/retro\n(nâng cấp linter, CODING_STANDARDS, AGENTS.md)"]
    F -->|"Lỗi"| E
```

### 3.3. Năm ý tưởng kiến trúc sắc nhất trong repo

1. **Grilling theo Frontier của Cây Quyết Định (`grilling`):** Không hỏi lan man từng câu rời rạc cũng không hỏi trước những câu phụ thuộc vào câu chưa chốt. Agent chia thành từng vòng (frontier rounds), tự phóng subagent đi tra cứu *sự thật (facts)* trong codebase, chỉ hỏi con người các *quyết định (decisions)* kèm phương án đề xuất để người dùng gõ `"yes"` chốt nhanh.
2. **Deep Modules Vocabulary (`codebase-design` + `improve-codebase-architecture` + `setup-ts-deep-modules`):** Chuẩn hóa 7 từ khóa chính xác (`module`, `interface`, `depth`, `seam`, `adapter`, `leverage`, `locality`), áp dụng *Deletion Test* và nguyên tắc *"1 adapter là seam giả định, 2 adapter mới là seam thật"*. Đặc biệt, skill beta `setup-ts-deep-modules` cài `dependency-cruiser` kèm 4 rule cứng chặn mọi import xuyên vào thư mục con `lib/` và ép bước chứng minh rule thực sự *bắt lỗi được* (pass -> chèn import sâu phải fail -> hoàn tác phải pass).
3. **TDD Chống Test Rác (`tdd`):** Bắt buộc chốt *seam* công khai với người dùng trước khi viết dòng test đầu tiên; cấm **Horizontal Slicing** (viết hàng loạt test trước rồi mới code), cấm **Tautological Tests** (assertion tự tính lại logic giống hàm cần test), và cấm **Implementation-Coupled Mocks**.
4. **Chẩn Đoán Bug Có Cổng Chặn Cứng (`diagnosing-bugs`):** Giai đoạn 1 bắt buộc tạo ra **1 lệnh chạy nhanh (vài giây), deterministic và tái hiện đỏ (red-capable)** đúng triệu chứng trước khi được phép suy đoán nguyên nhân. Cấm nhảy thẳng sang đọc code để đoán mò. Log debug phải gắn tag `[DEBUG-xxxx]` để grep xóa sạch ở Phase 6.
5. **Quản Trị Phạm Vi Bằng `.out-of-scope/` KB:** Mọi đề xuất bị từ chối đều ghi thành 1 file ngắn giải thích *tại sao không làm* (ví dụ: không rename tránh đụng tên harness, không ép `AskUserQuestion` để giữ tính trung lập mọi IDE, không nhét prose chặn đệ quy subagent).

---

## 4. So Sánh Đối Đầu: `mattpocock/skills` vs `AgentKit v2.19.0`

| Tiêu chí | `mattpocock/skills` (`v1.3.2`) | `AgentKit` (`ak v2.19.0` cục bộ) | Bên thắng / Nhận xét thực dụng |
| :--- | :--- | :--- | :--- |
| **Định vị lõi** | Bộ kỷ luật quy trình & tay nghề phần mềm tinh gọn | Hệ điều hành AI Engineering toàn diện (Full-Stack OS) | Khác tầng: **AgentKit = Xưởng máy**, **Matt Pocock = Quy chuẩn tay nghề** |
| **Quy mô & Tài nguyên** | 27 stable + 8 beta + 4 misc · 0 subagent · 0 hooks | 110 skills (3,583 files) · 16 subagents · 4 hooks `.cjs` · 9 rules | **AgentKit** vượt trội về độ phủ domain & tự động hóa |
| **Tải Ngữ Cảnh (Context Load)** | Nhẹ nếu cài lẻ; ~27 mô tả nếu cài full plugin | Rất nặng (110 skills + 65 `ck:*` đang chạm trần cắt bớt >40 skill) | **Matt Pocock** gọn hơn rõ rệt về triết lý viết prompt (`writing-for-agents`) |
| **Khả năng đa nền tảng / Windows** | Prompt chạy mọi agent; nhưng các script (`.sh`, `jq`, `grep`) thiên Unix/macOS | Hooks `.cjs` + scripts Node/Python `.venv` chạy ổn định native trên Windows | **AgentKit** thân thiện Windows hơn hẳn |
| **An ninh & Guardrails Runtime** | Không có hook bảo mật trong plugin (chỉ có 1 file `.sh` đã đóng băng trong `misc/`) | 4 hook runtime luôn bật (`sensitive-file-guard.cjs`, `artifact-search-guard.cjs`...) | **AgentKit** thắng tuyệt đối |
| **Chốt yêu cầu & Phân tích** | `grilling` (cây quyết định từng vòng) + `domain-modeling` (`GLOSSARY.md`) + `wayfinder` (Fog-of-War) | `ak:brainstorm` (`--ask`, `--ultra` 5 luồng), `ak:predict` (5 chuyên gia), `ak:interview-docs` | **Hòa nghiêng Matt Pocock** ở độ chặt ngữ nghĩa DDD & multi-session Wayfinder; **AgentKit** nhanh gọn hơn khi yêu cầu đã rõ |
| **TDD & Thiết kế Module Sâu** | `tdd` + `codebase-design` + `improve-codebase-architecture` + `setup-ts-deep-modules` | Có `ak:test`, `ak:web-testing`, **KHÔNG CÓ `ak:tdd`** | **Matt Pocock thắng tuyệt đối** (đây là khoảng trống lớn nhất của AgentKit) |
| **Code Review** | 2 subagent song song tách trục (`Standards` + Fowler smells vs `Spec`), cấm gộp xếp hạng | `ak:code-review` + `ak:review-pr` + `--ultra` + `--advice` + `code-reviewer` agent, đa mode (`PR/commit/pending/codebase`) | **AgentKit** linh hoạt & tiết kiệm hơn; bản Matt Pocock sắc về tách trục nhưng tốn token hơn (benchmark Reddit ~$3.21 vs ~$1.10–$1.60) và có rủi ro đệ quy subagent (#573) |
| **Debugging** | `diagnosing-bugs` (cổng cứng Phase 1: chưa có lệnh red-loop nhanh thì cấm đoán) | `ak:debug` + `ak:fix` + `debugger` agent (điều phối đa tầng, sửa lỗi thông minh) | **Bổ trợ nhau rất tốt**: kỷ luật red-loop của Matt cực hợp khi trị bug concurrency/race condition |
| **Retrospective (`/retro`)** | Kiểm toán **môi trường của agent** sau phiên (thêm linter, tách `CODING_STANDARDS.md`, xóa no-op) | `ak:retro` chạy script Python thống kê **git metrics** (commits/day, churn, test ratio, plan progress) | **Khác hẳn mục đích** — hoàn toàn bổ sung cho nhau |
| **Trực quan hóa & Báo cáo HTML** | Chỉ có `improve-codebase-architecture` (dùng CDN Tailwind/Mermaid, ghi ra `%TEMP%`) | `ak:diagram` (compiler offline JSON IR -> SVG tương tác), `ak:frontend-design`, `ak:preview`, `ak:show-off` | **AgentKit thắng áp đảo** (100% offline, deterministic, không phụ thuộc CDN) |
| **Hỗ trợ học tập (`/teach` vs `/thay`)** | `teach`: workspace đa phiên sinh HTML micro-lessons, `learning-records/`, spaced retrieval | Workspace cục bộ đã có `/thay` (`teacher.mjs` canh `Ctrl+S`, Lưới Đỡ 4 Nấc, Mock Interview Level 3) | **Giữ `/thay`** cho live coding backend; chỉ mượn ý tưởng `learning-records/` & `storage strength` |

---

## 5. 7 Rủi Ro & Xung Đột Trực Tiếp Tại Workspace Này

Nếu bạn cài bừa nguyên plugin `mattpocock-skills` vào máy hiện tại, 7 vấn đề sau sẽ xảy ra ngay lập tức:

1. **Tràn Context Budget (Đã xác minh thực tế):** Runtime Antigravity hiện tại của bạn đang hiển thị cảnh báo *"The following items were excluded due to context budget limits"* với hơn 40 skills `ak:*`/`ck:*` bị ẩn bớt. Cài thêm 27 skills từ plugin sẽ làm tăng áp lực cắt bỏ skill mỗi turn.
2. **Vi phạm trực tiếp luật Project-Local Only của `D:\study\advance-be\AGENTS.md`:** Skill `improve-codebase-architecture` (dòng 453 của `SKILL.md`) quy định cứng việc xuất báo cáo HTML ra `%TEMP%` (`$TMPDIR`/`/tmp`), trái hoàn toàn quy tắc *"Tuyệt đối KHÔNG lưu file kết quả ra AppData / thư mục tạm bên ngoài project"*.
3. **Lệch đồng bộ `CLAUDE.md` và `AGENTS.md`:** Skill `setup-matt-pocock-skills` (Bước 4) quy định *"Nếu `CLAUDE.md` tồn tại thì chỉ sửa `CLAUDE.md`, không đụng `AGENTS.md`"*. Trong khi `D:\study\advance-be` duy trì song song cả hai file giống nhau cho Claude Code và Antigravity/Codex.
4. **Xung đột cấu trúc thư mục học tập với `/thay`:** Skill `teach` của Matt Pocock tạo `./lessons/*.html`, `./reference/*.html`, `./assets/*`, `MISSION.md`, `RESOURCES.md` ngay tại thư mục hiện hành — đụng thẳng bố cục đã tổ chức rất gọn của `D:\study\advance-be` (`Tài Liệu/`, `labs/`, `reports/`, `summaries/`, `.teacher/`).
5. **Trùng tên lệnh (Name Collision) không có kế hoạch đổi tên:** 6 tên skill trùng khớp trực tiếp với AgentKit hoặc slash command gốc: `research`, `code-review`, `handoff`, `retro`, `grill-me`, `prototype`. Matt đã đóng toàn bộ issue yêu cầu đổi tên trong `.out-of-scope/harness-name-collisions.md`.
6. **Script Bash không thuần Windows:** `wizard/template.sh`, `diagnosing-bugs/scripts/hitl-loop.template.sh`, `scripts/link-skills.sh`, và `block-dangerous-git.sh` đều viết bằng `#!/usr/bin/env bash` + `jq` + `ln -sfn`, chạy vướng trên Windows PowerShell nếu không mở Git Bash/WSL.
7. **Chi phí token & rủi ro đệ quy subagent:** Các skill `code-review`, `research`, `implement-spec` liên tục spawn subagent mới; cộng đồng Reddit ghi nhận chi phí review PR cao hơn 2–3 lần so với baseline, đồng thời Matt từ chối thêm câu lệnh chặn subagent gọi đệ quy skill (`.out-of-scope/subagent-recursion.md`, issues #530, #573) và đẩy trách nhiệm về harness.

---

## 6. Bảng Phân Loại Toàn Bộ 39 Skill (Nên Nhặt vs Bỏ Qua)

### Nhóm A: RẤT NÊN NHẶT (6 skills — Giá trị cao, bù trực tiếp lỗ hổng AgentKit)

| Skill | Bucket | Vì sao đáng dùng ở đây | Nơi áp dụng tốt nhất |
| :--- | :--- | :--- | :--- |
| **`tdd`** | `engineering` | AgentKit **không có `ak:tdd`**. Ép viết test theo seam, vertical slice, chống test rỗng/mock nội bộ | `omnipos-finledger-hub` (`apps/api` Jest + `apps/web`) |
| **`codebase-design`** | `engineering` | Bộ từ vựng Deep Modules chuẩn (Ousterhout/Feathers), dùng cặp với `tdd` & review kiến trúc | `omnipos-finledger-hub` + học System Design |
| **`setup-ts-deep-modules`** | `in-progress` | Cài `dependency-cruiser` khóa cứng import biên module + cấm vòng lặp phụ thuộc bằng CI thật | `omnipos-finledger-hub` (pnpm/Turbo TS monorepo) |
| **`domain-modeling`** | `engineering` | Duy trì `GLOSSARY.md` + `docs/adr/` chuẩn 3 điều kiện (khó đảo ngược, dễ gây khó hiểu, có trade-off thật) | `omnipos-finledger-hub` (POS/FinLedger domain) |
| **`retro`** *(đổi tên `mp-env-retro` nếu chép local)* | `engineering` | Khác hẳn `ak:retro`: tối ưu linter, `CODING_STANDARDS.md`, pointer trong `AGENTS.md` sau phiên lỗi | Cả `omnipos-finledger-hub` & `D:\study\advance-be` |
| **`writing-for-agents`** | `productivity` | Kim chỉ nam viết `AGENTS.md`/skill: chống *no-op*, chống *negation trap*, tối ưu *context pointers* | Đọc tham khảo để tinh gọn `AGENTS.md` & skill `/thay` |

### Nhóm B: TÙY CHỌN THEO TÌNH HUỐNG (6 skills — Hay nhưng chỉ cài khi đúng bài toán)

| Skill | Bucket | Ghi chú đánh giá |
| :--- | :--- | :--- |
| **`diagnosing-bugs`** | `engineering` | Cực mạnh cho bug race condition / concurrency / performance regression; có thể chép kỷ luật Phase 1 vào `omnipos` thay vì cài chồng `ak:debug` |
| **`improve-codebase-architecture`** | `engineering` | Hay để rà hotspot refactor định kỳ; **bắt buộc sửa đường dẫn output** từ `%TEMP%` sang `reports/` nếu dùng tại `advance-be` |
| **`wayfinder`** | `engineering` | Chỉ dùng cho epic khổng lồ kéo dài nhiều ngày vượt quá smart zone 150k token; quá nặng cho feature nhỏ hoặc bài lab |
| **`pr`** | `engineering` | Khuôn PR rất đẹp (visual tối giản + before/after + đánh giá one-way/two-way door); dễ trích thành template cho `ak:ship` |
| **`wait-what`** | `productivity` | Tương đương `ak:bro` nhưng ép dùng tiếng Anh kỹ thuật tối giản + `GLOSSARY.md` |
| **`prototype`** | `engineering` | Hữu ích để dựng nhánh `prototype/*` kiểm chứng state machine/UI nhanh; trùng nhẹ với `ak:frontend-design` / `ak:cook` |

### Nhóm C: TRÙNG LẶP — GIỮ AGENTKIT (15 skills — AgentKit đã phủ tốt hoặc mạnh hơn)

`grill-me`, `grilling`, `grill-with-docs` *(Antigravity có sẵn `/grill-me`, AgentKit có `ak:brainstorm --ask` & `ak:interview-docs`)* · `to-spec`, `to-tickets` *(`ak:plan`, `ak:issue-to-plan`)* · `implement`, `implement-spec` *(`ak:cook`, `ak:orchestrate`, `ak:team`, `ak:worktree`)* · `code-review` *(`ak:code-review`, `ak:review-pr`)* · `research` *(`ak:research`)* · `handoff`, `claude-handoff` *(`ak:handoff`, `ak:handover`)* · `ask-matt` *(`ak:help`, `ak:find-skills`)* · `triage` *(`ak:github`, `ak:sowat`)* · `loop-me` *(`ak:loop`, `ak:plan`)* · `to-questionnaire` *(không cần cho solo dev/học tập)*.

### Nhóm D: XUNG ĐỘT / KHÔNG PHÙ HỢP / ĐÓNG BĂNG (12 skills — Bỏ qua)

- **Xung đột trực tiếp workspace học tập:** `teach` *(đụng cấu trúc thư mục & thua `/thay` ở mảng live coding backend)*, `setup-matt-pocock-skills` *(đụng `CLAUDE.md` vs `AGENTS.md` và không cần thiết nếu chỉ cherry-pick lẻ)*.
- **Thuần bash/Unix hoặc thừa với môi trường hiện tại:** `wizard` *(bash script tương tác)*, `git-guardrails-claude-code` *(frozen `misc/`, bash+`jq`, AgentKit đã có hooks `.cjs` native)*, `setup-pre-commit` *(frozen `misc/`)*, `migrate-to-shoehorn` *(frozen `misc/`, đặc thù `@total-typescript/shoehorn`)*, `scaffold-exercises` *(frozen `misc/`, theo format khóa Total TypeScript)*.
- **Beta viết bài / điều hành nhóm không thuộc mục tiêu hiện tại:** `writing-beats`, `writing-fragments`, `writing-shape`, `chief-of-staff`, `software-factory`.

---

## 7. Kế Hoạch Áp Dụng Thực Chiến (Hybrid Playbook)

Chiến lược tối ưu nhất là **giữ AgentKit làm tầng global chính**, còn **chỉ nhặt 4–5 skill tinh hoa dạng file cục bộ có thể chỉnh sửa (editable copy)** vào đúng repo thực chiến `omnipos-finledger-hub` để không làm phình global context và không ảnh hưởng `D:\study\advance-be`:

### Bước 1: Cài lẻ 4 skill lõi vào `omnipos-finledger-hub` (KHÔNG cài global plugin)

```powershell
# Chuyển sang repo thực chiến TypeScript monorepo
Set-Location D:\study\advance-be\omnipos-finledger-hub

# Cài chọn lọc từng skill (tạo file editable trong repo, không đụng global AgentKit)
npx skills@latest add mattpocock/skills --skill=tdd --skill=codebase-design --skill=domain-modeling --skill=setup-ts-deep-modules
```

*(Lưu ý: Nếu muốn dùng thêm `retro` của Matt Pocock mà không trùng lệnh `/ak:retro`, hãy copy riêng `skills/engineering/retro/SKILL.md` vào `.claude/skills/env-retro/SKILL.md` và đổi `name: env-retro`.)*

### Bước 2: Kích hoạt Deep Module Guardrail cho `omnipos-finledger-hub`

- Chạy skill `setup-ts-deep-modules` trong `omnipos-finledger-hub` để gắn `dependency-cruiser` (4 rule: chặn deep import vào subfolder, cho phép import nội bộ package, ép test đi qua entry point, cấm dependency cycle).
- Khởi tạo `GLOSSARY.md` tại root `omnipos-finledger-hub` với các thực thể cốt lõi của FinLedger/POS (ví dụ: `LedgerEntry`, `Journal`, `Order`, `PaymentIntent`, `IdempotencyKey`, `OutboxEvent`) để AI không còn nhầm ngữ nghĩa giữa các phiên code.

### Bước 3: Tận dụng triết lý của `mattpocock/skills` để nâng cấp `D:\study\advance-be` (không cài thêm skill thừa)

1. **Dùng nguyên tắc `writing-for-agents` rà lại `D:\study\advance-be\AGENTS.md`:** Cắt các câu *no-op*, giữ file root siêu gọn chỉ chứa *context pointers* và bất biến cứng.
2. **Mượn 2 ý tưởng hay từ `teach` vào `/thay` (nếu muốn nâng cấp sau):** Lưu nhật ký kiến thức đã nắm dạng `learning-records/` (kiểu ADR cho việc học) và bổ sung câu hỏi truy xuất cách quãng (*spaced retrieval*) ở cuối buổi `/thay quiz` để tăng *storage strength*.
3. **Giữ nguyên AgentKit cho mọi tác vụ chính:** `ak:brainstorm`, `ak:plan`, `ak:cook`, `ak:debug`, `ak:code-review`, `ak:ship`, `ak:diagram`, `ak:frontend-design`, `ak:retro` (git metrics), và `kongming`.

---

## 8. Câu Hỏi Chưa Khép & Nguồn Tham Khảo

### Câu hỏi mở cần lưu ý
1. Hiện máy bạn đang cài đồng thời cả `ak:*` (`v2.19.0`) và bộ cũ `ck:*` ở `C:\Users\DAT\.gemini\config\skills\`, khiến runtime bị cắt hơn 40 skills do tràn Context Budget — bạn có muốn dọn bớt các skill `ck:*` trùng lặp với `ak:*` trước khi thêm bất kỳ skill mới nào không?
2. `setup-ts-deep-modules` hiện đang nằm ở bucket `in-progress/` (có thể đổi cấu trúc hoặc tên bất kỳ lúc nào); khi cài bằng `skills.sh` vào `omnipos-finledger-hub`, file sẽ được khóa cục bộ trong git repo của bạn nên an toàn trước thay đổi upstream.

### Nguồn tham khảo đã xác minh
- GitHub Repository chính thức: [`mattpocock/skills`](https://github.com/mattpocock/skills) (API metadata, full tree, commits tới `2026-11-19`, `.claude-plugin/plugin.json` v1.3.2, `SCOPE.md`, `GLOSSARY.md`, `.out-of-scope/*.md`, 19+ file `SKILL.md` đọc trực tiếp từ `raw.githubusercontent.com`).
- Trang chủ dự án: [`https://aihero.dev/skills`](https://aihero.dev/skills) & [`https://skills.sh/mattpocock/skills`](https://skills.sh/mattpocock/skills).
- Phản hồi & benchmark chi phí thực tế cộng đồng: Reddit (`r/claudeskills`, `r/ClaudeCode`) và Hacker News discussions về `mattpocock/skills` (độ hiệu quả của `/grill-me`, `/tdd`, và chi phí token của `/code-review` hai trục).
- Nguồn cục bộ đã scout: `C:\Users\DAT\.gemini\config\plugins\ak\plugin.json` (`v2.19.0`), `hooks.json`, `agents/`, `skills/`, `D:\study\advance-be\AGENTS.md`, `D:\study\advance-be\.claude\skills\thay\SKILL.md`, `D:\study\advance-be\.teacher\config.json`, `D:\study\advance-be\omnipos-finledger-hub\package.json`.
