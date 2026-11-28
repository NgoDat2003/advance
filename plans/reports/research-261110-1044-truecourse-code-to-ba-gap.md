# TrueCourse có tự dựng tài liệu BA từ code không?

Thời điểm: 2026-11-10 10:50 (Asia/Saigon). Kiểm tra trên TrueCourse commit `e66173d` (2026-10-15) tại `tools/truecourse`.

## Kết luận

TrueCourse không có tính năng đọc `src/` để sinh tài liệu BA hay hỏi câu hỏi kiểu Option A/B/C. Claim chỉ được lấy từ file Markdown và OpenAPI. Code chỉ được dùng để lập danh mục giao diện (màn hình, API) phục vụ chạy test.

## Bằng chứng trong source

- `packages/spec-consolidator/src/discovery.ts`: bước Doc discovery duyệt repo và lấy "every markdown file", kèm theo OpenAPI (`hasOpenApiExtension`, `looksLikeOpenApi`). Không có nhánh nào đọc `.ts`.
- `packages/source-facts` và `packages/interface-mapper`: phân tích code (parser, `schema-parsers`, `api-interfaces`, `web-tree`) để dựng danh mục kỹ thuật, không tạo ra claim.
- `packages/core/src/services/guard-generate/flows.ts:116-117`: quy tắc "coverage honesty" yêu cầu mọi claim đã có phải nằm trong một flow. Không có chiều ngược lại, tức là không có cơ chế báo "code có tính năng nhưng tài liệu không nhắc tới".
- Tìm `undocumented|unclaimed|orphan interface` trong `packages/**/src`: không thấy tính năng nào báo phần code chưa có tài liệu.
- Conflict trong TrueCourse là mâu thuẫn giữa hai tài liệu với nhau, không phải giữa tài liệu và code.

## Kiểm tra `anrylu/infer-spec` (github.com/anrylu/infer-spec)

- Repo có thật. Nó dựng spec OpenSpec từ code, git history và tài liệu, đánh dấu chỗ mơ hồ bằng `[GAP]`/`[TBD]`. `/inferspec-cap` hỏi từng câu cho mỗi `[GAP]`. README không nói câu hỏi có dạng trắc nghiệm.
- Cài bằng `uvx inferspec init --platform claude-code`, cần Python và `graphify`. Nó không gọi LLM API mà chạy bên trong Claude Code.
- Repo còn non: v0.3 alpha, 3 sao.
- Xung đột với ràng buộc của mình: lệnh `init` chép skill vào `.claude/skills/` và ghi spec ra `openspec/specs/` ngay trong repo đích. Nếu chạy thẳng trên `D:/study/job/quan-ly-hop-dong` là sửa repo đó, mà CLAUDE.md của repo này cấm sửa khi chưa được phép.

## Hướng đi đề xuất

1. Không cần cài thêm gì. Claude Code đọc `apps/api/src/modules` (chỉ đọc) và viết một file spec kèm bảng GAP Option A/B/C, lưu trong `D:/study/advance-be`.
2. Muốn TrueCourse đọc được spec đó thì cần kiểm tra trước: một tài liệu lấy từ source khác (repo `advance-be`) có được gắn vào flow của `local/quan-ly-hop-dong` hay không. Nếu không được, file phải nằm trong `quan-ly-hop-dong`, và việc này cần Đạt cho phép.

## Câu hỏi còn mở

- TrueCourse có ghép claim từ một source khác vào repo `local/quan-ly-hop-dong` được không? Chưa kiểm tra.
