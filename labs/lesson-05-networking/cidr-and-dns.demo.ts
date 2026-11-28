// ============================================================================
// [PHẦN 1 — LÀM MẪU] GIẢI PHẪU MẠNG THỰC TẾ TRÊN MÁY CỦA ĐẠT (Slide 13, 17, 27, 28)
// Chạy ngay:
//   npm --prefix labs/lesson-05-networking run demo
// Không cần cài bất kỳ thư viện ngoài nào — quan sát trực tiếp:
//   1. Cách đóng gói OSI Encapsulation & cắt gói theo MTU 1500B (Slide 13)
//   2. Phép toán nhị phân 32-bit của ví dụ mẫu 192.168.1.0/24 (Slide 17)
//   3. Liệt kê các Card mạng (Network Interfaces) trên máy để hiểu chọn Source IP (Slide 28)
//   4. Phân giải DNS thật cho `localhost` / `example.com` (Slide 27)
// ============================================================================

import dns from 'node:dns/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export function simulateOsiEncapsulation(httpPayloadBytes: number, mtu = 1500) {
  const tcpHeader = 20;
  const ipHeader = 20;
  const ethernetHeaderAndFcs = 18; // 14B Ethernet Header + 4B FCS Trailer
  // MSS (Maximum Segment Size) = Phần tải tối đa mỗi Segment TCP nhét vừa khung MTU
  const mss = mtu - ipHeader - tcpHeader; // 1500 - 20 - 20 = 1460 bytes
  const segments = Math.max(1, Math.ceil(httpPayloadBytes / mss));
  const totalWireBytes =
    httpPayloadBytes + segments * (tcpHeader + ipHeader + ethernetHeaderAndFcs);
  const overheadPct = Number(
    (((totalWireBytes - httpPayloadBytes) / totalWireBytes) * 100).toFixed(2)
  );

  return {
    httpPayloadBytes,
    mtu,
    mss,
    segments,
    totalWireBytes,
    overheadPct,
  };
}

export function listLocalIPv4Interfaces() {
  const nets = os.networkInterfaces();
  const rows: Array<{
    iface: string;
    ip: string;
    cidr: string;
    scope: string;
  }> = [];

  for (const [name, addrs] of Object.entries(nets)) {
    for (const info of addrs ?? []) {
      if (info.family === 'IPv4') {
        rows.push({
          iface: name,
          ip: info.address,
          cidr: info.cidr ?? `${info.address}/?`,
          scope: info.internal ? 'Loopback (lo - Nội bộ máy)' : 'LAN / VPN Card',
        });
      }
    }
  }
  return rows;
}

const isMain =
  Boolean(process.argv[1]) &&
  fileURLToPath(import.meta.url) === path.resolve(process.argv[1]);

if (isMain) {
  console.log('\n=== 1. MÔ PHỎNG ĐÓNG GÓI OSI & CẮT KHUNG MTU 1500 BYTES (SLIDE 13) ===');
  for (const size of [300, 4500]) {
    const sim = simulateOsiEncapsulation(size, 1500);
    console.log(
      `• HTTP Data = ${sim.httpPayloadBytes} B | MTU = ${sim.mtu} B (MSS = ${sim.mss} B)` +
        ` ➔ Tách thành ${sim.segments} TCP Segment | Tổng trên dây mạng: ${sim.totalWireBytes} B (Overhead: ${sim.overheadPct}%)`
    );
  }

  console.log('\n=== 2. MINH HỌA NHỊ PHÂN VÍ DỤ MẪU SLIDE 17: 192.168.1.0/24 ===');
  const sampleOctets = [192, 168, 1, 0];
  const binaryStr = sampleOctets
    .map((n) => n.toString(2).padStart(8, '0'))
    .join(' . ');
  console.log(`• Nhị phân 32-bit : ${binaryStr}`);
  console.log(`• 24 bit đầu      : Network ID (192.168.1) | 8 bit cuối: Host ID (0..255)`);
  console.log(`• Số Host khả dụng: 2^(32 - 24) - 2 = 2^8 - 2 = ${2 ** 8 - 2} hosts (Trừ .0 Network ID & .255 Broadcast)`);

  console.log('\n=== 3. CÁC CARD MẠNG IPv4 ĐANG BẬT TRÊN MÁY CỦA ĐẠT (SLIDE 28) ===');
  console.table(listLocalIPv4Interfaces());

  console.log('=== 4. KIỂM TRA DNS LOOKUP QUA OS / HOSTS FILE (SLIDE 27 & 32) ===');
  const localResolved = await dns.lookup('localhost', { all: true });
  console.log('• dns.lookup("localhost") ➔', localResolved);
  try {
    const exampleIps = await dns.resolve4('example.com');
    console.log('• dns.resolve4("example.com") ➔', exampleIps);
  } catch {
    console.log('• dns.resolve4("example.com") ➔ (Đang offline, bỏ qua bước hỏi DNS ngoài Internet)');
  }
  console.log('');
}
