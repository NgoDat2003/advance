# Node.js — Câu hỏi phỏng vấn (50 câu)

Cách dùng: che phần **Ý trả lời**, tự nói thành tiếng 30–60 giây, rồi mở ra so; luyện thêm câu **Hỏi xoáy tiếp** vì interviewer gần như luôn hỏi tiếp. Nội dung đúng cho Node.js v22/v24 LTS.

| Level | Câu | Trọng tâm |
| :--- | :--- | :--- |
| [Junior (20)](#junior-20) | 1–20 | Khái niệm nền: event-driven, non-blocking, callback/Promise/async, module, npm, Buffer, EventEmitter |
| [Middle (20)](#middle-20) | 21–40 | Cơ chế & thực chiến: event loop phases, microtask, thread pool, stream/backpressure, error handling, process/cluster/worker |
| [Senior (10)](#senior-10) | 41–50 | Trade-off: chặn event loop, memory leak, GC, scaling, profiling, observability, pool DB, resilience |

Ký hiệu nguồn: **VI** = `fullstack-interviews/backend/nodejs/README.md` (tiếng Việt), **EN** = `nodejs-basics/README.md`. Link có `#L<dòng>` để mở đúng vị trí trong VS Code.

---

## Junior (20)

### 1. Node.js là gì? Phù hợp và không phù hợp với loại ứng dụng nào?
`Junior` · nguồn: [VI › Node.js là gì](../sources/fullstack-interviews/backend/nodejs/README.md#L5) · [EN › What kind of web application should never be built by using Node.js?](../sources/nodejs-basics/README.md#L9830)

**Ý trả lời:**
- Node.js là **runtime** chạy JavaScript phía server, dựa trên engine **V8** và thư viện **libuv** — không phải framework hay ngôn ngữ.
- Mô hình **event-driven, non-blocking I/O**: một luồng JS xử lý được rất nhiều kết nối đồng thời vì không ngồi chờ I/O.
- Hợp với ứng dụng **I/O-bound**: REST/GraphQL API, realtime (WebSocket, chat), BFF/API gateway, streaming, CLI tool.
- Không hợp với tác vụ **CPU-bound** nặng (xử lý ảnh/video, ML, tính toán lớn) chạy trên main thread — trừ khi tách sang `worker_threads` hoặc service khác.

**Hỏi xoáy tiếp:** Node có phải là framework không, khác gì Express/NestJS? → Không, Node là runtime; Express/NestJS là framework chạy trên Node, bổ sung routing, DI, middleware.

### 2. Vì sao nói Node.js là "đơn luồng"? Có thật chỉ có 1 thread không?
`Junior` · nguồn: [VI › 9. Tại sao Node.js lại là đơn luồng?](../sources/fullstack-interviews/backend/nodejs/README.md#L158) · [EN › Is Node.js entirely based on a single-thread?](../sources/nodejs-basics/README.md#L3993)

**Ý trả lời:**
- "Đơn luồng" nghĩa là **code JavaScript của bạn** chạy trên một main thread duy nhất (một call stack, một event loop).
- Bên dưới vẫn có nhiều thread: **libuv thread pool** (mặc định 4) cho fs, dns.lookup, crypto, zlib; các thread của V8 cho GC/compile.
- Lợi ích: không cần lock/mutex cho state JS, tránh race condition kiểu đa luồng; chi phí: một tác vụ CPU nặng sẽ chặn mọi request khác.

**Hỏi xoáy tiếp:** Vậy chạy code JS song song thật sự bằng cách nào? → Dùng `worker_threads` (nhiều V8 isolate trong 1 process) hoặc `cluster`/nhiều process.

### 3. V8 và libuv đóng vai trò gì trong Node.js?
`Junior` · nguồn: [VI › 27. Tại sao Nodejs lại dùng V8 Engine?](../sources/fullstack-interviews/backend/nodejs/README.md#L453) · [EN › Why is LIBUV needed in Node JS?](../sources/nodejs-basics/README.md#L412)

**Ý trả lời:**
- **V8** (engine của Chrome, viết bằng C++): parse, compile JIT JavaScript ra mã máy, quản lý heap và garbage collection.
- **libuv** (C): cung cấp **event loop**, I/O bất đồng bộ đa nền tảng (epoll/kqueue/IOCP), thread pool, timer, signal.
- Node là lớp "keo": các binding C++ nối V8 với libuv, cộng thêm thư viện chuẩn (`fs`, `http`, `stream`...).

**Hỏi xoáy tiếp:** JIT là gì? → V8 thông dịch trước (Ignition), code chạy nóng thì được tối ưu sang mã máy (TurboFan/Maglev); nếu kiểu dữ liệu đổi bất thường sẽ bị "deopt".

### 4. Blocking và non-blocking khác nhau thế nào? Async và non-blocking có giống nhau không?
`Junior` · nguồn: [VI › 13. Sự khác biệt giữa bất đồng bộ và non-blocking?](../sources/fullstack-interviews/backend/nodejs/README.md#L216) · [EN › What is the difference between Asynchronous and Non-blocking?](../sources/nodejs-basics/README.md#L6107)

**Ý trả lời:**
- **Blocking**: lời gọi giữ main thread cho tới khi xong (vd `fs.readFileSync`), mọi request khác phải chờ.
- **Non-blocking**: lời gọi trả về ngay, kết quả báo lại sau qua callback/Promise.
- **Async** nói về *mô hình lập trình* (kết quả đến sau), **non-blocking** nói về *hành vi I/O* (không giữ thread). Trong Node chúng thường đi cùng nhau nhưng không đồng nghĩa.
- Quy tắc: không dùng API `*Sync` trong đường xử lý request; chỉ dùng lúc khởi động/CLI.

**Hỏi xoáy tiếp:** `async function` có chứa vòng lặp tính toán 2 giây có non-blocking không? → Không, `async` không biến code CPU thành non-blocking; vòng lặp vẫn chặn event loop.

### 5. Callback là gì? "Error-first callback" là gì?
`Junior` · nguồn: [EN › What is an error-first callback?](../sources/nodejs-basics/README.md#L2583) · [VI › 1. First class function là gì?](../sources/fullstack-interviews/backend/nodejs/README.md#L87)

**Ý trả lời:**
- Callback là hàm được truyền vào hàm khác để gọi lại khi việc xong — khả thi vì function trong JS là **first-class** (gán biến, truyền tham số, trả về).
- Quy ước Node: tham số đầu là `err` (null nếu thành công), sau đó mới là dữ liệu: `(err, data) => {}`.
- Luôn kiểm tra `err` trước và `return` sớm; không được gọi callback hai lần.

```js
fs.readFile('a.txt', 'utf8', (err, data) => {
  if (err) return console.error(err);
  console.log(data);
});
```

**Hỏi xoáy tiếp:** Biến API callback cũ thành Promise thế nào? → `util.promisify(fn)`, hoặc dùng sẵn bản Promise như `node:fs/promises`.

### 6. Callback hell là gì? Cách tránh?
`Junior` · nguồn: [VI › 16. Callback hell là gì?](../sources/fullstack-interviews/backend/nodejs/README.md#L257) · [EN › What is callback hell in Node.js?](../sources/nodejs-basics/README.md#L2632)

**Ý trả lời:**
- Lồng nhiều callback tuần tự tạo "kim tự tháp" khó đọc, xử lý lỗi lặp lại ở mỗi tầng, khó test.
- Cách tránh: chuyển sang **Promise** + **async/await**, tách hàm nhỏ có tên, dùng `Promise.all` cho việc độc lập.
- Với luồng sự kiện liên tục thì dùng **EventEmitter** hoặc **stream** thay vì callback lồng nhau.

**Hỏi xoáy tiếp:** async/await có làm code chạy tuần tự chậm hơn không? → Có nếu `await` lần lượt các việc độc lập; nên khởi chạy song song rồi `await Promise.all([...])`.

### 7. Promise là gì? Ưu điểm so với callback?
`Junior` · nguồn: [VI › 7. Ưu điểm của promise so với callback?](../sources/fullstack-interviews/backend/nodejs/README.md#L150) · [EN › What are Promises in Node.js?](../sources/nodejs-basics/README.md#L5882)

**Ý trả lời:**
- Promise là đối tượng đại diện cho kết quả tương lai, có 3 trạng thái: `pending` → `fulfilled` hoặc `rejected` (chỉ chốt một lần).
- Ưu điểm: chain `.then()` phẳng, gom lỗi một chỗ bằng `.catch()`, kết hợp dễ (`Promise.all`...), là nền cho `async/await`.
- Tránh lỗi gọi callback 2 lần vì Promise chỉ resolve/reject một lần.

**Hỏi xoáy tiếp:** Promise bị reject mà không ai `catch` thì sao? → Node ≥15 mặc định coi là lỗi nghiêm trọng (`unhandledRejection`) và **crash process**.

### 8. async/await hoạt động thế nào? Xử lý lỗi ra sao?
`Junior` · nguồn: [VI › 21. Sử dụng async await trong Node.js?](../sources/fullstack-interviews/backend/nodejs/README.md#L380) · [EN › What is difference between promises and async-await in Node.js?](../sources/nodejs-basics/README.md#L6364)

**Ý trả lời:**
- `async function` luôn trả về Promise; `await` tạm dừng hàm đó (không chặn thread) cho đến khi Promise chốt.
- Là cú pháp đẹp trên Promise — code đọc như đồng bộ.
- Lỗi xử lý bằng `try/catch`; quên `await` thì lỗi lọt khỏi `try/catch`.
- ESM hỗ trợ **top-level await** (không cần bọc trong hàm async).

**Hỏi xoáy tiếp:** `return promise` và `return await promise` trong `try` khác gì? → `return await` cho phép `catch` trong hàm bắt được lỗi; `return promise` thì lỗi văng ra ngoài hàm.

### 9. Phân biệt `Promise.all`, `allSettled`, `race`, `any`?
`Junior` · nguồn: [EN › What is the difference between Promise.all, Promise.allSettled, Promise.race, and Promise.any?](../sources/nodejs-basics/README.md#L5920)

**Ý trả lời:**
- `all`: chờ tất cả thành công; **một cái reject là reject ngay** (fail-fast).
- `allSettled`: chờ tất cả xong, trả mảng `{status, value|reason}` — dùng khi muốn biết từng kết quả.
- `race`: chốt theo promise **đầu tiên chốt** (thành công hay lỗi) — hay dùng làm timeout.
- `any`: lấy promise **thành công đầu tiên**; tất cả lỗi thì ném `AggregateError`.

**Hỏi xoáy tiếp:** `Promise.all` reject rồi thì các promise còn lại có bị hủy không? → Không, chúng vẫn chạy; muốn hủy thật phải truyền `AbortSignal` vào từng tác vụ.

### 10. CommonJS và ES Modules khác nhau thế nào?
`Junior` · nguồn: [EN › What is the difference between CommonJS and ES Modules in Node.js?](../sources/nodejs-basics/README.md#L1759) · [VI › 14. Ý nghĩa của module.exports?](../sources/fullstack-interviews/backend/nodejs/README.md#L227)

**Ý trả lời:**
- **CJS**: `require()` / `module.exports`, nạp **đồng bộ**, lúc runtime; có sẵn `__dirname`, `__filename`.
- **ESM**: `import` / `export`, phân tích **tĩnh** (hỗ trợ tree-shaking), nạp bất đồng bộ, hỗ trợ top-level await; là chuẩn của JS.
- Bật ESM bằng `"type": "module"` trong package.json hoặc đuôi `.mjs`; trong ESM dùng `import.meta.dirname` / `import.meta.filename` (Node ≥20.11).
- Tương thích: ESM import được CJS; từ Node 22.12/20.19 CJS cũng `require()` được ESM (nếu ESM đó không có top-level await).

**Hỏi xoáy tiếp:** `exports.x = 1` và `module.exports = {...}` khác gì? → `exports` chỉ là tham chiếu tới `module.exports`; gán lại `exports = {...}` sẽ mất liên kết, không export được gì.

### 11. npm, `package.json`, `package-lock.json`, `npx` dùng để làm gì?
`Junior` · nguồn: [VI › 3. Quản lý package trong ứng dụng Node.js?](../sources/fullstack-interviews/backend/nodejs/README.md#L120) · [EN › What is package-lock.json and why is it important?](../sources/nodejs-basics/README.md#L672) · [EN › What is the difference between npm and npx?](../sources/nodejs-basics/README.md#L594)

**Ý trả lời:**
- `package.json`: metadata, `scripts`, `dependencies` (chạy production) và `devDependencies` (build/test), `engines`, `type`.
- `package-lock.json`: khóa **chính xác** version cả cây phụ thuộc → build lặp lại được; phải commit.
- CI dùng `npm ci` (cài đúng theo lockfile, xóa `node_modules` cũ) thay vì `npm install`.
- `npx` chạy binary của package (local hoặc tải tạm) mà không cần cài global.

**Hỏi xoáy tiếp:** pnpm khác npm ở đâu? → pnpm lưu package một lần trong content-addressable store rồi link vào, tiết kiệm đĩa và chặn truy cập dependency không khai báo (phantom deps).

### 12. Semantic versioning: `^1.2.3` và `~1.2.3` nghĩa là gì?
`Junior` · nguồn: [EN › What is semantic versioning in Node.js?](../sources/nodejs-basics/README.md#L718)

**Ý trả lời:**
- SemVer = `MAJOR.MINOR.PATCH`: MAJOR phá vỡ tương thích, MINOR thêm tính năng tương thích, PATCH sửa lỗi.
- `^1.2.3` cho phép `>=1.2.3 <2.0.0`; `~1.2.3` cho phép `>=1.2.3 <1.3.0`.
- Ngoại lệ: `^0.2.3` chỉ cho `<0.3.0` vì bản 0.x coi MINOR là breaking.

**Hỏi xoáy tiếp:** Đã có `^` thì sao build vẫn ổn định? → Nhờ lockfile cố định version đã resolve; `^` chỉ có tác dụng khi cập nhật lockfile.

### 13. Biến môi trường và `NODE_ENV` dùng thế nào? Có cần package `dotenv` không?
`Junior` · nguồn: [EN › What are environment variables in Node.js and how to use them?](../sources/nodejs-basics/README.md#L775) · [EN › What is the purpose of NODE_ENV in Node.js?](../sources/nodejs-basics/README.md#L867)

**Ý trả lời:**
- Đọc qua `process.env.X` (luôn là **string** hoặc `undefined` → phải tự parse số/boolean).
- Có sẵn `node --env-file=.env app.js` (từ Node 20.6) và `process.loadEnvFile()` (từ 20.12) → nhiều dự án không cần `dotenv` nữa.
- `NODE_ENV=production` làm nhiều thư viện (Express...) bật cache, tắt debug; không nên dùng nó thay cho cấu hình riêng từng môi trường.
- Không commit `.env`; commit `.env.example`; validate config lúc khởi động (zod/joi) để fail sớm.

**Hỏi xoáy tiếp:** Secrets production lưu ở đâu? → Secret manager (Vault, AWS Secrets Manager, K8s Secret) inject thành env lúc deploy, không nằm trong repo hay image.

### 14. Các global object quan trọng trong Node.js?
`Junior` · nguồn: [EN › What are the global objects of Node.js?](../sources/nodejs-basics/README.md#L332)

**Ý trả lời:**
- `globalThis` (tương đương `global`), `process` (env, argv, exit, memoryUsage), `console`, `Buffer`.
- Timer: `setTimeout`, `setInterval`, `setImmediate`, `queueMicrotask`.
- API chuẩn web có sẵn: `fetch`, `URL`, `AbortController`, `TextEncoder`, `structuredClone`, `crypto.randomUUID()`.
- `require`, `module`, `__dirname` thực chất là biến cục bộ của wrapper module CJS, không phải global — trong ESM không có.

**Hỏi xoáy tiếp:** Vì sao không có `window`/`document`? → Node không có DOM; `globalThis` là cách viết thống nhất cho cả browser và Node.

### 15. Kể tên các core module hay dùng. Tiền tố `node:` để làm gì?
`Junior` · nguồn: [EN › What are the core modules of Node.js?](../sources/nodejs-basics/README.md#L248)

**Ý trả lời:**
- `fs`, `path`, `http`/`https`, `events`, `stream`, `crypto`, `os`, `url`, `util`, `child_process`, `worker_threads`, `zlib`, `timers/promises`.
- Viết `import fs from 'node:fs'` để chắc chắn lấy module built-in, không bị package npm trùng tên che mất; một số module mới chỉ có dạng `node:` (vd `node:test`, `node:sqlite`).
- Nhiều module có bản Promise: `node:fs/promises`, `node:stream/promises`, `node:timers/promises`.

**Hỏi xoáy tiếp:** Sao phải dùng `path.join` thay vì nối chuỗi? → Xử lý đúng dấu phân cách theo OS (Windows `\`) và chuẩn hóa `..`, `.`.

### 16. EventEmitter là gì? Dùng khi nào?
`Junior` · nguồn: [VI › 30. Even Emitter trong Nodejs là gì?](../sources/fullstack-interviews/backend/nodejs/README.md#L493) · [EN › What is EventEmitter in Node.js?](../sources/nodejs-basics/README.md#L1954)

**Ý trả lời:**
- Class trong `node:events` hiện thực pattern **observer/pub-sub** trong 1 process: `on`, `once`, `emit`, `off`.
- Nhiều core API kế thừa nó: `http.Server`, stream, `process`.
- `emit` gọi listener **đồng bộ** theo thứ tự đăng ký — không phải async.
- Sự kiện `'error'` không có listener sẽ bị ném ra và làm crash process.

**Hỏi xoáy tiếp:** Cảnh báo `MaxListenersExceededWarning` nói gì? → Đã gắn >10 listener cho 1 event — thường là dấu hiệu leak do `on()` lặp lại mà không `off()`.

### 17. Buffer là gì? Khác string thế nào?
`Junior` · nguồn: [VI › 23. Buffers trong node.js?](../sources/fullstack-interviews/backend/nodejs/README.md#L418) · [EN › How to work with Buffers in Node.js?](../sources/nodejs-basics/README.md#L1627)

**Ý trả lời:**
- Buffer là vùng **byte thô** kích thước cố định (lớp con của `Uint8Array`), dùng cho file, socket, dữ liệu nhị phân.
- String là văn bản đã mã hóa; chuyển đổi bằng `Buffer.from(str, 'utf8')` và `buf.toString('base64')`.
- `Buffer.alloc(n)` khởi tạo bằng 0 (an toàn); `Buffer.allocUnsafe(n)` nhanh hơn nhưng có thể chứa dữ liệu cũ trong bộ nhớ.

**Hỏi xoáy tiếp:** Nối nhiều chunk UTF-8 bằng `chunk.toString()` từng mảnh có lỗi gì? → Ký tự nhiều byte (tiếng Việt) bị cắt đôi giữa 2 chunk thành ký tự lỗi; nên `Buffer.concat` rồi decode, hoặc `setEncoding('utf8')`.

### 18. Đọc/ghi file trong Node: sync, callback hay promise?
`Junior` · nguồn: [EN › How Node.js read the content of a file?](../sources/nodejs-basics/README.md#L2905) · [EN › How to write a file in Node.js?](../sources/nodejs-basics/README.md#L2997)

**Ý trả lời:**
- Ba kiểu: `fs.readFileSync` (blocking), `fs.readFile(cb)`, `fs/promises.readFile` (dùng với `await`) — trong server ưu tiên bản promise.
- `readFile` nạp **toàn bộ file vào RAM** — file lớn thì dùng `fs.createReadStream`.
- Sync chấp nhận được khi đọc config lúc khởi động hoặc trong script CLI.
- Kiểm tra tồn tại: đừng `exists` rồi mới mở (race condition); cứ mở và bắt lỗi `ENOENT`.

**Hỏi xoáy tiếp:** fs bất đồng bộ chạy ở đâu? → Trên **libuv thread pool**, vì phần lớn OS không có async file I/O tốt như với socket.

### 19. Middleware là gì? `next()` hoạt động ra sao?
`Junior` · nguồn: [VI › 24. Middleware là gì?](../sources/fullstack-interviews/backend/nodejs/README.md#L424) · [EN › Explain the use of next in Node.js?](../sources/nodejs-basics/README.md#L4993)

**Ý trả lời:**
- Middleware là hàm `(req, res, next)` chạy theo chuỗi giữa lúc nhận request và trả response: log, parse body, auth, CORS, rate limit.
- Gọi `next()` để chuyển sang middleware kế tiếp; `next(err)` nhảy thẳng tới error middleware `(err, req, res, next)`.
- Thứ tự đăng ký quyết định thứ tự chạy; không gọi `next()` cũng không trả response thì request bị treo.
- NestJS tách nhỏ hơn: Middleware → Guard → Interceptor → Pipe → Controller → Exception Filter.

**Hỏi xoáy tiếp:** Trong NestJS check quyền nên đặt ở Middleware hay Guard? → Guard, vì nó biết handler/metadata (`@Roles`) đang được gọi; middleware thì không.

### 20. Node.js hiện đại có sẵn những công cụ gì mà trước đây phải cài package?
`Junior` · nguồn: bổ sung · liên quan [VI › 12. REPL là gì?](../sources/fullstack-interviews/backend/nodejs/README.md#L204)

**Ý trả lời:**
- `fetch`/`Request`/`Response` built-in (dựa trên undici) — không bắt buộc cài `node-fetch`/axios.
- `node --watch app.js` tự restart khi sửa file — thay `nodemon` cho trường hợp đơn giản.
- `node:test` + `node:assert` — test runner có sẵn (mock, coverage, watch); `--env-file` thay `dotenv`.
- Chạy trực tiếp `.ts` nhờ **type stripping** (mặc định từ Node 22.18/23.6, chỉ hỗ trợ cú pháp TS "xóa được", không kiểm tra type); REPL (`node`) để thử nhanh.

**Hỏi xoáy tiếp:** Có type stripping rồi thì còn cần `tsc` không? → Có, để **type-check** trong CI và để dùng tính năng TS cần biến đổi code (enum, decorator của NestJS...).

---

## Middle (20)

### 21. Event loop có những phase nào? Mô tả một vòng lặp.
`Middle` · nguồn: [VI › 17. Event-Loop trong Node.js là gì?](../sources/fullstack-interviews/backend/nodejs/README.md#L282) · [EN › What are the phases of the Node.js Event Loop?](../sources/nodejs-basics/README.md#L2338)

**Ý trả lời:**
- **timers**: chạy callback `setTimeout`/`setInterval` đã hết hạn.
- **pending callbacks**: một số callback I/O bị hoãn (vd lỗi TCP).
- **poll**: lấy sự kiện I/O mới và chạy callback của chúng; nếu rỗng thì chờ I/O ở đây (có giới hạn theo timer gần nhất).
- **check**: chạy `setImmediate`; **close callbacks**: `socket.on('close')`...
- Sau **mỗi callback**, Node xả hết queue `process.nextTick` rồi tới queue Promise (microtask) trước khi đi tiếp.

**Hỏi xoáy tiếp:** Khi nào process Node tự thoát? → Khi event loop không còn handle/request nào "ref" (timer, socket, server đang listen); `timer.unref()` cho phép thoát dù timer còn.

### 22. Microtask và macrotask khác nhau thế nào? Đoán thứ tự in ra.
`Middle` · nguồn: [EN › What is the difference between microtasks and macrotasks in Node.js?](../sources/nodejs-basics/README.md#L2425)

**Ý trả lời:**
- **Microtask**: `process.nextTick` (ưu tiên cao nhất), Promise `.then`, `queueMicrotask` — chạy ngay khi call stack rỗng, xả **hết** trước khi sang việc khác.
- **Macrotask**: timers, I/O callback, `setImmediate` — mỗi phase của event loop.
- Hệ quả: microtask đệ quy vô hạn sẽ "bỏ đói" event loop, I/O không bao giờ được chạy.

```js
console.log(1);
setTimeout(() => console.log(2));
setImmediate(() => console.log(3));
Promise.resolve().then(() => console.log(4));
process.nextTick(() => console.log(5));
console.log(6);
// 1 6 5 4 rồi 2/3 (thứ tự 2 và 3 ở main module không đảm bảo)
```

**Hỏi xoáy tiếp:** Trong ESM, `nextTick` còn chạy trước Promise không? → Module ESM tự chạy trong microtask, nên ở top-level ESM callback Promise có thể chạy trước `nextTick`; đừng viết logic phụ thuộc vào thứ tự này.

### 23. `process.nextTick`, `setImmediate`, `setTimeout(fn, 0)` khác nhau thế nào?
`Middle` · nguồn: [VI › 19. Sự khác biệt giữa process.nextTick() và setImmediate()?](../sources/fullstack-interviews/backend/nodejs/README.md#L362) · [EN › What is the difference between process.nextTick() and setImmediate()?](../sources/nodejs-basics/README.md#L2280)

**Ý trả lời:**
- `nextTick`: chạy ngay sau thao tác hiện tại, **trước** mọi Promise và mọi phase I/O — tên gây hiểu nhầm, nó "ngay lập tức" hơn `setImmediate`.
- `setImmediate`: chạy ở phase **check**, tức sau poll của vòng hiện tại.
- `setTimeout(fn, 0)`: thực tế tối thiểu 1ms, chạy ở phase **timers**.
- Trong callback I/O, `setImmediate` **luôn** chạy trước `setTimeout 0`; ở main module thì thứ tự không xác định.

**Hỏi xoáy tiếp:** Khi nào thật sự cần `nextTick`? → Khi muốn emit event/callback **sau** khi caller kịp gắn listener nhưng trước I/O (pattern trong core); code ứng dụng nên dùng `queueMicrotask`/`setImmediate`.

### 24. libuv thread pool là gì? Những gì chạy trên nó?
`Middle` · nguồn: [VI › 32. Thread pool là gì?](../sources/fullstack-interviews/backend/nodejs/README.md#L557) · [EN › Why is LIBUV needed in Node JS?](../sources/nodejs-basics/README.md#L412)

**Ý trả lời:**
- Nhóm thread của libuv, mặc định **4**, chỉnh bằng env `UV_THREADPOOL_SIZE` (tối đa 1024) trước khi process khởi động.
- Chạy: phần lớn `fs`, `dns.lookup`, `crypto` async (`pbkdf2`, `scrypt`, `randomBytes`), `zlib` async.
- **Không** chạy: socket TCP/HTTP — chúng dùng cơ chế async của OS (epoll/kqueue/IOCP) ngay trên event loop.
- Pool chật thì các việc khác xếp hàng: 4 lần hash `scrypt` chậm có thể làm đọc file bị trễ.

**Hỏi xoáy tiếp:** Tăng `UV_THREADPOOL_SIZE` lên 128 có luôn tốt? → Không; quá nhiều thread tranh CPU/RAM; chỉ tăng khi đo thấy pool là nút cổ chai (nhiều fs/crypto/dns.lookup song song).

### 25. Nếu Node đơn luồng, nó xử lý hàng nghìn request đồng thời thế nào? (Reactor pattern)
`Middle` · nguồn: [VI › 18. Nếu node.js đơn luồng thì nó xử lý đồng thời như thế nào?](../sources/fullstack-interviews/backend/nodejs/README.md#L333) · [VI › 25. Giải thích Reactor Pattern trong Nodejs?](../sources/fullstack-interviews/backend/nodejs/README.md#L430)

**Ý trả lời:**
- **Reactor pattern**: main thread đăng ký I/O với OS/libuv kèm handler, rồi đi làm việc khác; I/O xong thì sự kiện vào queue, event loop gọi handler.
- Request tốn phần lớn thời gian **chờ** DB/network; trong lúc chờ main thread phục vụ request khác → **concurrency** cao, không phải **parallelism**.
- Mỗi kết nối chỉ tốn vài KB (không phải 1 thread ~1MB stack như mô hình thread-per-request).
- Giới hạn: tổng thời gian CPU của mỗi request phải nhỏ, nếu không throughput sụp.

**Hỏi xoáy tiếp:** 10.000 request đồng thời, mỗi cái tốn 5ms CPU thì sao? → Tổng 50 giây CPU trên một core; request cuối chờ rất lâu → cần nhiều process (cluster) hoặc tối ưu phần CPU.

### 26. Stream là gì? Có mấy loại?
`Middle` · nguồn: [VI › 22. Node.js stream là gì?](../sources/fullstack-interviews/backend/nodejs/README.md#L407) · [EN › How many types of streams are present in Node.js?](../sources/nodejs-basics/README.md#L3434)

**Ý trả lời:**
- Stream xử lý dữ liệu **từng chunk** thay vì nạp hết vào RAM — bộ nhớ ổn định dù file 10GB.
- 4 loại: **Readable** (`fs.createReadStream`, `req`), **Writable** (`res`, file write), **Duplex** (socket TCP), **Transform** (zlib gzip, parser CSV).
- Đều là EventEmitter: `data`, `end`, `error`, `finish`, `drain`; Readable hỗ trợ `for await...of`.
- Có `objectMode` để truyền object JS thay vì Buffer.

**Hỏi xoáy tiếp:** Flowing mode và paused mode là gì? → Gắn `'data'` hoặc `pipe()` thì stream tự chảy (flowing); paused thì phải chủ động `read()`; dùng `for await` là cách đọc an toàn nhất.

### 27. Backpressure là gì? `highWaterMark` liên quan thế nào?
`Middle` · nguồn: [EN › What is backpressure in Node.js streams?](../sources/nodejs-basics/README.md#L3646) · [EN › What is `highWaterMark` in Node.js streams and how does it affect performance?](../sources/nodejs-basics/README.md#L3811)

**Ý trả lời:**
- Backpressure xảy ra khi nguồn đọc **nhanh hơn** đích ghi (đọc đĩa nhanh, gửi cho client mạng chậm) → buffer phình, RAM tăng.
- `writable.write(chunk)` trả `false` khi buffer vượt `highWaterMark` (mặc định 64KB cho byte stream từ Node 22, 16 object cho objectMode) → phải dừng ghi, chờ `'drain'`.
- `pipe()`/`pipeline()` tự xử lý backpressure; tự gọi `write()` trong vòng lặp mà bỏ qua giá trị trả về là lỗi kinh điển.

```js
if (!ws.write(chunk)) await once(ws, 'drain'); // once từ 'node:events'
```

**Hỏi xoáy tiếp:** Tăng `highWaterMark` thật lớn có nhanh hơn? → Ít lần gọi hơn nhưng tốn RAM hơn mỗi stream; nhân với số kết nối đồng thời có thể gây OOM.

### 28. `pipe()` và `pipeline()` khác nhau thế nào? Xử lý lỗi stream ra sao?
`Middle` · nguồn: [EN › What is the difference between `pipe()` and `pipeline()` in Node.js streams?](../sources/nodejs-basics/README.md#L3692) · [EN › How to handle stream errors properly in Node.js?](../sources/nodejs-basics/README.md#L3928)

**Ý trả lời:**
- `a.pipe(b)` **không** chuyển tiếp lỗi và không hủy các stream khác khi một cái lỗi → leak file descriptor, request treo.
- `pipeline(a, b, c)` (bản promise từ `node:stream/promises`) gom lỗi một chỗ, tự `destroy` toàn bộ chuỗi khi lỗi hoặc khi bị abort.
- Dùng được async generator làm bước transform trong `pipeline`; hỗ trợ `{ signal }` để hủy.

```js
import { pipeline } from 'node:stream/promises';
await pipeline(fs.createReadStream('in.log'), zlib.createGzip(), fs.createWriteStream('in.log.gz'));
```

**Hỏi xoáy tiếp:** Client đóng kết nối giữa chừng khi đang stream file thì sao? → `res` bị destroy, `pipeline` reject với `ERR_STREAM_PREMATURE_CLOSE` và đóng read stream — không leak fd.

### 29. Làm sao xử lý file/dữ liệu rất lớn (vd export CSV 1 triệu dòng)?
`Middle` · nguồn: [EN › How to handle large data in Node.js?](../sources/nodejs-basics/README.md#L3551)

**Ý trả lời:**
- Không nạp hết vào RAM: đọc DB theo **cursor/batch** (keyset pagination), biến thành Readable stream.
- Transform từng dòng sang CSV rồi `pipeline` thẳng vào `res` (có thể qua gzip) — RAM gần như phẳng.
- Upload lớn: stream vào S3/disk (multipart), không buffer trong memory.
- Việc quá lâu (>vài chục giây): đẩy vào **job queue** (BullMQ), trả link tải sau — tránh timeout của proxy.

**Hỏi xoáy tiếp:** Vì sao dùng `OFFSET` để phân trang 1 triệu dòng là chậm? → DB vẫn phải quét và bỏ qua N dòng đầu; keyset (`WHERE id > last_id LIMIT n`) dùng index nên ổn định.

### 30. Phân biệt operational error và programmer error. Tạo custom error thế nào?
`Middle` · nguồn: [EN › Explain Error Handling approaches in Node.js?](../sources/nodejs-basics/README.md#L6950) · [EN › How to create custom errors in Node.js?](../sources/nodejs-basics/README.md#L6852)

**Ý trả lời:**
- **Operational error**: lỗi lường trước được khi chạy (DB timeout, input sai, 404, hết hạn token) → xử lý, trả HTTP code phù hợp, có thể retry.
- **Programmer error**: bug (`undefined is not a function`, sai logic) → không "nuốt"; log, trả 500, và nếu state có thể hỏng thì restart.
- Custom error: `class AppError extends Error` thêm `statusCode`, `code`; dùng `cause` để giữ lỗi gốc: `new AppError('x', { cause: err })`.
- Luôn `throw` đối tượng `Error` (có stack), không throw string.

**Hỏi xoáy tiếp:** Có nên trả `err.message`/stack về client? → Không với lỗi 5xx (lộ thông tin nội bộ); trả message chung kèm `requestId`, chi tiết chỉ ghi log.

### 31. `uncaughtException` và `unhandledRejection` nên xử lý thế nào?
`Middle` · nguồn: [EN › What is the preferred method of resolving unhandled exceptions in Node.js?](../sources/nodejs-basics/README.md#L6796)

**Ý trả lời:**
- Đây là **lưới an toàn cuối**, không phải cơ chế xử lý lỗi thường ngày.
- Bắt để **log đầy đủ + flush log + đóng tài nguyên**, rồi **thoát với code ≠ 0**; để PM2/Docker/K8s khởi động lại.
- Không tiếp tục phục vụ sau `uncaughtException` vì state của app có thể đã hỏng.
- Từ Node 15, `unhandledRejection` mặc định làm crash (`--unhandled-rejections=throw`).

**Hỏi xoáy tiếp:** Vì sao không chỉ log rồi chạy tiếp cho "an toàn"? → Có thể đang giữ lock, transaction mở dở, connection rò rỉ → lỗi âm thầm khó debug hơn nhiều so với crash và restart sạch.

### 32. Bắt lỗi trong route async của Express/NestJS thế nào?
`Middle` · nguồn: [EN › How to handle errors in async/await Express routes?](../sources/nodejs-basics/README.md#L7312)

**Ý trả lời:**
- Express 4: Promise reject trong handler **không** được bắt tự động → phải `try/catch` + `next(err)` hoặc bọc `asyncHandler`.
- **Express 5** (stable từ 2024): handler trả Promise bị reject sẽ tự chuyển vào `next(err)`.
- Có một error middleware tập trung `(err, req, res, next)` map lỗi → HTTP status + format JSON thống nhất.
- NestJS: ném `HttpException` hoặc custom error, xử lý tập trung bằng **Exception Filter** (`@Catch()`).

**Hỏi xoáy tiếp:** Lỗi ném trong `setTimeout` bên trong handler có được error middleware bắt không? → Không, nó nằm ngoài chuỗi Promise của request → thành `uncaughtException`.

### 33. `spawn`, `exec`, `execFile`, `fork` khác nhau thế nào?
`Middle` · nguồn: [VI › 8. fork trong Node.js là gì?](../sources/fullstack-interviews/backend/nodejs/README.md#L154) · [EN › What is difference between spawn() and fork() methods in Node.js?](../sources/nodejs-basics/README.md#L4415)

**Ý trả lời:**
- `spawn`: chạy lệnh, trả **stream** stdout/stderr — hợp output lớn hoặc tiến trình chạy lâu.
- `exec`: chạy qua **shell**, buffer toàn bộ output (giới hạn `maxBuffer`) — tiện nhưng nguy cơ **command injection** nếu ghép input người dùng.
- `execFile`: như exec nhưng không qua shell, truyền mảng argument → an toàn hơn.
- `fork`: `spawn` riêng cho script Node, có kênh **IPC** (`process.send`/`on('message')`).

**Hỏi xoáy tiếp:** Tiến trình con sinh thêm tiến trình cháu, kill thế nào cho sạch? → Spawn với `detached: true` để tạo process group rồi `process.kill(-child.pid)` (Linux), hoặc dùng `tree-kill` trên Windows.

### 34. Module `cluster` hoạt động thế nào?
`Middle` · nguồn: [VI › 31. Tăng cường hiệu suất Node.js thông qua phân cluster?](../sources/fullstack-interviews/backend/nodejs/README.md#L551) · [EN › How does the cluster module work in Node.js?](../sources/nodejs-basics/README.md#L4173)

**Ý trả lời:**
- Process **primary** `fork` ra N **worker** (thường = số core, `os.availableParallelism()`), các worker cùng nghe chung 1 port.
- Primary phân phối kết nối kiểu round-robin (mặc định trừ Windows); mỗi worker là process riêng, heap riêng, không chia sẻ biến.
- Primary theo dõi `exit` để fork lại worker chết → tự phục hồi.
- State chung (session, cache, rate-limit counter) phải đưa ra **Redis/DB**.

**Hỏi xoáy tiếp:** Chạy trên Kubernetes có nên dùng cluster không? → Thường không; chạy 1 process/container và scale bằng replica cho K8s quản lý health, resource limit rõ ràng hơn.

### 35. `worker_threads` khác `cluster` và `child_process` thế nào? Khi nào dùng cái nào?
`Middle` · nguồn: [VI › 34. Các luồng worker khác gì với cluster?](../sources/fullstack-interviews/backend/nodejs/README.md#L567) · [EN › What are Worker Threads in Node.js?](../sources/nodejs-basics/README.md#L4538)

**Ý trả lời:**
- `worker_threads`: nhiều thread trong **cùng process**, mỗi thread có V8 isolate + event loop riêng; trao đổi qua `postMessage`, chia sẻ được `SharedArrayBuffer`, chuyển (transfer) `ArrayBuffer` không cần copy.
- Dùng worker cho việc **CPU-bound** (resize ảnh, parse lớn, hash) để không chặn main thread; nên dùng **pool** (vd `piscina`) thay vì tạo mới mỗi request.
- `cluster`: nhân bản cả server để tận dụng nhiều core cho **request I/O**; `child_process`: chạy chương trình bên ngoài hoặc cần cô lập crash.
- Worker không giúp gì cho I/O — I/O vốn đã async.

**Hỏi xoáy tiếp:** Một worker thread bị crash có kéo sập process không? → Lỗi không bắt trong worker phát sự kiện `'error'` trên đối tượng Worker ở main; có xử lý thì process sống, nhưng lỗi native/OOM có thể ảnh hưởng cả process.

### 36. Graceful shutdown là gì? Triển khai thế nào?
`Middle` · nguồn: [EN › How to gracefully shutdown Node.js Server?](../sources/nodejs-basics/README.md#L9791)

**Ý trả lời:**
- Khi nhận `SIGTERM` (K8s/Docker gửi khi deploy) hoặc `SIGINT`: ngừng nhận request mới, hoàn tất request đang chạy, đóng DB/Redis/queue, rồi thoát.
- `server.close()` ngừng nhận kết nối mới và chờ request đang chạy xong (từ Node 19 tự đóng luôn keep-alive đang rảnh); hết hạn chờ thì `server.closeAllConnections()` để ép đóng.
- Đặt **timeout cứng** (vd 10–25s, nhỏ hơn `terminationGracePeriodSeconds`) rồi `process.exit(1)` nếu treo.
- Báo readiness probe "not ready" trước để load balancer ngừng gửi traffic.

```js
process.on('SIGTERM', async () => {
  setTimeout(() => process.exit(1), 10_000).unref(); // chốt chặn cứng
  await new Promise((r) => server.close(r)); // chờ request đang chạy xong
  await db.$disconnect(); // ví dụ Prisma — đóng DB sau cùng
  process.exit(0);
});
```

**Hỏi xoáy tiếp:** Vì sao `CMD npm start` trong Docker hay làm hỏng graceful shutdown? → npm (hoặc shell) là PID 1 có thể không chuyển tiếp `SIGTERM` cho node; nên `CMD ["node","dist/main.js"]` hoặc dùng `--init`/tini.

### 37. Exit code và signal trong Node.js?
`Middle` · nguồn: [VI › 28. Thoát mã trong Node.js?](../sources/fullstack-interviews/backend/nodejs/README.md#L457)

**Ý trả lời:**
- `0` thành công; `1` lỗi không bắt (uncaught exception); các mã khác do app tự đặt; >128 thường là bị signal giết (vd 137 = SIGKILL, hay gặp khi container OOM).
- Ưu tiên `process.exitCode = 1` để Node thoát tự nhiên sau khi flush I/O; `process.exit()` cắt ngang ngay, log có thể mất.
- `SIGTERM`/`SIGINT` bắt được để dọn dẹp; `SIGKILL` không bắt được.

**Hỏi xoáy tiếp:** Container restart liên tục với exit 137 nghĩa là gì? → Thường bị OOM killer giết do vượt memory limit — kiểm tra heap, leak và `--max-old-space-size` so với limit.

### 38. `require` tìm module và cache module như thế nào?
`Middle` · nguồn: [EN › How does module caching work in Node.js?](../sources/nodejs-basics/README.md#L1889)

**Ý trả lời:**
- Thứ tự: core module → đường dẫn tương đối/tuyệt đối → tìm trong `node_modules` từ thư mục hiện tại đi ngược lên root; package dùng `exports`/`main` trong package.json.
- Module chỉ thực thi **lần đầu**, sau đó cache theo đường dẫn đã resolve → mọi nơi import nhận cùng instance (singleton tự nhiên).
- Circular dependency: CJS trả về object export **chưa hoàn chỉnh**; ESM có live binding nhưng truy cập sớm gây `ReferenceError`.
- Field `exports` trong package.json giới hạn file nào được import từ bên ngoài.

**Hỏi xoáy tiếp:** Hai bản khác version của cùng một package trong `node_modules` có còn singleton không? → Không — hai đường dẫn khác nhau là hai instance (lỗi hay gặp với NestJS/React bị duplicate).

### 39. Test ứng dụng Node thế nào? Stub/mock khác gì nhau?
`Middle` · nguồn: [VI › 29. Giải thích khái niệm stub trong Nodejs?](../sources/fullstack-interviews/backend/nodejs/README.md#L468) · [VI › 26. Tại sao tách biệt app và server trong Express?](../sources/fullstack-interviews/backend/nodejs/README.md#L449) · [EN › How to test Express API routes using Supertest in Node.js?](../sources/nodejs-basics/README.md#L7865)

**Ý trả lời:**
- **Stub**: thay hàm thật bằng bản trả kết quả cố định để điều khiển luồng; **mock**: còn kiểm chứng được *đã gọi thế nào* (số lần, tham số); **spy**: theo dõi hàm thật.
- Unit test bằng Jest/Vitest hoặc `node:test` (có `mock.fn()`, `mock.timers`); API test bằng Supertest gọi thẳng `app`.
- Tách `app` (Express) khỏi `server.listen()` để test không cần mở port thật.
- Integration test nên chạy DB thật (Testcontainers/Docker) thay vì mock ORM.

**Hỏi xoáy tiếp:** Mock quá nhiều có hại gì? → Test pass nhưng production lỗi vì mock không giống hành vi thật (vd constraint DB, transaction) — mock ở biên (HTTP bên ngoài), giữ thật phần lõi.

### 40. Những biện pháp bảo mật cơ bản cho API Node.js?
`Middle` · nguồn: [EN › How to secure a Node.js application?](../sources/nodejs-basics/README.md#L7997) · [EN › How to prevent SQL injection in Node.js?](../sources/nodejs-basics/README.md#L8100) · [EN › How to hash passwords securely in Node.js?](../sources/nodejs-basics/README.md#L8248)

**Ý trả lời:**
- Validate input ở biên (zod/class-validator), dùng **parameterized query**/ORM để chống SQL injection.
- Hash mật khẩu bằng **argon2/bcrypt** (hoặc `crypto.scrypt` built-in), không dùng MD5/SHA thuần.
- `helmet` cho security header, CORS whitelist, **rate limit** (lưu counter ở Redis khi nhiều instance), giới hạn body size.
- Supply chain: `npm audit`, Dependabot/Renovate, commit lockfile, cẩn thận `postinstall` script; secrets ngoài repo.

**Hỏi xoáy tiếp:** JWT lưu ở `localStorage` hay cookie? → Cookie `HttpOnly; Secure; SameSite` chống XSS đọc token, kèm biện pháp chống CSRF; `localStorage` dễ bị XSS lấy mất.

---

## Senior (10)

### 41. Làm sao phát hiện và xử lý việc event loop bị chặn (blocking)?
`Senior` · nguồn: bổ sung · liên quan [EN › How node.js prevents blocking code?](../sources/nodejs-basics/README.md#L6121)

**Ý trả lời:**
- Triệu chứng: latency p99 tăng vọt cho **mọi** endpoint, health check timeout dù CPU một core 100%.
- Đo: `perf_hooks.monitorEventLoopDelay()` (event loop lag), `performance.eventLoopUtilization()`, đẩy thành metric và alert.
- Thủ phạm hay gặp: `JSON.parse/stringify` payload lớn, regex backtracking (ReDoS), `*Sync` API, vòng lặp lớn, bcrypt sync, sort mảng khổng lồ.
- Xử lý: giới hạn kích thước input, chia nhỏ công việc (yield bằng `setImmediate`), chuyển sang `worker_threads`, hoặc tách thành service/job riêng.

**Hỏi xoáy tiếp:** Một regex có thể làm sập server thế nào? → Pattern kiểu `(a+)+$` gặp input độc hại sẽ backtrack theo cấp số mũ, chặn event loop hàng giây — đó là ReDoS; giới hạn độ dài input và kiểm tra regex.

### 42. Các nguyên nhân memory leak phổ biến trong Node? Điều tra thế nào?
`Senior` · nguồn: [EN › What are the types of memory leaks in node.js?](../sources/nodejs-basics/README.md#L7185) · [EN › How to detect and fix memory leaks in Node.js?](../sources/nodejs-basics/README.md#L7500)

**Ý trả lời:**
- Nguyên nhân: cache in-memory không giới hạn (Map toàn cục), listener gắn mãi không gỡ, `setInterval` không clear, closure giữ object lớn, lưu request/socket vào mảng global.
- Dấu hiệu: `heapUsed` tăng dần qua nhiều giờ, GC chạy dày hơn, cuối cùng OOM/restart.
- Điều tra: `--inspect` + Chrome DevTools, chụp **2–3 heap snapshot** cách nhau rồi so sánh (Comparison view, xem *retainers*); hoặc `--heapsnapshot-near-heap-limit`.
- Khắc phục: cache có TTL/LRU (`lru-cache`) hoặc đẩy ra Redis, `WeakMap`/`WeakRef` cho metadata, `AbortSignal` để gỡ listener.

**Hỏi xoáy tiếp:** RSS tăng nhưng `heapUsed` ổn định thì nghĩa là gì? → Bộ nhớ nằm ngoài V8 heap: Buffer/`external`, native addon, hoặc phân mảnh malloc — xem `process.memoryUsage().external/arrayBuffers`.

### 43. Garbage collection của V8 hoạt động thế nào? Khi nào gặp "heap out of memory"?
`Senior` · nguồn: [EN › How Garbage collection works in Node.JS?](../sources/nodejs-basics/README.md#L7288) · [EN › How to solve "Process out of Memory Exception" in Node.js?](../sources/nodejs-basics/README.md#L7119)

**Ý trả lời:**
- V8 chia heap theo thế hệ: **young generation** (object mới, dọn nhanh bằng Scavenge) và **old generation** (object sống lâu, Mark-Sweep-Compact, phần lớn chạy song song/tăng dần).
- Dựa trên giả thuyết "đa số object chết trẻ"; GC vẫn có pause ngắn trên main thread.
- OOM khi old space chạm giới hạn — Node tự tính theo RAM khả dụng; chỉnh bằng `--max-old-space-size=<MB>`.
- Trong container nên đặt heap ~70–80% memory limit để chừa chỗ cho Buffer, stack, native.

**Hỏi xoáy tiếp:** Tăng `--max-old-space-size` có sửa được leak không? → Không, chỉ trì hoãn crash; còn làm mỗi lần GC full lâu hơn.

### 44. Scale một ứng dụng Node.js như thế nào?
`Senior` · nguồn: [EN › How to make use of all CPUs in Node.js?](../sources/nodejs-basics/README.md#L4235) · [EN › What is load balancer and how it works?](../sources/nodejs-basics/README.md#L4361) · [EN › How to use PM2 for Node.js process management in production?](../sources/nodejs-basics/README.md#L8801)

**Ý trả lời:**
- **Vertical trong 1 máy**: cluster/PM2 cluster mode để dùng hết core; **horizontal**: nhiều instance sau load balancer (Nginx, ALB, K8s Service + HPA).
- Điều kiện: app **stateless** — session, cache, upload, lock, rate-limit đưa ra Redis/DB/S3.
- WebSocket: cần sticky session hoặc adapter pub/sub (Redis adapter của Socket.IO) để broadcast giữa các instance.
- Nút cổ chai thường chuyển sang DB: thêm instance → thêm connection; cần connection pool hợp lý, read replica, cache, queue.

**Hỏi xoáy tiếp:** Scale lên 20 pod thì cron job chạy 20 lần, xử lý sao? → Tách worker/CronJob riêng, hoặc dùng job queue có lock phân tán (BullMQ repeatable job, `SET NX EX` trên Redis).

### 45. Đo hiệu năng và tìm hot path CPU trong Node.js thế nào?
`Senior` · nguồn: [VI › 35. Làm thế nào để đo thời gian của các hoạt động không đồng bộ?](../sources/fullstack-interviews/backend/nodejs/README.md#L582) · [VI › 36. Làm thế nào để đo lường hiệu suất của các hoạt động không đồng bộ?](../sources/fullstack-interviews/backend/nodejs/README.md#L623) · [EN › How to profile CPU performance in Node.js?](../sources/nodejs-basics/README.md#L7568)

**Ý trả lời:**
- Đo thời gian: `performance.now()`, `performance.mark/measure`, `PerformanceObserver` (`node:perf_hooks`); `process.hrtime.bigint()` cho độ chính xác ns.
- CPU profile: `node --cpu-prof` (file `.cpuprofile` mở bằng DevTools) hoặc `--inspect` record trực tiếp; đọc **flame graph** tìm hàm chiếm nhiều thời gian.
- Load test bằng `autocannon`/k6 để có baseline p50/p95/p99 và RPS trước và sau khi tối ưu.
- Quy trình: đo → tìm nút cổ chai → sửa một thứ → đo lại; đừng tối ưu theo cảm tính.

**Hỏi xoáy tiếp:** Benchmark ở local nhanh nhưng production chậm, nghi gì? → Khác biệt mạng/DB latency, pool size, CPU limit của container (throttling), log đồng bộ quá nhiều, cold cache.

### 46. Observability cho service Node.js gồm những gì?
`Senior` · nguồn: bổ sung · liên quan [EN › How to debug an application in Node.js?](../sources/nodejs-basics/README.md#L7378)

**Ý trả lời:**
- **Logs**: structured JSON (pino — nhanh, ghi async), có level, `requestId`/`traceId`, che dữ liệu nhạy cảm (password, token).
- **Metrics**: RED (rate, errors, duration) theo endpoint + metric runtime (event loop lag, heap, GC, active handles) → Prometheus/Grafana.
- **Traces**: OpenTelemetry auto-instrument HTTP/DB/Redis để thấy request đi qua đâu, chậm ở đâu.
- Gắn context theo request bằng `AsyncLocalStorage` (`node:async_hooks`) để mọi log trong request tự có `requestId`.

**Hỏi xoáy tiếp:** Vì sao `console.log` khối lượng lớn trong production có hại? → Ghi ra stdout có thể đồng bộ (tùy loại stream), tốn CPU format string, không có cấu trúc để truy vấn; dùng logger chuyên dụng.

### 47. Connection pool cho database: cấu hình và các failure mode?
`Senior` · nguồn: [EN › How to use connection pooling to improve database performance in Node.js?](../sources/nodejs-basics/README.md#L8631)

**Ý trả lời:**
- Mở connection tốn kém (TCP + TLS + auth) → pool giữ sẵn N connection tái sử dụng; Prisma/TypeORM/pg đều có pool.
- Tổng connection = pool size × số instance; vượt `max_connections` của Postgres → lỗi "too many clients" — cần PgBouncer khi scale nhiều pod/serverless.
- Failure mode: pool cạn do transaction dài, quên release connection, query chậm → request xếp hàng rồi timeout dây chuyền.
- Đặt `connectionTimeout`, `statement_timeout`, giới hạn thời gian transaction; theo dõi số connection đang dùng/đang chờ.

**Hỏi xoáy tiếp:** Pool size càng lớn càng nhanh? → Không; DB có giới hạn core/IO, quá nhiều connection gây tranh chấp lock và context switch — pool nhỏ hợp lý thường cho throughput tốt hơn.

### 48. Chiến lược cache trong service Node.js và các rủi ro?
`Senior` · nguồn: [EN › How to implement caching using Redis in Node.js?](../sources/nodejs-basics/README.md#L8384) · [EN › How to improve Node.js application performance through caching?](../sources/nodejs-basics/README.md#L8498)

**Ý trả lời:**
- **Cache-aside** phổ biến nhất: đọc cache → miss thì đọc DB → set cache có TTL; khi ghi thì xóa key (invalidate).
- In-memory (LRU) nhanh nhưng mỗi instance một bản, không nhất quán; Redis dùng chung giữa các instance, thêm 1 network hop.
- Rủi ro: **cache stampede** (key hot hết hạn, hàng nghìn request cùng đập DB) → lock `SET NX EX`, gộp request (single-flight), TTL có jitter; **stale data**; Redis sập → phải fallback về DB có giới hạn.
- Cache penetration (key không tồn tại bị hỏi liên tục) → cache cả kết quả rỗng với TTL ngắn.

**Hỏi xoáy tiếp:** Redis chết thì service nên làm gì? → Coi cache là tùy chọn: timeout ngắn, circuit breaker, đọc thẳng DB kèm rate limit để không đánh sập DB theo.

### 49. Gọi service bên ngoài thế nào cho bền (timeout, retry, circuit breaker)?
`Senior` · nguồn: bổ sung · liên quan [EN › How microservices communicate with each other?](../sources/nodejs-basics/README.md#L4764)

**Ý trả lời:**
- **Timeout** cho mọi lời gọi: `fetch(url, { signal: AbortSignal.timeout(3000) })` — không có timeout thì một dependency chậm làm cạn tài nguyên cả service.
- **Retry** có exponential backoff + jitter, chỉ cho lỗi tạm thời và thao tác **idempotent** (hoặc có idempotency key).
- **Circuit breaker** (vd `opossum`): lỗi vượt ngưỡng thì ngắt, trả fallback nhanh, thử lại sau một khoảng.
- **Bulkhead**/giới hạn concurrency (`p-limit`) để một dependency không chiếm hết kết nối; tái sử dụng kết nối (keep-alive, undici Agent).

**Hỏi xoáy tiếp:** Retry ở mọi tầng (client, gateway, service) gây gì? → Retry storm: mỗi tầng retry 3 lần thành 27 lần gọi xuống dưới, khuếch đại sự cố — chỉ retry ở một tầng và có retry budget.

### 50. Giao tiếp giữa các microservice Node.js: sync hay async? Trade-off?
`Senior` · nguồn: [EN › How to build a microservices architecture with Node.js?](../sources/nodejs-basics/README.md#L4679) · [EN › How microservices communicate with each other?](../sources/nodejs-basics/README.md#L4764) · [VI › 4. Node.js có tốt hơn các framework khác?](../sources/fullstack-interviews/backend/nodejs/README.md#L124)

**Ý trả lời:**
- **Sync** (REST/gRPC): đơn giản, có kết quả ngay, nhưng coupling thời gian — một service chậm/sập kéo theo chuỗi gọi.
- **Async** (Kafka, RabbitMQ, BullMQ/Redis): tách rời, chịu tải đỉnh tốt, nhưng **eventual consistency**, khó debug, phải xử lý message trùng (consumer **idempotent**), thứ tự, dead-letter queue.
- Ghi DB rồi publish event có thể mất event nếu crash giữa chừng → dùng **Outbox pattern**.
- Node hợp làm API/gateway/consumer I/O; phần CPU nặng hoặc cần throughput tính toán cao có thể tách sang Go/Rust/Java.

**Hỏi xoáy tiếp:** NestJS hỗ trợ microservice thế nào? → `@nestjs/microservices` với transport (TCP, Redis, NATS, Kafka, RabbitMQ, gRPC) và decorator `@MessagePattern`/`@EventPattern` để tách request-response và event.
