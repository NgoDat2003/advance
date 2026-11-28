# Báo Cáo Nghiên Cứu: Các Repo & Workflow AI Tự Động Quét Bug Dự Án, Dịch Ngược Code Ra Tài Liệu BA (Code-to-Spec) & Đưa Option Cho BA Chốt

- **Thời điểm nghiên cứu:** 2026-11-09
- **Phạm vi:** Giải mã quy trình "dã man" mà các Senior/Tech Lead đang áp dụng năm 2026: **(1) Quét toàn bộ source code ra hàng trăm/ngàn bug & lỗ hổng logic** $\rightarrow$ **(2) Tự động dịch ngược (Reverse-Engineer) code thành tài liệu BA (SRS / PRD / Use Cases / Business Rules)** $\rightarrow$ **(3) Bóc tách các điểm mập mờ (Ambiguities / Contradictions) thành bảng Multiple-Choice Options để BA/PO tự chọn và chốt spec**.
- **Lưu trữ tại:** `plans/reports/research-261109-qa-code-to-ba-reverse-spec-repos.md`

---

## Mục Lục

1. [Kết Luận Nhanh: "Chiêu" Của Anh Senior Đó Thực Chất Là Gì?](#1-kết-luận-nhanh-chiêu-của-anh-senior-đó-thực-chất-là-gì)
2. [Kiến Trúc Luồng Chạy 4 Pha (Code $\rightarrow$ Bug + Draft BA $\rightarrow$ Options $\rightarrow$ Locked Spec)](#2-kiến-trúc-luồng-chạy-4-pha-code--bug--draft-ba--options--locked-spec)
3. [Top 7 GitHub Repositories Đúng Nhất Với Mô Tả](#3-top-7-github-repositories-đúng-nhất-với-mô-tả)
4. [Giải Phẫu Chi Tiết Cơ Chế Bên Trong Từng Repo Tiêu Biểu](#4-giải-phẫu-chi-tiết-cơ-chế-bên-trong-từng-repo-tiêu-biểu)
5. [Ví Dụ Thực Tế: AI Đọc Code Rồi Đặt Option Cho BA Chọn Như Thế Nào?](#5-ví-dụ-thực-tế-ai-đọc-code-rồi-đặt-option-cho-ba-chọn-như-thế-nào)
6. [Cách Ráp Ngay Workflow Này Vào Dự Án Của Đạt (`omnipos-finledger-hub`)](#6-cách-ráp-ngay-workflow-này-vào-dự-án-của-đạt-omnipos-finledger-hub)
7. [Nguồn Tham Khảo & Kiểm Chứng](#7-nguồn-tham-khảo--kiểm-chứng)
8. [Câu Hỏi Chưa Giải Quyết](#8-câu-hỏi-chưa-giải-quyết)

---

## 1. Kết Luận Nhanh: "Chiêu" Của Anh Senior Đó Thực Chất Là Gì?

Thứ mà Đạt nghe kể **không phải là một phần mềm phép thuật đơn lẻ**, mà là xu hướng nóng nhất năm 2026 trong giới AI Engineering mang tên **DDS (Development-Driven Spec / Brownfield Reverse-Engineering)** kết hợp **Automated Logic & QA Audit**.

Tại các công ty outsourcing hoặc product có dự án chạy lâu năm (code phình to, tài liệu BA cũ nát hoặc không có, dev cũ nghỉ việc), các Senior hiện nay không ngồi đọc code thủ công nữa. Họ cắm **Claude Code / Cursor** kèm bộ **Skills/Plugins chuyên dụng** vào repo để chạy một đường ống 3 bước:

1. **Bước 1 — Quét Bug & Smell Hàng Loạt (Ra hàng trăm/ngàn issues):**
   - Kết hợp **Static/Mechanical Scanner** (như `desloppify`, `Semgrep`, `Sonar`, `rune autopsy`) để gom toàn bộ dead code, route mồ côi, thiếu validate, lỗi bảo mật, N+1 query (ra 300–2.000 findings trong vài phút).
   - Chạy tiếp **Line-by-Line Logic Auditor** (như `audit-logic` hoặc `ak:scenario --saturation`) đọc từng dòng Controller $\rightarrow$ Service $\rightarrow$ DB Schema $\rightarrow$ Test để bắt lỗi **nghiệp vụ sai, race condition, nút bấm chết (dead button), hoặc rule có ở API này nhưng thiếu ở API kia**.
2. **Bước 2 — Dịch Ngược Code Thành File BA (Code-to-BA Spec):**
   - AI đọc Routes, Controllers, Prisma/SQL Migrations, RBAC Roles và Test cases để **khôi phục ý đồ nghiệp vụ (WHAT & WHY, lọc bỏ HOW)**.
   - Xuất thẳng ra file BA chuẩn: **Actors, Use Cases (`UC-001..`), Business Rules (`BR-001..`), Scenarios (`GIVEN/WHEN/THEN`), và Entity Model (ERD + bảng ràng buộc dữ liệu)** kèm trích dẫn chính xác `file:dòng`.
3. **Bước 3 — Bắt Điểm Mập Mờ & Đưa Option Cho BA Tự Chọn (Interactive Clarification):**
   - Khi đọc code, AI thấy những chỗ **không biết là tính năng cố tình hay là bug do dev code ẩu** (ví dụ: *số lần thử đăng nhập = 5*, *hủy đơn nhưng không hoàn lại lượt dùng voucher*, *cột `status` nullable tạo ra trạng thái ngầm*).
   - Thay vì tự đoán, công cụ gom các điểm đó thành danh sách **`[GAP]` / `[NEEDS CLARIFICATION]` / `Open Questions (OQ-XXX)`**, phân tích sẵn **Option A / Option B / Option C (kèm khuyến nghị và hậu quả)** để **BA chỉ việc tích chọn hoặc điền câu trả lời ngắn ($\le 5$ từ)**. BA chọn xong, tool tự động vá ngược vào file Spec và tạo ticket bug nếu code đang làm sai ý BA!

---

## 2. Kiến Trúc Luồng Chạy 4 Pha (Code $\rightarrow$ Bug + Draft BA $\rightarrow$ Options $\rightarrow$ Locked Spec)

```mermaid
flowchart TD
    subgraph P1["Pha 1: Quét Codebase (Code & Logic Audit)"]
        A[Source Code + DB Schema + Git Log + Tests] --> B[Mechanical Scan<br/>desloppify / rune:autopsy]
        A --> C[Deep Logic & Edge-Case Scan<br/>audit-logic / ak:scenario]
        B --> D["Danh sách hàng trăm/ngàn Findings<br/>(Dead code, Missing Validation, Race condition, Drift)"]
        C --> D
    end

    subgraph P2["Pha 2: Dịch Ngược Ra File BA (Reverse-Engineer Spec)"]
        A --> E[Code-to-Spec Extractor<br/>InferSpec / AIUP / Spec-Kit]
        D --> E
        E --> F["Bản nháp Tài liệu BA (spec.md / UC-XXX.md)<br/>- Actors & Use Cases<br/>- Business Rules (BR-XXX)<br/>- GIVEN/WHEN/THEN Scenarios<br/>- Đánh dấu [GAP] / [NEEDS CLARIFICATION]"]
    end

    subgraph P3["Pha 3: Sinh Bảng Option Cho BA Chọn (Clarification Loop)"]
        F --> G[Ambiguity & Conflict Analyzer<br/>/inferspec-cap / /speckit.clarify / /open-questions]
        G --> H["Bảng Quyết Định Cho BA (Multiple-Choice):<br/>• Option A: Giữ như code hiện tại (Intentional)<br/>• Option B: Code đang bug, chuẩn nghiệp vụ phải là X<br/>• Option C: Bổ sung rule xử lý ngoại lệ Y"]
    end

    subgraph P4["Pha 4: Đồng Bộ Spec & Xuất Backlog Fix Bug"]
        H -->|BA chọn Option| I[Tự động cập nhật File BA chính thức]
        H -->|Nếu BA chọn 'Code đang sai'| J[Tự động đẩy vào danh sách Bug/Task cần sửa]
    end
```

---

## 3. Top 7 GitHub Repositories Đúng Nhất Với Mô Tả

| # | Repository | Tác giả / Nguồn | Điểm Mạnh Cốt Lõi Khớp Với Câu Chuyện Của Anh Senior | Lệnh / Skill Chính |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **[`anrylu/infer-spec`](https://github.com/anrylu/infer-spec)** *(InferSpec)* | `anrylu` (Python CLI + Claude/Cursor Skills) | **Khớp 99% vế tạo BA từ code + hỏi Option:** Gom cụm code bằng `graphify`, đọc code + `git log` sinh file `spec.md` theo chuẩn OpenSpec, gắn nhãn `[GAP]` vào chỗ mập mờ rồi chạy vòng lặp hỏi BA từng câu trắc nghiệm `(a)/(b)/(c)` kèm trích dẫn `file:line`. | `/inferspec-scan`<br/>`/inferspec-cap` |
| **2** | **[`AI-Unified-Process/marketplace`](https://github.com/AI-Unified-Process/marketplace)** *(AIUP)* | Simon Martinelli (`unifiedprocess.ai`) | **Chuẩn mực nhất cho dân BA truyền thống:** Đọc Controller, Service, DB Migration để dịch ngược ra **Use Case Diagram (PlantUML)**, **Use Case Spec (`UC-XXX.md` gồm Main/Alt Flow + Business Rules `BR-XXX`)**, **Entity Model (`entity_model.md`)** và quản lý câu hỏi cho BA/PO trong `docs/open_questions.md` (`OQ-XXX`). | `/reverse-engineer`<br/>`/open-questions`<br/>`/spec-review` |
| **3** | **[`github/spec-kit`](https://github.com/github/spec-kit)** *(GitHub Spec Kit)* | GitHub Official (`50k+` cộng đồng SDD) | **Cơ chế hỏi Option BA đỉnh nhất (`/speckit.clarify`):** Quét bản spec dịch ngược qua 10 nhóm mập mờ (Functional, Data, UX, Edge Cases...), chấm điểm `Impact × Uncertainty`, xuất bảng Markdown `Option A / B / C` kèm `Recommended Option` để BA chọn rồi tự vá lại file `spec.md`. | `/speckit.specify`<br/>`/speckit.clarify`<br/>`/speckit.analyze` |
| **4** | **[`MinhThang1009/dotclaude`](https://github.com/MinhThang1009/dotclaude)** + **[`rune-kit/rune`](https://github.com/rune-kit/rune)** | Cộng đồng Senior Dev Việt Nam (`MinhThang1009`, `runedev/xlabs`) | **Rất có khả năng chính là bộ đồ nghề của anh Senior người Việt kia:**<br/>• `dotclaude`: Có plugin **`audit-logic` ("gate tầng 0")** đọc từng dòng code bắt bug nghiệp vụ, lập bảng `function | caller | test | gaps` và **`verify-then-draw`**.<br/>• `rune-kit/rune`: Có **`/rune ba`** (chấm điểm Ambiguity %, Completeness 1–10 cho từng Option, đối chiếu lời nói với code bằng `Grep`), **`/rune converge`** (bắt lỗi UI có nút nhưng thiếu backend, lệch spec-code), và **`/rune autopsy`** (quét sức khỏe toàn repo). | `/audit-logic`<br/>`/rune ba`<br/>`/rune converge`<br/>`/rune autopsy` |
| **5** | **[`peteromallet/desloppify`](https://github.com/peteromallet/desloppify)** | Peter O'Malley (`3.7k+` stars) | **Thủ phạm tạo ra con số "mấy trăm / mấy ngàn bug":** Kết hợp 17 detector cơ học + 20 subagent LLM chấm điểm thiết kế/logic, xuất hàng ngàn issue có trọng số và ép AI vào vòng lặp sửa code. *(Đạt đã có báo cáo test thực tế tại `plans/reports/research-261102-0858-desloppify-evaluation.md`)*. | `desloppify scan`<br/>`desloppify review` |
| **6** | **[`truecourse-ai/truecourse`](https://github.com/truecourse-ai/truecourse)** | TrueCourse AI (`537` stars, MIT) | **"IDE cho Product Owner / BA":** Đọc tài liệu PRD/Spec và code, rút trích thành các **Claims (Khẳng định nghiệp vụ)** và **Flows**, tự sinh Playwright E2E test chạy thẳng vào sản phẩm thật. Test đỏ ở đâu = Code và Tài liệu BA đang cãi nhau ở đúng dòng đó (`GuardConflict` / `SpecConflictDetail`). | Web Dashboard + Claude Code `/mcp` |
| **7** | **[`shinpr/claude-code-workflows`](https://github.com/shinpr/claude-code-workflows)** & **[`njt/powerups-requirements`](https://github.com/njt/powerups-requirements)** | `shinpr` & `njt` | **Multi-Agent Reverse PRD:** Dùng chuỗi subagent (`scope-discoverer` $\rightarrow$ `prd-creator` $\rightarrow$ `code-verifier` $\rightarrow$ `fresh-eyes reviewer`) để tách bạch **Requirement thật** khỏi **Implementation Accident / Legacy Workaround**, phát hiện State Machine ngầm từ các cột nullable trong DB. | `/recipe-reverse-engineer`<br/>`reverse-engineering-requirements` |

---

## 4. Giải Phẫu Chi Tiết Cơ Chế Bên Trong Từng Repo Tiêu Biểu

### 4.1. `anrylu/infer-spec` — Dịch Ngược Code Ra Spec & Hỏi Trắc Nghiệm Từng `[GAP]`

- **Triết lý:** Gọi thẳng tên phương pháp là **DDS (Development-Driven Spec)** — chiều ngược lại của SDD cho các dự án brownfield không có tài liệu.
- **Cách hoạt động 2 pha:**
  1. **Lệnh `/inferspec-scan` (Quét toàn cục):**
     - Chạy `graphify` để gom nhóm các file code liên quan thành từng **Capability (Năng lực nghiệp vụ)** (ví dụ: `user-auth`, `order-management`, `voucher-redemption`).
     - Đọc source code + `git log` + `docs/` để viết file `openspec/specs/<cap>/spec.md`.
     - Mỗi Requirement bắt buộc có dòng `**Source:** <file:line>` để truy vết.
     - Những hằng số, điều kiện `if/else` hoặc hành vi mà AI không chắc là quy tắc kinh doanh hay do lập trình viên tự chế sẽ bị đánh dấu comment `<!-- [GAP: lý do] -->`.
  2. **Lệnh `/inferspec-cap <slug>` (Vòng lặp hỏi BA bằng Option):**
     - Prompt `ask_gap.md` ép AI duyệt qua từng nhãn `[GAP]` và đặt câu hỏi cực ngắn kèm **Multiple-Choice Options `(a)`, `(b)`, `(c)`**:
       > *"Khi truyền user không tồn tại, `auth.py:42` trả về mã `401` giống hệt sai mật khẩu. Hãy chọn:*
       > *(a) Cố tình (Intentional) — Quy tắc bảo mật chống dò tìm tài khoản (anti-user-enumeration)*
       > *(b) Vô tình / Bug (Accidental) — Đúng nghiệp vụ phải trả về `404 Not Found`*
       > *(c) Khác — Tự nhập quy tắc"*
     - Nếu BA chưa biết câu trả lời và gõ `"skip"` hoặc `"TBD"`, công cụ hạ nhãn từ `[GAP]` xuống `[TBD]` để giữ chỗ trong tài liệu mà không chặn luồng làm việc.

### 4.2. `AI-Unified-Process/marketplace` — Biến Code Thành Use Case, Business Rules & Sổ Câu Hỏi Mở (`open_questions.md`)

- **Điểm khác biệt lớn nhất:** Nhiều công cụ sinh ra file spec viết theo ngôn ngữ của Developer (đầy tên hàm, HTTP POST/GET, bảng SQL) khiến BA đọc không hiểu. Skill `/reverse-engineer` của **AI Unified Process** đặt ra **8 quy tắc hợp đồng cứng (Format Contract)**:
  - **Cấm viết ngôn ngữ kỹ thuật vào bước Use Case:** Không được viết *"Controller gọi POST /reservations"*, phải dịch thành *"Khách hàng gửi biểu mẫu đặt bàn"*.
  - **Gom nhóm CRUD thành Mục tiêu (Aggregate Use Cases):** 12 API endpoints (`GET/POST/PUT/DELETE`) không được đẻ ra 12 file spec rác, mà phải gom thành 3 Use Cases theo mục tiêu của Actor (`UC-001 Manage Catalog`, `UC-002 Place Order`, `UC-003 Return Item`).
  - **Chuẩn hóa Business Rules (`BR-001`, `BR-002`):** Mọi câu lệnh `if (...) throw ...` hoặc validator trong code được rút trích thành bảng Quy tắc Nghiệp vụ độc lập.
  - **Sổ theo dõi câu hỏi cho BA (`/open-questions` $\rightarrow$ `docs/open_questions.md`):**
    Khi phát hiện một quy tắc có nhiều cách hiểu hoặc thiếu giới hạn trong code/DB, công cụ ghi nhận mã `OQ-XXX` kèm các phương án đọc `(a)`, `(b)`, `(c)` và giá trị tạm giả định (`**Assumed:**`):
    ```markdown
    ## OQ-002: Độ dài tối đa của trường ghi chú (comment) là bao nhiêu?
    **Element:** UC-003 BR-002
    **Raised by:** /use-case-test, 2026-10-26
    **Blocking:** No
    **Status:** Open
    **Assumed:** 255 ký tự

    BR-002 yêu cầu nhập ghi chú nhưng không nêu giới hạn. Trong DB cột `comment` đang để kiểu `TEXT` không giới hạn.
    Các phương án (Readings):
    (a) 255 ký tự (đồng bộ với các trường văn bản khác);
    (b) Không giới hạn;
    (c) 2000 ký tự (theo giới hạn của hệ thống ERP cũ).
    ```
  - Khi BA trả lời (`/open-questions answer OQ-002 "Chọn (c) 2000 ký tự"`), hệ thống lưu tên người chốt, ngày chốt và tự động cập nhật vào `UC-003` + `entity_model.md`.
  - Đi kèm script deterministic `spec_lint.py` kiểm tra chéo toàn bộ tài liệu (phát hiện rule mâu thuẫn giữa 2 file Use Case, thiếu luồng ngoại lệ khi thanh toán lỗi, hoặc còn câu hỏi `Blocking: Yes` chưa được BA trả lời).

### 4.3. `github/spec-kit` (`/speckit.clarify`) — Ma Trận 10 Chiều & Bảng Option Khuyến Nghị

- Khi kết hợp quy trình **Brownfield Reverse-Engineering** (chạy `/speckit.specify` với chỉ thị *"Chỉ mô tả đúng hành vi hiện tại của code, đánh dấu `[NEEDS CLARIFICATION]` vào chỗ không rõ, cấm tự bịa tính năng mới"*) và chạy tiếp `/speckit.clarify`:
- AI quét bản spec qua **10 chiều (Taxonomy Scan)**: *Functional Scope, Domain & Data Model, UX Flow, Non-Functional, Integrations, Edge Cases & Concurrency, Constraints, Terminology, Completion Signals, Placeholders*.
- Chọn ra tối đa 5 câu hỏi có chỉ số **`Impact × Uncertainty`** cao nhất và trình bày từng câu theo chuẩn bảng:
  ```markdown
  **Question:** Khi hai thu ngân cùng bấm áp dụng một mã Flash-Voucher chỉ còn 1 lượt cuối cùng, hệ thống xử lý thế nào? (FR-006)
  Tại sao quan trọng: Quyết định này định hình cơ chế khóa đồng thời (Locking) và thông báo lỗi trên màn hình POS.

  **Recommended:** Option A - Giữ cơ chế khóa bi quan/hàng đợi hiện tại, người thứ 2 nhận mã lỗi 409 Conflict kèm thông báo hết lượt.

  | Option | Description |
  | :--- | :--- |
  | A | Ai chạm khóa trước được hưởng; request thứ 2 trả về lỗi 409 "Voucher đã hết lượt" |
  | B | Cho phép vượt trần tạm thời trong 5 giây rồi đối soát hậu kiểm (Eventual reconciliation) |
  | C | Xếp hàng chờ (Queue) tối đa 3 giây xem người thứ nhất có hủy đơn không |
  | Short | Nhập câu trả lời ngắn khác (<= 5 từ) |
  ```
- Ngay sau khi BA gõ `"A"` hoặc `"yes"`, công cụ tự ghi log vào mục `## Clarifications -> ### Session YYYY-MM-DD` và sửa trực tiếp vào mục Functional Requirements / Edge Cases của file `spec.md`.

### 4.4. Bộ Đôi Từ Cộng Đồng Senior Việt Nam: `MinhThang1009/dotclaude` (`audit-logic`) & `rune-kit/rune` (`ba` + `converge`)

Nếu người kể chuyện với Đạt là một Senior ở công ty Việt Nam, xác suất rất cao anh ấy đang dùng hoặc lấy cảm hứng trực tiếp từ 2 repo mã nguồn mở rất chất lượng của dev Việt này:

1. **Plugin `audit-logic` ("Gate Tầng 0") trong `MinhThang1009/dotclaude`:**
   - Bắt buộc AI **đọc từng dòng (line-by-line)** toàn bộ file trong module (cấm dùng subagent tóm tắt qua loa vì sẽ mất ngữ cảnh liên file).
   - Bắt buộc lập bảng kiểm chứng từng hàm public: `| function | production caller(s) | unit test(s) | gaps |`. Hàm nào có unit test xanh mượt nhưng cột `production caller(s)` trống trơn $\rightarrow$ bắt sống **Dead Code**.
   - Bắt lỗi **`[UNIT-TEST-BLIND]`**: Code có test nhưng test mock toàn bộ DB/ORM nên truyền sai tên cột hay thiếu transaction mà test vẫn pass.
   - Phân loại chuẩn xác: 🔴 **HIGH** (Ghi sai dữ liệu tiền/kho/đơn hàng vào DB, race condition làm lệch số dư, bypass bảo mật), 🟡 **MEDIUM** (Thiếu validate ở 1 nhánh, lỗi 500 khi đụng độ đồng thời nhưng không làm bẩn dữ liệu), 🔵 **INFO** (Dead code, comment cũ lệch code).
2. **Hệ sinh thái `rune-kit/rune` (`ba`, `converge`, `autopsy`, `logic-guardian`):**
   - Skill **`/rune ba`**:
     - Có **Explore-First Gate**: Trước khi hỏi BA, bắt buộc chạy `Read/Glob/Grep` trong code xem câu trả lời đã có sẵn chưa.
     - Có **CONTEXT.md Cross-Reference Gate (Bước 2.6)**: Khi BA hoặc tài liệu cũ nói *"Hệ thống đang làm X"*, agent tự động `Grep` vào code. Nếu thấy code đang làm `Y`, nó bật cổng chặn ngay lập tức:
       > *"Tài liệu/Bạn nói hệ thống làm X, nhưng đường chạy code thực tế tại `file:line` đang làm Y. Cái nào mới là chuẩn (canonical)?"*
     - Khi đưa ra các phương án (Options) cho BA chọn, nó chấm điểm **Completeness Score (X/10)** kèm ước lượng thời gian thực hiện bằng AI (`Human: ~2 days / AI: ~15 min`) để BA thấy rõ cái giá của việc chọn phương án làm tắt (Shortcut).
     - Cuối phiên, nó xuất bộ 3 file: `requirements.md` (chuẩn cú pháp EARS: `WHEN <trigger>, the <system> SHALL <response>`), `requirements.mermaid` (Sequence + State diagram), và `tasks.md`.
   - Skill **`/rune converge`**:
     - Quét đối chiếu **Spec $\leftrightarrow$ Code thực tế**, chuyên diệt căn bệnh **"Dead Button"** (Giao diện vẽ nút bấm rất đẹp, build/lint không lỗi, nhưng `onClick={() => {}}` hoặc gọi vào API route chưa hề được viết ở backend), phân loại thành 5 nhãn: `implemented`, `missing`, `partial`, `contradicts`, `unrequested` (code tự đẻ thêm ngoài spec).

---

## 5. Ví Dụ Thực Tế: AI Đọc Code Rồi Đặt Option Cho BA Chọn Như Thế Nào?

Để thấy rõ tại sao cách làm này lại "dã man" và hiệu quả đến vậy, hãy nhìn vào những gì xảy ra khi thả con bot này vào một hàm code thực tế:

**Giả sử trong code có đoạn xử lý chuyển tiền / hoàn đơn:**
```typescript
// wallet.service.ts:84
if (amount <= 0) throw new BadRequestException('Invalid amount');
// Không thấy kiểm tra amount > MAX_LIMIT
// Khi lỗi mạng, catch (err) { logger.warn(err); return null; }
```

Nếu hỏi một lập trình viên thường, họ chỉ đọc lướt qua. Nhưng khi chạy pipeline **Reverse-Spec + Logic Audit**, tool sẽ xuất ra trong file BA như sau:

```markdown
### Requirement: Chuyển Quỹ Nội Bộ (FR-004)
Hệ thống PHẢI từ chối giao dịch khi số tiền chuyển nhỏ hơn hoặc bằng 0 (`wallet.service.ts:84`).

<!-- [GAP-01: Không tìm thấy trần giới hạn số tiền tối đa cho 1 lần chuyển trong code] -->
<!-- [GAP-02: Tại dòng 92, lỗi kết nối bị nuốt (catch & return null) thay vì rollback hoặc báo lỗi cho người dùng] -->
```

Và ngay lập tức trên màn hình của BA hiện ra **Bảng Quyết Định**:

| Mã Điểm Mờ | Phát Hiện Trong Code (`file:line`) | Câu Hỏi Cho BA & Các Lựa Chọn (Options) |
| :--- | :--- | :--- |
| **`GAP-01`** | `wallet.service.ts:84` chỉ chặn `amount <= 0`, không có trần tối đa (`MAX_LIMIT`). | **Có giới hạn số tiền tối đa cho 1 giao dịch chuyển quỹ không?**<br/>• **Option A (Khuyến nghị):** Giới hạn tối đa `500.000.000 VNĐ/lần` theo quy chế ngân quỹ chuỗi.<br/>• **Option B:** Không giới hạn, chỉ cần đủ số dư khả dụng (`balance >= amount`).<br/>• **Option C:** Giới hạn theo cấp bậc cửa hàng (Quán thường: 50tr, Quán Flagship: 200tr). |
| **`GAP-02`** | `wallet.service.ts:92` bắt lỗi `catch` rồi trả về `null` âm thầm (Silent Failure). | **Khi dịch vụ ghi sổ cái gặp sự cố kết nối, hệ thống phải ứng xử thế nào?**<br/>• **Option A (Khuyến nghị - Bắt Bug):** Hủy toàn bộ giao dịch (Rollback), trả lỗi `503` và yêu cầu POS thử lại kèm `Idempotency-Key`.<br/>• **Option B:** Đẩy giao dịch vào hàng đợi chờ xử lý sau (Async Retry Queue).<br/>• **Option C:** Giữ nguyên hành vi trả về `null` hiện tại. |

**Kết quả:**
- BA không cần biết đọc code TypeScript hay SQL vẫn nắm trọn 100% những gì hệ thống đang làm ngầm.
- BA chỉ cần gõ: `GAP-01: B, GAP-02: A`.
- Ngay lập tức:
  1. `GAP-01` được ghi vào file BA chính thức là *"Không giới hạn trần chuyển quỹ, miễn đủ số dư"*.
  2. `GAP-02` được xác nhận là **1 Bug mức độ HIGH** (do code hiện tại đang làm Option C nhưng BA chốt Option A) và tự động sinh ticket sửa code + viết Regression Test!

---

## 6. Cách Ráp Ngay Workflow Này Vào Dự Án Của Đạt (`omnipos-finledger-hub`)

Đạt không cần phải đi xin bộ tool bí mật của anh Senior kia, vì **ngay trên máy của Đạt hiện tại (với OMP + AgentKit)** đã có sẵn 80% mảnh ghép, và có thể cài thêm các repoオープン-source ở trên chỉ bằng 1 dòng lệnh:

### Cách 1: Dùng Ngay Bộ Skill Có Sẵn Trong Máy Đạt (Không Cần Cài Thêm Gì)
Trong môi trường OMP hiện tại của Đạt đã có sẵn chuỗi kết hợp:
1. **Quét hàng trăm Edge-Cases & Lỗ hổng nghiệp vụ từ code:**
   ```text
   /ak:scenario ../omnipos-finledger-hub/apps/api/src --saturation --domain business
   ```
   *(Phân rã code qua 12 chiều: Timing/Race Condition, Scale, State Transitions, Error Cascades, Business Logic... cho đến khi cạn kiệt kịch bản mới).*
2. **Dịch ngược & Phỏng vấn chốt Spec với bảng Option trực quan:**
   Kết hợp `/ak:docs` + `/ak:brainstorm` + công cụ `ask` (hiển thị form trắc nghiệm Radio/Checkbox ngay trong terminal của OMP để Đạt tích chọn Option A / B / C).

### Cách 2: Cài Thêm Các Bộ Skill Chuyên Nghiệp Từ GitHub (Miễn Phí 100%, MIT/Apache-2.0)
Nếu Đạt muốn trải nghiệm đúng các bộ tool chuyên biệt vừa nghiên cứu:
1. **Cài `InferSpec` (Chuyên dịch ngược Code $\rightarrow$ OpenSpec + hỏi `[GAP]`):**
   ```powershell
   uvx inferspec init --platform claude-code
   # Sinh ra 2 lệnh: /inferspec-scan và /inferspec-cap
   ```
2. **Tham khảo/Cài `AI Unified Process` (Chuyên xuất Use Case Diagram + `UC-XXX.md` + `open_questions.md`):**
   - Repo: `https://github.com/AI-Unified-Process/marketplace` (`aiup-core/skills/reverse-engineer` & `open-questions`).
3. **Tham khảo `audit-logic` ("Gate Tầng 0") của `MinhThang1009/dotclaude` và `ba` / `converge` của `rune-kit/rune`:**
   - Repo: `https://github.com/MinhThang1009/dotclaude` (`plugins/audit-logic/skills/audit-logic/SKILL.md`)
   - Repo: `https://github.com/rune-kit/rune` (`skills/ba/SKILL.md` & `skills/converge/SKILL.md`)

---

## 6.5. Cập Nhật Quan Trọng: Cơ Chế "Chạy Web Riêng (Zero-Import Out-of-Repo) + Cấu Hình Business Rules Từ Đầu"

Với thông tin bổ sung: ***(1) Cấu hình Business Rule ngay từ đầu*** và ***(2) Chạy thành một Web App riêng biệt, không hề import hay cài cắm thư viện vào trong source code của dự án*** — bức tranh kỹ thuật đã khớp 100% với mô hình **Out-of-Repo AI Spec & QA Control Plane**.

Có **4 đại diện thực tế** hoạt động theo đúng kiến trúc Web độc lập này:

| Hệ Thống / Repo | Cách Chạy Web Riêng (Zero-Import) | Bước 1: Cấu Hình Business Rule Từ Đầu | Bước 2 & 3: Quét Code Ra Bug + Xuất File BA & Bảng Chọn Option Trên Web |
| :--- | :--- | :--- | :--- |
| **1. [`truecourse-ai/truecourse`](https://github.com/truecourse-ai/truecourse)**<br/>*(Open-source MIT, Next/React + Node + Postgres, chạy tại `localhost:3000`)* | Chạy server riêng ở ngoài (`TRUECOURSE_MODE=local`). Chỉ trỏ đường dẫn tới folder repo trên máy hoặc kết nối qua GitHub App. Repo dự án **không cần sửa hay import 1 dòng code nào**. | Bắt buộc vào **`Settings › Workspace`** khai báo định nghĩa sản phẩm & quy tắc cốt lõi trước tiên (*"nothing connects, no scan until the workspace has said it"*). | • Bấm **`SpecScanButton`** trên Web: AI đọc code + docs, bóc tách thành kho **Claims (Quy tắc nghiệp vụ)**, **Interfaces** và **Flows**.<br/>• Tự sinh Playwright test chạy kiểm chứng.<br/>• Màn hình **`SpecConflictDetail.tsx`** hiển thị song song 2 bên mâu thuẫn kèm **Judge's Assessment** và 3 nút bấm cho BA/PO chốt ngay trên Web: **`[Bên A đúng]`**, **`[Bên B đúng]`**, hoặc **`[Không phải xung đột (Dismiss)]`**. |
| **2. [`dmux/speckit-assistant`](https://github.com/dmux/speckit-assistant)**<br/>*(Open-source MIT, Next.js 15 + ReactFlow + Hexagonal Architecture, chạy tại `localhost:18080`)* | Gõ `npx speckit-assistant` để bật Web Dashboard riêng biệt (cổng `18080`), trỏ vào đường dẫn workspace bất kỳ. | Cột 1 trên Web là **`1. Constitution`**: Nơi BA/Tech Lead nhập các nguyên tắc bất biến, Business Rules và ràng buộc toàn dự án trước khi quét. | • Web tự gọi ngầm (`ProcessAgentRunner.ts`) các agent (`po.md`, `qa.md`, `security.md`, `techlead.md`) để đọc source code sinh ra **`2. Specification` (BA File)**.<br/>• Màn hình **Human Review Portal & Clarify** hiển thị các câu hỏi mập mờ dưới dạng **Option A / B / C** để BA bấm duyệt hoặc kéo thả trên bảng **Kanban / ReactFlow DAG**. |
| **3. [`AI Unified Process Studio`](https://unifiedprocess.ai/studio.html)** + **[`AI-Unified-Process/marketplace`](https://github.com/AI-Unified-Process/marketplace)** | Web App độc lập kết nối vào Git repo từ bên ngoài. | Khai báo **`Vision & Requirements Catalog`** (`FR-XXX`, `NFR-XXX`, `C-XXX`) và từ điển **`Glossary`** ngay trên trình duyệt. | • Bấm nút **`Generate`** trên Web để dịch ngược code ra **BPMN 2.0**, **Use Case (`UC-XXX`)**, **Business Rules (`BR-XXX`)** và **ERD**.<br/>• Tab **`Open Questions` (`OQ-XXX`)** trên Web liệt kê mọi điểm code mập mờ kèm giá trị đang giả định (`Assumed`) và các phương án `(a), (b), (c)` để BA chọn và lưu thẳng thành commit/PR. |
| **4. [`mthang1801/flow-trace-genesis`](https://github.com/mthang1801/flow-trace-genesis)**<br/>*(Của Senior Việt Nam `mthang1801`, Apache-2.0)* | Chạy ngoài repo bằng tham số `TARGET_DIR=/path/to/project`, biên dịch ra **Web App HTML độc lập (`index.html` + Cytoscape.js Knowledge Graph)** mở trực tiếp trên trình duyệt. | Chạy bước **Profile Questionnaire** đầu tiên để khóa các quy ước kiến trúc, quy tắc nghiệp vụ và điểm vào (entrypoints) của dự án. | Xuất giao diện Web 12 탭 (tabs) gồm: **Interactive Knowledge Graph**, **Sequence Diagram**, **06. Validation Rules**, **07. Business Spec Ngược**, **08. Failure Modes (Checklist lỗi cho QA)**, **10. Code Review (Bugs)** và **11. Open Items (Điểm mờ cần BA/Domain Owner xác nhận)**. |


## 6.6. Mảnh Ghép Hoàn Chỉnh: "Đọc Code Dự Án + Gửi Link Web/Account Tự Lên Website Test + AI Tự Thực Thi (Execute)"

Khi kết hợp thêm chi tiết: ***(1) Đọc source code dự án, (2) Cung cấp Link Website + Tài khoản (Account/Credentials) để nó tự mở trình duyệt lên Website test thật, (3) Sinh tài liệu BA & danh sách Bug, và (4) Có AI tự động thực thi (Execute tests / Self-heal / Fix)*** — đây chính là thế hệ **Autonomous Hybrid AI QA Platform (Static Code + Live Browser Agent)**.

Dưới đây là **5 Open-Source Repositories trên GitHub** làm chính xác toàn bộ chu trình này mà Đạt có thể clone về dùng ngay (không cần xin repo nội bộ của anh Senior kia):

| # | Open-Source Repo (GitHub) | Cơ Chế "Đọc Code + Nhận Link/Account Lên Web Test + AI Thực Thi" | Điểm Ăn Tiền Nhất |
| :--- | :--- | :--- | :--- |
| **1** | **[`NihadMemmedli/quorvex_ai`](https://github.com/NihadMemmedli/quorvex_ai)**<br/>*(Quorvex AI — MIT License, Python + Next.js + Playwright + Docker, chạy tại `localhost:3000`)* | • **Web Dashboard riêng (`localhost:3000`):** Có kho lưu **App URL + Encrypted Credentials (Account/Password)** và **Live Browser VNC** (xem trực tiếp AI đang bấm nút gì trên màn hình).<br/>• **20 AI Agents chuyên biệt (`.claude/agents/`):**<br/>  1. `app-explorer.md` & `api-explorer.md`: Tự đăng nhập bằng account được cấp, bò qua mọi trang, mở mọi menu ẩn, điền form, bắt toàn bộ API calls.<br/>  2. `requirements-analyst.md`: Từ dữ liệu khám phá + code, **tự động viết ra file BA (`REQ-001..`, Acceptance Criteria, Ma trận RTM, Gap Analysis)**.<br/>  3. `playwright-skill-executor.md` & `playwright-test-healer.md`: AI **tự thực thi (execute)** test trên trình duyệt thật và tự sửa test (self-heal) khi giao diện thay đổi.<br/>  4. `security-analyzer.md` + `load-test-generator.md` + `bug-report-generator.md`: Tự chạy quét bảo mật (ZAP/Nuclei), bắn tải (k6) và xuất báo cáo Bug. | Có **Approval Gates (Cổng duyệt)** cho BA/QA chốt trước khi chạy; bao trọn từ **Explore Web $\rightarrow$ Xuất BA Requirements $\rightarrow$ AI Thực thi Playwright/k6/Security**. |
| **2** | **[`EvolvingAgentsLabs/qa`](https://github.com/EvolvingAgentsLabs/qa)**<br/>*(10-Phase Autonomous Code + Browser QA Engine)* | • **Bước 1 (Đọc Code trước):** `CodeAnalysisAgent` đọc source code tìm bug logic/bảo mật và quét `enum UserRole`, route guards, DB schema để tự nhận diện các vai trò (Admin, Editor, Cashier...).<br/>• **Bước 2 (Giả lập 9 Personas):** Mỗi vai trò đẻ ra 3 tính cách: *Methodical (cẩn thận)*, *Impatient (bấm liên tục khi trang chưa load xong)*, *Confused (đi lạc, bấm nút Back liên tục)*.<br/>• **Bước 3 (Nhận Link + Account `qa-auth.json`):** `BrowserTestAgent` lấy URL + tài khoản đăng nhập vào website thật, đóng vai 9 Personas đi phá web và **Cross-Validate (Kiểm chứng chéo)** xem bug tìm thấy trong code có thực sự nổ trên web thật không (`confirmed_e2e` vs `static_only`).<br/>• **Bước 4 (Crystallization):** Tự đóng băng thành bộ script Playwright và xuất hàng loạt file Bug chuẩn Jira (`issues/INDEX.md`, `SEC-001.md`, `FUNC-001.md`). | Cực mạnh ở bước **đọc code để hiểu nghiệp vụ/phân quyền trước rồi mới cầm account lên web thật kiểm chứng chéo**. |
| **3** | **[`truecourse-ai/truecourse`](https://github.com/truecourse-ai/truecourse)**<br/>*(MIT License, 537 stars — "IDE for Product Owners")* | • **Web riêng (`localhost:3000`):** Cấu hình quy tắc sản phẩm ở **Settings › Workspace** từ đầu.<br/>• Đọc **Code + Docs** $\rightarrow$ bóc tách thành **Claims (Quy tắc nghiệp vụ)** và **Flows**.<br/>• AI tự dựng/kết nối vào trang web đang chạy, tự seed tài khoản và **thực thi Playwright E2E test** cho từng Claim.<br/>• Chỗ nào Web chạy lệch với Tài liệu/Code $\rightarrow$ hiện lên màn hình **`SpecConflictDetail.tsx`** với 3 nút Option cho BA bấm chốt. | Giao diện dành riêng cho **Product Owner / BA** đối chiếu 3 chiều: **Tài liệu BA $\leftrightarrow$ Source Code $\leftrightarrow$ Website chạy thật**. |
| **4** | **[`korayuysal/qualyx`](https://github.com/korayuysal/qualyx)**<br/>*(MIT License, Next.js Web Dashboard + Claude Code CLI + Playwright)* | • Có **Web Dashboard riêng (`apps/web`)** quản lý Scenarios, Runs, Monitoring.<br/>• Khai báo **Business Rules (`rules:`)**, **Website URL (`url:`)** và **Tài khoản (`auth.credentials`)** bằng tiếng người tự nhiên.<br/>• **AI Thực thi:** Claude Code CLI điều khiển Playwright tự đăng nhập vào website, tự tìm nút bấm (không cần viết CSS selector) để kiểm tra từng Business Rule và stream kết quả trực tiếp về Web Dashboard. | Cực kỳ gọn nhẹ nếu muốn **viết Business Rules từ đầu + gửi URL/Account cho AI tự lên web thực thi**. |
| **5** | **[`adlerqa/wardeniq`](https://github.com/adlerqa/wardeniq)** & **[`opslane/verify`](https://github.com/opslane/verify)**<br/>*(MIT License)* | • **`wardenIQ` (`localhost:8001`):** Đọc tài liệu + quét sâu vào **Production Code (`Mind Map`)** để chấm từng tính năng là `covered / partial / uncovered`, sinh bộ Test Cases (Functional, E2E, API) và có nút **`Start Developing`** để AI tự thực thi code/test rồi mở Pull Request.<br/>• **`opslane/verify`:** Đọc Plan/Spec + Code cũ + Diff, hỏi người dùng các điểm mờ để chốt **Acceptance Criteria**, sau đó tự boot cả hệ thống lên chạy trình duyệt thật và chụp lại bằng chứng (**Receipts**: ảnh màn hình, dòng DB thật, HTTP response). | Giải quyết triệt để bài toán **"Không tin lời AI nói miệng — bắt AI chạy trên trình duyệt/DB thật và nộp biên lai bằng chứng (Receipts)"**. |

## 7. Nguồn Tham Khảo & Kiểm Chứng

1. **InferSpec (Development-Driven Spec — Reverse-infer OpenSpec from code + interactive gap Q&A):**
   - GitHub: [https://github.com/anrylu/infer-spec](https://github.com/anrylu/infer-spec)
   - PyPI: [https://pypi.org/project/inferspec/](https://pypi.org/project/inferspec/)
2. **AI Unified Process Marketplace (`/reverse-engineer`, `/open-questions`, `/spec-review`):**
   - GitHub: [https://github.com/AI-Unified-Process/marketplace](https://github.com/AI-Unified-Process/marketplace)
   - Phân tích so sánh bởi Simon Martinelli (10/2026): [Reverse Engineering Existing Code into Specs](https://martinelli.ch/reverse-engineering-existing-code-into-specs/)
3. **GitHub Spec Kit (`/speckit.specify`, `/speckit.clarify` Ambiguity Taxonomy & Option Table):**
   - GitHub: [https://github.com/github/spec-kit](https://github.com/github/spec-kit)
   - Hướng dẫn Reverse-Engineer Brownfield với Spec Kit (Luis Mori, 04/2026): [How to Reverse-Engineer an Existing Feature into GitHub Spec Kit Artifacts](https://luismori.dev/article/how-to-reverse-engineer-existing-features-into-spec-kit-artifacts)
4. **MinhThang1009/dotclaude (`audit-logic` — Line-by-line logic bug auditor & caller/test gap matrix):**
   - GitHub: [https://github.com/MinhThang1009/dotclaude/tree/main/plugins/audit-logic](https://github.com/MinhThang1009/dotclaude/tree/main/plugins/audit-logic)
5. **Rune-kit/rune (`ba` Ambiguity/Completeness scoring & `converge` Spec-to-Code gap detector):**
   - GitHub: [https://github.com/rune-kit/rune](https://github.com/rune-kit/rune)
6. **TrueCourse (`truecourse-ai/truecourse` — Turns PRDs/Docs into Claims & Playwright E2E tests to catch code-doc drift):**
   - GitHub: [https://github.com/truecourse-ai/truecourse](https://github.com/truecourse-ai/truecourse)
7. **Multi-Agent Reverse Engineering Skills (`shinpr/claude-code-workflows`, `njt/powerups-requirements`, `griddynamics/rosetta`):**
   - `shinpr/claude-code-workflows`: [skills/recipe-reverse-engineer/SKILL.md](https://github.com/shinpr/claude-code-workflows/blob/main/skills/recipe-reverse-engineer/SKILL.md)
   - `njt/powerups-requirements`: [skills/reverse-engineering-requirements/SKILL.md](https://github.com/njt/powerups-requirements/blob/main/skills/reverse-engineering-requirements/SKILL.md)
   - `griddynamics/rosetta`: [instructions/r2/core/skills/reverse-engineering/SKILL.md](https://github.com/griddynamics/rosetta/blob/main/instructions/r2/core/skills/reverse-engineering/SKILL.md)
8. **Desloppify (Mechanical + 20-subagent LLM codebase health harness):**
   - GitHub: [https://github.com/peteromallet/desloppify](https://github.com/peteromallet/desloppify)
   - Báo cáo thực nghiệm nội bộ: `plans/reports/research-261102-0858-desloppify-evaluation.md`
9. **SpecKit Assistant (`dmux/speckit-assistant` — Standalone Next.js 15 Web Dashboard for Constitution, Spec, QA/PO Personas & Review):**
   - GitHub: [https://github.com/dmux/speckit-assistant](https://github.com/dmux/speckit-assistant)
10. **Flow-Trace Genesis (`mthang1801/flow-trace-genesis` — Out-of-repo codebase analyzer generating interactive Web Flow Handbooks with Reverse Business Spec, QA Failure Modes & Open Items):**
    - GitHub: [https://github.com/mthang1801/flow-trace-genesis](https://github.com/mthang1801/flow-trace-genesis)
11. **AI Unified Process Studio (Web-based workspace for Requirements, Use Cases, Business Rules & Open Questions):**
    - Trang chủ & kiến trúc: [https://unifiedprocess.ai/studio.html](https://unifiedprocess.ai/studio.html)
12. **Quorvex AI (`NihadMemmedli/quorvex_ai` — Self-hosted AI QA Dashboard with Live Browser Explorer, Credentials Manager, Requirements Analyst & Self-Healing Playwright Executor):**
    - GitHub: [https://github.com/NihadMemmedli/quorvex_ai](https://github.com/NihadMemmedli/quorvex_ai)
13. **EvolvingAgentsLabs QA (`EvolvingAgentsLabs/qa` — 10-Phase Static Code Analysis + Persona Simulation + Live Authenticated Browser Cross-Validation):**
    - GitHub: [https://github.com/EvolvingAgentsLabs/qa](https://github.com/EvolvingAgentsLabs/qa)
14. **Qualyx (`korayuysal/qualyx` — Web Dashboard + Natural Language Business Rules + Authenticated Playwright Execution via Claude CLI):**
    - GitHub: [https://github.com/korayuysal/qualyx](https://github.com/korayuysal/qualyx)
15. **wardenIQ (`adlerqa/wardeniq`) & Verify (`opslane/verify`):**
    - wardenIQ: [https://github.com/adlerqa/wardeniq](https://github.com/adlerqa/wardeniq)
    - opslane/verify: [https://github.com/opslane/verify](https://github.com/opslane/verify)

---

## 8. Câu Hỏi Chưa Giải Quyết

1. **Tên chính xác của bộ repo nội bộ mà anh Senior kia đang dùng:** Anh ấy đang xài một trong các bản open-source kể trên (`rune-kit/rune`, `dotclaude`, `InferSpec`, `Spec-Kit`, `BMAD`) hay một bản custom nội bộ của công ty anh ấy viết đè lên Claude Code / Cursor?
2. **Định dạng đầu ra BA mà Đạt muốn áp dụng thử:** Đạt muốn xuất ra kiểu **Use Case truyền thống (`UC-001`, `BR-001` + bảng ER)** như `AI Unified Process`, hay kiểu **PRD + User Stories (`GIVEN/WHEN/THEN`) + Bảng câu hỏi trắc nghiệm** như `InferSpec` / `Spec-Kit` / `Rune`?
