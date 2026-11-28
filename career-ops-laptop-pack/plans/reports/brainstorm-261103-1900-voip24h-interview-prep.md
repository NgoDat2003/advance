# Brainstorm --ultra: chuẩn bị phỏng vấn VOIP24H (04/11/2026)

Sản phẩm: `interview-prep/voip24h-lap-trinh-vien-reactjs-nodejs.md`. JD: `jds/voip24h-lap-trinh-vien-reactjs-nodejs.md`. Tracker: dòng #1, trạng thái Interview.

# PHẦN A — Brainstorm contract

**Outcome:** Tài liệu chuẩn bị phỏng vấn dùng được ngay cho buổi gặp trực tiếp lúc 13h15 thứ Tư 04/11/2026 tại VOIP24H. Đạt bảo vệ được từng dòng trong CV đã gửi, trả lời trung thực các điểm còn thiếu, giữ thống nhất các cam kết đã nói (bắt đầu 09/11, mức lương trong khung 15–20tr), và hỏi lại để biết vị trí này chủ yếu là dev hay vận hành/hỗ trợ.

**Constraints:** Còn dưới 18 giờ, trong đó sáng 04/11 có thể vẫn phải làm ở TTVH. Chỉ dùng dữ liệu trong packet. Không có Glassdoor, không có story bank, không có report. Phỏng vấn bằng tiếng Việt. Không nói dối, không bịa câu hỏi hay số liệu.

**Non-goals:** Không viết lại CV. Không ghi tracker. Không nghiên cứu thêm trên web. Không học sâu VoIP/SIP để "giả vờ" đã có kinh nghiệm.

**Acceptance criteria (quan sát được):**
1. Mỗi câu hỏi đều gắn tag `[inferred from JD]` hoặc `[inferred from company products]`.
2. Mỗi con số trong câu trả lời đều có trong CV đã gửi.
3. Năm điểm thiếu (Webpack, Linux, Microservice, yêu cầu 2 năm, VoIP) đều có câu trả lời bắc cầu mở đầu bằng "chưa làm production".
4. Có danh sách các claim trong CV cần bảo vệ, kèm câu hỏi người phỏng vấn dễ hỏi.
5. Checklist kỹ thuật tối đa 10 mục.
6. Có kế hoạch chia theo giờ, gồm việc xin nghỉ buổi chiều ở TTVH.

**Trade-offs (đã so 2 cách thực sự khác nhau):**
| Cách | Giả định chịu lực | Hỏng khi nào |
|---|---|---|
| A. Tối nay học sâu các điểm thiếu (Webpack, Linux, Microservice, VoIP) | Người phỏng vấn sẽ tập trung kiểm tra các mục JD mà Đạt còn thiếu | Họ đào sâu vào CV ("toàn bộ hệ thống là một mình?", "đảm bảo không trùng bút toán thế nào?") mà Đạt trả lời lúng túng. Công ty 11–50 người thường hỏi xoáy vào dự án thật. |
| B. Ưu tiên bảo vệ CV (~60%), học khái niệm đủ dùng cho điểm thiếu (~25%), chuẩn bị script và hậu cần (~15%) | Phần lớn thời gian sẽ xoay quanh CV đã gửi và các tình huống thực tế. Điểm thiếu chỉ cần trả lời trung thực và cho thấy hiểu khái niệm. | Có bài test viết hoặc trắc nghiệm hỏi chi tiết về Webpack hay lệnh Linux. Rủi ro này giảm được bằng cách hỏi HR trước về hình thức (xem kế hoạch tối nay). |

Chọn **B**, và tối nay nhắn Zalo hỏi HR về hình thức. Nếu HR xác nhận có test, chuyển bớt thời gian sang phần kỹ thuật.

**Better approaches:** không có. Packet không có dữ liệu về vòng phỏng vấn, nên giảm bất định chỉ có thể dựa vào CV đã gửi và một câu hỏi ngắn gửi HR. Cả hai đã nằm trong cách B.


## Ranking appendix

Có 5 ứng viên độc lập, cùng nhận một evidence packet. Verifier (kongming) chấm ẩn danh, mỗi tiêu chí R1–R6 tối đa 20 điểm. Cả 5 đều qua các ràng buộc cứng: không bịa, không gán nguồn giả, giữ cam kết và đúng mốc thời gian.

| Ứng viên | R1 Trung thực | R2 Sát JD/sản phẩm | R3 Câu trả lời | R4 Khả thi <18h | R5 Contract | R6 Đúng spec | Tổng |
|---|---|---|---|---|---|---|---|
| **A (thắng)** | 18 | 18 | 16 | 18 | 15 | 17 | **102** |
| E | 16 | 18 | 17 | 17 | 17 | 16 | 101 |
| C | 15 | 15 | 16 | 16 | 17 | 17 | 96 |
| D | 16 | 14 | 16 | 18 | 17 | 15 | 96 |
| B | 15 | 15 | 16 | 17 | 15 | 15 | 93 |

**Lý do A thắng:**
- Kỷ luật trung thực chặt nhất: mọi chi tiết không có trong nguồn đều để ô `[bạn điền]`.
- Có câu hỏi kỹ thuật bám sát sản phẩm: popup cuộc gọi đến, đồng bộ call log với Bitrix24, dashboard cuộc gọi chạy chậm, và debug sự cố khi khách báo lỗi.
- Kế hoạch thực tế nhất: xin nghỉ buổi chiều, báo trước người tham chiếu, có hai kịch bản cho buổi sáng.

**Chênh lệch thấp:** E chỉ kém 1 điểm. Ý hay nhất của E, kiểm tra `package.json` để trả lời câu Webpack, đã được đưa vào phụ lục của bản prep. Phần phụ lục là ghi chú của verifier. Thân bài giữ nguyên bản A, không trộn với ứng viên khác.

**Độ tin cậy của verifier:** trung bình.

ultra: picked=4/5 margin=low unanimous=no rejected_all=no
