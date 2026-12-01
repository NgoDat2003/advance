// Câu 22 — N+1 query: cùng 1 API "100 đơn mới nhất kèm tên khách", 3 cách viết, đếm số query thật.
// Đếm query giống Prisma $on('query'): bọc client.query, mỗi lần gọi là +1.
import pg from 'pg';

if (!process.env.PG_URL) { console.error('Thiếu PG_URL (xem các bài trước).'); process.exit(1); }
const client = new pg.Client({ connectionString: process.env.PG_URL });
await client.connect();
await client.query('SET search_path = day1_lab');

let queryCount = 0;
const q = (sql, params) => { queryCount++; return client.query(sql, params); };
const LIMIT = 100;

// Cách 1 — N+1: code "tự nhiên" kiểu ORM lazy-load: lấy đơn, rồi lặp từng đơn đi lấy user.
async function nPlusOne() {
  const { rows: orders } = await q('SELECT id, user_id FROM orders ORDER BY id DESC LIMIT $1', [LIMIT]);
  for (const o of orders) {
    const { rows } = await q('SELECT name FROM users WHERE id = $1', [o.user_id]); // ← 1 query cho MỖI đơn
    o.userName = rows[0]?.name;
  }
  return orders;
}

// Cách 2 — gom ID (kiểu Prisma include / DataLoader): 1 query đơn + 1 query users WHERE id = ANY(...).
async function batchIn() {
  const { rows: orders } = await q('SELECT id, user_id FROM orders ORDER BY id DESC LIMIT $1', [LIMIT]);
  const ids = [...new Set(orders.map((o) => o.user_id))];
  const { rows: users } = await q('SELECT id, name FROM users WHERE id = ANY($1)', [ids]);
  const byId = new Map(users.map((u) => [String(u.id), u.name]));
  for (const o of orders) o.userName = byId.get(String(o.user_id));
  return orders;
}

// Cách 3 — 1 câu JOIN (kiểu relationLoadStrategy: 'join').
async function join() {
  const { rows } = await q(
    `SELECT o.id, o.user_id, u.name AS "userName"
       FROM orders o JOIN users u ON u.id = o.user_id
      ORDER BY o.id DESC LIMIT $1`, [LIMIT]);
  return rows;
}

const RTT_MS = 2; // giả định: DB nằm máy khác trong cùng datacenter, mỗi round-trip ~2 ms
const results = [];
for (const [name, fn] of [['1. N+1 (lặp từng đơn)', nPlusOne], ['2. Gom IN (DataLoader)', batchIn], ['3. JOIN 1 câu', join]]) {
  await fn(); // chạy 1 lần làm ấm cache, không tính
  queryCount = 0;
  const t0 = performance.now();
  const rows = await fn();
  const ms = performance.now() - t0;
  results.push({ 'Cách viết': name, 'Số dòng': rows.length, 'Số query': queryCount,
    'ms đo được (DB cùng máy)': ms.toFixed(1),
    [`ms ước tính nếu RTT ${RTT_MS}ms`]: (ms + queryCount * RTT_MS).toFixed(0) });
}
console.table(results);
console.log(`Cột cuối = ms đo được + (số query × ${RTT_MS} ms mạng). Đó là phép tính, không phải đo.`);
await client.end();
