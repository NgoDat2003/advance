# Hướng Dẫn Kéo Đủ Tài Liệu & Tool Về Laptop (Mang Về Quê 3 Ngày)

Chỉ cần kéo đúng **2 repo** dưới đây về máy laptop là có **100% lộ trình 140 câu thực chiến, full code mẫu 7 bản Patch, Phòng Ôn 260 câu, Ngân hàng câu hỏi Việt hóa, mã nguồn NestJS thực hành và toàn bộ dữ liệu + tool lọc JD (`career-ops`)**:

- **Repo 1 (`advance`):** `https://github.com/NgoDat2003/advance.git`
- **Repo 2 (`nest`):** `https://github.com/NgoDat2003/nest.git`

---

## 1. Lệnh Clone / Pull trên Laptop

Mở PowerShell hoặc Git Bash tại thư mục học trên laptop (ví dụ `D:\study` hoặc bất kỳ ổ nào):

```powershell
# Tạo thư mục gốc nếu chưa có
mkdir D:\study -Force
cd D:\study

# 1) Kéo repo advance (chứa Cockpit 140 câu, Phòng Ôn 260 câu, Labs 06/12, interview-bank & career-ops-laptop-pack)
git clone https://github.com/NgoDat2003/advance.git advance-be

# 2) Kéo repo nest (chứa full source code NestJS + Prisma + BullMQ + XFetch Two-Tier Cache + stress scripts)
mkdir D:\study\hoc -Force
git clone https://github.com/NgoDat2003/nest.git D:\study\hoc\nest
```

> Nếu trên laptop đã clone sẵn từ trước thì chỉ cần `git pull --rebase` ở cả 2 thư mục trên.

---

## 2. Mở Bảng Điều Khiển Học & Phòng Ôn (Chạy 100% Offline, Không Cần Mạng)

- **Cockpit Lộ Trình 7+2 Ngày (Bản Thực Dụng 140 Câu + Full Code Mẫu 7 Patch có nút Ẩn/Hiện):**
  - Mở trực tiếp bằng trình duyệt: `advance-be\plans\reports\brainstorm-261127-fulltime-7day-sprint-ultra.html`
  - *(Bản đồng bộ cũng nằm sẵn tại: `D:\study\hoc\nest\plans\reports\brainstorm-261127-fulltime-7day-sprint-ultra.html`)*
- **Phòng Ôn Phỏng Vấn SRS 260 Câu (chỉ bấm giữ lọc 162 câu Focus Mode, hoặc bỏ qua 22 câu Senior theo nhãn trong Cockpit):**
  - Bấm link ngay trong Cockpit hoặc mở: `advance-be\plans\reports\phong-on-phong-van-fullstack-260-cau.html`
- **Ngân Hàng Câu Hỏi Tiếng Việt (`nestjs`, `nodejs`, `react`, `nextjs`):**
  - Mở: `advance-be\interview-bank\index.html` hoặc các file `.md` trong `advance-be\interview-bank\vi\`

---

## 3. Khôi Phục & Chạy Tool Job (`career-ops` + FB Group Radar + CV PDF) Trên Laptop

Toàn bộ phần dữ liệu bạn đã lọc JD, ghi chú debrief 3 buổi PV (`VOIP24H`, `Minh Trí`, `HEMIDI`), `question-bank.md`, `story-bank.md`, `local\fb-groups\`, `jds\`, và bộ CV PDF đã được đóng gói sạch (loại bỏ cookie đăng nhập Chrome cá nhân) tại:
`advance-be\career-ops-laptop-pack\`

Để bung sang thư mục `career-ops` trên laptop:

```powershell
# 1) Clone repo nền career-ops gốc (nếu trên laptop chưa có node_modules/engine gốc)
cd D:\study
git clone https://github.com/career-ops-hq/career-ops.git career-ops
cd D:\study\career-ops
pnpm install   # hoặc npm install

# 2) Chạy script 1 dòng để chép toàn bộ dữ liệu FB Radar, interview-prep, jds, data, config và CV PDF sang laptop:
powershell -ExecutionPolicy Bypass -File D:\study\advance-be\career-ops-laptop-pack\restore-career-ops-on-laptop.ps1 -TargetDir "D:\study\career-ops"

# 3) Chạy FB Radar / Dashboard ngay:
node D:\study\career-ops\local\fb-groups\fb-tracker.mjs serve --port 4321
```

> **Lưu ý:** Thư mục session Chrome `.fb-browser-profile` không đẩy lên GitHub để bảo vệ cookie Facebook của bạn. Lần đầu chạy quét FB trên laptop, script sẽ mở cửa sổ Chrome để bạn đăng nhập Facebook lại 1 lần là chạy tiếp bình thường.

---

## 4. Khởi Động Môi Trường Code Thực Hành (`Patch 1..7`) Trên Laptop

### A. Chạy NestJS + PostgreSQL (`:5436`) + Redis (`:6380`)
```powershell
cd D:\study\hoc\nest

# 1) Cài thư viện (nếu mới clone)
pnpm install

# 2) Tạo file .env dựa theo cấu hình local của repo (chú ý PORT=4000, DATABASE_URL dùng port 5436, REDIS_PORT=6380)
# 3) Bật PostgreSQL & Redis bằng Docker Desktop:
docker compose up -d

# 4) Sinh Prisma Client & kiểm tra test/build:
npx prisma generate
pnpm dev
```

### B. Chạy 2 Bài Lab Thực Hành ở `advance-be` (`Ngày 1` & `Ngày 2`)
- **Ngày 1 (`labs\lesson-06-redis`):** Yêu cầu Redis chạy (cổng `6379` mặc định hoặc truyền `REDIS_URL=redis://127.0.0.1:6380`):
  ```powershell
  cd D:\study\advance-be\labs\lesson-06-redis
  npm install
  $env:REDIS_URL="redis://127.0.0.1:6380"
  node my-solution.mjs
  ```
- **Ngày 2 (`labs\lesson-12-transaction`):** Chạy bài chấm ma trận 24 ô Isolation trên PostgreSQL 16:
  ```powershell
  cd D:\study\advance-be\labs\lesson-12-transaction
  npm install
  # Truyền PG_URL trỏ tới Postgres 16 (ví dụ port 5436 hoặc docker lab riêng) rồi chạy:
  npm run setup
  npm run homework
  ```

---

## 5. Khởi Chạy Tự Động Bằng 1 Lệnh (Hoặc Cho AI Agent Đọc File Handoff)

- **Chạy 1 lệnh tạo sẵn toàn bộ workspace + tự sinh `.env` (`PORT=4000`, Postgres `:5436`, Redis `:6380`, random JWT secrets):**
  ```powershell
  powershell -ExecutionPolicy Bypass -File D:\study\advance-be\setup-laptop-all.ps1
  ```
- **Hoặc mở phiên AI Agent mới trên laptop và gửi đúng câu:**
  `Read D:\study\advance-be\plans\handoffs\laptop-3day-sprint-full-setup-20261128-1735.md and verify the Current state section against the repo before acting.`
- **Phần giữ ngoài GitHub để bảo mật:**
  - `.env` thật không bao giờ push plaintext lên GitHub; script `setup-laptop-all.ps1` tự tạo `.env` từ `.env.example` ngay trên máy laptop.
  - Phiên đăng nhập Facebook (`.fb-browser-profile` / FB token) bạn tự đăng nhập/thêm token vào ngày mai trên laptop.
- Mở file Cockpit HTML bấm **"📤 Xuất JSON"** lấy file `dat-7day-sprint-progress.json` (nếu đã tick tiến độ) để import vào trình duyệt laptop.
