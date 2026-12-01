-- Câu 23 — Migration không downtime trên orders (1M dòng). Cần 3 cửa sổ psql: A, B, C.
-- Mở mỗi cửa sổ: docker exec -it quan_ly_hop_dong-postgres-1 psql -U postgres -d advance_be_lab
-- rồi gõ:  SET search_path = day1_lab;  \timing on

-- ═════ PHẦN 1 — Cái bẫy "xếp hàng khóa" (lý do bắt buộc có lock_timeout) ═════
-- [A] giả làm 1 request/báo cáo đang chạy dở trong transaction:
BEGIN;
SELECT count(*) FROM orders WHERE id = 1;
--      (ĐỂ YÊN, chưa COMMIT)
-- [B] migration thêm cột — lệnh nhanh 3ms bình thường:
ALTER TABLE orders ADD COLUMN note text;
--      → treo. Vì sao?
-- [C] 1 request đọc bình thường theo khóa chính:
SELECT id, status FROM orders WHERE id = 2;
--      → cũng treo!! Dù chẳng liên quan gì tới A.
-- [A] gõ COMMIT;  → B chạy xong, C chạy xong ngay sau.
-- Soi ai chặn ai: chạy câu dưới ở cửa sổ A TRƯỚC khi COMMIT (A vẫn SELECT được trong transaction của nó):
SELECT pid, wait_event_type, left(query, 45) AS query, pg_blocking_pids(pid) AS bi_chan_boi
FROM pg_stat_activity WHERE datname = 'advance_be_lab' AND query ILIKE '%orders%' AND pid <> pg_backend_pid();

-- Làm lại với phanh: [A] BEGIN; SELECT count(*) FROM orders WHERE id = 1;
-- [B]:
SET lock_timeout = '3s';
ALTER TABLE orders DROP COLUMN note;
--      → sau 3s: ERROR canceling statement due to lock timeout. C chỉ bị chặn tối đa 3s rồi chạy tiếp.
-- [A] COMMIT;   [B] chạy lại lệnh DROP COLUMN → xong ngay.

-- ═════ PHẦN 2 — Lệnh nào nhanh, lệnh nào viết lại cả bảng (1 cửa sổ là đủ) ═════
ALTER TABLE orders ADD COLUMN note text;                            -- nullable: chỉ sửa metadata
ALTER TABLE orders ADD COLUMN channel text NOT NULL DEFAULT 'web';   -- default HẰNG SỐ: PG11+ cũng chỉ sửa metadata
SELECT pg_relation_filenode('orders') AS truoc \gset
ALTER TABLE orders ADD COLUMN trace_id uuid DEFAULT gen_random_uuid(); -- default THAY ĐỔI theo dòng → ghi lại cả bảng
SELECT pg_relation_filenode('orders') AS sau, :truoc AS truoc;          -- filenode đổi = file bảng mới tinh
ALTER TABLE orders DROP COLUMN trace_id, DROP COLUMN note, DROP COLUMN channel;

-- Index: thường vs CONCURRENTLY (CONCURRENTLY không được nằm trong BEGIN...COMMIT)
CREATE INDEX CONCURRENTLY idx_orders_user ON orders (user_id);

-- ═════ PHẦN 3 — Đổi tên cột total → total_amount kiểu Expand-and-Contract ═════
-- Pha 1 Expand: thêm cột mới nullable (tức thì)
ALTER TABLE orders ADD COLUMN total_amount numeric(12,2);
-- Pha 2 Dual-write: thực tế do code app ghi cả 2 cột; ở lab dùng trigger để giả lập app bản mới
CREATE OR REPLACE FUNCTION day1_lab.sync_total() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  NEW.total_amount := COALESCE(NEW.total_amount, NEW.total);
  NEW.total        := COALESCE(NEW.total, NEW.total_amount);
  RETURN NEW;
END $$;
CREATE TRIGGER trg_sync_total BEFORE INSERT OR UPDATE ON orders FOR EACH ROW EXECUTE FUNCTION day1_lab.sync_total();
-- Backfill theo lô 5000 dòng, COMMIT mỗi lô → mỗi lô chỉ khóa 5000 dòng trong vài chục ms
DO $$
DECLARE lo bigint := 0; maxid bigint; n int := 0;
BEGIN
  SELECT max(id) INTO maxid FROM day1_lab.orders;
  WHILE lo <= maxid LOOP
    UPDATE day1_lab.orders SET total_amount = total
     WHERE id > lo AND id <= lo + 5000 AND total_amount IS NULL;
    lo := lo + 5000; n := n + 1;
    COMMIT;
  END LOOP;
  RAISE NOTICE 'backfill xong % lo', n;
END $$;
-- NOT NULL không khóa lâu: NOT VALID (tức thì) → VALIDATE (quét nền, không chặn ghi) → SET NOT NULL (bỏ qua quét nhờ CHECK đã validate)
ALTER TABLE orders ADD CONSTRAINT chk_total_amount_nn CHECK (total_amount IS NOT NULL) NOT VALID;
ALTER TABLE orders VALIDATE CONSTRAINT chk_total_amount_nn;
ALTER TABLE orders ALTER COLUMN total_amount SET NOT NULL;
ALTER TABLE orders DROP CONSTRAINT chk_total_amount_nn;
-- Pha 3 Switch: deploy code chỉ dùng total_amount. Pha 4 Contract: khi không còn pod bản cũ:
SET lock_timeout = '3s';
DROP TRIGGER trg_sync_total ON orders;
ALTER TABLE orders DROP COLUMN total;
\d orders
