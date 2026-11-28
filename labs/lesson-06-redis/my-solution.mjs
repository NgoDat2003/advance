// Bài 06 · Bài tập slide 43 — BÀI LÀM CỦA ĐẠT: 2 request cùng lúc đặt ghế A34_S012C chuyến FA634, chỉ dùng Redis.
// Chạy thử:  cd labs/lesson-06-redis && node my-solution.mjs
// Tự chấm:   HW_CMD="node my-solution.mjs" bash hw-check.sh
// Phần khung (kết nối, biến môi trường, bắn 2 request) đã viết sẵn. Đạt chỉ viết thân hàm book().
import { createClient } from 'redis';
import { randomUUID } from 'node:crypto';

const URL = process.env.REDIS_URL ?? 'redis://127.0.0.1:6379'; // dùng 127.0.0.1, không dùng localhost
const TTL_MS = Number(process.env.HW_TTL_MS ?? 2000); // thẻ tự rơi sau bao lâu (ms)
const HOLD_MS = Number(process.env.HOLD_MS ?? 100); // thời gian "đang bán vé" khi giữ thẻ (ms)
const LOCK = 'l06:hw:lock:FA634:A34_S012C'; // cái móc của ghế A34
const BOOKINGS = 'l06:hw:bookings:FA634'; // sổ đặt chỗ
const LOG = 'l06:hw:log'; // nhật ký
// Script gỡ thẻ an toàn: chỉ gỡ khi thẻ trên móc vẫn là của mình (giống lua/lock-release.lua).
const RELEASE = "if redis.call('GET', KEYS[1]) == ARGV[1] then return redis.call('DEL', KEYS[1]) end return 0";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Mỗi request một kết nối riêng, giống 2 server khác nhau.
async function connect() {
  const c = createClient({ url: URL });
  c.on('error', (err) => console.error('redis error:', err.message));
  await c.connect();
  return c;
}

async function book(client, name) {
  // TODO(Đạt): viết thân hàm, khoảng 12–15 dòng.
  //
  // Luồng 3 bước:
  //   1. Tạo thẻ tên riêng (token) rồi thử treo lên móc LOCK, chỉ treo khi móc trống, thẻ tự rơi sau TTL_MS.
  //   2. Treo KHÔNG được: ghi nhật ký `REJECTED <token>` rồi return `${name}: ghế đang có người giữ`.
  //   3. Treo ĐƯỢC: sleep(HOLD_MS) giả lập đang bán, ghi sổ `A34_S012C <token>`, ghi nhật ký `BOOKED <token>`,
  //      cuối cùng gỡ thẻ bằng script RELEASE. Bước gỡ đặt trong `finally` để lỡ có lỗi giữa chừng vẫn gỡ.
  //
  // Phao cú pháp (thư viện node-redis 6.3.0):
  //   randomUUID()                                          → chuỗi ngẫu nhiên, ví dụ 'a8f3...'
  const token = randomUUID()
  //   await client.set(key, value, { condition: 'NX', expiration: { type: 'PX', value: ms } })
  const ok = await client.set(LOCK,token,{condition:'NX',expiration: { type: 'PX', value: TTL_MS } })
  //                                                         → 'OK' nếu treo được, null nếu móc đã có thẻ
  if(!ok){
    await client.rPush(LOG,`REJECTED ${token}`)
    return `${name}: ghế đang có người giữ`; 
  }
  try{
    await sleep(HOLD_MS)
    await client.rPush(BOOKINGS,`A34_S012C} ${token}`)
    await client.rPush(LOG,`BOOKED ${token}`)
    return `${name}: đã đặt đc ghế`
  }finally{
    await client.eval(RELEASE,{keys:[LOCK],arguments:[token]})
  }
  //   await client.rPush(key, 'chuỗi')                      → thêm vào cuối list (sổ / nhật ký)
  //   await client.eval(SCRIPT, { keys: [key], arguments: [token] })   → chạy Lua, trả 1 hoặc 0
  //   try { ... } finally { ... }                           → khối finally luôn chạy, kể cả khi có lỗi
}

const [a, b] = await Promise.all([connect(), connect()]);
try {
  const results = await Promise.all([book(a, 'request 1'), book(b, 'request 2')]);
  for (const r of results) console.log(r);
} finally {
  await Promise.all([a.close(), b.close()]);
}
