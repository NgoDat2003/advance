// ============================================================================
// [PHẦN TỰ LÀM - BƯỚC 2/3] BỘ ĐỊNH TUYẾN REVERSE PROXY & GW-ROUTING (Slide 35)
// Yêu cầu từ Homework Slide 35:
//   1. Reversed Proxy :80 -> BE :3000 (Mọi đường dẫn mặc định đẩy về Core BE :3000)
//   2. gw-routing: Nhánh `/api/orders` (hoặc `/api/orders/...`) tách riêng sang Orders BE :3001
//   3. Không làm mất dấu IP thật của Client khi đi qua Proxy (X-Real-IP & X-Forwarded-For)!
// ============================================================================

export interface GatewayRouteInput {
  pathname: string;
  clientIp: string;
  incomingHeaders: Record<string, string | undefined>;
  corePort?: number;
  ordersPort?: number;
}

export interface GatewayRouteDecision {
  targetHost: string;
  targetPort: number;
  routeTag: 'orders-gw' | 'core-default';
  forwardHeaders: Record<string, string>;
}

// ----------------------------------------------------------------------------
// [Nấc 0 — Lót phao mặc định cho TODO(Đạt) #2]
// Giải nghĩa nhanh 3 Header sống còn của Reverse Proxy:
//   • `x-real-ip`: Ghi lại IP của kết nối gốc chạm vào cổng ngoài của Proxy (nếu chưa có).
//   • `x-forwarded-for`: Chuỗi nhật ký đường đi qua các lớp Proxy. Nếu request đến đã có sẵn
//     `'203.113.10.5'`, Proxy phải NỐI ĐUÔI thêm `clientIp` thành `'203.113.10.5, <clientIp>'`
//     (tuyệt đối không ghi đè làm mất IP đầu nguồn!).
//   • Bẫy tiền tố (Prefix Collision): Dùng `pathname === '/api/orders' || pathname.startsWith('/api/orders/')`
//     thay vì chỉ `startsWith('/api/orders')`, để `/api/orders-legacy` KHÔNG bị đẩy nhầm sang `:3001`!
//
// (1) Luồng 3 bước tiếng Việt (~18 dòng):
//   - Bước A (Lấy cấu hình cổng đích):
//     + `const corePort = input.corePort ?? 3000;`
//     + `const ordersPort = input.ordersPort ?? 3001;`
//   - Bước B (Quyết định nhánh `gw-routing` theo ranh giới dấu `/`):
//     + Kiểm tra `const isOrdersRoute = input.pathname === '/api/orders' || input.pathname.startsWith('/api/orders/');`
//     + Nếu đúng -> `targetPort = ordersPort`, `routeTag = 'orders-gw'`;
//       ngược lại -> `targetPort = corePort`, `routeTag = 'core-default'`.
//   - Bước C (Đóng dấu bộ Header chuyển tiếp xuống Backend):
//     + Tạo `const forwardHeaders: Record<string, string> = {};` rồi chép các header có giá trị từ
//       `input.incomingHeaders` sang chữ thường (`if (v) forwardHeaders[k.toLowerCase()] = v;`).
//     + Đọc giá trị sẵn có: `const existingRealIp = forwardHeaders['x-real-ip'];`,
//       `const existingXff = forwardHeaders['x-forwarded-for'];`,
//       `const existingProto = forwardHeaders['x-forwarded-proto'];`.
//     + Gán `forwardHeaders['x-real-ip'] = existingRealIp || input.clientIp;`
//     + Gán `forwardHeaders['x-forwarded-for'] = existingXff ? `${existingXff}, ${input.clientIp}` : input.clientIp;`
//     + Gán `forwardHeaders['x-forwarded-proto'] = existingProto || 'http';`
//     + Gán `forwardHeaders['x-gateway-route'] = routeTag;`
//     + Trả về `{ targetHost: '127.0.0.1', targetPort, routeTag, forwardHeaders }`.
// ----------------------------------------------------------------------------

export function resolveGatewayTarget(
  input: GatewayRouteInput
): GatewayRouteDecision {
  // TODO(Đạt): Viết logic phân luồng gw-routing & đóng dấu X-Forwarded-* (xóa dòng throw bên dưới)
  void input;
  throw new Error('TODO_STEP_2_GW_ROUTER');
}
