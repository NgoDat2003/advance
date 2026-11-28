# Trang hoặc repo luyện phỏng vấn fullstack (Node, React, Next, Nest) của người Việt

Thời điểm: 2026-11-10 17:40 (Asia/Saigon).

## Kết luận

Chưa xác định được chính xác trang Đạt nhớ, vì không có tên tác giả. Có hai ứng viên tự làm, tiếng Việt, deploy trên Vercel, khớp nhất với mô tả:

1. **Engineer Roadmap**: https://engineer-roadmap.vercel.app/. Trang có 1.083 câu hỏi gốc, 12 chặng học, Mock Interview, CV Matcher theo JD, bộ đề công ty, và dùng thử được ở chế độ khách. Nghiêng về frontend (JS/TS, React, network, testing, kiến trúc). Trang không ghi rõ có phần Node, Next hay Nest. Không thấy tên tác giả, chỉ có câu "Cùng Phong học từng chặng nhỏ".
2. **fullstack-interview-lab** (`trh-thanh30`): https://github.com/trh-thanh30/fullstack-interview-lab. Là "website cá nhân để luyện phỏng vấn Fullstack": 608 câu đã publish, có trắc nghiệm, tự luận chấm theo rubric và mock interview bằng AI. Dùng Next.js, Neon Postgres, Drizzle, deploy Vercel. Repo mới (push 06/11/2026, 0 sao). Tuy vậy, trang có whitelist `ALLOWED_EMAILS` nên người ngoài không vào được. Muốn dùng thì phải tự chạy, cần `OPENAI_API_KEY`. Nội dung nặng về Java–MySQL Fresher.

## Bộ câu hỏi tiếng Việt dạng repo (không phải web app)

| Repo | Nội dung | Sao | Cập nhật lần cuối |
|---|---|---|---|
| [Ren0503/fullstack-interviews](https://github.com/Ren0503/fullstack-interviews) | Frontend, React (40 câu), Node.js (36 câu) | 947 | 05/2023 |
| [duyet/vietnamese-frontend-interview-questions](https://github.com/duyet/vietnamese-frontend-interview-questions) ([web](https://duyet.github.io/vietnamese-frontend-interview-questions/)) | Frontend, Testing, Coding | không kiểm tra | cũ |
| [hoanggaphan/Nodejs-Interview-Questions](https://github.com/hoanggaphan/Nodejs-Interview-Questions) | Node, có so sánh với Nest | 4 | 01/2021 |
| [hoanggaphan/Front-End-Interview-Questions](https://github.com/hoanggaphan/Front-End-Interview-Questions) | React, Next | 1 | 12/2020 |

Có thêm [Hieu's blog](https://whowrotethisshit.vercel.app/): blog cá nhân trên Vercel, có loạt bài câu hỏi phỏng vấn JavaScript và ReactJS.

## Nguồn có phần NestJS (không phải người Việt làm)

- [sharpskill.dev/vi](https://sharpskill.dev/vi/technologies/node-nestjs/cau-hoi-phong-van/error-handling): có bản tiếng Việt, câu hỏi Node/NestJS và React/Next theo chủ đề, từ junior đến senior. Là dịch vụ thương mại, bắt đầu dùng miễn phí.
- [stackinterview.dev](https://stackinterview.dev/): tiếng Anh, hơn 1.000 câu cho React, Node, Next, TypeScript, SQL, không cần đăng ký.
- [gasangw/NestJS-Interview-Questions-And-Answers](https://github.com/gasangw/NestJS-Interview-Questions-And-Answers): DI/IoC, caching, transaction.

## Cách tìm

Đã chạy 7 lượt tìm web (tiếng Việt và tiếng Anh, có lọc `site:vercel.app`). Đã kiểm tra metadata repo qua GitHub API và đọc trực tiếp README của fullstack-interview-lab cùng trang chủ Engineer Roadmap. Không tìm được trên Facebook hay các group kín vì không index được.

## Bước tiếp theo

1. Mở Engineer Roadmap trước. Nếu giao diện quen thì đó là trang Đạt nhớ.
2. Nếu không phải, Đạt cho thêm một chi tiết bất kỳ (màu giao diện, có AI chấm hay không, thấy ở group Facebook nào) để mình tìm tiếp.
3. Muốn ôn NestJS và Next riêng cho dự án qlhd thì dùng sharpskill (tiếng Việt), kết hợp Ren0503 cho phần Node/React cơ bản.

## Câu hỏi còn mở

- Tác giả của Engineer Roadmap là ai, và trang có miễn phí lâu dài không: trang không nói.
- Engineer Roadmap có phần Node/Nest bị ẩn sau đăng nhập hay không: chưa kiểm tra.
