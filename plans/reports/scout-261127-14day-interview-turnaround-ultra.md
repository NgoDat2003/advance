# Scout & Kongming 14-Day Interview Turnaround Report (`--ultra --advice`)

- **Ngày thực hiện:** `2026-11-27`
- **Chế độ thực thi:** `/ak:scout --ultra --advice`
- **Ghi chú tầng model (Runtime Disclosure):** Lượt chạy `--ultra` thực thi theo cơ chế best-of-5 cùng tầng model mạnh nhất hiện hành (5 mẫu độc lập + chấm điểm theo rubric, không phải kiểm chứng bất đối xứng khác họ model), và `--advice` chạy `kongming` trên cùng model phiên do host không ghim riêng Fable/Astra.

---

## 1. Bản Đồ Hiện Trạng Đã Kiểm Chứng (Validated Scout Union — 4 Bề Mặt)

### A. `D:\study\advance-be` (+ `omnipos-finledger-hub`)
- **Git & Live-Teacher:** Nhánh `main` dừng commit từ `2026-11-04` (`b21919e`); trạng thái `.teacher/state.local.json` đóng băng từ `2026-11-11T11:05:33Z` (`level: 2, currentRung: 0` — 16 ngày không bật `/thay`).
- **Tài liệu & Ngân hàng câu hỏi:**
  - `README.md`, `TONG_QUAN_KHOA_HOC_ADVANCED_BACKEND.md`: Quản lý 3 khóa (Advanced Backend 15 bài có nội dung, Khóa 3 System Design 10 bài, Khóa 4 Kafka 13 bài) + thư mục untracked `Tài Liệu/devops/` (thêm `22/11`, chưa học).
  - `summaries/`: Mới có `3/15` bài (`01-rest-api-design.md`, `04-codebase-structure.md`, `05-networking.md`). Thiếu cheat sheet cho SQL/Index, Transaction, Locking, Security, Redis, Integration.
  - `interview-bank/` (`README.md`, `vi/{nodejs,nestjs,react,nextjs}.md`): 200 câu (50 câu/stack), nhưng `interview-bank/README.md:48-49` xác nhận **chưa có bộ `.md` riêng cho PostgreSQL/SQL, Prisma và TypeScript**.
  - `plans/reports/`: Có 33 file báo cáo/kế hoạch; riêng ngày `2026-11-22` sinh **6 file HTML `--ultra`** về lộ trình 6 tuần & DevOps (`brainstorm-261122-action-now-ultra.html`...) nhưng **0 dòng code lab nào được sửa sau ngày 22/11** (cảnh báo *"Report-Hell"*).
- **Kiểm toán thực tế thư mục `labs/` (Tự gõ vs Bỏ trống):**
  - **ĐÃ TỰ GÕ HOÀN THÀNH:**
    - `labs/lesson-04-codebase-structure/` (`domain/money.vo.ts`, `domain/flight.aggregate.ts`, `app/book-flight.use-case.ts`): Đạt đã tự gõ đủ `3/3` khối `TODO(Đạt)` (`11/11`).
    - `labs/lesson-06-redis/my-solution.mjs`: Đạt đã hoàn thành khung Nấc 2 (`SET NX PX` + Lua `DEL` trong `finally`, pass `5/5` test `hw-check.sh` ngày `10/11`, điểm vấn đáp Level 3 đạt `66/100`), **nhưng dòng 47 vẫn còn nguyên lỗi gõ thừa dấu `}`** (`` `A34_S012C} ${token}` ``) suốt 17 ngày qua.
    - `omnipos-finledger-hub` (`HEAD 859c913`, đóng băng từ `02/11`): Đã điền xong M1 (`wallets.service.ts` `ORDER BY id ASC FOR UPDATE` + `vouchers.service.ts` `FOR UPDATE SKIP LOCKED` + `bai07-ddl.sql`, còn giữ tên biến khung `__B__`, `__D__`). Có sẵn mẫu `@nestjs/passport` Cookie `JwtStrategy` + `OriginCheckGuard`.
  - **CHƯA GÕ / CÒN NGUYÊN `'???'` HOẶC `TODO`:**
    - `labs/lesson-03-index/homework-theories.mine.mjs`: `0%` (`T1..T3` còn nguyên `'???'`).
    - `labs/lesson-05-networking/` (`subnet-calc.ts`, `gw-router.ts`, `nginx/nginx.conf`): `0/3` khối `TODO(Đạt)` *(lưu ý: `brainstorm-261122-action-now-ultra.html` ghi nhầm `AB5` đã xong 100%)*.
    - `labs/lesson-12-transaction/homework-predictions.mine.mjs`: `0/24` ô (`'???'`).
    - `labs/lesson-14-locking/homework-booking.mine.mjs` & `homework-predictions.mine.mjs`: `0%` (`'???'`).
    - `labs/k2-lesson-04-caching/hw/token-bucket.lua`: `0/8` ô (`__1__`..`__8__`).

### B. Hai kho NestJS bị tách đôi: `D:\study\nest` (Đóng băng) vs `D:\study\hoc\nest` (Nhánh chính)
1. **`D:\study\nest` (Đóng băng ở commit `0afdec8` ngày `2026-11-13`):**
   - Còn nguyên **5 lỗi nền tảng Ch3** chưa sửa: `src/main.ts` thiếu `ValidationPipe` (DTO decorator vô tác dụng); `src/controller/auth.controller.ts:20-22` gắn `AccessTokenGuard` lên `/auth/refresh`; `access-token.guard.ts` trả `false` (`403` thay vì `401`); `auth.service.ts:23` ném `401` thay vì `409` khi trùng email và không lưu `Device`/`RefreshToken`; `src/shared/helpers.ts` không check mã `P2002`/`P2025`; kèm file rác `src/Untitled-1.md` (1.276 dòng).
   - Chứa báo cáo `plans/reports/advise-261119-lo-trinh-on-260-cau-7-ngay.md` (`19/11`).
2. **`D:\study\hoc\nest` (Nhánh phát triển thật đến `a47d393` ngày `19/11` + code BullMQ chưa commit + HTML 278 câu ngày `26/11`):**
   - **Đã hoàn thiện & có test:** `src/routes/auth/` theo Clean/DDD (`register`, `login`, `logout`, `refresh-token` xoay vòng trong `$transaction`), Zod pipe/serializer, global `AuthenticationGuard` (`Bearer`/`ApiKey`/`None`, `AND`/`OR`), **42/42 unit + E2E tests pass** (`test/auth.e2e-spec.ts`, `test/unit/ch6-auth-shared.spec.ts`).
   - **Đã có code showcase (phần lớn AI sinh, Đạt dán & chạy stress script):**
     - `src/routes/products/`: Chỉ có 2 API đọc (`GET /products/:id` Two-Tier String+Hash + Singleflight + XFetch + Null Cache; `GET /products/trending` Redis ZSET + `RENAME` + `MGET`). Chưa có CRUD ghi hay Cache Invalidation.
     - `src/routes/orders/`: Có `POST /orders/checkout` (`sort skuId ASC` chống deadlock `40P01` + `$queryRaw UPDATE "SKU" ... WHERE stock >= qty RETURNING` + post-commit Redis Lua sync) và **3 file BullMQ Trạm 5 Case 1 chưa commit** (`order-queue.port.ts`, `bullmq-order.queue.ts`, `order-cancel.processor.ts` tự hủy đơn sau 10s).
   - **Các lỗ hổng kỹ thuật & độ dở dang cụ thể trong `D:\study\hoc\nest`:**
     1. **Không có thư mục `prisma/migrations/`** ở cả 2 repo (chỉ dùng `db push`) → nguyên nhân trực tiếp khiến Đạt không tả được file SQL migration ở buổi PV HEMIDI `26/11`.
     2. `prisma/schema.prisma`: `User.email` (`#L40`) thiếu `@unique`; các cột tiền (`basePrice`, `price`, `skuPrice`) đang dùng `Float`; `SKU.stock` thiếu `CHECK (stock >= 0)`; đang có thay đổi chưa commit `@@index([orderId])` trên `ProductSKUSnapshot`.
     3. `src/shared/guards/permission.guard.ts:27-46`: (a) lỗi thứ tự `if (!user) throw UnauthorizedException` nằm **trước** `authTypeValue?.authTypes?.includes(AuthType.ApiKey)` khiến route chỉ dùng `ApiKey` luôn văng `401`; (b) hardcode `user.roleId === 1`; (c) query DB `role.findUnique` ở **mọi request** (chưa cache Redis, chưa lọc `deletedAt: null, isActive: true`); (d) so khớp `routePath.endsWith(p.path)` dễ dính trùng hậu tố.
     4. `src/routes/auth/app/logout.use-case.ts:15-30`: Thu hồi bất kỳ `refreshToken` nào truyền vào body mà không kiểm tra `payload.userId === activeUser.userId`, chưa có API đăng xuất mọi thiết bị.
     5. `src/routes/orders/app/checkout.use-case.ts:27-32`: Đang có đúng cảnh báo `[Dual-Write Alert]` khi DB đã commit nhưng đẩy job BullMQ có thể lỗi (chưa có bảng `OutboxEvent` / Sweeper), chưa có `PaymentModule` / Webhook (mọi đơn đều tự hủy sau 10s), `checkout.dto.ts:15` chưa gộp/chặn trùng `skuId` trong mảng `items`, `prisma-order.repository.ts:2` thừa `import { omit } from "zod/mini"`, **0 test tự động** cho `orders` & `products`.
     6. `src/shared/services/prisma.service.ts`: Thiếu `OnModuleDestroy` (`$disconnect()`); `stress-cache.js:25` check nhầm `'REDIS_CACHE'` thay vì `'REDIS_TWO_TIER_CACHE'`.
   - **Kho ôn tập hiện hành:** `D:\study\hoc\nest\plans\reports\phong-on-phong-van-fullstack-260-cau.html` (cập nhật `2026-11-26 12:39`, nâng lên **278 câu** = `18 câu PV HEMIDI` + `200 câu Tech` + `60 câu Ứng dụng/System Design`, chế độ Trọng tâm = `162 câu`).

### C. Lịch Sử Phiên Làm Việc & 3 Buổi Phỏng Vấn Thật Tháng 11/2026
- **Chuỗi phiên AI (`Claude`, `OMP`, `Antigravity`):**
  - `13–19/11` (`91037f89`): Đạt tự làm Ch4–Ch6 khá tốt, nhưng từ ngày `18–19/11` khi sang phần khó (Cache Two-Tier, XFetch, ZSET, BullMQ) lại chuyển sang copy-paste code AI (*"tôi copy vô rồi nhưng chưa hiểu mô tê gì lắm"*, *"code t copy vô thôi chả hiểu mô tê gì luôn"*).
  - `20/11` (`9006be67 #360`): Dừng code hoàn toàn (*"chắc ko cần code đâu chắc h học 260 câu pv luyện dần dần thôi"*).
  - `21–27/11`: Không viết thêm dòng code ứng dụng nào; tản lực sang sinh 6 báo cáo DevOps (`22/11`), nghiên cứu plugin/tool (`google-one-tools`, `agy-powertools`, sửa cron quét FB Groups).
- **Đối chiếu 3 buổi phỏng vấn thật (`D:\study\career-ops\interview-prep\question-bank.md`):**
  1. **VOIP24H (`04/11`, rớt `09/11`):** Quên/bí 5 câu nền: `JWT`, `Node Event Loop`, `API v1→v2 tương thích ngược DB`, `Memory Leak`, `Cancel Request (AbortController)`.
  2. **Minh Trí Consulting (`09/11`, rớt `19/11`):** Mạnh nghiệp vụ `iPOS → SAP` & `Idempotency Key`; yếu câu `Flash sale món hàng cuối` (đề xuất rate limit 50 người), `Xử lý file 1 triệu dòng` và khựng câu tích hợp bên thứ 3.
  3. **HEMIDI (`26/11` hôm qua — băng ghi âm 40p38s tại `hemidi-junior-nodejs-developer-onsite-2026-11-26.md`):**
     - **3 điểm sáng rất mạnh (`🟢`):** Chu kỳ thanh toán & khóa kỳ hợp đồng (`hmd-16`), luồng đối soát `n8n` 8h sáng (`hmd-17`), và 3 lớp chống trùng xuất bút toán SAP B1 (`hmd-18`).
     - **8 điểm liệt mất điểm nặng (`🔴`):** (1) Không nhớ cấu trúc file SQL Migration vì bảo do AI gen (`hmd-1`); (2) Không biết khác biệt WebSocket vs SSE (`hmd-2`); (3) Lẫn lộn token Azure OAuth2/OIDC với refresh token nội bộ (`hmd-3`); (4) Quên sạch CSRF & XSS (`hmd-4`); (5) Sập bẫy *"JWT có mã hóa không?" -> "Có anh"* (`hmd-5`); (6) Không biết Outbox & Saga dù code repo có `[Dual-Write Alert]` (`hmd-6`); (7) Nói ngược 180° `INNER JOIN` vs `OUTER JOIN` (`hmd-7`); (8) Giải thích sai bản chất `NULL = NULL` (`hmd-8`).
     - **Lỗi tự hủy ngôn từ (`🟠`):** Khựng ở `BEGIN/COMMIT/ROLLBACK`, nói *"nhờ anh lead gửi log"*, kể chuyện bị quét ban tài khoản khi dùng `OMP/Anti`, và thiếu tự tin về `TOEIC 475` / viết spec.

---

## 2. Chẩn Đoán Cốt Lõi Của Kongming (`--advice`)

1. **Nghịch lý "Vỏ Senior do AI dựng — Sàn Junior bị thủng":**
   Code trong `hoc/nest` có XFetch, Singleflight, Lua ZSET, DDD, khiến người phỏng vấn kỳ vọng cao và lập tức đào xuống nền tảng gốc (`JOIN`, `NULL`, `Migration`, `JWT`, `XSS/CSRF`, `Outbox`). Khi bạn trả lời ngược `INNER JOIN` hoặc nói JWT có mã hóa, người chấm kết luận bạn phụ thuộc AI và loại ngay để tránh rủi ro production. Ngược lại, **mọi thứ bạn từng tự làm thật (`quan-ly-hop-dong`, `SAP B1`) bạn đều trả lời rất xuất sắc**.
2. **Bẫy "Đọc bằng mắt + Lập lộ trình mới" thay vì Truy xuất miệng & Gõ tay:**
   Đọc hiểu giải thích của AI chỉ tạo cảm giác quen mặt chữ (*recognition*), không tạo phản xạ nói dưới áp lực phòng thi (*active oral recall*).
3. **Tự bắn vào chân bằng cách khai thật sai chỗ:**
   Các câu *"em dùng AI gen nên không nhớ"*, *"stack do lead chọn"*, *"nhờ lead gửi log"*, *"bị ban acc AI"* là cờ đỏ trực tiếp với mọi Tech Lead dù vị trí Junior hay Middle.

---

## 3. Lệnh Đóng Băng 14 Ngày (`28/11 – 11/12`) — Cắt Ngộp Ngay Lập Tức

Trong 14 ngày tới, **DỪNG 100% (0 phút)** 6 việc sau:
1. **Đóng băng `200Lab DevOps`, K8s, Khóa 3 System Design, Khóa 4 Kafka** (chỉ học sau khi nhận offer).
2. **Đóng băng các bài lab lý thuyết mới bên `advance-be`** (`AB05 Networking`, `AB11 Regex`, `AB15 OS`, `token-bucket.lua`).
3. **Đóng băng `omnipos-finledger-hub`** (dùng câu chuyện thật `quan-ly-hop-dong` + `SAP B1` làm dự án chủ lực khi PV).
4. **Đóng băng thư mục cũ `D:\study\nest`** (đổi tên thành `nest-ch3-archive` để không nhầm với `D:\study\hoc\nest`).
5. **Không dựng thêm module CRUD lớn mới trên `hoc/nest`** (bỏ qua Cart, Role CRUD, Category/Brand CRUD).
6. **Cấm sinh thêm báo cáo `--ultra` / trang HTML mới và cấm copy-paste code AI.**

---

## 4. Kế Hoạch Tác Chiến 14 Ngày (6 Giờ Tinh Nhuệ/Ngày = 3 Ca)

- **Ca Sáng (2h00 — Nói Thành Tiếng Bấm Giờ 60–90s):** Mở `D:\study\hoc\nest\plans\reports\phong-on-phong-van-fullstack-260-cau.html` (chế độ Trọng tâm `162` câu) + `D:\study\career-ops\interview-prep\question-bank.md`. Bật ghi âm điện thoại, nhìn ra chỗ khác, trả lời thành tiếng theo 4 ý: *(1) Định nghĩa 1 câu → (2) Cơ chế ngầm → (3) Ví dụ thật đã làm → (4) Bẫy/Trade-off*. Ấp úng = bấm `✕ Chưa biết`.
- **Ca Chiều (2h30 — Gõ Chay 100% Tắt AI trên `D:\study\hoc\nest` & `psql`):** Chỉ làm **7 bản vá phẫu thuật nhỏ (15–35 dòng/bài)** đúng ngay chỗ bị hỏi rớt.
- **Ca Tối (1h30 — Khử Tự Hủy Ngôn Từ, Kiểm Tra Kịch Bản CV & Nộp 3–5 JD Chọn Lọc).**

### Lịch trình 3 chặng cụ thể

- **Chặng 1 — Ngày 1 đến Ngày 4 (Xóa sạch 10 điểm liệt Sàn Junior):**
  - *Sáng (Nói miệng):* Thuộc làu thành tiếng **18 câu HEMIDI (`hmd-1..18`) + 8 câu VOIP24H/Minh Trí (`question-bank.md`)**, sau đó quét 50 câu Junior trong Focus Mode.
  - *Chiều (Gõ chay tắt AI):*
    - **Ngày 1 (Vá Migration `hmd-1`):** Thêm `@unique` cho `User.email` trong `D:\study\hoc\nest\prisma\schema.prisma`, chạy thật `npx prisma migrate dev --name add_user_email_unique_and_order_snapshot_index`, mở `psql` đọc bảng `_prisma_migrations` và file `.sql` sinh ra; so sánh với `up()/down()` của TypeORM và quy trình `Expand → Migrate → Contract` (`VOIP24H Q3`). *(Kèm 1 phút xóa dấu `}` thừa ở `D:\study\advance-be\labs\lesson-06-redis\my-solution.mjs:47`).*
    - **Ngày 2 (Vá SQL chay `hmd-7, 8, 13`):** Mở `psql`/DBX trên DB `hoc/nest` tự gõ 10 câu: đủ 5 phép `JOIN` (`INNER`, `LEFT`, `RIGHT`, `FULL`, `CROSS`), anti-join `LEFT JOIN ... WHERE b.id IS NULL`, `IS NULL` vs `= NULL`, `GROUP BY / HAVING`, `EXPLAIN (ANALYZE, BUFFERS)`, và mở 2 terminal `psql` chạy tay `BEGIN` → `SELECT ... FOR UPDATE` → `ROLLBACK` / `COMMIT`. Tự điền tay `labs/lesson-12-transaction/homework-predictions.mine.mjs`.
    - **Ngày 3–4 (Vá Guard & Auth `hmd-4, 5`):** Tự sửa `D:\study\hoc\nest\src\shared\guards\permission.guard.ts` (đưa check `ApiKey` lên trước `if (!user)`, thêm cache Redis `role:${roleId}:perms`, lọc `deletedAt: null, isActive: true`, bỏ `endsWith` lỏng lẻo) và sửa `src/routes/auth/app/logout.use-case.ts` (kiểm tra `userId` sở hữu token + thêm `logout-all`). So sánh 15 phút với Cookie `JwtStrategy` + `OriginCheckGuard` bên `omnipos-finledger-hub` để khóa chặt câu `JWT` + `CSRF/XSS` + `OAuth2 Authorization Code Flow`.
- **Chặng 2 — Ngày 5 đến Ngày 9 (Biến `Outbox`, `Webhook`, `BullMQ`, `Unit Test` thành Code Tự Tay Viết):**
  - *Sáng (Nói miệng):* Chinh phục cụm `NestJS` (DI, Provider Scopes, Request Lifecycle) + `Node.js` (Event Loop, Stream/1M dòng, Memory Leak 3 Heap Snapshots, `AbortController`) + nhóm câu `🎯 Hot`.
  - *Chiều (Gõ chay tắt AI):*
    - **Ngày 5:** Vá `.refine()` chống trùng `skuId` ở `checkout.dto.ts`, thêm `OnModuleDestroy` ở `prisma.service.ts`, sửa `'REDIS_TWO_TIER_CACHE'` ở `stress-cache.js:25`, hiểu từng dòng rồi `git commit` gọn Case 1 BullMQ.
    - **Ngày 6–7 (Vá dứt điểm `Outbox & Saga` `hmd-6`):** Ngay tại chỗ `[Dual-Write Alert]` của `checkout.use-case.ts:27-32`, tự tạo model mỏng `OutboxEvent`, ghi event trong **cùng `prisma.$transaction`** với tạo đơn, rồi viết 1 cron/worker đọc `OutboxEvent` đẩy sang BullMQ + giải thích rõ `cancelExpiredOrderAtomic` chính là **Compensating Transaction (Saga)**.
    - **Ngày 8 (Vá `Webhook HMAC & Idempotency` `hmd-10, 14`):** Tự gõ endpoint `POST /payments/webhook` (~30 dòng): bật `rawBody: true`, kiểm tra chữ ký HMAC bằng `crypto.timingSafeEqual`, chặn trùng bằng `PaymentTransaction` unique key, chuyển đơn `PENDING_PAYMENT → PENDING_PICKUP` an toàn trước `OrderCancelProcessor`, và cấu hình BullMQ phân biệt `429` (`backoff` mũ) vs `400` (`UnrecoverableError`).
    - **Ngày 9 (Vá Unit Test & Log `hmd-9`):** Gắn `x-request-id` vào log + tập gõ `docker compose logs -f`; tự gõ tay 2 file test Jest (`checkout.use-case.spec.ts` và `permission.guard.spec.ts`) với `Test.createTestingModule`.
- **Chặng 3 — Ngày 10 đến Ngày 14 (Khóa Gọn Fullstack FE + 4 Phiên Mock PV Áp Lực Thật):**
  - *Ngày 10–11:* Quét gọn ~35 câu trọng tâm `React` & `Next.js` (`memo`/`useCallback`, stale closure, `AbortController` + TanStack Query `signal`, RSC vs Client Component, multi-tab refresh token) để đi thi tự tin các job **Fullstack**.
  - *Ngày 12–14:* Chạy **4 buổi Mock Interview 45 phút không nhìn tài liệu** (dùng Level 3 `/thay quiz` xoáy hỗn hợp: *Sàn SQL/Auth/JS + NestJS/BullMQ/Outbox + Dự án thật `quan-ly-hop-dong`/SAP B1 + Tình huống Debug/AI*).

---

## 5. Chiến Lược Chọn Tệp Ứng Tuyển & Khử Câu Nói Tự Hủy

- **Tệp JD tỷ lệ đậu cao nhất trong 2 tuần tới (`14 – 22 triệu Gross` tại TP.HCM, bán kính `<12km` từ Trần Não/Bình Thạnh):**
  1. **Ưu tiên số 1 (70%):** **Fullstack TypeScript (`React/Next.js + Node.js/NestJS + PostgreSQL`)** cấp độ `Junior+ / Early-Middle (1.5 – 2.5 năm)` ở công ty Product vừa/nhỏ hoặc B2B/ERP/CRM/Retail.
  2. **Ưu tiên số 2 (30%):** **Backend Node.js/NestJS** mảng tích hợp dữ liệu, đối soát tài chính, thương mại điện tử/POS.
- **4 quy tắc phát ngôn bắt buộc trong phòng PV:**
  1. **Không bao giờ nói** *"AI gen nên em không nhớ"* → Đổi thành: *"AI giúp em tăng tốc boilerplate, còn schema, file CLI migration, `EXPLAIN ANALYZE` và khóa đồng thời em luôn tự viết/kiểm duyệt từng dòng."*
  2. **Không bao giờ nhắc** chuyện bị ban tài khoản `Claude/Antigravity` hay tool lách OAuth cá nhân.
  3. **Không nói** *"nhờ anh lead gửi log"* → Đổi thành: *"Em gắn `request_id`, chủ động tra `docker logs` / log tập trung và tái hiện lỗi bằng test trên staging/local."*
  4. **Không tự hạ thấp tiếng Anh (`TOEIC 475`)** (bỏ điểm TOEIC 475 khỏi CV nếu không bắt buộc) → Khẳng định đọc trực tiếp API docs tiếng Anh hàng ngày và tự viết bảng đặc tả endpoint trước khi code.

---

## 6. Câu Hỏi Mở Cần Đạt Xác Nhận (Unresolved Questions)

1. **Tiến độ trong `localStorage` trình duyệt:** Bạn đã chấm thực tế bao nhiêu câu `✓ / ★ / ✕` trong file `phong-on-phong-van-fullstack-260-cau.html` từ ngày `19/11` đến nay?
2. **Lịch phỏng vấn chiều nay / tuần tới:** Thư mời online `15:00–15:30 hôm nay (27/11)` của MTC Group bạn có tham gia không, và hiện có lịch hẹn nào khác trong 7 ngày tới chưa?
3. **Gộp kho NestJS:** Bạn có đồng ý đóng băng/lưu trữ `D:\study\nest` (bản kẹt ở `13/11`) và thống nhất dùng duy nhất `D:\study\hoc\nest` cho 7 bản vá gõ tay không?

---

## Phụ Lục Kiểm Chứng Best-of-5 (`--ultra`)

| Ứng viên ẩn danh | Coverage (`/20`) | Evidence (`/20`) | Signal (`/20`) | Honesty (`/20`) | **Tổng (`/80`)** | Ghi chú kiểm chứng |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Candidate C** | 20 | 20 | 19 | 19 | **78 (#1)** | Phát hiện lỗi `/auth/logout` không check `userId`, lỗi `Float` tiền tệ, lỗi báo cáo `22/11` ghi nhầm `AB5` xong 100%. |
| **Candidate B** | 19 | 19 | 20 | 19 | **77 (#2)** | Phát hiện bug thứ tự `!user` trước `ApiKey` trong `permission.guard.ts`, nâng cấp `278` câu HEMIDI, file rác `Untitled-1.md`. |
| **Candidate E** | 19 | 19 | 18 | 19 | **75 (#3)** | Phát hiện `checkout.dto.ts` không chặn trùng `skuId`, thiếu `OnModuleDestroy`, lệch hằng `'REDIS_CACHE'` ở `stress-cache.js:25`. |
| **Candidate A** | 18 | 19 | 18 | 19 | **74 (#4)** | Truy vết chi tiết từng lượt hội thoại copy-paste (`91037f89`, `9006be67`) và import thừa `zod/mini`. |
| **Candidate D** | 18 | 13 | 17 | 18 | **66 (#5)** | Bị loại 1 nhận định sai: báo `labs/lesson-04` `0%` trong khi cả 3 file `money.vo.ts`, `flight.aggregate.ts`, `book-flight.use-case.ts` đã được Đạt code đủ `3/3`. |

`ultra: union=34/35 single_candidate_only=10`
