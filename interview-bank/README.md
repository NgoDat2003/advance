# Bộ câu hỏi phỏng vấn Fullstack (tiếng Việt)

Đây là bộ câu hỏi để Đạt tự ôn phỏng vấn. Thư mục này nằm trong `.gitignore` và không được đưa lên repo public.

Bộ gồm 4 công cụ, mỗi công cụ 50 câu: 20 câu Junior (dễ), 20 câu Middle (trung bình), 10 câu Senior (khó).

| Công cụ | File | Bám theo phiên bản |
|---|---|---|
| Node.js | [vi/nodejs.md](vi/nodejs.md) | Node 22/24 LTS |
| NestJS | [vi/nestjs.md](vi/nestjs.md) | NestJS 10/11, ví dụ dùng Prisma 7 |
| React | [vi/react.md](vi/react.md) | React 19 |
| Next.js | [vi/nextjs.md](vi/nextjs.md) | Next.js 15, có ghi chú chỗ Next 16 khác đi |

## Mở bằng trình duyệt

Mở file `index.html` bằng trình duyệt (bấm đúp vào file). Trang có những chức năng sau:

- **Lọc câu hỏi:** theo công cụ, theo level, theo từ khóa (gõ có dấu hay không dấu đều tìm được), và theo trạng thái.
- **Đánh dấu:** mỗi câu có thể đánh dấu "Đã thuộc" hoặc "Cần ôn lại". Đánh dấu được lưu trong trình duyệt.
- **Luyện từng câu:** câu hỏi hiện ra theo thứ tự ngẫu nhiên, kèm đồng hồ đếm 60 giây. Bấm `Space` để mở đáp án, `←`/`→` để chuyển câu, `K` để đánh dấu đã thuộc, `R` để đánh dấu cần ôn.

Sửa file `.md` trong `vi/` xong thì build lại HTML bằng lệnh: `node interview-bank/build-html.mjs`. Script đọc mẫu giao diện từ `index.template.html`.

## Cách ôn

1. Ôn từng level một: làm hết Junior của cả 4 file rồi mới sang Middle, sau đó mới tới Senior.
2. Đọc câu hỏi, tự nói câu trả lời thành tiếng trong khoảng 30–60 giây, rồi mới mở phần **Ý trả lời** ra so.
3. Phần **Hỏi xoáy tiếp** là câu người phỏng vấn hay hỏi thêm. Trả lời trôi chảy được phần này mới tính là thuộc câu đó.
4. Muốn luyện có người hỏi thì gõ `/thay quiz`, kèm tên file và level.

## Nguồn

`sources/` chứa các bản clone repo gốc, chỉ để tra cứu:

- `fullstack-interviews`: Ren0503, tiếng Việt.
- `nodejs-basics`: learning-zone.
- `NestJS-Interview-Questions-And-Answers`: gasangw.
- `reactjs-interview-questions`: sudheerj.
- `top-reactjs-interview-questions`: greatfrontend.
- `nextjs-interview-questions`: mrhrifat.

Mỗi câu ghi nguồn gốc của nó. Câu có ghi "bổ sung" là câu tự viết thêm, dựa trên tài liệu chính thức.

Một số repo nguồn không ghi license, nên chỉ dùng bộ này cho việc tự học cá nhân, không đăng lại ở đâu khác.

## Chưa có

- Prisma: sẽ soạn từ code qlhd khi cần.
- TypeScript và PostgreSQL: tạm dùng Ren0503 (`sources/fullstack-interviews/frontend/typescript`, `database/postgresql`).
