# Brainstorm contract: chuẩn bị Quick Technical Interview Minh Trí Consulting (09/11/2026 14:00)

Chế độ: `ak:brainstorm --ultra` (5 bản độc lập, 1 verifier chọn bản thắng). Bản thắng là ứng viên C, chép nguyên văn bên dưới. Phần chú thích và bảng xếp hạng nằm ở cuối.

Evidence packet dùng chung cho cả 5 bản: thư mời của HR, form ứng tuyển ngày 29/10, CV PDF đã nộp, Phụ lục 3–4 và phần debrief trong `interview-prep/voip24h-lap-trinh-vien-reactjs-nodejs.md`, `question-bank.md`, và 4 lượt tìm kiếm web không ra thông tin gì về công ty.

---

## Bản thắng (C), nguyên văn

**1. Outcome**
13:30 T2 09/11: mọi claim form/CV đã xác minh, điền sự thật hoặc thu hẹp; giới thiệu, dự án, 10 câu kỹ thuật đã nói thành lời qua 2 mock; Teams đã thử.

**2. Constraints**
- 6–8 giờ, giữ giờ ngủ, không ôn sau 13:00.
- Chỉ dùng CV đã nộp, form, Phụ lục 4 (packet §6), lời Đạt (cả khi góp ý mock); thiếu thì **[bạn điền]**.
- Theo `D:\study\career-ops\modes\interview-prep.md`: `D:\study\career-ops\interview-prep\minh-tri-consulting-full-stack-developer.md`, đúng header, `[inferred from JD]`, checklist ≤10 mục, kết quả trước.
- Không nhắc ngày làm việc trên CV, không nói "nhà gần", không research thêm; viết tiếng Việt.

**3. Non-goals**
Tài liệu 4 nhóm kiểu VOIP24H (HR chỉ giữ giới thiệu, lý do nghỉ, lương, ngày đi làm, onsite); sửa CV/form; `story-bank.md`; tracker (để debrief); LeetCode, công nghệ mới.

**4. Acceptance criteria**
- Email xác nhận đã gửi, có hỏi live coding/chia sẻ màn hình.
- 21:00 CN: hết ô **[bạn điền]** trống (sự thật hoặc "chỉ nói khái niệm").
- Bảng claim phủ Q2–Q6 và dòng CV trùng; nhãn xác minh/Đạt xác nhận/thu hẹp.
- Bấm giờ, không đọc: giới thiệu ≤60 giây; dự án ≤2 và ≤5 phút.
- 10 câu checklist (đủ 5 câu quên 04/11), mỗi câu ≤60 giây.
- 2 mock `interview/practice` 30 phút, mỗi buổi ≥3 câu vặn mức tự đánh giá.
- Thuộc câu xử lý khi quên; có 3 câu hỏi ngược.
- Teams đã thử: camera, mic, chia sẻ màn hình, tên đầy đủ, 4G dự phòng.

**5. Trade-offs**
- **A. Prep đầy đủ kiểu VOIP24H** (đọc 2–3 giờ, ≤1 mock). Giả định: phủ rộng thì nhớ. Hỏng trước: quên khi bị hỏi, như 04/11.
- **B. File gọn quanh claim + tập nói/mock** (viết ~1,5 giờ, nói ~3 giờ). Giả định: câu hỏi bám form/CV, Đạt nhớ được chi tiết. Hỏng trước: Đạt không nhớ nội bộ Dry-run/n8n, hoặc buổi là live coding.
- **C. Chỉ mock** (nói ~4 giờ). Giả định: Đạt đủ dữ kiện. Hỏng trước: claim chưa xác minh, mock dễ sinh chi tiết bịa.

B đơn giản nhất mà vẫn đủ; bảng claim dùng lại cho các buổi sau.

**6. Better approaches**
B tốt hơn A (hướng `/career-ops` ngầm chọn).
- **Bằng chứng:** prep VOIP24H ~470 dòng: JWT, event loop, versioning chỉ có tiêu đề; memory leak, cancel request không có; nền tảng xếp cuối. Đạt quên đúng 5 chủ đề đó (§7). Lần này cố vấn cầm form tự đánh giá: rủi ro là bị kiểm chứng claim và câu nền tảng claim kéo theo.
- **Khác biệt:** bỏ gói HR, research; thêm bảng claim, câu xử lý khi quên; nửa thời gian để nói.
- **Chi phí đổi:** gần 0; cùng mode, đường dẫn; đáp án 5 gap có sẵn (`D:\study\career-ops\interview-prep\voip24h-lap-trinh-vien-reactjs-nodejs.md`, Gaps Identified).

**7. Recommended direction**
**Sản phẩm:** (1) file prep: bảng claim; bảng EPM ↔ dự án theo 4 cụm chữ của form; giới thiệu, lý do nghỉ từ bản 03/11, đổi sang anh Dũng/EPM, thì quá khứ (đã nghỉ 06/11), CV giữ nguyên; checklist 10 câu; câu xử lý khi quên; 3 câu hỏi ngược. (2) 2 mock. (3) tờ từ khóa.

**Rủi ro, theo thứ tự:**
1. **Đào sâu Q4 đúng chỗ chưa xác minh.** Dry-run (lời giải "vấn đề khó nhất" Đạt tự chọn) không có trong module đã scout; n8n chưa có nguồn (§6); CV ghi "6 DB trung gian", form ghi một DB MSSQL. Bám phần chắc: chống xuất trùng, lịch thanh toán, thanh lý.
2. **Ba mức "thiết kế và tối ưu hệ thống"** nâng kỳ vọng đúng các câu nền tảng đã quên 04/11 (§7); CV lại ghi "hướng lên Middle"; "tối ưu index" chưa có ví dụ.
3. **Câu EPM** [inferred from JD]: tiền dùng NUMERIC, xuất đồng thời, ETL chạy lại, dashboard tổng hợp sẵn.
4. **Form lệch CV:** Cypress chỉ có trên form; số năm theo công nghệ (§5).

**Đạt tự điền:**
- R1: cơ chế Dry-run ("tách bằng transaction"), luật khóa kỳ ngoài PAID/403, các bước n8n, 6 hay 1 DB, nguồn "1–2 giờ"/"100%"/"toàn bộ".
- R2: ví dụ index thật (không có thì bỏ); câu khoanh phạm vi mức tự đánh giá.
- R3: xuất lại/xuất đồng thời thì sao.
- R4: dùng Cypress chưa (chưa thì tự đính chính); nguồn số năm (React/REST 2, NestJS/PostgreSQL 1,5, ETL 1).
- Khác: định hướng, mức lương.

**Lịch:**
- CN 11:00–11:20: email, thử Teams, quyết định scout repo hợp đồng.
- 11:20–13:30: scout 20 phút nếu được phép; agent dựng file.
- 13:30–15:30: điền bảng claim.
- 15:30–16:30: tập giới thiệu, kể dự án.
- 19:30–21:15: tập 10 câu, mock #1, sửa câu yếu, tờ từ khóa. Ngủ trước 23:00.
- T2 08:30–10:30: mock #2, ôn bảng claim, câu hỏi ngược, câu lương.
- 13:00–13:30: kiểm tra kỹ thuật. Vào Teams 13:50.

**8. Unresolved questions**
1. Có live coding không?
2. Làm onsite Long Trường hay remote; Đạt đi được không?
3. Cho scout lại repo `D:\study\job\quan-ly-hop-dong` không?
4. Mức lương cho Minh Trí?

---

## Chú thích của controller (không sửa bản thắng)

1. **Giờ bắt đầu:** verifier đề nghị lùi lịch Chủ nhật 15 phút vì prompt của verifier ghi nhầm giờ hiện tại là khoảng 11:10. Đồng hồ thật lúc chọn là 10:52, nên lịch giữ nguyên.
2. **Hạn gửi email xác nhận:** bản thắng chưa đặt hạn. Đặt hạn là trước 12:00 Chủ nhật 08/11, để còn kịp nhận trả lời của HR về việc có live coding hay không.
3. **"Dry-run không có trong module đã scout":** câu này đúng, vì danh sách module ở Phụ lục 4 không nhắc tới Dry-run. Tuy vậy, `cv.md` (file nguồn do Đạt viết) có ghi Dry-run và Period-locking là tính năng của module Phụ lục. Vì vậy claim này có nguồn. Phần chưa xác minh chỉ là cơ chế cài đặt.
4. **Nguồn dữ kiện:** Phụ lục 3 (POS, OmniChat ở TADALABS) cũng là nguồn đã scout và được dùng nếu bị hỏi về React/POS. Hai ngoại lệ:
   - Không dùng phần debounce/memo pricing rule làm ví dụ của riêng Đạt, vì chưa rõ ai làm phần đó.
   - Không dùng `get_pos_invoice_total_payment` làm bằng chứng cho "tối ưu index PostgreSQL", vì hàm đó chạy trên Frappe/MySQL.

## Xếp hạng của verifier

| Ứng viên | Faithful | Evidence | Acceptance | Honesty | Conditional | Tổng | Ràng buộc cứng |
|---|---|---|---|---|---|---|---|
| C (thắng) | 18 | 19 | 17 | 18 | 19 | 91 | đạt |
| B | 17 | 18 | 18 | 19 | 18 | 90 | đạt |
| D | 18 | 18 | 16 | 19 | 17 | 88 | đạt |
| E | 16 | 17 | 18 | 18 | 18 | 87 | đạt |
| A | 16 | 15 | 15 | 15 | 17 | 78 | đạt |

- **Lý do C thắng:** C phân tích file VOIP24H chính xác nhất, và mọi điểm đều kiểm được trên file thật. C là bản duy nhất ghép 4 cụm chữ EPM của form với dự án. C dùng lại kịch bản giới thiệu đã duyệt ngày 03/11. C đề xuất xin phép scout lại repo để biến ẩn số lớn nhất là Dry-run thành dữ kiện.
- **Về B:** B có các câu dự phòng trung thực dùng ngay được, nhưng thiếu kịch bản giới thiệu bản thân.
- **Về A:** A bị trừ điểm vì coi phần pricing rule ở Phụ lục 3 là ví dụ của chính Đạt, trong khi chưa rõ ai làm phần đó.
- **Đánh giá chung:** không bản nào vi phạm ràng buộc cứng. Cả 5 bản cùng chọn hướng B, tức là file gọn quanh claim kèm tập nói và mock.

ultra: picked=5/5 margin=low unanimous=no rejected_all=no
