// ============================================================================
// [AI CODE LUÔN - HẠ TẦNG BACKEND MẪU] HAI CỤM BACKEND NỘI BỘ (:3000 & :3001)
// Đóng vai các dịch vụ nằm trong mạng nội bộ (Intranet - Slide 5) đứng sau
// Nginx / Gateway Reverse Proxy (Homework Slide 35):
//   - Core Backend (:3000): Xử lý mặc định `/` và `/api/products`, `/api/flights`
//   - Orders Backend (:3001): Xử lý nhánh `gw-routing` `/api/orders/*`
// ============================================================================

import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export interface BackendEchoPayload {
  ok: boolean;
  backendName: 'core-be' | 'orders-be';
  backendPort: number;
  method: string;
  receivedUrl: string;
  socketRemoteAddress: string;
  headers: {
    host: string | null;
    xRealIp: string | null;
    xForwardedFor: string | null;
    xForwardedProto: string | null;
    xGatewayRoute: string | null;
  };
  note: string;
}

export function createBackendServer(
  backendName: 'core-be' | 'orders-be'
): http.Server {
  const server = http.createServer((req, res) => {
    const addr = server.address();
    const actualPort = typeof addr === 'object' && addr ? addr.port : 0;

    const payload: BackendEchoPayload = {
      ok: true,
      backendName,
      backendPort: actualPort,
      method: req.method ?? 'GET',
      receivedUrl: req.url ?? '/',
      // Lưu ý thực chiến (Slide 15 & 35): Socket trực tiếp đập vào Backend luôn mang IP của Proxy!
      // Muốn biết IP thật của người dùng ngoài Internet, Backend bắt buộc phải đọc X-Real-IP / X-Forwarded-For.
      socketRemoteAddress: req.socket.remoteAddress ?? 'unknown',
      headers: {
        host: req.headers.host ?? null,
        xRealIp: (req.headers['x-real-ip'] as string | undefined) ?? null,
        xForwardedFor:
          (req.headers['x-forwarded-for'] as string | undefined) ?? null,
        xForwardedProto:
          (req.headers['x-forwarded-proto'] as string | undefined) ?? null,
        xGatewayRoute:
          (req.headers['x-gateway-route'] as string | undefined) ?? null,
      },
      note:
        backendName === 'orders-be'
          ? 'Đã định tuyến thành công sang cụm Orders Service (:3001) nhờ gw-routing!'
          : 'Đã đi qua Reverse Proxy vào cụm Core Backend mặc định (:3000 - chuẩn Slide 35)!',
    };

    const body = JSON.stringify(payload, null, 2);
    res.writeHead(200, {
      'content-type': 'application/json; charset=utf-8',
      'content-length': Buffer.byteLength(body),
    });
    res.end(body);
  });

  return server;
}

export async function startBackendPair(options?: {
  host?: string;
  corePort?: number;
  ordersPort?: number;
}): Promise<{
  host: string;
  corePort: number;
  ordersPort: number;
  closeAll: () => Promise<void>;
}> {
  const host = options?.host ?? '127.0.0.1';
  const reqCorePort = options?.corePort ?? Number(process.env.CORE_PORT ?? 3000);
  const reqOrdersPort =
    options?.ordersPort ?? Number(process.env.ORDERS_PORT ?? 3001);

  const coreServer = createBackendServer('core-be');
  const ordersServer = createBackendServer('orders-be');

  await new Promise<void>((resolve, reject) => {
    coreServer.once('error', reject);
    coreServer.listen(reqCorePort, host, () => resolve());
  });

  await new Promise<void>((resolve, reject) => {
    ordersServer.once('error', reject);
    ordersServer.listen(reqOrdersPort, host, () => resolve());
  });

  const coreAddr = coreServer.address();
  const ordersAddr = ordersServer.address();
  const corePort = typeof coreAddr === 'object' && coreAddr ? coreAddr.port : reqCorePort;
  const ordersPort =
    typeof ordersAddr === 'object' && ordersAddr ? ordersAddr.port : reqOrdersPort;

  return {
    host,
    corePort,
    ordersPort,
    async closeAll() {
      await Promise.all([
        new Promise<void>((r) => coreServer.close(() => r())),
        new Promise<void>((r) => ordersServer.close(() => r())),
      ]);
    },
  };
}

// Chạy độc lập khi gọi `npm --prefix labs/lesson-05-networking run start:be` hoặc trong Docker Compose
const isMain =
  Boolean(process.argv[1]) &&
  fileURLToPath(import.meta.url) === path.resolve(process.argv[1]);

if (isMain) {
  const bindHost = process.env.BIND_HOST ?? '127.0.0.1';
  const { corePort, ordersPort, closeAll } = await startBackendPair({
    host: bindHost,
  });
  console.log(`[BE] Core Backend đang lắng nghe tại   http://${bindHost}:${corePort}`);
  console.log(`[BE] Orders Backend đang lắng nghe tại http://${bindHost}:${ordersPort}`);

  const shutdown = async () => {
    await closeAll();
    process.exit(0);
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}
