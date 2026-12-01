// Câu 26 — Cạn connection. Thu nhỏ bài toán để chạy trên laptop:
//   "DB chỉ cho 10 kết nối" = role day1_app CONNECTION LIMIT 10 (thay cho max_connections thật, không làm phiền app khác).
// 3 kịch bản: (A) 20 "pod" mỗi pod tự mở kết nối riêng  (B) dùng Pool nhỏ  (C) Pool nhỏ + query chậm → timeout lấy connection.
import pg from 'pg';

if (!process.env.PG_URL) { console.error('Thiếu PG_URL (xem các bài trước).'); process.exit(1); }
const LIMIT = 10;

// Chuẩn bị role giới hạn kết nối bằng tài khoản postgres.
const admin = new pg.Client({ connectionString: process.env.PG_URL });
await admin.connect();
await admin.query(`DO $$ BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'day1_app') THEN
    CREATE ROLE day1_app LOGIN PASSWORD 'day1_lab_only';
  END IF; END $$`);
await admin.query(`ALTER ROLE day1_app CONNECTION LIMIT ${LIMIT}`);
const appUrl = new URL(process.env.PG_URL);
appUrl.username = 'day1_app';
appUrl.password = 'day1_lab_only';
const APP_URL = appUrl.toString();

const countAppConns = async () =>
  (await admin.query(`SELECT count(*)::int n FROM pg_stat_activity WHERE usename = 'day1_app'`)).rows[0].n;
const shortErr = (e) => e.message.split('\n')[0];

// (A) Không pool: 20 pod, mỗi pod mở 1 kết nối riêng và giữ.
console.log(`\n=== (A) 20 pod, mỗi pod tự mở 1 kết nối — DB chỉ cho ${LIMIT} ===`);
const clients = Array.from({ length: 20 }, () => new pg.Client({ connectionString: APP_URL }));
const outcomes = await Promise.allSettled(clients.map((c) => c.connect()));
const failed = outcomes.filter((o) => o.status === 'rejected');
console.log(`Kết nối thành công: ${outcomes.length - failed.length} | Thất bại: ${failed.length}`);
if (failed[0]) console.log(`Lỗi mẫu: "${shortErr(failed[0].reason)}"`);
await Promise.allSettled(clients.map((c) => c.end()));

// Chạy 50 request đồng thời qua 1 pool; mỗi request là 1 query tốn `sleepSec` giây.
async function burst({ max, sleepSec, timeoutMs }) {
  const pool = new pg.Pool({ connectionString: APP_URL, max, connectionTimeoutMillis: timeoutMs });
  let peak = 0;
  const watcher = setInterval(async () => { peak = Math.max(peak, await countAppConns()); }, 50);
  const t0 = performance.now();
  const res = await Promise.allSettled(Array.from({ length: 50 }, () => pool.query('SELECT pg_sleep($1)', [sleepSec])));
  const ms = performance.now() - t0;
  clearInterval(watcher);
  await pool.end();
  const errs = res.filter((r) => r.status === 'rejected');
  return { ok: 50 - errs.length, fail: errs.length, ms: Math.round(ms), peak, sample: errs[0] && shortErr(errs[0].reason) };
}

console.log('\n=== (B) Pool max=5, 50 request đồng thời, query nhanh 50ms ===');
const b = await burst({ max: 5, sleepSec: 0.05, timeoutMs: 2000 });
console.log(`OK ${b.ok} | Lỗi ${b.fail} | Tổng ${b.ms} ms | Kết nối thật lúc đỉnh: ${b.peak}`);

console.log('\n=== (C) Cùng pool, nhưng query chậm 500ms + timeout chờ connection 1000ms ===');
const c = await burst({ max: 5, sleepSec: 0.5, timeoutMs: 1000 });
console.log(`OK ${c.ok} | Lỗi ${c.fail} | Tổng ${c.ms} ms | Kết nối thật lúc đỉnh: ${c.peak}`);
if (c.sample) console.log(`Lỗi mẫu: "${c.sample}"  ← bản pg của "Timeout acquiring connection from pool"`);

console.log(`\nCông thức chia ngân sách: connection_limit mỗi pod = floor(ngân sách / số pod tối đa) → ví dụ floor(100 / 20) = ${Math.floor(100 / 20)}`);
await admin.end();
