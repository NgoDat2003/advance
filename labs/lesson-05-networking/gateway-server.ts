// ============================================================================
// [AI CODE LUÔN - L7 GATEWAY SERVER] NODE.JS 22 REVERSE PROXY (:8080 -> :3000/:3001)
// Lắp hàm `resolveGatewayTarget` của Đạt vào HTTP Server thật để test ngay bằng:
//   - Postman / Thunder Client
//   - `curl -v http://localhost:8080/api/products`
//   - `curl -v http://localhost:8080/api/orders/ORD-101`
// ============================================================================

import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { startBackendPair } from './be-server.ts';
import { resolveGatewayTarget } from './gw-router.ts';

export function createGatewayServer(options?: {
  corePort?: number;
  ordersPort?: number;
}): http.Server {
  return http.createServer((clientReq, clientRes) => {
    const rawUrl = clientReq.url ?? '/';
    let parsedUrl: URL;
    try {
      parsedUrl = new URL(rawUrl, `http://${clientReq.headers.host || 'localhost'}`);
    } catch {
      clientRes.writeHead(400, { 'content-type': 'application/json; charset=utf-8' });
      clientRes.end(JSON.stringify({ ok: false, error: 'BAD_REQUEST_INVALID_URL' }));
      return;
    }

    const clientIp = clientReq.socket.remoteAddress ?? '127.0.0.1';

    // Chuẩn hóa incoming headers về dạng phẳng string | undefined
    const incomingHeaders: Record<string, string | undefined> = {};
    for (const [k, v] of Object.entries(clientReq.headers)) {
      if (Array.isArray(v)) incomingHeaders[k.toLowerCase()] = v.join(', ');
      else if (typeof v === 'string') incomingHeaders[k.toLowerCase()] = v;
    }

    let decision;
    try {
      decision = resolveGatewayTarget({
        pathname: parsedUrl.pathname,
        clientIp,
        incomingHeaders,
        corePort: options?.corePort,
        ordersPort: options?.ordersPort,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      const status = msg.startsWith('TODO_STEP_') ? 501 : 500;
      const body = JSON.stringify(
        {
          ok: false,
          error: msg,
          hint: 'Hãy hoàn thành hàm resolveGatewayTarget() trong gw-router.ts trước khi bắn request qua Gateway!',
        },
        null,
        2
      );
      clientRes.writeHead(status, { 'content-type': 'application/json; charset=utf-8' });
      clientRes.end(body);
      return;
    }

    const proxyReq = http.request(
      {
        hostname: decision.targetHost,
        port: decision.targetPort,
        method: clientReq.method,
        path: rawUrl,
        headers: decision.forwardHeaders,
      },
      (upstreamRes) => {
        clientRes.writeHead(upstreamRes.statusCode ?? 502, {
          ...upstreamRes.headers,
          'x-proxied-by': 'lesson-05-l7-gateway',
          'x-gateway-route': decision.routeTag,
        });
        upstreamRes.pipe(clientRes);
      }
    );

    proxyReq.on('error', (err) => {
      if (!clientRes.headersSent) {
        const body = JSON.stringify(
          {
            ok: false,
            error: 'BAD_GATEWAY_UPSTREAM_UNREACHABLE',
            detail: err.message,
            target: `${decision.targetHost}:${decision.targetPort}`,
          },
          null,
          2
        );
        clientRes.writeHead(502, { 'content-type': 'application/json; charset=utf-8' });
        clientRes.end(body);
      } else {
        clientRes.destroy(err);
      }
    });

    clientReq.on('error', () => {
      proxyReq.destroy();
    });

    clientReq.pipe(proxyReq);
  });
}

const isMain =
  Boolean(process.argv[1]) &&
  fileURLToPath(import.meta.url) === path.resolve(process.argv[1]);

if (isMain) {
  const withBackends = process.argv.includes('--with-backends');
  const gwPort = Number(process.env.GW_PORT ?? 8080);
  let backendHandle: Awaited<ReturnType<typeof startBackendPair>> | null = null;

  if (withBackends) {
    backendHandle = await startBackendPair({ host: '127.0.0.1' });
    console.log(`[BE] Đã bật sẵn Core BE (:${backendHandle.corePort}) & Orders BE (:${backendHandle.ordersPort})`);
  }

  const gwServer = createGatewayServer({
    corePort: backendHandle?.corePort ?? 3000,
    ordersPort: backendHandle?.ordersPort ?? 3001,
  });

  gwServer.listen(gwPort, '127.0.0.1', () => {
    console.log(`[GW] Reverse Proxy đang mở tại http://localhost:${gwPort}`);
    console.log(`     • Thử Core BE (:3000)  : curl -v http://localhost:${gwPort}/api/products`);
    console.log(`     • Thử gw-routing (:3001): curl -v http://localhost:${gwPort}/api/orders/ORD-01`);
  });

  const shutdown = async () => {
    await new Promise<void>((r) => gwServer.close(() => r()));
    if (backendHandle) await backendHandle.closeAll();
    process.exit(0);
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}
