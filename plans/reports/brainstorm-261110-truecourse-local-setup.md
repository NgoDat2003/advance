# Brainstorm Report: Triển Khai Nguyên Bản `truecourse-ai/truecourse` (Out-of-Repo AI QA & Product Spec IDE)

- **Ngày chốt:** 2026-11-10
- **Hướng đã chọn:** **Phương án C — Clone nguyên bản 100% repo chính hãng [`truecourse-ai/truecourse`](https://github.com/truecourse-ai/truecourse)** về `D:/study/advance-be/tools/truecourse` (Zero-Import, giữ nguyên 100% source code gốc của tác giả, cấu hình chạy Local Mode với `claude` CLI sẵn có).

---

## 1. Brainstorm Contract

- **Outcome:** Bản clone nguyên bản 100% của `truecourse-ai/truecourse` nằm tại `D:/study/advance-be/tools/truecourse`, được cấu hình `.env` chuẩn xác cho môi trường Windows của Đạt, khởi chạy Web Dashboard tại `http://localhost:3000` (client) và `http://localhost:3001` (server + `/mcp`), sẵn sàng kết nối vào `D:/study/advance-be/omnipos-finledger-hub` để:
  1. Khai báo định nghĩa sản phẩm & Business Rules gốc tại **Settings › Workspace**.
  2. Quét tài liệu và source code dự án để rút trích kho **Claims (Quy tắc nghiệp vụ)**, **Interfaces**, và **Flows**.
  3. Phát hiện mâu thuẫn (Conflicts / Drifts) và hiển thị màn hình **`SpecConflictDetail`** để bấm chọn Option (**`[Bên A đúng]`**, **`[Bên B đúng]`**, **`[Bỏ qua]▪`**).
  4. Tự động dùng `claude` CLI + `@truecourse/guard-runner` (Playwright) thực thi kiểm thử E2E trên giao diện Web thật.
- **Constraints:**
  - **100% Upstream Source Code:** Không tự viết code thay thế hay làm biến dạng repo gốc; chỉ cấu hình `.env` (và ánh xạ cổng DB nếu cần tránh đụng cổng `5432` của `postgres.exe` Windows Service).
  - **Project-Local Policy:** Đặt `TRUECOURSE_RUNTIME_DIR=D:/study/advance-be/tools/truecourse/.runtime` và `TRUECOURSE_LOG_DIR=D:/study/advance-be/tools/truecourse/.runtime/logs` trong `.env` để không ghi dữ liệu ra thư mục Global `~/.truecourse-runtime`.
  - **Zero-Import:** Không sửa đổi hay thêm thư viện vào `omnipos-finledger-hub`.
  - **Tránh xung đột cổng (Đã kiểm chứng thực tế trên máy):**
    - Cổng `5432` trên máy Đạt đang bị chiếm bởi `postgres.exe` (PID `6932`, Windows Service) và cổng `5434` dùng cho `omnipos-hub-pg`. Do đó Database của TrueCourse cần chạy trên cổng riêng **`5435`** (qua Docker `127.0.0.1:5435:5432` hoặc tạo DB `truecourse` riêng) và trỏ `DATABASE_URL=postgres://truecourse:truecourse@127.0.0.1:5435/truecourse`.
    - Cổng của TrueCourse (`3000` / `3001`) hoàn toàn không đụng với cổng của `omnipos-finledger-hub` (`3100` / `3101`), cho phép chạy song song cả hai hệ thống cùng lúc.
- **Non-Goals:**
  - Không cấu hình chế độ Cloud Hosted (`WORKOS_*`, `GITHUB_APP_*`, `SENTRY_DSN`), tắt toàn bộ telemetry (`POSTHOG_DISABLED=1`).
  - Không tự chế (mock) bất kỳ giao diện phụ nào ngoài bản gốc của `truecourse-ai/truecourse`.
- **Acceptance Criteria:**
  1. `tools/truecourse` được `git clone` sạch từ `https://github.com/truecourse-ai/truecourse.git` (và được thêm vào `.gitignore` của repo mẹ `advance-be` để không làm bẩn git history của khóa học).
  2. File `tools/truecourse/.env` có đầy đủ:
     - `TRUECOURSE_MODE=local`
     - `TRUECOURSE_LLM_TRANSPORT=claude-code`
     - `POSTHOG_DISABLED=1`
     - `TRUECOURSE_SECRET_KEY=<32-byte-base64>`
     - `TRUECOURSE_RUNTIME_DIR=D:/study/advance-be/tools/truecourse/.runtime`
     - `DATABASE_URL` kết nối Postgres thành công và tự chạy migration khi boot.
  3. Cài đặt xong `pnpm install` + Chromium cho `@truecourse/guard-runner` (`pnpm --filter @truecourse/guard-runner exec playwright install chromium`).
  4. Server (`http://localhost:3001/api/health`) và Web UI (`http://localhost:3000`) lên hình xanh mượt.

---

## 2. Trade-offs & Better Approaches

- **Trade-offs:**
  - *Phương án C1 (`NihadMemmedli/quorvex_ai`):* Mạnh về 20 agents khám phá web, nhưng phụ thuộc vào việc phải có API Key trả phí rời (`QUORVEX_LLM_API_KEY`) trong `.env` và thiếu giao diện bấm chọn Option khi xung đột Spec.
  - *Phương án C2 (`truecourse-ai/truecourse` — ĐÃ CHỌN):* Dùng trực tiếp `claude.cmd` sẵn có trên máy (`TRUECOURSE_LLM_TRANSPORT=claude-code`), không tốn API key ngoài, có sẵn Web UI xử lý xung đột Spec và chạy Playwright; điểm cần lưu ý là trên Windows cần bật Docker Desktop (hoặc Postgres local) và đổi cổng Postgres sang `5435` để không đụng `postgres.exe` (PID `6932`) đang chiếm cổng `5432`.
- **Better approaches:**
  - Khi cấu hình `tools/truecourse/.env`, chủ động đặt `TRUECOURSE_RUNTIME_DIR` vào ngay bên trong `D:/study/advance-be/tools/truecourse/.runtime` thay vì để mặc định (`~/.truecourse-runtime`), vừa tuân thủ tuyệt đối quy tắc Project-Local của repo vừa giúp dễ dàng xóa/dọn dẹp khi cần.

---

## 3. Handoff Brief (Chuyển giao sang `/ak:plan` hoặc `/ak:cook`)

```text
Objective: Clone the official `truecourse-ai/truecourse` repository verbatim into `D:/study/advance-be/tools/truecourse`, configure it for local zero-import execution on Windows using the existing `claude` CLI login and an isolated PostgreSQL database (avoiding the occupied port 5432), install dependencies + Playwright Chromium, and verify that the TrueCourse Web UI (`http://localhost:3000`) and API (`http://localhost:3001/api/health`) boot cleanly.
Done means:
1. `tools/truecourse/` is added to `D:/study/advance-be/.gitignore` and cloned verbatim from `https://github.com/truecourse-ai/truecourse.git`.
2. `tools/truecourse/.env` is configured with `TRUECOURSE_MODE=local`, `TRUECOURSE_LLM_TRANSPORT=claude-code`, `POSTHOG_DISABLED=1`, a generated 32-byte `TRUECOURSE_SECRET_KEY`, `TRUECOURSE_RUNTIME_DIR=D:/study/advance-be/tools/truecourse/.runtime`, and a working `DATABASE_URL` (using either the existing local Windows PostgreSQL on 5432 with a dedicated `truecourse` DB or Docker Postgres on port 5435 once Docker Desktop is started).
3. `pnpm install` and `pnpm --filter @truecourse/guard-runner exec playwright install chromium` complete inside `tools/truecourse`.
4. Smoke verification proves `GET http://localhost:3001/api/health` returns 200 OK and `http://localhost:3000` serves the TrueCourse Web Dashboard.
Out of scope: Modifying `omnipos-finledger-hub` source files, configuring WorkOS/GitHub App cloud auth, or writing custom mock UIs.
Constraints: Project-local files only (`D:/study/advance-be/tools/truecourse`); preserve upstream source code integrity.
```
