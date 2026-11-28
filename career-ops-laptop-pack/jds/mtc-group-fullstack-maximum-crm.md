Posted: not visible in source
Source URL: https://app.notion.com/p/JD-L-p-tr-nh-vi-n-Full-stack-Maximum-CRM-MTC-Group-41e2f8f92e608182a750cd0fdd1c232a

# JD Lập trình viên Full-stack – Maximum & CRM (MTC Group)

## 1. Thông tin vị trí

- **Chức danh:** Lập trình viên Full-stack (Developer) – Maximum & CRM
- **Sản phẩm phụ trách:** **Maximum (maximum.vn) – nền tảng Affiliate các dịch vụ tài chính** (ưu tiên số 1) và hệ thống CRM nội bộ của MTC Group
- **Số lượng:** 01
- **Nơi làm việc:** Văn phòng MTC Group, TP.HCM (onsite)
- **Báo cáo:** Trưởng phòng Vận hành; làm việc cùng đội IT nội bộ
- **Thời gian:** Thứ 2 – Thứ 7 theo giờ hành chính công ty; **deploy lên PROD thường từ 20:00 trở đi** (ngoài giờ, để không ảnh hưởng người dùng)
- **Mức lương:** **12–17 triệu/tháng (gross)**, tùy năng lực

## 2. Công việc chính

1. **Maximum – nền tảng Affiliate các dịch vụ tài chính (≈50 %)** – phát triển tính năng mới, giao diện cho cộng tác viên và quản trị, sửa lỗi theo ticket.
2. **Tích hợp (≈20 %)** – đồng bộ lead/hồ sơ Maximum ↔ CRM, API đối tác tài chính (ngân hàng, công ty tài chính), webhook, n8n.
3. **Hỗ trợ CRM (≈15 %)** – nắm được CRM để xử lý lỗi gấp khi cần; nhận thêm việc CRM khi được giao.
4. **Vận hành & dữ liệu (≈10 %)** – **chịu trách nhiệm deploy** phần mình phụ trách qua GitHub (UAT → PROD), thường từ 20:00 trở đi, kiểm tra lại sau deploy; ghi nhật ký deploy, theo dõi lỗi, sao lưu, che dữ liệu khách (SĐT, CCCD); viết SQL cho báo cáo Metabase.
5. **Phối hợp (≈5 %)** – nhận yêu cầu từ phòng Vận hành/Admin, ước lượng thời gian, cập nhật tiến độ trên Plane, viết hướng dẫn ngắn cho người dùng.

## 3. Yêu cầu

### 3.1 Bắt buộc

- 2–4 năm làm web full-stack, **đã đưa sản phẩm thật lên chạy** (không chỉ đồ án).
- **Dùng thành thạo công cụ AI lập trình** (Claude Code, Cursor, Copilot…) để build nhanh mà vẫn ổn định, kiểm soát được chất lượng.
- **Deploy qua GitHub thành thạo**: branch, pull request, review, CI/CD (GitHub Actions), tách UAT/PROD, rollback khi lỗi.
- **TypeScript/JavaScript**: React hoặc Next.js (giao diện) + NestJS hoặc Node.js/Express (API).
- **PostgreSQL**: thiết kế bảng, viết SQL join/group; dùng ORM Prisma hoặc TypeORM.
- Linux, Docker cơ bản; đọc hiểu tài liệu API (REST, webhook), tự tìm lỗi qua log.
- Chấp nhận deploy ngoài giờ (thường từ 20:00) khi có bản cập nhật.
- Tự giác ghi lại việc đã làm; giao tiếp rõ ràng với người không chuyên IT.

### 3.2 Điểm cộng

- Đã làm **nền tảng affiliate/cộng tác viên, CRM, telesale, hoặc tài chính tiêu dùng / ngân hàng**.
- Giỏi giao diện (UI/UX, responsive, mobile).
- Redis, BullMQ (hàng đợi), Socket.IO (realtime), Elasticsearch.
- n8n hoặc công cụ tự động hoá; Metabase/BI.
- Có ý thức bảo mật dữ liệu khách hàng.

## 4. Công nghệ sử dụng

- **Maximum:** React + Vite + NestJS 11 + TypeORM + PostgreSQL 16 + Redis 7 + Socket.IO + Docker Compose
- **CRM:** Next.js + NestJS (microservices) + Prisma + PostgreSQL 16 + Redis/BullMQ + Elasticsearch + pm2
- **Công cụ:** GitHub, Plane (ticket), n8n, Metabase, Baserow, Slack

## 5. Kỳ vọng trong 2 tháng thử việc

- **Tháng 1:** nắm được source Maximum, chạy được ở máy cá nhân và môi trường UAT; sửa xong ít nhất 5 lỗi; deploy đúng quy trình GitHub.
- **Tháng 2:** tự làm trọn ít nhất 2 tính năng Maximum (từ yêu cầu → UAT → PROD); xử lý được lỗi gấp trên CRM khi cần.
- **Đánh giá cuối thử việc:** tỷ lệ việc xong đúng hạn, số lỗi phát sinh sau deploy, thời gian phản hồi việc gấp (≤ 2 giờ trong giờ làm).

## 6. Quyền lợi

- Lương 12–17 triệu/tháng (gross), xét tăng sau thử việc theo kết quả mục 5.
- Làm trực tiếp sản phẩm có hàng trăm người dùng thật mỗi ngày; được dùng công cụ AI lập trình do công ty cấp.
- Chế độ BHXH, nghỉ phép theo quy định công ty.
