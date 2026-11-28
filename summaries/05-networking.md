# Buổi 5: Computer Network — OSI 7 Tầng, CIDR, TCP/TLS Handshake, DNS & Nginx Reverse Proxy

> **Môn học:** Advance Backend Engineering  
> **Tài liệu gốc:** `Tài Liệu/advanced_backend/5. Networking.pdf` & `Tài Liệu/advanced_backend/5. Networking.md` (36 slides)  
> **Sổ tay tương tác HTML:** `reports/advanced_backend/lesson_05_networking_teacher_guide.html`  
> **Lab thực hành:** `labs/lesson-05-networking/` (Node.js 22 Zero-Install + Docker Nginx 1.27)  
> **Chủ đề chính:** Lịch sử & Phân loại mạng, Mô hình OSI 7 tầng & Encapsulation (MTU 1500B), IPv4 / NAT / CIDR, TCP vs UDP, TLS/SSL Handshake, Hành trình gõ URL trên trình duyệt (DNS ➔ Routing Table ➔ TCP 3-Way), và Bài tập thực hành Nginx Reverse Proxy + `gw-routing` (Slide 35).

---

## 1. Nền Tảng Mạng, Phân Loại & Mô Hình OSI 7 Tầng (Slides 1–13)

> *“Life is struggle”* — Karl Marx (Slide 1)

### 1.1. Ba phạm vi mạng cốt lõi (Slide 5)
- **Intranet (Mạng nội bộ):** Kết nối khép kín bên trong một tổ chức (ví dụ: mạng nội bộ ngân hàng, mạng Docker Compose nội bộ chứa PostgreSQL/Redis). Hoàn toàn riêng tư, không thể truy cập trực tiếp từ ngoài Internet.
- **Extranet (Mạng mở rộng đối tác):** Mở rộng có kiểm soát từ Intranet sang đối tác/khách hàng doanh nghiệp (ví dụ: ngân hàng nối kênh truyền riêng *leased line* / VPN tới đối tác cổng thanh toán).
- **Internet (Mạng công cộng toàn cầu):** Các dịch vụ mở công khai ra toàn thế giới (Gmail, YouTube, API Gateway công khai).

### 1.2. Bảng đối chiếu tổng hợp 7 tầng OSI & TCP/IP (Slides 6–12)

| Tầng | Tên tầng (OSI) | Gộp TCP/IP | Nhiệm vụ cốt lõi | Giao thức tiêu biểu | Định danh | Thiết bị | Đơn vị (PDU) |
| :---: | :--- | :---: | :--- | :--- | :---: | :---: | :---: |
| **7** | **Application** | Application | Cung cấp chức năng ứng dụng cho người dùng/tiến trình | `HTTP`, `DNS`, `FTP`, `SMTP`, `Telnet` | User / URI | Computer | **Data** |
| **6** | **Presentation** | Application | Định dạng dữ liệu (JSON, Protobuf, UTF-8) & **Mã hóa** | `TLS/SSL` | CA Certs | Computer, Firewall | **Data** |
| **5** | **Session** | Application | Thiết lập, duy trì, tạm dừng, khôi phục & đóng phiên | Session RPC | **Socket** | Firewall | **Data** |
| **4** | **Transport** | Transport | Truyền dữ liệu tin cậy giữa các **tiến trình** (Segmentation, Flow Control, Error Control) | `TCP`, `UDP` | **Port** (`0–65535`) | Firewall / L4 LB | **Segment** |
| **3** | **Network** | Network | Định tuyến gói tin xuyên từ mạng này sang mạng khác (**Unreliable**: có thể rơi gói, sai thứ tự) | `IP` (`IPv4`, `IPv6`), `ICMP` | **IP Address** | **Router** | **Packet** |
| **2** | **Data Link** | Network Interface | Truyền giữa 2 máy trực tiếp trên **cùng mạng LAN**, phát hiện/sửa lỗi vật lý | `Ethernet`, `Wi-Fi`, `PPP` | **MAC Address** | **Switch**, Hub | **Frame** |
| **1** | **Physical** | Network Interface | Biến chuỗi bit số `0/1` thành tín hiệu điện, sóng vô tuyến hoặc ánh sáng quang | Cáp đồng, Cáp quang | Cable Port | Cable, Repeater | **Bit** |

### 1.3. Định danh Socket (Slide 11) & Cơ chế Encapsulation / MTU (Slide 13)
- **Bộ 5 thông tin (5-Tuple) định danh duy nhất 1 kết nối Socket trên Hệ điều hành (Slide 11):**
  ```text
  (Source IP, Source Port, Destination IP, Destination Port, Transport Protocol [TCP / UDP])
  ```
  *Hệ quả phỏng vấn:* Nhờ phân biệt theo cả 5 thành phần, 1 cổng Server `:443` hoặc `:3000` duy nhất vẫn phục vụ đồng thời hàng chục nghìn kết nối miễn là cặp `(Source IP, Source Port)` của các Client khác nhau!
- **Encapsulation & MTU 1500 Bytes (Slide 13):**
  - Khi gửi đi, mỗi tầng bọc thêm Header riêng của mình (`Data` ➔ `+TCP Header` ➔ `+IP Header` ➔ `+MAC Header` ➔ `Bits`). Khi nhận về, bên nhận bóc vỏ ngược từ tầng 1 lên tầng 7 (**De-encapsulation**).
  - **MTU (Maximum Transmission Unit)** mặc định của khung Ethernet Frame là **1500 Bytes** (trừ `20B IP Header` + `20B TCP Header` còn lại **`MSS = 1460 Bytes`** dữ liệu mỗi TCP Segment).
  - **Trade-off MTU vs Throughput:** MTU lớn giảm tỷ lệ phần trăm Header dư thừa (tăng thông lượng thực), nhưng nếu đường truyền nhiễu làm hỏng 1 bit thì phải truyền lại cả khung lớn tốn kém hơn.

---

## 2. Địa Chỉ IPv4, NAT Overload (PAT) & Chia Mạng Con CIDR (Slides 14–17)

### 2.1. Cạn kiệt IPv4 & Bộ cứu tinh Private IP + NAT/PAT (Slides 14–15)
- **IPv4** dài **32 bit** (4 cụm 8-bit cách nhau bởi dấu `.`, tối đa $2^{32} \approx 4,3\text{ tỷ}$ địa chỉ) ➔ Đã cạn kiệt trên toàn cầu.
- **Hai hướng giải quyết:** Mở rộng lên **IPv6 (128-bit)** và dùng chung 1 **Public IP** cho hàng trăm máy nội bộ thông qua **Private IP + NAT Overload (PAT — Port Address Translation)**.
- **Ba dải Private IP chuẩn RFC 1918 bắt buộc thuộc lòng (Slide 15):**
  1. `10.0.0.0/8` (`10.0.0.0` ➔ `10.255.255.255`) — Hay gặp trong VPC Cloud (AWS/GCP) & mạng doanh nghiệp lớn.
  2. `172.16.0.0/12` (`172.16.0.0` ➔ `172.31.255.255`) — Mặc định của **Docker Bridge Network** & WSL!
  3. `192.168.0.0/16` (`192.168.0.0` ➔ `192.168.255.255`) — Mặc định của Wi-Fi Router gia đình/văn phòng nhỏ.

### 2.2. Từ IP Classes (A/B/C) sang CIDR (Slides 16–17)
- **Nhược điểm của Classful IP (Slide 16):** Chia cứng nhắc theo cụm 8-bit: mạng Class C chỉ có `254 hosts` (quá ít cho công ty vừa), còn nhảy lên Class B lại tới `~65.534 hosts` (lãng phí hàng chục nghìn IP bỏ trống).
- **CIDR (Classless Inter-Domain Routing — Slide 17):** Cho phép cắt ranh giới giữa `Network ID` và `Host ID` tại bất kỳ bit thứ $x$ nào (`/x` gọi là *Prefix Length*):
  $$\text{Số địa chỉ Host khả dụng} = 2^{(32 - x)} - 2$$
  - **Ví dụ Slide 17 (`192.168.1.0/24`):** $2^{32-24} - 2 = 2^8 - 2 = 254$ hosts (`192.168.1.1` ➔ `192.168.1.254`).
  - **Tại sao luôn phải trừ 2?**
    1. Địa chỉ đầu tiên (toàn bộ bit Host = `0`, vd `.0`) dành riêng làm **Network ID**.
    2. Địa chỉ cuối cùng (toàn bộ bit Host = `1`, vd `.255`) dành riêng làm **Broadcast Address** (gói tin phát quảng bá nội mạng, bị Router chặn lại không cho lọt sang mạng khác).
  - *Mở rộng Cloud thực chiến:* Trên AWS/GCP VPC, mỗi Subnet bị trừ tới **5 địa chỉ** (thêm `.1` cho VPC Router Gateway, `.2` cho DNS Server, `.3` dự phòng tương lai) — ví dụ `/24` trên AWS chỉ còn `251` IP!

---

## 3. TCP vs UDP & Giải Phẫu TLS/SSL Handshake (Slides 18–20, 31)

### 3.1. Bảng so sánh trực diện TCP và UDP (Slide 18)

| Tiêu chí | TCP (Transmission Control Protocol) | UDP (User Datagram Protocol) |
| :--- | :--- | :--- |
| **Kiểu kết nối** | **Connection-Oriented** (Bắt tay 3 bước trước khi truyền) | **Connectionless** (Bắn thẳng gói tin ngay lập tức) |
| **Độ tin cậy & Thứ tự** | **Tin cậy tuyệt đối**: Có đánh số thứ tự (`Sequence`), báo nhận (`ACK`), truyền lại gói rơi (`Retransmission`), điều tiết luồng (`Flow Control`) | **Không đảm bảo**: Không truyền lại, gói đến sau có thể tới trước, chỉ kiểm lỗi cơ bản bằng `Checksum` |
| **Kích thước Header** | Nặng: **20 – 60 Bytes** | Siêu nhẹ: cố định **8 Bytes** |
| **Broadcasting** | Không hỗ trợ (1–1 Unicast) | Hỗ trợ Broadcast & Multicast |
| **Tốc độ & Độ trễ** | Chậm hơn (tốn RTT bắt tay & chờ ACK) | Nhanh nhất, độ trễ thấp nhất |
| **Ứng dụng thực tế** | Web (`HTTP/1.1`, `HTTP/2`), Database (`PostgreSQL`, `Redis`), Email, SSH | Livestream, VoIP/Video Call, Gaming, `DNS` (cổng 53), `HTTP/3 (QUIC)` |

### 3.2. TCP 3-Way Handshake & TLS/SSL Handshake (Slides 19–20, 31)
```text
Client (Trình duyệt)                                       Server (Nginx :443)
   │ ──── 1. SYN (seq = x) ───────────────────────────────► │  \
   │ ◄─── 2. SYN-ACK (seq = y, ack = x + 1) ─────────────── │   ├─ [Bước 0] TCP 3-Way Handshake (1 RTT = 56ms trên Slide 19)
   │ ──── 3. ACK (ack = y + 1) ───────────────────────────► │  /
   │                                                        │
   │ ──── 4. ClientHello (Cipher suites + Client Random) ─► │  \
   │ ◄─── 5. ServerHello + SSL Cert (PubKey) + SrvRandom ── │   │
   │      [Client kiểm tra chữ ký CA của SSL Certificate]   │   ├─ [Bước 1–6] TLS 1.2 Handshake (2 RTT = 112ms trên Slide 19)
   │ ──── 6. Encrypted Pre-master + ChangeCipherSpec ─────► │   │  (*Lưu ý: TLS 1.3 hiện đại gộp trao đổi khóa ECDHE ngay từ
   │ ◄─── 7. ChangeCipherSpec + Finished ────────────────── │  /    ClientHello nên rút gọn chỉ còn đúng 1 RTT!*)
   │                                                        │
   │ ════ 8. HTTP Data mã hóa đối xứng bằng SESSION KEY ══► │  ─── Truyền dữ liệu tốc độ cao (AES-GCM / ChaCha20)
```
- **Câu hỏi phỏng vấn kinh điển trên Slide 20 — Tại sao TLS phải kết hợp cả Mã hóa Bất đối xứng (Asymmetric) lẫn Mã hóa Đối xứng (Symmetric Session Key)?**
  - **Mã hóa Bất đối xứng (RSA / ECDHE):** Rất an toàn để xác thực danh tính Server và thỏa thuận khóa bí mật giữa thanh thiên bạch nhật trên Internet mà kẻ nghe lén không giải mã được, nhưng **phép toán cực nặng CPU và chậm**.
  - **Mã hóa Đối xứng (Session Key — AES):** Rẻ và nhanh hơn hàng trăm lần (có tập lệnh phần cứng AES-NI trên CPU). Vì vậy hai bên chỉ dùng Bất đối xứng đúng 1 lần lúc bắt tay để thống nhất ra **Session Key** (tổng hợp từ `Pre-master Secret` [hoặc `ECDHE Shared Secret`] + `Client Random` + `Server Random`), sau đó toàn bộ payload HTTP được mã hóa bằng Session Key (và có thể xoay vòng khóa định kỳ để tăng bảo mật).

---

## 4. Dịch Vụ Hạ Tầng Mạng & Hành Trình Gõ URL Vào Trình Duyệt (Slides 21–32)

### 4.1. Năm dịch vụ mạng & "Modem nhà mạng 6-trong-1" (Slides 22–24)
- **5 dịch vụ cốt lõi (Slide 22):** `DHCP` (cấp IP/Subnet/Gateway/DNS tự động cho máy mới cắm vào LAN), `DNS` (danh bạ dịch Domain ➔ IP), `Firewall` (tường lửa lọc gói tin ra/vào theo rule), `Proxy Server` (trạm trung gian chuyển tiếp), `FTP Server`.
- **Cục Modem Wi-Fi ở nhà (Slide 24)** thực chất tích hợp **6 vai trò vật lý/logic** trong 1 vỏ nhựa: `Switch` (cổng LAN RJ45) + `Wireless Access Point` (phát sóng Wi-Fi) + `Router` (định tuyến & NAT ra ISP) + `DHCP Server` (cấp `192.168.1.x`) + `Firewall` + `Web Server` (trang cấu hình `http://192.168.1.1`).

### 4.2. Sáu bước chi tiết khi gõ một URL vào trình duyệt (Slides 25–32)
1. **Browser phân tách URL (Slide 26):** Tách `Protocol` (`https://`), `Host/Domain` (`www.domain.com`), `Path` (nếu bỏ trống tự suy diễn về tài nguyên mặc định như `/` hoặc `/index.html`), và `Query Parameters` (`?color=black&sort=newest`).
2. **Phân giải tên miền — DNS Lookup 4 tầng (Slide 27 & 32):**
   - Tầng 1: **Browser DNS Cache** (bộ nhớ đệm ngay trong Chrome/Edge).
   - Tầng 2: **OS Cache & File `hosts`** (`/etc/hosts` trên Linux/macOS hoặc `C:\Windows\System32\drivers\etc\hosts` — mẹo ghi đè tên miền về `127.0.0.1` khi dev local ở Slide 32!).
   - Tầng 3 & 4: Hỏi **DNS Resolver** của ISP/`8.8.8.8`/`1.1.1.1` bằng **Recursive Query**; nếu Resolver chưa cache, nó tự đi hỏi tuần tự (**Iterative Query**) qua 3 cấp: **Root Server (`.`)** ➔ **TLD Server (`.com.`)** ➔ **Authoritative Name Server (`example.com.`)** để lấy IP đích.
3. **Chọn Card mạng & Source IP qua Kernel Routing Table (Slide 28):**
   - Máy tính luôn có nhiều interface (`lo` `127.0.0.1`, Wi-Fi `wlan0`, VPN `tun0`, Docker/WSL `vEthernet`). Hệ điều hành tra bảng định tuyến (`route -n` / `ip route` / `Get-NetRoute`) theo quy tắc **Longest Prefix Match** để quyết định đẩy gói tin ra card mạng nào và gắn IP của card đó làm `Source IP`.
4. **Đóng gói qua Protocol Stack (Slide 29):** Cắt dữ liệu thành từng Segment vừa khung `MTU` và bọc lần lượt HTTP ➔ TCP ➔ IP ➔ Ethernet Frame.
5. **Định tuyến liên vùng trên Internet (Slide 30):** Gói tin nhảy qua hàng chục con Router trung gian giữa các vùng mạng (AS/ISP) dựa trên bảng định tuyến động (OSPF/BGP).
6. **Bắt tay TCP 3-Way (+ TLS) & Truyền HTTP (Slide 31–32):** Thiết lập phiên TCP tin cậy với Server đích, hoàn tất TLS Handshake (nếu `https`), gửi HTTP Request và nhận HTTP Response để render trang web.

---

## 5. Cầu Nối Thực Chiến: Homework Nginx (Slide 35) ➔ `omnipos-finledger-hub`

### 5.1. Tại sao Production luôn đặt Nginx Reverse Proxy (`:80/:443`) đứng trước Backend (`:3000`)?
1. **Bảo vệ vùng Intranet:** Giấu toàn bộ cổng thực của các service nội bộ (`:3000`, `:3001`, `:5432`, `:6379`), chỉ mở duy nhất cổng `80/443` ngoài biên.
2. **Gateway Routing (`gw-routing` — Slide 35):** Một tên miền duy nhất có thể rẽ nhánh `/api/orders/*` về cụm Order Service (`:3001`), `/api/*` về Core API (`:3000`), và `/` về giao diện Frontend — đồng thời triệt tiêu bài toán phức tạp của CORS preflight (`OPTIONS`).
3. **Gánh tải hạ tầng (Offloading):** Chấm dứt mã hóa TLS (TLS Termination), nén `gzip/brotli`, giới hạn băng thông và cân bằng tải (`upstream`) trước khi chạm tới Event Loop đơn luồng của Node.js.

### 5.2. Soi chiếu trực tiếp vào repo thực chiến `omnipos-finledger-hub`
1. **Chuẩn mực khóa Loopback `127.0.0.1` (Slide 5 & 28):**
   - Trong `omnipos-finledger-hub/docker-compose.yaml` (dòng 8): `ports: ["127.0.0.1:5434:5432"]` — khóa chặt cổng Postgres vào card ảo `lo`, ngăn máy lạ cùng mạng Wi-Fi quán cà phê quét thấy cổng DB.
   - Trong `omnipos-finledger-hub/apps/api/src/main.ts` (dòng 52): `await app.listen(process.env.PORT ?? 3101, process.env.HOST ?? '127.0.0.1')` — Backend mặc định chỉ nghe nội bộ để chờ Reverse Proxy đứng trước chuyển tiếp vào.
2. **Bẫy thực chiến cần lưu ý khi đưa `omnipos-finledger-hub` lên sau Nginx (Slide 35):**
   - Khi đặt Nginx trước `apps/api` (`:3101`), địa chỉ TCP `req.socket.remoteAddress` mà NestJS nhìn thấy luôn là IP của Nginx (`127.0.0.1` hoặc `172.18.x.x`), **không phải IP thật của khách hàng**!
   - Để Rate Limiter (Bài 6 Redis) và Audit Log ghi nhận đúng IP người dùng, cấu hình Nginx bắt buộc phải truyền `proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;` VÀ trong `main.ts` của NestJS cần ép kiểu `NestFactory.create<NestExpressApplication>(AppModule, ...)` rồi bật `app.set('trust proxy', 1)` (hoặc `app.getHttpAdapter().getInstance().set('trust proxy', 1)` — chỉ tin tưởng đúng số tầng Proxy nội bộ của mình, tránh bị hacker giả mạo header `X-Forwarded-For`!).
3. **Đóng kết nối TCP êm ái (`app.enableShutdownHooks()` — `main.ts` dòng 29):**
   - Khi container nhận tín hiệu `SIGTERM` lúc deploy mới, Shutdown Hook giúp hoàn tất truy vấn đang dở và gửi gói **TCP `FIN` (4-Way Teardown)** đóng kết nối với PostgreSQL lịch sự, thay vì cắt ngang bằng gói **`RST`** gây lỗi giao dịch treo.

---

## 6. Bảng Lệnh Chẩn Đoán Mạng Thực Chiến (Windows PowerShell & Linux)

| Tình huống cần kiểm tra | Lệnh trên Linux / macOS | Lệnh trên Windows PowerShell |
| :--- | :--- | :--- |
| **Soi trọn bộ TCP connect + TLS Handshake + HTTP Headers** | `curl -v https://example.com` | `curl.exe -v https://example.com` |
| **Phân giải DNS trực tiếp (bỏ qua Browser cache)** | `dig example.com +trace` / `nslookup example.com` | `nslookup example.com 8.8.8.8` / `Resolve-DnsName example.com` |
| **Xem bảng định tuyến Kernel (Slide 28)** | `ip route` hoặc `route -n` | `Get-NetRoute -AddressFamily IPv4` hoặc `route print -4` |
| **Kiểm tra tiến trình nào đang chiếm cổng `:3000` / `:8080`** | `ss -tulpn \| grep 3000` / `lsof -i :3000` | `Get-NetTCPConnection -LocalPort 3000,8080` hoặc `netstat -ano \| findstr :3000` |
| **Đường dẫn file `hosts` để fake DNS (Slide 32)** | `/etc/hosts` | `C:\Windows\System32\drivers\etc\hosts` |

---

## 7. Tài Liệu Tham Khảo Gốc (Slide 34)
1. [Ilya Grigorik — High Performance Browser Networking: Transport Layer Security (TLS)](https://hpbn.co/transport-layer-security-tls/)
2. [Auth0 Blog — The TLS Handshake Explained](https://auth0.com/blog/the-tls-handshake-explained/)
