# Handoff & Lịch sử các Session khôi phục từ `agy` (`antigravity-cli` → `Antigravity IDE`)

- **Thời điểm trích xuất:** `2026-11-27 11:07 (+07:00)`
- **Lý do tách biệt lịch sử:** App **Orca / `agy`** lưu dữ liệu phiên tại `C:\Users\DAT\.gemini\antigravity-cli\`, trong khi **Antigravity IDE** lưu tại `C:\Users\DAT\.gemini\antigravity\`. Do đó sidebar của IDE không tự hiển thị các session tạo bên Orca/`agy`, nhưng toàn bộ transcript và dữ liệu đều còn nguyên vẹn 100%.

---

## 1. Session Quản lý Cron Job FB Groups Radar (`5dfa8d01-286e-4868-853c-c2752569c36f`)
- **Workspace:** `D:\study\career-ops` | **Số bước:** `1.413` | **Cập nhật cuối:** `2026-11-27 08:52 (+07:00)`
- **Transcript gốc:** `C:\Users\DAT\.gemini\antigravity-cli\brain\5dfa8d01-286e-4868-853c-c2752569c36f\.system_generated\logs\transcript.jsonl`
- **Những gì đã làm & quyết định:**
  1. Từ chối lịch phỏng vấn **MTC Group** (`FB-007`, Vinhomes Grand Park Q.9, format gọi 5 ứng viên vào 1 room Meet).
  2. Soạn email/thư ứng tuyển cho **SDVICO** (`FB-002`, 4.4/5) và **REECOTECH** (`FB-001`, 4.1/5); lưu **Team Freelance Thủy Mai Remote** (`FB-010`, 3.9/5).
  3. Xây dựng trọn bộ hệ thống **FB Groups JD Radar** quét **105 Facebook Groups** (`local/fb-groups/scan-fb-groups.mjs`, `fb-jd-filter.mjs`, `fb-tracker.mjs`, `fb-dashboard.mjs`, `groups.yml`, skill `.agent/skills/fb-jd-scan/SKILL.md`).
  4. Cấu hình tự khởi động cùng Windows (`%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup\career-ops-fb-radar.vbs` → `local/fb-groups/start-fb-radar.cmd`).
  5. Chạy song hành:
     - **Live Dashboard & Auto-Scan Daemon (3 giờ/lần):** `node local/fb-groups/fb-tracker.mjs serve --port 4321 --auto-scan --scan-on-start --interval-min 180` → `http://127.0.0.1:4321`
     - **AI Cron Job trong phiên (`schedule`):** Đối chiếu sâu các JD mới + ảnh đính kèm với `cv.md` và `config/profile.yml`, lọc bài sinh viên tìm việc / lệch stack.

---

## 2. Session Ôn luyện Phỏng vấn 278 Câu & Playbook 48h (`5974c04a-54e1-48ce-86c2-57a2dba4008e`)
- **Workspace:** `D:\study\nest` | **Số bước:** `958` | **Cập nhật cuối:** `2026-11-26 21:29 (+07:00)`
- **Transcript gốc:** `C:\Users\DAT\.gemini\antigravity-cli\brain\5974c04a-54e1-48ce-86c2-57a2dba4008e\.system_generated\logs\transcript.jsonl`
- **Những gì đã làm & đang dừng ở đâu:**
  1. Tích hợp 18 câu phỏng vấn thực tế **HEMIDI (26/11)** (`hmd-1..18`, đủ bản trả lời ngắn 25–30s) vào `D:\study\hoc\nest\plans\reports\phong-on-phong-van-fullstack-260-cau.html` (nâng tổng kho từ `260 → 278` câu, Focus Mode `144 → 162` câu).
  2. Chạy `/ak:brainstorm --ultra` chốt **Playbook Thực Chiến 48 Giờ** (ôn theo cụm lỗi đỏ thực tế + Active Recall nói thành lời thay vì đọc kịch bản dài).
  3. **Điểm dừng hiện tại:** Đang ở **Chặng 1 (`HEMIDI #01 → #04` — nhóm 🔴 Sửa dứt điểm)**, vừa xem mẫu file SQL Migration thực tế của **TypeORM** (`<timestamp>-Name.ts` sinh bằng CLI `typeorm migration:generate`, có `up`/`down`) và **Prisma**.

---

## 3. Session Bóc băng Ghi âm & Hậu kiểm PV HEMIDI (`31637c55-2eb6-4e27-92fb-86c7b2110b08`)
- **Workspace:** `D:\study\career-ops` | **Số bước:** `210` | **Cập nhật cuối:** `2026-11-26 12:26 (+07:00)`
- **Transcript gốc:** `C:\Users\DAT\.gemini\antigravity-cli\brain\31637c55-2eb6-4e27-92fb-86c7b2110b08\.system_generated\logs\transcript.jsonl`
- **Kết quả đầu ra:**
  - Bóc băng file ghi âm buổi phỏng vấn vòng 1 onsite tại **HEMIDI** (40m38s sáng 26/11).
  - Xuất checklist 18 câu hỏi + điểm cần vá tại `interview-prep/hemidi-danh-sach-cau-hoi-on-tap-2026-11-26.md` (bản sao tại `D:\study\2026\interview\hemidi-danh-sach-cau-hoi-on-tap-2026-11-26.md`) và cập nhật `interview-prep/question-bank.md`.

---

## 4. Các Session Gần Đây Khác Bên `agy` (`22/11 – 26/11/2026`)
- **`c76e04bb-4766-4bca-8895-57c40f7ca94a`** (`26/11 11:34`, `career-ops`): Chuẩn bị trước giờ phỏng vấn HEMIDI Junior NodeJS & xuất handoff `plans/handoffs/hemidi-post-interview-debrief-20261126-1133.md`.
- **`92a672b6-1d70-4f00-a445-6fd3aa0bc643`** (`25/11 14:52`, `career-ops`): Ghép ảnh tốt nghiệp.
- **`071ae75b-ec9b-4d70-9f42-2a3c29a3ade6`** (`25/11 14:48`, `career-ops`): Cắt video từ `4:10` đến `5:15`.
- **`de1eca83-a5d6-46db-b2a4-9fbb0430f307`** (`25/11 14:18`, `career-ops`): Đánh giá thư mời phỏng vấn Full-stack của MTC Group.
- **`2d039b28-87e3-41d0-a7ed-8909dd139d53`** (`23/11 18:31`, `advance-be`): Tìm tài liệu ôn phỏng vấn.
- **`53eeb3a1-265e-4873-9c81-02181c23aa59`** (`23/11 17:54`, `career-ops`): Tùy chỉnh / ẩn UI của `agy`.
- **`7fea3237-9f75-45fa-add6-657fe8248e40`** (`23/11 11:45`, `career-ops`): Kiểm tra đồng bộ chức danh trên CV (`CV Title Consistency Check`).
