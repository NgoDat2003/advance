# Interview Intel: Minh Trí Consulting — Full-stack Developer

**URL:** N/A (ứng tuyển qua Google Form ngày 29/10/2026; thư mời từ HR Nguyễn Thị Hiếu)
**Legitimacy:** unknown (chưa có report đánh giá)
**Report:** N/A
**Researched:** 2026-11-08
**Sources:** 0 Glassdoor reviews, 0 Blind posts, 4 nguồn khác (email mời của HR, form ứng tuyển kèm CV đã nộp, scout source code trên máy ngày 08/11, repo QA/QC công khai `NgoDat2003/qaqc_fe` và `qaqc_be` đọc ngày 08/11). 4 lượt tìm kiếm web không ra thông tin nào về công ty.
**Audiences covered:** peer-tech, hiring-manager [inferred]

Hợp đồng chuẩn bị (bản thắng của brainstorm --ultra): `plans/reports/brainstorm-261108-1052-minh-tri-interview-prep.md`.

> **Kiểm tra trước khi tập:** tài liệu này soạn theo file `CV_Ngo_Quoc_Dat_Fullstack_Developer.pdf` ở thư mục gốc. File đó sửa lần cuối lúc 16:12 ngày 31/10, tức sau lúc bạn nộp form (10:07 ngày 29/10). Bạn mở lại bản đã upload (bấm "Chỉnh sửa phản hồi" trong email của Google Biểu mẫu) và so 3 chỗ: chức danh và tháng bắt đầu ở TADALABS, số cửa hàng, dòng Công nghệ của từng công ty. Chỗ nào khác thì nói theo bản đã upload, vì anh Dũng cầm bản đó.

> **Đã chốt ngày 08/11: 5 chỗ form nói khác code.** Bạn đã quyết từng chỗ, nên câu nói dưới đây là bản cuối. Các mục khác trong tài liệu đã sửa theo.
>
> 1. ✅ **SSO Microsoft Entra ID: nói là cách đăng nhập của hệ thống, đúng như form** (bạn quyết). Phần bạn làm thật, theo lời bạn kể ngày 08/11: tích hợp thư viện MSAL, mở popup đăng nhập bằng tài khoản công ty, lưu token để đăng nhập. Code đó nằm trên repo công ty, không có trên máy hay trên GitHub của bạn. Chỉ nhận "em làm" cho đúng phần đó. Xác minh token ở backend, chặn người ngoài, làm mới token thì nói theo kiểu "theo chuẩn thì…". Câu nói, các câu hỏi tiếp theo và câu nối khi anh Dũng đối chiếu CV nằm ở mục **SSO** ngay dưới bảng claim.
> 2. ✅ **E2E Playwright: có thật, ở dự án QA/QC. Đây là chỗ mình sửa lại kết luận cũ.** Lần scout trước chỉ quét ổ đĩa nên ghi "không có file test Playwright", và kết luận đó sai. Repo công khai `NgoDat2003/qaqc_fe` (05–06/2026, bạn commit) có bộ Playwright E2E khoảng 50 test, gồm 5 vai trò, một luồng vòng đời QAM → QC → SM → QAM, cùng test phân quyền, test hồi quy, smoke và preflight. Bạn không cần bịa gì, chỉ cần hiểu bộ test của chính mình: đọc mục **E2E Playwright** bên dưới. Giữ E2E ở dự án QA/QC, đừng chuyển sang hệ thống hợp đồng, vì bên đó test bằng Jest. Cypress thì chưa dùng thực tế; câu nói cũng ở mục E2E.
> 3. ✅ **Số năm** (bạn đồng ý). Câu nói: "Dạ 1,5 năm là em tính cả Node.js với Express từ 2024. PostgreSQL em dùng thực tế từ tháng 5 năm nay ở dự án QA/QC, còn NestJS từ tháng 7 ở hệ thống hợp đồng, đều ở TTVH." ETL bị hỏi thì kể phần tích hợp kênh Lazada ở TADALABS (2025) và phần đối soát, xuất SAP ở TTVH (2026).
> 4. ✅ **Dry-run và chữ "transaction" trong form** (bạn đồng ý). Câu nói: "Dạ em tách bằng cách chỉ cho bước chốt được ghi. Bước mô phỏng là API chỉ đọc: gọi hàm tính thuần trên dữ liệu hiện tại, trả về lịch mới và phần chênh lệch. Nó không ghi gì nên không cần transaction, cũng không để lại bản nháp. Bước chốt mới mở transaction: khóa dòng hợp đồng bằng `SELECT … FOR UPDATE`, kiểm tra `updatedAt` để không ghi đè người vừa sửa (409), tính lại bằng đúng hàm đó với mốc khóa mới nhất, xóa và sinh lại các kỳ còn PENDING sau mốc khóa, ghi audit, rồi commit một lần. Lỗi ở bước nào thì rollback hết." Đừng nói "em mở transaction rồi rollback cho phần mô phỏng".
> 5. ✅ **Khóa kỳ và xóa hợp đồng** (bạn quyết: chưa làm là vì chưa kịp, nói cho đúng nghiệp vụ). Câu nói: "Dạ kỳ đã chốt thì không sửa trực tiếp. Kỳ đã xuất SAP không đổi khỏi PAID được (403), điều khoản chi tiền bị khóa (403), phụ lục chỉ sinh lại các kỳ chưa trả sau mốc khóa. Về nghiệp vụ, hợp đồng đã có kỳ xuất SAP thì không được xóa cứng, vì mất dấu vết để đối chiếu với SAP. Muốn kết thúc thì đi qua thanh lý; chỉ hợp đồng tạo nhầm, chưa phát sinh thanh toán mới được xóa. Phần chặn xóa đó em chưa kịp làm trước khi nghỉ. Nếu làm, em kiểm tra ở service trước khi xóa: có kỳ PAID hoặc log xuất SAP thì trả 409 và gợi ý thanh lý. Rồi em đổi khóa ngoại của log xuất từ `ON DELETE CASCADE` sang `ON DELETE RESTRICT` để DB chặn thêm một lớp." Vẫn tránh chữ "mọi".
>
> **Chưa có nguồn** (không phải mâu thuẫn, chỉ kể đúng những gì bạn nhớ chắc): file workflow n8n (tìm chưa hết ổ), con số "1–2 giờ/ngày", "100%", "toàn bộ bill kẹt".

---

## Tờ 1 trang (đọc lại sáng thứ Hai)

**Buổi này là gì.** Thư mời ghi rõ: "để hai bên có thể trao đổi rõ hơn về các yêu cầu kỹ thuật cũng như định hướng công việc". Anh Dũng đã đọc form và CV của bạn rồi mới mời. 30 phút chỉ đủ khoảng 6–10 câu, và gần như chắc chắn bám vào chính những gì bạn viết trong form. Đây là buổi kiểm chứng claim, không phải thi đố.

**5 điều phải nhớ:**

1. **Mở bằng kết quả, rồi mới tới cách làm.** Ví dụ: "Kế toán xuất bút toán sang SAP B1 đúng kỳ, không trùng. Em làm vậy bằng ba lớp…"
2. **Xương sống là phần đã xác minh.** Gồm chống xuất trùng 3 lớp, khóa kỳ đã xuất (403), mốc khóa và Dry-run (API mô phỏng chỉ đọc), lịch thanh toán tự sinh, contract-first (DTO, OpenAPI, Orval), và bộ Playwright E2E ở dự án QA/QC. Phần nào chưa điền thì nói đúng chữ trong form rồi dừng. Năm chỗ form khác code thì nói theo câu ở khối **Đã chốt** đầu tài liệu. Câu hỏi lý thuyết thì nói theo mục **Đáp án miệng chuẩn** ngay dưới.
3. **Số liệu dùng đúng như bản anh Dũng cầm.** Chuỗi **200+** cửa hàng (không phải 300+), 100+ hợp đồng, 1–2 giờ/ngày. Bỏ các chữ "100%" và "toàn bộ" nếu không chứng minh được.
4. **Bí thì:** "Dạ cho em vài giây sắp xếp ý ạ." Sau đó trả lời theo thứ tự: định nghĩa, cách hoạt động, một ví dụ. Không biết thật thì nói: "Phần này em chưa làm thực tế, theo em hiểu thì…, nếu gặp em sẽ…".
5. **Bị vặn mức tự chấm "thiết kế và tối ưu hệ thống"** thì nói phạm vi thật (xem mục Câu hiệu chỉnh). Không tự hạ mức trước khi bị hỏi.

**Tờ từ khóa** (liếc trước giờ vào, không đọc trong lúc nói):

- **Mở:** Fullstack · React/Next.js + NestJS/PostgreSQL · 1 năm 8 tháng · TADALABS ERP/POS · TTVH hợp đồng 100+, SAP B1, n8n.
- **Dự án:** Turborepo · DTO → OpenAPI → Orval · lịch thanh toán (chu kỳ, miễn tiền thuê, fit-out, lẻ ngày) · Dry-run = API `simulate` chỉ đọc, chung hàm tính với lúc lưu · mốc khóa = kỳ đã trả hoặc đã xuất gần nhất · khóa kỳ PAID/403 · chống trùng 3 lớp · `FOR UPDATE` + `updatedAt` (409) · đăng nhập Entra ID qua MSAL (popup, tài khoản công ty), phiên JWT trong cookie httpOnly, RBAC 4 vai trò · đối soát 08:00.
- **Nền:**
  - JWT: header.payload.signature; `verify` khác `decode`. Hệ thống em: access/refresh trong cookie httpOnly, refresh xoay vòng. Token Entra: RS256, xác minh bằng JWKS, kiểm `iss`, `aud`, `exp`.
  - E2E ở QA/QC: khoảng 50 test, 5 vai trò · đăng nhập qua API, mỗi vai trò một context · `data-testid` · runId · `E2E_ALLOW_MUTATION` · trace khi chạy lại.
  - Event loop: timers, poll, check; `nextTick` chạy trước Promise.
  - API v1→v2: expand, migrate, contract.
  - Memory leak: chụp 3 heap snapshot.
  - Hủy request: AbortController, signal.
  - Vòng đời request NestJS: guard, interceptor, pipe.
- **EPM:** NUMERIC · transaction · ON CONFLICT · watermark · materialized view · `SUM() OVER` · EXPLAIN ANALYZE.

---

## Ôn technical 1 giờ: từ nền tới thực tế (09/11)

Lộ trình 1 giờ, đi từ nền tới thực tế. Mỗi khối 15 phút: đọc bảng, che cột phải rồi tự nói lại từng dòng; xong thì mở các câu liên quan, và kết bằng một câu nối với dự án của bạn.

### Khối 1 (15 phút): JavaScript và TypeScript

| Chủ đề | Nói gọn |
|---|---|
| `var`, `let`, `const` | `var` có phạm vi cả hàm và bị kéo lên đầu (hoisting); `let`, `const` có phạm vi trong khối; `const` không gán lại được, nhưng object bên trong vẫn sửa được. |
| `==` và `===` | `==` ép kiểu rồi mới so; `===` so cả kiểu. Luôn dùng `===`. |
| Closure | Hàm nhớ được biến của nơi nó được tạo ra, kể cả khi hàm cha đã chạy xong. Ví dụ hàm đếm, debounce. |
| Promise, async/await | Promise là kết quả sẽ có trong tương lai; async/await là cách viết Promise cho dễ đọc; bắt lỗi bằng try/catch; `Promise.all` chạy song song. |
| `this`, arrow function | `this` tùy vào cách hàm được gọi; arrow function không có `this` riêng mà lấy `this` ở ngoài. |
| `interface` và `type` | Đều mô tả kiểu dữ liệu; `interface` mở rộng được bằng `extends`; `type` làm được union, ví dụ một giá trị là chuỗi hoặc số. |
| `any`, `unknown`, generic | `any` tắt kiểm tra kiểu; `unknown` bắt kiểm tra trước khi dùng. Generic là viết một hàm dùng được cho nhiều kiểu mà vẫn giữ kiểu. |

**Ôn thêm:** Không có câu nào khác cho khối này; đọc kỹ bảng là đủ.

**Nối với dự án:** "Dạ Bên em dùng TypeScript cả frontend lẫn backend; type của API sinh tự động bằng Orval, nên backend đổi API là frontend báo lỗi ngay lúc build."

### Khối 2 (15 phút): Backend với Node.js, NestJS, REST

| Chủ đề | Nói gọn |
|---|---|
| REST | Mỗi tài nguyên có một URL, dùng HTTP method (GET, POST, PUT, DELETE) để thao tác, server không lưu trạng thái giữa các request (stateless). |
| Middleware | Hàm chạy giữa request và handler, gọi `next()` để đi tiếp; dùng để log, xác thực, đọc body. |
| Dependency injection | Class không tự new thứ nó cần, mà khai báo trong constructor, NestJS tạo sẵn và đưa vào. Dễ thay thế, test thì đưa bản giả vào, cả app dùng chung một instance. |
| JwtStrategy (Passport) | Quy định lấy token ở đâu, kiểm chữ ký và hạn bằng key nào, xong trả về user để gắn vào request. `JwtAuthGuard` gắn lên route sẽ chạy strategy này; sai thì trả 401. |
| Queue: BullMQ với Redis | Việc chạy lâu thì đẩy thành job vào hàng đợi trên Redis rồi trả lời ngay; worker chạy nền lấy ra làm, có thử lại, hẹn giờ. Chưa dùng thực tế thì nói "em nắm khái niệm". |

**Ôn thêm:** Event loop (câu 2), JWT (câu 1), vòng đời request NestJS (câu 6) ở **mục 10 câu kỹ thuật**; idempotent, PUT, PATCH, status code (câu 12) ở **mục Đáp án chuẩn**.

**Nối với dự án:** "Dạ Ở hệ thống hợp đồng, `JwtAuthGuard` chạy trước, rồi `PermissionsGuard` kiểm quyền theo 4 vai trò; token nằm trong cookie httpOnly, refresh token xoay vòng."

### Khối 3 (15 phút): Database

| Chủ đề | Nói gọn |
|---|---|
| Khóa chính, khóa ngoại, chuẩn hóa | Khóa chính định danh một dòng; khóa ngoại trỏ sang khóa chính của bảng khác; chuẩn hóa là mỗi thông tin chỉ lưu ở một chỗ. |
| `INNER JOIN` và `LEFT JOIN` | `INNER` chỉ lấy dòng khớp ở cả hai bảng; `LEFT` lấy hết bảng bên trái, không khớp thì cột bên phải là null. |
| `WHERE` và `HAVING` | `WHERE` lọc trước khi gom nhóm; `HAVING` lọc sau `GROUP BY`. |

**Ôn thêm:** Index (câu 13), transaction và isolation level (câu 5), khóa lạc quan và bi quan (câu 4), chống trùng (câu 3) ở **mục Đáp án chuẩn**; lưu tiền bằng NUMERIC (câu 7) ở **mục 10 câu kỹ thuật**.

**Nối với dự án:** "Dạ Bảng kỳ thanh toán có index ghép theo hợp đồng, trạng thái và ngày cuối kỳ; lúc lưu khóa dòng bằng FOR UPDATE và kiểm updatedAt để không ghi đè người vừa sửa (409)."

### Khối 4 (15 phút): Frontend với React, Next.js

| Chủ đề | Nói gọn |
|---|---|
| `props` và `state` | `props` do cha truyền xuống, chỉ đọc; `state` là của chính component, đổi thì component vẽ lại. |
| Virtual DOM, `key` | React vẽ ra cây mới, so với cây cũ, chỉ cập nhật chỗ đổi. `key` giúp nhận ra từng phần tử trong list; dùng id, không dùng index. |
| Controlled và uncontrolled | Controlled là giá trị input nằm trong state; uncontrolled là giá trị nằm ở DOM, đọc qua ref, như React Hook Form. |

**Ôn thêm:** useEffect, server state và client state (câu 15), Next.js (câu 16), XSS và CSRF (câu 14) ở **mục Đáp án chuẩn**; tối ưu render và form (câu 10), cancel request (câu 5) ở **mục 10 câu kỹ thuật**.

**Nối với dự án:** "Dạ Ở POS, giỏ hàng nhiều hóa đơn để Zustand, danh mục sản phẩm để TanStack Query; form hợp đồng dùng React Hook Form với Zod, ràng buộc nhiều ô bằng superRefine."

**Khi bí:** (0) Quên cái mình đã từng dùng, như JWT: xin vài giây, rồi kể nó chạy thế nào trong dự án ("ở hệ thống em, đăng nhập xong thì…"), lý thuyết sẽ nhớ ra dần theo. (1) Nghe chưa rõ thì hỏi lại: "Dạ ý anh là… phải không ạ?". (2) Biết một phần thì nói phần biết: "Dạ phần này em nắm ở mức dùng được; theo em hiểu thì…". (3) Không biết gì thì nói thẳng và nói cách sẽ học: "Dạ cái này em chưa dùng nên chưa nắm; nếu gặp em sẽ đọc tài liệu chính thức và thử một ví dụ nhỏ trước ạ." (4) Bí liền hai câu thì dùng câu hiệu chỉnh rồi kéo về phần mạnh: "Dạ mức đó em chấm theo phần em tự thiết kế và dựng từ đầu là hệ thống hợp đồng; kiến thức nền sâu em đang củng cố thêm. Nếu được, em kể anh cách em xử lý một bài toán thật ở hệ thống đó ạ." Không bịa, không xin lỗi nhiều lần, không nói "em toàn vibe code".

---

## Đáp án miệng chuẩn: 16 câu lý thuyết (08/11)

Mỗi câu viết theo cách hiểu: nói cái ý chính trước, như "nó giải quyết chuyện gì" hay "khác nhau ở chỗ nào", rồi mới tới chi tiết. **Trả lời** là 3–4 ý nói theo thứ tự, khoảng 30–45 giây. **Dễ nhớ** là câu móc để nhớ, không cần nói ra. **Hỏi thêm** là câu hay bị hỏi tiếp. Nói lại bằng lời của bạn, đủ ý là được.

Bị hỏi chi tiết "bên em làm thế nào" thì dùng thêm khối **Đã chốt**, **bảng claim**, **mục SSO** và **mục E2E**.

### Chủ đề anh Dũng dễ hỏi từ form

**1. Dry-run (tính thử trước khi lưu) làm thế nào cho đúng?**

Trả lời:

- Dry-run là cho người dùng xem trước kết quả mà chưa lưu gì. Em tách phần tính và phần lưu thành hai phần riêng.
- Khi xem trước, hệ thống tính lịch thanh toán và tổng tiền cho hợp đồng gốc, phụ lục hay thanh lý để người dùng xem, không ghi gì vào database.
- Khi bấm chốt, hệ thống mở **transaction**, tính lại bằng dữ liệu mới nhất rồi mới lưu.
- Hai bước dùng chung một hàm tính, nên số lưu và số xem trước luôn khớp.

**Dễ nhớ:** Như bấm "xem trước bản in" trước khi in thật.

**Hỏi thêm:**

- *"Lỡ có người sửa hợp đồng giữa lúc xem và lúc chốt thì sao?"* → Lúc xem, client giữ phiên bản của hợp đồng, tức thời điểm cập nhật cuối (updatedAt). Khi chốt thì gửi kèm phiên bản đó lên server. Trong transaction, server so với phiên bản hiện tại: khác nghĩa là đã có người sửa, thì rollback và báo người dùng tải lại bản mới (409). Khớp thì mới tính lại và lưu.
- *"Sao không lưu bản nháp?"* → Em làm theo nhu cầu của người dùng. Hợp đồng nhập lên hệ thống là hợp đồng đã ký xong, nên không có bước soạn hay duyệt nháp; thêm bản nháp chỉ làm thêm thao tác. Bản nháp hợp khi cần lưu dở hoặc duyệt nhiều bước, còn ở đây thì không.

**2. Khóa kỳ (period locking) làm thế nào?**

Trả lời:

- Khóa kỳ là theo nguyên tắc kế toán: kỳ đã chốt, tức đã thanh toán hoặc đã xuất sang kế toán, thì không được thay đổi, vì số liệu đó đã dùng để báo cáo và đối chiếu.
- Về kỹ thuật, trước mọi thao tác ghi, backend kiểm tra kỳ đó đã chốt chưa; chốt rồi thì từ chối và trả lỗi 403.
- Cần điều chỉnh thì không sửa kỳ cũ, mà ghi điều chỉnh vào kỳ đang mở. Bên em là tạo **phụ lục**, hệ thống chỉ tính lại các kỳ chưa thanh toán.

**Dễ nhớ:** Sổ đã ký chốt thì không tẩy xóa; sai thì ghi dòng điều chỉnh ở trang mới.

**Hỏi thêm:**

- *"Có chặn ở database không, ví dụ bằng trigger?"* → Em chưa làm trigger ở database. Hiện mọi thao tác ghi đều đi qua API, nên chặn ở service là đủ cho phạm vi này; em không muốn làm phức tạp khi chưa cần. Nếu sau này có đường ghi khác như script, ETL hay hệ thống khác ghi thẳng vào database, em sẽ thêm trigger hoặc ràng buộc ở database để chặn thêm một lớp.
- *"Sao trả 403 mà không trả 409?"* → 403 là không ai được sửa nữa, bất kể vai trò. Dùng 409 hay 422 cũng được, miễn có mã lỗi riêng để frontend hiện đúng thông báo.

**3. Hai người bấm cùng lúc, chống xử lý trùng thế nào?**

Trả lời:

- Để chặn trùng thì dùng **transaction**, trong đó `SELECT … FOR UPDATE` khóa dòng hợp đồng: request khác muốn sửa dòng đó phải chờ request đầu xong.
- Khóa xong phải kiểm tra lại điều kiện, ví dụ kỳ này đã xuất chưa, rồi mới ghi. Nếu không, request thứ hai chờ xong vẫn ghi trùng.
- Chốt chặn cuối là **unique** ở database, đặt trên đúng thứ không được trùng: tạo hợp đồng thì unique theo mã hợp đồng, xuất theo kỳ thì unique theo hợp đồng và kỳ. Request thứ hai bị từ chối và trả 409.

**Dễ nhớ:** Đặt vé xem phim: một ghế chỉ bán được một lần.

**Hỏi thêm:**

- *"Idempotency key là gì?"* → Là một mã duy nhất client tạo cho mỗi thao tác, ví dụ một UUID, gửi kèm request trong header Idempotency-Key. Server lưu mã đó cùng kết quả. Nếu cùng mã gửi lại, do bấm hai lần hay mạng chập chờn nên gửi lại, server không làm lại mà trả kết quả cũ. Giống mã đơn hàng: gửi lại cùng mã thì không tạo đơn mới.
- *"Idempotency key khác unique chỗ nào?"* → Unique chặn ở database theo dữ liệu nghiệp vụ, trùng thì báo lỗi 409. Idempotency key chặn theo từng lần gọi, gọi lại thì trả đúng kết quả cũ chứ không báo lỗi. Hai cái dùng bổ sung cho nhau.

**4. Khóa lạc quan và khóa bi quan khác gì?**

Trả lời:

- **Khóa bi quan** là khóa trước rồi mới làm, bằng `SELECT … FOR UPDATE`: đang có request xử lý thì request sau phải chờ xong mới chạy tiếp.
- **Khóa lạc quan** thì không khóa, mà thêm cột version hoặc updatedAt. Lúc lưu so giá trị đó với lúc đọc; nếu đã thay đổi thì trả 409 để người dùng tải lại.
- Bi quan hợp với đoạn xử lý ngắn, nhiều người tranh nhau; lạc quan hợp với form mở sửa lâu, ít khi đụng nhau.

**Dễ nhớ:** Bi quan như khóa cửa phòng họp; lạc quan như Git push bị từ chối vì có người push trước.

**Hỏi thêm:**

- *"Deadlock là gì, tránh sao?"* → Là hai transaction mỗi bên giữ một khóa và chờ khóa của bên kia, nên chờ nhau mãi. Tránh bằng cách luôn khóa theo cùng một thứ tự, ví dụ sắp theo id, để khóa lần lượt, và giữ transaction ngắn. PostgreSQL tự phát hiện deadlock và hủy một bên, nên code bắt lỗi rồi thử lại.
- *"Dùng cả hai cùng lúc được không?"* → Được. Lạc quan để không ghi đè người vừa sửa, bi quan cho đoạn tính toán ngắn bên trong transaction.

**5. Transaction và isolation level? PostgreSQL mặc định mức nào?**

Trả lời:

- Transaction là gom nhiều thao tác thành một khối theo **ACID**, làm hết hoặc không làm gì.
- **Isolation level** là quyết định transaction thấy dữ liệu ở thời điểm nào. PostgreSQL có 3 mức.
- **Read Committed** (mặc định) là lấy dữ liệu tại thời điểm thực thi từng câu lệnh, nên đọc lại có thể ra số khác. **Repeatable Read** là lấy dữ liệu tại thời điểm transaction bắt đầu, nên đọc lại vẫn ra cùng số.
- **Serializable** cũng lấy dữ liệu lúc transaction bắt đầu, nhưng kiểm tra thêm: nếu dữ liệu mình đã đọc bị transaction khác sửa song song, làm kết quả có thể sai, thì PostgreSQL hủy một bên để chạy lại.

| Mức | Lấy dữ liệu lúc nào | Đọc lại có ra số khác không |
|---|---|---|
| Read Committed (mặc định) | lúc chạy từng câu lệnh | có thể |
| Repeatable Read | lúc transaction bắt đầu | không |
| Serializable | lúc transaction bắt đầu, kèm kiểm tra xung đột | không; xung đột thì hủy một bên |

**Dễ nhớ:** Ba mức khác nhau ở lúc lấy dữ liệu: từng câu lệnh, đầu transaction, đầu transaction kèm kiểm tra.

**Hỏi thêm:**

- *"ACID là gì?"* → A: làm hết hoặc không làm gì. C: dữ liệu luôn đúng ràng buộc. I: không thấy phần làm dở của nhau. D: commit rồi thì không mất.
- *"Sao không phải 4 mức?"* → Chuẩn SQL có 4 mức, nhưng Read Uncommitted trong PostgreSQL chạy y như Read Committed, nên thực tế còn 3.
- *"Khi nào dùng mức nào?"* → Read Committed cho hầu hết trường hợp, cộng với khóa đúng dòng cần khóa. Repeatable Read cho báo cáo cần nhiều câu query nhất quán. Serializable khi quy tắc nằm trên nhiều dòng mà không có ràng buộc nào chặn sẵn, ví dụ tổng tỷ lệ phân bổ không được vượt 100%.

**6. Dữ liệu tài chính đã phát sinh có được xóa không?**

Trả lời:

- Dữ liệu tài chính không được xóa cứng, vì cần giữ lịch sử để đối chiếu.
- Cần xóa thì chỉ đánh dấu là đã xóa (**soft delete**), dữ liệu vẫn còn.
- Còn số đã ghi sổ mà bị sai thì không xóa, cũng không sửa, mà ghi thêm một **bút toán đảo**; muốn kết thúc hợp đồng thì đi qua thanh lý.

**Dễ nhớ:** Tài chính chỉ ghi thêm, không xóa.

**Hỏi thêm:**

- *"Soft delete có nhược điểm gì?"* → Dữ liệu vẫn nằm đó, nên query nào cũng phải nhớ lọc bản đã xóa.
- *"Database có chặn thêm được không?"* → Có: đặt khóa ngoại `ON DELETE RESTRICT`, còn dữ liệu con thì database không cho xóa dữ liệu cha.

**7. Contract-first API là gì? Được lợi gì?**

Trả lời:

- Contract-first là định nghĩa rõ API trước: backend trả về thế nào, frontend dùng ra sao, để hai bên chung một format chuẩn.
- Bản định nghĩa đó là file **OpenAPI**, phía backend. Frontend dùng Orval sinh ra sẵn hook TanStack Query từ file đó, đỡ mất thời gian viết tay lại từng API.
- Lợi nhất là backend đổi API thì sinh lại code, frontend báo lỗi TypeScript ngay lúc build: lệch là thấy liền, không đợi lên production.

**Dễ nhớ:** Một bản vẽ chung, hai đội cùng xây.

**Hỏi thêm:**

- *"Code-first khác design-first thế nào?"* → Khác nhau ở cái gì có trước. Design-first là viết bản mô tả trước rồi mới code. Code-first là viết code trước, rồi sinh bản mô tả từ code, ví dụ từ DTO của NestJS.
- *"Đổi API mà không làm hỏng client cũ?"* → Chỉ thêm, không xóa hay đổi tên field cũ; thay đổi lớn thì ra version mới.

**8. Monorepo và Turborepo để làm gì?**

Trả lời:

- **Monorepo** là một repo chứa cả frontend, backend và code dùng chung, thay vì mỗi dự án một repo.
- Lợi là sửa API và frontend trong cùng một lần commit, type dùng chung thì lấy thẳng, không phải đóng gói rồi cài lại.
- **Turborepo** là công cụ tối ưu build, test và CI cho monorepo. Nó nhanh hơn nhờ ba thứ: build đúng thứ tự phụ thuộc, chạy song song phần chạy được, và cache, phần nào không đổi thì không build lại.

**Dễ nhớ:** Một nhà kho chung, Turborepo là người điều phối.

**Hỏi thêm:**

- *"Khi nào không nên dùng monorepo?"* → Khi các dự án không liên quan nhau, do các team khác nhau quản lý; để chung chỉ thêm rối.

**9. SSO với Microsoft Entra ID chạy theo chuẩn nào?**

Trả lời:

- SSO là app mình không tự lo đăng nhập nữa, mà giao cho Microsoft. Người dùng đăng nhập ở trang Microsoft bằng tài khoản công ty, app chỉ nhận lại token để biết người đó là ai.
- Chuẩn đứng sau là **OpenID Connect**, xây trên OAuth 2.0: OAuth 2.0 lo cấp quyền gọi API (access token), OpenID Connect thêm phần cho biết là ai (ID token).
- Luồng là: sang trang Microsoft đăng nhập, Microsoft trả về một mã, app đổi mã đó lấy token. App chạy trên trình duyệt thì thêm **PKCE**, để ai lấy trộm được mã cũng không đổi được token.
- Backend nhận token thì kiểm bằng public key của Microsoft: đúng công ty, đúng app, còn hạn thì cho vào.

**Dễ nhớ:** Đưa thẻ nhân viên cho bảo vệ (Microsoft) kiểm, rồi nhận thẻ ra vào (token).

**Hỏi thêm:**

- *"ID token khác access token thế nào?"* → ID token để biết ai đang đăng nhập; access token là vé để gọi API.
- *"Chặn người ngoài công ty thế nào?"* → Đăng ký app dạng single-tenant, chỉ tài khoản công ty vào được; bật thêm Assignment required để chỉ người được gán mới vào.

**10. Đối soát dữ liệu giữa nhiều hệ thống làm thế nào?**

Trả lời:

- Đối soát là xem dữ liệu từ các phía đã khớp nhau chưa, ví dụ doanh thu bán hàng với chứng từ kế toán.
- So theo từng cấp: theo brand, theo cửa hàng, theo ngày; chỗ nào lệch mới xuống từng bill, từng dòng. Như vậy truy vết lỗi đúng và nhanh hơn.
- Chỉ so chứng từ đã chốt, và cho phép lệch nhỏ do làm tròn, để không báo động giả.

**Dễ nhớ:** Như đối chiếu sổ quỹ với sao kê ngân hàng: khớp tổng là xong, lệch mới dò từng dòng.

**Hỏi thêm:**

- *"Job lỗi thì sao?"* → Job kéo dữ liệu sang các hệ thống không phải em làm; job em làm là so khớp xem dữ liệu sync qua đã đúng chưa. Theo chuẩn thì lỗi tạm như rớt mạng thì tự thử lại; lỗi do dữ liệu sai thì tách dòng đó ra, phần còn lại chạy tiếp, rồi gửi cảnh báo cho người xử lý.
- *"Chạy lại có bị trùng không?"* → Theo chuẩn thì phải làm **idempotent**, tức chạy lại bao nhiêu lần cũng ra cùng kết quả: mỗi dòng có khóa riêng, có rồi thì cập nhật, chưa có thì thêm (upsert).

**11. Test E2E thế nào cho đúng? Playwright có gì hay?**

Trả lời:

- E2E giống cho một "robot" mở trình duyệt thật, test như một người dùng. Nhưng nó chậm và dễ lỗi vặt nhất.
- Nên phần lớn em viết unit test vì nhanh; E2E chỉ dùng cho luồng quan trọng như đăng nhập, phân quyền, luồng nghiệp vụ chính. Đó là **kim tự tháp test**.
- Playwright thì một test chạy được nhiều vai trò, mỗi vai trò một phiên riêng, nên dễ test role này có được quyền này không. Lỗi thì có trace để xem lại từng bước.

**Dễ nhớ:** Unit test nhiều vì nhanh; E2E ít vì chậm nhưng giống thật.

**Hỏi thêm:**

- *"Test flaky là gì, xử lý sao?"* → Là test lúc qua lúc không. Thường do chờ sai hoặc dữ liệu đụng nhau; sửa đúng nguyên nhân, không dùng retry để che.
- *"Chạy E2E trên CI thế nào?"* → Mỗi lần mở pull request thì tự dựng database test, chạy app, chạy test, rồi lưu báo cáo và trace để xem.

### Kiến thức nền

**12. Idempotent là gì? PUT khác PATCH? Status code nào cho lỗi nào?**

Trả lời:

- **Idempotent** là gọi một hay nhiều lần cùng một API, cùng một payload, thì dữ liệu trên server vẫn như gọi một lần.
- GET, PUT, DELETE là idempotent; POST thì không, vì gọi hai lần là tạo hai bản ghi.
- PUT là thay cả row, tức cả đối tượng; PATCH là chỉ đổi vài column.
- Status code: 200 thành công, 400 gửi sai, 401 chưa đăng nhập, 403 không có quyền, 404 không có, 409 conflict, tức bị trùng hoặc có người vừa sửa, 500 là lỗi server.

**Dễ nhớ:** Bấm nút thang máy nhiều lần, thang vẫn chỉ tới một lần.

**Hỏi thêm:**

- *"DELETE lần hai trả 404, còn idempotent không?"* → Vẫn idempotent: trên server bản ghi vẫn là đã xóa, chỉ có mã trả về khác.
- *"Phân trang kiểu nào?"* → Offset là bỏ qua N dòng rồi lấy, trang càng sâu càng chậm. Cursor là lấy tiếp từ dòng cuối của trang trước, nên trang nào cũng nhanh như nhau.

**13. Khi nào thêm index? Query chậm xử lý thế nào?**

Trả lời:

- Em thêm **index** cho cột khóa ngoại, vì PostgreSQL không tự tạo index cho khóa ngoại, và cho cột hay dùng sau WHERE, ORDER BY.
- Đổi lại, index làm ghi dữ liệu chậm hơn và tốn chỗ, nên chỉ thêm khi có query cần.
- Khi chậm thì chạy **EXPLAIN ANALYZE** xem query đang chạy thế nào: nếu đang quét cả bảng (Seq Scan) thì xem lại index.
- Nếu đã dùng index, query nhanh mà API vẫn chậm, thì tối ưu phía service, như gộp các query bị N+1, hoặc cache bằng Redis cho dữ liệu ít đổi.

**Dễ nhớ:** Index là mục lục: đọc nhanh hơn, ghi chậm hơn.

**Hỏi thêm:**

- *"N+1 là gì?"* → Là lấy danh sách một lần, rồi mỗi dòng lại hỏi database thêm một lần: 100 dòng là 101 lần hỏi. Sửa bằng cách lấy hết một lần bằng JOIN hoặc IN.
- *"Có index mà database không dùng?"* → Ví dụ bọc cột trong hàm như `lower(email)`, hoặc tìm kiểu `LIKE '%abc'`: mục lục không tra được từ giữa chữ.

**14. Lưu token ở đâu cho an toàn? XSS và CSRF khác gì?**

Trả lời:

- Lưu token trong cookie **httpOnly**, vì JavaScript không đọc được, nên bị **XSS** cũng không lấy được. Để trong localStorage thì dễ bị lấy ra.
- Để chặn thêm **CSRF** thì dùng **SameSite**, để cookie không đi theo request từ trang lạ.
- (Nếu còn thời gian) Access token để hạn ngắn; refresh token mỗi lần dùng thì đổi cái mới, cái cũ bị dùng lại tức là đã lộ, thu hồi hết phiên.

**Dễ nhớ:** httpOnly chặn XSS lấy token; SameSite chặn CSRF mượn cookie.

**Hỏi thêm:**

- *"CORS có chống CSRF không?"* → Không hẳn. CORS chỉ chặn trang lạ đọc kết quả, còn request vẫn được gửi đi.
- *"Đăng xuất với JWT thế nào?"* → Xóa cookie và thu hồi refresh token ở server; access token hạn ngắn sẽ tự hết.

**15. useEffect dùng thế nào? Server state khác client state chỗ nào?**

Trả lời:

- **useEffect** là chỗ làm những việc cần chạy sau khi React vẽ xong màn hình, như gọi API, đăng ký sự kiện, đặt hẹn giờ.
- Mảng dependency là danh sách "cái gì đổi thì chạy lại": không có mảng thì lần nào vẽ cũng chạy, mảng rỗng thì chạy một lần, có giá trị thì chạy lại khi giá trị đó đổi. Hàm return là dọn dẹp: gỡ sự kiện, hủy hẹn giờ, hủy request trước khi chạy lại hoặc rời trang.
- **Server state** là dữ liệu trả về từ API, backend giữ bản gốc. Vì người khác có thể sửa nên nó có thể cũ đi, cần cache và tải lại: giao cho **TanStack Query**.
- **Client state** là dữ liệu chỉ có ở phía frontend, như giỏ hàng chưa gửi, modal đang mở, tab đang chọn: dùng useState, hoặc Zustand, Redux khi cần dùng chung nhiều nơi.
- Không chép dữ liệu từ API vào Zustand, vì sẽ có hai bản và dễ lệch nhau.

**Dễ nhớ:** Effect là làm sau khi vẽ, cleanup là dọn trước khi đi. Dữ liệu mượn thì TanStack Query, dữ liệu của mình thì useState.

**Hỏi thêm:**

- *"staleTime là gì?"* → Là dữ liệu được coi là còn mới trong bao lâu; trong lúc đó TanStack Query dùng cache, không gọi lại API.
- *"Sao ở môi trường dev effect chạy hai lần?"* → StrictMode ở dev cố tình chạy hai lần để lộ effect quên dọn dẹp; production chỉ chạy một lần.

**16. Next.js: SSR, SSG, CSR, Server Component khác nhau thế nào?**

Trả lời:

- **SSR** là vẽ ở server mỗi lần có request; **SSG** là vẽ sẵn một lần lúc build; **CSR** là vẽ ở trình duyệt.
- React thuần thì là CSR. Next.js cho chọn từng trang dùng SSR, SSG hay CSR, tùy trang đó cần SEO và cần dữ liệu mới tới đâu.
- **Server Component** là component chạy ở server, lấy dữ liệu xong gửi HTML xuống, và không gửi JavaScript của nó xuống trình duyệt, nên trang nhẹ hơn. Cần bấm, gõ, dùng state thì thêm `'use client'` để thành Client Component, chạy ở trình duyệt.

**Dễ nhớ:** SSG là món nấu sẵn, SSR là nấu khi khách gọi, CSR là đưa nguyên liệu cho khách tự nấu.

**Hỏi thêm:**

- *"Lỗi hydration là gì?"* → Hydration là lúc trình duyệt gắn JavaScript vào HTML server gửi xuống. Nếu HTML hai bên vẽ ra khác nhau, ví dụ do dùng ngày giờ lúc render, thì báo lỗi; sửa bằng cách đưa phần đó vào useEffect.
- *"Next.js 15 đổi gì về cache?"* → fetch mặc định không còn cache, muốn cache phải khai báo rõ.

---

## Process Overview

- **Rounds:** chưa rõ. Mới biết vòng này là Quick Technical Interview.
- **Format:** online, 30 phút, 14:00–14:30 thứ Hai 09/11/2026, với anh Dũng, cố vấn kỹ thuật của Minh Trí Consulting.
- **Platform:** Microsoft Teams (link `teams.microsoft.com` trong thư mời).
- **Difficulty / Positive experience rate:** chưa rõ, thiếu dữ liệu. Không tìm thấy review nào.
- **Known quirks:** chưa rõ. Chưa biết có live coding hay chia sẻ màn hình không (hỏi HR trong email xác nhận).
- **Bối cảnh công ty:** chỉ có đoạn tự giới thiệu trong form. Minh Trí phát triển Web App quản trị tài chính và kinh doanh (EPM), gồm biểu mẫu nhập liệu nghiệp vụ, tích hợp và xử lý dữ liệu từ nhiều nguồn, tính chỉ tiêu tài chính, và Executive Dashboards. Stack trong form: Node.js/NestJS (TypeScript), React, RESTful API, PostgreSQL, Data Integration/ETL. Chữ ký email ghi địa chỉ 454 Võ Chí Công, P. Long Trường.

## Audience Map

- **Vòng đã biết** (Quick Technical, 30 phút, anh Dũng là cố vấn kỹ thuật) → `peer-tech`.
- Thư mời có nhắc "định hướng công việc", nên chuẩn bị thêm vài câu `hiring-manager` [inferred].

---

## Giới thiệu bản thân (≤60 giây) [inferred from JD]

Bản này dựa trên bản bạn đã duyệt ngày 03/11. TTVH chuyển sang thì quá khứ, câu cuối đổi sang EPM, OmniChat được bỏ để giữ trong 60 giây.

> "Dạ em chào anh Dũng. Em là Đạt, Fullstack Developer. Frontend em làm React và Next.js, backend em làm Node.js và NestJS với PostgreSQL. Em đi làm từ tháng 3/2025, đến nay được 1 năm 8 tháng. Ở TADALABS em làm phân hệ bán hàng POS trên nền ERPNext cho chuỗi bán lẻ. Gần đây nhất ở Tập đoàn Thịnh Thế Vinh Hoa, chuỗi hơn 200 cửa hàng F&B, em thiết kế và phát triển hệ thống quản lý hơn 100 hợp đồng thuê mặt bằng, giúp kế toán xuất bút toán sang SAP B1 đúng kỳ và không trùng, và em dựng job đối soát doanh thu hằng ngày, kiểm tra dữ liệu từ iPOS sync sang SAP đã khớp chưa. Bốn mảng anh chị mô tả trong form là biểu mẫu nghiệp vụ, tích hợp nhiều nguồn, tính chỉ tiêu tài chính và dashboard. Bài toán đó rất gần với những gì em vừa làm, nên em rất muốn trao đổi thêm với anh ạ."

**Nếu được hỏi về việc nghỉ** (dựa trên bản 03/11, đổi sang thì quá khứ):

> "Dạ công ty đang thu hẹp nhân sự, ngày làm việc cuối của em là 06/11 nên em có thể đi làm ngay. Quản lý trực tiếp của em là anh Trần Quang Tri, IT Manager, sẵn sàng xác nhận nếu bên mình cần ạ."

- Vế "anh Tri sẵn sàng xác nhận" chỉ nói nếu anh Tri vẫn đồng ý làm tham chiếu sau khi bạn đã nghỉ. Chưa hỏi lại thì bỏ vế đó.
- *"CV ghi TTVH là 'hiện tại'?"* → "Dạ CV em gửi ngày 29/10, lúc đó em vẫn còn làm ạ."
- Nói xong thì dừng. Không kể khổ, không chê công ty cũ.

---

## Dự án tiêu biểu: hệ thống hợp đồng + đối soát (form câu 4)

**Bản 2 phút.** Kết quả đi trước. Vế nào còn ô trống mà chưa điền thì bỏ hẳn vế đó.

> "Dạ dự án tiêu biểu nhất của em là hệ thống quản lý hợp đồng thuê mặt bằng ở TTVH. Kết quả là kế toán quản lý trọn vòng đời hơn 100 hợp đồng, gồm ký mới, phụ lục và thanh lý, thay cho bảng tính Excel trước đây, và xuất bút toán sang SAP B1 đúng kỳ, không trùng.
>
> Code em làm 100%, từ database, backend NestJS đến frontend Next.js. Lead và quản lý hỗ trợ em phần lấy nghiệp vụ. Kiến trúc là monorepo Turborepo, API theo kiểu contract-first: từ DTO sinh OpenAPI, rồi Orval sinh hook có type cho frontend, nên đổi API là TypeScript báo lỗi ngay ở frontend.
>
> Phần khó nhất là tiền. Lịch thanh toán tự sinh theo chu kỳ trả, có tính số ngày miễn tiền thuê, ngày fit-out và lẻ ngày. Một hợp đồng còn có thể phân bổ cho nhiều cửa hàng SAP. Khi kế toán thêm phụ lục giữa kỳ, hệ thống cho mô phỏng trước (Dry-run) lịch dòng tiền mới mà không ghi đè bản gốc: API mô phỏng chỉ đọc dữ liệu và tính bằng đúng hàm mà lúc lưu dùng, nên cùng dữ liệu thì số xem trước khớp số lưu. Lúc lưu, hệ thống tính lại trong transaction với mốc khóa mới nhất, và chỉ sinh lại các kỳ chưa trả nằm sau mốc khóa, là kỳ đã trả hoặc đã xuất SAP gần nhất.
>
> Chống xuất trùng em làm ba lớp. Một, kiểm tra đủ mã SAP trước khi xuất. Hai, ghi log xuất và chuyển kỳ sang 'đã trả' trong cùng một transaction. Ba, kỳ đã xuất bị khóa, API trả 403 nếu cố đổi.
>
> Ngoài ra em dựng job đối soát doanh thu mỗi sáng: so tổng tiền bill trong DB trung gian với nhóm chứng từ đã đẩy lên SAP B1, theo từng cửa hàng và từng ngày, lệch thì báo qua Telegram **[bạn điền: các bước trong n8n, job lỗi thì sao]**, giúp kế toán tiết kiệm khoảng 1–2 giờ mỗi ngày."

🔎 Cách so khớp ở câu cuối lấy theo báo cáo kiểm tra DB ngày 21/10 trên máy (`D:\study\advance-be\plans\reports\dbx-check-261021-0918-gom-bill-sap-16-20-10.md`). Bot báo lệch trong báo cáo đó là bot của bạn thì giữ câu này. Không phải thì quay về đúng chữ trong form.

**Bản 5 phút:** bản 2 phút, cộng với 3 tầng hỏi sâu dưới đây. Chỉ trả lời khi bị hỏi, đừng tự kể hết.

| Tầng | Câu dễ bị hỏi | Trả lời |
|---|---|---|
| 1. Cơ chế | "Dry-run cụ thể em làm thế nào?" | ✅ theo code: "Dạ em có một API mô phỏng riêng. Nó chỉ đọc hợp đồng, các phụ lục và mốc khóa, rồi tính lịch mới bằng đúng hàm lập kế hoạch mà lúc lưu dùng, trả về phần chênh lệch. Không có transaction, không có bảng nháp, không ghi gì. Dùng chung hàm nên cùng dữ liệu thì số xem trước khớp số lưu. Lúc lưu, hệ thống tính lại trong transaction với mốc khóa mới nhất." |
| 1. Cơ chế | "Giữa lúc xem trước và lúc lưu, có người xuất SAP thì sao?" | ✅ theo code: "Dạ lúc lưu hệ thống không dùng lại số xem trước, mà tính lại trong transaction với mốc khóa mới nhất, nên số lưu luôn đúng theo dữ liệu hiện tại. Chặt hơn nữa là gửi kèm mốc khóa lúc xem trước, lúc lưu thấy khác thì báo kế toán xem lại; đó là lớp em sẽ thêm." Đừng nói lớp 409 bắt được trường hợp này: xuất SAP không đổi `updatedAt` của hợp đồng. |
| 1. Cơ chế | "Khóa kỳ ở tầng app hay DB?" | ✅ theo code: "Dạ ở tầng service, vì cần ngữ cảnh nghiệp vụ và trả lỗi rõ cho người dùng. Mỗi hợp đồng có một mốc khóa, là ngày cuối của kỳ đã trả gần nhất hoặc của tháng xuất SAP gần nhất, lấy ngày muộn hơn. Phụ lục chỉ được sinh lại các kỳ còn PENDING sau mốc đó. Kỳ đã xuất SAP thì không đổi khỏi PAID được (403). Điều khoản chi tiền (tài khoản chủ nhà, thuế, cách hạch toán) bị khóa khi đã chi hoặc đã xuất (403). Muốn chặt hơn thì thêm trigger ở DB để chặn cả đường ghi không qua API; đó là lớp em sẽ thêm." |
| 1. Cơ chế | "Transaction gồm những gì?" | ✅ theo code: "Dạ trong một transaction: khóa dòng hợp đồng và kỳ thanh toán bằng `SELECT … FOR UPDATE`, sắp theo id để tránh deadlock; ghi log xuất SAP gồm hợp đồng, kỳ, số bút toán, nợ và có; rồi chuyển kỳ sang đã trả. Các việc đó cùng thành công hoặc cùng thất bại, và transaction có timeout 15 giây." |
| 2. Sự cố | "Hai kế toán bấm xuất cùng lúc thì sao?" | ✅ theo code: "Dạ trong transaction em khóa dòng hợp đồng và kỳ bằng `FOR UPDATE`, sắp theo id, nên request thứ hai phải chờ request đầu xong. Để chắc chắn không trùng thì sau khi khóa phải kiểm tra lại trạng thái kỳ, và có unique (hợp đồng, kỳ) ở DB làm chốt chặn cuối; hai lớp đó là phần em sẽ thêm." Lý thuyết đầy đủ ở câu 3 mục **Đáp án miệng chuẩn**. |
| 2. Sự cố | "Màn hình đếm số lần xuất, vậy xuất lại được à? Sao không trùng?" | ✅ theo code: "Xuất cả kỳ thì hợp đồng nào đã có log xuất trong kỳ đó sẽ bị loại ra và hiện cảnh báo đã xuất. API có tùy chọn cho phép xuất lại có chủ đích, và lần xuất nào cũng ghi log, nên màn hình đếm được." Bị vặn tiếp thì nói: "Xuất theo danh sách kỳ chọn tay thì em chưa chặn bằng ràng buộc DB, đó là chỗ em sẽ thêm unique." |
| 2. Sự cố | "Kỳ đã khóa mà cần điều chỉnh thì sao?" | ✅ theo code: "Không sửa kỳ đã khóa. Kế toán tạo phụ lục. Hệ thống tính ngày bắt đầu áp dụng không sớm hơn ngày sau mốc khóa, rồi sinh lại các kỳ chưa trả từ đó. Lúc lưu có khóa dòng hợp đồng và kiểm tra `updatedAt`, ai vừa sửa thì báo 409. Phụ lục đụng vào kỳ miễn tiền thuê thì báo 400." |
| 3. Đánh đổi | "Sao xuất file Excel theo template Journal Entry mà không gọi API của SAP B1?" | **[bạn điền: lý do thật]**. Không nhớ thì đừng đoán lý do. |
| 3. Đánh đổi | "Sao dùng n8n mà không viết service NestJS?" | **[bạn điền: lý do thật]** |
| 3. Đánh đổi | "Làm lại thì em đổi gì?" | Gợi ý lấy từ chính code của bạn, đồng ý thì nói: (1) unique (hợp đồng, kỳ) hoặc idempotency key cho log xuất SAP, và kiểm tra điều kiện bên trong transaction; (2) chặn xóa hợp đồng đã có kỳ xuất SAP, thay vì xóa theo dây chuyền cả log; (3) đẩy phần tổng hợp dashboard xuống SQL khi dữ liệu lớn. |

**Không chia sẻ source code TTVH hay TADALABS.** Đó là code của công ty. Nếu cần minh họa, vẽ sơ đồ trên whiteboard của Teams hoặc draw.io.

### Bốn mảng EPM trong form ↔ việc bạn đã làm

| Chữ trong form | Việc đã làm (nguồn) |
|---|---|
| "biểu mẫu nhập liệu nghiệp vụ" | Form hợp đồng và phụ lục nhiều tầng điều kiện, React Hook Form + Zod (form của bạn). Form chính sách bán hàng ở TADALABS (cv.md). |
| "tích hợp và xử lý dữ liệu từ nhiều nguồn" | Đối soát iPOS → DB trung gian → SAP B1 bằng n8n (CV, form). Master data SAP: vendor, cửa hàng, thương hiệu (Phụ lục 4). |
| "tính toán các chỉ tiêu tài chính" | Lịch thanh toán theo chu kỳ, miễn tiền thuê, fit-out, lẻ ngày, phân bổ nhiều cửa hàng; bút toán nợ/có xuất SAP (Phụ lục 4). Dry-run dòng tiền (cv.md, form). |
| "Executive Dashboards" | Dashboard chi phí/công nợ hợp đồng (form); cảnh báo hết hạn xanh/vàng/đỏ 180/90/30 ngày (Phụ lục 4); dashboard điểm chất lượng QA/QC cho 200+ cửa hàng (CV). |

Không nhận là đã làm hệ thống EPM. Câu đúng là: "bài toán rất gần với những gì em đã làm".

---

## Bảng claim (anh Dũng cầm form và CV)

Nhãn: ✅ đã xác minh (Phụ lục 3–4 của file VOIP24H, hoặc bạn xác nhận ngày 03/11) · ✅ theo code (scout repo `D:\study\job\quan-ly-hop-dong` và repo QA/QC `qaqc_fe`, `qaqc_be` ngày 08/11, kèm tên file) · ✅ đã chốt (bạn quyết câu nói ngày 08/11) · 🔎 theo tài liệu trên máy, bạn liếc lại · 🟡 cần bạn điền · ↘ câu thu hẹp, dùng khi không điền được. Tên file trong bảng chỉ để bạn tra, không đọc ra khi nói.

| Claim (nguồn) | Câu dễ bị hỏi | Trạng thái và câu nói an toàn |
|---|---|---|
| Node.js/NestJS: "thiết kế và tối ưu hệ thống" (form câu 2) | "Em tối ưu gì trong NestJS?" | ✅ Thiết kế: tự dựng backend hệ thống hợp đồng (module hợp đồng, lịch thanh toán, xuất SAP), contract-first, transaction chống trùng. ✅ theo code, ví dụ cụ thể: khóa dòng `FOR UPDATE` sắp theo id để tránh deadlock; refresh token xoay vòng, token cũ bị dùng lại thì thu hồi mọi phiên (`auth.service.ts:83`); guard toàn cục cho JWT, phân quyền và giới hạn tần suất request (Throttler). ↘ Tối ưu hiệu năng có số đo trước/sau thì chưa có, xem mục Câu hiệu chỉnh. |
| React: "thiết kế và tối ưu hệ thống" (form câu 2) | "Tối ưu render thế nào?" | ✅ TanStack Query cache danh mục hàng nghìn sản phẩm ở POS (cv.md). Giỏ hàng nhiều hóa đơn để trong Zustand `cart.store.ts`, dữ liệu server để TanStack Query (Phụ lục 3). |
| REST: "thiết kế và tối ưu hệ thống" (form câu 2) | "Làm sao frontend và backend không lệch nhau?" | ✅ DTO → OpenAPI → Orval. Mã lỗi đúng nghĩa: 400 dữ liệu sai, 403 khi khóa kỳ, 409 khi người khác vừa sửa. ✅ theo code: danh sách có phân trang (`skip`/`take`); chưa làm versioning API, bị hỏi thì nói khái niệm (câu 3 phần kỹ thuật). |
| PostgreSQL; "tối ưu schema/index PostgreSQL" (form câu 2, câu 6) | "Kể một index em đã thêm, vì sao?" | ✅ Schema hợp đồng và phụ lục (`parentContractId`), lịch thanh toán, tiền `Decimal(15,2)`. ✅ theo code: "Bảng kỳ thanh toán có index ghép (`leaseContractId`, `status`, `periodEnd`), khớp truy vấn tìm kỳ đã trả gần nhất của một hợp đồng để tính mốc khóa: lọc theo hợp đồng và trạng thái, sắp `periodEnd` giảm dần. Em cũng có migration dọn 3 index trùng với unique index, vì unique đã tự tạo index rồi." (`schema.prisma:329`, `payment-anchor.service.ts:20`, migration `20261007103000_drop_redundant_sap_code_indexes`) ↘ "Ca có đo trước/sau bằng EXPLAIN ANALYZE thì em chưa có để kể. Gặp query chậm em chạy EXPLAIN ANALYZE, xem Seq Scan ở đâu rồi thêm index theo cột lọc và cột JOIN." |
| ETL: "tự triển khai độc lập", 1 năm (form câu 2, câu 3) | "Chạy lại có trùng không? Lỗi giữa chừng thì sao?" | 🔎 Khóa so khớp theo báo cáo kiểm tra DB ngày 21/10: tổng tiền bill so với tổng nhóm chứng từ đã tạo trên SAP (trạng thái `D`), theo cửa hàng và ngày. 🟡 **[các bước trong n8n, chạy lại có trùng không, job lỗi thì sao]**: trên máy không có file workflow n8n. ↘ Chỉ kể đúng luồng đã ghi trong form. |
| Số năm theo công nghệ: NestJS/PostgreSQL 1,5 năm (form câu 3) | "CV ghi NestJS ở TTVH, sao form ghi 1,5 năm?" | ✅ đã chốt, câu nói ở mục 3 khối Đã chốt. Theo git: backend Express + MySQL từ 03/2024 (`backend_web`); PostgreSQL + Prisma từ 05/05/2026 (QA/QC, `qaqc_be`); NestJS từ 27/07/2026 (hệ thống hợp đồng). React (từ 03/2024) và REST bằng Express (từ 03/2024) khớp khoảng 2 năm. |
| Dry-run (cv.md, form câu 4) | "Tính ở đâu, lưu ở đâu?" | ✅ theo code: tính ở backend; API `simulate` chỉ đọc, không lưu gì, dùng chung hàm lập kế hoạch với lúc lưu (xem bảng 3 tầng). Chữ "transaction" trong form thì nói theo mục 4 khối Đã chốt: chỉ bước chốt mới có transaction. |
| Khóa kỳ (cv.md, form câu 4) | "Khóa thế nào?" | ✅ 403, khóa điều khoản chi tiền. ✅ theo code: mốc khóa tính theo từng hợp đồng; điều chỉnh đi qua phụ lục, chỉ sinh lại kỳ chưa trả sau mốc khóa. Không có bảng hay API "khóa sổ cả tháng" riêng; "ngày khóa sổ" chính là mốc khóa. |
| Xuất SAP không trùng (CV) | "Chặn trùng thế nào?" | ✅ Ba lớp (xem bản 2 phút), cộng với việc tự loại hợp đồng đã xuất trong kỳ. ✅ theo code: xuất lại và bấm đồng thời xem bảng 3 tầng; nói thật chỗ chưa có unique constraint. |
| Dashboard theo dõi chi phí/công nợ (form câu 4) | "Dashboard tính thế nào? Dữ liệu lớn thì sao?" | ✅ theo code: chi phí thuê theo tháng, tiền cọc đang giữ, các kỳ sắp đến hạn (Prisma `aggregate`), tỷ trọng theo thương hiệu, giá thuê trên m². Tính bằng Prisma rồi cộng trong JS, chưa có cache (`dashboard-metrics.service.ts`). Câu nói: "Với hơn 100 hợp đồng thì cách này đủ nhanh. Dữ liệu cỡ EPM thì em sẽ đẩy phần tổng hợp xuống SQL và làm bảng tổng hợp sẵn." |
| Biểu mẫu nhiều tầng điều kiện (form câu 4, câu 6) | "Kể một validate khó?" | ✅ theo code (Zod 4 + React Hook Form): ngưỡng cảnh báo phải đỏ < vàng < xanh; khi thanh lý, ngày thanh lý không được trước ngày bắt đầu thuê, số tiền giữ lại không vượt tiền cọc cộng tiền thuê chưa dùng, file PDF tối đa 50MB; bảng giá bậc thang phải đúng thứ tự. Dùng `superRefine` để báo lỗi đúng ô. (`lease-contract-drawer.schema.ts:97`, `lease-contract-termination.schema.ts:50`) |
| "6 DB trung gian" (CV) và "DB trung gian MSSQL" (form) | "Mấy DB, DB gì?" | 🔎 Theo báo cáo kiểm tra DB ngày 21/10: một SQL Server trung gian, gồm một DB tổng và 6 DB theo từng thương hiệu. Câu nói khớp cả hai: "Dạ dữ liệu bán hàng từ iPOS đổ về một SQL Server trung gian, trong đó có một DB tổng và 6 DB theo từng thương hiệu." Không nêu tên thương hiệu hay mã cửa hàng. |
| "1–2 giờ/ngày", "100%", "toàn bộ bill kẹt" (CV, form) | "Đo thế nào?" | ✅ bạn nêu ngày 09/11: trước khi có job, kế toán dò lỗi trên report rồi báo IT, IT dò nguyên nhân ở DB rồi báo đối tác (iPOS, Beetech) sửa dữ liệu; có ca mất cả buổi sáng. 1–2 giờ/ngày là ước tính từ đó. ↘ Bỏ "100%" và "toàn bộ". Nói "kế toán ước tính" nếu đúng là ước tính. |
| Kiểm thử, E2E Playwright và Cypress (form câu 6) | "Em test thế nào? Cypress dùng cho gì?" | ✅ theo code, ở 2 dự án. Hệ thống hợp đồng: Jest, 47 file test API (có 3 e2e API và 12 kịch bản chạy trên PostgreSQL thật) và 58 file test web. QA/QC (`qaqc_fe`, 05–06/2026): bộ Playwright E2E khoảng 50 test, unit test bằng Vitest. Câu nói: "Dạ ở hệ thống hợp đồng em test bằng Jest, có các kịch bản chạy trên PostgreSQL thật. E2E thì em dựng bằng Playwright ở dự án QA/QC, khoảng 50 test: chạy luồng nhiều vai trò từ lập kế hoạch audit tới đóng action plan, có test phân quyền và test hồi quy cho bug đã gặp." Cypress, CI, và dòng E2E POS trong CV: xem mục **E2E Playwright**. |
| POS trên ERPNext (CV, form câu 6) | "Em làm phần nào?" | ✅ Giao diện POS: thanh toán, giỏ hàng, đổi trả, đơn bán (khoảng 165 commit). API `search_pos_invoices`, `get_pos_invoice_total_payment` (Frappe/MySQL, nên không dùng làm ví dụ PostgreSQL). |
| Microsoft SSO + RBAC, JWT (CV, form) | "Vẽ luồng đăng nhập" | ✅ đã chốt (bạn quyết ngày 08/11): nói SSO là cách đăng nhập của hệ thống. Câu nói và 6 câu hỏi tiếp theo ở mục **SSO** ngay dưới bảng. ✅ theo code (hệ thống hợp đồng): access và refresh JWT trong cookie httpOnly; refresh xoay vòng, token cũ bị dùng lại thì thu hồi mọi phiên; tài khoản email và mật khẩu thì băm Argon2id. RBAC: 4 vai trò ADMIN, SITE, ACCOUNTANT, LEGAL; bảng vai trò → quyền; decorator `@RequirePermissions` và `PermissionsGuard` chạy sau `JwtAuthGuard`. (`auth.service.ts`, `role-permissions.ts`, `permissions.guard.ts`) |
| Redis, MongoDB, SQL Server, Docker, GitHub Actions (CV) | "Dùng vào việc gì?" | ✅ theo code, Docker: `qaqc_be` có `Dockerfile` và `railway.json` (bạn commit 05/05 và 01/06/2026) để đóng gói backend QA/QC và deploy lên Railway; nói đúng mức "cơ bản" như cv.md. 🔎 SQL Server: DB trung gian để đối soát (báo cáo 21/10). 🟡 **[Redis, MongoDB, GitHub Actions: một câu mỗi cái]**. Hệ thống hợp đồng không dùng Redis (Phụ lục 4); repo hợp đồng và `qaqc_fe` đều không có workflow CI. ↘ Không chắc thì đừng tự nhắc. |
| "Thiết kế và phát triển toàn bộ" (CV) | "Một mình à? Ai review?" | ✅ Bạn xác nhận ngày 03/11: code 100% của bạn (173 commit), lead và quản lý hỗ trợ lấy nghiệp vụ. |

### SSO: câu nói và câu hỏi tiếp theo (đã chốt ngày 08/11)

Phần bạn làm thật, theo lời bạn kể: tích hợp MSAL, mở popup đăng nhập bằng tài khoản công ty, lưu token để đăng nhập. Chỉ nhận "em làm" cho phần đó. Câu hỏi sâu hơn thì trả lời theo kiểu "theo chuẩn thì…".

> "Dạ đăng nhập dùng Microsoft Entra ID. Em tích hợp thư viện MSAL: người dùng bấm đăng nhập thì mở popup Microsoft, đăng nhập bằng tài khoản công ty, MSAL trả token về và lưu trong cache, frontend dùng token đó để vào hệ thống. Phiên đăng nhập phía hệ thống hợp đồng là JWT access và refresh trong cookie httpOnly, refresh xoay vòng, và phân quyền RBAC theo 4 vai trò, kiểm tra bằng guard."

- *"Backend xác minh token thế nào?"* → "Theo chuẩn thì token của Entra ký RS256. Backend lấy public key từ JWKS của tenant, kiểm `iss` đúng tenant, `aud` đúng ứng dụng, và `exp`. Sau đó map `oid` hoặc email sang user nội bộ để lấy vai trò." Gọi API của mình thì dùng access token cấp cho chính API đó; nếu backend chỉ xác minh một lần để tạo phiên riêng thì gửi ID token cũng được. Không dùng token của Microsoft Graph, vì backend không xác minh được loại đó.
- *"Chặn người ngoài công ty thế nào?"* → "Ứng dụng đăng ký single-tenant, nên chỉ tài khoản của công ty đăng nhập được. Thêm nữa là bật Assignment required trong Enterprise Application, chỉ người hoặc nhóm được gán mới vào được." Portfolio của bạn có ghi ý "assignment-required", nên nắm chắc câu này.
- *"Token hết hạn thì sao?"* → "Gọi `acquireTokenSilent` để MSAL lấy token mới mà không hiện popup. MSAL báo cần tương tác lại thì mới gọi `acquireTokenPopup`."
- *"Popup bị trình duyệt chặn thì sao?"* → "Phải gọi `loginPopup` ngay trong sự kiện click của người dùng thì trình duyệt mới cho mở."
- *"Lưu token ở đâu, có an toàn không?"* → "MSAL mặc định lưu trong sessionStorage. Nếu trang bị XSS thì token có thể bị đọc. Chặt hơn là gửi token lên backend xác minh một lần, rồi backend phát phiên riêng trong cookie httpOnly, giống cách hệ thống hợp đồng đang giữ phiên."
- *"Argon2 trong CV dùng làm gì?"* → "Dạ cho tài khoản đăng nhập bằng email và mật khẩu, mật khẩu băm Argon2id." Câu này đúng với code hệ thống hợp đồng.
- **Câu nối khi anh Dũng đối chiếu CV.** CV ghi Entra ID ở dòng Cổng Thông Tin Điều Hành, nên nếu bị hỏi SSO nằm ở hệ thống nào thì nói: "Dạ phần SSO em làm ở cổng thông tin chung trước, hệ thống hợp đồng đi theo cùng cơ chế đăng nhập đó."

### Câu hiệu chỉnh (chỉ dùng khi bị vặn mức tự chấm)

> "Dạ mức đó em chấm theo phần em tự thiết kế và dựng từ đầu, là backend và frontend hệ thống hợp đồng: kiến trúc monorepo, API contract-first, transaction chống xuất trùng, khóa kỳ. Còn tối ưu ở quy mô lớn, nhiều người dùng đồng thời thì em chưa có nhiều trải nghiệm thực tế. Em nói rõ để anh đánh giá đúng ạ."

---

## Technical Prep Checklist: 10 câu kỹ thuật (viết theo cách hiểu)

Câu 1–5 là 5 câu bạn bị hỏi và quên ở VOIP24H ngày 04/11. Câu 6–10 suy từ JD. Viết cùng kiểu với mục Đáp án chuẩn: **Trả lời** nói ý chính trước, **Dễ nhớ** là câu móc để nhớ, **Hỏi thêm** là câu hay bị hỏi tiếp.

**1. JWT là gì? sign, verify, decode khác nhau thế nào?** (đã quên ngày 04/11)

Trả lời:

- JWT là một chuỗi token để frontend và backend xác thực với nhau: một chuỗi JSON được mã hóa base64 và ký số. Mã hóa base64 không phải mã hóa bảo mật, ai cầm token cũng đọc được payload, nên không để dữ liệu nhạy cảm trong đó.
- Gồm 3 phần: header cho biết dùng thuật toán gì; payload chứa dữ liệu truyền đi, như id user, vai trò, hạn dùng; signature để chắc dữ liệu không bị sửa trên đường đi.
- Khi token tới backend, backend dùng secret key tính lại chữ ký từ header và payload, rồi so với signature: khớp thì token hợp lệ, không khớp tức là bị sửa. Secret key dùng để ký và kiểm, không phải để đọc payload.
- Với thư viện jsonwebtoken: `sign` là ký để tạo token; `verify` là kiểm chữ ký và hạn; `decode` chỉ đọc payload, không kiểm gì, nên không dùng decode để xác thực.

**Dễ nhớ:** JWT như vé xem phim có đóng dấu: ai cũng đọc được chữ trên vé, nhưng không ai làm giả được con dấu.

**Hỏi thêm:**

- *"Thu hồi JWT thế nào?"* → Access token hạn ngắn thì tự hết. Refresh token lưu ở server nên thu hồi được. Cần chặn ngay thì dùng danh sách chặn, hoặc tăng phiên bản token của user.
- *"Token của Microsoft (SSO) kiểm thế nào?"* → Kiểm chữ ký bằng public key của Microsoft, rồi xem đúng công ty, đúng app, còn hạn.

**2. Event loop của Node.js chạy thế nào?** (đã quên ngày 04/11)

Trả lời:

- Node chạy JavaScript trên một luồng nhưng không đứng chờ. Event loop là vòng lặp: gửi việc chờ lâu đi, làm việc khác, việc cũ xong thì quay lại lấy kết quả làm tiếp.
- Ví dụ một API thanh toán chạy transaction lâu: Node gửi câu lệnh xuống database rồi không đứng chờ, mà đi xử lý API login. Database chạy xong, Node quay lại dùng kết quả để làm các bước sau.
- Cách này chỉ đúng với việc chờ I/O như gọi database, gọi mạng, đọc file. Việc nặng CPU, như tính toán lớn ngay trong JavaScript, thì Node không gửi đi được, nên treo cả server; khi đó đẩy sang `worker_threads` hoặc job chạy nền.

**Dễ nhớ:** Như nhân viên phục vụ: nhận order rồi giao cho bếp, không đứng chờ món; món xong thì bưng ra.

**Hỏi thêm:**

- *"Node có thật là đơn luồng không?"* → Chỉ phần chạy JavaScript là một luồng. libuv có thread pool riêng để làm việc với file, mã hóa, nén.
- *"Các pha của event loop?"* → Timers (`setTimeout`), poll (I/O), check (`setImmediate`). Sau mỗi việc, Node chạy hết microtask: `process.nextTick` trước, rồi tới Promise.

**3. Nâng API v1 lên v2, có đổi database, mà v1 vẫn phải chạy?** (đã quên ngày 04/11)

Trả lời:

- Bắt buộc không xóa cột cũ, mà để cột cũ và cột mới song song, để cả hai version đều chạy được. Cách này gọi là expand, migrate, contract.
- Trong lúc chuyển, mỗi lần ghi thì ghi vào cả cột cũ và cột mới, để dữ liệu hai bên không lệch nhau.
- Rồi migrate dữ liệu cũ từ cột cũ sang cột mới, chạy theo lô, trong khi API v1 vẫn hoạt động.
- Sau đó chuyển dần client sang v2, theo dõi còn ai gọi v1 và báo trước ngừng hỗ trợ; hết người dùng v1 rồi mới xóa cột cũ.

**Dễ nhớ:** Như làm cầu mới: làm xong cầu mới, cho xe qua dần, hết xe đi cầu cũ mới phá cầu cũ.

**Hỏi thêm:**

- *"v1 đọc dữ liệu kiểu mới thế nào?"* → Qua một lớp map, chuyển dữ liệu mới về đúng format cũ mà v1 đang trả.

**4. Tìm memory leak thế nào?** (đã quên ngày 04/11)

Trả lời:

- Memory leak là bộ nhớ bị giữ lại dù không dùng nữa; sau một thời gian tràn RAM làm server sập.
- Ví dụ hay gặp nhất: cache kết quả vào một Map toàn cục mà không bao giờ xóa. Mỗi user hay mỗi request mới thêm một dòng, RAM cứ tăng. Sửa bằng giới hạn kích thước và thời hạn cho cache, hoặc đưa cache sang Redis.
- Ví dụ thứ hai: đăng ký listener hoặc `setInterval` mà không gỡ. Ở React là `setInterval` trong useEffect mà quên `clearInterval` ở cleanup, nên mỗi lần vào trang lại thêm một bộ đếm chạy ngầm.
- Cách tìm: thấy RAM tăng dần, không giảm sau khi dọn rác; chạy `node --inspect`, chụp 3 heap snapshot (lúc đầu, sau khi tải, sau khi tải thêm), so xem loại object nào cứ tăng và ai đang giữ nó. Restart bằng PM2 chỉ là chữa cháy.

**Dễ nhớ:** Như vòi nước quên khóa: mỗi lần rỉ một ít, lâu ngày ngập nhà.

**Hỏi thêm:**

- *"Phân biệt leak với dùng nhiều bộ nhớ?"* → Leak thì sau khi bộ dọn rác (GC) chạy, bộ nhớ vẫn không giảm mà tiếp tục tăng.

**5. Hủy (cancel) một request thế nào?** (đã quên ngày 04/11)

Trả lời:

- Em dùng `AbortController`: truyền `signal` vào fetch hoặc axios, cần hủy thì gọi `abort()`, và bỏ qua lỗi AbortError.
- Mục đích là bỏ request cũ không còn cần, để kết quả cũ không về sau đè lên kết quả mới, ví dụ khi gõ ô tìm kiếm liên tục hoặc rời trang.
- Trong React thì gọi `abort()` ở cleanup của useEffect. TanStack Query truyền sẵn `signal` vào queryFn.
- Lưu ý: hủy ở client không tự làm server dừng xử lý. Server muốn dừng thì phải tự nghe sự kiện client ngắt kết nối.

**Dễ nhớ:** Như gọi món rồi đổi ý: báo hủy để bếp không mang món cũ ra.

**6. Một request trong NestJS đi qua những lớp nào?**

Trả lời:

- Một request trong NestJS đi theo thứ tự: middleware, rồi **guard** để xác thực và kiểm quyền, rồi **interceptor**, rồi **pipe**, rồi tới controller và service.
- **Interceptor** nằm giữa guard và controller, bọc trước và sau để log, đo thời gian và format response.
- **Pipe** chạy ngay trước controller, để validate và chuyển dữ liệu đầu vào theo DTO; dữ liệu sai thì trả 400 luôn, không vào controller.
- Có lỗi ở bất kỳ bước nào thì **exception filter** bắt và trả lỗi theo một format thống nhất.

**Dễ nhớ:** Như vào tòa nhà: bảo vệ kiểm thẻ (guard), lễ tân kiểm giấy tờ (pipe), rồi mới gặp người cần gặp (controller).

**Hỏi thêm:**

- *"Sao phân quyền đặt ở guard mà không ở middleware?"* → Guard biết route nào sắp chạy, nên đọc được decorator quyền như @Roles; middleware chạy trước khi biết route.
- *"Dependency injection là gì?"* → Class không tự new những thứ mình cần, mà Nest đưa vào qua constructor. Khi test thì thay bằng bản giả (mock) cho dễ.

**7. Lưu tiền và dùng transaction trong PostgreSQL thế nào?**

Trả lời:

- Tiền dùng kiểu **NUMERIC** hay DECIMAL, không dùng float, vì float tính lệch: 0.1 + 0.2 ra 0.30000000000000004, cộng nhiều dòng là lệch tiền.
- Phía JavaScript, number cũng là float, nên tính bằng thư viện decimal; với VND không có số lẻ thì làm tròn về đồng, và làm tròn ở một chỗ.
- Chia một khoản cho nhiều kỳ thì làm tròn từng phần, phần lẻ dồn vào kỳ cuối để tổng khớp đúng số gốc.
- **Transaction** để các bước cùng thành công hoặc cùng hủy, ví dụ ghi log xuất SAP và chuyển kỳ sang đã trả.

**Dễ nhớ:** Tiền phải đếm chính xác như két sắt, không làm tròn kiểu ước lượng.

**Hỏi thêm:**

- *"Bên em lưu tiền thế nào?"* → Dạ kiểu Decimal(15,2) trong PostgreSQL; khi tính lịch thanh toán thì làm tròn về đồng.

**8. Job ETL chạy lại mà không bị trùng (idempotent)?**

Trả lời:

- Idempotent là chạy lại bao nhiêu lần cũng ra cùng kết quả. Job lỗi thì chắc chắn phải chạy lại, nên đây là yêu cầu số một.
- Mỗi dòng có khóa riêng, ví dụ mã cửa hàng, ngày, mã hóa đơn; ghi bằng upsert: có rồi thì cập nhật, chưa có thì thêm (`INSERT … ON CONFLICT`).
- Nạp vào bảng tạm (staging) trước, kiểm tra xong mới đẩy sang bảng chính.
- Lấy dữ liệu theo mốc (watermark): nhớ lần trước lấy tới đâu, lần sau chỉ lấy phần mới.

**Dễ nhớ:** Như điểm danh: gọi tên bao nhiêu lần thì danh sách vẫn mỗi người một dòng.

**Hỏi thêm:**

- *"Đối soát thì làm sao?"* → Xem câu 10 ở **mục Đáp án chuẩn**: so theo từng cấp, lệch mới xuống từng bill.

**9. Dashboard chậm khi dữ liệu lớn thì làm gì?**

Trả lời:

- Ý chính: đừng tính lại từ bảng giao dịch lớn mỗi lần mở dashboard, mà tính sẵn rồi đọc.
- Trước hết đẩy phần tổng hợp xuống SQL (`GROUP BY`, `SUM`) thay vì kéo dữ liệu về code để cộng, và thêm index theo kỳ, theo đơn vị.
- Tính sẵn bằng bảng tổng hợp do job cập nhật, hoặc **materialized view**: lưu sẵn kết quả, đọc rất nhanh, định kỳ refresh.
- Số ít đổi thì cache có thời hạn; dữ liệu nhiều thì phân trang, chỉ lấy cột cần.

**Dễ nhớ:** Như báo cáo cuối ngày: tổng sẵn từ tối qua, sáng mở ra là đọc liền.

**Hỏi thêm:**

- *"View và materialized view khác gì?"* → View chỉ là câu query được đặt tên, mỗi lần đọc lại chạy lại. Materialized view lưu sẵn kết quả, đọc nhanh nhưng phải refresh.
- *"Tính lũy kế, so với kỳ trước thế nào?"* → Dùng window function: `SUM() OVER` để tính lũy kế, `LAG` để lấy giá trị kỳ trước.

**10. React: tối ưu render và làm form nhiều điều kiện?**

Trả lời:

- Component vẽ lại khi state của nó đổi, khi component cha vẽ lại, hoặc khi context nó dùng đổi.
- Tối ưu: để state gần chỗ dùng; `React.memo` cho component con nặng; `useMemo`, `useCallback` để giữ nguyên giá trị và hàm truyền xuống, chỉ dùng khi có lý do; danh sách dài thì phân trang hoặc chỉ vẽ phần đang thấy.
- Form lớn dùng React Hook Form: giá trị giữ trong ref nên gõ một ô không làm cả form vẽ lại. Zod để validate; ràng buộc giữa nhiều ô thì dùng `superRefine`. Backend vẫn validate lại.

**Dễ nhớ:** Chỉ vẽ lại chỗ thay đổi, đừng vẽ lại cả trang.

**Hỏi thêm:**

- *"useMemo khác useCallback?"* → useMemo nhớ kết quả của một phép tính; useCallback nhớ chính cái hàm.
- *"Kể một validate khó?"* → Dạ ngưỡng cảnh báo phải đỏ < vàng < xanh; khi thanh lý, tiền giữ lại không được vượt tiền cọc cộng tiền thuê chưa dùng. Cả hai em làm bằng superRefine.

Đáp án gốc của câu 1–5 nằm ở `interview-prep/voip24h-lap-trinh-vien-reactjs-nodejs.md`, mục Round 1 Debrief → Gaps Identified.

---

## E2E Playwright: bộ test QA/QC của chính bạn

Nguồn: repo công khai `NgoDat2003/qaqc_fe`, nhánh `main`. Code E2E viết từ 05/05 đến 01/06/2026, do bạn commit. Lý thuyết E2E ở câu 11 mục **Đáp án miệng chuẩn**. Phần dưới đây để bạn hiểu bộ test của chính mình; tên file chỉ để tra, không đọc ra.

**Câu nói 30 giây:**

> "Dạ ở dự án QA/QC em dựng bộ E2E bằng Playwright, khoảng 50 test. Có test cho các màn hình admin và QAM, test phân quyền cho 5 vai trò, test hồi quy cho bug đã gặp, và một luồng vòng đời chạy đủ vai trò: QAM lập và giao kế hoạch audit, QC chấm checklist và upload bằng chứng, QAM tạo action plan, cửa hàng khắc phục, rồi QAM nghiệm thu và đóng. Test chạy local bằng các lệnh `test:e2e`; test nào lỗi thì có trace, ảnh chụp và video để xem lại."

**E2E nằm ở đâu.** Kim tự tháp test có ba tầng. Dưới cùng là unit test, nhiều và nhanh: QA/QC dùng Vitest, hệ thống hợp đồng dùng Jest. Ở giữa là test API hoặc integration. Trên cùng là E2E: mở trình duyệt thật, thao tác như người dùng, nên chậm và dễ lỗi vặt hơn. Vì vậy E2E chỉ viết cho luồng quan trọng như đăng nhập, phân quyền và luồng nghiệp vụ chính.

**Bộ test của bạn chia 4 lớp:**

1. `playwright.config.ts`: cấu hình chung.
2. `e2e/helpers/`: đăng nhập, gọi API, dữ liệu test, chờ trạng thái.
3. `e2e/page-actions/<vai trò>/`: gói thao tác giao diện theo vai trò và màn hình, giống Page Object Model. Ví dụ `createAndAssignPlanByUi`, `completeAuditByUi`, `submitRemediationByUi`.
4. `e2e/*.spec.ts`: kịch bản test, đọc như luồng nghiệp vụ. Luồng vòng đời dùng `test.step` cho từng vai trò, nên báo cáo hiện rõ hỏng ở bước nào. Video trong portfolio quay từ luồng này, bằng chế độ thao tác giống người thật trong `e2e/portfolio-driver/`.

**13 khái niệm, mỗi cái gắn một file của bạn** (để tra, không đọc tên file ra):

| Khái niệm | Trong code của bạn | Nói thế nào |
|---|---|---|
| `baseURL` và `webServer` | `playwright.config.ts:5-6`, `:25-32` | Không có biến `E2E_BASE_URL` thì Playwright tự chạy `npm run dev` và dùng lại server đang chạy. Có biến đó thì test chạy vào môi trường đã deploy. |
| Đăng nhập qua API | `e2e/helpers/auth.ts:14-21` | `loginAs` gọi thẳng `POST /api/auth/login` bằng `page.request`. Cookie dùng chung với trình duyệt, nên vào `/dashboard` là đã đăng nhập. Cách này nhanh và ít lỗi vặt hơn gõ form. Form đăng nhập vẫn có test riêng (`loginViaForm`, `admin-auth.spec.ts`). |
| Mỗi vai trò một context | `e2e/helpers/session.ts:5-18` | `browser.newContext()` cho mỗi vai trò cookie và localStorage riêng, nên chạy nhiều vai trò trong một test mà không lẫn phiên. |
| Tự chờ, assertion kiểu web-first | `auth.ts:19`, `rbac-scope.spec.ts:37` | `expect(locator).toBeVisible()` tự thử lại tới khi đạt hoặc hết timeout, nên không cần `sleep`. Thao tác như `click`, `fill` cũng tự chờ phần tử sẵn sàng. |
| Locator bền | `e2e/helpers/selectors.ts` | Ưu tiên `getByRole`, `getByText`, `getByTestId`. Nút quan trọng gắn `data-testid`. Tránh chọn theo class CSS, vì đổi giao diện là test gãy. |
| Dữ liệu test không đụng nhau | `e2e/helpers/test-data.ts:23-30` | `makeRunId()` ghép thời gian với một đoạn UUID, tên dữ liệu thành "E2E <tên> <runId>". Chạy nhiều lần không trùng nhau và không đụng dữ liệu thật. |
| Chặn test ghi nhầm DB | `e2e/support/golden-flow-seed.ts:49-53` | Test có ghi dữ liệu chỉ chạy khi `E2E_ALLOW_MUTATION=true`, và chỉ bật biến này trên DB test dùng xong bỏ. Không bật thì test tự `skip` (`regression-critical-bugs.spec.ts:36`). |
| Preflight | `e2e/preflight.spec.ts` | Chạy trước để kiểm tra frontend và backend có lên không, 5 tài khoản có đăng nhập được không, dữ liệu mẫu đủ chưa. Thiếu thì báo lỗi rõ ngay, khỏi đợi luồng dài chạy 5 phút rồi mới gãy ở bước 4. |
| Chạy tuần tự | `playwright.config.ts:10` | `fullyParallel: false` vì các test dùng chung một DB, chạy song song dễ giẫm dữ liệu của nhau. Đánh đổi là chạy chậm hơn. |
| Bằng chứng khi lỗi | `playwright.config.ts:11-17` | `retries: 1`. Trace bật ở lần chạy lại, ảnh chụp khi lỗi, video giữ lại khi lỗi, báo cáo HTML. Xem bằng `npx playwright show-report` và trace viewer. |
| Chờ trạng thái backend | `e2e/helpers/polling.ts` | `pollUntil` gọi lại API theo chu kỳ tới khi đúng điều kiện, thay vì chờ cố định vài giây. |
| Test phân quyền | `e2e/rbac-scope.spec.ts:22-38` | Lấy một action plan nằm ngoài phạm vi của SM, đăng nhập bằng SM rồi mở thẳng bằng URL, phải thấy thông báo không có quyền. Đây là kiểm tra kiểu IDOR: không chỉ ẩn nút, backend cũng phải chặn. |
| Test hồi quy cho bug thật | `e2e/regression-critical-bugs.spec.ts:22-32` | Từng có bug danh sách audit mở chi tiết bằng `assignmentId` thay vì `auditId`. Test này giữ cho bug đó không quay lại. |

**Chuyện sự cố thật để kể** (báo cáo ngày 18/05 trong repo). Lúc đó bộ test có 39 test, 37 đạt, 2 lỗi ở màn kế hoạch audit. Test chờ ô "Chọn cửa hàng…" hiện ngay khi mở trang, nhưng giao diện chỉ hiện dòng giao việc sau khi bấm "+ Thêm cửa hàng", tức là render có điều kiện. Hướng đúng là sửa test theo hành vi thật, không mock dữ liệu cho test qua. Trên `main`, test đã được viết lại: kiểm tra trạng thái rỗng trước, rồi bấm "+ Thêm cửa hàng" và kiểm tra hộp chọn cửa hàng (`e2e/qam-audit-plans.spec.ts:44-50`).

**Mẫu một test, rút gọn từ `rbac-scope.spec.ts`** (để hiểu, không cần thuộc):

```ts
test("SM không mở được action plan ngoài phạm vi", async ({ page }) => {
  await loginAs(page, "sm");                          // đăng nhập qua API
  await page.goto(`/action-plans/${outOfScopeId}`);   // vào thẳng bằng URL
  await expect(page.getByText(/không có quyền|403/i)) // tự chờ tới khi hiện
    .toBeVisible();
});
```

**Playwright hay Cypress:**

| | Playwright | Cypress |
|---|---|---|
| Trình duyệt | Chromium, Firefox, WebKit (nhân của Safari) | Chrome, Edge, Firefox; WebKit vẫn đang thử nghiệm |
| Nhiều vai trò, nhiều tab | Mỗi vai trò một context; nhiều tab, nhiều domain | Chạy trong một tab; nhiều domain phải dùng `cy.origin` |
| Chạy song song | Có sẵn, miễn phí (workers, sharding) | Qua Cypress Cloud (giới hạn theo gói) hoặc công cụ ngoài |
| Cách viết | `async/await` như code bình thường | Chuỗi lệnh `cy.` tự xếp hàng, tự thử lại |
| Xem lại lỗi | Trace viewer: từng bước, DOM, network | Time-travel trong cửa sổ chạy test |

Câu nói: "Dạ Cypress em chưa dùng thực tế. Em chọn Playwright vì luồng QA/QC cần nhiều vai trò trong một test, mà Playwright cho mỗi vai trò một browser context riêng rất gọn. Nó chạy song song sẵn không tốn phí, và trace viewer xem lại lỗi rất tiện."

**Câu dễ bị hỏi:**

- *"Test flaky thì xử lý sao?"* → "Em tìm nguyên nhân trước. Hay gặp nhất là chờ sai, nên em dùng assertion tự chờ, không dùng `sleep` cố định. Thứ hai là dữ liệu đụng nhau, nên em đặt tên theo runId. Thứ ba là trạng thái dùng chung, nên em chạy tuần tự. Retry chỉ để lấy trace mà xem, không để che lỗi."
- *"Dữ liệu test lấy ở đâu, dọn thế nào?"* → "Dạ chuẩn là mỗi test tự tạo dữ liệu riêng và dọn sau khi chạy, hoặc chạy trên DB test dựng mới rồi bỏ. Bên em dữ liệu nền là cửa hàng và checklist mẫu; dữ liệu tạo trong test đặt tên theo runId để không đụng nhau, và test có ghi dữ liệu chỉ chạy trên DB test dùng xong bỏ. Dọn tự động sau mỗi test là phần em sẽ thêm." Theo code, quy tắc dọn dữ liệu vẫn chờ backend chốt, nên đừng nói là đã có dọn tự động.
- *"Đã chạy trên CI chưa?"* → "Dạ chuẩn là chạy E2E trên CI ở mỗi pull request: job dựng PostgreSQL, chạy migrate và seed, khởi động app, cài trình duyệt bằng `npx playwright install --with-deps chromium`, chạy test, rồi lưu báo cáo HTML và trace làm artifact. Bên em đang chạy local bằng `test:e2e` và `test:e2e:regression`; đưa lên CI là bước em sẽ làm tiếp." Repo không có workflow CI. Portfolio có ghi "Playwright CI", đừng lặp lại chữ đó.
- *"Có mock API trong E2E không?"* → "E2E thật thì không mock backend. `page.route()` chỉ dùng khi cần giả lập lỗi mạng, lỗi 500 hoặc dịch vụ bên ngoài. Lần 18/05 có 2 test lỗi, em sửa test cho đúng giao diện chứ không mock cho qua."
- *"Làm lại thì cải thiện gì?"* → (1) Đăng nhập mỗi vai trò một lần rồi lưu `storageState`, các test dùng lại phiên nên nhanh hơn. (2) Bỏ chờ `networkidle`, vì Playwright khuyên chờ phần tử cụ thể thay vì chờ mạng yên. (3) Đưa lên CI. (4) Mỗi worker một DB riêng để bật chạy song song.
- *CV dòng TADALABS ghi E2E cho luồng tạo đơn → thanh toán POS.* Trên máy và trên GitHub không có code phần này. Bị hỏi thì lái sang QA/QC: "Dạ phần E2E em làm đầy đủ nhất là ở dự án QA/QC, em kể bên đó cho cụ thể ạ."

---

## Story Mapping

Không có `story-bank.md`, nên mọi dòng đều là gap. Chỉ dùng con số có trong CV đã nộp hoặc trong form.

| # | Audience | Chủ đề | Câu chuyện nguồn | Fit | Gap? |
|---|---|---|---|---|---|
| 1 | peer-tech | Dự án tiêu biểu | Hợp đồng + đối soát TTVH | strong | Dry-run ✅ theo code; các bước n8n **[bạn điền]** |
| 2 | peer-tech | Thiết kế API, kiến trúc | Contract-first, chống xuất trùng | strong | Không có |
| 3 | peer-tech | Tích hợp nhiều nguồn | iPOS → DB trung gian → SAP B1 | strong | 6 DB: 🔎 một DB tổng + 6 DB theo thương hiệu; khi job lỗi thì sao **[bạn điền]** |
| 4 | peer-tech | Tối ưu hiệu năng | TanStack Query cache ở POS (cv.md); index ghép và dọn index trùng (code) | partial | Chưa có số đo trước/sau |
| 5 | hiring-manager | Làm việc với người dùng nghiệp vụ | Lấy yêu cầu từ Pháp chế, Kế toán, QA/QC, Vận hành | strong | ✅ bạn kể ngày 09/11: phụ lục từ ghi đè chuyển sang lưu lịch sử theo hợp đồng cha và version |
| 6 | hiring-manager | Định hướng | CV: lên Middle Fullstack trong 1–2 năm | strong | Không có |
| 7 | peer-tech | Kiểm thử, chất lượng | Playwright E2E ở QA/QC (khoảng 50 test, 5 vai trò, sự cố 2 test lỗi ngày 18/05); Jest trên PostgreSQL thật ở hệ thống hợp đồng (code) | strong | Không có |

---

## Định hướng công việc [inferred: thư mời nhắc "định hướng công việc"]

- **"Định hướng 1–2 năm tới?"** → "Em muốn phát triển lên Middle Fullstack Developer trong 1–2 năm, như em ghi trong CV." Thêm ✅ bạn trả lời ngày 09/11: đào sâu backend (thiết kế database, hiệu năng, tích hợp dữ liệu), vẫn làm full-stack nếu có.
- **"Em mạnh frontend hay backend?"** → Form ghi Full-stack. ✅ bạn trả lời ngày 09/11: nền frontend lâu hơn (TADALABS), gần đây làm backend nhiều và muốn đi sâu backend
- **"Mức lương mong muốn?"** → "Dạ em muốn hỏi khung lương của vị trí này trước để đề xuất cho sát ạ." Hỏi lại lần nữa thì nói ✅ bạn trả lời ngày 09/11: 13–17 triệu; nên nói rõ gross và neo ở mức muốn nhận (xem buổi tập), hỏi rõ gross hay net. Ở VOIP24H ngày 04/11 bạn đã nói 17 triệu gross; muốn giữ mức đó thì điền vào đây.
- **"Làm onsite ở Long Trường được không?"** → ✅ bạn trả lời ngày 09/11: đi onsite được. Không nói về khoảng cách đi lại.

## Câu hỏi ngược (chọn 3)

1. "Dạ hệ thống EPM bên mình là sản phẩm của Minh Trí hay triển khai theo dự án cho từng khách hàng ạ? Dữ liệu nguồn thường lấy từ ERP nào?"
2. "Team kỹ thuật hiện có bao nhiêu người, và vị trí này sẽ bắt đầu với phần nào trước: biểu mẫu, tích hợp dữ liệu hay dashboard ạ?"
3. "Sau buổi hôm nay quy trình còn mấy vòng, và khi nào em có thể nhận phản hồi ạ?"
4. (Dự phòng) "Hình thức làm việc là onsite, hybrid hay remote ạ?"

---

## Lịch theo giờ

**Chủ nhật 08/11**

- **11:00–11:20:** gửi email xác nhận cho chị Hiếu (có hỏi về live coding và chia sẻ màn hình), thử mở link Teams, quyết định có cho scout lại repo hợp đồng không.
- **11:20–13:30:** scout 20 phút nếu bạn cho phép, rồi nghỉ trưa.
- **13:30–15:30:** đọc khối Đã chốt và bảng claim (phần lớn đã điền theo code ngày 08/11), rồi điền nốt các ô còn trống. Ô nào không có sự thật thì chọn câu ↘.
- **15:30–16:30:** tập giới thiệu (≤60 giây) và dự án (≤2 phút, rồi ≤5 phút), bấm giờ, ghi âm nghe lại.
- **19:30–19:50:** đọc khối Đã chốt, mục SSO dưới bảng claim và mục E2E Playwright.
- **21:00–22:00** (dời từ 19:50 vì thêm mục Đáp án miệng chuẩn): đọc mục **Đáp án miệng chuẩn** 15 phút, nói thành tiếng câu 1–11. Rồi mock #1 30 phút (`/career-ops interview/practice`, có ít nhất 3 câu vặn mức tự chấm, 1 câu E2E và 1 câu SSO), sửa 3 câu yếu nhất. Ngủ trước 23:30.

**Thứ Hai 09/11**

- **08:30–10:30:** đọc email của HR (nếu có code trực tiếp thì thêm 30 phút SQL), nói lại 16 câu ở mục Đáp án miệng chuẩn, mock #2, ôn bảng claim, câu hỏi ngược, câu lương. Sau 10:30 không học thêm.
- **13:00–13:30:** kiểm tra kỹ thuật (bên dưới).
- **13:50:** vào Teams.

## Hậu cần Teams

- [ ] Thử camera, mic, chia sẻ màn hình. Tên hiển thị là "Ngô Quốc Đạt".
- [ ] Tắt thông báo, sạc đầy laptop, có 4G phát wifi dự phòng, chọn chỗ yên tĩnh.
- [ ] Mở sẵn trong một cửa sổ riêng: CV đúng bản đã nộp và form đã gửi. Chỉ để tra, không đọc khi nói.
- [ ] Mở sẵn whiteboard hoặc draw.io nếu cần vẽ sơ đồ. Không mở source code TTVH hay TADALABS.
- [ ] Nếu link lỗi, gọi chị Hiếu theo số trong chữ ký email.

**Sau buổi:** ghi lại ngay các câu đã được hỏi, rồi chạy `/career-ops interview/debrief`.

---

## Round 1 Debrief — 2026-11-09

**Interviewer:** Trần Ngọc Dũng (Dylan), cố vấn kỹ thuật; có thêm người điều phối của Minh Trí Consulting.
**Round type:** technical (Microsoft Teams, khoảng 40 phút, dài hơn 30 phút dự kiến)
**Outcome:** pending
**Nguồn:** bản ghi ứng viên tự chép lời (`sessions/minh-tri-consulting-full-stack-developer-technical-2026-11-09.md`). Chỉ có tiếng ứng viên; câu hỏi dựng lại từ ngữ cảnh.

### Questions Asked
1. Luồng đối soát iPOS → DB trung gian → SAP: dùng gì (n8n), ai kéo dữ liệu, lịch chạy mấy lần, lần 2 quét lại toàn bộ hay chỉ phần lỗi. 🟡
2. Nghiệp vụ chấm điểm QC: cửa hàng tự quản lý và nhượng quyền, số tiêu chí, ai chấm (QC, QM, AM, BSM). 🟡
3. API thanh toán bị timeout: có cho bấm lại không, làm sao không trừ tiền 2 lần. ✅
4. Khách báo đơn bị tính sai khuyến mãi trên production: tìm lỗi thế nào. 🟡
5. Batch job kéo 10.000 bản ghi bị timeout, tràn RAM. 🟡
6. Tồn kho còn 1 mà 2 người, rồi 10.000 người cùng mua. 🔴
7. File dữ liệu lớn nhất từng xử lý (master data hơn 10.000 dòng, file bán hàng khoảng 1 triệu dòng) và cách xử lý. 🔴
8. Node.js dùng cho những tác vụ gì; tích hợp bên thứ ba (GHN, Shopee, Grab, Lalamove); phần AI nhận diện khách hàng. 🟡
9. Câu hỏi ngược: outsource hay product, quy mô team, ai giữ nhánh main và review PR của vendor, còn mấy vòng. ✅

**Nhận xét chung:** buổi này hỏi theo tình huống thực tế ở backend (idempotency, concurrency, batch job, file lớn, debug production), gần như không hỏi định nghĩa lý thuyết. Phần tích hợp dữ liệu và nghiệp vụ trả lời chắc; hổng ở bài toán tải lớn và kỹ thuật stream trong Node.js.

### Gaps Identified
- **Concurrency khi tải lớn (🔴).** Hai người thì `SELECT … FOR UPDATE` rồi kiểm tra lại sau khi khóa là đúng. Mười nghìn người thì không giới hạn xuống 50 request (người mua hợp lệ bị lỗi 429). Anh Dũng nhận xét câu này "đúng hướng code nhưng sai hướng business". Cách đúng: cập nhật nguyên tử có điều kiện `UPDATE inventory SET stock = stock - 1 WHERE product_id = ? AND stock >= 1`, số dòng bị ảnh hưởng là 1 thì mua được, là 0 thì báo hết hàng, không giữ khóa lâu. Tải cực lớn: trừ tồn trên Redis bằng lệnh nguyên tử, chỉ request thành công mới vào queue để worker tạo đơn.
- **File 1 triệu dòng trong Node.js (🔴).** Không đọc cả file vào bộ nhớ. Đọc theo stream (`fs.createReadStream` với readline hoặc csv-parser), gom mỗi 1.000 dòng rồi bulk insert, tạm dừng luồng đọc trong lúc ghi (backpressure), nên RAM ổn định dù file lớn tới đâu.
- **Batch job (🟡).** Tránh trả lời bằng "tăng timeout". Phân trang theo cursor (`WHERE id > last_id ORDER BY id LIMIT 2000`), ghi checkpoint sau mỗi lô để chạy tiếp từ chỗ dừng, upsert để chạy lại không trùng.
- **Từ vựng.** "Tác vụ" trong câu hỏi Node.js nghĩa là các việc backend xử lý: API, job chạy nền, cron, queue, gọi đối tác. Khi chưa hiểu, hỏi lại kèm phỏng đoán: "Dạ ý anh là các job chạy nền hay các module nghiệp vụ ạ?".
- **Claim cần kiểm lại trước vòng sau:** "dùng message queue để đồng bộ dữ liệu", "viết backend Node.js cho thanh toán, khuyến mãi đa tầng, tích hợp GHN, Shopee, Grab, Lalamove" ở TADALABS. CV ghi TADALABS là Frontend Developer và backend POS chạy trên ERPNext (Frappe, Python), nên phần này phải nói đúng phạm vi.

### Next Round
**Format:** chưa biết
**Interviewers:** chưa biết
**Priority prep:** concurrency khi tải lớn; stream file lớn trong Node.js; batch job có checkpoint và backfill.

### Process Intel
**Comp discussed:** chưa thấy trong bản ghi.
**Timeline:** khoảng 2 ngày sau buổi (tới 11/11/2026) báo kết quả; nếu đậu thì trao đổi lương.
**Other candidates:** không đề cập.
**Next steps:** chờ HR phản hồi.
**Bối cảnh team:** khách hàng đưa cả source code, Minh Trí làm chung với vendor của khách; team nội bộ có 2 dev chính và vài freelancer, giữ nhánh main và review, merge PR của vendor.
