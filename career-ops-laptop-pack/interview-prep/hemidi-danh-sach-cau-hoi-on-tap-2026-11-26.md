# Danh Sách Câu Hỏi Cần Ôn Tập — Phỏng Vấn HEMIDI (26/11/2026)

- **Nguồn đối chiếu:** [hemidi-junior-nodejs-developer-onsite-2026-11-26.md](./sessions/hemidi-junior-nodejs-developer-onsite-2026-11-26.md) (40 phút 38 giây, 235 lượt lời)
- **Người phỏng vấn:** **Anh Xuân Đạt** (Lead Dev) & **Anh Vương** (Sub-lead)
- **Mục tiêu:** Dùng làm checklist ôn tập dứt điểm các lỗ hổng kỹ thuật nền tảng trước các buổi phỏng vấn tiếp theo (gần khu Trần Não / Bình Thạnh / Q1 / Q3 / Phú Nhuận).

---

## Mục lục ôn tập nhanh

- **Nhóm 1 (🔴 8 câu bắt buộc sửa dứt điểm):** Trả lời sai ngược, quên kiến thức, hoặc trả lời "do AI / người khác làm".
- **Nhóm 2 (🟠 7 câu cần chuốt lại khung trả lời):** Trả lời được một phần nhưng còn bị động, ngập ngừng hoặc thiếu từ khóa kỹ thuật.
- **Nhóm 3 (🟢 3 câu đã làm tốt):** Giữ làm khung mẫu chuẩn và chỉ bổ sung thêm 1–2 ý nâng cấp.

---

## NHÓM 1: 🔴 8 câu mất điểm nặng — Ưu tiên ôn số 1

### - [ ] Câu 1 (`07:22 -> 08:11`) — Cấu trúc & Format của File SQL Migration
- **Người hỏi:** Anh Vương (Sub-lead)
- **Câu hỏi nguyên văn:**
  - *"SQL thì... migration sao? Em có thể mô tả một cấu trúc một file migration không?"*
  - *"Thế... toàn bộ migration là do AI gen, hay là... khi mà tạo file migration là như nào?"*
  - *"Tức là nó sẽ không có theo format của... [name file / name type] do migration tạo ra đúng không?"*
- **Thực tế lúc PV:** Nói *"cái này em sử dụng AI hỗ trợ làm nên cũng không có nhớ phần migration nữa"*, rồi câu format không rõ ý nên đáp *"Dạ đúng ạ"* (anh Vương lắc đầu).
- **Kiến thức cốt lõi cần nắm:**
  1. **Tại sao phải có Migration:** Quản lý thay đổi schema DB theo version (ai cũng chạy lại được đúng thứ tự từ dev → staging → prod), không sửa tay trực tiếp trên DB production.
  2. **Cấu trúc file Migration chuẩn:**
     - **Tên file có timestamp chuẩn do CLI sinh** (TypeORM: `1732600000000-CreateOrdersTable.ts`; Prisma: `20261126_create_orders/migration.sql`) để engine biết thứ tự chạy và ghi nhận vào bảng lịch sử (`migrations` / `_prisma_migrations`) — không tự đặt tên bừa hay để AI tự bịa timestamp.
     - **Trong TypeORM:** Có class implements `MigrationInterface` với 2 hàm **`up(queryRunner)`** (thực thi thay đổi, ví dụ `CREATE TABLE`, `ALTER TABLE`) và **`down(queryRunner)`** (hoàn tác / rollback ngược lại, ví dụ `DROP TABLE`).
     - **Quy trình chuẩn:** Sửa Entity/Schema → chạy lệnh CLI sinh migration (`typeorm migration:generate` hoặc `prisma migrate dev`) → **đọc lại SQL trong file migration** (kiểm tra có vô tình `DROP COLUMN` mất dữ liệu không) → chạy `migration:run` trên prod (tuyệt đối đặt `synchronize: false` trên production).
- **Câu chốt mẫu 30 giây:** *"File migration luôn có timestamp do CLI sinh để đảm bảo thứ tự chạy và lưu vết vào bảng lịch sử migration. Ví dụ ở TypeORM sẽ có 2 hàm `up` để áp dụng thay đổi schema và `down` để rollback khi cần. Dù dùng AI hỗ trợ phân tích hay viết câu lệnh, em vẫn phải tạo file bằng CLI và đọc soát kỹ phần `up`/`down` trước khi chạy để tránh mất dữ liệu production."*

---

### - [ ] Câu 2 (`09:11 -> 09:50`) — Tại sao dùng WebSocket mà không dùng Server-Sent Events (SSE)?
- **Người hỏi:** Anh Vương (Sub-lead)
- **Câu hỏi nguyên văn:**
  - *"Thế em có làm về cái phần chat đa kênh sử dụng Socket? Tại sao em dùng Socket mà không sử dụng mô hình khác như Server-Sent Events?"*
  - *"Vậy em có hiểu tại sao không? Hoặc biết bản chất của cái việc chọn... so sánh?"*
- **Thực tế lúc PV:** Đáp *"cái này là phần stack của tech lead quyết định, em follow theo"*, hỏi bản chất thì đáp *"Dạ không ạ"*.
- **Kiến thức cốt lõi cần nắm:**
  - **WebSocket (Socket.IO):** Giao tiếp **2 chiều (full-duplex)** qua kết nối TCP nâng cấp (`ws://` / `wss://`), gửi được cả text lẫn binary. Phù hợp bài toán cần tương tác liên tục 2 chiều như **chat (gửi tin, nhận tin, typing, online presence), game, chỉnh sửa đồng thời**.
  - **Server-Sent Events (SSE):** Giao tiếp **1 chiều (Server → Client)** chạy trực tiếp trên **HTTP chuẩn (`text/event-stream`)**, trình duyệt tự động reconnect có sẵn (`EventSource`), nhẹ và đi qua proxy/firewall dễ hơn. Phù hợp **notification, live feed, tiến độ job %, streaming phản hồi AI**.
  - **Nhược điểm SSE so với WS:** Chỉ 1 chiều (client muốn gửi gì phải gọi HTTP POST riêng), giới hạn số kết nối đồng thời trên HTTP/1.1 (~6 tab/domain), không gửi được binary trực tiếp.
- **Câu chốt mẫu 30 giây:** *"Khác biệt cốt lõi là WebSocket hỗ trợ giao tiếp **2 chiều full-duplex** nên phù hợp cho hệ thống chat liên tục hai bên như OmniChat (nhận tin từ khách, gửi tin nhắn trả lời, trạng thái đang gõ/online). Còn SSE chỉ là luồng **1 chiều từ server đẩy xuống client** qua HTTP, nhẹ và có sẵn auto-reconnect, hợp hơn cho thông báo một chiều hoặc stream kết quả AI."*

---

### - [ ] Câu 3 (`10:00 -> 11:36`) — Luồng hoạt động OAuth2 / OIDC / Microsoft Azure SSO & Refresh Token
- **Người hỏi:** Anh Vương (Sub-lead)
- **Câu hỏi nguyên văn:**
  - *"Muốn hỏi về luồng OAuth2. Em có thể mô tả cái luồng hoạt động của nó không? ... OAuth2, OIDC, luồng Auth ấy... SSO."*
  - *"Có thể mô tả cái luồng... đầu, từ lúc đăng nhập, nhận token rồi refresh như thế nào?"*
- **Thực tế lúc PV:** Mô tả lẫn lộn: bảo *"lấy token của Azure lưu DB làm refresh token, tự sinh access token hệ thống, khi refresh thì dùng refresh token đăng nhập lại ở bên phía Azure"*.
- **Kiến thức cốt lõi cần nắm (Authorization Code Flow + OIDC chuẩn):**
  1. User bấm "Đăng nhập Microsoft" → App chuyển hướng user sang màn hình đăng nhập của Microsoft Azure AD (kèm `client_id`, `redirect_uri`, `scope`, `state` chống CSRF).
  2. User đăng nhập xong → Azure redirect về `redirect_uri` của mình kèm một **`authorization_code`** ngắn hạn (1 lần dùng).
  3. **Backend** gọi server-to-server tới token endpoint của Azure (gửi `code` + `client_secret`) → Azure trả về **`id_token`** (chứa thông tin user từ OIDC), **`access_token`** (để gọi API phía Microsoft nếu cần) và **`refresh_token`** của Azure.
  4. Backend verify `id_token` của Azure → xác định user trong DB nội bộ → **cấp cặp Session/JWT nội bộ** cho FE sử dụng.
  5. **Cơ chế Refresh Token chuẩn:** Khi `access_token` ngắn hạn hết hạn (vd 15 phút), client gửi `refresh_token` lên endpoint `/refresh` (hoặc gọi `grant_type=refresh_token` lên Azure nếu cần token mới của Microsoft) để **đổi lấy token mới mà user không cần đăng nhập lại** (kết hợp Refresh Token Rotation để chống đánh cắp).

---

### - [ ] Câu 4 (`11:39 -> 12:47`) — Các lỗ hổng bảo mật Web cơ bản: CSRF & XSS
- **Người hỏi:** Anh Vương (Sub-lead)
- **Câu hỏi nguyên văn:**
  - *"Thế... mấy lỗi... như CSRF, XSS chưa? ... Các lỗi bảo mật ấy... Em có thể mô tả không?"*
- **Thực tế lúc PV:** Trả lời quên hết / không nhớ, để về xem lại.
- **Kiến thức cốt lõi cần nắm:**
  1. **XSS (Cross-Site Scripting):**
     - *Là gì:* Kẻ tấn công chèn được **mã JavaScript độc hại** vào trang web (qua input comment, tên sản phẩm, URL param không lọc) để chạy trên trình duyệt của nạn nhân → đánh cắp token/cookie hoặc thao tác giả mạo dưới danh nghĩa nạn nhân.
     - *Cách chống:* Escape/encode dữ liệu khi render (React mặc định escape `{text}`, tránh lạm dụng `dangerouslySetInnerHTML` — nếu bắt buộc render HTML thì lọc qua `DOMPurify`), bật **Content-Security-Policy (CSP)**, và lưu token nhạy cảm trong cookie **`HttpOnly`** để JS không đọc được qua `document.cookie`.
  2. **CSRF (Cross-Site Request Forgery):**
     - *Là gì:* Lợi dụng việc trình duyệt **tự động đính kèm cookie phiên đăng nhập**; kẻ tấn công dụ user đang đăng nhập trang A bấm vào link/form ở trang B để âm thầm gửi request (vd chuyển tiền, đổi mật khẩu) tới trang A.
     - *Cách chống:* Đặt thuộc tính cookie **`SameSite=Lax`** hoặc **`Strict`**, dùng **CSRF Token** (anti-CSRF token sinh theo session mà site ngoài không đọc được), hoặc xác thực qua **`Authorization: Bearer <token>` header** (trình duyệt không tự gửi header này từ domain lạ).

---

### - [ ] Câu 5 (`20:34 -> 21:13`) — Kiến trúc JWT & Câu bẫy *"JWT có mã hóa không?"*
- **Người hỏi:** Anh Vương (Sub-lead)
- **Câu hỏi nguyên văn:**
  - *"Bạn mô phỏng kiến trúc của JWT đi."*
  - *"Vậy JWT có mã hóa không?"*
- **Thực tế lúc PV:** Nêu đúng 3 phần `header.payload.signature`, nhưng nói *"payload được băm ra"* và dính bẫy đáp **`"Có anh"`** khi bị hỏi JWT có mã hóa không.
- **Kiến thức cốt lõi cần nắm:**
  - **Cấu trúc 3 phần ngăn cách bởi dấu `.`:**
    1. `Header`: Thuật toán ký (`HS256`, `RS256`) + loại token (`JWT`) → **Encode Base64URL**.
    2. `Payload`: Các claims (`sub`, `role`, `iat`, `exp`) → **Encode Base64URL** *(tuyệt đối không nhét mật khẩu hay bí mật vào đây)*.
    3. `Signature`: Lấy `Base64URL(Header) + "." + Base64URL(Payload)` **ký (hash/sign)** bằng `secret_key` (HMAC-SHA256) hoặc `private_key` (RSA) để đảm bảo **tính toàn vẹn (không bị sửa dọc đường)** và **xác thực nguồn phát hành**.
  - **JWT (dạng phổ biến JWS) CÓ MÃ HÓA KHÔNG?** → **KHÔNG!** Base64URL chỉ là **encoding**, bất kỳ ai cầm chuỗi token đều decode đọc được `Header` và `Payload` trong 1 giây. *(Chỉ biến thể hiếm gặp **JWE — JSON Web Encryption** mới mã hóa payload).*
  - **Cách thu hồi (Logout mọi thiết bị / Lộ token):** Lưu `token_version` hoặc blacklist `jti` trong Redis (vì JWT bản chất stateless nên tự nó không hủy trước hạn `exp` được).

---

### - [ ] Câu 6 (`26:59 -> 27:10`) — Outbox Design Pattern & Saga Pattern
- **Người hỏi:** Anh Vương (Sub-lead)
- **Câu hỏi nguyên văn:**
  - *"Bạn có biết về Outbox design với lại Saga không? ... Saga và Outbox."*
- **Thực tế lúc PV:** Trả lời *"Outbox... ừm... không ạ."*
- **Kiến thức cốt lõi cần nắm (rất sát với Selling Sync):**
  1. **Transactional Outbox Pattern:**
     - *Vấn đề:* Khi tạo đơn xong (`COMMIT` vào Postgres) rồi mới đẩy job sang Redis/BullMQ hoặc gọi API ngoài — nếu DB commit xong mà server sập / Redis rớt ngay trước khi push queue thì **mất sự kiện vĩnh viễn**. Nếu đẩy queue trước rồi DB rollback thì sinh **sự kiện ma**.
     - *Giải pháp:* Tạo thêm bảng `outbox_events` ngay trong **cùng DB**. Trong **cùng 1 DB Transaction**, vừa ghi bảng `orders` vừa `INSERT` sự kiện vào bảng `outbox_events` (`status = PENDING`). Sau đó 1 worker định kỳ (hoặc Debezium CDC) đọc bảng `outbox_events` đẩy sang BullMQ/Kafka/3PL và đánh dấu `PROCESSED` (kết hợp Idempotency ở bên nhận).
  2. **Saga Pattern:**
     - *Vấn đề:* Một quy trình nghiệp vụ trải qua nhiều service/bên thứ 3 (VD: Giữ tồn kho → Trừ tiền → Tạo vận đơn 3PL → Đồng bộ tồn lên Amazon), không thể gói chung trong 1 DB ACID Transaction.
     - *Giải pháp:* Chia thành chuỗi các **local transaction** (`T1 -> T2 -> T3`). Nếu bước `T3` (tạo vận đơn) thất bại thì hệ thống tự động chạy chuỗi **Compensating Transaction (giao dịch bù trừ)** ngược lại (`C2`: hoàn tiền, `C1`: nhả tồn kho đã giữ) để đưa dữ liệu về trạng thái nhất quán cuối cùng (*Eventual Consistency*). Có 2 kiểu triển khai: **Choreography** (bắn event qua broker) và **Orchestration** (có 1 Orchestrator điều phối trung tâm).

---

### - [ ] Câu 7 (`31:51 -> 32:56`) — Có bao nhiêu phép JOIN trong SQL? Phân biệt `INNER` vs `OUTER` / `LEFT` / `RIGHT`
- **Người hỏi:** Anh Vương (Sub-lead)
- **Câu hỏi nguyên văn:**
  - *"Rồi trong SQL là có bao nhiêu phép JOIN? Có thể kể tên."*
  - *"Còn LEFT JOIN với RIGHT JOIN thì sao?"*
  - *"Vậy INNER với OUTER nó khác gì?"*
- **Thực tế lúc PV:** Kể *"3 phép: JOIN, INNER JOIN, OUTER JOIN"* và **nói ngược 180°**: bảo `INNER` sinh NULL bên B, còn `OUTER` bỏ NULL luôn.
- **Kiến thức cốt lõi cần nhớ vĩnh viễn (không bao giờ nhầm nữa):**
  - Trong SQL có **5 loại JOIN phổ biến** (`JOIN` mặc định chính là viết tắt của `INNER JOIN`):
    1. **`INNER JOIN`:** Chỉ lấy các dòng **khớp ở cả bảng A và bảng B**. Bảng nào không khớp thì **bị loại bỏ**, KHÔNG sinh NULL do lệch bảng.
    2. **`LEFT (OUTER) JOIN`:** Giữ **toàn bộ dòng bảng bên trái (A)** + phần khớp bên B; dòng nào của A không có bên B thì các cột của B mang giá trị **`NULL`**.
    3. **`RIGHT (OUTER) JOIN`:** Ngược lại — giữ **toàn bộ dòng bảng bên phải (B)**; dòng nào không khớp bên A thì cột của A là **`NULL`**.
    4. **`FULL (OUTER) JOIN`:** Giữ **toàn bộ dòng của cả A và B**; bên nào thiếu thì điền **`NULL`**.
    5. **`CROSS JOIN`:** Tích Đề-các (mỗi dòng của A ghép với mọi dòng của B, `N x M` dòng).
  - *Mẹo nhớ:* **`INNER` = Giao nhau (bỏ lẻ); `OUTER` = Lấy ra ngoài (giữ lẻ + điền `NULL`)**. `LEFT / RIGHT / FULL` đều thuộc nhóm **`OUTER JOIN`**.

---

### - [ ] Câu 8 (`33:07 -> 33:41`) — Trong SQL, `NULL` có bằng `NULL` không? Tại sao?
- **Người hỏi:** Anh Vương (Sub-lead)
- **Câu hỏi nguyên văn:**
  - *"Trong SQL thì NULL có bằng NULL không? Tại sao?"*
- **Thực tế lúc PV:** Trả lời đúng là *"không"*, nhưng giải thích sai: *"NULL này nó còn có nhiều kiểu dữ liệu khác nữa"*.
- **Kiến thức cốt lõi cần nắm:**
  - **Kết quả:** **KHÔNG** (`NULL = NULL` không trả về `TRUE`, mà trả về **`UNKNOWN`**; trong điều kiện `WHERE`, `UNKNOWN` bị coi như không thỏa nên không trả ra dòng nào).
  - **Tại sao:** Vì trong SQL, `NULL` **không phải một giá trị** (không phải `0`, không phải chuỗi rỗng `""`), mà biểu thị **"chưa biết / không có giá trị" (Unknown)**. Hai thứ chưa biết thì không thể khẳng định là bằng nhau được — SQL dùng **logic 3 giá trị (Three-Valued Logic: `TRUE`, `FALSE`, `UNKNOWN`)**.
  - **Cách xử lý đúng:**
    - Dùng **`IS NULL`** hoặc **`IS NOT NULL`** để kiểm tra NULL.
    - Muốn so sánh coi 2 giá trị `NULL` là bằng nhau (null-safe) trong PostgreSQL dùng **`IS NOT DISTINCT FROM`** (hoặc `COALESCE(...)`).

---

## NHÓM 2: 🟠 7 câu cần chuốt lại khung trả lời (còn bị động, ngập ngừng hoặc thiếu ý)

### - [ ] Câu 9 (`13:38 -> 14:44`) — Debug lỗi code AI trên Production, Docker & Đọc Log ở đâu?
- **Người hỏi:** Anh Xuân Đạt (Lead Dev)
- **Câu hỏi nguyên văn:**
  - *"Việc code AI sinh ra em có tự tin là ví dụ gặp bug thì em biết được chính xác cái hàm nào nó chạy lỗi không? Để đặt log, debug lỗi không?"*
  - *"Và em có sử dụng Docker không? ... Làm sao đồng bộ hóa giữa local với server production không sử dụng Docker thì check bug / đọc log ở đâu?"*
- **Thực tế lúc PV:** Bảo kiểm tra network API trên trình duyệt rồi về staging/local test; trên production vì không nắm triển khai nên *"nhờ anh lead hỗ trợ gửi log qua"*.
- **Ý cần chuốt lại:**
  - **Đọc log / định vị lỗi:** Bắt lỗi backend qua **Structured Logging** (Pino/Winston JSON log có kèm `request_id` / `correlation_id`, `user_id`, payload rút gọn, và **stack trace** chỉ thẳng file + hàm + dòng lỗi).
  - **Với Docker / Server:** Local dùng `docker compose` để chạy đúng phiên bản Node/Postgres/Redis giống staging/prod (hạn chế lệch môi trường). Khi lỗi trên prod, chủ động dùng `docker logs -f --tail 200 <container>` (hoặc xem dashboard log tập trung như Loki/Grafana/CloudWatch/Sentry) thay vì chỉ ngồi chờ người khác copy log gửi qua.

---

### - [ ] Câu 10 (`19:26 -> 20:07`) — Xử lý Realtime khi sàn TMĐT thay đổi sản phẩm / đơn hàng / chứng từ
- **Người hỏi:** Anh Vương (Sub-lead)
- **Câu hỏi nguyên văn:**
  - *"Cập nhật về từ sàn đó thì cần tính realtime. Thì bên sàn nó thay đổi một cái sản phẩm, hóa đơn chứng từ bên em xử lý dữ liệu như nào?"*
- **Thực tế lúc PV:** Bật được đúng từ khóa **Webhook**, nhưng dừng ngay vì giải thích mình chỉ làm phần chat.
- **Ý cần chuốt lại (khớp luôn bài toán `raw DB -> main DB` của Selling Sync):**
  1. Sàn bắn **Webhook** về endpoint của mình → bước 1: **Verify chữ ký HMAC-SHA256** trên `rawBody` (dùng `crypto.timingSafeEqual`) + check timestamp để chống giả mạo/replay.
  2. Lưu nguyên payload thô vào **`raw DB`** (hoặc ghi log + check **`idempotency_key` / `event_id` UNIQUE** để chống sàn bắn trùng nhiều lần) rồi **trả `200 OK` ngay lập tức** (tránh sàn timeout retry).
  3. Đẩy job vào **BullMQ** chạy worker ngầm transform dữ liệu từ `raw DB` cập nhật sang **`main DB`** (kèm reconcile định kỳ bằng polling API phòng trường hợp webhook của sàn bị rớt) → cuối cùng đẩy WebSocket/SSE báo UI cập nhật.

---

### - [ ] Câu 11 (`21:28 -> 24:41`) — So sánh Harness `Claude Code` vs `Oh My Pi` vs `Pi` & Vấn đề Ban Account
- **Người hỏi:** Anh Vương (Sub-lead)
- **Câu hỏi nguyên văn:**
  - *"So sánh giữa ba cái: Claude Code, Oh My Pi với lại Pi theo cái harness của giữa ba cái công cụ này."*
  - *"Cái việc mà gắn vào Oh My Pi á thì nó luôn hỗ trợ, nhưng mà... em không sợ ban à?"*
- **Thực tế lúc PV:** Ngập ngừng hơn 2 phút, quên tên slot/role trong OMP, và kể thật chuyện bị Claude và Anti quét ban tài khoản.
- **Ý cần chuốt lại (trả lời tự tin trong 45 giây, không tự làm lộ rủi ro tuân thủ):**
  - **`Pi` (Core tối giản):** Harness gọn nhẹ, ưu tiên extensibility (skills/extensions/tools tối giản), dễ nhúng và tùy biến từ đầu.
  - **`Oh My Pi (OMP)` (Bản mở rộng / Orchestrator trên nền Pi):** Mạnh ở **multi-provider / multi-model routing theo vai trò** (như `default`, `smol`, `slow`, `plan`, `commit`, `advisor`), hỗ trợ **subagents / task swarm** chạy song song nhiều context độc lập và tích hợp sâu MCP/LSP/tool chuyên dụng.
  - **`Claude Code`:** Harness chính chủ của Anthropic tối ưu sâu riêng cho dòng model Claude (prompt caching, subagent, hooks, permissions, chuẩn mực an toàn cao trong doanh nghiệp).
  - **Về vấn đề quét/ban:** Phân biệt rõ: dùng **API Key trả phí chính thống / tài khoản gói Team của công ty** (OpenAI, Anthropic, Google Cloud/Vertex, OpenRouter) thì hợp lệ 100%, không bao giờ bị ban; chỉ những cách lách OAuth/subscription cá nhân trái ToS mới rủi ro quét — và khi đi làm công ty mình tuân thủ đúng license/API key công ty cấp.

---

### - [ ] Câu 12 (`27:32 -> 31:36`) — Tối ưu SQL trên DB dữ liệu lớn (hàng triệu dòng/ngày) & Kiểm chứng SQL do AI gen
- **Người hỏi:** Anh Xuân Đạt & Anh Vương
- **Câu hỏi nguyên văn:**
  - *"Có tự tin về tối ưu dữ liệu, tối ưu SQL khi mà database mình có dữ liệu lớn?"*
  - *"Hàng ngày luôn có 1 triệu dòng record vào trong DB thì dùng AI gen SQL hay kinh nghiệm cá nhân? Còn phần tính đúng đắn thì verify như thế nào?"*
- **Thực tế lúc PV:** Trả lời tốt phần không đưa data thật cho AI, chạy `ANALYZE` kiểm tra index/buffer và đối chiếu số liệu lịch sử Finance.
- **Ý cần bổ sung để đạt điểm tối đa:**
  - Nêu chuẩn **`EXPLAIN (ANALYZE, BUFFERS)`**: nhìn xem query đang đi **`Index Scan`** hay bị **`Seq Scan`** (quét toàn bảng), chi phí `cost`, `actual time`, `shared hit/read`.
  - Các bẫy & kỹ thuật cho bảng triệu dòng/ngày: **Composite Index đúng thứ tự cột** (cột lọc `=` đứng trước cột range `BETWEEN / >`), tránh viết hàm bọc lên cột có index (vd thay `WHERE DATE(created_at) = ...` bằng range `created_at >= ... AND created_at < ...`), dùng **Cursor/Keyset Pagination** (`WHERE id > last_id LIMIT 1000`) thay vì `OFFSET` càng sâu càng chậm, và **Table Partitioning theo tháng/ngày** hoặc lưu bảng tổng hợp (**Materialized View / Summary table**) cho dashboard.

---

### - [ ] Câu 13 (`33:48 -> 34:13`) — Làm việc với Transaction trong SQL như thế nào?
- **Người hỏi:** Anh Vương (Sub-lead)
- **Câu hỏi nguyên văn:**
  - *"Trong SQL thì làm việc với transaction như thế nào? ... Bắt đầu transaction, rồi begin, rồi khi mà nó lỗi thì xử lý sao?"*
- **Thực tế lúc PV:** Bị khựng lúc đầu vì chưa hiểu ý, sau khi anh Vương nhắc `begin` mới đáp được `rollback` và `commit`.
- **Ý cần chuốt lại thành phản xạ 20 giây:**
  - Bọc các thao tác liên quan (vd: tạo đơn + trừ kho) vào **`BEGIN`** → chạy tuần tự các câu lệnh (trong cùng 1 connection/QueryRunner) → nếu tất cả thành công thì **`COMMIT`**, bất kỳ bước nào lỗi thì **`ROLLBACK`** toàn bộ (hoặc `SAVEPOINT` nếu chỉ rollback một phần) để giữ **ACID** (Atomicity, Consistency, Isolation, Durability). Khi có tranh chấp dữ liệu đồng thời thì kết hợp **`SELECT ... FOR UPDATE`** và giữ transaction **ngắn nhất có thể** (không gọi API mạng bên trong).

---

### - [ ] Câu 14 (`34:27 -> 35:42`) — BullMQ: Xử lý lỗi `429` & Chống trùng khi kéo dữ liệu lại sau 15 phút
- **Người hỏi:** Anh Vương (Sub-lead)
- **Câu hỏi nguyên văn:**
  - *"Nếu bị lỗi giữa chừng trả lỗi 429, thì em xử lý như nào? Thiết kế job như nào?"*
  - *"Kéo lần một cũng data như vậy, 15 phút sau em kéo lại cũng data tương tự thì em xử lý như thế nào?"*
- **Thực tế lúc PV:** Câu `429` mới nói *"cho nó retry lại"* (hơi ngắn); câu sau 15 phút nói đúng `idempotency key` trên Redis nhưng phần diễn giải trả thành công/lỗi hơi rối.
- **Ý cần chuốt lại:**
  1. **Thiết kế BullMQ cho lỗi `429 Rate Limit`:**
     - Bật **`attempts` + `backoff: { type: 'exponential', delay: 2000 }` (+ jitter)** để các job không dội lại cùng 1 giây; nếu API trả header **`Retry-After`**, chủ động dùng `job.moveToDelayed(Date.now() + retryAfterMs)`.
     - Cấu hình **`limiter`** trên Queue/Worker (tối đa X request/giây theo quota của từng sàn) để chặn `429` ngay từ đầu.
     - Phân loại lỗi: `429 / 5xx / timeout` → cho retry; lỗi `400 / 401 / 422` (sai dữ liệu/hết quyền) → ném **`UnrecoverableError`** đẩy thẳng sang Dead Letter Queue (DLQ) & bắn alert.
  2. **Kéo trùng cùng dữ liệu mỗi 15 phút:**
     - **Tầng Queue:** Dùng `jobId` duy nhất theo cửa sổ thời gian/entity (`sync:${shopId}:${cursor}`) để BullMQ tự deduplicate nếu job cũ chưa chạy xong.
     - **Tầng DB (bắt buộc để không lệ thuộc TTL Redis):** Thiết kế bảng với khóa duy nhất `(platform, external_id)` và chạy **`UPSERT` (`INSERT ... ON CONFLICT DO UPDATE`)**, kết hợp so sánh **`payload_hash` hoặc `external_updated_at`** — nếu dữ liệu không đổi thì bỏ qua không ghi lại (no-op), nếu mới hơn thì cập nhật, tuyệt đối không tạo dòng trùng.

---

### - [ ] Câu 15 (`35:43 -> 37:22`) — Điểm TOEIC 475, đọc tài liệu tiếng Anh của sàn & tự viết Spec
- **Người hỏi:** Anh Xuân Đạt & Anh Vương
- **Câu hỏi nguyên văn:**
  - *"Tiếng Anh của em TOEIC 475 này, em thi lâu chưa? ... Nhưng mà sao thấp vậy? Tại vì bên anh nghiệp vụ là phải đọc các tài liệu của bên các sàn, Amazon cơ mà."*
  - *"Thế em có tự tin về việc đọc doc, tài liệu của sàn tiếng Anh không? ... Bên dev tự viết spec luôn."*
- **Thực tế lúc PV:** Nói đọc được và dùng AI/Translate phụ, nhưng lại lỡ nói thêm *"ở TADA thay vì em viết thì có bạn khác viết doc cho em"*.
- **Cách trả lời tốt hơn:** *"Điểm TOEIC 475 chủ yếu do em không luyện phần nghe và mẹo ngữ pháp thi cử, còn việc **đọc API documentation tiếng Anh** (Amazon SP-API, Shopify, Shopee, NestJS, Prisma...) là việc em đọc hằng ngày khi code. Với phần nghiệp vụ dài hoặc thuật ngữ kế toán/logistics lạ, em dùng AI hỗ trợ tóm tắt nhanh để tiết kiệm thời gian nhưng **luôn đối chiếu lại từng schema, field và error code trên tài liệu gốc** để viết spec chuẩn xác cho cả team."*

---

## NHÓM 3: 🟢 3 câu bạn đã làm tốt — Giữ làm mẫu chuẩn & bổ sung điểm cộng

### - [ ] Câu 16 (`03:30 -> 06:17`) — Mô tả tính năng tâm đắc (Chu kỳ thanh toán hợp đồng, Phụ lục, Thanh lý, Gia hạn)
- **Đã làm tốt:** Trình bày rõ nghiệp vụ thật, rành rọt 3 trường hợp (phụ lục đổi tiền / thanh lý / gia hạn) và nguyên tắc khóa chu kỳ đã thanh toán.
- **Điểm cộng thêm:** Mở đầu ngắn gọn theo khung **Bài toán → Kiến trúc DB (bảng `contracts` 1–N `payment_cycles` + bảng `appendices`) → Logic xử lý** trong 45 giây trước khi đi vào chi tiết.

### - [ ] Câu 17 (`08:12 -> 09:01`) — Tool đối soát dữ liệu tự động bằng `n8n` (+ câu hỏi nhắc `Redis`)
- **Đã làm tốt:** Nói rõ xuất phát từ nỗi đau thực tế của kế toán (kiểm tra tay), quy trình làm việc với kế toán lấy edge case, và giờ chạy tự động (8:00 sáng).
- **Lưu ý nhớ sửa:** Khi interviewer hỏi *"Redis với n8n, mô tả tích hợp"*, nhớ **trả lời đủ cả 2 vế** — đừng bỏ quên vế Redis (ví dụ: n8n chạy workflow đối soát theo lịch, còn Redis dùng làm cache/khóa chống chạy chồng job hoặc lưu trạng thái tạm).

### - [ ] Câu 18 (`14:55 -> 17:17` & `18:46 -> 19:26`) — Chống trùng xuất SAP B1, Phụ lục sửa giá kỳ đã xuất & Rate Limit
- **Đã làm tốt:** Trình bày xuất sắc 3 lớp chống trùng (cờ trạng thái + Redis lock + DB Unique Key), phân biệt với `SELECT ... FOR UPDATE`, giữ bất biến kỳ đã xuất bằng cách bù trừ sang kỳ sau, và tách lỗi dữ liệu vs `too many requests`.
- **Điểm cộng thêm:** Nói thêm đúng 1 câu về **atomic lock trong Redis (`SET key value NX EX ttl`)** và giải phóng lock trong `finally` để hoàn thiện tuyệt đối phần kỹ thuật.
