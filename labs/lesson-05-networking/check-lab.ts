// ============================================================================
// BỘ KIỂM ĐỊNH 5 CỔNG LAB BÀI 5: COMPUTER NETWORKING (Slide 13, 17, 27, 35)
// Chạy trực tiếp:
//   npm --prefix labs/lesson-05-networking test
// Chế độ nghiêm ngặt (yêu cầu 5/5 PASS, không còn TODO):
//   npm --prefix labs/lesson-05-networking run test:strict
// ============================================================================

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { startBackendPair, type BackendEchoPayload } from './be-server.ts';
import {
  listLocalIPv4Interfaces,
  simulateOsiEncapsulation,
} from './cidr-and-dns.demo.ts';
import { createGatewayServer } from './gateway-server.ts';
import { resolveGatewayTarget } from './gw-router.ts';
import { isPrivateIPv4, parseCidr } from './subnet-calc.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isStrict = process.argv.includes('--strict');

type GateStatus = 'PASS' | 'TODO' | 'FAIL';

interface GateResult {
  gate: string;
  status: GateStatus;
  detail: string;
}

function extractBalancedBlock(
  text: string,
  openBraceIndex: number
): { body: string; endIndex: number } {
  let d = 0;
  for (let i = openBraceIndex; i < text.length; i++) {
    if (text[i] === '{') d++;
    else if (text[i] === '}') {
      d--;
      if (d === 0) {
        return { body: text.slice(openBraceIndex + 1, i), endIndex: i };
      }
    }
  }
  throw new Error('Thiếu dấu đóng ngoặc nhọn `}` trong nginx.conf');
}

/**
 * Kiểm định cấu trúc & ngữ nghĩa file `nginx.conf` cho Homework Slide 35
 * mà không bắt buộc máy phải đang bật Docker Engine.
 */
export function validateNginxConfText(rawText: string): void {
  // Loại bỏ dòng comment để kiểm tra cặp ngoặc nhọn & chỉ thị thật
  const cleanLines = rawText
    .split(/\r?\n/)
    .map((line) => line.replace(/#.*$/, '').trim())
    .filter((line) => line.length > 0);
  const stripped = cleanLines.join('\n');

  // Nếu chưa gõ bất kỳ khối `location` nào thì báo trạng thái chờ TODO(Đạt)
  if (!/\blocation\s+/.test(stripped)) {
    throw new Error('TODO_STEP_3_NGINX_CONF');
  }

  let depth = 0;
  for (const ch of stripped) {
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      assert.ok(depth >= 0, 'Dư dấu đóng ngoặc nhọn `}` trong nginx.conf');
    }
  }
  assert.equal(depth, 0, 'Thiếu dấu đóng ngoặc nhọn `}` trong nginx.conf');

  // Kiểm tra dấu chấm phẩy `;` theo token câu lệnh (hỗ trợ cả chỉ thị 1 dòng & nhiều dòng)
  const tokens = stripped
    .split(/([{};])/)
    .map((t) => t.trim())
    .filter((t) => t.length > 0);
  const blockHeaderRe =
    /^(?:events|http|server|upstream\s+\S+|location\s+(?:(?:\^~|=|~\*|~)\s+)?\S+)$/;
  const directiveStartRe =
    /\n\s*(?:events|worker_connections|http|upstream|server|listen|server_name|location|proxy_pass|proxy_set_header|proxy_http_version|include|root|index|return|rewrite|add_header|client_max_body_size|keepalive)\b/;

  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (tok === '{' || tok === '}' || tok === ';') continue;
    const nextTok = tokens[i + 1];
    if (directiveStartRe.test(tok)) {
      const firstLine = tok.split(/\r?\n/)[0].trim();
      throw new Error(`Thiếu dấu chấm phẩy \`;\` cuối chỉ thị Nginx: "${firstLine}"`);
    }
    if (nextTok === '{') {
      if (!blockHeaderRe.test(tok.replace(/\s+/g, ' '))) {
        const firstLine = tok.split(/\r?\n/)[0].trim();
        throw new Error(`Thiếu dấu chấm phẩy \`;\` trước khối Nginx: "${firstLine}"`);
      }
      continue;
    }
    if (nextTok !== ';') {
      throw new Error(`Thiếu dấu chấm phẩy \`;\` cuối chỉ thị Nginx: "${tok}"`);
    }
  }

  // Trích xuất khối `server { ... }` và đảm bảo không có `location` nào lạc ra ngoài `server`
  const serverMatch = /\bserver\s*\{/.exec(stripped);
  assert.ok(serverMatch, 'Thiếu khối `server { ... }` trong nginx.conf');
  const serverOpenBrace = stripped.indexOf('{', serverMatch.index);
  const { body: serverBody } = extractBalancedBlock(stripped, serverOpenBrace);

  const totalLocations = (stripped.match(/\blocation\s+/g) ?? []).length;
  const serverLocations = (serverBody.match(/\blocation\s+/g) ?? []).length;
  assert.equal(
    totalLocations,
    serverLocations,
    'Khối `location` bắt buộc phải đặt bên trong khối `server { ... }`'
  );

  assert.match(
    serverBody,
    /\blisten\s+80(?:\s+default_server)?\s*;/,
    'Khối `server` phải cấu hình `listen 80;` theo đúng đề bài Slide 35'
  );

  // Tách các khối `location [modifier] <pattern> { ... }` bên trong `server`
  const locationHeaderRe = /\blocation\s+(?:(?:\^~|=|~\*|~)\s+)?([^\s{]+)\s*\{/g;
  const locations = new Map<string, string>();
  const locationRanges: Array<[number, number]> = [];
  let match: RegExpExecArray | null;
  while ((match = locationHeaderRe.exec(serverBody)) !== null) {
    const locBrace = serverBody.indexOf('{', match.index);
    const { body: locBody, endIndex } = extractBalancedBlock(serverBody, locBrace);
    locations.set(match[1], locBody);
    locationRanges.push([match.index, endIndex + 1]);
    locationHeaderRe.lastIndex = endIndex + 1;
  }

  if (!locations.has('/api/orders/') && locations.has('/api/orders')) {
    throw new Error(
      'Bẫy tiền tố Nginx: Hãy dùng `location /api/orders/` (có dấu `/` cuối) thay vì `location /api/orders` để `/api/orders-legacy` không bị đẩy nhầm sang :3001!'
    );
  }

  const ordersBlock = locations.get('/api/orders/');
  assert.ok(
    ordersBlock,
    'Thiếu khối `location /api/orders/ { ... }` cho bài toán gw-routing'
  );
  if (/proxy_pass\s+http:\/\/orders_be\/+\s*;/.test(ordersBlock)) {
    throw new Error(
      'Bẫy cắt đường dẫn Nginx: Dùng `proxy_pass http://orders_be;` (KHÔNG có dấu `/` cuối) để giữ nguyên URI `/api/orders/...` khi chuyển sang Backend!'
    );
  }
  assert.match(
    ordersBlock,
    /proxy_pass\s+http:\/\/orders_be\s*;/,
    'Khối `/api/orders/` phải `proxy_pass http://orders_be;`'
  );

  const rootBlock = locations.get('/');
  assert.ok(
    rootBlock,
    'Thiếu khối `location / { ... }` cho Reversed Proxy mặc định về BE :3000'
  );
  assert.match(
    rootBlock,
    /proxy_pass\s+http:\/\/core_be\/?\s*;/,
    'Khối `location /` phải `proxy_pass http://core_be;`'
  );

  let serverLevelOnly = '';
  let cursor = 0;
  for (const [start, end] of locationRanges) {
    serverLevelOnly += serverBody.slice(cursor, start);
    cursor = end;
  }
  serverLevelOnly += serverBody.slice(cursor);

  const hasRequiredHeaders = (block: string) =>
    /proxy_set_header\s+Host\s+\$host\s*;/i.test(block) &&
    /proxy_set_header\s+X-Real-IP\s+\$remote_addr\s*;/i.test(block) &&
    /proxy_set_header\s+X-Forwarded-For\s+\$proxy_add_x_forwarded_for\s*;/i.test(block);

  for (const [locName, locBody] of [
    ['/api/orders/', ordersBlock],
    ['/', rootBlock],
  ] as const) {
    const inheritedFromServer =
      !/\bproxy_set_header\b/i.test(locBody) && hasRequiredHeaders(serverLevelOnly);
    assert.ok(
      hasRequiredHeaders(locBody) || inheritedFromServer,
      `Khối \`location ${locName}\` thiếu đủ bộ 3 \`proxy_set_header\` (Host $host, X-Real-IP $remote_addr, X-Forwarded-For $proxy_add_x_forwarded_for)`
    );
  }
}

const isMain =
  Boolean(process.argv[1]) &&
  fileURLToPath(import.meta.url) === path.resolve(process.argv[1]);

if (isMain) {
  const results: GateResult[] = [];

  async function runGate(
    name: string,
    fn: () => Promise<void> | void
  ): Promise<void> {
    try {
      await fn();
      results.push({ gate: name, status: 'PASS', detail: 'Đạt chuẩn 100%' });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.startsWith('TODO_STEP_')) {
        results.push({
          gate: name,
          status: 'TODO',
          detail: `Đang chờ Đạt hoàn thành: ${msg}`,
        });
      } else {
        results.push({ gate: name, status: 'FAIL', detail: msg });
      }
    }
  }

  // --------------------------------------------------------------------------
  // CỔNG 0: Kiểm định Hạ tầng Mẫu (OSI Demo + 2 Cụm Backend Nội bộ)
  // --------------------------------------------------------------------------
  await runGate(
    'Cổng 0 — Hạ tầng Mẫu OSI MTU & 2 Cụm Backend (cidr-and-dns.demo.ts, be-server.ts)',
    async () => {
      const simSmall = simulateOsiEncapsulation(300, 1500);
      assert.equal(simSmall.mss, 1460);
      assert.equal(simSmall.segments, 1);

      const simLarge = simulateOsiEncapsulation(4500, 1500);
      assert.equal(simLarge.segments, 4); // ceil(4500 / 1460) = 4 segments

      const ifaces = listLocalIPv4Interfaces();
      assert.ok(ifaces.length >= 1, 'Phải đọc được ít nhất 1 card mạng IPv4 (loopback)');

      const { corePort, ordersPort, closeAll } = await startBackendPair({
        host: '127.0.0.1',
        corePort: 0,
        ordersPort: 0,
      });
      try {
        const res = await fetch(`http://127.0.0.1:${corePort}/health`);
        assert.equal(res.status, 200);
        const json = (await res.json()) as BackendEchoPayload;
        assert.equal(json.backendName, 'core-be');
        assert.notEqual(corePort, ordersPort);
      } finally {
        await closeAll();
      }
    }
  );

  // --------------------------------------------------------------------------
  // CỔNG 1: Bước 1/3 — Máy tính Subnet CIDR 32-bit (Slide 15–17)
  // --------------------------------------------------------------------------
  await runGate(
    'Cổng 1 — Bước 1/3: Máy tính Subnet CIDR (subnet-calc.ts)',
    () => {
      assert.equal(isPrivateIPv4('192.168.1.5'), true);
      assert.equal(isPrivateIPv4('172.20.0.1'), true);
      assert.equal(isPrivateIPv4('172.32.0.1'), false);
      assert.equal(isPrivateIPv4('8.8.8.8'), false);

      // Đối chiếu khớp 100% bảng mẫu trên Slide 17: 192.168.1.0/24
      const s17 = parseCidr('192.168.1.0/24');
      assert.equal(s17.networkId, '192.168.1.0');
      assert.equal(s17.subnetMask, '255.255.255.0');
      assert.equal(s17.firstHost, '192.168.1.1');
      assert.equal(s17.lastHost, '192.168.1.254');
      assert.equal(s17.broadcastAddress, '192.168.1.255');
      assert.equal(s17.usableHosts, 254);
      assert.equal(s17.isPrivateIp, true);

      // Kiểm tra một IP bất kỳ nằm lưng chừng dải /26 (64 địa chỉ -> 62 hosts)
      const sub26 = parseCidr('10.20.35.199/26');
      assert.equal(sub26.networkId, '10.20.35.192');
      assert.equal(sub26.subnetMask, '255.255.255.192');
      assert.equal(sub26.firstHost, '10.20.35.193');
      assert.equal(sub26.lastHost, '10.20.35.254');
      assert.equal(sub26.broadcastAddress, '10.20.35.255');
      assert.equal(sub26.usableHosts, 62);

      // Kiểm tra bắt lỗi đầu vào sai
      assert.throws(() => parseCidr('192.168.1.0/33'), /INVALID_CIDR_PREFIX/);
      assert.throws(() => parseCidr('192.168.1.0/4'), /INVALID_CIDR_PREFIX/);
      assert.throws(() => parseCidr('192.168.1.0'), /INVALID_CIDR_PREFIX/);
      assert.throws(() => parseCidr('192.168.999.1/24'), /INVALID_IPV4/);
    }
  );

  // --------------------------------------------------------------------------
  // CỔNG 2: Bước 2/3 — Luật định tuyến `gw-routing` & Header Proxy (Slide 35)
  // --------------------------------------------------------------------------
  await runGate(
    'Cổng 2 — Bước 2/3: Bộ định tuyến gw-routing & X-Forwarded-* (gw-router.ts)',
    () => {
      const rOrders = resolveGatewayTarget({
        pathname: '/api/orders/ORD-500',
        clientIp: '118.69.12.34',
        incomingHeaders: { host: 'api.omnipos.local' },
        corePort: 3000,
        ordersPort: 3001,
      });
      assert.equal(rOrders.targetPort, 3001);
      assert.equal(rOrders.routeTag, 'orders-gw');
      assert.equal(rOrders.forwardHeaders['x-real-ip'], '118.69.12.34');
      assert.equal(rOrders.forwardHeaders['x-forwarded-for'], '118.69.12.34');
      assert.equal(rOrders.forwardHeaders['x-forwarded-proto'], 'http');

      // Bẫy tiền tố (Prefix Collision) + chuẩn hóa chữ thường Header: `/api/orders-legacy` KHÔNG được rẽ nhầm sang :3001!
      const rCollision = resolveGatewayTarget({
        pathname: '/api/orders-legacy',
        clientIp: '10.0.0.9',
        incomingHeaders: {
          Host: 'api.omnipos.local',
          'X-Real-IP': '203.113.10.5',
          'X-Forwarded-For': '203.113.10.5',
          'X-Forwarded-Proto': 'https',
        },
        corePort: 3000,
        ordersPort: 3001,
      });
      assert.equal(rCollision.forwardHeaders['host'], 'api.omnipos.local');
      assert.equal(
        rCollision.targetPort,
        3000,
        'Bẫy tiền tố: `/api/orders-legacy` phải về Core BE :3000 chứ không phải Orders :3001!'
      );
      assert.equal(rCollision.routeTag, 'core-default');
      assert.equal(
        rCollision.forwardHeaders['x-real-ip'],
        '203.113.10.5',
        'Không được ghi đè x-real-ip gốc nếu lớp CDN phía trước đã gắn sẵn'
      );
      assert.equal(
        rCollision.forwardHeaders['x-forwarded-for'],
        '203.113.10.5, 10.0.0.9',
        'Phải nối đuôi clientIp vào chuỗi x-forwarded-for hiện có'
      );
      assert.equal(rCollision.forwardHeaders['x-forwarded-proto'], 'https');
    }
  );

  // --------------------------------------------------------------------------
  // CỔNG 3: Kiểm thử Tích hợp E2E Socket TCP/HTTP qua L7 Gateway thật
  // --------------------------------------------------------------------------
  await runGate(
    'Cổng 3 — Bắn thật HTTP qua L7 Reverse Proxy ➔ Core BE & Orders BE',
    async () => {
      // Kiểm tra trước xem Bước 2 đã mở khóa chưa để báo TODO gọn gàng
      resolveGatewayTarget({
        pathname: '/',
        clientIp: '127.0.0.1',
        incomingHeaders: {},
      });

      const { corePort, ordersPort, closeAll } = await startBackendPair({
        host: '127.0.0.1',
        corePort: 0,
        ordersPort: 0,
      });
      const gwServer = createGatewayServer({ corePort, ordersPort });

      await new Promise<void>((resolve, reject) => {
        gwServer.once('error', reject);
        gwServer.listen(0, '127.0.0.1', () => resolve());
      });

      try {
        const gwAddr = gwServer.address();
        const gwPort = typeof gwAddr === 'object' && gwAddr ? gwAddr.port : 0;

        // 1. Gọi nhánh mặc định -> Phải chạm Core BE
        const resCore = await fetch(
          `http://127.0.0.1:${gwPort}/api/flights?from=SGN`,
          { headers: { 'x-forwarded-for': '14.161.22.88' } }
        );
        assert.equal(resCore.status, 200);
        const bodyCore = (await resCore.json()) as BackendEchoPayload;
        assert.equal(bodyCore.backendName, 'core-be');
        assert.equal(bodyCore.receivedUrl, '/api/flights?from=SGN');
        assert.match(bodyCore.headers.xForwardedFor ?? '', /^14\.161\.22\.88,\s*127\.0\.0\.1$/);

        // 2. Gọi nhánh gw-routing `/api/orders/ORD-77` -> Phải chạm Orders BE
        const resOrders = await fetch(
          `http://127.0.0.1:${gwPort}/api/orders/ORD-77`
        );
        assert.equal(resOrders.status, 200);
        assert.equal(resOrders.headers.get('x-gateway-route'), 'orders-gw');
        const bodyOrders = (await resOrders.json()) as BackendEchoPayload;
        assert.equal(bodyOrders.backendName, 'orders-be');
        assert.equal(bodyOrders.headers.xRealIp, '127.0.0.1');
      } finally {
        await new Promise<void>((r) => gwServer.close(() => r()));
        await closeAll();
      }
    }
  );

  // --------------------------------------------------------------------------
  // CỔNG 4: Bước 3/3 — Kiểm định file `nginx/nginx.conf` (Homework Slide 35)
  // --------------------------------------------------------------------------
  await runGate(
    'Cổng 4 — Bước 3/3: Cấu hình Nginx thật (nginx/nginx.conf)',
    () => {
      const confPath = path.join(__dirname, 'nginx', 'nginx.conf');
      assert.ok(fs.existsSync(confPath), 'Không tìm thấy file nginx/nginx.conf');
      const raw = fs.readFileSync(confPath, 'utf8');
      validateNginxConfText(raw);
    }
  );

  // --------------------------------------------------------------------------
  // IN BẢNG KẾT QUẢ
  // --------------------------------------------------------------------------
  console.log('\n======================================================================');
  console.log('  BẢNG KIỂM ĐỊNH LAB BÀI 5 — NETWORKING, CIDR & NGINX REVERSE PROXY');
  console.log('======================================================================');
  for (const r of results) {
    const icon =
      r.status === 'PASS'
        ? '✅ [PASS]'
        : r.status === 'TODO'
          ? '⏳ [TODO]'
          : '❌ [FAIL]';
    console.log(`${icon} ${r.gate}`);
    if (r.status !== 'PASS') {
      console.log(`          ↳ ${r.detail}`);
    }
  }
  console.log('======================================================================');

  const passCount = results.filter((r) => r.status === 'PASS').length;
  const failCount = results.filter((r) => r.status === 'FAIL').length;
  const todoCount = results.filter((r) => r.status === 'TODO').length;

  if (passCount === results.length) {
    console.log(
      `🎉 XUẤT SẮC! Vượt qua trọn vẹn ${passCount}/${results.length} cổng kiểm định Networking!\n`
    );
    process.exit(0);
  } else {
    console.log(
      `📌 Tiến độ hiện tại: ${passCount}/${results.length} cổng PASS (${todoCount} cổng TODO).\n`
    );
    process.exit(failCount > 0 || (isStrict && todoCount > 0) ? 1 : 0);
  }
}
