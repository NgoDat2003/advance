-- Câu 24 — bản cho DBX (connection ADVANCE_BE_LAB). Bôi đen TỪNG khối → Ctrl+Enter.
-- Nhân vật: user id 23 (user23@example.com) — đã xóa mềm (deleted_at có giá trị).

-- B1. Xem user 23
SELECT id, email, deleted_at FROM day1_lab.users WHERE id = 23;

-- B2. Người đó đăng ký lại bằng đúng email cũ ── đoán: được hay lỗi?
INSERT INTO day1_lab.users (id, code, email, name, gender, age, country, province, created_at)
VALUES (2000001, '2000001', 'user23@example.com', 'Dang ky lai', 'M', 30, 'VN', 'Ha Noi', now());

-- B3. Sửa — chạy 2 lệnh theo ĐÚNG thứ tự: tạo index mới TRƯỚC, bỏ constraint cũ SAU
CREATE UNIQUE INDEX CONCURRENTLY uq_users_active_email
  ON day1_lab.users (lower(email)) WHERE deleted_at IS NULL;

ALTER TABLE day1_lab.users DROP CONSTRAINT users_email_key;

-- B4. Chạy lại INSERT của B2 ── giờ thì sao?
INSERT INTO day1_lab.users (id, code, email, name, gender, age, country, province, created_at)
VALUES (2000001, '2000001', 'user23@example.com', 'Dang ky lai', 'M', 30, 'VN', 'Ha Noi', now());

-- B5. Kẻ khác đăng ký cùng email nhưng VIẾT HOA ── lọt không?
INSERT INTO day1_lab.users (id, code, email, name, gender, age, country, province, created_at)
VALUES (2000002, '2000002', 'USER23@EXAMPLE.COM', 'Mao danh', 'M', 30, 'VN', 'Ha Noi', now());

-- B6. Hai dòng cùng email: 1 đã xóa (lịch sử) + 1 đang hoạt động
SELECT id, email, deleted_at FROM day1_lab.users WHERE lower(email) = 'user23@example.com';

-- B7. Admin "khôi phục" tài khoản cũ id 23 ── được không? Vì sao đó là hành vi ĐÚNG?
UPDATE day1_lab.users SET deleted_at = NULL WHERE id = 23;

-- B8. Index được dùng khi nào? So 2 plan
EXPLAIN (COSTS OFF) SELECT * FROM day1_lab.users WHERE lower(email) = 'user1@example.com' AND deleted_at IS NULL;
EXPLAIN (COSTS OFF) SELECT * FROM day1_lab.users WHERE email = 'user1@example.com';
