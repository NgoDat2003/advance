-- Câu 21 — bản cho DBX (GUI). Connection: ADVANCE_BE_LAB.
-- Khác bản psql: DBX không hiểu lệnh \timing, \gset → tên bảng ghi đủ schema (day1_lab.orders),
-- thời gian xem ở dòng "Execution Time" cuối kết quả EXPLAIN.
-- Cách chạy: bôi đen ĐÚNG 1 khối lệnh → Ctrl+Enter (hoặc nút Run selection).

-- B1. Chưa có index: OFFSET 500000 ── đoán trước: đọc bao nhiêu dòng để trả 20 dòng?
EXPLAIN (ANALYZE, BUFFERS, COSTS OFF)
SELECT * FROM day1_lab.orders ORDER BY created_at DESC LIMIT 20 OFFSET 500000;

-- B2. Thêm index khớp ORDER BY (id làm "trọng tài" khi trùng created_at)
CREATE INDEX idx_orders_created_id ON day1_lab.orders (created_at DESC, id DESC);

-- B3. OFFSET lại ── nhìn rows= của dòng Index Scan
EXPLAIN (ANALYZE, BUFFERS, COSTS OFF)
SELECT * FROM day1_lab.orders ORDER BY created_at DESC, id DESC LIMIT 20 OFFSET 500000;

-- B4a. Lấy "con trỏ" = dòng cuối trang trước (ngoài đời API trả cái này cho client kèm trang trước)
SELECT created_at, id FROM day1_lab.orders ORDER BY created_at DESC, id DESC LIMIT 1 OFFSET 499999;
-- → copy 2 giá trị vừa ra, dán vào chỗ <created_at> và <id> ở B4b

-- B4b. Keyset
EXPLAIN (ANALYZE, BUFFERS, COSTS OFF)
SELECT * FROM day1_lab.orders
WHERE (created_at, id) < ('<created_at>', <id>)
ORDER BY created_at DESC, id DESC LIMIT 20;

-- B5. Deferred join (khi admin bắt buộc nhảy trang số)
EXPLAIN (ANALYZE, BUFFERS, COSTS OFF)
SELECT o.* FROM day1_lab.orders o
JOIN (SELECT id FROM day1_lab.orders ORDER BY created_at DESC, id DESC LIMIT 20 OFFSET 500000) s ON o.id = s.id;
