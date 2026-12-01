-- Câu 24 — Soft delete + UNIQUE(email). Copy từng bước vào psql.
SET search_path = day1_lab;
\timing on

-- B1. Tìm 1 user đã xóa mềm, lưu vào biến :old_id, :old_email
SELECT id, email, deleted_at FROM users WHERE deleted_at IS NOT NULL ORDER BY id LIMIT 1 \gset old_
\echo user da xoa: :old_id :old_email

-- B2. Người đó đăng ký lại bằng đúng email cũ ── dự đoán kết quả?
INSERT INTO users (id, code, email, name, gender, age, country, province, created_at)
VALUES (2000001, '2000001', :'old_email', 'Dang ky lai', 'M', 30, 'VN', 'Ha Noi', now());

-- B3. Sửa: tạo partial unique index TRƯỚC (CONCURRENTLY = không chặn ghi), rồi mới bỏ constraint cũ
--     → không có khoảnh khắc nào bảng thiếu ràng buộc.
CREATE UNIQUE INDEX CONCURRENTLY uq_users_active_email ON users (lower(email)) WHERE deleted_at IS NULL;
ALTER TABLE users DROP CONSTRAINT users_email_key;

-- B4. Chạy lại INSERT ở B2 ── giờ thì sao?
INSERT INTO users (id, code, email, name, gender, age, country, province, created_at)
VALUES (2000001, '2000001', :'old_email', 'Dang ky lai', 'M', 30, 'VN', 'Ha Noi', now());

-- B5. Kẻ khác đăng ký cùng email nhưng VIẾT HOA ── có lọt không?
INSERT INTO users (id, code, email, name, gender, age, country, province, created_at)
VALUES (2000002, '2000002', upper(:'old_email'), 'Mao danh', 'M', 30, 'VN', 'Ha Noi', now());

-- B6. Xem 2 dòng cùng email: 1 dòng đã xóa (lịch sử) + 1 dòng đang hoạt động
SELECT id, email, deleted_at FROM users WHERE lower(email) = lower(:'old_email');

-- B7. Admin "khôi phục" tài khoản cũ ── có được không? Vì sao đây là hành vi ĐÚNG?
UPDATE users SET deleted_at = NULL WHERE id = :old_id;

-- B8. Bẫy hiệu năng: index được dùng khi nào?
EXPLAIN (COSTS OFF) SELECT * FROM users WHERE lower(email) = 'user1@example.com' AND deleted_at IS NULL;
EXPLAIN (COSTS OFF) SELECT * FROM users WHERE email = 'user1@example.com';
