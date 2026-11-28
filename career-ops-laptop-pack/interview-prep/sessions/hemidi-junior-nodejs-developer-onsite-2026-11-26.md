---
company: HEMIDI
role: Junior NodeJS Developer
round: onsite
date: 2026-11-26
interviewer_role: Anh Xuân Đạt (Lead Team Development), Anh Vương (Sub-lead) — có mặt Anh Bảo (Middle Back-end)
source: debrief
input_source: audio-recording
---

# Toàn Văn Bóc Băng Phỏng Vấn — HEMIDI (Junior NodeJS Developer)

- **File ghi âm gốc:** `D:\study\2026\interview\Ghi tiêu chuẩn 1.mp3`
- **Thời lượng thực tế:** `40 phút 38 giây` (`00:00 -> 40:38` / `2,438.2 giây`)
- **Hình thức & Địa điểm:** Phỏng vấn trực tiếp (onsite) tại văn phòng HEMIDI — 483 Nguyễn Oanh, Gò Vấp, TP. HCM
- **Thành phần tham gia:**
  1. **🎙️ Anh Xuân Đạt (Lead Dev):** Lead team Development (người mở đầu phỏng vấn, giới thiệu team, hỏi sâu về dự án cũ, AI workflow/debug, Docker, tối ưu SQL, tiếng Anh, Selling Sync & chốt kết quả).
  2. **🎙️ Anh Vương (Sub-lead):** Sub-lead team Development (tham gia hỏi sâu kỹ thuật: NestJS, TypeORM/Prisma, Migration, Redis/n8n, Socket vs SSE, OAuth2/OIDC, bảo mật CSRF/XSS, chống trùng SAP B1, OmniChat, JWT, AI Harness & Spec-Kit, Saga/Outbox, SQL JOIN/`NULL`/Transaction, BullMQ/Idempotency).
  3. **🎙️ Anh Bảo (Middle Back-end):** Được anh Xuân Đạt giới thiệu ở đầu buổi (`00:46`), gần như không đặt câu hỏi trong buổi phỏng vấn (chỉ có 1 lượt đáp rất nhỏ nghi ở `37:36`).
  4. **👤 Quốc Đạt (Ứng viên):** Ngô Quốc Đạt — ứng viên vị trí Junior NodeJS Developer.

> **Quy ước ghi chép trung thực (Zero-Fabrication):**
> - Nội dung được bóc băng nguyên văn 100% theo từng lượt lời (bao gồm ngập ngừng, ngắt quãng, tự sửa lời, hỏi lại). Không tóm tắt, không tự bịa thêm chữ.
> - Những từ/cụm từ bị nhỏ tiếng, lướt âm hoặc xa micro được giữ nguyên đánh dấu `[không rõ: ...]` hoặc `[âm thanh nhỏ: ...]`.
> - Các đoạn âm thanh ranh giới quan trọng (như `02:30 -> 03:25`, `13:25 -> 13:45`, `14:50 -> 15:10`, `24:50 -> 25:10`, `38:20 -> 38:40`) đã được tách riêng và chuẩn hóa âm lượng (`loudnorm`) để kiểm tra lại chính xác.

---

## Mục lục nhanh theo dòng thời gian

1. [Đoạn 1 (`00:00 -> 06:55`): Chào hỏi, Giới thiệu bản thân & Kinh nghiệm tại TADALABS / Thịnh Thế Vinh Hoa](#đoạn-1-0000---0655-chào-hỏi-giới-thiệu-bản-thân--kinh-nghiệm-tại-tadalabs--thịnh-thế-vinh-hoa)
2. [Đoạn 2 (`06:57 -> 09:50`): NestJS, TypeORM vs Prisma, Migration, n8n, Socket vs SSE](#đoạn-2-0657---0950-nestjs-typeorm-vs-prisma-migration-n8n-socket-vs-sse)
3. [Đoạn 3 (`10:00 -> 12:47`): OAuth2 / OIDC / Microsoft Azure SSO & Bảo mật (CSRF, XSS)](#đoạn-3-1000---1247-oauth2--oidc--microsoft-azure-sso--bảo-mật-csrf-xss)
4. [Đoạn 4 (`12:49 -> 14:44`): Cách kiểm soát code AI, AgentKit, Debug Production & Docker](#đoạn-4-1249---1444-cách-kiểm-soát-code-ai-agentkit-debug-production--docker)
5. [Đoạn 5 (`14:55 -> 17:17`): Xuất bút toán SAP B1 — Chống trùng (Redis + Unique Key), Locking & Phụ lục sửa giá](#đoạn-5-1455---1717-xuất-bút-toán-sap-b1--chống-trùng-redis--unique-key-locking--phụ-lục-sửa-giá)
6. [Đoạn 6 (`17:44 -> 20:07`): OmniChat — Phân công sàn, Rate Limit / Retry & Realtime Webhook](#đoạn-6-1744---2007-omnichat--phân-công-sàn-rate-limit--retry--realtime-webhook)
7. [Đoạn 7 (`20:10 -> 21:13`): Kiến trúc JWT & Câu hỏi "JWT có mã hóa không?"](#đoạn-7-2010---2113-kiến-trúc-jwt--câu-hỏi-jwt-có-mã-hóa-không)
8. [Đoạn 8 (`21:28 -> 26:58`): Harness AI (Claude Code vs Oh My Pi vs Pi), Rủi ro Ban, Spec-Kit & Custom Skill](#đoạn-8-2128---2658-harness-ai-claude-code-vs-oh-my-pi-vs-pi-rủi-ro-ban-spec-kit--custom-skill)
9. [Đoạn 9 (`26:59 -> 27:10`): Saga & Outbox Design Pattern](#đoạn-9-2659---2710-saga--outbox-design-pattern)
10. [Đoạn 10 (`27:32 -> 31:36`): Tối ưu SQL / Dữ liệu lớn (iPOS, Index, Redis, AI Gen SQL & EXPLAIN ANALYZE)](#đoạn-10-2732---3136-tối-ưu-sql--dữ-liệu-lớn-ipos-index-redis-ai-gen-sql--explain-analyze)
11. [Đoạn 11 (`31:51 -> 34:13`): Nền tảng SQL — Các phép JOIN, `NULL = NULL` & Transaction](#đoạn-11-3151---3413-nền-tảng-sql--các-phép-join-null--null--transaction)
12. [Đoạn 12 (`34:27 -> 35:42`): BullMQ — Xử lý lỗi 429 & Trùng dữ liệu (Idempotency Key)](#đoạn-12-3427---3542-bullmq--xử-lý-lỗi-429--trùng-dữ-liệu-idempotency-key)
13. [Đoạn 13 (`35:43 -> 37:22`): Tiếng Anh (TOEIC 475), Đọc tài liệu sàn & Viết Spec](#đoạn-13-3543---3722-tiếng-anh-toeic-475-đọc-tài-liệu-sàn--viết-spec)
14. [Đoạn 14 (`37:32 -> 40:38`): Ứng viên hỏi ngược (Team size, Selling Sync, Node/Nest), Di chuyển, Lịch Onboard & Kết thúc](#đoạn-14-3732---4038-ứng-viên-hỏi-ngược-team-size-selling-sync-nodenest-di-chuyển-lịch-onboard--kết-thúc)

---

## Các chỗ âm thanh nhỏ / lướt & nội dung đã được ứng viên xác nhận bổ sung

| Mốc thời gian | Người nói | Nội dung / Trạng thái | Ghi chú |
|---|---|---|---|
| `02:38 -> 02:59`, `06:40 -> 06:55` | Anh Xuân Đạt & Quốc Đạt | **✅ Đã xác nhận:** Hệ thống **`QA/QC`** | Dashboard kiểm soát 200 cửa hàng nhận bàn giao từ dev trước |
| `07:58 -> 08:11` | Anh Vương & Quốc Đạt | **✅ Đã xác nhận:** Đạt đáp **`Dạ đúng ạ.`** (không phải `"Dạ không"`) | Đạt không hiểu câu hỏi về format file migration nên đáp `"Dạ đúng ạ"`, anh Vương lắc đầu |
| `11:39 -> 12:47` | Anh Vương & Quốc Đạt | **✅ Đã xác nhận:** Hỏi bảo mật **`CSRF, XSS`** | Đạt quên nên nói không biết / không nhớ, để về xem lại |
| `13:33 -> 13:37` | Anh Xuân Đạt & Quốc Đạt | **✅ Đã xác nhận:** **`Duy Nguyễn đúng không?`** → **`Dạ đúng rồi, Duy Nguyễn.`** | Nhắc tên tác giả bộ AgentKit / ClaudeKit |
| `24:09` | Quốc Đạt | **✅ Đã xác nhận:** Quên tên slot/role trong Oh My Pi | Nhớ `default`, `advisor` còn tên role ở giữa bị quên nên nói lướt |
| `03:30 -> 03:38` | Anh Xuân Đạt | `...một chức năng mà em tâm đắc nhất trong [không rõ] công ty Vinh Hoa?` | Mất 1–2 từ nối giữa `trong` và `công ty Vinh Hoa` |
| `05:46 -> 06:02` | Anh Xuân Đạt | `...em [không rõ: suspend / ...] nó, rồi em tạo lại một cái hợp đồng khác...` | Nghe giống `suspend` nhưng phát âm hơi lướt |
| `09:03 -> 09:05` | Anh Vương | `Xử lý dữ liệu... [không rõ: ...nữa hả / nói nhỏ]` | Câu nói chêm ngắn, rất nhỏ |
| `10:12 -> 10:13` | Anh Xuân Đạt / Vương | `[nghi giọng Vương/Xuân Đạt] [không rõ: Windows...?]` | Xen ngắn 1 từ lúc hỏi OAuth2 |
| `17:44 -> 17:51` | Anh Vương | `...hay là chỉ làm cái giao diện? Kiểu [không rõ: bên ngoài tương tác sao?]` | Đuôi câu nói nhỏ |
| `19:26 -> 19:35` | Anh Vương | `...hóa đơn chứng từ bên em [không rõ: kiểm / chuyển] dữ liệu như nào?` | Nói nhanh (trong băng bạn cũng hỏi lại câu này) |
| `19:41 -> 19:49` | Anh Vương | `Tức là các [không rõ: ...] nếu các sàn nó thay đổi một cái sản phẩm gì đó...` | Lướt 1–2 từ ngay sau `Tức là các` |
| `25:54 -> 25:58` | Anh Xuân Đạt | `[nghi giọng Xuân Đạt] [không rõ: Cũng/Em] đã từng custom skill vào trong mấy cái [không rõ: này chưa]?` | Giọng trầm xa mic |
| `31:10 -> 31:14` | Anh Xuân Đạt | `[nghi giọng Xuân Đạt/Vương] Còn phần tính đúng đắn, khi mà query một câu SQL thì em verify thử?` | Nghi giọng Anh Xuân Đạt (hoặc Anh Vương) nói hơi xa mic |
| `33:20 -> 33:41` | Quốc Đạt | `...em không... [không rõ: đi/ý] ... những cái [không rõ: kiểu dữ liệu đó]` | Nói nhỏ dần ở đoạn cuối câu giải thích `NULL` |
| `34:39 -> 34:56` | Quốc Đạt | `[nói nhỏ, không rõ: ... lỗi 429 ...]` (đoạn lẩm bẩm nghĩ trước khi đáp `"Ờ... em sẽ cho nó retry lại."`) | Lẩm bẩm nhỏ lúc suy nghĩ |
| `39:33 -> 39:47` | Anh Xuân Đạt | `Từ Bình Thạnh qua đây chắc cũng [không rõ: ...]?` và `Chuyển qua đây [không rõ: ...].` | Giọng nhỏ cuối câu khi hỏi quãng đường đi làm |

---

## Toàn văn chi tiết từng lượt lời (`00:00 -> 40:38`)

### Đoạn 1 (`00:00 -> 06:55`): Chào hỏi, Giới thiệu bản thân & Kinh nghiệm tại TADALABS / Thịnh Thế Vinh Hoa

- **[00:01 -> 00:02] 👤 Quốc Đạt (Ứng viên):** Dạ, chào anh.
- **[00:02 -> 00:03] 🎙️ Anh Xuân Đạt (Lead Dev):** `[âm thanh nhỏ: Chào em.]`
- **[00:11 -> 00:12] 🎙️ Anh Xuân Đạt (Lead Dev):** Em Đạt đúng không?
- **[00:12 -> 00:13] 👤 Quốc Đạt (Ứng viên):** Dạ, đúng rồi ạ.
- **[00:25 -> 00:26] 🎙️ Anh Xuân Đạt (Lead Dev):** Mình tới đây lâu chưa?
- **[00:26 -> 00:28] 👤 Quốc Đạt (Ứng viên):** Ừm... tới cũng được 15 phút.
- **[00:28 -> 00:29] 🎙️ Anh Xuân Đạt (Lead Dev):** Nói chuyện với HR rồi đúng không?
- **[00:29 -> 00:31] 👤 Quốc Đạt (Ứng viên):** Dạ, nói chuyện rồi.
- **[00:31 -> 00:33] 🎙️ Anh Xuân Đạt (Lead Dev):** Ừm. Nhà có gần đây không?
- **[00:33 -> 00:35] 👤 Quốc Đạt (Ứng viên):** Ừm, dạ em ở Bình Thạnh.
- **[00:46 -> 00:54] 🎙️ Anh Xuân Đạt (Lead Dev):** Chào Đạt ha. Thì anh tên là Đạt, anh là... `[cười nhẹ]` Lead của team Development. Thì đây là Vương là Sub-lead, còn Bảo là middle back-end.
- **[00:54 -> 00:55] 👤 Quốc Đạt (Ứng viên):** Dạ.
- **[00:55 -> 01:03] 🎙️ Anh Xuân Đạt (Lead Dev):** Ok, thì cảm ơn em đã tham gia buổi phỏng vấn hôm nay. Thì đầu tiên em giới thiệu ha.
- **[01:03 -> 02:11] 👤 Quốc Đạt (Ứng viên):** À dạ, thì em cũng... em là tên là Đạt thì là... em là tốt nghiệp trường Đại học Công nghiệp Thành phố Hồ Chí Minh. Thì em có khoảng 1 năm 8 tháng kinh nghiệm làm việc tại vị trí fullstack. Thì stack của em là Node với Next.js. Ừm... tại TADALABS á thì em làm về... em trực tiếp làm về cái phân hệ là POS và là phát triển cái hệ thống chat đa kênh OmniChat. Ừm... gần đây thì ở Thịnh Thế Vinh Hoa á thì em làm về vấn đề là... phụ trách về vấn đề là phân tích nghiệp vụ, ờ thiết kế và phát triển cái hệ thống về quản lý các cái hồ sơ mặt bằng... dành cho nội bộ. Ngoài ra thì em cũng có phát triển một vài cái tool... tự... một vài cái tool nội bộ về cái phần là đối soát dữ liệu từ phía iPOS về phía DB trung gian để mà kiểm tra dữ liệu sync sale nó như thế nào. Thì em cũng có tìm hiểu là công ty mình thì là... làm về... Selling Sync á thì nó cũng là về phần đối soát tồn kho, về phần đơn hàng... thì nó cũng giống với cái mà em đã làm ở bên máy POS đồ thì em... đó là lý do mà em apply vị trí công ty mình. Dạ.
- **[02:11 -> 02:14] 🎙️ Anh Xuân Đạt (Lead Dev):** Hiện tại em đang làm ở bên... Vinh Hoa á?
- **[02:14 -> 02:23] 👤 Quốc Đạt (Ứng viên):** Ờ dạ, em đang bàn giao lại, ấy là xong rồi á anh. Thì em đang hỗ trợ online một số vấn đề ví dụ như là bên đó không hiểu thôi.
- **[02:23 -> 02:26] 🎙️ Anh Xuân Đạt (Lead Dev):** Ừm. Là có thể... ví dụ muốn onboard trong... thì trong khoảng bao lâu?
- **[02:26 -> 02:29] 👤 Quốc Đạt (Ứng viên):** Dạ, em có thể onboard là thứ Ba tuần sau.
- **[02:29 -> 02:30] 🎙️ Anh Xuân Đạt (Lead Dev):** Thứ Ba tuần sau.
- **[02:30 -> 02:31] 👤 Quốc Đạt (Ứng viên):** `[âm thanh nhỏ: Dạ.]`
- **[02:33 -> 02:38] 🎙️ Anh Xuân Đạt (Lead Dev):** Ừm. Vậy role ở... role của em ở bên công ty Vinh Hoa là `[âm thanh nhỏ: làm gì?]`
- **[02:38 -> 02:59] 👤 Quốc Đạt (Ứng viên):** Dạ, em làm về fullstack tức là... à tức là bên đó là em là... phần lớn là công ty F&B nó sẽ là về phần vận hành. Ngoài ra thì em cũng có phát triển một vài cái webapp nội bộ ví dụ như là cho QA/QC, lại quản lý hợp đồng á thì đó là một mình em sẽ là người thực hiện. Ngoài ra cũng có một hai bạn intern để mà hỗ trợ em thôi.
- **[03:00 -> 03:08] 🎙️ Anh Vương (Sub-lead):** `[nghi giọng Vương/Xuân Đạt]` Rồi. Bên á... Thịnh Thế Vinh Hoa là team size của cái bộ phận phát triển là nhiêu người?
- **[03:08 -> 03:15] 👤 Quốc Đạt (Ứng viên):** Ừm... bộ phận IT là khoảng... 6 người. Dạ, còn về phần phát triển hệ thống thì là 3 người.
- **[03:16 -> 03:20] 🎙️ Anh Xuân Đạt (Lead Dev):** À... em fullstack thì em focus vào back-end hơn đúng không?
- **[03:20 -> 03:25] 👤 Quốc Đạt (Ứng viên):** Dạ... ừm... cả back với front thì em cũng làm được hết.
- **[03:25 -> 03:26] 🎙️ Anh Xuân Đạt (Lead Dev):** `[âm thanh nhỏ: Ờ.]`
- **[03:30 -> 03:38] 🎙️ Anh Xuân Đạt (Lead Dev):** Thế em có thể mô tả một chức năng mà em tâm đắc nhất trong `[không rõ]` công ty Vinh Hoa?
- **[03:38 -> 04:50] 👤 Quốc Đạt (Ứng viên):** Ừm... là về phần... một cái tính năng đó là về phần xây dựng cái chu kỳ thanh toán... ờ của các hợp đồng á. Tức là một cái hợp đồng nó sẽ có... từng cái chu kỳ, ví dụ như là 1 tháng, 3 tháng, 6 tháng. Thì khi mà có một cái phụ lục sinh ra hay là một cái thanh lý sinh ra á thì cái số tiền đó... mình phải được update lại. Ví dụ như là... ờm... ờ ví dụ như là khi có một cái phụ lục sinh ra thì mình phải xác định được cái số tiền để mình... mình đã chốt ở những cái tháng trước, và những cái tháng nào mà mình có thể được phép update lại. Thì theo logic, theo cái nghiệp vụ thì bên công ty em là cái hệ thống này là những cái tháng nào mà mình đã thanh toán rồi thì mình sẽ không được update. Tuy nhiên thì khi mà thanh... khi mình làm một cái phụ lục á, thì mình có thể update lại những cái tháng trước đó. Thì khi... thì với cái logic như thế thì em đã chốt với nghiệp vụ bên kia là sẽ không được update những cái chu kỳ đã được thanh toán rồi, mình chỉ được update những cái chu kỳ mà chưa thanh toán thôi.
- **[04:51 -> 04:53] 🎙️ Anh Xuân Đạt (Lead Dev):** Thế em xử lý nó như nào?
- **[04:53 -> 05:18] 👤 Quốc Đạt (Ứng viên):** Thì... em sẽ có... em sẽ có những cái field ví dụ như là... ờ... ừm... chu kỳ này thuộc cái hợp đồng nào và... đã được thanh toán chưa? Thì khi mà em thực hiện á thì em sẽ kiểm tra những cái giá trị trong đó để mà em xác định coi nó có được update hay không.
- **[05:29 -> 05:34] 🎙️ Anh Xuân Đạt (Lead Dev):** Vậy cùng một chu kỳ mà có hai hợp đồng nó cùng hết hạn cùng lúc thì sao?
- **[05:34 -> 05:46] 👤 Quốc Đạt (Ứng viên):** Một chu kỳ mà hai hợp đồng? Một hợp đồng chỉ có... một hợp đồng sẽ có nhiều chu kỳ thôi chứ sao một chu kỳ có nhiều hợp đồng anh?
- **[05:46 -> 06:02] 🎙️ Anh Xuân Đạt (Lead Dev):** Tức là... ví dụ cái hợp đồng của em `[👤 Quốc Đạt: Dạ]` hết hạn rồi, rồi em tạo luồng... ờ... em `[không rõ: suspend / ...]` nó, rồi em tạo lại một cái hợp đồng khác cho khách hàng... hay là em sẽ gia hạn nó?
- **[06:02 -> 06:17] 👤 Quốc Đạt (Ứng viên):** Đúng rồi anh. Thì mình sẽ có nhiều cái trường hợp ví dụ như là: một là phụ lục — phụ lục là một là thay đổi số tiền; hai là thanh lý là chấm dứt hợp đồng; còn ba là mình sẽ có một là gia hạn hợp đồng. Sẽ có nhiều mục khác nhau.
- **[06:40 -> 06:49] 🎙️ Anh Xuân Đạt (Lead Dev):** `[âm thanh nhỏ: ...QA/QC?]` Từng có làm một cái dashboard cho... kiểm soát cho 200 cửa hàng?
- **[06:49 -> 06:55] 👤 Quốc Đạt (Ứng viên):** Dạ. Thì cái đó... thì cái hệ thống QA/QC đó là của một bạn trước đã làm, khi mà em vô thì em sẽ là người tiếp nhận nó và phát triển thêm.

---

### Đoạn 2 (`06:57 -> 09:50`): NestJS, TypeORM vs Prisma, Migration, n8n, Socket vs SSE

- **[06:57 -> 06:59] 🎙️ Anh Xuân Đạt (Lead Dev):** Vương có hỏi chưa?
- **[07:00 -> 07:05] 🎙️ Anh Vương (Sub-lead):** Là em làm NestJS... được bao lâu rồi?
- **[07:06 -> 07:12] 👤 Quốc Đạt (Ứng viên):** Ừm... Nest thì em làm được khoảng... 6 tháng.
- **[07:13 -> 07:17] 🎙️ Anh Vương (Sub-lead):** `[âm thanh nhỏ: ...cũng biết...]` biết rõ TypeORM?
- **[07:18 -> 07:22] 👤 Quốc Đạt (Ứng viên):** TypeORM thì em chưa có được sử dụng nhiều á, em ở đây em sử dụng là Prisma với lại PostgreSQL là chính. Nhưng mà em nghĩ là để mà thay đổi thì em cũng có thể thích nghi được.
- **[07:22 -> 07:30] 🎙️ Anh Vương (Sub-lead):** SQL thì... migration sao? Em có thể mô tả một cấu trúc một file migration không?
- **[07:31 -> 07:41] 👤 Quốc Đạt (Ứng viên):** Ừm... Không, em... cái này thì em sử dụng AI để mà em hỗ trợ làm thì em cũng không có nhớ cái phần migration nữa.
- **[07:43 -> 07:50] 🎙️ Anh Vương (Sub-lead):** Thế... toàn bộ migration là do AI gen, hay là... khi mà tạo file migration là như nào?
- **[07:50 -> 07:57] 👤 Quốc Đạt (Ứng viên):** Dạ em sử dụng AI để mà em phân tích trước xong rồi AI sẽ là người gen.
- **[07:58 -> 08:04] 🎙️ Anh Vương (Sub-lead):** Tức là nó sẽ không có theo format của... `[không rõ: name file / name type]` do migration tạo ra đúng không?
- **[08:04 -> 08:11] 👤 Quốc Đạt (Ứng viên):** Dạ đúng ạ. *(ứng viên xác nhận: lúc đó không rõ ý anh Vương hỏi gì nên đáp "Dạ đúng ạ", và anh Vương lắc đầu)*
- **[08:12 -> 08:19] 🎙️ Anh Vương (Sub-lead):** Thấy có sử dụng Redis với n8n, có thể mô tả cái tích hợp của... `[âm thanh nhỏ: nó]`?
- **[08:20 -> 09:01] 👤 Quốc Đạt (Ứng viên):** Ờ dạ, thì em dùng n8n là cho cái phần... xây dựng mấy cái tool nội bộ về phần đối soát tự động á. Là khi mà trước đó, trước khi mà chưa có á, thì kế toán họ sẽ là người vô những cái trang web để mà họ... hằng ngày á họ sẽ vô để mà họ xem cái dữ liệu này nó đang bị thiếu ở đâu. Thì em có làm việc với kế toán để mà xác định được cái workflow nó đi như thế nào, họ lấy nguồn dữ liệu ở đâu á, thì em sử dụng n8n để mà em coi những cái dữ liệu ở phía bên đó, và hỏi họ những cái edge case nào có thể xảy ra thì để mà em xây dựng cái tool. Thì thường là cái tool của em nó sẽ chạy vào lúc 8:00 sáng để mà nó đối soát dữ liệu của hai phía. Thì khi mà có rồi á thì em sẽ dùng nó để em sinh ra output.
- **[09:03 -> 09:05] 🎙️ Anh Vương (Sub-lead):** Xử lý dữ liệu... `[không rõ: ...nữa hả / nói nhỏ]`
- **[09:11 -> 09:17] 🎙️ Anh Vương (Sub-lead):** Thế em có làm về cái phần chat đa kênh `[👤 Quốc Đạt: Dạ]` sử dụng Socket?
- **[09:24 -> 09:35] 🎙️ Anh Vương (Sub-lead):** Em sao... tại sao em dùng Socket mà không sử dụng... mô hình khác như Server-Sent Events?
- **[09:36 -> 09:38] 👤 Quốc Đạt (Ứng viên):** Ừm... cái này là về phần stack là của tech lead quyết định, em sẽ là người follow theo.
- **[09:39 -> 09:49] 🎙️ Anh Vương (Sub-lead):** Vậy em có hiểu tại sao không? Hoặc biết bản chất của cái việc chọn... so sánh?
- **[09:49 -> 09:50] 👤 Quốc Đạt (Ứng viên):** Dạ không ạ.

---

### Đoạn 3 (`10:00 -> 12:47`): OAuth2 / OIDC / Microsoft Azure SSO & Bảo mật (CSRF, XSS)

- **[10:00 -> 10:06] 🎙️ Anh Vương (Sub-lead):** `[không rõ: Ý...]` `[tiếng gõ bàn]` muốn hỏi về luồng OAuth2. Em có thể mô tả cái luồng hoạt động của nó không?
- **[10:06 -> 10:10] 👤 Quốc Đạt (Ứng viên):** Ừm, thì cái luồng Microsoft, Microsoft Auth á thì... ờ, ở... cái nào anh?
- **[10:11 -> 10:12] 🎙️ Anh Vương (Sub-lead):** OAuth2.
- **[10:12 -> 10:13] 🎙️ Anh Xuân Đạt (Lead Dev):** `[nghi giọng Vương/Xuân Đạt]` `[không rõ: Windows...?]`
- **[10:13 -> 10:14] 👤 Quốc Đạt (Ứng viên):** À, Auth2...
- **[10:15 -> 10:17] 🎙️ Anh Vương (Sub-lead):** OAuth2, OIDC, luồng Auth ấy.
- **[10:26 -> 10:29] 👤 Quốc Đạt (Ứng viên):** Là cái SSO đúng không anh, hay là cái nào?
- **[10:29 -> 10:30] 🎙️ Anh Vương (Sub-lead):** SSO.
- **[10:30 -> 10:30] 🎙️ Anh Xuân Đạt (Lead Dev):** `[nghi giọng Xuân Đạt/Quốc Đạt]` SSO.
- **[10:30 -> 10:55] 👤 Quốc Đạt (Ứng viên):** À dạ, thì em sử dụng... cái thư viện của... Microsoft Azure để mà em... tích hợp chung với cái... công ty em là sử dụng cái... sử dụng cái Microsoft Azure á, thì em sử dụng cái thư viện của nó. Khi mà em đăng nhập á thì em sẽ lấy cái token được sinh ra ở phía bên Azure để mà em lưu ở trong cái hệ thống của mình. Thì em sử dụng nó để mà làm ra một cái... refresh token luôn.
- **[10:57 -> 11:05] 🎙️ Anh Vương (Sub-lead):** Ừm. Có thể mô tả cái luồng... đầu, từ lúc đăng nhập, nhận token rồi refresh như thế nào?
- **[11:05 -> 11:36] 👤 Quốc Đạt (Ứng viên):** Ờ khi mà đăng nhập á thì... bên Azure nó sẽ trả về cho mình một cái token. Thì token đó em sẽ lưu vô DB để mà nó làm là một cái refresh token. Và mình sẽ sinh ra một cái access token để mà... hệ thống nó sẽ nhận diện mình thay vì mình sẽ đăng nhập qua cái... Azure Azure đó nữa. Và khi mà mình refresh á thì mình sẽ dùng cái refresh token đó để mình... đăng nhập lại ở bên phía Azure.
- **[11:39 -> 11:44] 🎙️ Anh Vương (Sub-lead):** Thế `[không rõ: ... em xử lý]` mấy lỗi `[không rõ: kiểm thử...]` như CSRF, XSS chưa?
- **[11:45 -> 11:46] 👤 Quốc Đạt (Ứng viên):** Dạ sao ạ?
- **[11:46 -> 11:48] 🎙️ Anh Vương (Sub-lead):** Các lỗi bảo mật ấy.
- **[11:49 -> 11:53] 👤 Quốc Đạt (Ứng viên):** Em có nghe qua nhưng mà em không nhớ rõ lắm. *(ứng viên xác nhận: hỏi CSRF, XSS thì quên nên bảo không biết)*
- **[11:54 -> 11:56] 🎙️ Anh Vương (Sub-lead):** `[không rõ: Hay là kiểu xài key à? / Thế đã từng...?]`
- **[11:56 -> 11:57] 👤 Quốc Đạt (Ứng viên):** Dạ không.
- **[11:57 -> 11:58] 🎙️ Anh Vương (Sub-lead):** `[không rõ: Em]` có thể mô tả không?
- **[12:13 -> 12:47] 👤 Quốc Đạt (Ứng viên):** Ừm... dạ cái này để em về em xem lại, em không nhớ luôn. Tại vì bên phía công ty em á thì team size nó... về phần phát triển nó chỉ có là một mình em với hai bạn. Thì em sử dụng phần lớn là em dùng AI để mà em hỗ trợ thêm. Thì em có... dùng những cái bộ kit để mà em hỗ trợ làm cho vấn đề research và phát triển nhanh hơn.

---

### Đoạn 4 (`12:49 -> 14:44`): Cách kiểm soát code AI, AgentKit, Debug Production & Docker

- **[12:49 -> 12:55] 🎙️ Anh Xuân Đạt (Lead Dev):** Vậy em kiểm soát AI như nào khi mà... dụ em chưa có kiến thức về một cái phần nào đó?
- **[12:55 -> 13:33] 👤 Quốc Đạt (Ứng viên):** Thì... trước khi làm á thì em sẽ... research cái... cái đó trước để mà em hiểu nó... thực thi như thế nào, sau đó em mới lên cái... plan cho AI thực thi, thì em sẽ là người review cái plan đó nó... cái luồng nó đi như thế nào. Sau khi mà, khi mà AI nó code xong á thì em sẽ... xem những cái phần... nó được sinh ra. Ngoài ra thì có... trong bộ kit đó nó sẽ có những cái... skill về phần... ờ... ví dụ như là code review hay là testing đồ á, thì em sẽ sử dụng nó để mà hỗ trợ thêm. Em sử dụng bộ là Agent Kit á của... anh... của team Việt Nam mình sinh ra.
- **[13:33 -> 13:34] 🎙️ Anh Xuân Đạt (Lead Dev):** Duy Nguyễn đúng không? *(ứng viên xác nhận)*
- **[13:34 -> 13:37] 👤 Quốc Đạt (Ứng viên):** Dạ đúng rồi, Duy Nguyễn.
- **[13:38 -> 13:49] 🎙️ Anh Xuân Đạt (Lead Dev):** Thế... việc code AI sinh ra em có tự tin là ví dụ gặp bug thì em biết được chính xác cái hàm nào nó chạy lỗi không? Để đặt... log... `[không rõ: đi bug / debug]` lỗi không?
- **[13:51 -> 14:07] 👤 Quốc Đạt (Ứng viên):** Ừm... được anh. Ví dụ, ví dụ như một cái... lỗi trên production ấy thì mình có thể hiểu... mình có thể tìm hiểu xem là nó bị lỗi ở... phần network nào á, mình có thể bật tool để mình xem thử nó bị ở... `[không rõ: ...]` ở cái API nào. Sau đó là mình sẽ... thực thi nó trên staging hoặc là trên local của mình để mà debug nó.
- **[14:08 -> 14:10] 🎙️ Anh Xuân Đạt (Lead Dev):** Và em có sử dụng Docker không?
- **[14:11 -> 14:27] 👤 Quốc Đạt (Ứng viên):** Docker thì em có sử dụng nhưng mà... về phần... nắm chủ thì em gần như không có nắm chủ. Là anh... anh lead bên kia sẽ là người nắm chủ. Tức là em chỉ Docker để mà em sử dụng trên phía local em thôi, sau khi mà test ok hết tất cả thì sẽ là anh bên kia ảnh sẽ là người triển khai.
- **[14:28 -> 14:39] 🎙️ Anh Xuân Đạt (Lead Dev):** Thế làm sao mà đồng bộ hóa được giữa... em... trên server production không sử dụng Docker thì làm sao em check bug được? Em đọc log ở đâu?
- **[14:40 -> 14:44] 👤 Quốc Đạt (Ứng viên):** Thì... nhờ anh hỗ trợ về phần... gửi log qua.

---

### Đoạn 5 (`14:55 -> 17:17`): Xuất bút toán SAP B1 — Chống trùng (Redis + Unique Key), Locking & Phụ lục sửa giá

- **[14:55 -> 15:06] 🎙️ Anh Vương (Sub-lead):** Ở trong CV em ghi là giúp kế toán xuất bút toán sang SAP B1 đúng kỳ và không trùng lặp. Thì em dùng chống trùng như nào?
- **[15:06 -> 16:08] 👤 Quốc Đạt (Ứng viên):** Dạ, em chống trùng là... *(ngập ngừng ~4 giây)* Ờ, khi mà một cái... tức là trong cái database của em á, thì nó sẽ— khi cái chu kỳ đó sinh ra sẽ có thêm một cái trường đó là được xuất hay chưa. Thì cái trường đó sẽ là... nhận diện được là cái chu kỳ đã được xuất hay không. Còn vấn đề xuất trùng, ví dụ như là hai người cùng nhau xuất cùng một lúc á, thì em sẽ sử dụng Redis để mà em chặn cái tiến trình đang chạy thực thi hiện tại. Ví dụ như một request vô á, thì em sẽ tạo ra nó một cái... Redis, một cái cache cho nó là một cái ID này của cái chu kỳ này. Thì khi có một request khác song song vô á, thì nó sẽ bắn lại là `[không rõ: cái]` đang có người xuất. Ờ, đó là cái tầng thứ nhất, còn tầng thứ hai thì khi mà vô trong phía database á, thì sẽ có trường unique key để mà mình... *(ngừng ~3 giây)* không cho nó tạo ra một cái... trùng lặp lại.
- **[16:08 -> 16:10] 🎙️ Anh Vương (Sub-lead):** Ừ.
- **[16:10 -> 16:30] 👤 Quốc Đạt (Ứng viên):** Thì... cái đó là do cái phần này thì nó không có quá khó về cái... thời gian thực hiện á, còn ví dụ như mà những cái bài toán ví dụ như của mình ví dụ như là flash sale hay là gì á, thì mình sẽ có dùng transaction để mình for lock— for update để mình khóa lock nó lại. Thì tùy vào bài toán thì em sẽ chọn một cách hợp lý.
- **[16:40 -> 16:46] 🎙️ Anh Vương (Sub-lead):** Nhưng mà, nếu bút toán đã xuất— hóa đơn xuất rồi, nhưng mà giờ cái phần phụ lục muốn sửa cái giá đó thì sao?
- **[16:47 -> 17:17] 👤 Quốc Đạt (Ứng viên):** Ờ, nghiệp vụ của em á là khi mà một cái chu kỳ được thanh toán hoặc là đã được xuất á, thì cái như chu kỳ đó sẽ không được thay đổi giá tiền nữa. Mà mình sẽ... ờm... gần như là không được thay thế, vì số tiền mà bị chênh lệch đó mình sẽ... mình sẽ được update, mình sẽ được cộng trừ nhân chia gì đó ở phía chu kỳ sau và mình sẽ note lại cái giá tiền đó. Để cho nó cái tính `[không rõ: đúng đắn]` của dữ liệu á, ví dụ như mình như thế thì sẽ khó quản lý hơn.

---

### Đoạn 6 (`17:44 -> 20:07`): OmniChat — Phân công sàn, Rate Limit / Retry & Realtime Webhook

- **[17:44 -> 17:51] 🎙️ Anh Vương (Sub-lead):** Nhưng phần OmniChat thì em tự làm phần backend hay là chỉ làm cái giao diện? Kiểu `[không rõ: bên ngoài tương tác sao?]`
- **[17:51 -> 18:00] 👤 Quốc Đạt (Ứng viên):** OmniChat thì... sẽ có... sẽ chia ra ví dụ như là em sẽ là người thực hiện bên phía Shopee với lại phía...
- **[18:00 -> 18:01] 🎙️ Anh Vương (Sub-lead):** `[nghi giọng Vương/Xuân Đạt]` Lazada... *(nhắc nhỏ)*
- **[18:01 -> 18:11] 👤 Quốc Đạt (Ứng viên):** ...phía Shopee với lại phía Zalo với Lazada, còn lại những cái phần của bên khác á thì sẽ là cũng một bạn khác làm nữa. Tức sẽ chia ra chứ không phải là em sẽ là người ôm trọn.
- **[18:18 -> 18:19] 👤 Quốc Đạt (Ứng viên):** Còn về phần...
- **[18:19 -> 18:21] 🎙️ Anh Vương (Sub-lead):** Vậy là em làm phần nào?
- **[18:21 -> 18:46] 👤 Quốc Đạt (Ứng viên):** Ờ... Là phần backend á thì em sẽ là người thực hiện hai cái... hai cái bên sàn kia, còn về phần frontend á là em... là người gọi là phụ trách chính, sẽ có bạn kia để follow em. Bởi vì bên Tada á sẽ là đi chính nó sẽ là từ cái nền ERPNext. Còn ví dụ như những cái tính năng phụ ví dụ như là phát triển cái React á, thì em với lại một bạn khác sẽ là người thực hiện á.
- **[18:46 -> 18:51] 🎙️ Anh Vương (Sub-lead):** Khi làm mấy sàn thì em hay bị... rate limit hay token hết hạn không?
- **[18:51 -> 18:56] 👤 Quốc Đạt (Ứng viên):** *(ngập ngừng ~2 giây)* Ừm... Bị rate limit là nhiều hơn.
- **[18:56 -> 18:58] 🎙️ Anh Vương (Sub-lead):** Ừ, thì em xử lý sao?
- **[18:58 -> 19:00] 👤 Quốc Đạt (Ứng viên):** Em sẽ cho nó retry lại.
- **[19:00 -> 19:03] 🎙️ Anh Vương (Sub-lead):** Retry bao lâu? Bao nhiêu lần?
- **[19:03 -> 19:26] 👤 Quốc Đạt (Ứng viên):** Thì bình thường là em làm retry là 5 lần. Em sẽ mặc định là 5 lần cho nó chạy. Ví dụ còn vấn đề là em sẽ check thêm nó là thuộc... cái kiểu lỗi như thế nào. Ví dụ như mà lỗi về phần dữ liệu á thì mình sẽ không cho nó chạy luôn. Mình sẽ báo lỗi là cần phải kiểm tra dữ liệu lại. Còn ví dụ như mà lỗi ví dụ như là... ừm... many request hay gì đó thì mình sẽ chờ `[không rõ: khoảng]` thời gian bao lâu để mà nó... nó tự retry.
- **[19:26 -> 19:35] 🎙️ Anh Vương (Sub-lead):** Cập nhật về từ sàn đó thì cần tính realtime. Ừm... Thì bên sàn nó thay đổi một cái sản phẩm, hóa đơn chứng từ bên em `[không rõ: kiểm / chuyển]` dữ liệu như nào? Xử lý dữ liệu sao?
- **[19:35 -> 19:41] 👤 Quốc Đạt (Ứng viên):** Thật ra em... *(ngừng ~2 giây)* Anh— anh hỏi lại câu hỏi.
- **[19:41 -> 19:49] 🎙️ Anh Vương (Sub-lead):** Tức là các `[không rõ: ...]` nếu các sàn nó thay đổi một cái sản phẩm gì đó thì em xử lý realtime như nào? Một cái sàn xử lý dữ liệu...
- **[19:49 -> 20:07] 👤 Quốc Đạt (Ứng viên):** Ừm... Phần này thì nó khác với phần em làm nhưng mà theo em hiểu á, thì bên phía sàn nó sẽ gửi cho mình một cái webhook. Thì mình sẽ nhận cái webhook đó để mình... thực hiện thêm. Tại vì của em làm là... phần... chat giữa các bên thôi, chứ em không có làm về cái phần...

---

### Đoạn 7 (`20:10 -> 21:13`): Kiến trúc JWT & Câu hỏi "JWT có mã hóa không?"

- **[20:10 -> 20:12] 🎙️ Anh Xuân Đạt (Lead Dev):** Vương có câu hỏi `[không rõ: nào/thì]` cứ hỏi nha.
- **[20:34 -> 20:38] 🎙️ Anh Vương (Sub-lead):** Ừm... bạn mô phỏng kiến trúc của JWT đi.
- **[20:38 -> 20:39] 👤 Quốc Đạt (Ứng viên):** Dạ?
- **[20:39 -> 20:40] 🎙️ Anh Vương (Sub-lead):** JWT.
- **[20:40 -> 21:07] 👤 Quốc Đạt (Ứng viên):** Ờ JWT thì nó là... có ba phần là header, payload với signature. Thì payload nó sẽ chứa cái dữ liệu... không quan trọng, ví dụ như là... user ID hay là role ID gì đó. Thì khi mà server nó nhận cái token này, thì sử dụng cái secret key để mà nó kiểm tra chữ ký nó có còn hạn với lại nó có bị thay đổi ở giữa hay không. Thì sau khi mà xong á thì nó sẽ trả về cái... dữ liệu payload đó được... băm ra. Thì khi mà đó thì mình sẽ sử dụng nó để mà... ừm... authorization `[không rõ: với lại/nghĩa là]` authentication gì đó.
- **[21:07 -> 21:09] 🎙️ Anh Vương (Sub-lead):** Vậy JWT `[không rõ: em/nó]` có mã hóa không?
- **[21:09 -> 21:10] 👤 Quốc Đạt (Ứng viên):** Dạ?
- **[21:10 -> 21:11] 🎙️ Anh Vương (Sub-lead):** JWT có mã hóa không?
- **[21:12 -> 21:13] 👤 Quốc Đạt (Ứng viên):** Có anh.

---

### Đoạn 8 (`21:28 -> 26:58`): Harness AI (Claude Code vs Oh My Pi vs Pi), Rủi ro Ban, Spec-Kit & Custom Skill

- **[21:28 -> 21:49] 🎙️ Anh Vương (Sub-lead):** À... Ở trong công cụ AI á là có sử dụng Claude Code, ờ Oh My Pi. Thì... ờ làm qua Oh My Pi rồi thì chắc cũng biết Pi rồi đúng không? Thì... ờ... `[không rõ: em/mình]` so sánh giữa ba cái: Claude Code, Oh My Pi với lại Pi theo cái... harness của giữa ba cái công cụ này.
- **[21:49 -> 24:19] 👤 Quốc Đạt (Ứng viên):** Pi thì em không sử dụng chính, còn về Claude với lại Oh My Pi thì... *(ngập ngừng, im lặng suy nghĩ)* Thì em cảm nhận á thì cái harness của Oh My Pi nó sẽ mạnh hơn. Ờm... Cái điểm mạnh của Oh My Pi so với Claude á đó là nó sẽ cho mình tích hợp được nhiều account, được nhiều... được nhiều agent... được nhiều cái model nhiều cùng lúc, ví dụ như là thêm được Anti hay là Claude hay là Codex gì đó, thì mình sẽ sử dụng để mà mình... run... để mình xoay tua các cái model á, nó sẽ ngon hơn so với Claude. Ngoài ra thì... *(im lặng suy nghĩ)* Ừm... Về Oh My Pi nó sẽ hơn thằng Claude một cái nữa là ở cái phần... *(im lặng suy nghĩ)* Ừm... Nó gọi là phần... *(im lặng suy nghĩ)* Ừm... Oh My Pi nó sẽ tích hợp được nhiều cái MCP hơn so với Claude nữa. Ví dụ như là em hay sử dụng... ờ... cái codebase memory để mà em hỗ trợ thêm cho phần AI. Hoặc là... ừm... có thể sử dụng để mà mình cấu hình cho từng cái model cho từng cái... ờ... chức năng riêng, ví dụ như là về phần default hay là phần `[nói lướt — quên tên role trong OMP]` hay là về phần... advisor đồ á, thì mình có thể cấu hình những cái model tùy hướng để mà mình... có thể giảm chi phí hơn.
- **[24:19 -> 24:25] 🎙️ Anh Vương (Sub-lead):** Cái việc mà gắn vào Oh My Pi á thì nó luôn hỗ trợ, nhưng mà... em không sợ ban à?
- **[24:25 -> 24:41] 👤 Quốc Đạt (Ứng viên):** Ừm, lúc hồi trước... hồi trước thì nó có ban, nhưng mà hiện tại Claude thì em thấy nó đã gỡ rồi, còn Anti thì nó đang... quét căng nên em cũng đang giảm. Hồi trước thì em sử dụng cả ba con cùng lúc, còn... sau khoảng một thời gian thì Claude nó... nó quét, thì em có gỡ Claude ra. Thì hiện tại thì Anti `[không rõ: lần này/là nó]` quét nên em gỡ cái Anti ra.
- **[24:46 -> 24:51] 🎙️ Anh Vương (Sub-lead):** Về cái workflow thì em hay dùng cái Spec-Kit á...
- **[24:51 -> 24:51] 👤 Quốc Đạt (Ứng viên):** Dạ.
- **[24:51 -> 24:53] 🎙️ Anh Vương (Sub-lead):** ...thì em thường sử dụng như thế nào?
- **[24:53 -> 25:53] 👤 Quốc Đạt (Ứng viên):** Ừm... khi mà em làm một cái tính năng gì á thì em sẽ dùng một cái flow là brainstorm, plan, à cook, ờm, code review, testing với lại ờ ship. Đó là một cái tính năng cơ bản. Ví dụ như những cái tính năng nó... nó lớn hơn á thì sẽ có thêm scenario với lại predict để mà hỗ trợ phân tích `[không rõ: trên cái case / edge case]`. Còn về phần ví dụ như là một cái tính năng đó, một cái ờ... ờ... công cụ gì đó mình chưa chưa hiểu á thì mình sẽ dùng research để mà hỗ trợ thêm những cái... để nó research tìm những cái ờ bộ repo gì đó để mình tích hợp thêm.
- **[25:54 -> 25:58] 🎙️ Anh Xuân Đạt (Lead Dev):** `[nghi giọng Xuân Đạt]` `[không rõ: Cũng/Em]` đã từng custom skill vào trong mấy cái `[không rõ: này chưa]`?
- **[25:58 -> 26:58] 👤 Quốc Đạt (Ứng viên):** Dạ em có sử dụng cái skill create... skill creator á. Thì em sử dụng nó để mà em build trong team em bên kia, cũng có một vài nhu cầu về build cái skill cho bên team IT á, là một cái skill về... là bên đó không có dám xài về OMP. Thì họ muốn em là build một cái skill gì đó để mà họ có thể dùng Claude chính để quản trị năm... một vài con Gemini chạy. Và sau khi chạy xong á sẽ có một con Claude khác để mà nó review lại nó. Thì em sử dụng cái skill đó để mà hỗ trợ `[không rõ: họ/ảnh]` tạo ra skill cho bên họ. *(im lặng khoảng 6 giây)* Thì hiện tại chính của em là... sử dụng AI là chính. Còn ví dụ như về em chỉ đang phát triển thêm về phần phân tích system design đồ á để mà em hiểu hơn cái đó để mà em phân tích thêm cùng AI hơn là chính.

---

### Đoạn 9 (`26:59 -> 27:10`): Saga & Outbox Design Pattern

- **[26:59 -> 27:02] 🎙️ Anh Vương (Sub-lead):** Bạn có biết về Outbox design với lại Saga không?
- **[27:02 -> 27:03] 👤 Quốc Đạt (Ứng viên):** Cái nào?
- **[27:03 -> 27:05] 🎙️ Anh Vương (Sub-lead):** Saga và Outbox.
- **[27:05 -> 27:10] 👤 Quốc Đạt (Ứng viên):** Outbox... ừm... không ạ. *(im lặng khoảng 22 giây trước câu hỏi tiếp theo)*

---

### Đoạn 10 (`27:32 -> 31:36`): Tối ưu SQL / Dữ liệu lớn (iPOS, Index, Redis, AI Gen SQL & EXPLAIN ANALYZE)

- **[27:32 -> 27:47] 🎙️ Anh Xuân Đạt (Lead Dev):** `[không rõ: Thì/Thấy]` làm việc nhiều với SQL, Postgres, MySQL, Mongo `[không rõ: ấy nhỉ / gì đấy]`. Có tự tin về tối ưu dữ liệu, tối ưu SQL khi mà... một... database mình có dữ liệu lớn.
- **[27:48 -> 27:51] 👤 Quốc Đạt (Ứng viên):** Em chưa hiểu chữ tối ưu `[không rõ: bên anh / banh]` là như...
- **[27:51 -> 27:55] 🎙️ Anh Xuân Đạt (Lead Dev):** Tức là mình... như em xử lý... từ việc... việc xử lý dữ liệu lớn.
- **[27:56 -> 28:48] 👤 Quốc Đạt (Ứng viên):** Xử lý dữ liệu lớn. *(im lặng khoảng 8 giây)* À... thì ờm... ví dụ như cái dữ liệu của bên em là sử dụng về iPOS á, là nó dùng về SQL á, thì nó có tới ờ... hàng triệu dòng mỗi ngày. Thì ờm... thứ nhất thì sử dụng cái index để mà ờm hỗ trợ để mà nó query tốt hơn. Thì tùy vào cái... cái mức độ sử dụng về cái phần where nó như thế nào, những cái cột nào mà nó quan trọng á thì mình sẽ index nó trước. Thì ờm... bên em sử dụng cái phần đó là dùng cho SQL là chính thôi. Còn ví dụ như mà khi mà xây dựng lên một cái hệ thống gì đó thì mình sẽ có thể hỗ trợ dùng thêm là dùng Redis để mà ờm hỗ trợ thêm cái vấn đề tối ưu đó hơn. *(im lặng khoảng 8 giây)*
- **[28:56 -> 29:08] 🎙️ Anh Vương (Sub-lead):** Thế `[không rõ: trường hợp / ví dụ]` à... hàng ngày luôn có một triệu dòng record vào trong DB thì lúc đó `[không rõ: mình/bạn]` sử dụng AI để gen các câu SQL hay sao? Hay là sử dụng...
- **[29:08 -> 29:12] 👤 Quốc Đạt (Ứng viên):** À... có một triệu dữ liệu rồi cho AI nó đọc á hả hay là sao?
- **[29:12 -> 29:14] 🎙️ Anh Vương (Sub-lead):** Ý là... cách xử lý.
- **[29:13 -> 29:14] 👤 Quốc Đạt (Ứng viên):** Cách xử lý...
- **[29:14 -> 29:23] 🎙️ Anh Vương (Sub-lead):** Ờ, cách xử lý khi mà cần `[không rõ: thêm/tìm]` một cái câu lệnh SQL để xử lý một nghiệp vụ mới luôn, với một database nó quá nhiều record ở trong đó rồi...
- **[29:23 -> 29:24] 👤 Quốc Đạt (Ứng viên):** Ừ.
- **[29:24 -> 29:31] 🎙️ Anh Vương (Sub-lead):** ...thì khi đó bạn xử lý là dùng AI để gen hay là xử lý theo cái kinh nghiệm cá nhân của bạn?
- **[29:31 -> 29:36] 👤 Quốc Đạt (Ứng viên):** Ừm... ừm... anh hỏi lại, em chưa hiểu lắm.
- **[29:36 -> 29:46] 🎙️ Anh Vương (Sub-lead):** Tức là khi mà làm việc với một database quá lớn á, thì lúc đó là bạn sử dụng AI để gen những cái câu lệnh SQL hay là sử dụng đến kinh nghiệm cá nhân của mình để...
- **[29:46 -> 30:19] 👤 Quốc Đạt (Ứng viên):** À... ờm... Hiện tại thì em sử dụng AI. Còn ví dụ như mà có những cái trường hợp mà AI nó chạy quá lâu đồ á, thì em sẽ là người... xem thử là nó query như thế nào sao. Ví dụ như là... nó có... em sẽ dùng analyze để mà em xem thử là nó có... ăn cái index hay không á. Để mình xem thử nó có chạy lâu quá hay không. Ví dụ như mà nó chạy quá lâu, thì em xem thử cái này nó sẽ... ăn vô cái thằng buffer hay không á.
- **[30:27 -> 30:30] 🎙️ Anh Xuân Đạt (Lead Dev):** `[nghi giọng Xuân Đạt/Vương]` Tức là cho AI... tự query `[không rõ: luôn/đây]`?
- **[30:30 -> 31:02] 👤 Quốc Đạt (Ứng viên):** Đó, AI sẽ là người cho em câu query, tức là em sẽ cho— em sẽ cung cấp cho nó một cái ngữ cảnh về cái ờ... thiết kế database trước. Thì nó sẽ gen cho em ra cái câu query để mình test thử trước, em sẽ đánh giá xem là nó có chạy lâu hay không. Ví dụ như mà nó quá lâu á, thì em sẽ ờ... analyze để xem thử là nó có sử dụng về phần index... index hay không. Thì khi đó em có thể biết được. Chứ em sẽ không cho nó đọc dữ liệu của... chính. Em chỉ cho nó về cái kiến trúc thôi.
- **[31:10 -> 31:14] 🎙️ Anh Xuân Đạt (Lead Dev):** `[nghi giọng Xuân Đạt/Vương]` Còn phần tính đúng đắn, khi mà query một câu SQL thì em verify thử?
- **[31:14 -> 31:36] 👤 Quốc Đạt (Ứng viên):** Ờm... tính đúng đắn. Ví dụ như là về phần ờ... số tiền đi, thì em sẽ test cho những cái... ờ... ngày trước rồi á. Thì những cái ngày trước nó đã có dữ liệu hết rồi, của bên phía... ờ... finance đồ sử dụng á, thì nó sẽ... dữ liệu đó dữ liệu chính xác. Thì em sử dụng nó để mà em kiểm tra thử nó đúng đắn hay không.

---

### Đoạn 11 (`31:51 -> 34:13`): Nền tảng SQL — Các phép JOIN, `NULL = NULL` & Transaction

- **[31:51 -> 31:54] 🎙️ Anh Vương (Sub-lead):** Rồi trong SQL là có bao nhiêu phép JOIN?
- **[31:54 -> 31:59] 👤 Quốc Đạt (Ứng viên):** Ừm... ba phép JOIN.
- **[31:59 -> 32:01] 🎙️ Anh Vương (Sub-lead):** Có thể kể tên.
- **[32:01 -> 32:08] 👤 Quốc Đạt (Ứng viên):** Ờ JOIN... một là JOIN, hai là INNER JOIN, ba là OUTER JOIN.
- **[32:08 -> 32:11] 🎙️ Anh Vương (Sub-lead):** Còn LEFT JOIN với RIGHT JOIN thì sao?
- **[32:11 -> 32:28] 👤 Quốc Đạt (Ứng viên):** Em nhớ hình như là nó thuộc về phần... INNER với OUTER.
- **[32:28 -> 32:31] 🎙️ Anh Vương (Sub-lead):** Ừm... vậy INNER với OUTER nó khác gì?
- **[32:31 -> 32:56] 👤 Quốc Đạt (Ứng viên):** Ừm... INNER là... ví dụ như INNER giữa cột— giữa bảng A và bảng B. Mà... bảng ờ... bảng A có, mà bảng B ờ... không có, thì nó sẽ... sinh ra những cái bảng B là NULL, còn OUTER là sẽ bỏ những cái bảng NULL luôn á.
- **[33:07 -> 33:11] 🎙️ Anh Vương (Sub-lead):** Ừm... trong SQL thì NULL có bằng NULL không?
- **[33:11 -> 33:18] 👤 Quốc Đạt (Ứng viên):** Ừm... em nhớ là không.
- **[33:18 -> 33:20] 🎙️ Anh Vương (Sub-lead):** Tại sao?
- **[33:20 -> 33:41] 👤 Quốc Đạt (Ứng viên):** Ờm... ờm... em không... `[không rõ: đi/ý]` theo cái cách mà em nhớ thì... NULL này nó còn có nhiều kiểu dữ liệu khác nữa. Ờ... mà em... không nhớ những cái `[không rõ: kiểu dữ liệu đó]` *(cười nhẹ)*.
- **[33:48 -> 33:52] 🎙️ Anh Vương (Sub-lead):** Ừm... trong SQL thì làm việc với transaction như thế nào?
- **[33:52 -> 34:01] 👤 Quốc Đạt (Ứng viên):** Thì... em tạo transaction thôi chứ... `[nói nhỏ, không rõ: chưa hiểu ý lắm]`.
- **[34:01 -> 34:08] 🎙️ Anh Vương (Sub-lead):** Ờ... bắt đầu transaction... rồi... begin... rồi khi mà nó lỗi thì xử lý sao?
- **[34:08 -> 34:13] 👤 Quốc Đạt (Ứng viên):** Em sẽ rollback nó. Còn ví dụ như chạy được thì em sẽ commit.

---

### Đoạn 12 (`34:27 -> 35:42`): BullMQ — Xử lý lỗi 429 & Trùng dữ liệu (Idempotency Key)

- **[34:27 -> 34:29] 🎙️ Anh Vương (Sub-lead):** Có từng dùng BullMQ chưa?
- **[34:29 -> 34:31] 👤 Quốc Đạt (Ứng viên):** Dạ cũng có sử dụng.
- **[34:31 -> 34:39] 🎙️ Anh Vương (Sub-lead):** Thì mấy cái task job chạy đồng bộ của nó á, nếu bị lỗi giữa chừng thì trả lỗi 4... 429, thì em xử lý như nào? Thiết kế job như nào?
- **[34:39 -> 34:56] 👤 Quốc Đạt (Ứng viên):** `[nói nhỏ, không rõ: ... lỗi 429 ...]` `[nói nhỏ: ví dụ cái job [không rõ: chạy/trả] lỗi 429...]` Ờ... em sẽ cho nó retry lại.
- **[34:56 -> 35:00] 🎙️ Anh Vương (Sub-lead):** Ừm. Một trường hợp nữa là nếu bị trùng dữ liệu thì sao?
- **[35:00 -> 35:06] 👤 Quốc Đạt (Ứng viên):** Trùng dữ liệu ở đây là... Trùng dữ liệu ở đây sẽ không cho retry.
- **[35:07 -> 35:09] 🎙️ Anh Vương (Sub-lead):** Em kéo data đúng không?
- **[35:10 -> 35:11] 👤 Quốc Đạt (Ứng viên):** Dạ.
- **[35:11 -> 35:18] 🎙️ Anh Vương (Sub-lead):** Kéo lần một cũng data như vậy, `[không rõ: kéo tiếp sau / chạy tiếp sau]`... 15 phút sau em kéo lại cũng data tương tự thì em xử lý như thế nào?
- **[35:19 -> 35:42] 👤 Quốc Đạt (Ứng viên):** Ừm, sử dụng là idempotency key á, để mà mình lưu trong cái Redis, là cái key đó. Ví dụ như là một cái job sau chạy á, thì nó sẽ kiểm tra cái key này đã tồn tại rồi, thì nó sẽ... ví dụ như mình sẽ kiểm tra nó là success á, thì mình sẽ trả lỗi... thì mình sẽ bắn như là thành công luôn. Ví dụ ví dụ như mà ở của mình á, nó không có... nó chạy lỗi á, thì mình sẽ bắn là chạy lỗi luôn. Tức là mình sẽ không thực thi á, nhưng mình sẽ bắn cái thông báo thôi.

---

### Đoạn 13 (`35:43 -> 37:22`): Tiếng Anh (TOEIC 475), Đọc tài liệu sàn & Viết Spec

- **[35:43 -> 35:54] 🎙️ Anh Xuân Đạt (Lead Dev):** *(hắng giọng nhẹ)* Còn anh thấy ở trong... tiếng Anh của em TOEIC 475 này, em thi bằng lâu chưa?
- **[35:55 -> 35:57] 👤 Quốc Đạt (Ứng viên):** Dạ em mới thi hồi tháng 5 này.
- **[35:57 -> 35:58] 🎙️ Anh Xuân Đạt (Lead Dev):** Tháng 5 à?
- **[35:58 -> 35:58] 👤 Quốc Đạt (Ứng viên):** Dạ.
- **[35:58 -> 36:00] 🎙️ Anh Xuân Đạt (Lead Dev):** Nhưng mà sao thấp vậy?
- **[36:00 -> 36:02] 👤 Quốc Đạt (Ứng viên):** Em không có focus tiếng Anh nhiều.
- **[36:02 -> 36:07] 🎙️ Anh Xuân Đạt (Lead Dev):** Tại vì bên anh nghiệp vụ là phải đọc các tài liệu của bên các sàn, Amazon cơ mà.
- **[36:08 -> 36:34] 👤 Quốc Đạt (Ứng viên):** Ờ, cái đó thì hồi bên TADA thì em... cũng có một vài doc về phần tiếng Anh, bằng tiếng Việt nữa. Nói chung là cái nội bộ em sẽ có những cái doc về phần tiếng Việt nữa. Em sẽ đọc những cái doc đó. Còn bên phía TADA... còn bên phía công ty mới á, thì là chủ yếu là bằng tiếng Việt thôi, không có tiếng Anh nhiều.
- **[36:35 -> 36:43] 🎙️ Anh Xuân Đạt (Lead Dev):** Thế em có tự tin về việc đọc doc, tài liệu của sàn tiếng Anh không? Nếu không có thì em dùng AI đọc hay sao?
- **[36:44 -> 36:56] 👤 Quốc Đạt (Ứng viên):** Ví dụ như là đọc thì em cũng có thể đọc được, tức là cách đọc của em á thì đọc cũng có thể đọc được. Còn ví dụ như những cái nào mà khó thì em sử dụng AI hoặc là translate nó ra để mà đọc.
- **[36:57 -> 37:01] 👤 Quốc Đạt (Ứng viên):** Ờ, bên mình tài liệu tiếng Anh nhiều hay là... `[không rõ: cái gì ạ / tiếng Việt ạ]`?
- **[37:01 -> 37:05] 🎙️ Anh Xuân Đạt (Lead Dev):** Chủ yếu tài liệu là tiếng Anh, xong mình sẽ viết lại một spec tiếng Việt xong rồi cho bên dev sau.
- **[37:06 -> 37:07] 🎙️ Anh Vương (Sub-lead):** `[nghi giọng Vương/Xuân Đạt]` Bên dev tự viết luôn.
- **[37:07 -> 37:09] 👤 Quốc Đạt (Ứng viên):** À, bên dev tự viết luôn. Dạ.
- **[37:10 -> 37:22] 👤 Quốc Đạt (Ứng viên):** Thì cũng giống như bên TADA của em thì thay vì em là người viết thì sẽ có một bạn khác viết doc cho em, doc cho cả team dev sử dụng á.

---

### Đoạn 14 (`37:32 -> 40:38`): Ứng viên hỏi ngược (Team size, Selling Sync, Node/Nest), Di chuyển, Lịch Onboard & Kết thúc

*(37:22 -> 37:32: khoảng lặng)*

- **[37:32 -> 37:36] 🎙️ Anh Xuân Đạt (Lead Dev):** `[nghi giọng Xuân Đạt/Vương]` Chắc anh cũng hết câu hỏi rồi, bên mình có hỏi gì không?
- **[37:36 -> 37:37] 🎙️ Anh Vương (Sub-lead):** `[nghi giọng Vương/Bảo - nghe nhỏ]` Dạ không.
- **[37:38 -> 37:42] 🎙️ Anh Xuân Đạt (Lead Dev):** Ok. `[không rõ: Phần của em]`, em có câu hỏi gì cho bên... `[không rõ: tụi anh / công ty]` không?
- **[37:43 -> 37:47] 👤 Quốc Đạt (Ứng viên):** Ờ, em hỏi là team mình là hiện đang team size là bao nhiêu á?
- **[37:48 -> 37:51] 🎙️ Anh Xuân Đạt (Lead Dev):** Team size đang là 6, 6 người.
- **[37:51 -> 37:54] 👤 Quốc Đạt (Ứng viên):** 6 người là 2 anh với lại 4 bạn nữa.
- **[37:54 -> 37:55] 🎙️ Anh Xuân Đạt (Lead Dev):** Ừ.
- **[37:55 -> 38:06] 👤 Quốc Đạt (Ứng viên):** Ờ, mình sẽ có những dự án như thế nào ạ? Tức là khi mà em vô, ví dụ như một bạn ở vị trí này vô á, thì sẽ là làm về cái dự án Selling Sync luôn hay là một dự án khác ạ?
- **[38:07 -> 38:21] 🎙️ Anh Xuân Đạt (Lead Dev):** Dự án Selling Sync. Thì hiện tại bọn anh đang là kéo dữ liệu từ các sàn về, là có phần raw DB rồi, dữ liệu thô. Bây giờ đang cần một bạn để chuyển cái dữ liệu thô đó qua main DB, bên DB chính, xử lý các nghiệp vụ...
- **[38:21 -> 38:22] 👤 Quốc Đạt (Ứng viên):** À.
- **[38:22 -> 38:25] 🎙️ Anh Xuân Đạt (Lead Dev):** ...để hiển thị như dashboard, listing.
- **[38:26 -> 38:31] 👤 Quốc Đạt (Ứng viên):** Ừm, vậy nó cũng có sử dụng n8n đúng không hay là...
- **[38:32 -> 38:34] 🎙️ Anh Xuân Đạt (Lead Dev):** Không, không sử dụng n8n.
- **[38:34 -> 38:35] 👤 Quốc Đạt (Ứng viên):** À dạ.
- **[38:36 -> 38:44] 👤 Quốc Đạt (Ứng viên):** Ừm, em thấy trên có ghi là Node.js với ưu tiên Nest á, là mình đang sử dụng Node hay là Nest vậy anh?
- **[38:45 -> 38:46] 🎙️ Anh Xuân Đạt (Lead Dev):** Anh dùng Nest.
- **[38:47 -> 38:50] 👤 Quốc Đạt (Ứng viên):** Là sẽ có dự án dùng Node, có dự án dùng Nest hay là sao ạ?
- **[38:50 -> 38:54] 🎙️ Anh Xuân Đạt (Lead Dev):** Thì Nest nó build từ Node mà, em hiểu Node cơ bản thì em sẽ làm được Nest thôi.
- **[38:55 -> 38:58] 👤 Quốc Đạt (Ứng viên):** Ý là dự án hiện tại đang là NestJS luôn...
- **[38:58 -> 38:59] 🎙️ Anh Xuân Đạt (Lead Dev):** Nest, Nest.
- **[38:59 -> 39:04] 👤 Quốc Đạt (Ứng viên):** Tại em thấy cái vị trí là Node nhưng mà ưu tiên là ưu tiên Nest, nên em mới hỏi kỹ.
- **[39:04 -> 39:05] 🎙️ Anh Xuân Đạt (Lead Dev):** Ừ.
- **[39:05 -> 39:07] 🎙️ Anh Xuân Đạt (Lead Dev):** Thì Nest là cái framework của nó thôi mà.
- **[39:07 -> 39:08] 👤 Quốc Đạt (Ứng viên):** Dạ, dạ, dạ.
- **[39:08 -> 39:11] 👤 Quốc Đạt (Ứng viên):** Dạ, `[không rõ: hiện tại / chắc]` em hết rồi.
- **[39:12 -> 39:16] 🎙️ Anh Xuân Đạt (Lead Dev):** IUH... của em trường IUH là gần đây luôn?
- **[39:17 -> 39:27] 👤 Quốc Đạt (Ứng viên):** Dạ em học ở chỗ Gò Vấp luôn á, nhưng mà em ở xa hơn xíu. Tại em ở đó với gia đình, bên đó có nhà, em ở đó lâu cũng khá lâu rồi.
- **[39:27 -> 39:29] 🎙️ Anh Xuân Đạt (Lead Dev):** Là em ở quê ở đây luôn?
- **[39:29 -> 39:32] 👤 Quốc Đạt (Ứng viên):** Dạ không, ý là em ở chung với lại người nhà ở đây á, chứ quê em ở khác.
- **[39:33 -> 39:36] 🎙️ Anh Xuân Đạt (Lead Dev):** Từ Bình Thạnh qua đây chắc cũng `[không rõ: ...]`?
- **[39:36 -> 39:39] 👤 Quốc Đạt (Ứng viên):** Hơn á anh, em ở khúc gần Trần Não á.
- **[39:39 -> 39:41] 🎙️ Anh Xuân Đạt (Lead Dev):** À, gần khu quận 2.
- **[39:41 -> 39:43] 👤 Quốc Đạt (Ứng viên):** Dạ đúng rồi, gần khu quận 2 Trần Não á.
- **[39:44 -> 39:47] 🎙️ Anh Xuân Đạt (Lead Dev):** *(hắng giọng nhẹ)* Chuyển qua đây `[không rõ: ...]`.
- **[39:47 -> 39:54] 👤 Quốc Đạt (Ứng viên):** Thì em đi xe cũng quen rồi, ví dụ như chỗ cũ em cũng đi cũng... ít hơn chỗ bên này tầm khoảng vài cây.

*(39:54 -> 39:58: khoảng lặng)*

- **[39:58 -> 40:00] 🎙️ Anh Xuân Đạt (Lead Dev):** `[không rõ: Chắc]` có thông tin rồi. Thì...

*(40:00 -> 40:02: khoảng lặng ngắn chuyển sang đoạn cuối)*

- **[40:03 -> 40:05] 🎙️ Anh Xuân Đạt (Lead Dev):** Em onboard là thứ ba tuần sau?
- **[40:06 -> 40:11] 👤 Quốc Đạt (Ứng viên):** Dạ nếu onboard thì chắc thứ ba tuần sau. Em hỏi là sau bao lâu sẽ có kết quả ạ?
- **[40:12 -> 40:16] 🎙️ Anh Xuân Đạt (Lead Dev):** Thì trong tuần này, `[không rõ: chậm thì]` đầu tuần sau.
- **[40:16 -> 40:17] 👤 Quốc Đạt (Ứng viên):** Dạ.
- **[40:17 -> 40:21] 🎙️ Anh Xuân Đạt (Lead Dev):** Thì có gì bên HR sẽ liên hệ với em. Thông tin bên HR.
- **[40:21 -> 40:22] 👤 Quốc Đạt (Ứng viên):** Dạ rồi. Dạ ok.
- **[40:24 -> 40:28] 🎙️ Anh Xuân Đạt (Lead Dev):** *(tiếng hắt xì trong phòng)* Cảm ơn Đạt `[không rõ: đã]` đến buổi phỏng vấn nhé.
- **[40:28 -> 40:30] 👤 Quốc Đạt (Ứng viên):** `[không rõ - nghe nhỏ: Dạ, cảm ơn hai anh ạ.]`

*(40:30 -> 40:38: tiếng kéo ghế, thu dọn đồ đạc, kết thúc ghi âm)*
