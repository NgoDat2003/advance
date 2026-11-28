// ============================================================================
// [PHẦN TỰ LÀM - BƯỚC 1/3] MÁY TÍNH CHIA MẠNG CON CIDR 32-BIT (Slide 15–17)
// Yêu cầu từ Slide 17:
// - Địa chỉ IPv4 32-bit gồm 2 phần: `Network ID` (x bit đầu) và `Host ID` (32 - x bit cuối).
// - Tổng địa chỉ khả dụng cho thiết bị = 2^(32 - prefix) - 2
//   (Trừ đi địa chỉ đầu tiên làm Network ID và địa chỉ cuối cùng làm Broadcast).
// ============================================================================

export interface SubnetInfo {
  cidr: string;
  ip: string;
  prefix: number;
  subnetMask: string;
  networkId: string;
  broadcastAddress: string;
  firstHost: string;
  lastHost: string;
  usableHosts: number;
  isPrivateIp: boolean;
}

/**
 * [Hàm phụ trợ AI viết sẵn] Đổi chuỗi IPv4 ("192.168.1.10") sang số nguyên không dấu 32-bit.
 * Ném lỗi `INVALID_IPV4` nếu sai định dạng 4 cụm số `0..255`.
 */
export function ipToUint32(ip: string): number {
  const parts = ip.trim().split('.');
  if (parts.length !== 4) throw new Error('INVALID_IPV4');

  let acc = 0;
  for (const part of parts) {
    if (!/^\d+$/.test(part)) throw new Error('INVALID_IPV4');
    const octet = Number(part);
    if (octet < 0 || octet > 255) throw new Error('INVALID_IPV4');
    // Nhân 256 rồi cộng dồn (dùng `>>> 0` để giữ kiểu unsigned 32-bit trong JS!)
    acc = ((acc << 8) | octet) >>> 0;
  }
  return acc;
}

/**
 * [Hàm phụ trợ AI viết sẵn] Đổi số nguyên không dấu 32-bit ngược về chuỗi IPv4 ("192.168.1.0").
 */
export function uint32ToIp(num: number): string {
  const u = num >>> 0;
  return [
    (u >>> 24) & 255,
    (u >>> 16) & 255,
    (u >>> 8) & 255,
    u & 255,
  ].join('.');
}

/**
 * [Hàm phụ trợ AI viết sẵn] Kiểm tra 3 dải Private IP chuẩn RFC 1918 trên Slide 15:
 * - 10.0.0.0/8        (10.x.x.x)
 * - 172.16.0.0/12     (172.16.x.x -> 172.31.x.x)
 * - 192.168.0.0/16    (192.168.x.x)
 */
export function isPrivateIPv4(ip: string): boolean {
  const u = ipToUint32(ip);
  const o1 = (u >>> 24) & 255;
  const o2 = (u >>> 16) & 255;
  return (
    o1 === 10 ||
    (o1 === 172 && o2 >= 16 && o2 <= 31) ||
    (o1 === 192 && o2 === 168)
  );
}

// ----------------------------------------------------------------------------
// [Nấc 0 — Lót phao mặc định cho TODO(Đạt) #1]
// Giải nghĩa nhanh phép dịch bit JS (Plain-Vietnamese Glossary):
//   • `(~0 << (32 - prefix)) >>> 0`: Tạo mặt nạ Subnet Mask có `prefix` số 1 ở đầu
//     và `32 - prefix` số 0 ở đuôi; `>>> 0` ép kết quả về số dương 32-bit (không bị âm!).
//   • `(~maskNum) >>> 0`: Đảo ngược các bit của Mask (dùng để bật toàn bộ bit Host lên 1
//     khi tìm địa chỉ Broadcast).
//
// (1) Luồng 3 bước tiếng Việt (~15 dòng):
//   - Bước A (Tách & kiểm tra đầu vào):
//     + Tách `const [rawIp, rawPrefix, ...rest] = cidr.trim().split('/');`
//     + Nếu `!rawIp || !rawPrefix || rest.length > 0 || !/^\d+$/.test(rawPrefix)`
//       thì `throw new Error('INVALID_CIDR_PREFIX')`.
//     + Ép `const prefix = Number(rawPrefix);` -> Nếu `prefix < 8 || prefix > 30`
//       thì `throw new Error('INVALID_CIDR_PREFIX')`.
//     + Đổi IP sang số 32-bit: `const ipNum = ipToUint32(rawIp);`
//   - Bước B (Tính toán mặt nạ & dải địa chỉ 32-bit):
//     + `const maskNum = (~0 << (32 - prefix)) >>> 0;`
//     + `const netNum = (ipNum & maskNum) >>> 0;`
//     + `const bcastNum = (netNum | (~maskNum >>> 0)) >>> 0;`
//   - Bước C (Đổi ngược ra chuỗi IP & trả về `SubnetInfo`):
//     + `firstHost` là `uint32ToIp(netNum + 1)`, `lastHost` là `uint32ToIp(bcastNum - 1)`.
//     + `usableHosts` theo đúng công thức Slide 17: `2 ** (32 - prefix) - 2`.
//
// (2) Phao chữ ký hàm có sẵn:
//   - `ipToUint32(rawIp)` · `uint32ToIp(num)` · `isPrivateIPv4(rawIp)`
// ----------------------------------------------------------------------------

export function parseCidr(cidr: string): SubnetInfo {
  // TODO(Đạt): Hoàn thiện hàm tính Subnet CIDR theo 3 bước ở trên (xóa dòng throw bên dưới)
  void cidr;
  throw new Error('TODO_STEP_1_SUBNET_CALC');
}
