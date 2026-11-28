# Lộ Trình Nước Rút Toàn Thời Gian: Sẵn Sàng Phỏng Vấn Nhanh Nhất Mà Không Rơi Lại Bẫy "Học Trước Quên Sau"

> **Cập nhật Chế độ Thực Dụng 140 Câu + Guided Recall (28/11/2026)**:
> - **Lọc 140/162 câu Thực Chiến (`21 + 25 + 27 + 17 + 26 + 24 = 140 câu`)**: Giữ nguyên `50` câu Junior + `79` câu Middle + `11` câu Senior sát sườn thực tế (`app-2, app-5, app-17, app-23, app-27, app-34, app-40, app-41, app-58, react-44, react-47`). Đánh dấu `[SKIP - Senior]` cho **22 câu Senior System Design / Scale lớn** xác suất hỏi thấp (`app-28, app-29, app-15, app-18, app-19, app-9, app-10, app-60, app-20, app-32, app-37, app-46, app-47, app-48, app-49, app-50, app-51, app-52, app-53, app-54, nextjs-43, app-44`).
> - **Quy trình Ca Chiều "Xem Mẫu -> Đóng Mẫu -> Tự Gõ Lại -> Test" (`Patch 1..7`)**: Đọc hiểu code mẫu hoàn chỉnh có sẵn trong Cockpit HTML (~3 phút) -> bấm nút **🙈 Ẩn Code Mẫu** -> tự gõ lại vào VS Code từ trí nhớ ngắn hạn (không chia đôi màn hình chép chính tả) -> tự chạy `psql` / `curl` / `pnpm test` kiểm chứng.
> - **Cấu hình thực thi (`Zero-Drop Flag Contract`)**:
>   - `--ultra`: Bản thiết kế ứng viên độc lập ở chế độ chỉ đọc (`READ-ONLY`) dựa trên gói bằng chứng thực chiến từ 3 buổi phỏng vấn tháng 11/2026 (`VOIP24H 04/11`, `Minh Trí 09/11`, `HEMIDI 26/11`) và mã nguồn thật tại `D:\study\hoc\nest` + `D:\study\advance-be`.
>   - `--html`: Kết xuất sang HTML Study Brief offline (`plans/reports/brainstorm-261127-fulltime-7day-sprint-ultra.html`).
>   - `--ak-render`: Tích hợp sơ đồ luồng `flowchart LR` mô hình hóa vòng lặp 4 ca chống quên và phanh nợ SRS.

---

## Brainstorm Contract

- **Outcome**:
  Sau **7 ngày Core Sprint toàn thời gian ở nhà (`7 ngày × 8.0h = 56h` tập trung thực)** cộng **2 ngày Đệm Thực Chiến & Chuốt Theo JD (`Ngày 8–9`)**, Đạt đạt trạng thái sẵn sàng bước vào phỏng vấn vị trí **Junior+ / Early-Middle Fullstack TypeScript (`React/Next.js + Node.js/NestJS + PostgreSQL + Redis`)** hoặc **Backend Node.js/NestJS** tại TP.HCM (`14–22M Gross`, bán kính `<12km` từ Bình Thạnh / Trần Não) với 4 năng lực kiểm chứng được:
  1. Trả lời trôi chảy thành tiếng trong **60–90 giây** toàn bộ **162/162 câu trọng tâm (Focus Mode)** tại [phong-on-phong-van-fullstack-260-cau.html](file:///D:/study/hoc/nest/plans/reports/phong-on-phong-van-fullstack-260-cau.html) và **37 câu thực chiến** tại [question-bank.md](file:///D:/study/career-ops/interview-prep/question-bank.md), xóa sạch 100% lỗi nói ngược nền tảng từng mắc ở HEMIDI (`INNER` vs `OUTER JOIN`, `NULL = NULL`, `JWT` mã hóa hay ký, `OAuth2 Azure` vs Refresh Token nội bộ, `CSRF/XSS`, `Outbox/Saga`, `Migration CLI`).
  2. Tự tay gõ 100% (**0% AI autocomplete/copy-paste**) và bảo vệ được từng dòng `git diff` của **7 bản vá Production (Patch 1–7)** ngay trên repo [nest](file:///D:/study/hoc/nest/package.json), có thư mục `prisma/migrations/` thật, `pnpm build` và `pnpm test` xanh 100%.
  3. Triệt tiêu hoàn toàn 4 thói quen tự hủy bằng lời nói trong phòng phỏng vấn (*đổ lỗi AI gen, đẩy trách nhiệm chọn stack/gửi log cho anh lead, tự ti TOEIC 475, kể chuyện lách tài khoản bị ban*).
  4. Vượt qua bài **Full Mock Interview Level-3 kéo dài 60 phút** vào tối Ngày 7 trước khi đẩy loạt CV chủ lực từ Ngày 8.

- **Constraints**:
  - **Quỹ thời gian & Nhịp sinh học tại nhà**: Khai thác tối đa lợi thế rảnh toàn thời gian ở nhà nhưng khóa trần ở **8.0 giờ học sâu/ngày** chia làm **4 ca có biên nghỉ rõ ràng** (`08:30–11:00`, `11:15–12:00`, `13:30–16:30`, `19:30–21:15`), bắt buộc ngủ trưa `30–40 phút` và nghỉ hẳn trước `21:30` để não chuyển trí nhớ ngắn hạn sang dài hạn khi ngủ.
  - **Giới hạn nhận thức & Phanh Nợ SRS (`SRS Hard Brake`)**: Nghiêm cấm nhồi thụ động 10 tiếng liên tục. Mỗi ngày chỉ nạp **26–28 câu mới** (6 ngày đầu phủ trọn `162` câu Focus Mode; Ngày 7 nạp `0` câu mới). Nếu đầu buổi sáng (`08:30`) tổng số câu trong bộ lọc `⏰ Ôn hôm nay` + `✕ Chưa biết` vượt quá **25 câu**, **BẮT BUỘC DỪNG 100% CÂU MỚI** trong ca sáng để xả nợ xuống `< 10 câu` rồi mới đi tiếp.
  - **Quy tắc Nói Thành Tiếng 60–90s & Zero AI Copy-Paste**:
    - Mọi câu hỏi phải **nói thành tiếng (có thu âm điện thoại ở các câu 🔴/🟠)** trong `60–90s` trước khi bấm `Space` mở đáp án. Đọc thầm bằng mắt bị tính là **chưa học**.
    - Khi làm 7 Patch buổi chiều, **tắt hoàn toàn GitHub Copilot / AI Inline Autocomplete** trên VS Code; chỉ dùng tài liệu/cú pháp gốc và tự gõ từng dòng (~15–35 dòng/patch).
  - **Biên công nghệ & Kho tài nguyên duy nhất**: Chỉ xoay quanh [nest](file:///D:/study/hoc/nest/package.json) (`NestJS 11 + Prisma 7.9 + PostgreSQL :5436 + Redis :6380 + BullMQ`), `psql`/DBX, 2 bài lab dở tại [my-solution.mjs](file:///D:/study/advance-be/labs/lesson-06-redis/my-solution.mjs) và [homework-predictions.mine.mjs](file:///D:/study/advance-be/labs/lesson-12-transaction/homework-predictions.mine.mjs), cùng chế độ Focus `162 câu` của [phong-on-phong-van-fullstack-260-cau.html](file:///D:/study/hoc/nest/plans/reports/phong-on-phong-van-fullstack-260-cau.html).

- **Non-goals (Đóng băng tuyệt đối cho tới khi ký Offer)**:
  - **Đóng băng kiến thức vượt cấp / lệch trọng tâm**: Không học `200Lab DevOps/K8s`, `Kafka`, `System Design K3` (multi-region, sharding phức tạp), không mở rộng 116 câu đang ẩn (`📦 Ít hỏi`) trong bộ 278 câu.
  - **Đóng băng repo & bài tập ngoài luồng**: Tạm dừng các bài lab `AB05 / AB11 / AB15` trong `advance-be`, không chạm vào dự án `omnipos-finledger-hub`, không đụng bản clone cũ `D:\study\nest`.
  - **Không đẻ thêm CRUD / UI râu ria**: Không code thêm bất kỳ màn hình hay module CRUD mới nào ngoài đúng 7 bản vá phẫu thuật phục vụ trực tiếp cho phỏng vấn.

- **Acceptance criteria (4 Cổng Kiểm Định Đạt / Trượt Rõ Ràng)**:
  1. **Gate 1 — Cổng Sàn Junior & Tử Huyệt Đỏ (`12/12 PASS`, 0% Nói Ngược)**: Bốc ngẫu nhiên không báo trước 12 câu tử huyệt (`hmd-1..8`, API `v1->v2` Expand-Migrate-Contract, `AbortController` + TanStack `signal`, Memory Leak 3 Heap Snapshots, Node Event Loop). Tiêu chí Đạt: trả lời miệng mạch lạc trong `60–90s`, đúng bản chất cơ chế 100%; chỉ cần nói ngược 1 câu (ví dụ nhầm `INNER/OUTER JOIN` hoặc nói JWT JWS có mã hóa payload) là **FAIL cổng**, phải dừng lại thu âm sửa ngay 3 lần liên tiếp trong ngày.
  2. **Gate 2 — Cổng Tự Tay Code & Build/Test Xanh (`7/7 Patches Green`)**: Tại `D:\study\hoc\nest`: (a) tồn tại thư mục `prisma/migrations/` khớp bảng `_prisma_migrations` trên PG `:5436`; (b) `pnpm build` thoát mã `0`; (c) `pnpm test` chạy xanh 2 file spec tự viết (`checkout.use-case.spec.ts`, `permission.guard.spec.ts`); (d) pass 100% bài chấm tự động tại `labs/lesson-06-redis` và `labs/lesson-12-transaction`; (e) Đạt tự mở `git diff` giải thích trơn tru lý do từng dòng sửa mà không cần nhìn ghi chú.
  3. **Gate 3 — Cổng Chống Tự Hủy Ngôn Từ (`0` Vi Phạm)**: Nghe lại bản ghi âm 5 câu nhạy cảm (`hmd-1, hmd-2, hmd-9, hmd-11, hmd-15`), đạt **0 lần** xuất hiện các cụm từ cấm (`"AI gen nên em không nhớ"`, `"stack do lead chọn"`, `"nhờ anh lead gửi log"`, `"TOEIC 475 nên yếu"`, hoặc kể chuyện bị quét khóa tài khoản AI).
  4. **Gate 4 — Cổng Phỏng Vấn Thử Level-3 (`≥ 12/15` Câu Đạt Chuẩn)**: Buổi thi thử đóng toàn bộ tài liệu tối Ngày 7 (60 phút, 15 câu trộn từ nền tảng SQL/JS tới hỏi xoáy failure-mode trên chính `git diff` 7 patch). Đạt tối thiểu `12/15` câu theo đúng cấu trúc 3 nhịp *(Chốt bản chất 1 câu → Cơ chế/Code đã làm → Trade-off/Edge case)* và không dính bất kỳ lỗi Gate 1 hay Gate 3 nào.

- **Trade-offs (So sánh 3 Phương Án Tốc Độ Cho Người Học Toàn Thời Gian)**:

| Phương án | Tổng thời gian & Cường độ | Giả định sống còn phụ thuộc nhiều nhất (*Key Assumption*) | Điều kiện sụp đổ đầu tiên (*Fails First When*) & Kịch bản tệ nhất khả dĩ (*Worst Plausible Case*) |
| :--- | :--- | :--- | :--- |
| **Phương án A: Nhồi Cấp Tập 4 Ngày**<br/>(`4 ngày × 10.5h = ~42h`, ép ~41 câu/ngày + gõ dồn 7 patch) | Nhanh nhất trên giấy (4 ngày xong lượt đầu) | Giả định trí nhớ phản xạ nói dưới áp lực phòng thi tỷ lệ thuận tuyến tính với số giờ ngồi bàn học, không cần chu kỳ ngủ củng cố hay nhịp ôn lặp `+1d / +3d`. | **Gãy đầu tiên vào sáng Ngày 3**: khi ~80 câu nạp dồn của Ngày 1–2 giao thoa ngược (*retroactive interference*) với 40 câu Ngày 3, tái lập nguyên xi hội chứng `"ôn cái này ra cái khác, quên cái cũ"` ở HEMIDI `26/11`. **Tệ nhất**: Đi PV sớm ở Ngày 5–6, trả lời lộn ngược câu Junior SQL/JWT, cháy mất 3–4 JD tốt nhất quanh Bình Thạnh/Q1/Q2 và sập tâm lý. |
| **Phương án B (KHUYẾN NGHỊ): 7 Ngày Nước Rút Nhớ Sâu + 2 Ngày Đệm PV**<br/>(`7 ngày × 8.0h = 56h` + `Ngày 8–9` rải đơn/mock theo JD) | **Nhanh nhất mà kiến thức thật sự dính vào miệng & tay** (`26–28 câu/ngày` × 6 ngày + Ngày 7 khóa sổ SRS & Mock) | Giả định Đạt giữ kỷ luật **tắt AI autocomplete khi gõ 1 patch/chiều** và **nói thành tiếng 100% câu hỏi** kèm tuân thủ cứng Phanh Nợ SRS (`>25 câu đến hạn = dừng nạp mới`). | **Gãy đầu tiên khi**: Đạt nôn nóng lướt mắt đọc đáp án cho nhanh thay vì thu âm nói to, hoặc bật lại AI viết hộ Patch 3–6 khiến kiến thức không tạo được ký ức vận động. **Tệ nhất**: Tới Ngày 5 nợ SRS chạm ~30 câu phải bật Phanh Cứng, làm lộ trình dãn thêm đúng 1 ngày sang Ngày 8 (chi phí trượt cực thấp, không hỏng bất kỳ buổi PV thật nào). |
| **Phương án C: Nhịp Rải Đều 14 Ngày**<br/>(`14 ngày × 4.0h/ngày = 56h`, học nửa ngày) | Nhẹ đầu nhất, dư dả thời gian ngấm SRS nhiều vòng | Giả định thị trường tuyển dụng cuối năm tại TP.HCM vẫn mở rộng đơn sau giữa tháng 12/2026 và việc trống 5 tiếng/ngày ở nhà không làm giảm nhịp tập trung. | **Gãy đầu tiên vào tuần thứ 2 (quanh 08–11/12/2026)**: khi các công ty sản phẩm/outsource bắt đầu đóng đợt tuyển cuối năm dương lịch, đồng thời nhịp học lỏng dễ kéo Đạt trượt sang đọc lan man `Kafka/K8s/omnipos`. **Tệ nhất**: Kiến thức vững nhưng lỡ chuyến tàu tuyển dụng tháng 11–12, kéo dài thời gian ở nhà sang sau Tết Dương lịch. |

- **Better approaches**:
  Qua đối chiếu bằng chứng thực nghiệm tại buổi phỏng vấn HEMIDI `26/11`, phương án **7 Ngày Cặp Đôi "Sáng Nói Lý Thuyết — Chiều Tự Gõ Patch Khớp Chủ Đề" (Code-Anchored Spoken Sprint)** vượt trội hoàn toàn so với cách hiểu thông thường của *"ôn lẹ toàn thời gian"* là ngồi đọc nhồi 278 câu từ đầu tới cuối trong 3–4 ngày:
  - **Bằng chứng cụ thể (*Concrete evidence*)**: Tại HEMIDI, Đạt đạt `3/3 🟢 (100%)` ở các câu mình từng trực tiếp vật lộn logic và đụng tay vào hệ thống (`hmd-16..18`: khóa kỳ hợp đồng, `n8n` 8h sáng + Redis lock, 3 lớp chống trùng `SAP B1`), nhưng rớt `8/8 🔴 (0%)` ở phần ôn đọc chay — thậm chí đứng hình câu `Outbox` (`hmd-6`) dù dòng log `[Dual-Write Alert]` nằm ngay tại [checkout.use-case.ts](file:///D:/study/hoc/nest/src/routes/orders/app/checkout.use-case.ts#L31), và rớt câu `Migration` (`hmd-1`) vì toàn bộ repo [nest](file:///D:/study/hoc/nest/prisma/schema.prisma) đang có `0` file trong `prisma/migrations/`. Não của Đạt nhớ cực chắc qua **trải nghiệm tự tay sửa lỗi (episodic + motor memory)**, nhưng trôi tuột khi đọc văn bản xuôi.
  - **Khác biệt vận hành (*Operational delta*)**: Thay vì tách rời "tuần học thuộc lòng Q&A" và "tuần ngồi code", mỗi ngày ghép cứng **1 cụm câu hỏi buổi sáng** với **đúng 1 bản vá phẫu thuật 15–35 dòng buổi chiều trên chính khái niệm đó**, khóa bằng **Phanh Nợ SRS buổi sáng** và **Truy xuất lạnh buổi tối**.
  - **Chi phí chuyển đổi (*Cost of switching*)**: Tốn thêm **+3 ngày lịch** so với kiểu nhồi liều 4 ngày (`7 ngày` so với `4 ngày`) và đòi hỏi tự gõ tay tổng cộng ~165 dòng TypeScript/SQL không có AI nhắc lệnh — đổi lại giữ trọn tỷ lệ đậu ngay từ loạt phỏng vấn đầu tiên.

---

## Architecture of Daily Full-Time Execution (4-Slot Anti-Forgetfulness Loop)

Để tận dụng trọn vẹn 8.0 giờ/ngày ở nhà mà **tuyệt đối không tái diễn cảnh học câu ngày 4 quên sạch câu ngày 1**, một ngày được thiết kế thành **4 ca khóa chéo nhau** quanh giấc ngủ trưa và giấc ngủ đêm:

```mermaid
flowchart LR
    S0["08:30 Mở Phòng Ôn 162 Câu"] --> Gate{"Nợ SRS Hôm Nay + Chưa Biết > 25 câu?"}
    Gate -->|"Có (Bật Phanh Cứng)"| Brake["Xả Nợ Cũ Về < 10 Câu (Khóa 100% Câu Mới Ca Sáng)"]
    Gate -->|"Không (<= 25 câu)"| S1["Ca 1 (08:30-11:00 - 2.5h): Xả SRS + Nói To 17-18 Câu Mới Có Ghi Âm 60-90s"]
    Brake --> S2["Ca 2 (11:15-12:00 - 0.75h): Nghe Lại Bản Ghi Âm Câu Vấp + Đọc Trước File Code Chiều"]
    S1 --> S2
    S2 --> Nap["12:00-13:30: Ăn Trưa + Ngủ Trưa 35 Phút (Đóng Gói Trí Nhớ Đợt 1)"]
    Nap --> S3["Ca 3 (13:30-16:30 - 3.0h): Gõ Tay 100% 1 Patch Thật (0% AI) + Test Tận Mắt psql/Jest"]
    S3 --> Break["16:30-19:30: Vận Động + Ăn Tối (Xa Màn Hình)"]
    Break --> S4["Ca 4 (19:30-21:15 - 1.75h): Nói Nốt 9-10 Câu Mới + Bốc Lạnh 5 Câu & Giải Thích Git Diff"]
    S4 --> Save["21:15-21:30: Chốt Nhật Ký + Xuất JSON Backup + Ngủ Đủ Giấc (+1d/+3d/+7d)"]
    Save -.->|"Hẹn tự động sáng hôm sau"| S0
```

### Cơ chế khóa chéo giữa 4 ca trong ngày (`8.0h` thực học)
1. **Ca 1 — Morning Prime (`08:30–11:00` · 2.5h): Xả Nợ SRS Trước, Nạp Cụm Lõi Sau**
   - `08:30–09:15` (45 phút): Mở [phong-on-phong-van-fullstack-260-cau.html](file:///D:/study/hoc/nest/plans/reports/phong-on-phong-van-fullstack-260-cau.html), bấm bộ lọc `⏰ Ôn hôm nay` rồi tới `✕ Chưa biết`. Trả nợ dứt điểm các câu ngày trước (áp dụng **Phanh Nợ SRS `> 25 câu`**).
   - `09:15–11:00` (1h45p, nghỉ giải lao 5p giữa giờ): Vào chế độ `▶ Luyện từng câu` cho **17–18 câu mới** thuộc đúng chủ đề sẽ đụng code buổi chiều. Bắt buộc nhìn đề → **bấm ghi âm nói thành tiếng `60–90s`** theo khung 3 ý *(1. Định nghĩa chốt 1 câu → 2. Cơ chế chạy ngầm → 3. Trade-off / Lưới an toàn DB)* → mới bấm `Space` đối chiếu → gõ 3 từ khóa bằng lời của mình vào ô `Ghi chú của tôi` → bấm phím `1` (`✕ +1d`), `2` (`★ +3d`), hoặc `3` (`✓ +7d`).
2. **Ca 2 — Midday Bridge (`11:15–12:00` · 0.75h): Bắt Lỗi Giọng Nói & Mồi Code Trước Giấc Ngủ Trưa**
   - `11:15–11:40` (25 phút): Mở điện thoại nghe lại đúng 3–4 bản thu âm câu mình vừa chấm `✕ Chưa biết` lúc sáng. Tự nghe giọng mình sẽ phát hiện ngay chỗ ấp úng hoặc dùng sai thuật ngữ → thu đè lại đúng 1 bản 60 giây gọn gàng.
   - `11:40–12:00` (20 phút): Mở sẵn các file mục tiêu của Patch chiều nay trên VS Code, đọc luồng hàm hiện tại (chưa gõ code) rồi đóng máy đi ăn trưa + **ngủ trưa 30–40 phút** để não ngầm liên kết lý thuyết sáng với bài toán chiều.
3. **Ca 3 — Afternoon Surgical Build (`13:30–16:30` · 3.0h): Tự Tay Gõ 1 Patch Phẫu Thuật (0% AI) & Nhìn Tận Mắt Kết Quả**
   - Tắt Copilot/Autocomplete. Tự gõ `15–35 dòng` code/SQL của ngày hôm đó tại `D:\study\hoc\nest` hoặc `labs/lesson-{06,12}`.
   - Bắt buộc **kiểm chứng trực quan** (chạy `EXPLAIN (ANALYZE, BUFFERS)` trên `psql`, mở 2 terminal đua khóa `FOR UPDATE`, tắt container Redis xem `Outbox` giữ sự kiện, bắn cURL giả chữ ký HMAC sai). Khi tự tay gõ và tận mắt thấy hệ thống đổi trạng thái, kiến thức đó biến thành trải nghiệm cá nhân y hệt câu `SAP B1` ở HEMIDI.
4. **Ca 4 — Evening Cold Recall & Career Prep (`19:30–21:15` · 1.75h): Chốt Nhánh Phụ, Truy Xuất Lạnh & Chuẩn Bị Săn Việc**
   - `19:30–20:15` (45 phút): Luyện nói nốt **9–10 câu mới** nhẹ đầu hơn (React/Next.js hoặc case ứng dụng mở rộng).
   - `20:15–20:40` (25 phút — **Cold Recall đóng hết tài liệu**): Gập tab đáp án, tự bốc ngẫu nhiên 5 câu trong ngày + mở `git diff` buổi chiều giải thích thành tiếng như đang trả lời Tech Lead.
   - `20:40–21:15` (35 phút): Ghi 2 dòng tổng kết vào ô `+ Chốt buổi hôm nay`, bấm `Xuất sao lưu` lưu file JSON tiến độ vào thư mục dự án; từ Ngày 4–7 dùng khung giờ này rà CV và lọc danh sách công ty mục tiêu. `21:30` tắt màn hình kỹ thuật.

---

## Day-by-Day & Hour-by-Hour Sprint Schedule

> **Phân hoạch toán học chính xác `162 / 162` câu Focus Mode (Không trùng, không sót 1 câu nào)**:
> - `hemidi` (`18` câu: `hmd-1..18`) + `applied` (`60` câu: `app-1..60`) + `nodejs` (`21` câu active) + `nestjs` (`25` câu active) + `react` (`20` câu active) + `nextjs` (`18` câu active) = **`162` câu**.
> - Chia đều trong **Ngày 1–6**: `26 + 27 + 28 + 28 + 27 + 26 = 162 câu` (`0` câu ẩn cần bật thêm). **Ngày 7** nạp `0` câu mới để khóa sổ 100% nợ SRS + làm Patch 7 + thi thử Full Mock Level-3.

### Ngày 1 — Xóa Tử Huyệt SQL, Chạy Thật Prisma Migration & Vá Redis Lua Lock (`26 câu mới` + `Patch 1`)
- **`08:30–11:00` (Ca 1 · `17 câu mới` — Nói to & Ghi âm 60–90s)**:
  - **Cụm Tử Huyệt Đỏ SQL & Migration HEMIDI (`5 câu`)**: `hmd-1` (Cấu trúc Migration `up()/down()`, timestamp CLI, bảng `_prisma_migrations`, `synchronize: false`), `hmd-7` (Đủ 5 phép `JOIN`: `INNER` loại dòng lẻ không sinh `NULL` vs `LEFT/RIGHT/FULL OUTER` giữ dòng lẻ điền `NULL` + `CROSS JOIN`), `hmd-8` (`NULL = NULL` ra `UNKNOWN` theo logic 3 giá trị, `IS NULL`, `COUNT(*)` vs `COUNT(col)`), `hmd-13` (`BEGIN / COMMIT / ROLLBACK / SAVEPOINT`, ACID, `FOR UPDATE`), `hmd-12` (Bảng 1M dòng/ngày, `EXPLAIN (ANALYZE, BUFFERS)`, Composite Index, Keyset Pagination).
  - **Cụm P3 PostgreSQL / SQL / Prisma (`9 câu`)**: `app-21..29` (bao trọn tối ưu N+1 Prisma, Index, Deadlock và quy trình **Zero-Downtime Migration `Expand → Migrate → Contract`** — lấp dứt điểm câu 🔴 đổi API `v1 -> v2` ở VOIP24H).
  - **Cụm Giữ Phong Độ Điểm Mạnh (`3 câu` xanh HEMIDI — gọt gọn đúng 45s/câu)**: `hmd-16` (Khóa kỳ hợp đồng & phụ lục bù trừ), `hmd-17` (`n8n` 8h sáng + Redis chống chạy chồng), `hmd-18` (3 lớp chống trùng SAP B1 + Lua release lock theo `token`).
- **`11:15–12:00` (Ca 2)**: Nghe lại bản thu `hmd-1, hmd-7, hmd-8` (kiểm tra tuyệt đối không nói ngược `INNER` và `OUTER` dù chỉ 1 từ); đọc trước [my-solution.mjs](file:///D:/study/advance-be/labs/lesson-06-redis/my-solution.mjs#L37-L53) và [schema.prisma](file:///D:/study/hoc/nest/prisma/schema.prisma#L38-L50).
- **`13:30–16:30` (Ca 3 · Tự gõ `Patch 1` — 0% AI)**:
  1. Mở [my-solution.mjs](file:///D:/study/advance-be/labs/lesson-06-redis/my-solution.mjs#L47), sửa lỗi dư ký tự `}` tại chuỗi `` `A34_S012C} ${token}` `` thành `` `A34_S012C ${token}` ``, chạy `cd D:\study\advance-be\labs\lesson-06-redis` rồi kiểm chứng `HW_CMD="node my-solution.mjs" bash hw-check.sh` xanh 100% (khắc sâu cơ chế Lua `GET == ARGV[1] -> DEL` vừa nói ở `hmd-18`).
  2. Mở [schema.prisma](file:///D:/study/hoc/nest/prisma/schema.prisma#L40), tự gõ `@unique` vào trường `email String @unique` của `model User`.
  3. Tại `D:\study\hoc\nest`, chạy thật `npx prisma migrate dev --name add_user_email_unique` để tạo thư mục `prisma/migrations/<timestamp>_add_user_email_unique/migration.sql` đầu tiên cho dự án. Mở đọc từng dòng SQL trong `migration.sql`, sau đó nối `psql` vào PostgreSQL (`port 5436`) chạy `SELECT migration_name, checksum, finished_at, applied_steps_count FROM "_prisma_migrations";` để nhìn tận mắt bảng lịch sử migration.
- **`19:30–21:15` (Ca 4 · `9 câu mới` + Cold Recall)**:
  - Nói to cụm **P2 Caching, Redis & Chịu Lỗi (`9 câu` đầu)**: `app-11..19` (Cache Stampede, Singleflight, XFetch, Null Cache chống Penetration, Eviction policy, bất nhất Cache–DB).
  - `20:40–21:15`: Đóng tài liệu tự trả lời lạnh `hmd-1, hmd-7, hmd-8, app-11` + giải thích miệng bảng `_prisma_migrations`; chốt nhật ký & xuất JSON backup.

---

### Ngày 2 — Raw SQL Thực Chiến, Đua Khóa 2 Terminal, Isolation Matrix & Concurrency (`27 câu mới` + `Patch 2`)
- **`08:30–11:00` (Ca 1 · Xả SRS + `17 câu mới`)**:
  - `08:30–09:15`: Xả toàn bộ thẻ `⏰ Ôn hôm nay` (`+1d` của Ngày 1 — áp Phanh Cứng nếu `> 25 câu`).
  - **Cụm P1 Concurrency & Thanh Toán (`10 câu` trúng tủ nhất)**: `app-1..10` (Chống Overselling 3 cấp với dấu `stock >= qty`, Phễu Flash Sale Redis Lua + BullMQ, `Idempotency-Key` bắt lỗi `23505`, Webhook HMAC, Triệt tiêu Deadlock bằng **Lock Ordering `ORDER BY id ASC FOR UPDATE`**, Giữ ghế `expires_at` + Lazy Expiration).
  - **Cụm Node.js Core & Event Loop (`7 câu` active)**: `nodejs-1..4` và `nodejs-21..23` (V8 + libuv, Main thread vs Thread pool 4 luồng, Blocking vs Non-blocking, 5 pha Event Loop `timers → poll → check`, ưu tiên `process.nextTick` trước `Promise` microtask — vá chắc câu Event Loop ở VOIP24H).
- **`11:15–12:00` (Ca 2)**: Nghe lại bản thu `app-1, app-2, app-5, nodejs-21`; đọc trước đề bài tại [homework-predictions.mine.mjs](file:///D:/study/advance-be/labs/lesson-12-transaction/homework-predictions.mine.mjs#L6-L60).
- **`13:30–16:30` (Ca 3 · Tự gõ `Patch 2` — 0% AI)**:
  1. Kết nối `psql` / DBeaver / DBX thẳng vào DB `hoc/nest` (`:5436`), **tự tay gõ 10 câu raw SQL không nhìn gợi ý**:
     - Câu 1–5: Thực hành đủ 5 phép `INNER JOIN`, `LEFT JOIN`, `RIGHT JOIN`, `FULL OUTER JOIN`, `CROSS JOIN` trên bảng `"User"`, `"Order"`, `"Role"`, `"SKU"`.
     - Câu 6 (Câu hỏi xoáy kinh điển của `hmd-7`): Tìm toàn bộ `"User"` chưa từng phát sinh `"Order"` bằng `LEFT JOIN "Order" o ON o."userId" = u.id WHERE o.id IS NULL` kèm so sánh `COUNT(*)` vs `COUNT(u."deletedAt")`.
     - Câu 7–8: Thống kê doanh thu/số đơn theo shop bằng `GROUP BY` + lọc `HAVING COUNT(*) >= 2`.
     - Câu 9: Chạy `EXPLAIN (ANALYZE, BUFFERS)` so sánh truy vấn bọc hàm làm mất index với truy vấn dùng trực tiếp cột có index (`@@index([status, deletedAt])` trên `"Order"`).
     - Câu 10 (**Đua khóa 2 Terminal song song**): Terminal A gõ `BEGIN; SELECT id, stock FROM "SKU" WHERE id = 1 FOR UPDATE;` → sang Terminal B gõ `UPDATE "SKU" SET stock = stock - 1 WHERE id = 1;` → quan sát tận mắt Terminal B đứng treo chờ khóa dòng cho tới khi Terminal A gõ `ROLLBACK;` hoặc `COMMIT;`.
  2. Mở [homework-predictions.mine.mjs](file:///D:/study/advance-be/labs/lesson-12-transaction/homework-predictions.mine.mjs#L6-L60), tự điền đủ 24 ô ma trận `RU / RC / RR / SER` trên PostgreSQL 16 (nhớ 2 đặc sản ăn điểm phỏng vấn của Postgres: `RU` thực chất chạy như `RC` nên không có Dirty Read; `RR` dùng Snapshot Isolation chặn được cả Phantom Read và ném mã `40001` khi đụng Lost Update đồng thời, chỉ lọt `Write Skew` nếu chưa nâng lên `SER`) kèm 6 câu giải thích `why`, rồi chạy `npm run homework` tại `labs/lesson-12-transaction` cho tới khi pass xanh.
- **`19:30–21:15` (Ca 4 · `10 câu mới` + Cold Recall)**:
  - Nói to cụm **Node.js Async & Module (`10 câu` active)**: `nodejs-5..11, 16, 19, 24` (`Promise.all/allSettled/race/any` + hủy thật bằng `AbortSignal`, CJS vs ESM, `package-lock` & `pnpm`, `EventEmitter` leak `MaxListenersExceededWarning`, Middleware `next(err)`).
  - `20:40–21:15`: Truy xuất lạnh ma trận Isolation PG 16 + giải thích tại sao `ORDER BY sku_id ASC FOR UPDATE` triệt tiêu được vòng chờ Deadlock; xuất JSON backup.

---

### Ngày 3 — Bảo Mật Auth (JWT JWS/JWE, Azure OAuth2/OIDC, CSRF/XSS) & Vá PermissionGuard/Logout (`28 câu mới` + `Patch 3`)
- **`08:30–11:00` (Ca 1 · Xả SRS + `18 câu mới`)**:
  - `08:30–09:15`: Xả sạch nợ SRS hôm nay (kiểm tra Phanh Cứng `<= 25 câu`).
  - **Cụm Tử Huyệt Đỏ Auth & Web Security HEMIDI (`3 câu` bắt buộc thuộc nằm lòng)**:
    - `hmd-5`: **Chốt phản xạ 1 giây** cho câu gài *"JWT có mã hóa không?"* → *"Dạ KHÔNG anh! JWT chuẩn thông dụng (`JWS`) chỉ encode `Header` và `Payload` bằng `Base64URL` rồi ký chữ ký `Signature` để chống sửa đổi — bất kỳ ai cầm token đều decode đọc được nội dung, tuyệt đối không để thông tin nhạy cảm vào payload; chỉ chuẩn riêng `JWE` mới mã hóa."* (Kèm phân biệt `HS256` vs `RS256`).
    - `hmd-3`: Luồng `OAuth2 Authorization Code Flow + OIDC` với Microsoft Azure AD (`code` + `state` chống CSRF → Backend gọi server-to-server đổi lấy `id_token` xác thực danh tính → tự cấp cặp Access/Refresh Token **nội bộ** của hệ thống mình, tuyệt đối không lấy Refresh Token nội bộ đi đăng nhập lại Azure).
    - `hmd-4`: Phân biệt rạch ròi `XSS` (tiêm JS độc chạy trên trình duyệt nạn nhân → chống bằng escape, CSP, cookie `HttpOnly`) và `CSRF` (lợi dụng trình duyệt tự đính kèm cookie từ trang lạ → chống bằng `SameSite=Lax/Strict`, CSRF token, `Authorization: Bearer`; nhớ bẫy `CORS` không chặn được `<form method="POST">` gửi đi).
  - **Cụm P7 Bảo Mật Nghiệp Vụ (`6 câu`)**: `app-55..60` (IDOR/BOLA kiểm tra quyền sở hữu tài nguyên, Refresh Token Rotation & phát hiện đánh cắp token cũ, Rate Limiting, chống Brute-force, quản lý Secret).
  - **Cụm NestJS Kiến Trúc & Vòng Đời Request (`9 câu` active đầu)**: `nestjs-1, 3, 5..8, 11..13` (IoC/DI Container, Module/`@Global()`, thứ tự chạy chuẩn `Middleware → Guard → Interceptor (trước) → Pipe → Controller → Interceptor (sau) → Exception Filter`, Custom Decorator + `Reflector`).
- **`11:15–12:00` (Ca 2)**: Nghe lại bản thu `hmd-3, hmd-4, hmd-5` (đảm bảo không còn 1 chút ngập ngừng nào); đọc kỹ từng dòng [permission.guard.ts](file:///D:/study/hoc/nest/src/shared/guards/permission.guard.ts#L22-L51) và [logout.use-case.ts](file:///D:/study/hoc/nest/src/routes/auth/app/logout.use-case.ts#L15-L30).
- **`13:30–16:30` (Ca 3 · Tự gõ `Patch 3` — 0% AI)**:
  1. Phẫu thuật sửa dứt điểm **4 lỗi thực tế** trong [permission.guard.ts](file:///D:/study/hoc/nest/src/shared/guards/permission.guard.ts#L27-L46):
     - **Lỗi 1 (Thứ tự `ApiKey`)**: Đưa kiểm tra `if (authTypeValue?.authTypes?.includes(AuthType.ApiKey) && !user) return true;` lên **trước** dòng `if (!user) throw new UnauthorizedException(...)` (dòng 27 hiện tại chặn chết mọi request xác thực bằng `ApiKey` vì không có `user`!).
     - **Lỗi 2 (Đập DB mỗi request)**: Inject `RedisService`, bọc cache key `role:${user.roleId}:perms` (TTL `600s`) để không giã `prismaService.role.findUnique` ở mọi HTTP call.
     - **Lỗi 3 (Lọt quyền đã xóa mềm)**: Khi cache miss xuống Prisma, bắt buộc lọc `where: { id: user.roleId, deletedAt: null }` và `permissions: { where: { deletedAt: null } }`.
     - **Lỗi 4 (Lỗ hổng khớp đuôi URL)**: Xóa bỏ dòng nguy hiểm `if (routePath.endsWith(p.path)) return true;` ở dòng 44 (cho phép đường dẫn lạ có cùng hậu tố lọt quyền); đổi sang chuẩn hóa chuỗi và chỉ khớp chính xác `p.path === normalizedRoutePath` (hoặc gỡ đúng tiền tố `/api/v1` ở đầu chuỗi bằng `replace(/^\/api\/v1(?=\/|$)/, '')`).
  2. Vá lỗ hổng chiếm quyền hủy phiên (`IDOR`) và thêm `logout-all` tại [logout.use-case.ts](file:///D:/study/hoc/nest/src/routes/auth/app/logout.use-case.ts#L15-L30):
     - Nhận thêm `currentUserId: number` từ `@ActiveUser('userId')`, hứng kết quả `const decoded = await this.tokenService.verifyRefreshToken(dto.refreshToken)`, kiểm tra `if (decoded.userId !== currentUserId) throw new UnauthorizedException(...)` trước khi thu hồi.
     - Tự gõ thêm use-case / nhánh `POST /auth/logout-all` chạy trong transaction xóa toàn bộ `RefreshToken` của `userId` và cập nhật `Device.isActive = false`. Dùng Postman/cURL bắn thử lấy token của User A gọi logout bằng tài khoản User B để thấy hệ thống chặn `401` ngay lập tức.
- **`19:30–21:15` (Ca 4 · `10 câu mới` + Cold Recall)**:
  - Nói to cụm **NestJS Chuyên Sâu (`10 câu` active tiếp theo)**: `nestjs-19..23, 25..28, 30` (Pipe/Zod validation, Global Exception Filter, Guard vs Middleware vs Interceptor, Provider Scopes `DEFAULT / REQUEST / TRANSIENT`, gỡ `Circular Dependency`, truyền Transaction qua Repository Port).
  - `20:40–21:15`: Truy xuất lạnh 3 câu `hmd-3, 4, 5` + trình bày miệng 4 bug vừa sửa ở `PermissionGuard` như một câu chuyện thực chiến khi đi phỏng vấn; xuất JSON backup.

---

### Ngày 4 — Node/Nest Production, Stream 1M Dòng, Memory Leak, WebSocket/SSE & Cache Cleanup (`28 câu mới` + `Patch 4`)
- **`08:30–11:00` (Ca 1 · Xả SRS Đợt `+3d` Đầu Tiên + `18 câu mới`)**:
  - `08:30–09:15`: **Cột mốc quan trọng** — Các câu chấm `★ Sơ sơ (+3d)` của Ngày 1 (`hmd-1, 7, 8, 12, 13`...) quay lại hôm nay! Xả sạch nợ SRS trước (bật Phanh Cứng nếu vượt 25 câu).
  - **Cụm Tử Huyệt Đỏ Realtime HEMIDI (`1 câu`)**: `hmd-2` (`WebSocket` 2 chiều full-duplex qua TCP hợp chat đa kênh OmniChat vs `SSE` 1 chiều Server → Client qua HTTP `text/event-stream` tự reconnect hợp đẩy thông báo / stream chữ AI; khi scale nhiều instance NestJS phải gắn **Redis Adapter** cho Socket.IO).
  - **Hoàn tất 100% nhánh Tech `nodejs` (`4 câu` cuối) & `nestjs` (`6 câu` cuối)**:
    - `nodejs-25, 26, 31, 35`: Xử lý file lớn bằng `Stream` + `stream.pipeline` (tự điều tiết **backpressure** không tràn RAM), `worker_threads` vs `cluster`, V8 Garbage Collection & quy trình chụp **3 Heap Snapshots** trên staging để bắt `Memory Leak` (thủ phạm: in-memory Map không TTL, quên gỡ listener `off()`), Graceful Shutdown bắt `SIGTERM`.
    - `nestjs-31, 32, 34..36, 39`: Validate biến môi trường lúc khởi động, Lifecycle Hooks (`OnModuleInit` / `OnModuleDestroy`), Unit Test với `Test.createTestingModule` vs E2E `supertest`, tích hợp Queue/BullMQ.
  - **Chốt P2 (`app-20`) & Mở P4 Node.js/NestJS Prod (`6 câu` đầu: `app-30..35`)**: Đi sâu bài toán xử lý file **1 triệu dòng** (`stream.pipeline` đọc từng dòng + gom lô bulk insert ~1.000 dòng + đẩy BullMQ báo % tiến độ — chốt trọn điểm câu Minh Trí) và xử lý rò rỉ bộ nhớ / nghẽn Event Loop trên production.
- **`11:15–12:00` (Ca 2)**: Nghe lại bản thu `hmd-2, nodejs-25, nodejs-31, app-32`; đọc trước [checkout.dto.ts](file:///D:/study/hoc/nest/src/routes/orders/api/dto/checkout.dto.ts#L13-L22), [prisma.service.ts](file:///D:/study/hoc/nest/src/shared/services/prisma.service.ts#L6-L16), [stress-cache.js](file:///D:/study/hoc/nest/stress-cache.js#L1-L30) và [get-product-detail.use-case.ts](file:///D:/study/hoc/nest/src/routes/products/app/get-product-detail.use-case.ts#L51-L69).
- **`13:30–16:30` (Ca 3 · Tự gõ `Patch 4` — 0% AI)**:
  1. Mở [checkout.dto.ts](file:///D:/study/hoc/nest/src/routes/orders/api/dto/checkout.dto.ts#L15-L18), tự tay thêm `.refine((items) => new Set(items.map((i) => i.skuId)).size === items.length, { message: 'Danh sách sản phẩm không được trùng skuId' })` để chặn giỏ hàng gửi trùng mã SKU ngay từ cổng Zod Pipe.
  2. Mở [prisma.service.ts](file:///D:/study/hoc/nest/src/shared/services/prisma.service.ts#L7-L16), implement thêm `OnModuleDestroy` với hàm `async onModuleDestroy() { await this.$disconnect(); }` và bật `app.enableShutdownHooks()` trong [main.ts](file:///D:/study/hoc/nest/src/main.ts#L9-L18) — biến lý thuyết Graceful Shutdown vừa học sáng nay thành code thật.
  3. Mở [stress-cache.js](file:///D:/study/hoc/nest/stress-cache.js#L7-L26), sửa điều kiện đếm dòng 25 từ `'REDIS_CACHE'` thành `'REDIS_TWO_TIER_CACHE'` khớp chính xác với [get-product-detail.use-case.ts](file:///D:/study/hoc/nest/src/routes/products/app/get-product-detail.use-case.ts#L66) (đồng bộ đúng cổng `PORT` đang chạy ở `main.ts`), khởi động server và bắn `node stress-cache.js` để chứng kiến XFetch + Singleflight giữ `0` DB Hit khi hết TTL.
  4. Rà soát `git status` và tạo commit gọn sạch cho nhánh BullMQ Auto-Cancel Case 1 (`OrderCancelProcessor`) để chuẩn bị nền sạch cho Patch 5 ngày mai.
- **`19:30–21:15` (Ca 4 · `10 câu mới` + Rà Khớp CV Đợt 1)**:
  - Nói to nốt **P4 (`app-36..37`)** và **P6 System Design Case Studies (`8 câu` đầu: `app-46..53`)** (Thiết kế hệ thống Chat WebSocket, Notification đa kênh, Đối soát tài chính iPOS → DB trung gian → SAP có tham số chạy bù `backfill` theo ngày và cảnh báo tự động — vá điểm khuyết ở PV Minh Trí!).
  - `20:40–21:15`: Mở file CV hiện tại, rà từng gạch đầu dòng kinh nghiệm TADALABS để đảm bảo mọi dòng viết trong CV đều khớp 100% với câu trả lời miệng; xuất JSON backup.

---

### Ngày 5 — Đóng Đinh Transactional Outbox & Saga Vào Não + Quét Trọn React 19 (`27 câu mới` + `Patch 5`)
- **`08:30–11:00` (Ca 1 · Xả SRS + `17 câu mới`)**:
  - `08:30–09:15`: Xả nợ SRS (`+1d` của Ngày 4 và `+3d` của Ngày 2: Concurrency, Flash Sale, Event Loop).
  - **Cụm Tử Huyệt Đỏ Kiến Trúc Phân Tán HEMIDI (`1 câu` đinh) + Chốt P6 (`app-54`)**:
    - `hmd-6`: **Transactional Outbox Pattern** (ghi nghiệp vụ chính + bản ghi `outbox_events` trong **cùng 1 DB Transaction** để triệt tiêu hoàn toàn lỗi *Dual-Write* khi DB đã commit nhưng Redis/BullMQ sập) và **Saga Pattern** (chuỗi local transaction qua nhiều service/đối tác, bước sau lỗi thì bắn **Compensating Transaction** bù trừ ngược lại; vì Saga thiếu tính `Isolation` của ACID nên bắt buộc có trạng thái trung gian `PENDING / HOLDING` và `Idempotency` ở mỗi bước).
    - `app-54`: Chốt câu cuối cùng của nhóm System Design Case Studies.
  - **Mở mặt trận Frontend — Cụm React 19 Trọng Tâm (`15 câu` active đầu)**: `react-5..8, 12..15, 17, 20..25` (Reconciliation & lý do không dùng `index` làm `key` khi list đổi thứ tự, vòng đời `useEffect` & dọn cleanup tránh stale closure, khi nào thật sự cần `React.memo / useMemo / useCallback` — khớp câu VOIP24H, `useRef` không gây re-render, tại sao Context gây re-render diện rộng so với selector của Zustand, Custom Hook, Error Boundary, Suspense & `useTransition`).
- **`11:15–12:00` (Ca 2)**: Nghe lại bản thu `hmd-6` cho tới khi giải thích được cả Outbox lẫn Saga trong đúng 75 giây; mở đọc [checkout.use-case.ts](file:///D:/study/hoc/nest/src/routes/orders/app/checkout.use-case.ts#L24-L34) và [prisma-order.repository.ts](file:///D:/study/hoc/nest/src/routes/orders/infrastructure/prisma-order.repository.ts#L70-L100).
- **`13:30–16:30` (Ca 3 · Tự gõ `Patch 5` — 0% AI: Xóa Sổ `[Dual-Write Alert]`)**:
  1. Thêm `model OutboxEvent` (~12 dòng: `id`, `aggregateType`, `aggregateId`, `eventType`, `payload Json`, `status` mặc định `'PENDING'`, `retryCount Int @default(0)`, `createdAt`, `processedAt`, kèm `@@index([status, createdAt])`) vào [schema.prisma](file:///D:/study/hoc/nest/prisma/schema.prisma) và chạy `npx prisma migrate dev --name add_outbox_event` (lần chạy CLI migration thật thứ 2).
  2. Trong [prisma-order.repository.ts](file:///D:/study/hoc/nest/src/routes/orders/infrastructure/prisma-order.repository.ts#L70-L100), chèn lệnh `await tx.outboxEvent.create(...)` lưu sự kiện `ORDER_CREATED_AUTO_CANCEL` nằm **bên trong cùng khối `this.prisma.$transaction(async (tx) => { ... })`** với trừ kho `SKU` và tạo `Order`.
  3. Mở [checkout.use-case.ts](file:///D:/study/hoc/nest/src/routes/orders/app/checkout.use-case.ts#L27-L32), xóa khối `try/catch` `[Dual-Write Alert]` gọi trực tiếp `orderQueue.scheduleAutoCancel` ngoài transaction.
  4. Tự tay gõ `OutboxRelayService` (~25 dòng) quét định kỳ mỗi 2 giây bằng câu SQL an toàn đa worker (`SELECT ... FROM "OutboxEvent" WHERE status = 'PENDING' ORDER BY id ASC LIMIT 20 FOR UPDATE SKIP LOCKED`), đẩy job vào `orderQueue.scheduleAutoCancel` rồi cập nhật `status = 'PROCESSED'`.
  5. **Thí nghiệm đóng đinh ký ức**: Tắt container Redis `:6380`, bắn `POST /orders/checkout` → đơn hàng vẫn tạo thành công và sự kiện nằm nguyên ở trạng thái `PENDING` trong bảng `OutboxEvent`; bật lại Redis → sau 2 giây Relay tự động vớt đẩy vào BullMQ, sau 10 giây `OrderCancelProcessor` hủy đơn hoàn kho chuẩn xác!
- **`19:30–21:15` (Ca 4 · `10 câu mới` + Lọc Danh Sách Công Ty)**:
  - Chốt 100% nhánh **React 19 (`5 câu` cuối: `react-28, 30, 32, 44, 47`)** (Uncontrolled vs React Hook Form, Lazy/Code-splitting, Hydration mismatch, **Phân loại 6 loại State: Server State bằng TanStack Query tách khỏi Client State Zustand**) + Mở **Next.js 15/16 (`5 câu` đầu: `nextjs-1..3, 10, 11`)** (Khi nào dùng Next.js vs Vite SPA, App Router vs Pages Router, Server Component vs đẩy `'use client'` xuống sát lá).
  - `20:40–21:15`: Lập danh sách 15 JD mục tiêu đầu tiên tại TP.HCM (`14–22M Gross`, ưu tiên Bình Thạnh, Quận 1, Quận 2/Thảo Điền, Quận 3, Phú Nhuận `<12km`); xuất JSON backup.

---

### Ngày 6 — Payment Webhook HMAC, Đua Trạng Thái Atomic, BullMQ `429/DLQ` & Chạm Đích `162/162` Câu (`26 câu mới` + `Patch 6`)
- **`08:30–11:00` (Ca 1 · Xả SRS + `18 câu mới`)**:
  - `08:30–09:15`: Xả nợ SRS (`+1d` của Ngày 5 + `+3d` của Ngày 3: Auth, JWT JWS/JWE, Azure OAuth2, CSRF/XSS — kiểm tra lại phản xạ 1 giây câu JWT!).
  - **Hoàn tất 100% bộ 18 câu HEMIDI (`5 câu` Cam 🟠 còn lại: `hmd-9..11, 14, 15`)**:
    - `hmd-10`: Luồng Webhook sàn TMĐT / cổng thanh toán 3 tầng: bật `rawBody: true` verify chữ ký HMAC-SHA256 + timestamp → ghi `raw DB` có khóa `UNIQUE` chống trùng và trả `200 OK` ngay lập tức → đẩy BullMQ worker xử lý ngầm kèm job đối soát định kỳ.
    - `hmd-14`: Xử lý lỗi bên thứ ba trên BullMQ: gặp `429` dùng `exponential backoff + jitter`, tôn trọng header `Retry-After` (`moveToDelayed`) và gắn `limiter` trên Worker; gặp lỗi dữ liệu `400/401` ném thẳng `UnrecoverableError` sang DLQ không retry vô ích; khi kéo lại dữ liệu sau 15 phút dùng `UNIQUE + UPSERT` dưới DB.
    - `hmd-9, hmd-11, hmd-15`: Chủ động debug bằng `x-request-id` & `docker logs -f`, phân biệt rành mạch `Pi / Oh My Pi / Claude Code` kèm tuân thủ API Key chính thống, và kịch bản tự tin đọc English API Docs + tự viết Spec.
  - **Chốt trọn 100% nhánh `nextjs` (`13 câu` active cuối)**: `nextjs-12, 15, 17, 21, 22, 24, 25, 28..30, 32, 33, 43` (Streaming SSR & `loading.tsx`/`error.tsx`, cơ chế Caching & `revalidatePath` / `revalidateTag`, Server Actions validation, Next Middleware ở Edge, Route Handlers, Dynamic vs Static rendering, Metadata/SEO, mô hình BFF giữ HttpOnly cookie).
- **`11:15–12:00` (Ca 2)**: Nghe lại bản thu `hmd-10, hmd-14, hmd-11, hmd-15`; đọc trước [main.ts](file:///D:/study/hoc/nest/src/main.ts#L8-L19), [schema.prisma](file:///D:/study/hoc/nest/prisma/schema.prisma#L508-L523) (`PaymentTransaction`) và [order-cancel.processor.ts](file:///D:/study/hoc/nest/src/routes/orders/infrastructure/order-cancel.processor.ts#L21-L39).
- **`13:30–16:30` (Ca 3 · Tự gõ `Patch 6` — 0% AI: Webhook Thanh Toán Chuẩn Production)**:
  1. Bật `{ rawBody: true }` trong `NestFactory.create<NestExpressApplication>(AppModule, { rawBody: true })` tại [main.ts](file:///D:/study/hoc/nest/src/main.ts#L9).
  2. Thêm ràng buộc chống trùng `@@unique([gateway, referenceNumber])` vào `model PaymentTransaction` tại [schema.prisma](file:///D:/study/hoc/nest/prisma/schema.prisma#L508-L523) rồi chạy `npx prisma migrate dev --name add_payment_tx_unique_ref` (lần chạy CLI migration thật thứ 3).
  3. Tự tay gõ endpoint `POST /payments/webhook` (~30 dòng):
     - Tính `HMAC-SHA256` trên `req.rawBody` (tuyệt đối không `JSON.stringify(req.body)` lại), kiểm tra `sigBuf.length === expectedBuf.length && crypto.timingSafeEqual(sigBuf, expectedBuf)`.
     - Mở `prisma.$transaction`: (a) `create` bản ghi `PaymentTransaction` — nếu đụng mã trùng khóa `P2002` do cổng thanh toán bắn lại lần 2 thì bắt lỗi êm và **vẫn trả `200 OK`**; (b) chạy câu cập nhật nguyên tử `UPDATE "Order" SET status = 'PENDING_PICKUP' WHERE id = $orderId AND status = 'PENDING_PAYMENT'` để **đua an toàn với `OrderCancelProcessor`** (nếu trả về `0 dòng` nghĩa là đơn vừa bị Auto-Cancel hủy lúc hết 10 giây → ghi log cảnh báo *Late Payment Conflict* chờ hoàn tiền, tuyệt đối không làm sống lại đơn đã hoàn kho!).
     - Viết kèm nhánh xử lý lỗi mẫu trong Worker: mã `429` cho phép BullMQ retry theo `backoff: { type: 'exponential', delay: 2000 }`, còn mã `400` ném `new UnrecoverableError('Bad payload - stop retry')`.
  4. Bắn thử bằng cURL/Postman 3 kịch bản: chữ ký sai (`401`), bắn trùng 2 lần cùng `referenceNumber` (lần 2 trả `200 OK` nhưng không cập nhật lại đơn), và bắn trễ sau 10 giây khi `OrderCancelProcessor` đã hủy đơn.
- **`19:30–21:15` (Ca 4 · `8 câu mới cuối cùng` — Cán Đích `162/162` Focus Mode!)**:
  - Nói to trọn bộ **P5 React & Next.js Thực Chiến (`8 câu`: `app-38..45`)**: bao gồm câu 🔴 **Cancel Request ở VOIP24H** (dùng `AbortController` truyền `signal` từ queryFn của TanStack Query xuống `fetch/axios` để tự hủy HTTP cũ khi gõ search liên tục hoặc unmount), chặn gọi trùng API `/auth/refresh` khi 5 request cùng dính `401` bằng hàng đợi Promise chung trên Axios/Fetch interceptor, Optimistic UI, Infinite Scroll / Virtualization.
  - `20:40–21:15`: Kiểm tra thanh tiến độ trên [phong-on-phong-van-fullstack-260-cau.html](file:///D:/study/hoc/nest/plans/reports/phong-on-phong-van-fullstack-260-cau.html) chạm mốc **đã chạm đủ `162 / 162` câu trọng tâm**; xuất JSON backup.

---

### Ngày 7 — Correlation Logging, Tự Viết Unit Test Jest, Xóa Nợ SRS & Full Mock Level-3 (`0 câu mới` + `Patch 7`)
- **`08:30–11:00` (Ca 1 · Tổng Xả Nợ SRS & Sát Hạch Cổng Gate 1)**:
  - **Không học thêm bất kỳ câu mới nào**. Bấm `⏰ Ôn hôm nay` và `✕ Chưa biết` quét sạch 100% câu còn yếu từ Ngày 1–6 (đặc biệt đợt `+3d` của Ngày 4 và `+1d` của Ngày 6).
  - `10:00–11:00`: Tự chạy **Sát hạch Gate 1 (`12/12` câu tử huyệt 🔴)** bằng chế độ `▶ Luyện từng câu` (không nhìn tài liệu, thu âm một mạch). Bất kỳ câu nào vấp hoặc quá 90 giây phải thu âm làm lại 3 lần ngay tại bàn.
- **`11:15–12:00` (Ca 2 · Diễn Tập Chống Tự Hủy Gate 3)**:
  - Đứng hoặc ngồi thẳng lưng trước camera/ghi âm, nói trơn tru 4 kịch bản chống tự hủy (`hmd-1, hmd-2, hmd-9, hmd-11, hmd-15`) và bài giới thiệu bản thân 90 giây nối mạch từ kinh nghiệm `quan-ly-hop-dong / SAP B1 / n8n` sang kiến trúc `NestJS + PostgreSQL + Redis + BullMQ` của dự án hiện tại.
- **`13:30–16:30` (Ca 3 · Tự gõ `Patch 7` — 0% AI: Observability & Unit Tests)**:
  1. Tự gõ Middleware / Interceptor gắn `x-request-id` (`req.headers['x-request-id'] || randomUUID()`), đính vào response header `x-request-id` và in kèm `[reqId]` trong `HttpExceptionFilter` + Logger. Mở terminal chạy `docker compose logs -f --tail 100` (hoặc stream log ứng dụng) rồi lọc lỗi theo đúng `x-request-id` vừa bắn — lấy chất liệu thật 100% để trả lời câu `hmd-9`.
  2. Tự tay gõ **2 file Jest Unit Test** bằng `Test.createTestingModule` (không nhờ AI sinh):
     - `src/routes/orders/app/checkout.use-case.spec.ts`: kiểm chứng `CheckoutUseCase` sắp xếp `skuId` tăng dần chống Deadlock và gọi đúng port atomic kèm Outbox.
     - `src/shared/guards/permission.guard.spec.ts`: kiểm chứng đủ 4 nhánh vừa vá ở Patch 3 (route `@Auth([AuthType.None])` cho qua, route `AuthType.ApiKey` không có `user` vẫn cho qua, cache hit từ `RedisService` không gọi Prisma, và chặn đường dẫn giả hậu tố trả `ForbiddenException`).
  3. Chạy kiểm định **Gate 2**: `pnpm test` (pass 100%) + `pnpm build` (exit `0`).
- **`19:30–21:30` (Ca 4 · Thi Thử Full Mock Level-3 Gate 4 & Bắn Loạt CV Đầu Tiên)**:
  - `19:30–20:30` (60 phút): **Full Mock Interview Level-3** (gõ `/thay quiz` hoặc nhờ người/AI đóng vai Senior Tech Lead xoáy 15 câu liên hoàn: 4 câu sàn SQL/JS/Auth + 5 câu Backend Concurrency/Cache/Queue + 3 câu React/Next.js + 3 câu mở trực tiếp `git diff` 7 patch hỏi vặn kịch bản sập Redis/DB/trễ Webhook).
  - `20:30–21:15`: Ngay khi vượt ngưỡng `>= 12/15` câu của Gate 4, xuất bản sao lưu JSON cuối khóa và **nộp đợt 1 (10–15 công ty đã lọc sẵn)** để đón lịch phỏng vấn rơi đúng vào Ngày 8–12 khi phản xạ đang ở đỉnh cao nhất.

---

### Ngày 8–9 (Tuỳ Chọn Đệm Thực Chiến Khi Chờ / Có Lịch Phỏng Vấn — `5–6h/ngày`)
- **Sáng (`08:30–10:30`)**: Chỉ mở `⏰ Ôn hôm nay` xả ~15–20 thẻ SRS đến hạn để giữ cơ miệng luôn nóng, kèm gõ nháp 3 câu SQL tay trên `psql`.
- **Chiều (`14:00–16:30`)**: **Soi JD & May Đo Vũ Khí Trước Giờ G**:
  - Nếu công ty thiên **ERP / Kế toán / B2B / Logistics** (như HEMIDI, Minh Trí): Đặt trọng tâm vào bộ ba `hmd-16..18` + `Patch 5 (Transactional Outbox)` + `Patch 6 (Webhook Idempotency & BullMQ 429)` + `Patch 2 (Raw SQL JOIN/Isolation)`.
  - Nếu công ty thiên **Product E-commerce / SaaS / Fullstack TS**: Đặt trọng tâm vào `Patch 3 (RBAC Redis Cache + Refresh Token Ownership)` + `Patch 4 (Two-Tier Cache XFetch + Singleflight)` + `app-1..6` + cụm `React Query AbortSignal & Next.js RSC`.
- **Sau mỗi buổi phỏng vấn thật (trong vòng 30 phút)**: Ghi ngay mọi câu bị hỏi mới hoặc chỗ hơi khựng vào [question-bank.md](file:///D:/study/career-ops/interview-prep/question-bank.md) để vá nóng trong buổi tối cùng ngày, không để lỗ hổng sống qua buổi PV thứ hai.

---

## Anti-Self-Sabotage Verbal Scripts & First-30-Minutes Immediate Action

### 1. Bộ 4 Kịch Bản Thay Thế Phản Xạ Tự Hủy Trong Phòng Phỏng Vấn (Thuộc Nằm Lòng Từng Chữ)

| Tình huống bị hỏi xoáy | ❌ Câu buột miệng tự hủy ở PV cũ (CẤM TUYỆT ĐỐI) | ✅ Kịch bản nói thay thế chuẩn chuyên nghiệp (40–50 giây) |
| :--- | :--- | :--- |
| **1. Hỏi cấu trúc file SQL Migration hoặc đoạn code có dùng AI hỗ trợ** (`hmd-1`) | *"Phần này lúc làm em dùng AI gen ra nên giờ em không nhớ cấu trúc bên trong..."* | *"Ở dự án em luôn tạo migration qua CLI chuẩn như `prisma migrate dev` hoặc `typeorm migration:generate` để có timestamp định danh thứ tự và lưu vết vào bảng lịch sử `_prisma_migrations`. Bên trong gồm phần nâng cấp schema (`up` / DDL) và hướng rollback (`down`). Dù có dùng AI gợi ý nháp SQL, em bắt buộc tự đọc duyệt từng lệnh DDL đảm bảo không dính lệnh `DROP` mất dữ liệu và luôn khóa `synchronize: false` trên production."* |
| **2. Hỏi tại sao chọn WebSocket thay vì SSE, hoặc cách debug lỗi trên Production** (`hmd-2`, `hmd-9`) | *"Stack đó do anh Tech Lead chọn ạ"* / *"Lỗi trên prod thì em nhờ anh Lead xuất log gửi qua cho em xem..."* | *(Với WS/SSE)*: *"Team chọn WebSocket vì nghiệp vụ chat đa kênh cần luồng 2 chiều full-duplex độ trễ thấp cho cả gửi nhận tin lẫn trạng thái typing; còn SSE chỉ đẩy 1 chiều từ server qua HTTP nên hợp thông báo hoặc stream chữ AI hơn."*<br/>*(Với Debug Prod)*: *"Em gắn `x-request-id` xuyên suốt vào structured JSON log ngay từ cổng vào. Khi có lỗi, em chủ động truy vết theo `request_id` trên `docker compose logs -f --tail 200` hoặc log tập trung để khoanh đúng dòng stack trace và payload tái hiện dưới local."* |
| **3. Hỏi về điểm TOEIC 475 & khả năng đọc tài liệu tiếng Anh / viết Spec** (`hmd-15`) | *"Tiếng Anh em TOEIC 475 còn yếu, ở công ty cũ có bạn BA/anh khác viết tài liệu cho team..."* | *"Điểm TOEIC 475 trước đây chủ yếu do em chưa luyện mẹo thi nghe, còn việc đọc tài liệu kỹ thuật tiếng Anh gốc của NestJS, Prisma, PostgreSQL hay OAuth2/Webhook đối tác là việc em làm trực tiếp hằng ngày. Với nghiệp vụ dài, em có thể dùng AI tóm lược nhanh nhưng luôn đối chiếu lại từng field schema, mã lỗi `429/400` và test payload thật trước khi tự viết lại spec kỹ thuật cho luồng mình phụ trách."* |
| **4. Hỏi về công cụ AI Coding (`Claude Code`, `OMP`, `Pi`) & quản lý tài khoản** (`hmd-11`) | *(Ấp úng >2 phút quên role + thật thà kể chuyện lách OAuth bị quét khóa tài khoản)* | *"Em tách bạch rất rõ công cụ và bảo mật: `Pi` mạnh ở lõi agent tối giản dễ mở rộng, `Oh My Pi` cho phép phân vai model theo độ khó (`smol` để tìm kiếm nhanh, `default` để code, `slow/advisor` để phản biện kiến trúc) giúp tối ưu chi phí, còn `Claude Code` tối ưu sâu prompt caching và quyền thực thi. Khi làm dự án công ty, nguyên tắc cứng của em là dùng API Key hoặc gói Enterprise chính thống đúng điều khoản và tuyệt đối chỉ đưa schema ẩn danh, không bao giờ đưa dữ liệu thật hay secret của khách hàng lên prompt."* |

---

### 2. Hành Động Khởi Động Ngay Trong 30 Phút Tới (Không Chờ "Để Sáng Mai")

Ngay sau khi đọc xong bản thiết kế này, bấm đồng hồ đếm ngược **30 phút** và làm đúng 3 việc nhỏ sau để phá quán tính trì hoãn ngay lập tức:

1. **Phút `00–05` — Khóa Môi Trường Sạch**:
   - Đóng toàn bộ tab mạng xã hội / tài liệu ngoài luồng. Mở trình duyệt tại [phong-on-phong-van-fullstack-260-cau.html](file:///D:/study/hoc/nest/plans/reports/phong-on-phong-van-fullstack-260-cau.html), giữ nguyên chế độ mặc định **162 câu trọng tâm**, bấm nút **`Xuất sao lưu`** ở cột trái lưu mốc vạch xuất phát Day 0.
   - Mở VS Code tại `D:\study\hoc\nest` và `D:\study\advance-be`, **tắt Inline Suggestions / Copilot** cho workspace này.
2. **Phút `05–15` — Ăn Ngay Chiến Thắng Code Đầu Tiên (10 Phút)**:
   - Mở [my-solution.mjs](file:///D:/study/advance-be/labs/lesson-06-redis/my-solution.mjs#L47), xóa đúng ký tự `}` thừa ở chuỗi `` `A34_S012C} ${token}` ``, chạy `HW_CMD="node my-solution.mjs" bash hw-check.sh` để lấy màu xanh đầu tiên, rồi nói to thành tiếng 30 giây lý do tại sao nhả khóa Redis trong `finally` bắt buộc dùng Lua script kiểm tra `token`.
3. **Phút `15–30` — Phá Băng Giọng Nói Với 3 Tử Huyệt Gây Tiếc Nuối Nhất Ở HEMIDI**:
   - Trên trang phòng ôn, gõ ô tìm kiếm mở lần lượt **`hmd-5`** (JWT không mã hóa), **`hmd-7`** (5 phép JOIN) và **`hmd-8`** (`NULL = NULL` ra `UNKNOWN`).
   - Bật ghi âm điện thoại, tự nói to mỗi câu **60 giây** trước khi mở đáp án, tự chấm nút trạng thái (`✕ / ★ / ✓`) để kích hoạt bộ hẹn giờ SRS đầu tiên cho sáng Ngày 1.

---

## Unresolved Questions

1. **Lịch phỏng vấn khẩn cấp trong 72h tới**: Hiện tại Đạt đã có công ty nào hẹn lịch phỏng vấn cụ thể rơi vào giữa Ngày 1–5 chưa? *(Nếu có, sẽ bốc cụm câu và Patch khớp trực tiếp với stack JD của công ty đó đôn lên ngay Ca 1 + Ca 3 ngày mai thay vì đi tuần tự).*
2. **Tỷ trọng rải đơn đợt 1 (`Fullstack TS` vs `Backend Thuần Node.js/NestJS`)**: Đạt muốn dồn đều cả hai hướng hay ưu tiên >70% vào Backend thuần? *(Nếu chốt ưu tiên Backend thuần >70%, 13 câu `nextjs-*` ở Ngày 6 sẽ rút gọn còn khung trả lời ngắn 30 giây để nhường thêm 2 tiếng luyện live SQL & đọc `git diff`).*

Status: DONE
Summary: Đã thiết kế lộ trình nước rút toàn thời gian 7 Ngày Nhớ Sâu (`56h` qua vòng lặp 4 ca/ngày khóa chéo với Phanh Nợ SRS) + 2 Ngày Đệm Phỏng Vấn, phủ khít 100% `162/162` câu Focus Mode và 7 bản vá tự gõ tay (`0% AI`) tại `D:\study\hoc\nest` kèm bộ 4 kịch bản chống tự hủy ngôn từ và hành động khởi động ngay trong 30 phút đầu tiên.

---

## Ultra Verifier Ranking Appendix (`ak:brainstorm --ultra`)

> **Runtime Disclosure:** Executed same-tier best-of-5 brainstorm verification (`kongming` verifier) on Antigravity strongest session tier; Winning Candidate #2 (anonymized as `Candidate D`) materialized above **100% unchanged**.

| Rank | Anonymized Slot | Faithfulness (`/20`) | Repo & 162-Q Accuracy (`/20`) | Gates, Loop & SRS (`/20`) | Unknowns Honesty (`/20`) | Contract Discipline (`/20`) | **Total (`/100`)** |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **#1 (Winner)** | **Candidate D (Slot 2)** | **19** | **20** | **19** | **19** | **19** | **96 / 100** |
| **#2** | Candidate B (Slot 4) | 19 | 20 | 17 | 19 | 19 | 94 / 100 |
| **#3** | Candidate E (Slot 5) | 18 | 15 | 16 | 18 | 18 | 85 / 100 |
| **#4** | Candidate A (Slot 3) | 17 | 13 | 17 | 18 | 18 | 83 / 100 |
| **#5** | Candidate C (Slot 1) | 15 | 12 | 16 | 18 | 17 | 78 / 100 |

- **Why Winner Beat Runner-Ups:** Matched 100% of `D:\study\hoc\nest` Prisma schema & source identifiers (`@@unique([gateway, referenceNumber])`, `OrderStatus.PENDING_PAYMENT -> PENDING_PICKUP`, `'REDIS_TWO_TIER_CACHE'` at `stress-cache.js:25`), partitioned all `162/162` active Focus Mode question IDs across Days 1–6 (`26+27+28+28+27+26 = 162`), and reserved **Day 7 (`0` new questions)** for full SRS consolidation + Patch 7 Jest specs + Full 4-Gate Level-3 Mock so `Due + Hard > 25` never deadlocks mid-sprint and zero questions go into interviews without an overnight sleep cycle.

ultra: picked=2/5 margin=low unanimous=no rejected_all=no
