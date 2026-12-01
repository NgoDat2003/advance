-- Day 1 · Block 2A — tạo sân tập riêng `day1_lab` (copy 1M orders + 1M users từ lab03_indexing).
-- Tập phá thoải mái ở đây, không đụng dữ liệu bài 3. Chạy lại file này = reset sân tập (~20 giây).
\timing on
DROP SCHEMA IF EXISTS day1_lab CASCADE;
CREATE SCHEMA day1_lab;

CREATE TABLE day1_lab.users AS SELECT * FROM lab03_indexing.users;
ALTER TABLE day1_lab.users ADD PRIMARY KEY (id);
ALTER TABLE day1_lab.users ADD CONSTRAINT users_email_key UNIQUE (email);  -- UNIQUE "ngây thơ" cho câu 24

CREATE TABLE day1_lab.orders AS SELECT * FROM lab03_indexing.orders;
ALTER TABLE day1_lab.orders ADD PRIMARY KEY (id);                          -- chỉ có PK, chưa có index created_at (câu 21)

VACUUM ANALYZE day1_lab.users;
VACUUM ANALYZE day1_lab.orders;

SELECT 'users' AS bang, count(*) FROM day1_lab.users
UNION ALL SELECT 'orders', count(*) FROM day1_lab.orders;
