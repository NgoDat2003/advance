# Interview Intel & Prep Plan: HEMIDI — Junior NodeJS Developer

**URL:** N/A (tin tuyển dụng mạng xã hội + poster, lưu tại `jds/hemidi-junior-nodejs.md`; website công ty: `https://hemidi.com`, sản phẩm: `https://sellingsync.com`, `https://midicoder.com`)
**Legitimacy:** unknown (chưa có evaluation report Block G; thư mời trực tiếp từ `tuyendung@behmd.com` — HMD International Trading JSC, cùng địa chỉ `483 Nguyễn Oanh, Phường Gò Vấp` với Công ty Cổ phần Hemidi MST `0318971437` và poster tuyển dụng)
**Report:** N/A
**Researched:** 2026-11-25
**Sources:** 0 Glassdoor reviews, 0 Blind posts, 9 nguồn khác (`hemidi.com`, `sellingsync.com`, `midicoder.com`, `behmd.com`, `topcv.vn`, `careerlink.vn`, `masothue.com`, `dauthau.net`, `quocvu.com`) + thư mời phỏng vấn 25/11/2026 (`tuyendung@behmd.com`, Ms. Trang, người PV Mr. Xuân Đạt) + `jds/hemidi-junior-nodejs.md` + CV đã gửi ngày 23/11 (`output/cv-ngo-quoc-dat-hemidi.html`) + `cv.md` + `interview-prep/question-bank.md`
**Audiences covered:** `recruiter-screen`, `hiring-manager [inferred]`, `peer-tech [inferred]`, `panel-mixed [inferred]`

---

## Hành động NGAY HÔM NAY (Chiều 25/11) — Phản hồi Email xác nhận

Thư mời từ `tuyendung@behmd.com` (Ms. Trang — `0937.538.997`) yêu cầu **xác nhận lại qua email** (nếu không phản hồi sẽ tạm dừng quy trình).
- **Lưu ý nhỏ trong thư mời:** Tiêu đề và bảng chi tiết ghi **`Junior NodeJS Developer`**, nhưng câu mở đầu có chữ **`Fresher NodeJS Developer`** (nhiều khả năng HR copy nhầm template — bằng chứng chữ ký cũng gõ nhầm `"RECRUITERMENT"`). Trong email phản hồi, **khẳng định lại gọn gàng vị trí `Junior NodeJS Developer`** để giữ đúng cấp độ và khung lương `13–15 triệu` ngay từ đầu.

---

## Tờ 1 trang (Đọc lại trong 15 phút sáng mai Thứ Năm 26/11 lúc 08:30)

**Lịch hẹn:** **10:00 sáng Thứ Năm 26/11/2026** — trực tiếp tại **483 Nguyễn Oanh, Phường Gò Vấp, TP. HCM**.
**Người phỏng vấn:** **Mr. Xuân Đạt** *(chưa rõ chức danh công khai)* · **HR liên hệ:** **Ms. Trang** (`0937.538.997`).
*(Từ TP. Thủ Đức đi Phạm Văn Đồng → Nguyễn Oanh giờ sáng hay ùn, xuất phát từ **09:00** để tới trước **09:45**.)*

**Câu neo (Anchor sentence):**
> Em là lập trình viên Node.js/NestJS gần 2 năm kinh nghiệm đã tự dựng hệ thống quản lý 100+ hợp đồng xuất SAP B1 (PostgreSQL/Prisma), tự động hóa đối soát iPOS–SAP qua 6 DB bằng n8n, và từng làm POS/OmniChat đa sàn cho chuỗi bán lẻ — rất sát bài toán đơn hàng, tồn kho và đồng bộ API bên thứ ba của HEMIDI (Selling Sync).

**5 điều sống còn phải nhớ:**
1. **Đánh trúng 2 sản phẩm thật của HEMIDI:** **Selling Sync** (SaaS đồng bộ đa sàn Amazon/Walmart/eBay/Shopify/Wayfair: đơn hàng, tồn kho, fulfillment, tài chính) và **Midi Coder** (lập trình với AI theo mô hình *Contract Coding*). Nói trúng ngữ cảnh này + triết lý *"True Solutions – Real Growth"* là tách biệt hoàn toàn với ứng viên chưa tìm hiểu công ty.
2. **Đóng 2 lỗ hổng kỹ thuật lớn nhất với JD ngay từ tối nay:**
   - **TypeORM** *(JD yêu cầu, CV chỉ có Prisma)*: Thừa nhận thẳng production dùng chính Prisma + PostgreSQL, nắm chắc nguyên lý TypeORM (`Entity`, `Repository`, `QueryBuilder`, `synchronize: false`, `Migration`, `QueryRunner` transaction, `pessimistic_write`, bẫy N+1 & `take/skip` với `leftJoinAndSelect`).
   - **Concurrency tồn kho + Background Job + Tích hợp API đối tác** *(lõi Selling Sync + đang là 🔴/🟡 gap trong `question-bank.md`)*: Nhớ công thức `available = on_hand - reserved`, trừ tồn nguyên tử bằng `UPDATE ... WHERE (on_hand - reserved) >= $qty`, BullMQ/Queue retry exponential backoff cho `429/5xx`, `UnrecoverableError` cho `4xx`, Webhook verify HMAC + `idempotency_key` (`UNIQUE` DB).
3. **Vá sạch 4 lỗi từng làm mất điểm ở PV 04/11 (VOIP24H) & 09/11 (Minh Trí):**
   - **JWT (`jsonwebtoken`)** và **Node.js Event Loop** (🔴 04/11): Phải trả lời trôi chảy trong 30 giây, không được quên.
   - **Không trả lời "rate limit xuống 50 người"** cho bài toán tranh chấp tồn kho (🔴 09/11) → nói atomic SQL `UPDATE ... WHERE` hoặc Redis atomic `DECR`/Lua + Queue.
   - **Không nói "tăng timeout 3–5 phút" / "lỗi thì xử lý tay"** cho batch job (🟡 09/11) → nói cursor pagination (`ORDER BY id ASC`), checkpoint, tham số backfill theo ngày + alert.
   - **Gặp từ mơ hồ (như "tác vụ"):** Hỏi làm rõ ngay trong 5 giây (*"Dạ cho em xác nhận nhanh: anh đang muốn hỏi về [X] hay [Y] ạ?"*), không im lặng khựng lại.
4. **Dùng AI có trách nhiệm = tư duy Contract Coding:** Tự phân tích nghiệp vụ & chốt contract/edge case trước (như Contract-first OpenAPI/Orval đã làm) → AI sinh boilerplate → tự soi từng dòng `git diff` (N+1, lock, bảo mật, tiền) → chạy type-check/test → **tuyệt đối không dán API key/token sàn hay dữ liệu khách hàng vào AI**.
5. **Giữ sàn thu nhập & hỏi rõ điều kiện trước khi gật:** JD ghi **13–15 triệu/tháng** (chưa rõ Gross hay Net, T2–T6 hay có T7). Mục tiêu của bạn trong `modes/_profile.md` là **14–25 triệu Gross (ưu tiên T2–T6)** → neo ở **mức trên của khung (15 triệu)** và hỏi rõ Gross/Net + lịch làm việc T2–T6/T7 + lương thử việc.

**3 câu hỏi ngược nhất định hỏi ở cuối buổi:**
1. *"Vị trí Junior NodeJS này sẽ tham gia trực tiếp vào sản phẩm **Selling Sync** (luồng đồng bộ đơn hàng/tồn kho đa sàn) hay một hệ thống khác trong hệ sinh thái HEMIDI ạ?"*
2. *"Hiện tại team Backend mình có bao nhiêu người, và trong 1–2 tháng đầu thử việc, đầu việc/bài toán ưu tiên nhất mà team kỳ vọng em giải quyết là gì ạ?"*
3. *"Cho em hỏi thêm về lịch làm việc (T2–T6 hay có T7), khung lương 13–15 triệu là Gross hay Net, mức thử việc và quy trình các vòng tiếp theo ạ?"*

---

## Bước 1 — Bối cảnh HEMIDI (Research)

- **Pháp nhân & Hệ sinh thái HMD:** Công ty Cổ phần Hemidi (*HEMIDI JSC*, MST `0318971437`, CEO Hoàng Quốc Vũ) nằm trong hệ sinh thái với **HMD International Trading JSC** (`behmd.com` — đơn vị gửi thư mời phỏng vấn, cùng trụ sở `483 Nguyễn Oanh, Phường Gò Vấp`).
- **Xuất thân:** HMD có hơn 10 năm kinh nghiệm xuất khẩu TMĐT xuyên biên giới (*Cross-border E-commerce*) các mặt hàng gia dụng, nội thất gỗ, thủ công sang thị trường Mỹ, Úc, Canada trên Amazon, Wayfair, Walmart, eBay, Shopify (`careerlink.vn`, `trademo.com`, `topcv.vn`). 👉 *Điều này giải thích trực tiếp bài toán phức tạp về đơn hàng, tồn kho đa kho và vận chuyển (kể cả hàng cồng kềnh/tách kiện) mà đội Backend HEMIDI giải quyết.*
- **Văn phòng:** Trụ sở tại **483 Nguyễn Oanh, Phường Gò Vấp (P.17 cũ), TP. HCM** (ngoài ra có thông tin văn phòng tại 24C Phan Đăng Lưu, Gia Định và chi nhánh Hà Nội tại 47 Nguyễn Tuân, Thanh Xuân — `sellingsync.com`, `topcv.vn`).
- **2 sản phẩm chiến lược:**
  1. **Selling Sync (`sellingsync.com`, dòng *Selling Sync Compass*):** Nền tảng SaaS tích hợp AI Agent giúp nhà bán hàng TMĐT xuyên biên giới (Amazon, Walmart, eBay, Shopify, Wayfair, Etsy tại Mỹ, Canada, Anh, Đức, Nhật, VN) tự động hóa **đơn hàng, tồn kho, listing, fulfillment/vận chuyển, quảng cáo và tài chính**. 👉 *Khớp 100% với toàn bộ yêu cầu trong JD Junior NodeJS Developer.*
  2. **Midi Coder (`midicoder.com`):** Nền tảng phát triển phần mềm bằng AI theo mô hình **Contract Coding** — lấy bản hợp đồng kỹ thuật (*contract*) làm trung tâm kiểm soát thay đổi, truy vết và sinh code tự động thay vì prompt rời rạc sửa thẳng codebase. 👉 *Giải thích vì sao JD nhấn mạnh: "Biết sử dụng công cụ AI hỗ trợ lập trình có trách nhiệm".*
- **Văn hóa tuyển dụng (`hemidi.com` Careers, `topcv.vn`):**
  - Khẩu hiệu: **"True Solutions – Real Growth"** (Giải pháp thật – Tăng trưởng thật).
  - Rất thẳng thắn, thực dụng: ưu tiên người **chủ động giải quyết vấn đề**, tốc độ học nhanh, **không cầm tay chỉ việc từng bước**, coi trọng code sạch dễ bàn giao/kế thừa, sẵn sàng với nhịp công việc cường độ cao.
- **Đánh giá công khai:** `0 Glassdoor reviews, 0 Blind posts` tại thời điểm tra cứu (25/11/2026) — dữ liệu review ứng viên cũ không có công khai, toàn bộ câu hỏi trong tài liệu này được suy ra từ JD và sản phẩm thật (`[inferred from JD]`).

---

## Bước 2 — Process Overview & Fit Assessment

### Process Overview
- **Rounds:** Chưa rõ tổng số vòng (hỏi ở cuối buổi). Hiện đã có lịch **Vòng 1: Phỏng vấn trực tiếp lúc 10:00 sáng Thứ Năm 26/11/2026**.
- **Format:** Phỏng vấn trực tiếp (onsite) tại văn phòng **483 Nguyễn Oanh, Phường Gò Vấp, TP. HCM**. Chưa rõ có bài test kỹ thuật/coding tại chỗ hay không *(nên nhắn nhẹ Zalo HR `0937 538 997` chiều nay nếu họ chưa dặn mang laptop)*.
- **Platform:** Gặp trực tiếp (không phải gọi online).
- **Difficulty:** unknown — not enough data (0 Glassdoor/Blind reviews).
- **Positive experience rate:** unknown — not enough data (0 Glassdoor/Blind reviews).
- **Known quirks:** Văn hóa `hemidi.com` nhấn mạnh tính thực chiến, tự chủ, học nhanh và không cầm tay chỉ việc.
- **Mức lương JD:** **13 – 15 triệu/tháng** (chưa rõ Gross/Net và lịch T7 — cần xác minh trực tiếp).
- **Sources:** `jds/hemidi-junior-nodejs.md`, `hemidi.com`, `sellingsync.com`, `midicoder.com`, `topcv.vn`.

### Fit Assessment (CV đã gửi vs JD HEMIDI + Dữ liệu `question-bank.md`)

| Điểm mạnh để neo (`cv.md` & `cv-ngo-quoc-dat-hemidi.html`) | Lỗ hổng cần đóng trước 10:00 sáng mai (xếp theo rủi ro bị hỏi) |
|---|---|
| ✅ **Node.js + NestJS + RESTful API + PostgreSQL:** Tự thiết kế & code 100% backend hệ thống quản lý 100+ hợp đồng (NestJS 10 + Prisma + PostgreSQL, xuất SAP B1 chống trùng 3 lớp, OpenAPI/Orval). | 🔴 **#1 (Proven Gap 09/11 + Lõi JD) — Concurrency đơn hàng/tồn kho & Xử lý file/batch lớn:** Từng trả lời sai hướng ("rate limit xuống 50 người", "tăng timeout 3–5 phút") và hụt Stream 1 triệu dòng. |
| ✅ **Background Job / Đối soát thực tế:** Dựng công cụ giám sát SAP B1 tự động đối soát doanh thu iPOS qua 6 DB trung gian bằng n8n (tiết kiệm 1–2 giờ/ngày). | 🔴 **#2 (Proven Gap 04/11 + Có trong CV) — Nền tảng Node.js & Bảo mật:** Từng quên **JWT (`jsonwebtoken`)**, **Node.js Event Loop**, **API v1→v2**, **Memory Leak**, **AbortController**. |
| ✅ **Nghiệp vụ Đơn hàng, Tồn kho & Đa kênh bán lẻ:** Xây POS (nhiều hóa đơn, tra cứu tồn kho liên chi nhánh, khuyến mãi 3 tầng, thanh toán nhiều đợt VietQR, đổi trả/hoàn tiền) + OmniChat đa sàn (Shopee, Lazada, TikTok Shop, Facebook, Zalo OA) + ERPNext (MySQL). | 🔴 **#3 (JD yêu cầu trực tiếp, thiếu trên CV) — TypeORM:** CV chỉ có Prisma. Cần nắm chắc tương đương Prisma ↔ TypeORM (`Entity`, `QueryBuilder`, `QueryRunner`, `synchronize: false`, Migration, `pessimistic_write`, N+1). |
| ✅ **AI hỗ trợ lập trình + Tư duy Contract:** Dùng hằng ngày Claude Code, Cursor, Gemini, Oh My Pi; đã áp dụng Contract-first (DTO → OpenAPI → Orval) — cực hợp triết lý Midi Coder. | 🟠 **#4 (JD yêu cầu trực tiếp) — Background Job Queue (BullMQ/Redis) & Tích hợp API bên thứ ba (Webhook/Retry/Rate Limit) + Vận chuyển (3PL):** Chưa chạy BullMQ production lớn, chưa trực tiếp tích hợp API hãng vận chuyển — cần nắm kiến trúc chuẩn và không nhận vơ phần FE ở TADALABS thành BE. |
| ✅ **Chủ động & thực chiến:** Quen làm trực tiếp với phòng ban không chuyên IT (Pháp chế, Kế toán, QA/QC, Vận hành), tự research giải pháp. | 🟡 **#5 (Rủi ro chênh thông tin trên CV đã nộp):** CV ghi `04/2026 - Hiện tại` ở TTVH và liệt kê `Redis, MongoDB, SQL Server, Microsoft SSO` → phải chuẩn bị câu trả lời ngắn gọn, nhất quán, không bịa. |

---

## Bước 2.5 & 3 — Audience Map & Round-by-Round Breakdown

### Audience Map
- **Round 1 (Sáng mai 10:00 Thứ Năm 26/11, trực tiếp tại 483 Nguyễn Oanh)** → `panel-mixed [inferred]`. Công ty product quy mô vừa (Việt Nam) gọi phỏng vấn trực tiếp sáng hôm sau thường ghép **HR (`recruiter-screen`) + Tech Lead / Backend Lead (`peer-tech` / `hiring-manager`)** trong cùng một buổi 45–60 phút, hoặc tách 15 phút HR rồi 45 phút Technical.
- **Round 2 (nếu có)** `[inferred]` → `hiring-manager` / CEO (anh Hoàng Quốc Vũ) đánh giá tư duy giải quyết vấn đề & độ hợp văn hóa *"True Solutions – Real Growth"*.

### Round 1: Phỏng vấn trực tiếp tại văn phòng HEMIDI — audience: `panel-mixed [inferred]` (`recruiter-screen` + `peer-tech` + `hiring-manager`)
- **Duration:** chưa rõ (dự kiến 45–75 phút `[inferred]`).
- **Conducted by:** **Mr. Xuân Đạt** *(ghi rõ trong thư mời — chưa rõ chức danh công khai, nhiều khả năng là Tech Lead / Engineering Manager `[inferred]`)*; đầu mối HR là **Ms. Trang** (`0937.538.997`).
- **Platform:** Gặp trực tiếp tại `483 Nguyễn Oanh, Phường Gò Vấp, TP. HCM`.
- **What they evaluate:**
  - *HR:* Mục tiêu gắn bó, lý do rời 2 công ty cũ, thời điểm nhận việc, mức lương 13–15M, thái độ chủ động & chịu áp lực.
  - *Tech Lead / HM:* Nền tảng Node.js/TypeScript/NestJS/REST API, tư duy SQL/PostgreSQL & khả năng sang TypeORM, thiết kế Background Job + xử lý lỗi khi gọi API bên thứ ba, tư duy nghiệp vụ đơn hàng–tồn kho–vận chuyển, bảo mật & cách kiểm soát AI khi code.
- **Reported questions:** Chưa có nguồn ứng viên cũ công khai (0 Glassdoor/Blind). Mọi câu hỏi dưới đây gắn nhãn `[inferred from JD]`.
- **How to prepare:**
  1. Logistics gặp trực tiếp: In sẵn **2 bản CV `output/cv-ngo-quoc-dat-hemidi-2026-11-23.pdf`** (bản bạn đã nộp), mang sổ + bút (rất hữu ích khi vẽ luồng đơn hàng/tồn kho/queue nếu họ cho câu tình huống!), ăn mặc gọn gàng lịch sự, xuất phát từ **09:00** để tránh kẹt đường Phạm Văn Đồng → Nguyễn Oanh.
  2. Chiều nay nhắn nhẹ Zalo HR (`0937 538 997`) nếu chưa rõ: *"Dạ em là Ngô Quốc Đạt xác nhận lịch phỏng vấn 10h00 sáng mai 26/11 tại 483 Nguyễn Oanh ạ. Cho em hỏi nhẹ buổi mai em có cần mang theo laptop để làm bài test hay trao đổi trực tiếp thôi ạ?"* *(Tự kiểm tra trước khi nhắn — hệ thống không tự gửi.)*
  3. Theo đúng lịch ôn chiều + tối nay ở mục **Lộ trình ôn tập**, ưu tiên vá hết các mục 🔴 trong `question-bank.md` và bài toán Selling Sync (Đơn hàng – Tồn kho – Background Job – API đối tác – TypeORM).

---

## Kiểm tra nhanh CV đã gửi cho HEMIDI (`output/cv-ngo-quoc-dat-hemidi.html`)

Tin tốt: Bản CV bạn gửi HEMIDI ngày 23/11 **sát `cv.md` hơn rất nhiều** (giữ đúng `200+ cửa hàng`, `100+ hợp đồng`, không có `Drizzle` hay `BullMQ` bịa). Chỉ có **5 điểm cần chuẩn bị câu nói nhất quán** trước 10h sáng mai:

| # | Mục trên CV đã gửi HEMIDI | Ghi chú sự thật (`cv.md` & các phiên trước) | Cách nói an toàn, không vấp |
|---|---|---|---|
| **1** | TTVH ghi `04/2026 - Hiện tại` | Phiên trước bạn ghi nhận công ty cũ thu hẹp nhân sự, hoàn tất bàn giao đầu tháng 11 (`[user-stated — xác nhận lại]`). | Nếu đã nghỉ: nói rõ *"CV em cập nhật trước lúc chốt bàn giao một chút; hiện công ty cũ thu hẹp nhân sự nên em đã hoàn tất bàn giao và có thể đi làm ngay ạ."* (Không chê công ty cũ.) |
| **2** | `gần 2 năm kinh nghiệm` | Đi làm chính thức từ `03/2025` → hiện là **1 năm 8 tháng**. | Nói thẳng **1 năm 8 tháng** (hoặc gần 2 năm), không nói tròn 2 năm. Với JD yêu cầu "tối thiểu 1 năm Node.js", bạn hoàn toàn đạt chuẩn! |
| **3** | `Microsoft SSO (OAuth2/OIDC)` & `JWT` | MSAL popup tích hợp đăng nhập là phần bạn làm trực tiếp; verify RS256/JWKS nói theo chuẩn. `JWT` từng quên ở VOIP24H (🔴). | Ôn thuộc bảng **JWT** ở mục B.5 bên dưới. Với SSO chỉ nhận phần MSAL đã làm, phần verify backend nói *"theo chuẩn OIDC thì..."*. |
| **4** | `Redis, MongoDB, SQL Server` | Có trong dòng Công nghệ ở TTVH, nhưng phiên scout trước ghi chú cần xác nhận rõ từng DB dùng vào việc gì. | Chỉ kể đúng phần bạn nhớ chắc (ví dụ SQL Server trong hệ thống iPOS/SAP B1). Với Redis/MongoDB, nếu chỉ dùng ở mức cơ bản/môi trường có sẵn thì nói rõ phạm vi thật, đồng thời chứng minh bạn nắm nguyên lý (Redis cho cache/queue/atomic lock; MongoDB cho dữ liệu linh hoạt/log). |
| **5** | TADALABS: POS, VietQR, OmniChat, ERPNext | Ở TADALABS bạn mạnh **FE POS** (React/TS/Zustand/TanStack Query), **FE OmniChat** (Socket.IO), và một số **API Python ERPNext** (`get_order_history`, `search_pos_invoices`, `get_pos_invoice_total_payment`, tổng hợp tồn kho chi nhánh). | **Tách rạch ròi** khi phỏng vấn Backend: không nhận viết backend webhook Shopee/Lazada/3PL ở TADALABS nếu không phải mình code; lấy **TTVH (NestJS + PostgreSQL + n8n)** làm xương sống kỹ thuật Backend và **TADALABS** làm bằng chứng hiểu sâu nghiệp vụ đơn hàng/tồn kho/đa sàn! |

---

## Bước 4 — Bộ câu hỏi dự kiến & Câu trả lời mẫu (Result-First)

*(Tất cả câu trả lời đều bám `cv.md`, mở bằng **Headline → Effect → Rationale → Operations**, nén gọn 30–60 giây để nói tự nhiên, không đọc vẹt.)*

### A. Audience: `recruiter-screen` (HR / Tuyển dụng)

#### A.1. "Em giới thiệu ngắn về bản thân nhé." `[inferred from JD]`
**Bản nói 50–60 giây:**
> "Dạ em chào anh Đạt / chào chị Trang ạ. Em là Đạt, tốt nghiệp Kỹ thuật Phần mềm ĐH Công nghiệp TP.HCM (GPA 3.53), hiện có 1 năm 8 tháng kinh nghiệm làm Fullstack và Backend Node.js/NestJS.
> Ở TADALABS, em xây dựng phân hệ bán hàng POS (đơn hàng, tồn kho liên chi nhánh, khuyến mãi 3 tầng, thanh toán VietQR, đổi trả) và hệ thống OmniChat đa kênh (Shopee, Lazada, TikTok Shop, Facebook, Zalo OA) trên nền ERPNext.
> Gần đây nhất ở Tập đoàn Thịnh Thế Vinh Hoa — chuỗi hơn 200 cửa hàng F&B — em tự thiết kế và phát triển toàn bộ Backend NestJS + PostgreSQL (Prisma) và Next.js cho hệ thống quản lý hơn 100 hợp đồng xuất bút toán sang SAP B1 đúng kỳ không trùng, đồng thời dựng công cụ tự động đối soát doanh thu iPOS–SAP qua 6 DB bằng n8n giúp kế toán tiết kiệm 1–2 giờ mỗi ngày.
> Em tìm hiểu thấy HEMIDI phát triển Selling Sync giải bài toán đồng bộ đơn hàng, tồn kho, vận chuyển đa sàn xuyên biên giới và rất chú trọng dùng AI có kỷ luật như Midi Coder, nên em thấy rất đúng định hướng Backend sản phẩm mà em muốn gắn bó lâu dài ạ."

#### A.2. "Vì sao em tìm công việc mới / rời TADALABS và TTVH?" `[inferred from JD]`
- **Rời TADALABS (03/2025 – 03/2026):** *"Dạ ở TADALABS em học được rất nhiều về nghiệp vụ POS/ERP và bán lẻ đa kênh. Khi đó em có cơ hội sang Thịnh Thế Vinh Hoa để trực tiếp tự thiết kế và xây trọn một hệ thống từ đầu bằng NestJS/PostgreSQL nên em chuyển qua để tăng độ sâu kỹ thuật ạ."* *(Không nhắc chuyện chậm lương, không nói xấu công ty cũ.)*
- **Rời TTVH (`[user-stated — xác nhận lại]`):** *"Dạ gần đây công ty thu hẹp nhân sự theo cơ cấu nên em đã hoàn tất bàn giao và có thể nhận việc ngay ạ. Quản lý trực tiếp của em là anh Trần Quang Tri (IT Manager) cũng nắm rõ và sẵn sàng làm người tham chiếu nếu bên mình cần xác nhận ạ."* *(Nói xong dừng, không giải thích dài dòng.)*

#### A.3. "Em biết gì về HEMIDI? Vì sao em chọn ứng tuyển vị trí Junior NodeJS ở đây?" `[inferred from JD]`
> "Dạ em có tìm hiểu thì HEMIDI phát triển từ nền tảng hơn 10 năm thực chiến TMĐT xuyên biên giới của HMD, theo triết lý *True Solutions – Real Growth*. Em đặc biệt ấn tượng hai điểm: một là sản phẩm **Selling Sync** giải trực tiếp bài toán đồng bộ đơn hàng, tồn kho, chuỗi cung ứng đa sàn (Amazon, Walmart, Shopify...), rất gần với mảng bán lẻ đa kênh em từng làm; hai là hướng tiếp cận AI bài bản qua **Midi Coder (Contract Coding)** thay vì dùng AI tùy tiện. Em muốn làm trong đội ngũ product giải bài toán thực tế và có tiêu chuẩn kỹ thuật rõ ràng như vậy ạ."

#### A.4. "Mức lương mong muốn của em là bao nhiêu?" `[inferred from JD]`
- **Nguyên tắc (`modes/_profile.md`):** Mục tiêu của bạn là **14–25 triệu Gross (ưu tiên T2–T6)**. JD HEMIDI ghi **13–15 triệu/tháng** (chưa rõ Gross/Net hay lịch T7). **Không tự hạ xuống 13 triệu.**
- **Câu trả lời đề xuất:**
  > "Dạ em thấy tin tuyển dụng bên mình ghi khung 13–15 triệu. Với kinh nghiệm đã tự dựng hệ thống Backend NestJS/PostgreSQL chạy thực tế và nắm sẵn nghiệp vụ bán lẻ, em kỳ vọng ở **mức trên của khung là khoảng 15 triệu** *(nếu họ hỏi Gross hay Net: ưu tiên hỏi ngược lại trước: 'Dạ khung 13–15 triệu bên mình đang tính Gross hay Net, và lịch làm việc là T2–T6 hay có T7 ạ?')*. Nếu là làm chuẩn T2–T6, em mong muốn 15 triệu Gross (hoặc tương đương Net) và quan trọng hơn là rõ lộ trình đánh giá lên Middle khi em làm tốt công việc ạ."

#### A.5. "Khi nào em đi làm được? Nhà ở Thủ Đức qua Gò Vấp có xa không? Có đang PV nơi khác không?" `[inferred from JD]`
- **Thời gian nhận việc:** *"Em có thể đi làm ngay sau khi chốt offer ạ."* (Nếu còn việc bàn giao thì nêu ngày cụ thể.)
- **Khoảng cách Thủ Đức → 483 Nguyễn Oanh:** *"Dạ em đi tuyến Phạm Văn Đồng sang Nguyễn Oanh rất thẳng và tiện, hoàn toàn đảm bảo giờ giấc ạ."* (Không than xa hay kẹt xe.)
- **Đang PV nơi khác không:** *"Dạ hiện em cũng đang trao đổi ở một vài bên vị trí Node.js/Fullstack, nhưng em ưu tiên công ty product có bài toán nghiệp vụ sâu như HEMIDI để gắn bó lâu dài ạ."*

---

### B. Audience: `hiring-manager` (Tech Lead / Engineering Manager — Scope, Ownership, AI)

#### B.1. "Kể về một hệ thống Backend Node.js em tự thiết kế và triển khai thực tế?" `[inferred from JD]`
- **Headline & Effect:** Ở TTVH, em tự thiết kế và code trọn bộ Backend **NestJS + PostgreSQL (Prisma)** cho hệ thống quản lý vòng đời **100+ hợp đồng** thuê mặt bằng, giúp kế toán xuất bút toán sang SAP B1 đúng kỳ và **không bị trùng lặp**.
- **Rationale (Lựa chọn kỹ thuật):** Vì dữ liệu tiền thuê không được phép sai hay ghi đè lịch sử, em dùng **Contract-first (DTO → OpenAPI → Orval)** để FE/BE không lệch kiểu; tách **Dry-run (chỉ đọc)** khỏi bước **chốt lưu (transaction)**; khóa kỳ đã xuất (403) và chống sửa đè bằng `SELECT ... FOR UPDATE` kết hợp kiểm tra `updatedAt` (trả `409`).
- **Operations (Chống xuất trùng 3 lớp):** (1) Validate đủ mã vendor/cửa hàng/thương hiệu SAP trước khi xuất; (2) Ghi `SapExportLog` và chuyển kỳ sang `PAID` trong cùng 1 Prisma transaction; (3) Khóa trạng thái kỳ đã xuất (403) và hiển thị lịch sử xuất theo kỳ.

#### B.2. "Bên anh làm việc tốc độ nhanh, không cầm tay chỉ việc nhiều. Em kể một lần em tự mày mò giải quyết bài toán thực tế?" `[inferred from JD]`
*(Đánh trúng văn hóa `hemidi.com` Careers — dùng câu chuyện đối soát iPOS–SAP!)*
- **Headline & Effect:** Ở TTVH, doanh thu hằng ngày từ **iPOS** đi qua **6 DB trung gian** mới về **SAP B1**; trước đó khi số liệu lệch hoặc chứng từ mua bán bị kẹt, kế toán phải tự dò rất mất thời gian. Em chủ động xây công cụ tự động đối soát bằng **n8n**, giúp kế toán tiết kiệm **1–2 giờ mỗi ngày** và phát hiện lỗi ngay trong ngày.
- **Rationale & Operations:** Em trực tiếp ngồi với kế toán để vẽ luồng dữ liệu qua từng chặng DB, rồi research và chọn n8n để lập lịch đối soát tự động (chạy kéo/đối soát theo lịch sáng–trưa và kiểm tra lại phần lỗi).
- **Reflection (Vá 🟡 debrief 09/11 — điểm ăn tiền!):** *"Nếu làm lại ở quy mô lớn hơn hoặc chuyển sang NestJS Background Job, em sẽ bổ sung ngay tham số `fromDate/toDate` để chạy bù (backfill) tự động và bắn cảnh báo kèm mã chứng từ về Slack/Telegram thay vì phải dò tay khi có ca ngoại lệ."*

#### B.3. "JD yêu cầu biết sử dụng công cụ AI hỗ trợ lập trình có trách nhiệm — em dùng AI thế nào?" `[inferred from JD]`
*(TRÚNG TIM ĐEN sản phẩm **Midi Coder — Contract Coding** của HEMIDI!)*
- **Headline:** Em dùng **Claude Code, Cursor, Gemini, Oh My Pi** hằng ngày để research và tăng tốc phát triển, nhưng luôn coi AI là công cụ thực thi dưới **kỷ luật 4 bước kiểm soát**, tuyệt đối không "vibe code" đẩy thẳng lên hệ thống.
- **4 chốt chặn cụ thể:**
  1. **Chốt hợp đồng & thiết kế trước (Contract-first):** Tự phân tích nghiệp vụ, schema DB, trạng thái đơn/tồn kho và edge case, chốt rõ DTO/API contract trước rồi mới chia nhỏ task cho AI sinh boilerplate/test.
  2. **Đọc kỹ từng dòng `git diff`:** Soi các lỗi AI hay tự chế như N+1 query, thiếu transaction/lock khi trừ tồn, bắt lỗi chung chung nuốt exception, hay dùng `FLOAT` cho tiền.
  3. **Kiểm chứng bắt buộc:** Chạy type-check, lint, test các nhánh lỗi (`4xx/5xx`, timeout, trùng dữ liệu) trên môi trường test trước khi tạo PR — không hiểu dòng code nào thì không merge dòng đó.
  4. **Bảo mật tuyệt đối:** **Không bao giờ dán API key, OAuth token của seller, bí mật `.env` hay dữ liệu khách hàng thật** vào prompt AI.

#### B.4. "CV em dùng Prisma, chưa ghi TypeORM và chưa thấy tích hợp hãng vận chuyển — em bắt nhịp thế nào?" `[inferred from JD]`
- **Headline:** Em nói thẳng phạm vi thật: production vừa rồi em dùng chính **Prisma** với PostgreSQL, chưa chạy **TypeORM** hay tích hợp trực tiếp API hãng vận chuyển ở production.
- **Cách bù & bắt nhịp nhanh:** Vì bản chất đều là **PostgreSQL (SQL, Index, Transaction, Locking, Migration)**, em đã đối chiếu sẵn cách làm tương đương giữa Prisma và TypeORM (`Entity/Decorator`, `QueryBuilder`, `QueryRunner` transaction, `synchronize: false`). Về vận chuyển, em đã hiểu phần đầu của chuỗi ở TADALABS (đơn hàng, tồn kho liên chi nhánh, đổi trả/hoàn tiền) nên việc nối thêm bước tạo vận đơn, lưu tracking và xử lý webhook trạng thái giao hàng từ 3PL sẽ bám nhịp rất nhanh trong tuần đầu ạ.

---

### C. Audience: `peer-tech` (Technical Deep-Dive — 6 Mảng Sống Còn Của JD HEMIDI)

#### C.1. NestJS, RESTful API & Clean Architecture `[inferred from JD]`
- **Vòng đời request NestJS (nhớ đúng thứ tự):**
  `Middleware` (log/CORS/parse) → **`Guard`** (JWT auth, RBAC phân quyền) → **`Interceptor` (before)** (log/timing) → **`Pipe`** (`ValidationPipe`, parse/transform DTO) → **`Controller / Service`** → **`Interceptor` (after)** (format response/che dữ liệu nhạy cảm) → **`ExceptionFilter`** (chuẩn hóa JSON lỗi & lọc secret khỏi log).
- **Dependency Injection (DI) & Module:** Class khai báo dependency trong `constructor`, NestJS IoC container khởi tạo và inject. Lợi ích: tách lỏng (loose coupling), dễ mock khi viết unit test, chia code gọn theo domain (`OrdersModule`, `InventoryModule`, `FulfillmentModule`, `ChannelSyncModule`).
- **Thiết kế RESTful API sạch:**
  - Resource là danh từ số nhiều (`/v1/orders`, `/v1/orders/:id/shipments`), dùng đúng method (`GET` đọc, `POST` tạo mới, `PATCH` sửa một phần, `PUT` thay thế toàn phần/idempotent, `DELETE` xóa).
  - Status code chuẩn: `200`, `201 Created`, `400 Bad Request` (sai định dạng), `401 Unauthorized` (chưa đăng nhập/token sai), `403 Forbidden` (đủ đăng nhập nhưng sai quyền/khóa kỳ), `404 Not Found`, `409 Conflict` (trùng mã/đụng version/hết tồn), `422 Unprocessable Entity` (lỗi rule nghiệp vụ), `429 Too Many Requests`, `500/502/503`.
  - **Đổi API v1 → v2 có sửa DB mà v1 vẫn chạy (🔴 Gap 04/11):** **Expand → Migrate → Contract**: (1) *Expand*: thêm cột mới (nullable hoặc default hằng số), tạo index bằng `CREATE INDEX CONCURRENTLY`, code mới ghi kép cả cũ lẫn mới; (2) *Migrate*: chạy batch backfill dữ liệu cũ theo cursor, chuyển dần client sang v2; (3) *Contract*: khi v1 hết traffic mới gỡ code cũ và `DROP` cột cũ.

#### C.2. PostgreSQL & TypeORM (Cầu nối từ Prisma — RẤT DỄ BỊ HỎI!) `[inferred from JD]`

| Khái niệm | Prisma (em đã làm) | TypeORM (HEMIDI dùng) | Điểm ăn tiền cần nói ra |
|---|---|---|---|
| Khai báo bảng | `schema.prisma` | Class `@Entity()`, `@Column()`, `@ManyToOne`, `@OneToMany` | Tắt **`synchronize: false`** trên staging/prod — tuyệt đối không để TypeORM tự sửa bảng! |
| Migration | `prisma migrate deploy` | `typeorm migration:generate` + `migration:run` | Luôn review file migration SQL sinh ra (nhất là `DROP COLUMN`, `NOT NULL` không default). |
| Query phức tạp | `findMany` / `$queryRaw` | `Repository` & `createQueryBuilder('order')` | **Bẫy kinh điển TypeORM:** Dùng `leftJoinAndSelect` với quan hệ 1–N mà dùng `.limit()/.offset()` sẽ sai số dòng → phải dùng **`.take()/.skip()`** (hoặc tách query ID trước). Tránh **N+1** bằng `relations`/join chọn cột cần thiết. |
| Transaction | `prisma.$transaction(async tx => ...)` | `dataSource.transaction(async manager => ...)` hoặc `QueryRunner` (`startTransaction`, `commitTransaction`, `rollbackTransaction`, `release`) | Luôn dùng `manager` bên trong callback (đừng dùng `this.repo` ngoài transaction kẻo chạy ngoài transaction!). Với `QueryRunner` luôn gọi `release()` trong `finally` tránh leak connection! |
| Khóa dòng (Lock) | `$queryRaw SELECT ... FOR UPDATE` | `.setLock('pessimistic_write')` (bắt buộc trong transaction) hoặc `@VersionColumn()` (optimistic lock) | Luôn khóa nhiều SKU theo thứ tự `ORDER BY sku_id ASC` để tránh **Deadlock**. |
| Kiểu tiền & Index | `Decimal` (`NUMERIC`) | `@Column('numeric', { precision: 18, scale: 2 })` | **Cấm dùng `FLOAT`/`DOUBLE`** cho tiền/phí ship (sai số nhị phân). Composite index theo quy tắc cột lọc `=` trước, cột khoảng (`created_at`) sau. Dùng `EXPLAIN` (không chạy `EXPLAIN ANALYZE` bừa trên PROD). |

- **Transaction & Isolation Level (PostgreSQL):** Mặc định là **`Read Committed`** (mỗi câu lệnh đọc snapshot mới nhất đã commit). Ngoài ra có **`Repeatable Read`** (snapshot đầu transaction — hợp báo cáo nhất quán) và **`Serializable`** (phát hiện xung đột toàn cục, hủy 1 bên để retry). (`Read Uncommitted` trong PG chạy y như `Read Committed`.)

#### C.3. Quy trình Đơn hàng – Tồn kho – Vận chuyển & Concurrency (LÕI SELLING SYNC — Vá 🔴 09/11!) `[inferred from JD]`

**1. Vòng đời đơn hàng (Order State Machine) & Tồn kho 3 lớp:**
- **Trạng thái đơn:** `PENDING` (mới đồng bộ từ sàn/tạo mới) → `CONFIRMED / PAID` (đã giữ tồn) → `PACKING` (kho đang đóng) → `SHIPPED` (đã bàn giao 3PL, có `tracking_number`) → `DELIVERED` (giao thành công). Các nhánh ngoại lệ: `CANCELLED` (hủy trước khi xuất kho → nhả `reserved`), `RETURNED / REFUNDED` (khách trả hàng → chờ kho kiểm hàng đạt mới cộng lại `on_hand`).
- **Tồn kho luôn tách 3 chỉ số (đừng lưu 1 cột `stock` duy nhất!):**
  - `on_hand`: Hàng thực tế đang nằm trong kho.
  - `reserved`: Hàng đang giữ cho các đơn đã xác nhận nhưng chưa xuất kho.
  - `available = on_hand - reserved`: Số lượng còn được phép bán / đẩy lên các sàn (Amazon, Shopify, Walmart...).
  - Khi **tạo/xác nhận đơn**: tăng `reserved` (`available` giảm). Khi **xuất kho (`SHIPPED`)**: giảm cả `on_hand` lẫn `reserved`. Khi **hủy đơn trước xuất**: giảm `reserved`. Mọi biến động đều ghi bảng **`inventory_ledger` (nhật ký xuất–nhập–tồn)** để đối soát, không chỉ `UPDATE` đè một con số!

**2. Câu kinh điển (🔴 Gap Minh Trí 09/11): "2 đơn (hoặc 10.000 người) cùng mua sản phẩm cuối cùng — chống bán âm kho (overselling) thế nào?"**
- **Headline:** Chống bán âm kho bằng **atomic update có điều kiện ở DB** (hoặc khóa bi quan), tuyệt đối không đọc tồn ra Node.js rồi `if (stock >= qty)` rồi mới `UPDATE` (sẽ bị race condition!), và **không dùng rate-limit để chặn người mua**.
- **2 mức xử lý:**
  - *Mức chuẩn (PostgreSQL):* Chạy trong transaction:
    ```sql
    UPDATE inventory
    SET reserved = reserved + $qty
    WHERE sku_id = $skuId AND warehouse_id = $whId AND (on_hand - reserved) >= $qty
    RETURNING *;
    ```
    Nếu `affectedRows === 0` → báo hết hàng ngay (trả `409 Conflict`). Nếu đơn có nhiều SKU → sắp xếp `sku_id ASC` trước khi khóa/trừ để **không bị Deadlock**. Có thêm `CHECK (on_hand >= 0 AND reserved >= 0 AND on_hand >= reserved)` làm chốt chặn ở DB.
  - *Mức tải cực lớn (flash sale / đồng bộ đa sàn tốc độ cao):* Giữ tồn bán trên **Redis bằng atomic `DECR` / Lua script** (chạy nguyên tử trong 1 bước, trả lỗi ngay nếu `< 0`), rồi đẩy vào **Queue (BullMQ)** để worker ghi đơn xuống PostgreSQL theo nhịp chịu tải của DB.
- **Mở rộng cho Selling Sync (đa sàn):** Khi 1 đơn phát sinh trên Amazon → trừ `available` ở trung tâm (OMS) → đẩy Background Job đồng bộ lại tồn mới sang Walmart/Shopify/eBay, kèm **safety stock (tồn đệm)** để tránh oversell trong độ trễ đồng bộ vài giây giữa các sàn!

**3. Vận chuyển (Fulfillment / 3PL):**
- Tách bảng `orders` và `shipments` (1 đơn có thể tách nhiều kiện/vận đơn — *split shipment*, hoặc giao thất bại phải tạo vận đơn mới).
- Gọi API đối tác vận chuyển tạo vận đơn phải truyền **`idempotency_key`** (ví dụ `order_id + attempt`) để nếu mạng timeout gọi lại không bị tạo 2 vận đơn tính 2 lần cước.
- Nhận Webhook cập nhật trạng thái từ 3PL: kiểm tra hợp lệ chuyển trạng thái (tránh webhook đến trễ ghi đè ngược `DELIVERED` thành `IN_TRANSIT` — dùng timestamp/thứ tự state!).

#### C.4. Background Job, Xử lý lỗi & Tích hợp API bên thứ ba (LÕI JD — Vá 🟡 09/11!) `[inferred from JD]`

**Câu hỏi dự kiến:** *"Hệ thống phải kéo đơn từ nhiều sàn, đồng bộ tồn kho, gọi API vận chuyển — em thiết kế Background Job và xử lý lỗi API bên thứ ba thế nào?"* `[inferred from JD]`

- **Headline & Effect:** Tách toàn bộ việc gọi API bên thứ ba và đồng bộ lô lớn ra **Background Job (Queue + Worker)** để API chính phản hồi nhanh, không bị treo khi đối tác chậm/sập, và kiểm soát chặt quota/rate limit của từng sàn.
- **5 nguyên tắc triển khai chuẩn (Node.js/NestJS + BullMQ/Redis + PostgreSQL):**
  1. **Không mất job (Outbox / Commit trước khi đẩy Queue):** Lưu bản ghi vào PostgreSQL (`status = PENDING_SYNC`) **commit xong** rồi mới đẩy `jobId` cố định vào Queue. Có cron quét bù các bản ghi treo `PENDING_SYNC` quá X phút (phòng trường hợp Redis sập đúng lúc push), worker claim nguyên tử bằng `FOR UPDATE SKIP LOCKED` hoặc `UPDATE ... WHERE status = 'PENDING_SYNC' RETURNING *`.
  2. **Phân loại lỗi để Retry thông minh (không retry mù!):**
     - *Lỗi tạm thời (`429 Rate Limit`, `500/502/503/504`, `ETIMEDOUT`/`ECONNRESET`):* Retry với **Exponential Backoff + Jitter** (giãn dần 2s → 4s → 8s + ngẫu nhiên tránh "thundering herd"); nếu có header `Retry-After` thì tôn trọng đúng thời gian đó.
     - *Lỗi cố định (`400 Bad Request`, `401/403` hết hạn token, `422` sai địa chỉ/SKU):* **Dừng retry ngay** (`UnrecoverableError`), đẩy sang **Dead Letter Queue (DLQ)** / đánh dấu `FAILED` kèm mã lỗi rõ ràng + gửi cảnh báo cho đội vận hành hoặc kích hoạt luồng refresh OAuth token (với `401`).
  3. **Timeout & Rate Limit & Circuit Breaker:** Mọi HTTP call ra ngoài bắt buộc có **timeout** (`AbortController` / axios timeout, VD 10–15s) để không treo worker mãi mãi; cấu hình concurrency/limiter theo từng shop/sàn (tránh vượt quota bị Amazon/Shopify khóa API); nếu đối tác lỗi liên tục thì bật circuit breaker / tạm dừng queue thay vì spam.
  4. **Idempotency & Webhook đối tác gọi về:**
     - Nhận Webhook: verify chữ ký **HMAC** bằng `crypto.timingSafeEqual` → kiểm tra `webhook_event_id` (`UNIQUE` trong DB) để chống sàn bắn trùng → lưu raw payload → **trả `200 OK` ngay** rồi đẩy Queue xử lý nền (nếu xử lý lâu quá timeout, sàn sẽ nghĩ lỗi và bắn lại liên tục!).
     - Thanh toán/tạo đơn bị timeout (✅ 09/11): dùng `idempotency_key` (`UNIQUE` DB) + trạng thái `PROCESSING` (request trùng đến khi request đầu chưa xong trả `409`/đang xử lý, xong rồi trả đúng kết quả cũ).
  5. **Batch Job lớn (Vá 🟡 09/11):** Không load 10.000–100.000 dòng một lần và **không tăng timeout lên 3–5 phút**. Dùng **cursor pagination (`WHERE id > lastId ORDER BY id ASC LIMIT 500`)**, lưu checkpoint để resume khi lỗi, hỗ trợ tham số `fromDate/toDate` để **backfill**, và dùng `INSERT ... ON CONFLICT DO UPDATE` (upsert) để chạy lại bao nhiêu lần vẫn đúng.

#### C.5. Bảo mật (Security Awareness) & Code sạch (JD yêu cầu trực tiếp!) `[inferred from JD]`

- **6 điểm bảo mật bắt buộc cho Backend SaaS / TMĐT (Selling Sync):**
  1. **JWT & Auth (Vá 🔴 VOIP24H 04/11!):**
     - Cấu trúc 3 phần `header.payload.signature` mã hóa `base64url` — **ai cũng giải mã đọc được payload**, nên cấm bỏ mật khẩu/secret/PII nhạy cảm vào payload.
     - `jwt.sign` = tạo & ký; **`jwt.verify` = kiểm tra chữ ký + `exp`/`nbf` (BẮT BUỘC dùng để xác thực)**; `jwt.decode` = chỉ đọc không kiểm (**cấm dùng cho auth**).
     - Lưu token an toàn: cookie `httpOnly + Secure + SameSite` (chống XSS đọc token) hoặc header Authorization với access token TTL ngắn (15 phút) + refresh token rotation lưu hash trong DB/Redis để có thể thu hồi (revoke) khi logout hoặc bị lộ.
  2. **Chống IDOR / Cách ly dữ liệu đa khách hàng (Multi-tenant):** Trong SaaS như Selling Sync có nhiều seller dùng chung DB — mọi query lấy/sửa đơn hàng hay tồn kho phải lọc bắt buộc theo `tenant_id` / `seller_id` lấy từ **JWT đã verify ở server**, không bao giờ tin `sellerId` client gửi trong body/params!
  3. **Chống SQL Injection & Mass Assignment:** Dùng parameterized query của TypeORM (`:id`, `{ id }`) — **cấm nối chuỗi** vào `.where(...)`; bật `ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true })` trong NestJS để cắt sạch field lạ client cố tình gửi lên (như tự gửi `role: 'ADMIN'` hoặc `status: 'PAID'`).
  4. **Bảo vệ Credential API bên thứ ba & Log:** OAuth token / API key kết nối Amazon/Shopify của khách hàng phải mã hóa khi lưu DB (AES-256-GCM / KMS); ExceptionFilter & logger bắt buộc redact `Authorization`, `apiKey`, `token`, `password`, SĐT/địa chỉ nhạy cảm; không trả stack trace ra cho client trên PROD.
  5. **Webhook & Rate Limit:** Verify HMAC webhook; gắn `@nestjs/throttler` chống brute-force login/spam API; cấu hình CORS chặt & Helmet headers.
- **Code sạch & dễ bảo trì:** Chia trách nhiệm rõ (`Controller` chỉ nhận/trả HTTP → `Service` chứa business logic → `Repository` thao tác DB), đặt tên biến/hàm theo ngôn ngữ nghiệp vụ, hàm ngắn dễ đọc (early return tránh `if` lồng nhiều tầng), custom domain exceptions + global `ExceptionFilter`, structured JSON log có `correlationId`/`orderId` để trace nhanh trên production.

#### C.6. 5 câu nền tảng Node.js bắt buộc vá từ `question-bank.md` (🔴 04/11 & 09/11)

| # | Chủ đề (`question-bank.md`) | Đáp án miệng 25–30 giây (phải thuộc nằm lòng!) |
|---|---|---|
| **1** | **Node.js Event Loop** *(🔴 04/11)* | JS chạy 1 luồng chính nhưng non-blocking: I/O mạng giao hệ điều hành (`epoll`/`kqueue`), I/O file/DNS/crypto giao **libuv thread pool** (mặc định 4 thread). Callback chạy theo vòng các pha chính: **`timers`** (`setTimeout/setInterval`) → **`poll`** (I/O) → **`check`** (`setImmediate`) → **`close`**. Xen giữa mỗi pha, Node chạy sạch **microtask queue**: **`process.nextTick` chạy trước, rồi mới tới `Promise.then`**. |
| **2** | **Node.js hợp / không hợp tác vụ gì?** *(🟡 09/11 — từng khựng chữ "tác vụ"!)* | **Rất hợp I/O-bound** nhiều kết nối đồng thời: REST API, gọi API/Webhook đối tác, Socket.IO realtime, điều phối queue BullMQ. **Không hợp CPU-bound nặng** (nén video/ảnh, xử lý ML, tính toán vòng lặp khổng lồ) vì sẽ **block Event Loop** làm treo toàn bộ request khác → phải tách sang `worker_threads`, BullMQ worker riêng hoặc service Python/Go. |
| **3** | **Xử lý file CSV/Excel 1 triệu dòng (hàng trăm MB)** *(🔴 09/11 — rất hay gặp khi import đơn/SKU!)* | Cấm `fs.readFileSync` hay nạp hết vào RAM (tràn V8 Heap). Dùng **`stream.pipeline`** (hoặc `for await`) đọc từng dòng qua `fs.createReadStream` + parser stream, gom thành từng lô **500–1.000 dòng** rồi **bulk insert/upsert** vào PostgreSQL. Nhờ cơ chế **backpressure** của Stream, khi DB ghi chậm luồng đọc tự dừng chờ → RAM giữ ổn định chỉ vài chục MB. File lớn luôn đẩy qua **Background Job** rồi báo xong cho user. |
| **4** | **Phát hiện & xử lý Memory Leak trong Node.js** *(🔴 04/11)* | Dấu hiệu: RAM (RSS/Heap) tăng đều theo thời gian và không hạ sau GC. Nguyên nhân hay gặp: cache/`Map` tăng vô hạn (không có TTL/LRU), quên gỡ event listener, quên `clearInterval`, quên `queryRunner.release()` trong TypeORM, closure giữ object lớn. Cách tìm: theo dõi metric ở PROD, tái hiện trên **staging/local** với `node --inspect` chụp **3 heap snapshot** (trước–giữa–sau) rồi so sánh *Comparison / Retainers* (hoặc dùng `--heap-prof`). Không chụp heap snapshot bừa trên PROD vì gây đứng server/OOM. |
| **5** | **Cancel Request & Timeout (`AbortController`)** *(🔴 04/11)* | Tạo `const controller = new AbortController()`, truyền `controller.signal` vào `fetch`/`axios` (ở Backend có thể dùng **`AbortSignal.timeout(10000)`** để tự hủy request gọi API đối tác nếu quá 10 giây; ở Frontend cleanup trong `useEffect`, TanStack Query truyền sẵn `signal`). Bắt lỗi và bỏ qua `AbortError`/`CanceledError`. Ở phía server nếu muốn dừng tác vụ nặng khi client ngắt kết nối thì lắng nghe sự kiện `req.on('close', ...)`. |

---

### D. Audience: `panel-mixed` (Nếu HR và Tech Lead ngồi chung)

- **Công thức 2 tầng:** Mở đầu 1 câu nói **tác động nghiệp vụ/số liệu** (HR & Manager gật đầu) → 2–3 câu tiếp đi vào **cơ chế kỹ thuật cụ thể** (Tech Lead đánh giá độ sâu).
- **Xoay vòng 3 câu chuyện chính để không lặp lại 1 ví dụ cho mọi câu:**
  1. *Backend NestJS + PostgreSQL + Contract-first + Transaction:* **Hệ thống QLHD 100+ hợp đồng xuất SAP B1 (TTVH)**.
  2. *Background Job / Đối soát tự động / Chủ động tự làm:* **Công cụ giám sát iPOS → 6 DB → SAP B1 bằng n8n (TTVH)**.
  3. *Nghiệp vụ đơn hàng, tồn kho liên chi nhánh, đổi trả, đa sàn:* **POS & OmniChat 5 sàn (TADALABS)**.

---

## Bước 5 — Story Bank Mapping

*(Hiện chưa có file `interview-prep/story-bank.md`; các câu chuyện dưới đây được ánh xạ trực tiếp từ `cv.md` và các chi tiết đã xác minh.)*

| # | Audience | Chủ đề / câu hỏi dễ gặp | Câu chuyện nguồn từ `cv.md` | Fit | Gap / Gợi ý chuẩn bị |
|---|---|---|---|---|---|
| 1 | `recruiter-screen` | Giới thiệu & lý do chọn HEMIDI | Tổng hợp TADALABS (POS/OmniChat) + TTVH (QLHD NestJS/PG + n8n) | **strong** | Xác nhận lại mốc nghỉ TTVH so với dòng `04/2026 - Hiện tại` trên CV đã nộp |
| 2 | `hiring-manager` | Tự chủ thiết kế & hoàn thiện hệ thống end-to-end | Hệ thống QLHD 100+ hợp đồng xuất SAP B1 (TTVH) | **strong** | Nhấn mạnh kết quả kế toán xuất đúng kỳ không trùng trước rồi mới vào kỹ thuật |
| 3 | `hiring-manager` | Chủ động giải quyết vấn đề, không cần cầm tay chỉ việc | Công cụ đối soát iPOS → 6 DB → SAP B1 bằng n8n, tiết kiệm 1–2h/ngày (TTVH) | **strong** | Bổ sung phần Reflection: backfill theo tham số ngày + cảnh báo tự động |
| 4 | `hiring-manager` | Dùng AI hỗ trợ lập trình có trách nhiệm | Claude Code, Cursor, Gemini, Oh My Pi + Contract-first (OpenAPI/Orval) | **strong** | Chuẩn bị 1 ví dụ thật về 1 lỗi/edge-case AI sinh thiếu mà bạn tự phát hiện khi review `git diff` |
| 5 | `peer-tech` | Nghiệp vụ đơn hàng, tồn kho, đa kênh bán lẻ | POS (nhiều hóa đơn, tồn kho chi nhánh, khuyến mãi 3 tầng, VietQR, đổi trả) + OmniChat 5 sàn (TADALABS) | **partial** | Tách rõ phần FE vs API Python đã làm; nối sang thiết kế OMS/WMS + vận chuyển 3PL |
| 6 | `peer-tech` | Xử lý sự cố / debug lỗi API bên thứ ba hoặc production | Chưa có ví dụ sự cố chi tiết trong `cv.md` | **none** | **Cần chuẩn bị 1 STAR+R 60 giây:** Chọn 1 lỗi thật bạn từng điều tra log và xử lý dứt điểm (ví dụ lỗi lệch dữ liệu đối soát iPOS–SAP hoặc bug tính sai khuyến mãi/hóa đơn ở POS) |

---

## Bước 6 — Technical Prep Checklist (10 mục ưu tiên trước 10:00 sáng mai)

- [ ] **1. Thuộc nằm lòng 2 bài toán bán lẻ/OMS cốt lõi:** Tồn kho 3 lớp (`on_hand / reserved / available`), chống bán âm kho bằng atomic SQL `UPDATE ... WHERE` (và Redis `DECR`/Lua cho tải lớn) + vòng đời đơn hàng/hoàn trả — *vì:* lõi Selling Sync & từng 🔴 ở Minh Trí 09/11.
- [ ] **2. Thuộc 5 nguyên tắc Background Job & Tích hợp API đối tác:** Commit DB trước khi push Queue (Outbox), retry Exponential Backoff cho `429/5xx` vs `UnrecoverableError` cho `4xx`, timeout (`AbortSignal.timeout`), Webhook HMAC + `idempotency_key`, batch cursor pagination + backfill — *vì:* JD yêu cầu trực tiếp & từng 🟡 ở 09/11.
- [ ] **3. Ôn chuyển đổi Prisma → TypeORM:** `@Entity`, `QueryBuilder`, `synchronize: false`, Migration, `dataSource.transaction` / `QueryRunner` (`release()` trong `finally`), `pessimistic_write`, bẫy N+1 & `take/skip` với `leftJoinAndSelect` — *vì:* JD yêu cầu TypeORM trong khi CV chỉ có Prisma.
- [ ] **4. Vá dứt điểm JWT (`jsonwebtoken`) & Bảo mật Backend:** `sign` vs `verify` vs `decode`, `httpOnly` cookie + refresh rotation, chống IDOR multi-tenant (`tenant_id` từ JWT), SQL Injection (parameterized query), `ValidationPipe` (`whitelist`), mã hóa token đối tác & redact log — *vì:* JD yêu cầu ý thức bảo mật & JWT là 🔴 gap 04/11.
- [ ] **5. Vá dứt điểm Node.js Event Loop & Node.js workload (I/O-bound vs CPU-bound):** `timers → poll → check`, `process.nextTick` trước `Promise`, libuv thread pool, `worker_threads` — *vì:* 🔴 gap 04/11 & 🟡 gap 09/11, câu bắt buộc cho mọi vòng Node.js.
- [ ] **6. Vá dứt điểm Stream xử lý file 1 triệu dòng & Memory Leak & Cancel Request & API v1→v2:** `stream.pipeline` + bulk insert 1.000 dòng + backpressure; 3 heap snapshot trên staging; `AbortController`; Expand–Migrate–Contract — *vì:* 4 🔴 gap còn lại trong `question-bank.md`.
- [ ] **7. Ôn vòng đời request NestJS & RESTful API chuẩn:** `Middleware → Guard → Interceptor → Pipe → Controller → ExceptionFilter`, DI, status code `401/403/409/422/429`.
- [ ] **8. Luyện nói thành tiếng (bấm giờ) 4 câu mở màn:** Giới thiệu 60s, Dự án QLHD 90s, Câu chuyện đối soát n8n + Reflection 60s, Dùng AI có trách nhiệm (4 chốt chặn, gắn tư duy Contract Coding) 40s.
- [ ] **9. Chuẩn bị 1 câu chuyện thật (60s) về debug sự cố production** + kiểm lại đúng phạm vi thật của `Redis, MongoDB, SQL Server, SSO` trên CV đã gửi.
- [ ] **10. Chuẩn bị hậu cần tối nay:** In 2 bản `output/cv-ngo-quoc-dat-hemidi-2026-11-23.pdf`, sạc điện thoại, kiểm tra tuyến đường tới **483 Nguyễn Oanh, Gò Vấp**, ngủ trước **23:00**.

---

## Bước 7 — Company Signals (theo từng Audience)

### Với HR / Recruiter (`recruiter-screen`)
- **Nên chủ động đưa ra:** Sự chuẩn bị kỹ về HEMIDI (**Selling Sync**, xuất thân HMD 10+ năm TMĐT xuyên biên giới), tính sẵn sàng nhận việc, mong muốn gắn bó lâu dài lên Middle Backend/Fullstack.
- **Không nên nói:** Không tự hạ sàn xuống 13M trước khi hỏi rõ Gross/Net và lịch T7; không nói xấu hay kể chuyện chậm lương ở TADALABS; không than xa từ Thủ Đức sang Gò Vấp.
- **Từ khóa nên dùng tự nhiên:** *Selling Sync*, *TMĐT xuyên biên giới (cross-border)*, *đồng bộ đa sàn*, *True Solutions – Real Growth*, *chủ động*, *code sạch dễ bàn giao*.

### Với Hiring Manager / Tech Lead (`hiring-manager` & `peer-tech`)
- **Dẫn đầu bằng:** Tư duy sở hữu trọn bài toán (lấy yêu cầu → thiết kế DB/API → xử lý edge case → vận hành ổn định) và tinh thần **Contract-first / AI có kỷ luật** (rất hợp Midi Coder).
- **Tránh:** Chém gió phần chưa làm production (`TypeORM`, `BullMQ`, `3PL API`); im lặng khi gặp thuật ngữ mơ hồ; nói *"lỗi thì sửa tay"*, *"tăng timeout"*, *"rate limit chặn người mua"*, hoặc *"em để AI code hết"*.
- **Câu hỏi ngược sắc bén (chọn 3–4 câu cuối buổi):**
  1. *(Sản phẩm & phạm vi):* **"Vị trí Junior NodeJS này sẽ tham gia trực tiếp vào mảng Selling Sync (đồng bộ đơn hàng/tồn kho/vận chuyển đa sàn) hay một sản phẩm khác của HEMIDI ạ?"**
  2. *(Thách thức kỹ thuật thật):* **"Trong hệ thống đồng bộ với các sàn hoặc đối tác vận chuyển hiện tại, bài toán khó nhất mà team Backend đang tập trung giải quyết (ví dụ rate limit, đồng bộ tồn kho realtime hay độ ổn định background job) là gì ạ?"**
  3. *(Quy trình & kỳ vọng 2 tháng đầu):* **"Team Backend mình hiện có mấy người, quy trình review code/PR và ứng dụng AI trong team đang vận hành thế nào, và trong 2 tháng thử việc anh kỳ vọng một bạn Junior đạt được cột mốc nào ạ?"**
  4. *(Chế độ & vòng sau — hỏi HR/cuối buổi):* **"Cho em hỏi rõ hơn lịch làm việc bên mình là T2–T6 hay có T7, khung lương 13–15 triệu là Gross hay Net, mức thử việc thế nào và sau buổi hôm nay còn vòng nào nữa không ạ?"**

---

## Lộ trình ôn tập theo khung giờ (Từ 14:30 hôm nay 25/11 → 10:00 sáng mai 26/11)

*(Tổng thời gian còn lại: ~19,5 giờ — chia thành **5,5 giờ ôn tập trung hôm nay** + ngủ đủ giấc + **30 phút ôn nhanh sáng mai**, **dừng học ít nhất 90 phút trước giờ PV**.)*

### Chiều Thứ Tư 25/11 (15:00 – 18:00 — 3 giờ)
- **15:00 – 15:15 (15 phút) | Logistics & Xác nhận:**
  - Mở xem nhanh 2 trang `sellingsync.com` và `midicoder.com` (đọc trang chủ để nhớ đúng tên sản phẩm và thuật ngữ).
  - Nếu HR chưa nói rõ có làm bài test trên máy không, nhắn nhẹ Zalo `0937 538 997` xác nhận lịch 10h00 mai và hỏi xem có cần mang laptop không.
  - Rà lại 5 dòng trong **Bảng kiểm tra CV đã gửi**.
- **15:15 – 16:00 (45 phút) | Block 1 — Khóa Narrative & Câu trả lời HR/HM:**
  - Luyện nói thành tiếng (bấm giờ, không đọc): Giới thiệu (60s), Lý do nghỉ 2 công ty (30s), Vì sao chọn HEMIDI (30s), Dự án QLHD (90s), Đối soát n8n + Reflection (60s), Dùng AI có trách nhiệm 4 chốt chặn (40s).
  - Tự chọn trước 1 câu chuyện thật (60s) về lần từng debug/xử lý lỗi production.
- **16:00 – 16:15 (15 phút):** Nghỉ giải lao, đứng dậy đi lại.
- **16:15 – 17:15 (60 phút) | Block 2 — Trọng tâm #1 (🔴 Gap + Lõi JD): Đơn hàng – Tồn kho – Vận chuyển & Background Job / API đối tác:**
  - Tự vẽ ra giấy sơ đồ: Vòng đời đơn hàng → Tồn kho 3 lớp (`on_hand / reserved / available`) → SQL atomic `UPDATE ... WHERE` chống bán âm kho → Outbox + Queue (BullMQ) → Retry `429/5xx` vs `UnrecoverableError` `4xx` → Webhook HMAC + `idempotency_key`.
  - Che đáp án phần C.3 & C.4 rồi tự giảng lại thành lời như đang trả lời Tech Lead.
- **17:15 – 18:00 (45 phút) | Block 3 — Trọng tâm #2 (Gap JD): TypeORM + PostgreSQL:**
  - Ôn kỹ bảng Prisma ↔ TypeORM ở mục C.2 (`@Entity`, `QueryBuilder`, `synchronize: false`, Migration, `QueryRunner` + `release()`, `pessimistic_write`, bẫy `leftJoinAndSelect` + `take/skip`, `NUMERIC`, `Read Committed`).

### Tối Thứ Tư 25/11 (19:30 – 22:00 — 2,5 giờ)
- **19:30 – 20:30 (60 phút) | Block 4 — Vá dứt điểm 100% lỗ hổng 🔴 `question-bank.md` + Bảo mật Backend:**
  - Tự trả lời không nhìn giấy 6 chủ đề bắt buộc: (1) **JWT (`jsonwebtoken`)** + Bảo mật SaaS (IDOR `tenant_id`, SQL Injection, `ValidationPipe`), (2) **Node.js Event Loop**, (3) **Node.js I/O-bound vs CPU-bound**, (4) **Stream đọc file 1 triệu dòng + backpressure**, (5) **Memory Leak**, (6) **Cancel Request (`AbortController`) & API v1→v2 (`Expand–Migrate–Contract`)** + **NestJS Request Lifecycle**.
- **20:30 – 20:45 (15 phút):** Nghỉ ngắn.
- **20:45 – 21:30 (45 phút) | Block 5 — Phỏng vấn thử (Mock Interview):**
  - Chạy `/career-ops interview/practice` (8–10 câu sát vai Tech Lead + HR HEMIDI, trả lời ngắn gọn, luyện phản xạ hỏi lại trong 5 giây khi câu hỏi chưa rõ).
- **21:30 – 22:00 (30 phút) | Chuẩn bị đồ đi PV & Đóng sách:**
  - In/chuẩn bị sẵn 2 bản CV PDF (`output/cv-ngo-quoc-dat-hemidi-2026-11-23.pdf`), sổ + bút, xem bản đồ **483 Nguyễn Oanh, Gò Vấp**.
  - **22:00 dừng học, ngủ trước 23:00** để sáng mai đầu óc tỉnh táo (càng thức khuya nhồi càng dễ quên câu nền tảng như lần 04/11!).

### Sáng Thứ Năm 26/11 (Ngày phỏng vấn)
- **08:00 – 08:30 (30 phút) | Block 6 — Ôn nhẹ cuối cùng:**
  - Chỉ đọc đúng **Tờ 1 trang** ở đầu file này + 3 câu hỏi ngược. **Tuyệt đối dừng học từ 08:30** (90 phút trước giờ PV) để đầu óc thoáng.
- **09:00:** Xuất phát đi **483 Nguyễn Oanh, Phường Gò Vấp** (dư thời gian kẹt xe, tới nơi tầm 09:40–09:45, uống nước, hít thở sâu, tắt chuông điện thoại).
- **10:00:** Vào phỏng vấn — giữ nhịp nói chậm, rõ, **mở bằng kết quả rồi mới xuống kỹ thuật**.
- **Sau khi phỏng vấn xong:** Ghi chú ngay lại các câu bị hỏi trong vòng 15 phút đầu (khi còn nhớ nguyên văn) rồi chạy `/career-ops interview/debrief` để cập nhật `question-bank.md` (cực có ích luôn cho buổi **MTC Group chiều Thứ Sáu 27/11**!).
