# Handoff — Day 1 Block 2A thực hành Postgres (câu 21–26)

Ngày: 2026-12-01 · Nguồn đề: `plans/reports/day-1-execution-guide-20261129.html` (Thực chiến #21–#26)
Lab: `labs/day1-postgres-practice/` (schema `day1_lab`, copy 1M orders + 1M users từ `lab03_indexing`)

## Tiến độ

| Câu | Trạng thái | Ghi chú |
|---|---|---|
| 21 Deep pagination | Xong | Đã chạy B1–B5 trên DBX. Chốt: index `(user_id, created_at DESC, id DESC)` — cột `=` trước, cột sort sau, `id` làm trọng tài; fetch `LIMIT n+1` để tính hasNextPage |
| 22 N+1 | Hiểu lý thuyết, chưa chạy `npm run q22` | Câu kiểm tra chưa trả lời: 50 bài × (tác giả + 5 comment) viết kiểu lặp = bao nhiêu query, sửa `include` còn bao nhiêu |
| 24 Soft delete + UNIQUE | Xong lý thuyết | Partial unique index `lower(email) WHERE deleted_at IS NULL`; B7 khôi phục bị chặn là tính năng |
| 26 Cạn connection | Đang làm | Đã giải thích pod/pool/2 lỗi; chưa chạy `npm run q26`; câu kiểm tra: max_connections 100, giữ 10, autoscale tối đa 40 pod → pool/pod? |
| 23 Zero-downtime migration | Chưa làm | Cần 3 phiên (2 connection DBX `ADVANCE_BE_LAB`, `ADVANCE_BE_LAB_B` + 1 psql) |

## Lên máy mới (PC)

1. `git pull` rồi `cd labs/day1-postgres-practice && npm install`.
2. Sân tập `day1_lab` là dữ liệu trong Postgres, KHÔNG theo git. Nếu PC đã có `lab03_indexing` (chạy `npm run setup` ở `labs/lesson-03-index`), tạo lại bằng:
   `Get-Content 00-setup.sql | docker exec -i <postgres-container> psql -U postgres -d advance_be_lab`
3. Đặt `PG_URL` (PowerShell):
   `$pw = docker exec <postgres-container> printenv POSTGRES_PASSWORD; $env:PG_URL = "postgres://postgres:$([uri]::EscapeDataString($pw))@localhost:5433/advance_be_lab"`
4. Học xong dọn bằng `99-cleanup.sql` (xóa schema `day1_lab` + role `day1_app`).

## Unresolved questions
- Tên container Postgres trên PC có giống laptop (`quan_ly_hop_dong-postgres-1`) không — cần kiểm tra khi lên PC.
