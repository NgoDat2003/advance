# Sổ Tay Ôn Phỏng Vấn Full A → Z: HEMIDI — Junior NodeJS Developer

- **Lịch hẹn:** **10:00 sáng Thứ Năm, 26/11/2026** (trực tiếp tại **483 Nguyễn Oanh, Phường Gò Vấp, TP. HCM**)
- **Người phỏng vấn:** **Anh Xuân Đạt** · **HR liên hệ:** **Chị Trang** (`0937.538.997` · `tuyendung@behmd.com`)
- **Công ty & Sản phẩm:** **HEMIDI JSC / HMD International Trading JSC** (`behmd.com`, `hemidi.com`) — >10 năm xuất khẩu TMĐT xuyên biên giới (Mỹ, Úc, Canada trên Amazon, Wayfair, Walmart, eBay, Shopify).
  - **Selling Sync (`sellingsync.com`):** SaaS + AI Agent đồng bộ **đơn hàng, tồn kho, vận chuyển/fulfillment, tài chính** đa sàn *(trọng tâm của JD này)*.
  - **Midi Coder (`midicoder.com`):** Lập trình với AI theo mô hình **Contract Coding** *(lý do JD yêu cầu dùng AI có trách nhiệm)*.
  - **Văn hóa:** *"True Solutions – Real Growth"* — thực tế, chủ động, học nhanh, không cầm tay chỉ việc.
- **CV đã nộp:** [cv-ngo-quoc-dat-hemidi-2026-11-23.pdf](file:///D:/study/career-ops/output/cv-ngo-quoc-dat-hemidi-2026-11-23.pdf) *(in sẵn 2 bản + mang sổ & bút)*.

---

## Lịch Chạy Sáng Mai (07:00 → 10:00)

| Khung giờ | Việc cần làm (chỉ mở duy nhất file này) |
|---|---|
| **07:00 – 07:20** | Ăn sáng nhẹ, uống nước. Đọc kỹ **Phần 1** (Câu mở đầu, HR, dự án, AI, deal lương) và **đọc thành tiếng 2 lượt** câu giới thiệu. |
| **07:20 – 08:00** | Quét sạch **Phần 2 — 18 câu Nền tảng (Base)**. Câu nào đã bật ra miệng ngay thì lướt nhanh, dừng kỹ ở: Event Loop (`#6`), TypeORM (`#15`), JWT/IDOR (`#18`), NestJS Lifecycle (`#11`). |
| **08:00 – 08:45** | Quét sạch **Phần 3 — 12 câu Thực tế Selling Sync**. Tập trung 4 điểm từng vấp hôm qua: dấu `>=` + Redis Lua (`#1`), 3 lý do cấm gọi API trong Transaction + Outbox (`#4`), phân biệt `429/503` vs `400` (`#6`), Webhook HMAC (`#7`). |
| **08:45 – 08:55** | Đọc **Phần 4 (Câu hỏi ngược)** + **Phần 5 (Tờ rà 5 phút)**. **Đóng máy đúng 08:55 — KHÔNG nhồi thêm!** |
| **09:00** | Xuất phát từ Thủ Đức (Phạm Văn Đồng → Nguyễn Oanh) để tới **483 Nguyễn Oanh** trước **09:45**. |

---

## 5 Lỗi Cấm Lặp Lại (Rút Từ Buổi Tập 25/11 & PV Cũ)

1. **Cấm nói sai từ khóa:**
   - Không nói tắt `"dbtb"` → nói **"6 DB trung gian sang SAP B1"**.
   - Không nói `"stock > qty"` / `"stock - qty > 0"` → nói **`"stock >= qty"`**.
   - Không nói *"dùng secret key để **mã hóa** JWT"* hay *"dùng `decode` để xác thực"* → nói **"dùng secret key để ký và kiểm tra chữ ký (`jwt.verify`)"**.
   - Phát âm đúng **`Idempotency`** *(ai-đem-pô-tần-si)*.
   - Không nói *"khiến **cache** không dọn được"* → nói **"khiến Garbage Collector (GC) không thu hồi được bộ nhớ"**.
2. **Cấm lấy AI bù lỗ hổng kỹ thuật:** Ở câu TypeORM **tuyệt đối không nói *"không ngại nhờ cách sử dụng AI hiện nay"*** — phải nói nhờ **vững nền PostgreSQL (SQL, transaction, index, migration)**.
3. **Cấm bỏ sót vế câu hỏi:** Khi anh Đạt hỏi câu có 2 ý, nhẩm trong đầu *"Vế 1 là..., Vế 2 là..."* rồi trả lời đủ cả hai.
4. **Cấm nói 3 câu phản cảm với Tech Lead:** *"rate limit xuống 50 người"*, *"tăng timeout 3–5 phút"*, *"lỗi thì xử lý tay"*.
5. **Khi gặp câu mơ hồ hoặc quên:** Hỏi làm rõ ngay trong 5 giây (*"Dạ cho em xác nhận nhanh: anh đang muốn hỏi về [X] hay [Y] ạ?"*); chưa làm production thì nói thẳng phạm vi thật rồi nói nguyên lý mình nắm.

---

# PHẦN 1 — CÂU MỞ ĐẦU, DỰ ÁN, AI & DEAL LƯƠNG (HR / HM)

### 1.1. Câu mở đầu — Giới thiệu bản thân & Vì sao chọn HEMIDI *(45–50 giây — ĐỌC THÀNH TIẾNG 2 LẦN)*

> "Dạ em chào anh Đạt ạ *(nếu có chị Trang ngồi cùng: chào anh Đạt, chào chị Trang ạ)*. Em là Đạt, tốt nghiệp Kỹ thuật Phần mềm ĐH Công nghiệp TP.HCM (GPA 3.53), hiện có **1 năm 8 tháng** kinh nghiệm Fullstack, trọng tâm **Backend Node.js/NestJS và PostgreSQL**.
>
> Ở **TADALABS**, em làm phân hệ bán hàng **POS** (xử lý nhiều hóa đơn, tồn kho liên chi nhánh, khuyến mãi 3 tầng, thanh toán VietQR, đổi trả) và hệ thống chat đa kênh **OmniChat** (Shopee, Lazada, TikTok Shop, Facebook, Zalo OA) trên nền ERPNext.
>
> Gần đây ở **Tập đoàn Thịnh Thế Vinh Hoa** (chuỗi **200+ cửa hàng** F&B), em trực tiếp phân tích nghiệp vụ, thiết kế và xây hệ thống quản lý **100+ hợp đồng** thuê mặt bằng (Next.js, NestJS, Prisma, PostgreSQL) giúp kế toán xuất bút toán sang **SAP B1 đúng kỳ không trùng**, đồng thời xây công cụ đối soát doanh thu hằng ngày từ **iPOS qua 6 DB trung gian sang SAP B1** bằng **n8n** giúp kế toán **tiết kiệm 1–2 giờ mỗi ngày**.
>
> Em có tìm hiểu thấy **HEMIDI** phát triển **Selling Sync** giải bài toán đồng bộ đơn hàng, tồn kho đa sàn và rất chú trọng dùng AI có kỷ luật — bản thân em cũng dùng AI hằng ngày theo hướng chốt thiết kế và review kỹ code, nên em thấy rất phù hợp để gắn bó lâu dài ạ."

*(Nhớ: bỏ hẳn chữ "tìm hiểu sơ", không nói tắt "dbtb", ngắt nhịp nửa giây sau mỗi con số!)*

### 1.2. Lý do rời TADALABS & TTVH + Thời điểm nhận việc
- **Rời TADALABS (03/2025 – 03/2026):** *"Ở TADALABS em học được rất nhiều về nghiệp vụ POS/ERP và bán lẻ đa kênh. Khi đó em có cơ hội sang Thịnh Thế Vinh Hoa để tự mình thiết kế và xây trọn một hệ thống từ đầu bằng NestJS/PostgreSQL nên em chuyển qua để phát triển sâu hơn ạ."* *(Không nhắc chậm lương, không chê công ty cũ.)*
- **Rời TTVH & dòng `04/2026 - Hiện tại` trên CV:** *"CV em gửi trước lúc chốt bàn giao một chút; đợt gần đây công ty thu hẹp nhân sự theo cơ cấu nên em đã hoàn tất bàn giao và có thể nhận việc ngay ạ. Quản lý trực tiếp của em là anh Trần Quang Tri (IT Manager) cũng nắm rõ và sẵn sàng làm người tham chiếu nếu bên mình cần ạ."* *(Nói xong dừng — chỉ dùng nếu đúng hiện trạng nghỉ của bạn.)*
- **Khoảng cách Thủ Đức → 483 Nguyễn Oanh:** *"Em đi thẳng tuyến Phạm Văn Đồng sang Nguyễn Oanh rất tiện, đảm bảo giờ giấc tốt ạ."*

### 1.3. Hai câu chuyện dự án xương sống (Mở bằng Kết quả → Cách làm)
- **Câu chuyện 1 — Hệ thống Quản lý 100+ Hợp đồng (TTVH — chứng minh năng lực Backend NestJS + PostgreSQL):**
  - *Kết quả:* Kế toán xuất bút toán thuê mặt bằng sang SAP B1 đúng kỳ, **không bao giờ trùng**.
  - *Kỹ thuật:* Monorepo Turborepo, **NestJS + Prisma + PostgreSQL**, API **Contract-first (DTO → OpenAPI → Orval)** giúp FE/BE không lệch kiểu; tách bước **Dry-run** (chỉ đọc xem trước) khỏi bước **chốt lưu** (transaction khóa dòng `SELECT ... FOR UPDATE` + kiểm tra `updatedAt` chống sửa đè `409`); **chống xuất trùng 3 lớp** (validate đủ mã vendor/cửa hàng/thương hiệu SAP → ghi `SapExportLog` và chốt kỳ `PAID` trong cùng 1 transaction → khóa cứng kỳ đã xuất `403`).
- **Câu chuyện 2 — Công cụ đối soát iPOS → 6 DB trung gian → SAP B1 (TTVH — chứng minh tính tự chủ & Background Job):**
  - *Kết quả:* Phát hiện ngay trong ngày doanh thu lệch và chứng từ bị kẹt, giúp kế toán **tiết kiệm 1–2 giờ/ngày**.
  - *Kỹ thuật:* Chủ động ngồi với kế toán vẽ luồng 6 DB, dựng workflow **n8n** chạy tự động theo lịch (kéo & đối soát định kỳ + kiểm tra lại phần lỗi).
  - *Reflection (điểm ăn tiền):* *"Nếu làm lại ở quy mô lớn hơn trên NestJS, em sẽ thêm tham số `fromDate/toDate` để chạy bù (backfill) tự động và bắn cảnh báo kèm mã chứng từ về Slack/Telegram."*

### 1.4. Kiểm soát ranh giới trung thực trên CV đã nộp
- **TADALABS:** Tách rạch ròi — bạn mạnh **FE POS** (React/TS/Zustand/TanStack Query), **FE OmniChat** (Socket.IO) và một số **API Python ERPNext** (`get_order_history`, `search_pos_invoices`, `get_pos_invoice_total_payment`, tổng hợp tồn kho chi nhánh). Không nhận viết backend webhook 3PL/sàn ở TADALABS nếu không phải mình code.
- **Microsoft SSO:** Chỉ nhận phần bạn trực tiếp tích hợp (MSAL popup lấy token đăng nhập); phần verify RS256/JWKS ở backend nói *"theo chuẩn OIDC thì..."*.
- **Redis / MongoDB / SQL Server:** Kể đúng chỗ bạn nhớ chắc (SQL Server trong iPOS/SAP B1); phần nào chỉ dùng mức cơ bản / lab cá nhân (như BullMQ + Redis ở lab `hoc/nest`) thì nói rõ *"em đã dựng lab và chạy stress-test kiểm chứng"* — tách bạch với production!

### 1.5. Dùng AI hỗ trợ lập trình có trách nhiệm *(Trúng tim đen Midi Coder — Contract Coding!)*
> "Em dùng Claude Code, Cursor, Gemini hằng ngày để research và tăng tốc, nhưng luôn đi theo **4 chốt chặn kỷ luật** (gần với tư duy Contract-first):
> 1. Tự phân tích nghiệp vụ, chốt schema DB, edge case và API contract (DTO/OpenAPI) trước rồi mới để AI sinh khung code/test.
> 2. Tự đọc kỹ từng dòng `git diff` để soi các lỗi AI hay mắc (N+1, thiếu lock/transaction, quên lọc `tenant_id`, dùng `FLOAT` cho tiền).
> 3. Bắt buộc chạy type-check, lint và test các nhánh lỗi (`4xx/5xx`, timeout, dữ liệu trùng) — dòng nào không hiểu không merge.
> 4. **Tuyệt đối không dán API key, OAuth token sàn hay dữ liệu khách hàng thật vào prompt AI.**"

### 1.6. Deal lương & Xử lý lưu ý `Fresher` vs `Junior`
- **Bối cảnh:** JD ghi **Junior NodeJS Developer · 13–15 triệu/tháng** (chưa rõ Gross/Net & lịch T2–T6 hay có T7). Email mời có 1 dòng mở đầu ghi nhầm `Fresher` (tiêu đề & bảng vẫn ghi `Junior`). Mục tiêu của bạn trong `_profile.md`: **14–25 triệu Gross, ưu tiên T2–T6**.
- **Cách trả lời:**
  > "Dạ em thấy tin tuyển dụng vị trí Junior NodeJS bên mình có khung **13–15 triệu**. Cho em hỏi thêm khung này bên mình đang tính **Gross hay Net** và lịch làm việc là **T2–T6 hay có Thứ 7** ạ? Với kinh nghiệm đã tự dựng hệ thống Backend NestJS/PostgreSQL thực tế và nắm sẵn nghiệp vụ bán lẻ, nếu làm chuẩn T2–T6 em mong muốn ở **mức trên của khung là 15 triệu** (và quan trọng hơn là rõ lộ trình đánh giá lên Middle sau khi em làm tốt công việc ạ)."

---

# PHẦN 2 — 18 CÂU NỀN TẢNG (BASE) SÁT JD HEMIDI & CÔNG TY

*(Đọc nhanh từng câu — chỉ cần nhớ đúng các cụm **in đậm** là vượt sạch vòng lọc base!)*

### Nhóm A — JavaScript / TypeScript Base (4 câu)

**1. `var` / `let` / `const`, `==` vs `===`, Closure, `this` & Arrow Function?**
- `var` phạm vi hàm & hoisting; `let/const` phạm vi khối (`{}`); `const` không gán lại biến nhưng vẫn sửa được thuộc tính bên trong object/mảng.
- `==` ép kiểu rồi mới so; `===` so cả kiểu dữ liệu → luôn dùng `===`.
- **Closure:** hàm con nhớ được biến trong phạm vi hàm cha ngay cả khi hàm cha đã chạy xong (ví dụ: debounce, hàm tạo bộ đếm, middleware).
- **Arrow function** không có `this` riêng mà kế thừa `this` của scope bên ngoài.

**2. `async/await` & `Promise.all` vs `allSettled` vs `race` vs `any`?** *(Biến tấu Selling Sync: đẩy tồn kho 1 SKU sang 4 sàn Amazon/Walmart/Shopify/eBay cùng lúc)*
- `async/await` giúp viết Promise dễ đọc, bắt lỗi bằng `try/catch`.
- **`Promise.all`:** chạy song song, **chỉ cần 1 sàn lỗi là reject cả cụm** (không biết 3 sàn kia đã thành công hay chưa).
- **`Promise.allSettled`:** chờ tất cả xong, trả rõ sàn nào `fulfilled`, sàn nào `rejected` → **chọn cái này** (hoặc tốt nhất trên prod là đẩy 4 Background Job độc lập theo từng sàn để retry & rate-limit riêng).
- **`Promise.race`:** lấy kết quả đầu tiên xong (dù thành công hay lỗi — hay dùng làm timeout). **`Promise.any`:** lấy cái *thành công* đầu tiên.

**3. `interface` vs `type`, `any` vs `unknown`, Generic?**
- `interface` mở rộng bằng `extends` và hỗ trợ declaration merging (hợp mô tả object/contract); `type` mạnh hơn ở **union (`'PENDING' | 'PAID'`), intersection, tuple**.
- `any` tắt hoàn toàn kiểm tra kiểu (nguy hiểm); **`unknown`** an toàn hơn vì ép phải kiểm tra kiểu (`typeof` / type guard) trước khi dùng.
- **Generic (`<T>`):** viết 1 hàm/class dùng cho nhiều kiểu mà vẫn giữ type-safe (ví dụ `PaginatedResponse<T>`).

**4. Operational Error vs Programmer Error? Xử lý `uncaughtException` / `unhandledRejection`?**
- **Operational Error:** lỗi dự đoán được lúc vận hành (API đối tác timeout, `429`, hết tồn kho, input sai) → bắt bằng `try/catch` / ExceptionFilter, retry hoặc trả HTTP status rõ ràng.
- **Programmer Error:** bug code (`TypeError`, đọc property của `undefined`) → log stack trace đầy đủ, không nuốt lỗi hay cố chạy tiếp trong trạng thái hỏng; kích hoạt **Graceful Shutdown** để Docker/K8s restart process sạch.

---

### Nhóm B — Node.js Base (5 câu — Đã vá các mục 🔴 04/11 & 09/11)

**5. Node.js là gì? "Đơn luồng" có thật chỉ 1 thread? Hợp / không hợp tác vụ gì?**
- Node.js là **runtime** chạy JS phía server dựa trên **V8** (biên dịch JS, quản lý Heap/GC) và **libuv** (Event Loop + I/O bất đồng bộ + thread pool).
- "Đơn luồng" nghĩa là **code JS chạy trên 1 main thread duy nhất**, nhưng bên dưới vẫn có **libuv thread pool** (mặc định 4 thread cho file `fs`, `crypto`, `zlib`, `dns.lookup`) và I/O mạng giao thẳng hệ điều hành (`epoll`/`kqueue`).
- **Rất hợp I/O-bound** nhiều kết nối đồng thời: REST API, gọi API/Webhook đối tác, chat/realtime, điều phối Queue. **Không hợp CPU-bound nặng** (nén video/ảnh, xử lý ML, tính toán vòng lặp khổng lồ) vì sẽ chặn Event Loop → phải đẩy sang **`worker_threads`** hoặc worker queue riêng.

**6. Event Loop trong Node.js hoạt động thế nào? `process.nextTick` vs `Promise` vs `setImmediate`?**
- Gặp I/O, JS giao cho OS/libuv làm nền rồi đi xử lý request khác. Khi xong, callback xếp vào các pha chính: **`timers`** (`setTimeout/setInterval`) → **`poll`** (I/O) → **`check`** (`setImmediate`) → **`close`**.
- Xen giữa mỗi bước, Node chạy sạch **microtask queue** trước khi qua pha kế tiếp: **`process.nextTick` chạy trước, rồi mới tới `Promise.then`**. *(Bẫy: `nextTick` đệ quy vô hạn sẽ chặn Event Loop làm đói I/O).*

**7. "Node.js đơn luồng nên không có Race Condition" — Đúng hay sai?**
- **Sai hoàn toàn!** Vẫn bị Race Condition vì 2 lý do:
  1. **Xen kẽ bất đồng bộ tại `await` (Async Interleaving):** Request 1 `await` đọc kho còn 1 rồi nhường main thread, Request 2 chen vào đọc cũng thấy còn 1 → cả 2 cùng trừ! *(Ngoài ra, nếu lưu biến state theo user trên `this` của Singleton Service trong NestJS cũng bị Request 2 ghi đè!)*
  2. **Production chạy nhiều container/pod** cùng truy cập 1 PostgreSQL/Redis.
- → Chống tranh chấp luôn phải chốt ở DB/Redis, service NestJS phải **stateless**.

**8. Stream, Backpressure và `pipe()` vs `pipeline()`?**
- **Stream** xử lý dữ liệu theo từng mảnh nhỏ (chunk) thay vì nạp toàn bộ vào RAM (4 loại: Readable, Writable, Duplex, Transform).
- **Backpressure:** cơ chế tự phanh lại — khi đầu ghi (DB/disk) chậm hơn đầu đọc, luồng đọc tự tạm dừng để không tràn RAM (kiểm soát qua `highWaterMark`).
- Luôn dùng **`stream/promises` `pipeline()`** thay vì `.pipe()`, vì `.pipe()` không tự chuyển tiếp lỗi và không tự đóng stream khi lỗi gây rò rỉ bộ nhớ.

**9. Memory Leak & Cancel Request (`AbortController`)?**
- **Memory Leak:** RAM tăng đều theo thời gian, **Garbage Collector (GC)** dọn xong vẫn không giảm → cuối cùng `OOMKilled`.
  - *3 thủ phạm hay gặp:* cache/`Map` không giới hạn kích thước/TTL *(thay bằng `lru-cache`)*, quên gỡ `EventEmitter` listener / `clearInterval`, quên đóng kết nối/stream.
  - *Cách debug (nói đúng 1 câu trung thực):* *"Em chưa trực tiếp debug memory leak trên prod, nhưng theo nguyên lý em nắm thì mình tái hiện trên staging rồi **chụp 3 ảnh bộ nhớ (Heap Snapshot) ở 3 mốc thời gian để so sánh** xem đối tượng nào cứ phình to mãi mà truy ngược ra chỗ rò rỉ ạ."*
- **Cancel Request / Timeout (`AbortController`):** tạo `AbortController` truyền `signal` vào `fetch`/`axios` — ở Backend dùng **`AbortSignal.timeout(10000)`** để ép timeout lời gọi API bên thứ ba, bỏ qua `AbortError` trong `catch`; ở server muốn dừng việc nặng khi client ngắt thì nghe `req.on('close')`.

---

### Nhóm C — NestJS & RESTful API Base (5 câu)

**10. Vì sao chọn NestJS thay Express? Module, DI & IoC là gì?**
- NestJS có kiến trúc module rõ ràng, TypeScript sẵn, chuẩn hóa theo tầng (Controller/Service/Guard/Pipe/Filter) giúp team nhiều người code đồng nhất, dễ bảo trì và dễ viết test.
- **Module:** `imports` (nhập module khác), `providers` (service nội bộ), `exports` (chia sẻ service cho module khác dùng).
- **DI & IoC:** Class không tự `new` dependency mà khai báo trong `constructor`; NestJS IoC container tự khởi tạo và bơm vào → giảm phụ thuộc cứng, viết unit test chỉ cần đưa mock vào (`Test.createTestingModule`).

**11. Thứ tự Request Lifecycle trong NestJS? Khi nào dùng Middleware / Guard / Interceptor / Pipe / Filter?**
- **Thứ tự chuẩn:** **`Middleware → Guard → Interceptor (trước) → Pipe → Controller / Service → Interceptor (sau) → ExceptionFilter`**.
- **Chọn đúng chỗ:**
  - `Middleware`: log thô, CORS, đọc `rawBody` (chưa biết route handler nào).
  - `Guard`: xác thực JWT & phân quyền RBAC (có `ExecutionContext`, trả `true/false` → `401/403`).
  - `Pipe`: validate & ép kiểu DTO (`ValidationPipe`, `ParseIntPipe`).
  - `Interceptor`: đo thời gian chạy, bọc format response, ẩn field nhạy cảm, cache.
  - `ExceptionFilter`: bắt lỗi tập trung, chuẩn hóa JSON lỗi và ẩn secret/stack trace trên prod.

**12. Vì sao DTO phải là `class` chứ không phải `interface`? `ValidationPipe` cấu hình gì?**
- `interface` của TypeScript bị xóa sạch khi biên dịch sang JS nên runtime không đọc được metadata để validate; `class` vẫn tồn tại lúc runtime để `class-validator` / `class-transformer` hoạt động.
- Cấu hình global chuẩn: **`ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true })`** — `whitelist` cắt field lạ, `forbidNonWhitelisted` trả `400` nếu client cố gửi field thừa (chặn Mass Assignment), `transform` tự ép kiểu param/query sang đúng kiểu DTO.

**13. Injection Scope, Circular Dependency & Graceful Shutdown trong NestJS?**
- **Injection Scope:** Mặc định là **Singleton (`Scope.DEFAULT`)**. Tránh đặt `Scope.REQUEST` cho Logger/TenantService vì hiệu ứng **Scope Bubbling** làm cả chuỗi Service/Controller phụ thuộc bị khởi tạo mới ở mọi request → tụt hiệu năng. Thay bằng **`AsyncLocalStorage` (`nestjs-cls`)**.
- **Circular Dependency:** A inject B và B inject A → ưu tiên tách phần dùng chung ra service thứ 3 hoặc giao tiếp qua Event/Queue; chỉ dùng `forwardRef` khi bất khả kháng.
- **Graceful Shutdown:** Bật `app.enableShutdownHooks()` để khi nhận `SIGTERM` lúc deploy, server ngừng nhận request mới, chờ request & BullMQ job đang chạy xong xuôi rồi mới đóng DB/Redis (tránh `502` và đứt ngang đơn hàng).

**14. RESTful API chuẩn & Đổi API v1 → v2 có sửa DB mà v1 vẫn chạy?**
- Resource là danh từ số nhiều (`/v1/orders/:id/shipments`). Method: `GET` (đọc), `POST` (tạo mới — *không* idempotent), `PUT` (thay toàn phần — idempotent), `PATCH` (sửa một phần), `DELETE` (xóa — idempotent).
- Status code hay hỏi: `200`, `201 Created`, `400 Bad Request`, `401 Unauthorized` (chưa xác thực), `403 Forbidden` (không đủ quyền / khóa kỳ), `404 Not Found`, `409 Conflict` (trùng / hết tồn / đụng version), `422 Unprocessable Entity` (sai rule nghiệp vụ), `429 Too Many Requests`, `500/502/503`.
- **API v1 → v2 có đổi DB mà không downtime:** **Expand → Migrate → Contract** — thêm cột mới (nullable hoặc default hằng số) song song cột cũ, tạo index bằng `CREATE INDEX CONCURRENTLY`, ghi kép cả 2, backfill dữ liệu cũ theo lô, chuyển dần client sang v2, hết traffic v1 mới xóa cột cũ.

---

### Nhóm D — PostgreSQL, TypeORM & Bảo mật Base (4 câu)

**15. Chuyển từ Prisma sang TypeORM & các bẫy ORM cần tránh?** *(Bản siêu ngắn, trung thực — KHÔNG nhắc AI!)*
> "Dạ em chia sẻ thật là trên production em chưa dùng TypeORM, em dùng chính **Prisma** với **PostgreSQL**. Nhưng vì bên dưới đều là **PostgreSQL**, mấy nguyên tắc quan trọng nhất khi làm ORM em đều nắm chắc:
> 1. **Migration:** không để ORM tự sửa bảng trên prod *(TypeORM là **`synchronize: false`**)*, luôn chạy bằng file migration có kiểm soát.
> 2. **Transaction:** giữ transaction thật ngắn, thao tác trong đúng phiên transaction để lỗi thì rollback sạch *(TypeORM là `manager` / `QueryRunner.release()` trong `finally`)*.
> 3. **Quan hệ 1–nhiều (`orders` – `order_items`):** tránh **N+1 query** trong vòng lặp, chỉ chọn đúng cột cần dùng và cẩn thận khi phân trang lúc join 1–nhiều *(TypeORM dùng `.take()/.skip()` thay vì `.limit()/.offset()`)*.
> Nên sang TypeORM em chỉ cần làm quen cú pháp trong vài ngày đầu là bắt nhịp được ạ."

**16. SQL căn bản, Index & Tiền tệ trong PostgreSQL?**
- `INNER JOIN` chỉ lấy dòng khớp 2 bảng; `LEFT JOIN` lấy hết bảng trái (không khớp thì bên phải là `NULL`). `WHERE` lọc trước `GROUP BY`; `HAVING` lọc sau `GROUP BY`.
- **Composite Index `(seller_id, status, created_at)`:** tuân theo quy tắc tiền tố trái (*leftmost prefix*) — cột lọc `=` đứng trước, cột khoảng (`>`, `<`, `BETWEEN`) đứng sau. Dùng `EXPLAIN` kiểm tra xem query có ăn Index hay bị Seq Scan (cấm chạy `EXPLAIN ANALYZE` bừa trên PROD).
- **Tiền tệ / phí ship:** luôn dùng kiểu **`NUMERIC / DECIMAL`** — **cấm dùng `FLOAT`** vì sai số làm tròn nhị phân.

**17. Transaction ACID, 3 mức Isolation của PostgreSQL & Khóa bi quan vs Khóa lạc quan?**
- **ACID:** Atomicity (làm hết hoặc rollback hết), Consistency (đúng ràng buộc DB), Isolation (không thấy dữ liệu làm dở của nhau), Durability (commit rồi không mất).
- **PostgreSQL có 3 mức Isolation thực tế:**
  - **`READ COMMITTED` (mặc định):** mỗi câu lệnh đọc snapshot mới nhất đã commit → nhanh nhất, 95% dùng mức này kèm atomic update / `FOR UPDATE` ở điểm nóng.
  - **`REPEATABLE READ`:** cả transaction dùng chung 1 snapshot đầu → hợp xuất báo cáo tài chính nhất quán.
  - **`SERIALIZABLE`:** chặn cả Write Skew, nhưng khi xung đột DB hủy 1 bên (`40001`) bắt ứng dụng phải retry.
- **Khóa bi quan (`SELECT ... FOR UPDATE`):** khóa dòng trước rồi mới làm → hợp đoạn xử lý ngắn, nhiều người tranh nhau (trừ tồn kho, xuất bút toán). **Khóa lạc quan (cột `version` / `updatedAt`):** không khóa, lúc lưu so version khớp mới ghi (khác trả `409`) → hợp form mở sửa lâu, ít đụng nhau.

**18. Bảo mật Backend (JWT + Thu hồi token + IDOR đa seller + Mass Assignment + SQLi)?**
- **JWT:** 3 phần `header.payload.signature`, payload chỉ mã hóa **`base64url`** nên **ai cũng đọc được** (cấm để mật khẩu/secret). Secret key dùng để **ký (`jwt.sign`)** và **kiểm tra chữ ký + hạn (`jwt.verify`)** — tuyệt đối không dùng `jwt.decode` để xác thực.
- **Đăng xuất mọi thiết bị / thu hồi token:** Access Token sống ngắn (5–15 phút), Refresh Token lưu hash trong DB để thu hồi; muốn cắt ngay Access Token còn hạn thì lưu **`token_version`** trên **Redis** (tăng `+1` là đá sạch token cũ) hoặc blacklist `jti` với TTL còn lại.
- **Authentication vs Authorization & Chống IDOR đa seller:** `JwtAuthGuard` chỉ xác nhận *"anh là ai"*, chưa kiểm *"đơn này có phải của anh không"*. Mọi query luôn lấy **`seller_id / tenant_id` từ payload đã `jwt.verify`** kẹp thẳng vào **`WHERE id = :orderId AND seller_id = :sellerId`** — không khớp trả **`404 Not Found`** (không trả `403` tránh lộ ID tồn tại).
- **Chặn thêm:** SQLi → parameterized query (`:param`), cấm nối chuỗi; Mass Assignment → `ValidationPipe({ whitelist: true, forbidNonWhitelisted: true })`; Token Amazon/Shopify của seller → mã hóa AES-256 trong DB, redact khỏi log/ExceptionFilter; bật Helmet & CORS chặt.

---

# PHẦN 3 — 12 CÂU HỎI THỰC TẾ SÁT HEMIDI / SELLING SYNC

*(Mỗi câu nhớ đúng 3 nhịp: **Lỗi gốc → Giải pháp chuẩn → Lưới an toàn**)*

### 1. Kho còn 1 sản phẩm, 2 đơn (Amazon & Shopify) hoặc hàng nghìn request Flash Sale cùng mua — chống bán âm kho (Overselling)?
- **Lỗi gốc:** Đọc `stock` lên JS rồi `if (stock >= qty)` rồi mới `UPDATE` → 2 request cùng đọc thấy `1` và cùng trừ (Lost Update).
- **Thiết kế DB chuẩn Selling Sync:** Tách bảng `inventory(sku_id, warehouse_id, on_hand, reserved)` với **`available = on_hand - reserved`** + bảng `inventory_ledger` ghi lịch sử xuất–nhập–tồn + ràng buộc **`CHECK (on_hand >= 0 AND reserved >= 0 AND on_hand >= reserved)`**.
- **Giải pháp theo tải:**
  - *Tải thường:* 1 câu SQL nguyên tử: `UPDATE inventory SET reserved = reserved + $qty WHERE sku_id = $id AND (on_hand - reserved) >= $qty RETURNING *` *(nhớ kỹ dấu **`>=`**!)*. Trả `0 rows` → hết hàng (`409`). Nếu kèm tính voucher phức tạp thì bọc Transaction + `SELECT ... FOR UPDATE`.
  - *Tải Flash Sale cực lớn:* Rate Limit chặn bot theo user/IP → trừ suất nguyên tử ngay trên Redis bằng **Lua Script** (`check >= qty` + `DECRBY` trong 1 bước) → **chỉ request thắng suất mới đẩy vào BullMQ** cho worker ghi xuống PostgreSQL theo nhịp chịu tải của DB. Đa sàn cộng thêm **safety stock** (tồn đệm) bù độ trễ đồng bộ.

### 2. Đơn hàng mua 5 mã SKU khác nhau — làm sao món 5 hết thì 4 món đầu không mất, và 2 đơn trùng SKU không bị Deadlock?
- Gói cả 5 SKU trong **1 DB Transaction** (món 5 thiếu → throw để `ROLLBACK` sạch 4 món đầu — All-or-Nothing).
- **Chống Deadlock bằng Lock Ordering:** Sắp xếp danh sách `sku_id` tăng dần trước khi khóa (`SELECT ... FOR UPDATE ORDER BY sku_id ASC`) để mọi đơn luôn khóa theo cùng một chiều → không bao giờ tạo vòng tròn chờ. Phòng hờ thêm: bắt mã lỗi PostgreSQL **`40P01`** để retry ngắn 2–3 lần.

### 3. Khách bấm "Hủy đơn" trên sàn đúng tích tắc kho bấm "Đã bàn giao vận chuyển (`SHIPPED`)" — tránh vừa hoàn tiền vừa gửi hàng?
- Dùng **Conditional State Transition (Compare-And-Swap)** ngay trong SQL, không kiểm tra `status` trên JS rồi mới update:
  - Hủy đơn: `UPDATE orders SET status = 'CANCELLED' WHERE id = $1 AND status IN ('PENDING', 'CONFIRMED') RETURNING *`
  - Giao hàng: `UPDATE orders SET status = 'SHIPPED' WHERE id = $1 AND status = 'CONFIRMED' RETURNING *`
- PostgreSQL tự tuần tự hóa 2 lệnh trên cùng dòng → **ai update xong trước người đó thắng**; bên sau nhận `0 rows` → trả `409`. Chỉ kích hoạt hoàn tiền / nhả `reserved` **SAU KHI** `UPDATE` trả về đúng 1 dòng.

### 4. Có nên gọi API tạo vận đơn 3PL / xác nhận sàn BÊN TRONG DB Transaction? Nếu server/Redis sập giữa DB commit và push Queue thì sao?
- **KHÔNG BAO GIỜ gọi HTTP ngoài trong DB Transaction** vì 3 thảm họa: (1) ôm connection 3–10 giây gây **cạn Connection Pool**; (2) giữ **row lock lâu** gây nghẽn & deadlock; (3) **False Atomicity** — 3PL tạo vận đơn & tính cước rồi nhưng rớt mạng khiến DB rollback mất sạch dấu vết đơn!
- **Chống mất đồng bộ (Dual-Write) bằng Transactional Outbox Pattern:** Trong **cùng 1 DB transaction ngắn**, vừa `INSERT orders (PENDING_SHIPMENT)` vừa `INSERT outbox_events (status = 'PENDING')` rồi commit ngay. Worker nền quét `outbox_events` bằng `FOR UPDATE SKIP LOCKED` đẩy sang BullMQ để gọi API 3PL → kể cả server hay Redis sập giữa chừng thì bật lại vẫn không bao giờ mất job.

### 5. Gọi API tạo đơn / tạo vận đơn 3PL / thanh toán bị mạng timeout nên retry — làm sao không tạo 2 vận đơn / trừ tiền 2 lần?
- Dùng **`Idempotency-Key`** (UUID) lưu bảng `idempotency_keys` có **`UNIQUE(tenant_id, key)`**, `request_hash`, trạng thái `PROCESSING / COMPLETED` và `response_body`:
  - Request đầu `INSERT` với `PROCESSING`, chạy xong cập nhật `COMPLETED` + `response_body`.
  - Request trùng đụng `UNIQUE (23505)`: nếu `COMPLETED` → trả nguyên response cũ; nếu `PROCESSING` → trả `409` *(kèm `locked_until` chống kẹt khi server chết)*; nếu khác `request_hash` → trả `422`.
  - Truyền luôn `idempotency_key` sang API 3PL / cổng thanh toán.

### 6. Worker gọi API sàn/3PL gặp `429 Rate Limit`, `503`/timeout và `400 sai địa chỉ` — xử lý thế nào để không tắc Queue và không Retry Storm?
- **Phân loại lỗi (BẮT BUỘC nhớ):**
  - *Lỗi tạm (`429`, `500/502/503/504`, timeout):* Retry có giới hạn (`attempts: 5`) kèm **Exponential Backoff + Full Jitter** (giãn dần 2s → 4s → 8s + ngẫu nhiên; gặp `429` tôn trọng header `Retry-After`).
  - *Lỗi dữ liệu cố định (`400`, `422` sai địa chỉ/SKU):* **KHÔNG retry!** Ném **`UnrecoverableError`** trong BullMQ để dừng ngay, đẩy vào **Dead-Letter Queue (DLQ)** + bắn cảnh báo vận hành sửa (tránh **Poison Pill** làm tắc queue). *(Riêng `401` hết hạn OAuth token thì kích hoạt luồng refresh token).*
- **Chống sập dây chuyền:** Đặt **timeout chặt** (`AbortSignal.timeout` 5–10s) cho mọi HTTP call; **Circuit Breaker** (đối tác lỗi liên tục → mở mạch fail-fast thay vì spam); **Bulkhead / Queue Isolation** tách queue & rate-limit riêng theo ưu tiên và theo từng shop/sàn (1 shop bị rate-limit không làm chết các shop khác).

### 7. Webhook sàn/3PL bắn trùng 3 lần, bắn ngược thứ tự (`DELIVERED` đến trước `IN_TRANSIT`), hoặc kẻ xấu tự `curl` giả mạo?
- **Đủ 5 lớp bảo vệ Webhook:**
  1. **Chống giả mạo (HMAC):** Bật `{ rawBody: true }` trong NestJS, verify chữ ký **HMAC-SHA256** trên `rawBody` bằng **`crypto.timingSafeEqual`** (cấm dùng `===`).
  2. **Chống Replay:** Kiểm `timestamp` lệch quá 5 phút là từ chối.
  3. **Chống bắn trùng 3 lần:** Chèn `event_id` vào bảng `processed_webhook_events` có **`UNIQUE(provider, event_id)`** (có thể kết hợp Redis chặn nhanh lớp đầu). Nếu trùng → bỏ qua nhưng **vẫn trả `200 OK` nhanh** (trả lỗi là sàn sẽ tiếp tục bắn lặp!).
  4. **Chống ngược thứ tự:** State Machine một chiều (`WHERE status IN (...)`) hoặc đối chiếu mốc thời gian sự kiện để trạng thái cũ không ghi đè trạng thái mới.
  5. **Lưới an toàn mất Webhook:** Lưu raw payload → trả `200 OK` ngay rồi đẩy Queue xử lý nền; cộng thêm **Reconciliation Job** định kỳ kéo bù phòng lúc server chết mất webhook.

### 8. Cron job `@Cron('*/5 * * * *')` kéo đơn từ Amazon chạy trên 3 container NestJS → kéo trùng 3 lần?
- `@nestjs/schedule` chạy độc lập trên RAM từng container.
- **3 lớp xử lý:** (1) Tốt nhất chuyển sang **BullMQ Repeatable Job / Job Scheduler** tập trung trên Redis (hoặc tách **1 Scheduler service riêng / K8s CronJob**); (2) Nếu giữ `@Cron` thì dùng Distributed Lock (`SET key NX EX` hoặc `pg_try_advisory_lock`); (3) Chốt cuối ở DB: **`UNIQUE(channel, external_order_id)`** + upsert `ON CONFLICT` để dù chạy trùng vẫn idempotent.

### 9. Import/Export file CSV 1 triệu dòng trên server 512MB RAM & Batch Job 10.000+ bản ghi bị timeout?
- **File 1 triệu dòng:** Cấm `readFileSync` hay `findMany()` load hết vào RAM. Đẩy vào **BullMQ worker** chạy nền (cập nhật `%` tiến độ lên UI qua `job.updateProgress`), dùng **`stream/promises` `pipeline()`** (tự xử lý **Backpressure** nên RAM giữ vài chục MB) đọc từng dòng, gom lô **500–1.000 dòng** rồi **bulk insert/upsert**. Export xong đẩy S3/R2 trả link tải.
- **Batch job lớn (vá 🟡 09/11):** Không tăng timeout mù quáng! Dùng **Cursor Pagination (`WHERE id > lastId ORDER BY id ASC LIMIT 500`)**, lưu **checkpoint** để resume nếu đứt giữa chừng, và hỗ trợ tham số `fromDate/toDate` để **backfill** tự động + gửi cảnh báo khi có lỗi.

### 10. Deep Pagination bảng 50 triệu đơn hàng (`OFFSET 500000` chậm 4s) & Soft Delete trùng `UNIQUE`?
- **Deep Pagination:** `OFFSET 500000` vẫn phải đọc & vứt 500.000 dòng (`O(N)`). Đổi sang **Cursor/Keyset Pagination** với Composite Index `(created_at DESC, id DESC)`: `WHERE (created_at, id) < ($lastCreatedAt, $lastId) LIMIT 20` → nhảy thẳng B-Tree (`O(log N)`), dùng thêm `id` làm tie-breaker khi nhiều đơn trùng mili-giây.
- **Soft Delete + `UNIQUE`:** Không đặt `UNIQUE(sku_code, deleted_at)` vì trong SQL `NULL != NULL` (2 bản ghi sống cùng `NULL` không bị chặn). Dùng **Partial Unique Index** của PostgreSQL: `CREATE UNIQUE INDEX uq_active_sku ON skus (tenant_id, sku_code) WHERE deleted_at IS NULL;`.

### 11. Redis làm Cache vs Redis làm Queue (BullMQ) & Đồng bộ Cache với DB?
- **Bắt buộc tách 2 instance Redis:** Redis làm **Cache** để `maxmemory-policy allkeys-lru` (đầy thì đuổi key ít dùng); Redis làm **Queue (BullMQ)** bắt buộc **`noeviction` + bật AOF** (cấm tự xóa mất job!) và bật `removeOnComplete` tránh đầy RAM.
- **Đồng bộ DB ↔ Cache:** Chọn **Update DB trước → Delete Cache sau** (Cache-Aside) + luôn có **TTL** (tránh race condition ghi đè giá cũ). Khi key nóng hết TTL bị 10.000 request đập DB (**Cache Stampede**) → chặn bằng Redis Mutex Lock (`SET NX PX`) hoặc Stale-While-Revalidate. *(Lưu ý: trừ tồn kho thật **không bao giờ** chỉ đọc cache — luôn chốt ở DB/Redis atomic!)*

### 12. Hai tình huống Debug Production kinh điển
- **Tình huống A — API `/healthz` bỗng chậm 6s, DB rảnh, CPU Node.js 100%:** Là **Event Loop Blocking** (parse JSON quá lớn, ReDoS, hàm `*Sync`, vòng lặp nặng — nhớ: bọc `async/Promise` vẫn block!). Đo bằng `monitorEventLoopDelay` + CPU Flamegraph (`--cpu-prof`), đổi sang async / `worker_threads` / worker queue riêng.
- **Tình huống B — Vận hành báo đơn hàng tính sai tổng / lệch tồn trên production:** (1) Tiếp nhận & khoanh vùng theo `orderId` + `requestId`/`correlationId`, kiểm tra deploy/config gần nhất; (2) Soi log + payload gốc + **snapshot cấu hình/giá tại thời điểm đặt đơn** (không chỉ nhìn cấu hình hiện tại vì admin có thể đã sửa sau đó); (3) Tái hiện & viết test trên staging (không sửa mò trên PROD) → hotfix + đối soát bù dữ liệu.

---

# PHẦN 4 — LIST CÂU HỎI NGƯỢC (HỎI LẠI ANH XUÂN ĐẠT & HR)

*(Chọn **3–4 câu** hỏi ở cuối buổi — vừa thể hiện tìm hiểu kỹ HEMIDI, vừa lấy đủ thông tin để quyết định nếu có offer!)*

### Nhóm 1 — Hỏi Anh Xuân Đạt (Sản phẩm, Kỹ thuật & Team — chọn 2–3 câu)
1. *(Khớp sản phẩm):* **"Dạ vị trí Junior NodeJS này sẽ tham gia trực tiếp vào mảng Selling Sync (đồng bộ đơn hàng, tồn kho, vận chuyển đa sàn) hay một hệ thống khác trong hệ sinh thái HEMIDI ạ?"**
2. *(Thách thức thực tế):* **"Hiện tại trong luồng đồng bộ với các sàn TMĐT hoặc đối tác vận chuyển, bài toán kỹ thuật nào mà team Backend đang tập trung giải quyết nhất (ví dụ rate limit của sàn, đồng bộ tồn kho realtime hay độ ổn định background job) ạ?"**
3. *(Team, AI & thử việc):* **"Team Backend mình hiện có mấy anh em, quy trình review code/ứng dụng AI trong team đang làm thế nào, và trong 2 tháng thử việc anh kỳ vọng một bạn Junior đạt được cột mốc nào ạ?"**

### Nhóm 2 — Hỏi cuối buổi / HR Ms. Trang (Quyền lợi & Chốt level — chọn 2 câu)
4. *(Chốt level Junior, lương & lịch làm):* **"Em có thấy trong thư mời ghi vị trí Junior NodeJS (và có một dòng ghi Fresher) nên em muốn xác nhận lại cho chắc là mình đang phỏng vấn theo vị trí và khung lương Junior 13–15 triệu đúng không ạ? Khung này là Gross hay Net, mức thử việc thế nào, và lịch làm việc bên mình là T2–T6 hay có Thứ 7 ạ?"**
5. *(Vòng tiếp theo & ngày trả lương):* **"Sau buổi hôm nay quy trình còn vòng nào nữa không ạ, và thông thường khoảng mấy ngày thì có kết quả ạ?"**

---

# PHẦN 5 — TỜ RÀ 5 PHÚT LÚC 08:45 (CHỈ NHÌN CỤM TỪ KHÓA!)

- **Mở:** 1 năm 8 tháng · NestJS/PG · TADALABS (POS + OmniChat ERPNext) · TTVH (100+ hợp đồng xuất SAP B1 đúng kỳ không trùng + n8n đối soát iPOS qua 6 DB trung gian tiết kiệm 1–2h/ngày) · HEMIDI (**Selling Sync** + **AI có kỷ luật**).
- **Base:** Event Loop **`timers → poll → check`**, **`nextTick` trước `Promise`** · Race Condition Node: **xen kẽ `await` + nhiều container** · NestJS: **`Middleware → Guard → Interceptor → Pipe → Controller → Filter`** · `ValidationPipe({ whitelist, forbidNonWhitelisted, transform })` · `Promise.allSettled` cho 4 sàn · `NUMERIC` cho tiền · PG mặc định `READ COMMITTED` · TypeORM 3 ý ngắn (**`synchronize: false`**, transaction ngắn, tránh N+1 — **cấm nói "nhờ AI"**).
- **Thực tế:** Tồn kho `on_hand / reserved / available` + **`stock >= qty`** + `CHECK` + **Redis Lua Script trước BullMQ** · 5 SKU = **Lock Ordering (`ORDER BY sku_id ASC`)** · Hủy vs Shipped = **`WHERE status IN (...)`** · Cấm API 3PL trong TX (**cạn pool, giữ lock lâu, False Atomicity**) + **Transactional Outbox** · Retry **`429/503` Backoff+Jitter** vs **`400` `UnrecoverableError` → DLQ** · Webhook = **`rawBody` + HMAC `timingSafeEqual` + timestamp + `event_id UNIQUE` + trả `200 OK` nhanh** · File 1M dòng = **`stream.pipeline` (backpressure) + lô 1.000 + BullMQ % UI** · Memory leak = **GC không thu hồi + 3 Heap Snapshot trên staging**.
- **Bảo mật & AI:** JWT = **`base64url` + `jwt.sign/verify` (không `decode` cho auth) + `token_version` Redis** · IDOR = **`WHERE id = :id AND seller_id = :sellerId` từ JWT → `404`** · AI = **4 chốt chặn (Contract-first → soi `git diff` → test nhánh lỗi → cấm dán secret/token)**.
- **Hậu cần:** 2 bản CV in + sổ bút · Xuất phát **09:00** → **483 Nguyễn Oanh, Gò Vấp** · Hít thở sâu, nói chậm, rõ!
