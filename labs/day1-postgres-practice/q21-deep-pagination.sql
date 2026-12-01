-- Câu 21 — Deep pagination. Copy TỪNG BƯỚC vào psql, đọc dòng "Execution Time" và "Buffers".
-- Buffers = số trang 8KB Postgres phải đọc. ms thay đổi theo máy, Buffers thì không → tin Buffers.
SET search_path = day1_lab;
SET max_parallel_workers_per_gather = 0;   -- tắt chạy song song cho dễ đọc plan
\timing on

-- B1. Chưa có index: OFFSET 500000 ── dự đoán: Postgres đọc bao nhiêu dòng để trả 20 dòng?
EXPLAIN (ANALYZE, BUFFERS, COSTS OFF)
SELECT * FROM orders ORDER BY created_at DESC LIMIT 20 OFFSET 500000;

-- B2. Thêm index khớp ORDER BY (id làm "trọng tài" khi 2 đơn trùng created_at)
CREATE INDEX idx_orders_created_id ON orders (created_at DESC, id DESC);

-- B3. Chạy lại OFFSET ── có index rồi, đã hết chậm chưa? Nhìn "rows=" của Index Scan.
EXPLAIN (ANALYZE, BUFFERS, COSTS OFF)
SELECT * FROM orders ORDER BY created_at DESC, id DESC LIMIT 20 OFFSET 500000;

-- B4. Keyset: lấy "con trỏ" = dòng cuối của trang trước. \gset lưu kết quả vào biến :c và :i
SELECT created_at AS c, id AS i FROM orders ORDER BY created_at DESC, id DESC LIMIT 1 OFFSET 499999 \gset
\echo con tro = :c , :i
EXPLAIN (ANALYZE, BUFFERS, COSTS OFF)
SELECT * FROM orders
WHERE (created_at, id) < (:'c', :i)
ORDER BY created_at DESC, id DESC LIMIT 20;

-- B5. Admin bắt buộc nhảy trang số? Deferred join: OFFSET chỉ trên index (nhẹ), rồi mới lấy đủ cột 20 dòng.
EXPLAIN (ANALYZE, BUFFERS, COSTS OFF)
SELECT o.* FROM orders o
JOIN (SELECT id FROM orders ORDER BY created_at DESC, id DESC LIMIT 20 OFFSET 500000) s ON o.id = s.id;
