# Dùng agy.exe qua bridge cho TrueCourse có bị ban tài khoản không?

Thời điểm: 2026-11-10 12:20 (Asia/Saigon).

## Kết luận

**Có rủi ro bị khoá tài khoản.** Cách dùng hiện tại đúng là trường hợp Google ghi "không hỗ trợ trên gói consumer". `tools/agy-bridge.mjs` bọc `agy -p` bên trong một ứng dụng bên thứ ba (TrueCourse), và gói Google AI Ultra là gói consumer.

FAQ chính thức của Antigravity viết:

- "Antigravity CLI headless mode (`agy -p`) is intended for direct scripting and CI workflows."
- "Wrapping `agy` inside third-party coding agents or applications [...] is not supported under consumer plans."
- Dùng phần mềm bên thứ ba để truy cập Antigravity "is a violation of our Terms of Service" và "can result in suspension or termination of your account."
- Với agent bên thứ ba, Google khuyên dùng API key của Google AI Studio hoặc Gemini Enterprise.

Việc gọi chính file `agy.exe` gốc (không dùng `omp`, không lấy token ra) **không làm cách dùng này hợp lệ**. Google phân biệt theo việc *ai đang điều khiển* lời gọi chứ không theo *binary nào* được gọi. Khi script cá nhân gọi trực tiếp thì được phép. Khi một ứng dụng hay agent khác điều khiển thì không.

## Bằng chứng

| Nguồn | Nội dung | Độ tin cậy |
|---|---|---|
| [FAQ Antigravity](https://antigravity.google/docs/faq/) | Các câu trích dẫn ở trên | Chính thức, đã đọc trực tiếp |
| [Forum 189905](https://discuss.ai.google.dev/t/clarification-on-consumer-plan-policy-for-invoking-official-agy-via-local-subprocess/189905), 16/10/2026 | Câu hỏi giống hệt trường hợp này (gọi `agy` gốc như subprocess từ Claude Code hoặc orchestrator, gói Pro). Câu trả lời là "**No** under consumer plans", và FAQ có hiệu lực cao hơn các bình luận cũ | Người trả lời nói thay Google, nhưng trang không hiện họ là nhân viên |
| [Forum 184829](https://discuss.ai.google.dev/t/is-using-the-official-agy-cli-through-a-local-mcp-server-with-third-party-ai-agents-permitted/184829), 25/09/2026 | Bọc `agy -p` cho agent bên thứ ba là "not permitted". Quota gói Pro "cannot be used to power third-party agents" | Như trên |
| [craft-anything #929](https://github.com/storytold/craft-anything/issues/929), 05/11/2026 | Một dự án mã nguồn mở đã gỡ adapter `agy -p` vì rủi ro này. Họ dẫn lời nhân viên Google rằng các đợt quét tự động sẽ khoá tài khoản "wrap `agy -p` inside third-party agent loops" | Nguồn thứ cấp |
| [The Register](https://www.theregister.com/software/2026/02/23/google-antigravity-falls-to-earth-under-compute-burden/4676154), [Wikipedia](https://en.wikipedia.org/wiki/Google_Antigravity) | Từ 02/2026, cả người dùng Ultra trả phí cũng đã bị khoá vì dùng tool bên thứ ba | Báo chí và bách khoa |
| [Forum 197943](https://discuss.ai.google.dev/t/appeal-request-antigravity-cli-suspended-no-third-party-oauth-client/197943) | Có báo cáo bị khoá ngày 03/11/2026 khi dùng `agy.exe` gốc phiên bản 1.4.11 | Lời kể của một người dùng |

## Vì sao cách dùng của mình dễ bị phát hiện

Hôm nay bridge đã chạy hàng trăm lượt headless liên tục. Có prompt hơn 40.000 ký tự, có lời gọi kèm `--json-schema`, và TrueCourse tự thử lại nhiều lần. Kiểu dùng này giống "third-party agent loop", không giống script cá nhân.

## Hậu quả nếu bị khoá

Theo một blog thứ cấp ([zentor.ai](https://zentor.ai/blog/antigravity-account-suspended-third-party)), mức phạt chỉ áp vào tài khoản Antigravity hoặc Gemini CLI, còn Gmail và Drive vẫn dùng được. **Chưa kiểm chứng được qua nguồn chính thức.** Các báo cáo về việc mở khoá lại không thống nhất: có người được mở lại, nhiều người kháng nghị vẫn bị khoá.

## Đã làm

- 12:15: tắt `agy-bridge` (cổng 4010). Không còn tiến trình `agy` nào chạy. Scan `daa3be4a` sẽ tự thất bại.

## Hướng đi tiếp, xếp theo mức an toàn

1. **Không bật lại bridge cho TrueCourse.** Giữ file `tools/agy-bridge.mjs` hay xoá là do Đạt quyết.
2. **Google AI Studio API key**: đây là hướng Google khuyên. Gói free có giới hạn lượt gọi, và dữ liệu gửi qua gói free có thể được Google dùng để cải thiện model. Không nên gửi tài liệu nội bộ dự án công việc qua gói free.
3. **Làm phần QA và dựng ngược spec ngay trong Claude Code** (bước 1 và 4 của quy trình 10 bước). Đây là cách dùng Claude Code trực tiếp, không bọc qua tool nào khác.
4. TrueCourse có chế độ `TRUECOURSE_LLM_TRANSPORT=claude-code`, chạy bằng tài khoản `claude` của chính người vận hành. **Chưa kiểm tra** điều khoản của Anthropic cho trường hợp một ứng dụng bên thứ ba điều khiển Claude Code bằng tài khoản gói consumer. Đây cũng là câu hỏi cùng loại, cần đọc điều khoản trước khi dùng.

## Câu hỏi còn mở

- Phạm vi khoá (chỉ Antigravity hay rộng hơn): chưa có nguồn chính thức.
- `agy acp` (Agent Client Protocol) có được phép cho gói cá nhân khi dùng qua tool bên thứ ba không: FAQ không nói rõ.
- Điều khoản của Anthropic cho chế độ `claude-code` của TrueCourse: chưa kiểm tra.
