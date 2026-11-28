# Lab Bài 5: Computer Network — CIDR Subnetting, DNS/Hosts & Nginx Reverse Proxy (`gw-routing`)

Bài thực hành bám sát **Slide 13, 15–17, 27–28 & Homework Slide 35** (*Install Nginx and configure: Reversed Proxy `:80 -> BE :3000` & `gw-routing`*).

Thiết kế theo **Gói Kép**:
1. **Zero-Install Node.js 22 (`--experimental-strip-types`)**: **0 thư viện ngoài**, không cần `npm install`, chạy và tự chấm ngay trên máy.
2. **Docker Compose + `nginx:1.27-alpine` thật**: Kiểm chứng trực tiếp container Nginx thật lắng nghe cổng `:80` đẩy lưu lượng vào mạng nội bộ Intranet (`be:3000` & `be:3001`).

---

## 1. Cấu Trúc Thư Mục Lab

```text
labs/lesson-05-networking/
├── cidr-and-dns.demo.ts       # [Làm mẫu - Phần 1] Chạy ngay: Đóng gói MTU 1500B, CIDR Slide 17, Card mạng & DNS
├── subnet-calc.ts             # [TODO(Đạt) Bước 1/3] ~15 dòng: Tính Subnet CIDR 32-bit (Slide 17)
├── gw-router.ts               # [TODO(Đạt) Bước 2/3] ~18 dòng: Luật Reverse Proxy + gw-routing + X-Forwarded-*
├── nginx/
│   └── nginx.conf             # [TODO(Đạt) Bước 3/3] ~14 dòng: Cấu hình Nginx thật (Homework Slide 35)
├── be-server.ts               # [AI Code Luôn] 2 cụm Backend nội bộ (:3000 Core BE & :3001 Orders BE)
├── gateway-server.ts          # [AI Code Luôn] L7 Reverse Proxy cổng :8080 gắn hàm gw-router của Đạt
├── docker-compose.yml         # [AI Code Luôn] Cụm Docker Intranet: Nginx (127.0.0.1:8080 -> :80) + Node BE
└── check-lab.ts               # Bộ chấm tự động 5 cổng (Cổng 0..4)
```

---

## 2. Lộ Trình Thực Hành ("Làm Mẫu ➔ Tự Làm" 3 Bước Ngắn)

1. **Bước 0 — Chạy bài Làm Mẫu trước (2 phút):**
   ```powershell
   npm --prefix labs/lesson-05-networking run demo
   ```
   Quan sát trực tiếp trên máy Đạt: gói HTTP `4500 B` bị cắt thành **4 TCP Segments** do giới hạn `MTU = 1500 B` (`MSS = 1460 B`), bảng nhị phân `192.168.1.0/24`, danh sách card mạng IPv4 thực tế và kết quả phân giải DNS `localhost` / `example.com`.

2. **Bước 1 (`subnet-calc.ts` — Slide 17 CIDR):**
   Viết ~15 dòng trong `parseCidr(cidr)` dùng mặt nạ bit 32-bit không dấu (`>>> 0`) tính `networkId`, `subnetMask`, `firstHost`, `lastHost`, `broadcastAddress` và `usableHosts = 2^(32 - prefix) - 2`.

3. **Bước 2 (`gw-router.ts` — Slide 35 `gw-routing` & Header Proxy):**
   Viết ~18 dòng trong `resolveGatewayTarget(input)` tách lưu lượng `/api/orders` sang `:3001` (tránh bẫy tiền tố `/api/orders-legacy`!), các nhánh còn lại về `:3000`, đồng thời gắn `X-Real-IP` và nối chuỗi `X-Forwarded-For`.

4. **Bước 3 (`nginx/nginx.conf` — Homework Slide 35 bản Nginx thật):**
   Mở `nginx/nginx.conf`, gõ 2 khối `location /api/orders/ { ... }` và `location / { ... }` bên trong `server { listen 80; ... }` — bộ chấm sẽ tự động nhận diện và kiểm tra cú pháp!

---

## 3. Ba Cách Kiểm Chứng Thực Chiến (Terminal + Postman / `curl -v` + Docker Nginx)

### Cách 1: Chấm tự động 5 cổng bằng `check-lab.ts`
```powershell
npm --prefix labs/lesson-05-networking test
```

### Cách 2: Bật Node L7 Gateway cổng `:8080` & soi Header bằng `curl -v` hoặc Postman / Thunder Client
```powershell
npm --prefix labs/lesson-05-networking start
```
Mở terminal thứ 2 (hoặc **Postman / Thunder Client**) bắn thử:
```powershell
# 1. Đi vào nhánh mặc định -> Chạm Core Backend (:3000)
curl.exe -v http://localhost:8080/api/flights

# 2. Đi vào nhánh gw-routing -> Chạm Orders Backend (:3001)
curl.exe -v http://localhost:8080/api/orders/ORD-101

# 3. Giả lập DNS bằng Header Host (hoặc thêm `127.0.0.1 api.omnipos.local` vào C:\Windows\System32\drivers\etc\hosts - Slide 32)
curl.exe -v -H "Host: api.omnipos.local" -H "X-Forwarded-For: 203.113.10.5" http://localhost:8080/api/orders/ORD-101
```
Quan sát trong JSON trả về sự khác biệt giữa **`socketRemoteAddress` (`127.0.0.1` — IP của Proxy)** và **`headers.xForwardedFor` (`203.113.10.5, 127.0.0.1` — chuỗi IP thật đi qua các trạm)**!

### Cách 3: Bật cụm Nginx 1.27 Thật bằng Docker Compose (Đúng 100% kiến trúc Slide 35)
```powershell
docker compose -f labs/lesson-05-networking/docker-compose.yml up -d
curl.exe -i http://localhost:8080/api/products
curl.exe -i http://localhost:8080/api/orders/ORD-999
docker compose -f labs/lesson-05-networking/docker-compose.yml down
```
