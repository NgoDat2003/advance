# Interview Intel: MTC Group — Lập trình viên Full-stack (Maximum & CRM)

**URL:** https://app.notion.com/p/JD-L-p-tr-nh-vi-n-Full-stack-Maximum-CRM-MTC-Group-41e2f8f92e608182a750cd0fdd1c232a
**Legitimacy:** unknown (chưa có evaluation report Block G; thư mời trực tiếp từ email công ty `cuongtt@mtcgroup.com.vn` — Trưởng phòng Vận hành, khớp JD Notion và sản phẩm `maximum.vn` đang vận hành)
**Report:** N/A
**Researched:** 2026-11-25
**Sources:** 0 Glassdoor reviews, 0 Blind posts, 6 nguồn khác (thư mời phỏng vấn 25/11/2026 từ anh Trần Thế Cường; JD lưu tại `jds/mtc-group-fullstack-maximum-crm.md`; cặp CV đã nộp ngày 23/11 `output/cv-ngo-quoc-dat-mtc-group-1page.html` & `output/CV_Ngo_Quoc_Dat_Fullstack_MTC_Group.pdf`; nguồn sự thật cấp 1 `cv.md`, `config/profile.yml`, `modes/_profile.md`; trang công khai `maximum.vn`, `mtcgroup.com.vn` và tin tuyển dụng công khai trên TopCV/YBOX/Vieclam24h; lịch sử `interview-prep/question-bank.md`)
**Audiences covered:** hiring-manager, peer-tech [inferred], panel-mixed [inferred]
**Verification (`--ultra`):** Đã kiểm định độc lập bởi 2 reviewer tách biệt (HM/Source-of-Truth Auditor & Senior Full-stack Tech Lead/Mode Auditor) và tích hợp toàn bộ điểm vá P0/P1/P2.

---

## Hành động ngay hôm nay (Thứ Tư 25/11) — Xác nhận Zalo

Thư mời yêu cầu nhắn Zalo cho anh **Trần Thế Cường** (`https://zalo.me/0868416097` / `0868416097`) để xác nhận giờ trong khung **14h–17h chiều Thứ Sáu (27/11)**.

**Tin nhắn mẫu (theo đúng khung anh Cường gửi — nên chọn `14h00` hoặc `14h30` để đầu óc tỉnh táo nhất, tránh khung 16h–17h cuối ngày dễ mệt hoặc bị trễ lịch):**

> Chào anh Cường, em là Ngô Quốc Đạt, được mời phỏng vấn vị trí Lập trình viên Full-stack – Maximum & CRM qua email ngodat200319@gmail.com. Em xác nhận tham gia phỏng vấn online chiều thứ Sáu (27/11), giờ em tiện nhất: 14h30 (trong khung 14h–17h).

**Sau khi anh Cường báo giờ và gửi link họp**, có thể hỏi gọn 1 câu để chuẩn bị sát nhất:
> Dạ em cảm ơn anh đã sắp xếp lịch ạ. Cho em hỏi nhẹ buổi trao đổi dự kiến khoảng bao lâu và có phần chia sẻ màn hình hay trao đổi kỹ thuật trực tiếp không để em chuẩn bị sẵn môi trường ạ?

*(Lưu ý: Hệ thống không tự nhắn Zalo hay gửi email — bạn tự kiểm tra và gửi trực tiếp.)*

---

## Tờ 1 trang (đọc lại sáng Thứ Sáu 27/11)

**Buổi này là gì.** Người mời và cũng là cấp quản lý trực tiếp trong JD là **anh Trần Thế Cường — Trưởng phòng Vận hành MTC Group** (primary decision-maker). Anh đã đọc kỹ bản CV ngày 23/11 và trích thẳng 6 cụm khớp (`NestJS + Prisma + PostgreSQL 16`, `BullMQ`, `Socket.IO`, `GitHub Actions UAT/PROD`, `che dữ liệu nhạy cảm`, `chat đa kênh & quản trị chuỗi`). Anh không tìm người thuộc lý thuyết suông mà tìm **kỹ sư đáng tin để giao trọn tính năng Maximum/CRM từ lúc nhận yêu cầu Vận hành đến khi deploy PROD sau 20:00 mà không làm gián đoạn hàng trăm người dùng thật mỗi ngày**.

**5 điều phải nhớ:**

1. **Chốt sự thật trước 27/11 ở 3 điểm nóng anh Cường trích (`BullMQ`, `GitHub Actions UAT/PROD`, `che dữ liệu nhạy cảm`) + 10 điểm chênh khác trên CV ngày 23/11** (`NestJS 11`, `PG 16`, `Drizzle`, `Thức Coffee`, `TADALABS Webhook/API Python`, mật độ `7 tháng / 4 dự án`, `300+` vs `200+`). Tuyệt đối không bịa phần chưa làm — chọn đúng `(a/b/c/d)` trong Bảng Claim bên dưới.
2. **Mở bằng kết quả nghiệp vụ rồi mới xuống kỹ thuật (Headline → Effect → Rationale → Operations).** Với Trưởng phòng Vận hành, luôn nối công nghệ về giá trị vận hành: không mất lead, không tính sai hoa hồng, không lộ SĐT/CCCD, ít lỗi sau deploy.
3. **Không lặp lại 4 lỗi từ debrief cũ (`VOIP24H 04/11` & `Minh Trí 09/11`):**
   - Gặp câu hỏi mơ hồ (như *"tác vụ"*): **hỏi làm rõ ngay trong 5 giây** (*"Dạ cho em xác nhận nhanh: anh đang muốn hỏi về [X] hay [Y] ạ?"*) — tuyệt đối không im lặng hay khựng 2 phút.
   - Không nói *"còn lỗi thì xử lý tay"* → nói job hỗ trợ tham số ngày để chạy bù (backfill) + cảnh báo tự động.
   - Không nói *"em đặt setTimeout 3–5 phút nên chưa gặp"* → nói cursor pagination (`ORDER BY id ASC`) + checkpoint / BullMQ.
   - Không nói *"rate limit xuống 50 người"* cho bài toán tranh chấp tải lớn → nói atomic `UPDATE ... WHERE` hoặc Redis atomic `DECR`/Lua + Queue.
4. **Dùng Claude Code = nhanh NHƯNG có 4 chốt chặn chất lượng:** Tự chốt thiết kế & edge case trước → Đọc kỹ diff (soi N+1, lock, bảo mật, công thức tiền) → Chạy type-check/test trên UAT → **Cấm tuyệt đối dán SĐT/CCCD khách thật hay secret PROD vào prompt AI**.
5. **Bảo vệ biên giới làm việc của chính bạn (`modes/_profile.md`):** Mục tiêu của bạn là **14–25M gross (ưu tiên T2–T6)**; nếu MTC làm **T2–T7 cả ngày** (+20% giờ công) + trực deploy sau 20:00 thì mức 14–15M quy đổi theo giờ sẽ thấp hơn sàn T2–T6. Hỏi rõ lịch T7, tần suất deploy tối (online ở nhà / OT-bù giờ), lương thử việc (85% hay 100%) và biên độ tăng cụ thể sau 2 tháng.

**Tờ từ khóa** *(chỉ liếc trước giờ vào, không cắm mắt đọc):*

- **Mở:** Fullstack · React/Next.js + NestJS/PostgreSQL · gần 2 năm (từ 03/2025) · TADALABS (POS + OmniChat 5 kênh) · TTVH (QLHD 100+ hợp đồng, đối soát iPOS–SAP 6 DB bằng n8n, QA/QC, Thức Coffee).
- **2 sản phẩm MTC:** Maximum (`React+Vite+NestJS 11+TypeORM+PG16+Redis+Socket.IO+Docker Compose` — Affiliate tài chính cho CTV *Maxier*) · CRM (`Next.js+NestJS microservices+Prisma+PG16+Redis/BullMQ+Elasticsearch+PM2` — telesales/hồ sơ vay, SLA lỗi gấp ≤ 2h).
- **Deploy & Rollback:** `synchronize: false` (TypeORM) · `prisma migrate deploy` (CRM) · `pg_dump` TRƯỚC migration · Rollback nhanh bằng **Docker image tag cũ** / PM2 release cũ trước, `git revert` sau · Expand–Migrate–Contract + `CREATE INDEX CONCURRENTLY`.
- **Bảo mật PII (SĐT/CCCD):** Che từ Backend API · Unmask theo quyền + quota + AuditLog · **Cấm đẩy raw PII vào BullMQ/Redis, Elasticsearch, Log/Sentry, Claude Code** (chỉ truyền `leadId`, search/dedup bằng HMAC-SHA256 hash) · Anonymize bản UAT.
- **Tích hợp & Affiliate:** Phân biệt trùng mạng (`idempotency_key` + trạng thái `PROCESSING`) vs trùng khách hàng (SĐT/CCCD 30–90 ngày giữa Maxier) · BullMQ push sau commit + `UnrecoverableError` cho `4xx` · Đối soát file Excel ngân hàng bằng Stream + **snapshot tỷ lệ hoa hồng** + clawback bằng bút toán điều chỉnh.
- **SQL & Metabase:** `NUMERIC` cho tiền · `WHERE created_at >= '...+07' AND created_at < '...'` (giữ B-tree index), chỉ `AT TIME ZONE 'Asia/Ho_Chi_Minh'` ở `SELECT`/`GROUP BY` · Chống nhân bản `JOIN` 1–N bằng CTE · Không chạy `EXPLAIN ANALYZE` bừa trên PROD; Metabase dùng read-only + `statement_timeout`.
- **Khi bí:** Xin 3 giây: *"Dạ cho em 3 giây sắp xếp ý ạ."* · Mơ hồ: *"Dạ ý anh đang hỏi về [X] hay [Y] ạ?"* · Chưa làm production: *"Phần này em chưa triển khai sâu trên production, theo nguyên lý em nắm thì… và nếu áp dụng cho Maximum/CRM em sẽ…"*

---

## Bối cảnh công ty & sản phẩm (Research)

- **Pháp nhân:** Công ty TNHH Tư Vấn Dịch Vụ MTC Group (`mtcgroup.com.vn`), hoạt động trong mảng tư vấn giải pháp tài chính (vay tín chấp, vay tiêu dùng, thẻ tín dụng, bảo hiểm). *(Lưu ý tránh nhầm với một công ty trùng tên làm truyền thông/giải trí ở Phú Thọ.)*
- **Sản phẩm & phạm vi vị trí (theo JD & `maximum.vn`):**
  1. **Maximum (`maximum.vn`, ≈50%):** Nền tảng Affiliate tài chính kết nối cộng tác viên (**Maxier**) với các chiến dịch vay tiêu dùng, mở thẻ tín dụng và bảo hiểm từ các đối tác ngân hàng/tài chính/bảo hiểm (trang chủ `maximum.vn` nêu các đối tác tiêu biểu như FE Credit, Shinhan Finance, Lotte Finance, VPBank, OPES, DBV cùng hệ thống tracking click/lead/hoa hồng realtime và đối soát thanh toán định kỳ).
  2. **Tích hợp (≈20%):** Đồng bộ lead/hồ sơ `Maximum ↔ CRM`, tích hợp API/webhook đối tác tài chính, tự động hóa với `n8n`.
  3. **Hỗ trợ CRM (≈15%):** Nắm cấu trúc CRM nội bộ phục vụ đội telesales/vận hành để xử lý lỗi gấp trong SLA ≤ 2 giờ (trong giờ làm) và nhận thêm task CRM.
  4. **Vận hành & dữ liệu (≈10%):** Chịu trách nhiệm deploy `UAT → PROD` qua GitHub (thường từ 20:00 trở đi), kiểm tra sau deploy, ghi deploy log, theo dõi lỗi, sao lưu (backup), che dữ liệu khách hàng (SĐT, CCCD), viết SQL báo cáo Metabase.
  5. **Phối hợp (≈5%):** Nhận yêu cầu từ phòng Vận hành/Admin, ước lượng thời gian, cập nhật tiến độ trên `Plane`, viết hướng dẫn ngắn cho người dùng không chuyên IT.
- **Địa điểm văn phòng Thủ Đức:** Các tin tuyển dụng công khai của MTC Group (trên YBOX/TopCV/Vieclam24h — chưa lưu đường dẫn trực tiếp) ghi địa chỉ khu **Vinhomes Grand Park, Phường Long Bình, TP. Thủ Đức** `[theo tin tuyển dụng công khai — xác nhận lại địa chỉ chính xác khi trao đổi]`, khớp thông tin *"Văn phòng ở Thủ Đức gần em"* trong email anh Cường.
- **Review công khai:** `0 Glassdoor reviews, 0 Blind posts` tại thời điểm tra cứu (25/11/2026).

---

## Process Overview

- **Rounds:** Chưa rõ tổng số vòng (xác nhận ở phần câu hỏi ngược). Hiện đã hẹn **Vòng 1: Phỏng vấn online chiều Thứ Sáu 27/11/2026** (khung 14h–17h).
- **Format:** Online với anh Trần Thế Cường (Trưởng phòng Vận hành); có khả năng có thêm kỹ sư đội IT nội bộ ngồi cùng hoặc tách vòng kỹ thuật riêng `[inferred]`.
- **Platform:** Không nêu trong thư mời — anh Cường sẽ gửi link họp qua Zalo sau khi chốt giờ (xác nhận trước buổi gọi).
- **Difficulty:** unknown — not enough data (0 review Glassdoor / Blind).
- **Positive experience rate:** unknown — not enough data (0 review Glassdoor / Blind).
- **Known quirks:** Chưa rõ có live coding hay chia sẻ màn hình không (hỏi nhẹ qua Zalo sau khi nhận link họp). Hai đặc thù vận hành nêu rõ trong JD: lịch **Thứ 2 – Thứ 7** và **deploy PROD từ 20:00 trở đi**.
- **Mức lương công khai trên JD:** **12–17 triệu/tháng (gross)**, xét tăng sau 2 tháng thử việc theo 3 chỉ số mục 5 JD (đúng hạn, số lỗi sau deploy, phản hồi việc gấp ≤ 2 giờ).
- **Sources:** Email mời 25/11/2026 (`cuongtt@mtcgroup.com.vn`), `jds/mtc-group-fullstack-maximum-crm.md`, `maximum.vn`, `mtcgroup.com.vn`.

## Audience Map & Panel Intel

- **Round 1** (Online, chiều Thứ Sáu 27/11, anh Trần Thế Cường) → `hiring-manager` (hoặc `panel-mixed [inferred]` nếu có thành viên IT nội bộ ngồi cùng).
- **Round 2 *(dự báo nếu tách riêng)*** `[inferred]` (Kỹ thuật chuyên sâu với đội IT nội bộ) → `peer-tech [inferred]`.

| Người phỏng vấn | Vai trò | Phân tích góc nhìn & trọng số (`Read`) | Audience |
|---|---|---|---|
| **Trần Thế Cường** | Trưởng phòng Vận hành – MTC Group *(báo cáo trực tiếp theo mục 1 JD)* | **Primary decision-maker.** Dù chức danh là Vận hành, anh nắm rõ stack kỹ thuật (trích đích danh 6 cụm từ CV). Trọng tâm đánh giá: (1) trung thực & khớp thực tế với CV 23/11, (2) khả năng nhận yêu cầu từ người không chuyên IT rồi giao trọn tính năng ổn định trên PROD, (3) ý thức bảo mật SĐT/CCCD & kỷ luật deploy/rollback sau 20:00, (4) nhịp làm việc T2–T7 & thái độ với SLA gấp ≤ 2 giờ. | `hiring-manager` |
| **Thành viên đội IT nội bộ *(nếu ngồi cùng hoặc Vòng 2)*** `[inferred]` | Developer / Tech Lead giữ Maximum & CRM | Soi sâu thực chiến: đồng bộ Maximum ↔ CRM, NestJS 11 + TypeORM vs Prisma, PG16 & Metabase SQL, Redis/BullMQ, Socket.IO, Elasticsearch, PM2/Docker log debugging, kiểm soát chất lượng code từ Claude Code. | `peer-tech` |

---

## Round-by-Round Breakdown

### Round 1: Phỏng vấn Online với Trưởng phòng Vận hành (có thể kèm IT nội bộ) — audience: `hiring-manager` / `panel-mixed [inferred]`
- **Duration:** chưa rõ (thường 30–60 phút — hỏi nhẹ qua Zalo sau khi nhận link họp).
- **Conducted by:** Trần Thế Cường (Trưởng phòng Vận hành — cấp quản lý trực tiếp); có thể có thêm thành viên đội IT nội bộ `[inferred]`.
- **Platform:** không nêu trong thư mời, xác nhận qua Zalo trước buổi gọi.
- **What they evaluate:** Độ khớp thực tế giữa CV 23/11 và năng lực thật; tư duy sở hữu trọn vòng đời tính năng (yêu cầu → UAT → PROD); kỷ luật deploy sau 20:00, bảo mật SĐT/CCCD và sử dụng Claude Code có kiểm soát; khả năng giao tiếp rõ với Vận hành và sự phù hợp về lương/lịch T2–T7.
- **Reported questions:** Chưa có dữ liệu ứng viên trước trên Glassdoor/Blind — toàn bộ câu hỏi trong phần dưới được suy ra từ JD và thư mời (`[inferred from JD]`).
- **How to prepare:**
  1. Chốt dứt điểm 13 dòng trong **Bảng đối chiếu Claim** theo 4 lựa chọn `(a/b/c/d)` — đặc biệt 3 điểm nóng anh Cường trích.
  2. Luyện nói bấm giờ (Result-first): Giới thiệu ≤60s, Dự án QLHD ≤2 phút, Kế hoạch thử việc 2 tháng ≤45s, Câu dùng Claude Code ≤45s và Kịch bản Triage 3 việc gấp.
  3. Chốt trước trong đầu mức lương sàn theo lịch T2–T7 và 4 câu hỏi ngược cho anh Cường.

### Round 2 (Dự báo nếu tách riêng): Trao đổi Kỹ thuật / Live Debug với Đội IT nội bộ — audience: `peer-tech [inferred]`
- **Duration:** chưa rõ (dự báo 45–60 phút nếu công ty tổ chức vòng kỹ thuật riêng `[inferred]`).
- **Conducted by:** Tech Lead / Senior Developer phụ trách Maximum & CRM `[inferred]`.
- **Platform:** không nêu trong thư mời, xác nhận sau Round 1.
- **What they evaluate:** Thiết kế đồng bộ Maximum ↔ CRM (BullMQ/Webhook/Idempotency), tối ưu & tránh bẫy SQL Metabase trên PG16, đọc code cũ (TypeORM + Prisma + NestJS microservices), bảo mật PII tầng hạ tầng (Redis/ES/Log), xử lý sự cố Docker/PM2 và kiến thức nền Node.js/React.
- **Reported questions:** Chưa có dữ liệu công khai (`[inferred from JD]`).
- **How to prepare:** Ôn kỹ Phần B (6 bài toán Maximum/CRM + 4 mảng Quick-Defense + Bảng 10 câu nền tảng vá dứt điểm `question-bank.md`).

---

## Bảng đối chiếu Claim: CV đã nộp (23/11) vs `cv.md` (BẮT BUỘC CHỐT TRƯỚC 27/11)

> **Lưu ý vệ sinh nguồn:** Bản CV bạn đã gửi cho MTC Group ngày 23/11 (`output/cv-ngo-quoc-dat-mtc-group-1page.html` → `output/CV_Ngo_Quoc_Dat_Fullstack_MTC_Group.pdf`) có nhiều từ khóa/phiên bản chi tiết nằm ngoài nguồn sự thật cấp 1 `cv.md`.
>
> **Nguyên tắc chốt 4 lựa chọn (không ép đoán, không bịa):** Với mỗi dòng bên dưới, bạn tự chọn đúng 1 trạng thái thực tế của mình:
> - **(a)** Đúng như CV — bạn trực tiếp code/triển khai → kể thực chiến đúng phần đã làm.
> - **(b)** Có làm nhưng phạm vi hẹp hơn / POC / phối hợp → dùng **Câu thu hẹp an toàn**.
> - **(c)** Chưa làm production, chỉ nắm nguyên lý / tự lab → thừa nhận thẳng phạm vi thật rồi nối sang cách áp dụng cho Maximum/CRM.
> - **(d)** Không nhớ rõ / không chắc → **tuyệt đối không tự nhắc**; nếu bị hỏi thẳng thì thừa nhận phần chưa chắc.

| # | Claim trên CV đã nộp (23/11) | Đối chiếu `cv.md` (Ground Truth) | Rủi ro | Bạn chọn `(a/b/c/d)` & Câu nói an toàn |
|---|---|---|---|---|
| **1** | **BullMQ** *(Summary, TTVH, Skills)* — **Anh Cường trích đích danh!** | **Không có trong `cv.md`.** Tài liệu ôn cũ từng ghi chú chưa dùng production. | 🔴 **Rất cao** | `[bạn chốt: a/b/c/d]` **Nếu chọn (c):** *"Dạ em nói rõ để anh đánh giá sát: ở dự án thực tế vừa rồi em xử lý nền chủ yếu qua cronjob và n8n, còn **Redis/BullMQ** em nắm cơ chế (queue, worker, retry backoff, `UnrecoverableError`) ở mức tìm hiểu/lab chứ chưa vận hành production lớn. Khi vào CRM bên mình, em hiểu rõ cách dùng BullMQ tách đồng bộ lead/gọi API đối tác khỏi luồng chính."* |
| **2** | **GitHub Actions CI/CD (UAT / PROD)** *(Summary, QLHD, Skills)* — **Anh Cường trích đích danh!** | `cv.md` chỉ ghi `GitHub Actions CI` (không ghi cụ thể tách `UAT / PROD`). | 🔴 **Rất cao** | `[bạn chốt: a/b/c/d]` Chốt rõ bạn tự viết file `.github/workflows/*.yml` deploy UAT/PROD hay chủ yếu thao tác luồng branch → PR → review → merge. Nói đúng phần trực tiếp làm, sau đó chứng minh tư duy deploy an toàn & rollback ở Câu B.2. |
| **3** | **Che dữ liệu nhạy cảm (data masking)** *(QLHD, Skills)* — **Anh Cường trích đích danh!** | **Không có trong `cv.md`.** JD MTC nhấn mạnh che SĐT/CCCD. | 🟠 **Cao** | `[bạn chốt: a/b/c/d]` Chốt rõ ở QLHD bạn đã mask trường nào (STK chủ nhà/CCCD/MST) và ở lớp nào (UI/API/log). Nếu mới làm ở mức phân quyền/ẩn hiển thị thì nói đúng phạm vi đó rồi trình bày thiết kế 4 lớp chuẩn cho SĐT/CCCD ở Câu B.3. |
| **4** | **`NestJS 11` / `NestJS (10/11)`** *(QA/QC & Skills)* | `cv.md` chỉ ghi `NestJS` (không ghi version `10/11`). JD Maximum ghi đúng `NestJS 11`. | 🔴 **Rất cao** | `[bạn chốt: a/b/c/d]` Xác nhận dự án cũ dùng v10 hay v11. Nếu chỉ dùng v10, nói thẳng: *"Dự án trước em dùng chính NestJS v10, đã đọc qua các thay đổi chính của v11 (như Express v5 / route matching) để bắt nhịp Maximum nhanh."* |
| **5** | **`Drizzle`** *(TTVH tech & Skills)* | **Không có trong `cv.md`** (và cũng không có trong JD MTC — rất dễ bị IT hỏi vì nằm cạnh Prisma!). | 🔴 **Cao** | `[bạn chốt: a/b/c/d]` Nếu bị hỏi *"dự án nào dùng Drizzle?"*: trả lời đúng thực tế; nếu chỉ thử ở project nhỏ/POC thì nói thẳng *"production chính em dùng Prisma, Drizzle em mới làm thử ở quy mô nhỏ để so sánh cách viết SQL-like"*. |
| **6** | **Mật độ `7 tháng` (`04/2026–11/2026`) làm 4 hệ thống lớn + 22 công nghệ ở TTVH** *(kèm cụm `khóa kỳ`, `đọc log container`, `ước lượng & viết HDSD`)* | `cv.md` có 4 đầu việc thật nhưng ít công nghệ hơn; các cụm `khóa kỳ / đọc log container / HDSD` không nằm nguyên văn trong `cv.md`. | 🔴 **Cao** | `[bạn chốt: a/b/c/d]` Chuẩn bị câu phân rõ phạm vi từng dự án & quy mô team IT TTVH: dự án nào làm trọn end-to-end (QLHD), dự án nào phối hợp theo module/giai đoạn (QA/QC, giám sát SAP, Thức Coffee). Chuẩn bị 1 ví dụ thật về lần ước lượng/HDSD hoặc xử lý lỗi thực tế (chỉ kể chuyện có thật). |
| **7** | **`PostgreSQL 16`** *(QLHD, Thức Coffee, Skills)* | `cv.md` có `PostgreSQL` + `Prisma` (✅ mạnh), nhưng không ghi version `16`. | 🟠 **Cao** | `[bạn chốt: a/b/c/d]` Xác nhận bản PG thực tế ở TTVH (14/15/16). Tự tin phần thiết kế bảng, Prisma, SQL join/group; không chém tính năng riêng của PG 16 nếu chưa dùng. |
| **8** | **TADALABS: `OmniChat REST API & Webhook`, `Socket.IO`, `tồn kho realtime`** *(và lưu ý debrief 09/11 từng nhắc tích hợp 3PL GHN/Shopee/Grab/Lalamove)* | `cv.md` ghi **OmniChat (Socket.IO: Shopee, Lazada, TikTok Shop, Facebook, Zalo OA)** và **POS tra cứu tồn kho chi nhánh** (✅ mạnh ở `cv.md`), **không ghi Webhook hay 3PL**. | 🟠 **Cao** | `[bạn chốt: a/b/c/d]` Phân rạch ròi phần nào làm **Frontend (`Socket.IO Client`, gọi API, UI)** vs phần nào viết **Backend Webhook / tích hợp đối tác**. Tuyệt đối không nhận viết webhook backend nếu ở TADALABS bạn chỉ làm FE! |
| **9** | **TADALABS: `API Python ERPNext (tra cứu hóa đơn, đối soát doanh thu, lịch sử đơn hàng)`** | `cv.md` chỉ ghi *"Tham gia nhóm phát triển hệ thống ERP trên nền tảng ERPNext"*. | 🟠 **Cao** | `[bạn chốt: a/b/c/d]` Xác nhận chính xác các API Python/Frappe bạn trực tiếp code để tránh bị hỏi sâu vào phần người khác viết. |
| **10** | **Thức Coffee: `React 19, Vite, Express, PG 16, Docker Compose, Nginx, responsive` + `Sentry` + `Zod`** | `cv.md` có `website & CMS Thức Coffee`, `React 19`, `Docker`, `Express.js` (ở Skills chung), nhưng **không gắn stack đó vào Thức Coffee** và không có `Vite`, `Docker Compose`, `Nginx`, `Sentry`, `Zod`. | 🟠 **Cao** | `[bạn chốt: a/b/c/d]` Xác nhận đúng stack thật của Thức Coffee và mức độ dùng `Docker Compose`, `Nginx`, `Sentry`, `Zod` (chỉ nhận *"tự cấu hình"* phần bạn trực tiếp làm; phần dùng theo môi trường có sẵn thì nói đúng là *"chạy/đọc log trên môi trường có sẵn"*). |
| **11** | **Chuỗi `300+ cửa hàng` & mốc `04/2026 - 11/2026`** | `cv.md` ghi `200+ cửa hàng` và `04/2026 - Hiện tại`. Mốc nghỉ `06/11/2026` & lý do `thu hẹp nhân sự` là `[user-stated ở phiên trước — xác nhận lại]`. | 🟡 **Vừa** | `[bạn chốt: 200+ hay 300+ & xác nhận lại mốc 06/11]` Chọn đúng 1 con số cửa hàng thực tế và giữ nhất quán suốt buổi. Với mốc thời gian, giữ đúng `04/2026 - 11/2026` như bản CV anh Cường đang cầm (sau buổi PV nên cập nhật lại `cv.md` cho đồng bộ). |
| **12** | **`n8n (POC) + Webhook Telegram + SQL đối soát`** | `cv.md` xác minh: **n8n**, **iPOS**, **6 DB trung gian**, **tiết kiệm 1–2 giờ/ngày** (✅). Còn `(POC)`, `Webhook Telegram`, lịch `1h/4h/12h/15h`, `1 DB tổng + 6 DB thương hiệu` là `[derived từ debrief 09/11 — đối chiếu lại số 6 hay 7 DB]`. | 🟡 **Một phần** | Kể chắc phần đối soát thật của bạn; bỏ hẳn câu cũ *"còn lỗi thì xử lý tay"* — thay bằng tư duy backfill theo ngày & cảnh báo tự động. |
| **13** | **`Playwright`** *(TTVH & Skills — **CÓ trong `cv.md`**)* + **Thâm niên gần 2 năm vs JD 2–4 năm** | `Playwright` **đúng có trong `cv.md`** (✅). Kinh nghiệm chính thức từ `03/2025` (~1 năm 8 tháng). | 🟢 **Lợi thế cần chuẩn bị** | Chuẩn bị 1 câu 20s mô tả đúng việc bạn đã làm với `Playwright` (kiểm thử E2E luồng nghiệp vụ/phân quyền). Với thâm niên: không khai khống, dẫn chứng bằng năng lực tự chủ end-to-end dự án thật. |

---

## Khớp 5 trụ cột JD Maximum & CRM ↔ Bằng chứng từ `cv.md`

| Trụ cột JD (tỷ trọng) | MTC Group cần gì | Bằng chứng trực tiếp từ `cv.md` (Ground Truth) |
|---|---|---|
| **1. Maximum — Affiliate tài chính (≈50%)** | Phát triển tính năng mới, UI cho CTV (*Maxier*) & Admin (`React + Vite + NestJS 11 + TypeORM + PG16 + Redis + Socket.IO`), sửa lỗi theo ticket. | Thiết kế & phát triển hệ thống QLHD **100+ hợp đồng** (Next.js + NestJS + PostgreSQL); xây phân hệ bán hàng **POS** phức tạp (React, TypeScript, Zustand, TanStack Query — nhiều hóa đơn song song, tồn kho liên chi nhánh, khuyến mãi 3 tầng, VietQR); Dashboard **QA/QC 200+ cửa hàng**; website & CMS **Thức Coffee**. |
| **2. Tích hợp (≈20%)** | Đồng bộ lead/hồ sơ `Maximum ↔ CRM`, API đối tác tài chính, webhook, `n8n`. | Dựng công cụ giám sát SAP B1 tự động đối soát doanh thu từ **iPOS qua 6 DB trung gian bằng n8n** (tiết kiệm 1–2 giờ/ngày); phát triển **OmniChat đa kênh** (Socket.IO: Shopee, Lazada, TikTok Shop, Facebook, Zalo OA); tham gia nhóm phát triển **ERPNext** (Python, MySQL). |
| **3. Hỗ trợ CRM (≈15%)** | Nắm CRM (`Next.js + NestJS microservices + Prisma + PG16 + Redis/BullMQ + ES + PM2`), xử lý lỗi gấp SLA ≤ 2 giờ. | Stack **Next.js + NestJS + Prisma + PostgreSQL + Redis + Docker** có trong `cv.md`. *(Lưu ý: chuẩn bị trước 1 ví dụ thật về lần bạn từng debug/vá lỗi gấp trên production — chưa có chi tiết sự cố cụ thể trong `cv.md`.)* |
| **4. Vận hành & dữ liệu (≈10%)** | Deploy `UAT → PROD` qua GitHub (sau 20:00), kiểm tra sau deploy, deploy log, backup, che SĐT/CCCD, SQL báo cáo Metabase. | Kinh nghiệm thực tế bài toán tài chính nhạy cảm (hợp đồng thuê mặt bằng, xuất bút toán SAP B1 đúng kỳ không trùng lặp), làm việc hằng ngày với SQL (PostgreSQL, MySQL, SQL Server), Git, GitHub Actions CI, Docker. |
| **5. Phối hợp (≈5%)** | Nhận yêu cầu từ Vận hành/Admin, ước lượng tiến độ, cập nhật Plane, viết HDSD ngắn cho người không chuyên IT. | Trực tiếp thu thập yêu cầu từ các phòng ban không chuyên IT (**Pháp chế, Kế toán, QA/QC, Vận hành**) để phân tích nghiệp vụ, đề xuất giải pháp và triển khai. |

---

## Bộ câu hỏi dự kiến theo từng Audience

*(Tất cả câu hỏi suy ra từ JD và thư mời đều gắn nhãn `[inferred from JD]`. Mọi đáp án chính áp dụng cấu trúc **Kết quả trước (Headline → Effect → Rationale → Operations)** và được nén gọn trong **30–45 giây nói miệng**; các nhánh hỏi sâu tách riêng ở mục **Hỏi thêm**.)*

### A. Audience: `hiring-manager` (Anh Trần Thế Cường — Trưởng phòng Vận hành)

#### A.1. "Em giới thiệu ngắn về bản thân và vì sao quan tâm vị trí này?" `[inferred from JD]`

**Trả lời (≤60 giây):**
> "Dạ em chào anh Cường. Em là Đạt, Fullstack Developer với gần 2 năm kinh nghiệm làm sản phẩm vận hành thật bằng React/Next.js và Node.js/NestJS với PostgreSQL.
> Ở TADALABS, em xây phân hệ bán hàng POS và hệ thống chat đa kênh OmniChat (Socket.IO) gom 5 kênh sàn và mạng xã hội về một màn hình cho đội CSKH. Gần đây nhất ở Tập đoàn Thịnh Thế Vinh Hoa, em trực tiếp làm việc với phòng Kế toán, Pháp chế, QA/QC và Vận hành để dựng hệ thống quản lý hơn 100 hợp đồng mặt bằng (Next.js, NestJS, Prisma, PostgreSQL), làm dashboard QA/QC và dựng luồng đối soát doanh thu iPOS–SAP bằng n8n giúp kế toán tiết kiệm 1–2 giờ mỗi ngày.
> Em rất hứng thú với MTC vì khớp cả hai thứ em muốn làm lâu dài: trực tiếp phát triển sản phẩm có hàng trăm người dùng thật mỗi ngày như Maximum & CRM, và tự làm trọn tính năng từ lúc nhận yêu cầu của phòng Vận hành tới lúc đưa lên PROD ổn định ạ."

- **Nếu hỏi lý do nghỉ TTVH (`[user-stated — xác nhận lại trước PV]`):** *"Dạ công ty cũ thu hẹp nhân sự, ngày làm việc cuối của em là 06/11 nên hiện em có thể nhận việc ngay ạ."* (Gọn, trung lập, không chê công ty cũ. Chỉ nhắc anh Trần Quang Tri làm tham chiếu nếu bạn đã xác nhận lại.)
- **Nếu hỏi "Em đang phỏng vấn thêm ở đâu / khi nào chốt?" `[inferred from JD]`:** *"Dạ hiện em cũng đang trao đổi với vài bên vị trí Fullstack Node/React, nhưng ưu tiên hàng đầu của em là sản phẩm chạy thật và phù hợp lâu dài ở khu Thủ Đức như MTC. Nếu hai bên thấy khớp, em có thể đi làm ngay ạ."*

#### A.2. "Kể một tính năng/hệ thống em tự làm trọn từ yêu cầu phòng ban tới khi chạy thật?" `[inferred from JD]`

**Trả lời bản 90 giây – 2 phút (Bám chặt `cv.md`; phần trong ngoặc `[...]` chỉ kể nếu bạn xác nhận đúng mình tự triển khai):**
- **Headline & Effect:** Em trực tiếp thiết kế và phát triển hệ thống quản lý vòng đời **100+ hợp đồng** thuê mặt bằng ở TTVH (từ ký mới, phụ lục đến thanh lý), giúp kế toán xuất bút toán sang SAP B1 đúng kỳ và không bị trùng lặp.
- **Làm việc với người không chuyên IT:** Em ngồi trực tiếp với Pháp chế và Kế toán để chốt nghiệp vụ trước khi code — ví dụ thay vì sửa đè hợp đồng cũ, tách thành phụ lục giữ nguyên dấu vết để kế toán đối chiếu `[chỉ nói thêm Dry-run / khóa kỳ 403 nếu bạn xác nhận đúng code của bạn]`.
- **Operations:** Dựng bằng Next.js, REST API NestJS, Prisma và PostgreSQL `[chỉ nói thêm OpenAPI-Orval / transaction SELECT ... FOR UPDATE nếu bạn xác nhận đúng kiến trúc QLHD]`. Sau đó phối hợp kế toán kiểm tra từng bước trên môi trường thử nghiệm, ghi nhận phản hồi nghiệp vụ và hoàn thiện để đưa vào vận hành.
- **Nếu anh Cường hỏi thêm về dự án QA/QC (câu mở 20s chống ngập ngừng — vá `question-bank.md` Row 10):** *"Dạ ở hệ thống QA/QC chuỗi cửa hàng, em làm dashboard điểm chất lượng, tính phí QC và xuất bảng lương. Nghiệp vụ chia 2 nhóm cửa hàng tự quản lý và nhượng quyền theo ma trận 3 tầng điểm (tiêu chí thường, lỗi knock-out nhóm, và lỗi risk về 0 cả bài), phối hợp 4 vai trò QC–QM–AM–BSM."*

**Hỏi thêm `[inferred from JD]`:**
- *"Nếu yêu cầu từ Vận hành còn mơ hồ thì em làm sao?"* → *"Em không vội code ngay. Em hỏi rõ đầu ra họ cần (ai dùng, bấm bước nào, rủi ro nào sợ nhất), vẽ lại luồng đơn giản hoặc dựng giao diện mẫu nhanh để hai bên chốt, chia nhỏ ticket lên Plane kèm ước lượng rồi mới làm."*

#### A.3. "Kế hoạch 2 tháng thử việc của em cho Maximum & CRM?" `[inferred from JD]` (Mục 5 JD)

**Trả lời (40 giây — mở bằng Headline):**
- **Headline:** Mục tiêu 2 tháng thử việc của em là đi từ **chạy ổn & hiểu luồng tiền/lead ở Tháng 1** sang **tự chủ trọn vòng đời 2 tính năng Maximum và trực xử lý gấp CRM trong ≤ 2 giờ ở Tháng 2**.
- **Tuần 1–2 (Làm quen source cũ an toàn):** Dựng Maximum chạy ở máy cá nhân và UAT; vẽ sơ đồ luồng dữ liệu chính (DB schema → API → Queue → UI, nhất là luồng click → lead → CRM → hoa hồng); đọc kỹ quy trình PR/deploy và deploy log gần đây.
- **Hết Tháng 1:** Hoàn tất **≥ 5 ticket sửa lỗi** trên Maximum theo đúng luồng PR → UAT → deploy PROD sau 20:00 không phát sinh lỗi hồi quy; nắm bản đồ service/log của CRM để hỗ trợ lỗi gấp.
- **Tháng 2:** Tự làm trọn **≥ 2 tính năng Maximum** (yêu cầu Vận hành → Plane → UAT → PROD + hướng dẫn ngắn) và giữ SLA phản hồi lỗi gấp CRM **≤ 2 giờ**.

#### A.4. "Em dùng Claude Code / AI lập trình thế nào để vừa nhanh vừa kiểm soát chất lượng?" `[inferred from JD]` (Mục 3.1 JD)

**Trả lời (35 giây):**
- **Headline & Effect:** Em dùng Claude Code/Cursor để tăng tốc dựng khung code, viết test và phân tích lỗi, nhưng **giữ chất lượng bằng quy trình 4 chốt chặn** chứ không bao giờ "vibe code" đẩy thẳng lên PROD.
- **4 chốt chặn:** (1) Tự phân tích nghiệp vụ, chốt schema/edge case và chia task nhỏ trước khi prompt; (2) Đọc kỹ từng dòng `git diff` để soi lỗi AI hay mắc (N+1 query, thiếu transaction/lock, hở phân quyền, sai làm tròn tiền); (3) Bắt buộc chạy type-check, lint, test case và kiểm tra tay trên UAT; (4) **Tuyệt đối không dán SĐT, CCCD khách hàng thật hay secret/token PROD vào prompt AI.**

#### A.5. "Sáng nay em đang làm tính năng Maximum kịp tối 20h deploy, thì telesales báo CRM không chia lead được (SLA ≤ 2h) và admin giục báo cáo Metabase — em xử lý thế nào?" `[inferred from JD]` *(Kịch bản Triage thực chiến)*

**Trả lời (35 giây):**
- **Headline:** Em ưu tiên theo **mức độ chặn doanh thu & vận hành thực tế**, đồng thời **báo sớm trade-off trên Slack/Plane** thay vì ôm cả 3 rồi trễ hạn.
- **Thứ tự xử lý:**
  1. **Số 1 — Sự cố CRM không chia lead (chặn cả đội telesales):** Tiếp nhận ngay trên Slack (giữ SLA), khoanh vùng nguyên nhân/khôi phục luồng chia lead trước.
  2. **Số 2 — Báo sớm cho anh Cường & admin (trong 15 phút đầu):** Nêu rõ đang kẹt sự cố CRM, chốt xem báo cáo Metabase cần gấp tới phút nào (nếu chỉ cần 1 query ngắn 15 phút thì xử lý ngay sau khi CRM ổn) và báo rõ **có cần dời lịch deploy tính năng Maximum sang hôm sau hoặc cắt nhỏ scope không** để không deploy ẩu lúc 20:00.

#### A.6. "Lịch Thứ 2 – Thứ 7, deploy PROD sau 20:00 và mức lương mong muốn của em?" `[inferred from JD]`

- **Về lịch làm việc & deploy tối:**
  > "Dạ em hiểu sản phẩm có hàng trăm cộng tác viên và telesales dùng ban ngày nên deploy PROD từ 20:00 trở đi để tránh gián đoạn là rất hợp lý. Với các đợt release có lịch báo trước, em hoàn toàn sẵn sàng phối hợp và sẽ làm kỹ bước test UAT để giảm tối đa lỗi phát sinh ngoài giờ. Để sắp xếp lâu dài ổn định nhất, lát nữa anh chia sẻ thêm giúp em lịch Thứ 7 bên mình đang áp dụng thế nào, tần suất deploy tối trung bình mỗi tuần khoảng mấy lần và có thao tác online ở nhà được không ạ."
- **Về mức lương (bảo vệ sàn `modes/_profile.md`: 14–25M gross, ưu tiên T2–T6):**
  - *Quy đổi giờ công bạn phải nhớ:* Làm **T2–T7 cả ngày** tăng **+20% giờ công** so với T2–T6 — nghĩa là **15M gross cho T2–T7 cả ngày ≈ 12.5M gross của job T2–T6** (thấp hơn sàn 14M của bạn!). **Tuyệt đối không tự hạ sàn về 13–14M.**
  - *Câu nói đề xuất:* *"Dạ em thấy JD ghi khung 12–17 triệu gross và xét tăng sau thử việc. Tùy vào lịch Thứ 7 cụ thể (làm sáng/cách tuần hay cả ngày) và nhịp deploy tối: nếu làm T2–T7 sáng/cách tuần em kỳ vọng **15–17 triệu gross**, còn nếu T2–T7 cả ngày kèm trực deploy tối thường xuyên em mong muốn ở **mức trên của khung (16–17 triệu gross)**, đồng thời muốn hiểu rõ mức lương thử việc (85% hay 100%) và biên độ tăng cụ thể sau 2 tháng khi đạt 3 chỉ số mục 5 ạ."*

---

### B. Audience: `peer-tech` (Đội IT nội bộ MTC Group — hoặc câu kỹ thuật sâu từ anh Cường)

*(Mỗi câu dưới đây mở bằng **Headline + neo `cv.md`** rồi gói gọn trong **35–45 giây nói miệng**; chi tiết đào sâu nằm ở **Hỏi thêm**.)*

#### B.1. Đồng bộ Lead `Maximum ↔ CRM`, Webhook đối tác & Bài toán Affiliate tài chính `[inferred from JD]`

**Câu hỏi:** *"Làm sao đồng bộ hồ sơ vay từ Maximum sang CRM & đối tác tài chính mà không mất lead, không trùng hồ sơ/hoa hồng, và xử lý khi đối tác lỗi hoặc gửi file đối soát?"*

**Trả lời chuẩn (40 giây — Result-first):**
- **Headline & Proof:** Mục tiêu là **không mất lead, không sinh trùng hồ sơ hay hoa hồng** — giống nguyên tắc em từng làm khi đối soát dữ liệu iPOS–SAP và xuất bút toán không trùng kỳ ở TTVH.
- **Luồng chính:** Khi Maxier gửi hồ sơ, API lưu vào PostgreSQL ở trạng thái `PENDING_SYNC` trước rồi **sau khi DB commit xong** mới đẩy `leadId` vào **BullMQ** (gắn `jobId` cố định) để worker gọi sang CRM/đối tác bất đồng bộ, không bắt CTV chờ.
- **Chống trùng 2 tầng:**
  - *Trùng kỹ thuật:* dùng `idempotency_key` + `UNIQUE` ở DB và trạng thái **`PROCESSING`** (request thứ 2 đến khi request đầu chưa xong nhận `409`/đang xử lý, không chạy song song).
  - *Trùng nghiệp vụ Affiliate:* chuẩn hóa SĐT/CCCD, kiểm tra cửa sổ dedup (30–90 ngày theo rule chiến dịch) và lưu `ref_code`/`utm`/`timestamp` để minh bạch phân bổ giữa các Maxier.
- **Khi đối tác lỗi:** Lỗi tạm (`5xx`/timeout) retry với exponential backoff; lỗi dữ liệu (`4xx` sai CCCD) ném **`UnrecoverableError`** trong BullMQ để dừng retry ngay và đẩy cảnh báo Slack/n8n cho Vận hành.

**Hỏi thêm `[inferred from JD]`:**
- *"Nếu Redis sập đúng lúc push BullMQ hoặc cron quét bù chạy trùng với worker?"* → *"Vì đã lưu `PENDING_SYNC` ở PG16, có cron quét bù các bản ghi quá X phút (Outbox đơn giản); để không gửi trùng, worker claim bản ghi nguyên tử (`UPDATE ... WHERE status = 'PENDING_SYNC' RETURNING *` hoặc `FOR UPDATE SKIP LOCKED`) trước khi gọi đối tác."*
- *"Gọi API ngân hàng bị timeout nhưng ngân hàng thực ra đã nhận rồi thì retry có bị báo trùng không?"* → *"Nếu ngân hàng không hỗ trợ idempotency key, trước khi retry mù quáng phải kiểm tra API tra cứu trạng thái (nếu có) hoặc đọc mã lỗi dedup trả về thay vì tự động bắn lại."*
- *"Nhiều ngân hàng VN không có Webhook realtime mà cuối tuần/tháng gửi file Excel đối soát — xử lý và tính hoa hồng sao?"* → *"Đọc file Excel bằng Stream (không load hết vào RAM) vào bảng staging, so khớp theo mã hồ sơ; **snapshot tỷ lệ hoa hồng** tại thời điểm tạo lead/giải ngân để sau này đổi chính sách không lệch tiền cũ; chốt kỳ xong khóa kỳ chi trả, nếu hồ sơ bị hủy sau đó thì ghi **bút toán điều chỉnh (clawback)** ở kỳ sau chứ không sửa đè lịch sử."*
- *"Bảo mật Webhook đối tác gọi về?"* → *"Verify chữ ký HMAC bằng `crypto.timingSafeEqual` (hoặc kiểm IP whitelist/API key tùy đối tác), lưu raw payload, trả `200 OK` nhanh rồi đẩy BullMQ xử lý."*

#### B.2. Deploy `UAT → PROD` (sau 20:00), Migration an toàn & Rollback khi lỗi `[inferred from JD]`

**Câu hỏi:** *"Tối 20:00 em deploy Maximum/CRM lên PROD, chạy xong thấy lỗi 500 hoặc sai logic — em phòng ngừa và rollback thế nào?"*

**Trả lời chuẩn (40 giây — Result-first):**
- **Headline & Proof:** Ưu tiên số 1 lúc 20:00 là **phục hồi hệ thống trong 1–2 phút nếu lỗi và không bao giờ làm hỏng dữ liệu DB**, dựa trên thói quen kiểm soát chặt luồng release GitHub & Docker của em.
- **Trước deploy:** PR qua review → xanh CI trên `uat` → test đủ luồng chính UAT → chạy **`pg_dump` xong trước** khi chạy migration (tránh lock đụng `ALTER TABLE`).
- **Quy tắc sống còn với ORM:** Maximum (TypeORM) bắt buộc **`synchronize: false`**; CRM (Prisma) chỉ chạy **`prisma migrate deploy`** (cấm `migrate dev`/`db push`). Migration luôn theo **Expand → Migrate → Contract** (chỉ thêm mới, không `DROP` cột đang dùng ngay; tạo index bằng `CREATE INDEX CONCURRENTLY`).
- **Sau deploy & Rollback:** Smoke test luồng sống còn + soi log 10–15 phút + ghi deploy log. Nếu lỗi: **rollback ngay về Docker image tag ổn định trước đó** (không dùng `:latest`) hoặc release PM2 cũ để phục hồi dịch vụ trước, sau đó mới `git revert` và debug trên UAT.

**Hỏi thêm `[inferred from JD]`:**
- *"Sao backup DB phải xong TRƯỚC khi chạy migration?"* → *"`pg_dump` giữ `ACCESS SHARE` lock trên bảng; nếu chạy song song với `ALTER TABLE` (cần `ACCESS EXCLUSIVE` lock) sẽ làm nghẽn toàn bộ query đọc/ghi phía sau."*
- *"Khi nào phải restore DB backup?"* → *"Chỉ khi migration/code đã ghi sai dữ liệu hàng loạt không bù được bằng script; vì nếu theo Expand–Migrate–Contract thì code bản cũ vẫn chạy êm trên schema mới mà không mất giao dịch vừa phát sinh."*

#### B.3. Che dữ liệu nhạy cảm khách hàng (SĐT, CCCD) trên toàn bộ stack MTC `[inferred from JD]`

**Câu hỏi:** *"Hồ sơ vay chứa SĐT và CCCD rất nhạy cảm. Em thiết kế che dữ liệu (data masking) thế nào để tránh lộ qua UI, API, Log, Redis hay Elasticsearch?"*

**Trả lời chuẩn (40 giây — Result-first):**
- **Headline:** Nguyên tắc của em là **che ngay từ tầng dữ liệu/Backend và chặn sạch 4 đường rò rỉ ngầm**, không bao giờ chỉ ẩn trên giao diện.
- **4 lớp kiểm soát:**
  1. **API mặc định trả bản che** (`090***5678`, `********1234`), chặn lộ qua DevTools Network; quyền xem đầy đủ tách endpoint `unmask` riêng theo đúng hồ sơ được giao, có rate limit/quota ngày và **ghi AuditLog** (ai xem, lúc nào, hồ sơ nào); với telesales ưu tiên click-to-call ẩn số.
  2. **Không đưa raw PII vào Redis/BullMQ & Elasticsearch:** Job BullMQ chỉ truyền `leadId` (worker tự đọc từ PG16 lúc gửi đối tác); Elasticsearch không index SĐT/CCCD thô mà dùng bản che hoặc **HMAC-SHA256 hash** để tìm kiếm/dedup chính xác.
  3. **Quét sạch ở Log, Exception Filter & AI:** Redact `phone`/`cccd`/`token` ở NestJS Exception Filter, ORM error log, Sentry và **cấm dán dữ liệu thật vào Claude Code**.
  4. **Export & UAT:** View báo cáo Metabase mặc định đã che PII; bản dump PROD về UAT phải chạy script ẩn danh hóa trước, và dev không kéo dump PII thô về máy cá nhân.

#### B.4. PostgreSQL 16, SQL báo cáo Metabase & Chuyển đổi Prisma ↔ TypeORM `[inferred from JD]`

**Câu hỏi:** *"Maximum dùng TypeORM, CRM dùng Prisma, cùng PostgreSQL 16 và viết SQL Metabase. Em chuyển sang TypeORM thế nào và viết SQL báo cáo tránh những bẫy gì?"*

**Trả lời chuẩn (40 giây — Result-first):**
- **Headline & Proof:** Em vững nền tảng **PostgreSQL + Prisma** từ hệ thống QLHD 100+ hợp đồng và SQL đối soát ở TTVH, nên bắt nhịp **TypeORM** trên Maximum nhanh vì cùng bản chất SQL/transaction/index.
- **Prisma ↔ TypeORM:** Khác chủ yếu ở cú pháp (schema-first vs Entity/Decorator + QueryBuilder); cùng phải kiểm soát `synchronize: false`, transaction (`QueryRunner`), và tránh N+1 / sai phân trang `take/skip` khi `leftJoinAndSelect` quan hệ 1–N.
- **4 bẫy SQL báo cáo Metabase luôn tránh:**
  1. **Nhân bản số khi `JOIN` 1–N:** Luôn gom nhóm trước bằng CTE/subquery rồi mới `JOIN`.
  2. **Sai số tiền & múi giờ +7:** Tiền/hoa hồng dùng `NUMERIC` (cấm `FLOAT`). Đổi `AT TIME ZONE 'Asia/Ho_Chi_Minh'` ở `SELECT`/`GROUP BY` để đơn lúc **00:00–06:59 giờ VN** (17:00–23:59 UTC hôm trước) không bị tụt về ngày hôm trước; còn ở `WHERE` lọc theo khoảng nửa mở `created_at >= '2026-11-25 00:00:00+07' AND created_at < '2026-11-26 00:00:00+07'` để **giữ nguyên B-tree index**.
  3. **Bảo vệ DB PROD:** Tài khoản Metabase chỉ cấp **read-only + `statement_timeout`**; tuyệt đối không chạy `EXPLAIN ANALYZE` bừa trên PROD (vì nó thực thi thật) — chỉ dùng `EXPLAIN` hoặc chạy `EXPLAIN (ANALYZE, BUFFERS)` trên UAT/read-replica; báo cáo nặng đọc từ bảng tổng hợp/materialized view.

#### B.5. Socket.IO Realtime (Maximum & OmniChat) `[inferred from JD]`

**Câu hỏi:** *"Dùng Socket.IO cập nhật trạng thái hồ sơ realtime cho CTV hoặc chat CRM cần lưu ý gì về bảo mật và scale?"*

**Trả lời chuẩn (35 giây — Result-first):**
- **Headline & Proof:** Kinh nghiệm làm **OmniChat đa kênh (Socket.IO)** tại TADALABS giúp em quen xử lý realtime trên frontend, đồng thời nắm 3 nguyên tắc chốt chặn ở phía server:
  1. **Bảo mật & chống IDOR:** Verify JWT ở bước handshake, lưu `socket.data.user` ở server và **chỉ cho join room theo `userId`/`role` đã verify** — tuyệt đối không tin `userId` client gửi lên (tránh CTV A nghe trộm hồ sơ CTV B); disconnect/re-auth khi phiên bị thu hồi.
  2. **Không mất sự kiện khi rớt 4G:** Luôn lưu DB trước rồi mới `emit`; khi client reconnect thì gọi API sync lại phần bị lỡ (invalidate TanStack Query).
  3. **Scale nhiều instance:** Dùng **`@socket.io/redis-adapter`** kết hợp **Sticky Sessions** ở Nginx (hoặc ép `transports: ['websocket']` thuần) để tránh lỗi `400 Session ID unknown` khi polling fallback.

#### B.6. Xử lý lỗi gấp CRM (SLA ≤ 2 giờ) & Debug Production `[inferred from JD]`

**Câu hỏi:** *"Vận hành báo CRM không đồng bộ được hồ sơ hoặc tính sai hoa hồng (SLA ≤ 2 giờ) — em xử lý quy trình thế nào?"*

**Trả lời chuẩn (40 giây — Result-first):**
- **Headline:** Em ưu tiên **phản hồi sớm + giảm thiệt hại ngay** trong 10 phút đầu, rồi mới truy vết gốc và vá an toàn trên UAT.
- **4 bước thực chiến:**
  1. **Tiếp nhận & khoanh vùng (5–10 phút):** Báo Slack đã nhận ticket, lấy mã hồ sơ + thời điểm lỗi, kiểm tra **deploy/config gần nhất** (70% sự cố đến từ thay đổi mới hoặc đối tác đổi API). Nếu lỗi lan rộng, tạm **rollback** hoặc pause BullMQ worker để chặn thiệt hại trước.
  2. **Soi hạ tầng đúng điểm:** Xem `docker compose logs` / `pm2 status` & `pm2 logs --err`, check BullMQ `failed` jobs, `pg_stat_activity` (query treo/lock), và `df -h` (ổ đĩa đầy log).
  3. **Kiểm tra dữ liệu lúc phát sinh:** Đối chiếu request/correlation ID và **snapshot cấu hình/tỷ lệ hoa hồng tại thời điểm tạo hồ sơ** (tránh nhầm khi admin đã sửa cấu hình sau đó — bài học từ debrief 09/11).
  4. **Vá & khóa hồi quy:** Tái hiện trên UAT (không sửa mò trên PROD), mở hotfix gọn, test lại, deploy, theo dõi log và viết post-mortem ngắn + test ngăn lặp lại.

#### B.7. Quick-Defense: 4 mảng stack JD khác (25–30 giây/mảng) `[inferred from JD]`

| Mảng có tên trong JD | Câu trả lời gọn & trung thực (25–30 giây) |
|---|---|
| **1. Elasticsearch (CRM — Mục 3.2, 4)** | *"Em nói thẳng là chưa trực tiếp vận hành ES trên production lớn, nhưng em nắm rõ kiến trúc chuẩn cho CRM: PostgreSQL 16 luôn là source of truth, đồng bộ sang ES bất đồng bộ qua BullMQ (kèm mốc `updatedAt`/version chống ghi đè ngược và có job reindex bù khi lệch). Dùng `keyword` cho lọc chính xác, `text` cho tìm kiếm tiếng Việt, và **tuyệt đối không index raw SĐT/CCCD** lên ES."* |
| **2. PM2 & Linux cơ bản (CRM — Mục 3.1, 4)** | *"CRM chạy PM2 thì lúc deploy ưu tiên **`pm2 reload`** (chạy cluster mode + graceful shutdown `SIGINT`) để giảm downtime thay vì `pm2 restart`. Luôn cài **`pm2-logrotate`** tránh đầy ổ đĩa làm sập server; khi gặp sự cố soi nhanh `pm2 status` (xem restart loop/OOM), `pm2 logs --err`, `df -h` (disk), `free -m` (RAM) và `ss -tulpn` (port)."* |
| **3. NestJS Microservices & Lifecycle (CRM — Mục 4)** | *"Trong NestJS microservices, dùng **`@MessagePattern`** khi cần request–response và **`@EventPattern`** cho sự kiện bất đồng bộ qua Redis/TCP, bắt buộc truyền **Correlation ID** để ghép log xuyên service. Vòng đời request đi qua `Middleware → Guard (JWT/RBAC) → Interceptor (log/mask PII) → Pipe (ValidationPipe) → Controller → ExceptionFilter (redact log)`."* |
| **4. Backup DB & UI Mobile cho Maxier (Mục 2.4, 3.2)** | **Backup:** *"Chạy `pg_dump -Fc` định kỳ lưu off-server (mã hóa vì chứa SĐT/CCCD), snapshot thủ công trước migration, và định kỳ **test restore lên UAT** (kèm anonymize) — chưa test restore thì chưa gọi là có backup."* · **Mobile Maxier:** *"CTV nhập hồ sơ ngoài thị trường bằng 4G yếu nên form phải chia bước có lưu nháp (`localStorage`), khóa nút chống double-tap + idempotency key, nén ảnh CCCD ở client trước khi upload, và chuyển bảng sang card layout trên mobile."* |

#### B.8. Bảng 10 câu nền tảng — Vá dứt điểm 100% lỗ hổng `question-bank.md` (VOIP24H 04/11 & Minh Trí 09/11)

| # | Chủ đề (`question-bank.md`) | Đáp án chuẩn siêu gọn (20–30 giây) |
|---|---|---|
| 1 | **Concurrency / Chống trùng hoa hồng & tồn kho** *(🔴 09/11)* | 2 request tranh 1 bản ghi: `SELECT ... FOR UPDATE` trong transaction + check lại điều kiện + `UNIQUE` ở DB. Tải cao: dùng atomic `UPDATE ... WHERE stock >= 1` (kiểm `affectedRows = 1`) hoặc **Redis atomic `DECR` / Lua script** rồi đẩy **BullMQ** — **không dùng rate-limit chặn người dùng hợp lệ**. |
| 2 | **Đọc/Export file hàng trăm nghìn – triệu dòng** *(🔴 09/11)* | Cấm `readFileSync` hay nạp hết vào mảng (tràn V8 Heap). Dùng **`stream.pipeline` / `for await`** với `fs.createReadStream` (hoặc ExcelJS streaming), gom lô 1.000 dòng để bulk insert (tự xử lý backpressure, RAM giữ ổn định vài chục MB). Export file lớn đẩy vào **BullMQ chạy nền + trả link tải**. |
| 3 | **Batch job lớn (timeout / backfill)** *(🟡 09/11)* | Không tăng timeout mù quáng. Dùng **cursor-based pagination (`WHERE id > last_id ORDER BY id ASC LIMIT 1000`)**, lưu checkpoint để chạy tiếp nếu đứt, hỗ trợ tham số `fromDate/toDate` để **backfill** và upsert `ON CONFLICT` đảm bảo idempotent. |
| 4 | **Node.js phù hợp/không phù hợp tác vụ gì** *(🟡 09/11 — từng khựng chữ "tác vụ")* | **Phù hợp:** I/O-bound nhiều kết nối đồng thời (REST API, gọi API/Webhook đối tác, Socket.IO realtime, điều phối queue BullMQ). **Không phù hợp:** tác vụ nặng CPU (xử lý ảnh/video, mã hóa nặng, tính toán bảng cực lớn) vì chặn luồng JS duy nhất → phải tách sang `worker_threads`, BullMQ worker riêng hoặc service khác. |
| 5 | **JWT & thư viện `jsonwebtoken`** *(🔴 04/11)* | 3 phần `header.payload.signature` mã hóa `base64url` (ai cũng đọc được payload nên cấm để SĐT/CCCD/mật khẩu). `jwt.sign` = tạo & ký; `jwt.verify` = kiểm chữ ký + hạn dùng; `jwt.decode` = chỉ đọc không kiểm (**cấm dùng để xác thực**). Lưu trong cookie `httpOnly + Secure + SameSite`; thu hồi qua access TTL ngắn + refresh token rotation trong DB/Redis. |
| 6 | **Node.js Event Loop** *(🔴 04/11)* | JS đơn luồng nhưng non-blocking: network I/O giao hệ điều hành (`epoll`/`kqueue`), file/crypto giao libuv thread pool; kết quả trả về qua các pha `timers → poll → check` (xen giữa mỗi bước chạy hết microtask: `process.nextTick` trước rồi tới `Promise`). |
| 7 | **Đổi API v1 → v2 có đổi DB mà v1 vẫn chạy** *(🔴 04/11)* | **Expand → Migrate → Contract:** thêm cột mới (nullable hoặc `DEFAULT` hằng số) song song cột cũ, tạo index bằng `CREATE INDEX CONCURRENTLY`, ghi kép cả hai, migrate dữ liệu cũ theo lô, chuyển dần client sang v2, hết traffic v1 mới xóa cột cũ. |
| 8 | **Memory Leak trong Node.js / React** *(🔴 04/11)* | Dấu hiệu: RAM tăng đều, không hạ sau GC (hay do `Map` cache vô hạn, quên gỡ Socket.IO/event listener, quên đóng kết nối DB/Redis hoặc quên `clearInterval` trong `useEffect`). **Cấm chụp heap snapshot tùy tiện trên PROD** (gây stop-the-world + OOMKill) — theo dõi `pm2 monit`/`docker stats` ở PROD, tái hiện ở **UAT** chụp 3 heap snapshot (hoặc `--heap-prof`) để tìm object phình lên. |
| 9 | **Cancel Request** *(🔴 04/11)* | Dùng `AbortController` truyền `signal` vào `fetch`/`axios` (TanStack Query truyền sẵn `signal` trong `queryFn`), gọi `abort()` trong cleanup của `useEffect` và **bỏ qua `AbortError`/`CanceledError`** trong `catch` để không hiện thông báo lỗi giả cho người dùng. |
| 10 | **`React.memo`, `useCallback`, `useMemo`** *(🟡 04/11 — Maximum dùng React+Vite)* | `React.memo` bỏ qua render lại component con nếu props không đổi; `useCallback` giữ nguyên tham chiếu hàm; `useMemo` giữ kết quả phép tính nặng. **Chỉ dùng khi thực sự cần** (list dài, chart/form lớn, prop truyền cho component con đã bọc `memo` hoặc nằm trong dependency của `useEffect`) — lạm dụng chỉ thêm chi phí so sánh và làm code rối. |

---

### C. Audience: `panel-mixed` (Nếu anh Cường ngồi cùng 1 bạn IT nội bộ)

- **Công thức trả lời 2 tầng:** 1 câu đầu nói **tác động nghiệp vụ/vận hành** (anh Cường gật đầu) → 2–3 câu sau nói **cơ chế kỹ thuật cụ thể** (bạn IT đánh giá độ sâu).
- **Phân bổ dự án để không lặp nhàm:**
  - *Tự làm trọn tính năng, Prisma/PG, chốt yêu cầu phòng ban:* **QLHD (TTVH)**.
  - *Chat đa kênh, Socket.IO, UI nhiều trạng thái/form:* **OmniChat & POS (TADALABS)**.
  - *Đối soát nhiều nguồn, n8n, SQL:* **Công cụ giám sát iPOS–SAP (TTVH)**.
  - *Dashboard quản trị chuỗi & phân quyền:* **QA/QC & Thức Coffee (TTVH)**.

---

## Story Bank Mapping

Hiện chưa có file `interview-prep/story-bank.md`, nên toàn bộ câu chuyện dưới đây ánh xạ từ `cv.md` và nêu rõ khoảng trống cần bạn tự bổ sung.

| # | Audience | Chủ đề / câu hỏi dễ gặp | Câu chuyện nguồn từ `cv.md` | Fit | Gap / Gợi ý chuẩn bị |
|---|---|---|---|---|---|
| 1 | `hiring-manager` | Tự làm trọn tính năng từ yêu cầu phòng ban → vận hành | Hệ thống QLHD 100+ hợp đồng (TTVH) | **strong** | Chốt bảng Claim #2 (`UAT/PROD`), #3 (`Data Masking`), #6 (phạm vi sở hữu 4 dự án/7 tháng) |
| 2 | `hiring-manager` | Giao tiếp với người không chuyên IT & xử lý thay đổi yêu cầu | Lấy yêu cầu trực tiếp Pháp chế, Kế toán, QA/QC, Vận hành (TTVH) | **strong** | Chuẩn bị 1 ví dụ cụ thể về lần chốt lại nghiệp vụ tránh sai sót |
| 3 | `hiring-manager` | Dùng AI lập trình (Claude Code) có kiểm soát chất lượng | `cv.md` ghi rõ dùng Claude Code, Cursor, Gemini, Oh My Pi | **strong** | Chuẩn bị 1 ví dụ thật về 1 lỗi do AI sinh ra mà bạn tự phát hiện và sửa khi review diff |
| 4 | `hiring-manager` | Xây sản phẩm cho chuỗi/nhiều người dùng thật | POS + OmniChat 5 kênh (TADALABS) & QA/QC 200+ cửa hàng (TTVH) | **strong** | Chốt nhất quán `200+` hay `300+` cửa hàng (Claim #11) |
| 5 | `peer-tech` | Tích hợp nhiều nguồn, n8n & đối soát dữ liệu | Đối soát iPOS → 6 DB trung gian → SAP B1 bằng n8n, tiết kiệm 1–2 giờ/ngày (TTVH) | **strong** | Dùng làm cầu nối sang bài toán đối soát hoa hồng Maximum; bỏ câu "lỗi thì xử lý tay" |
| 6 | `peer-tech` | Xử lý lỗi gấp trên production & đọc log | Chưa có ví dụ sự cố cụ thể trong `cv.md` | **none** | **Cần 1 STAR+R:** Chọn 1 lỗi thật bạn từng điều tra log và vá nhanh ở TTVH hoặc TADALABS |
| 7 | `peer-tech` | Hàng đợi bất đồng bộ (Redis / BullMQ) | Chưa có dự án BullMQ production trong `cv.md` | **none** | **Gap thật (Claim #1):** Dùng kinh nghiệm đối soát tự động bằng n8n/cronjob trong `cv.md` làm cầu nối trung thực sang cách áp dụng BullMQ cho Maximum ↔ CRM |

---

## Technical Prep Checklist (10 mục ưu tiên cao nhất)

- [ ] **1. Chốt bảng 4 trạng thái `(a/b/c/d)` cho 13 dòng Claim (3 điểm nóng anh Cường trích + 10 điểm chênh trên CV 23/11)** — *vì:* anh Cường trích đích danh `BullMQ`, `GitHub Actions UAT/PROD`, `che dữ liệu nhạy cảm` và CV nộp có thêm `NestJS 11`, `PG 16`, `Drizzle`, `Thức Coffee`, `TADALABS API Python/Webhook`.
- [ ] **2. Ôn luồng đồng bộ `Maximum ↔ CRM`, BullMQ (`UnrecoverableError`, push sau commit, `PROCESSING`) & Nghiệp vụ Affiliate (dedup Maxier, đối soát Excel ngân hàng, snapshot hoa hồng, clawback)** — *vì:* chiếm 70% công việc chính (Mục 2.1 + 2.2 JD).
- [ ] **3. Ôn quy trình Deploy `UAT → PROD` sau 20:00, Backup (`pg_dump` trước migration, test restore) & Rollback nhanh (image tag cũ, TypeORM `synchronize: false`, Prisma `migrate deploy`)** — *vì:* yêu cầu bắt buộc (Mục 2.4 & 3.1 JD) và là KPI cuối thử việc.
- [ ] **4. Ôn Che dữ liệu nhạy cảm SĐT/CCCD ở 4 lớp (API+unmask AuditLog, cấm raw PII trên BullMQ/Elasticsearch, redact Log/AI, anonymize UAT)** — *vì:* nhấn mạnh cả trong JD lẫn thư mời anh Cường.
- [ ] **5. Ôn PostgreSQL 16 + SQL Metabase (CTE chống nhân bản 1–N, `NUMERIC`, SARGable timezone +7, read-only/`statement_timeout`, cấm `EXPLAIN ANALYZE` bừa trên PROD) & Prisma ↔ TypeORM** — *vì:* Mục 2.4, 3.1, 4 JD yêu cầu trực tiếp.
- [ ] **6. Ôn Socket.IO (JWT handshake, chống IDOR room, reconnect sync, Redis Adapter + Sticky Sessions) & UI Mobile cho CTV Maxier** — *vì:* có trong stack Maximum (Mục 3.2 & 4 JD) và thư mời.
- [ ] **7. Ôn Quick-Defense cho stack CRM còn lại: Elasticsearch, PM2/Linux (`pm2 reload`, `pm2-logrotate`, `df -h`), NestJS Microservices & SLA debug ≤ 2 giờ** — *vì:* có tên rõ trong Mục 4 & Mục 5 JD.
- [ ] **8. Chuẩn hóa câu trả lời dùng Claude Code (4 chốt chặn + cấm dán PII) và kịch bản Triage 3 việc gấp cùng lúc** — *vì:* yêu cầu bắt buộc #2 JD và trúng tâm lý Trưởng phòng Vận hành.
- [ ] **9. Vá dứt điểm 10 câu nền tảng từ `question-bank.md` (Concurrency Redis `DECR`/Lua, Stream `pipeline`, Batch `ORDER BY id ASC`, Node.js workload, `React.memo/useCallback`, `jsonwebtoken`, Event Loop, API v1→v2, Memory Leak UAT, Cancel Request) + câu hỏi làm rõ 5 giây** — *vì:* đây là các lỗ hổng đã từng làm mất điểm ở phỏng vấn thật 04/11 và 09/11.
- [ ] **10. Luyện nói bấm giờ (không đọc) Giới thiệu 60s, Dự án QLHD 90s, Kế hoạch thử việc 40s, và chốt mức lương sàn theo lịch T2–T7** — *vì:* luyện nói thành tiếng chống khựng hiệu quả hơn đọc lý thuyết suông.

---

## Company Signals (theo từng Audience)

### Với `hiring-manager` (Anh Trần Thế Cường — Trưởng phòng Vận hành)
- **Dẫn đầu bằng:** Kinh nghiệm tự làm trọn sản phẩm thật cho phòng ban không chuyên IT (QLHD, đối soát iPOS–SAP, OmniChat) nối thẳng sang bài toán **Maximum (`Maxier`, lead/hồ sơ, đối soát hoa hồng)** và **CRM (telesales, SLA ≤ 2 giờ)**.
- **Từ vựng nên dùng tự nhiên:** *Maxier / cộng tác viên*, *lead & hồ sơ vay*, *đối soát hoa hồng*, *che SĐT/CCCD*, *deploy UAT → PROD sau 20:00*, *Plane*, *Metabase*, *SLA phản hồi ≤ 2 giờ*.
- **Tránh:** Nói lan man lý thuyết mà thiếu tác động vận hành; nói *"em để AI code hết"*; nói *"lỗi thì sửa tay"* hoặc hứa miệng dễ dãi về lương/Thứ 7 mà chưa hỏi rõ điều kiện.
- **Câu hỏi ngược sắc bén dành riêng cho anh Trần Thế Cường (chọn 3–4 câu):**
  1. *(Nỗi đau ưu tiên của Maximum):* **"Dạ hiện tại trên Maximum, đâu là điểm nghẽn anh ưu tiên muốn giải quyết nhất trong 2–3 tháng tới — là trải nghiệm nhập hồ sơ cho các bạn Maxier, luồng đồng bộ lead sang CRM/đối tác, hay phần đối soát hoa hồng ạ?"**
  2. *(Team & bàn giao):* **"Đội IT nội bộ hiện có bao nhiêu anh em đang giữ Maximum và CRM ạ? Trong tháng đầu, ai sẽ là người review PR và bàn giao luồng CRM để em bắt nhịp nhanh nhất ạ?"**
  3. *(Xác minh điều kiện làm việc — bảo vệ biên giới của bạn):* **"Em thấy JD có ghi làm Thứ 2 – Thứ 7 và deploy PROD từ 20:00 trở đi. Cho em hỏi rõ hơn lịch Thứ 7 bên mình đang làm sáng/cách tuần hay cả ngày; trung bình mỗi tuần mình deploy PROD khoảng mấy lần, có thao tác online ở nhà được không và khi sự cố kéo dài ngoài giờ thì cơ chế bù giờ/OT thế nào ạ?"**
  4. *(Lương thử việc, tăng lương & vòng tiếp theo):* **"Sau buổi hôm nay quy trình còn vòng kỹ thuật nào nữa không ạ? Và nếu vào làm, lương thử việc áp dụng 85% hay 100%, cũng như khi đạt 3 chỉ số mục 5 sau 2 tháng thì khung xét tăng thường như thế nào ạ?"**

### Với `peer-tech` (Đội IT nội bộ — nếu ngồi cùng hoặc Vòng 2)
- **Dẫn đầu bằng:** Bằng chứng thật từ `cv.md` (QLHD NestJS/Prisma/PostgreSQL, POS React/Zustand/TanStack Query, OmniChat Socket.IO, đối soát n8n/SQL, Playwright) + thừa nhận thẳng các phần chưa chạy production lớn (`BullMQ`, `Elasticsearch`, `TypeORM`) kèm tư duy kiến trúc chắc.
- **Tránh:** Giấu phần chưa biết; chém version (`NestJS 11`, `PG 16`) hoặc công cụ (`Drizzle`) không đúng thực tế; đưa giải pháp nguy hiểm cho PROD (`EXPLAIN ANALYZE` bừa, heap snapshot trên PROD, `synchronize: true`, nhét PII vào Redis/ES).
- **Câu hỏi ngược dành cho đội IT nội bộ:**
  1. **"Trên Maximum (TypeORM) và CRM (microservices + Prisma), quy trình review PR, chạy migration DB và rollback hiện tại team đang làm cụ thể thế nào ạ?"**
  2. **"Tần suất lỗi gấp trên CRM (SLA ≤ 2 giờ) hiện nay trung bình khoảng bao nhiêu ca mỗi tuần, và nguyên nhân hay gặp nhất nằm ở đồng bộ lead/webhook đối tác hay phần giao diện/báo cáo ạ?"**
  3. **"Với 2 hệ thống chạy song song, phần nợ kỹ thuật hoặc bài toán nào anh em trong team đang muốn cải thiện nhất trong quý tới ạ?"**

### Với `panel-mixed` (Khi anh Cường và bạn IT ngồi chung)
- **Mở 1 câu nghiệp vụ → xuống 2 câu kỹ thuật:** Không lặp y nguyên 1 ví dụ cho mọi câu hỏi; xoay vòng giữa QLHD, OmniChat/POS, đối soát iPOS–SAP và QA/QC.
- **Giữ nhất quán 100%** về số cửa hàng (`200+` hay `300+`), ngày nghỉ TTVH, phạm vi sở hữu từng dự án và mức lương mục tiêu giữa mọi câu hỏi.

---

## Lộ trình ôn tập 48 giờ (25/11 → 27/11)

- **Chiều/Tối Thứ Tư (25/11):**
  - **Ngay bây giờ (10 phút):** Nhắn Zalo anh Cường chốt giờ (gợi ý `14h30` Thứ Sáu 27/11).
  - **30–40 phút:** Mở bản CV đã gửi (`output/cv-ngo-quoc-dat-mtc-group-1page.html` / `output/CV_Ngo_Quoc_Dat_Fullstack_MTC_Group.pdf`) song song với **Bảng đối chiếu Claim (13 dòng)** và chốt dứt điểm `(a/b/c/d)` cho từng dòng.
  - **20 phút:** Vào xem nhanh `maximum.vn` để thấy tận mắt giao diện, sản phẩm vay/thẻ/bảo hiểm và thuật ngữ CTV (*Maxier*).
- **Thứ Năm (26/11):**
  - **Sáng (60 phút):** Ôn kỹ 6 câu kỹ thuật Phần B + 4 mảng Quick-Defense + 10 câu nền tảng `question-bank.md`. Tự giảng lại thành lời trong 30–45 giây/câu (không đọc vẹt).
  - **Chiều (45 phút):** Bấm giờ nói thành tiếng & ghi âm nghe lại: Giới thiệu ≤60s, Dự án QLHD ≤2 phút, Câu mở QA/QC 20s, Kế hoạch thử việc 40s, Câu dùng Claude Code 35s, Triage 3 việc gấp 35s.
  - **Tối (30–45 phút):** Chạy 1 buổi mock (`/career-ops interview/practice`) đóng vai anh Cường + 1 bạn IT vặn đúng 3 claim nóng, câu hỏi mơ hồ (luyện hỏi lại trong 5 giây) và bài toán đồng bộ Maximum ↔ CRM. **Ngủ trước 23:00.**
- **Thứ Sáu (27/11 — Ngày phỏng vấn):**
  - **Sáng (30 phút):** Chỉ đọc lại **Tờ 1 trang**, các dòng Claim đã chốt và 4 câu hỏi ngược. Không học nhồi kiến thức mới sau 11:30.
  - **Trước giờ gọi 30 phút:** Kiểm tra camera, mic, ánh sáng, mạng + 4G dự phòng, tên hiển thị *"Ngô Quốc Đạt"*, mở ở cửa sổ phụ bản CV đã nộp ngày 23/11 (chỉ để tra, không cắm mắt đọc), đóng toàn bộ source code công ty cũ.
  - **Sau buổi phỏng vấn:** Ghi lại ngay các câu đã được hỏi rồi chạy `/career-ops interview/debrief`. Đồng thời cập nhật lại `cv.md` cho khớp sự thật đã chốt (mốc `11/2026`, số cửa hàng, v.v.) để không lệch ở những lần nộp sau.
