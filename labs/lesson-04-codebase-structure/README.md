# Lab Bài 4: Codebase Structure — Flight Booking (Clean Architecture + DDD)

Bài thực hành bám sát **Slide 26–32** (Bài toán *Flight Booking*) và cấu trúc 4 thư mục **`api / app / domain / infrastructure`** trong video bài giảng của thầy (`com.roninhub.airbnb`).

Chạy trực tiếp trên **Node.js 22** (`--experimental-strip-types`), **0 thư viện ngoài**, không cần `npm install`.

---

## 1. Cấu trúc 4 Tầng Chuẩn Bài Giảng

```text
labs/lesson-04-codebase-structure/
├── api/                              # Driving Side (Front Door - Slide 9 & 15)
│   ├── booking.dto.ts                # [Làm mẫu] Input/Output DTO (ẩn internalAirlineCostVnd)
│   └── http-server.ts                # [Làm mẫu] HTTP Server cổng 3004 + Factory chọn Adapter
├── app/                              # Application Layer — Nhạc trưởng (Slide 29)
│   ├── search-flights.use-case.ts    # [Làm mẫu hoàn chỉnh] Tra cứu chuyến bay -> FlightSummaryDto
│   └── book-flight.use-case.ts       # [TODO(Đạt) Bước 3/3] Điều phối đặt vé máy bay
├── domain/                           # Trái tim nghiệp vụ — 0 import hạ tầng (Slide 16, 26–28)
│   ├── money.vo.ts                   # [TODO(Đạt) Bước 1/3] Value Object Money bất biến
│   ├── flight.aggregate.ts           # [TODO(Đạt) Bước 2/3] Aggregate Root Flight giữ ghế
│   ├── booking.entity.ts             # [Làm mẫu] Entity Booking có ID & vòng đời trạng thái
│   └── repositories.port.ts          # [Làm mẫu] Output Ports (FlightRepository, BookingRepository)
├── infrastructure/                   # Driven Side — Concrete Adapters (Slide 9 & 27)
│   ├── in-memory.adapter.ts          # [Làm mẫu] Adapter #1 lưu trên RAM (test 2ms)
│   └── json-file.adapter.ts          # [Làm mẫu] Adapter #2 lưu xuống file JSON trên ổ cứng
└── check-lab.ts                      # Bộ chấm tự động 5 cổng (DIP, VO, Aggregate, UseCase, Swap Adapter)
```

---

## 2. Lộ trình Thực hành ("Làm Mẫu -> Tự Làm" 3 Bước Ngắn)

1. **Đọc bài mẫu trước (2 phút)**: Mở `app/search-flights.use-case.ts` và `domain/repositories.port.ts` để thấy cách Use Case chỉ gọi `interface` ở `domain/` và bọc kết quả bằng `FlightSummaryDto` (che kín trường nhạy cảm `internalAirlineCostVnd`).
2. **Bước 1 (`domain/money.vo.ts`)**: Viết ~10 dòng hoàn thiện Value Object `Money` (`of`, `add`, `multiply`) đảm bảo tính **bất biến (Immutability)**.
3. **Bước 2 (`domain/flight.aggregate.ts`)**: Viết ~12 dòng trong `reserveSeats(requestedSeats)` để **Aggregate Root** chặn ghế ảo và chống bán trùng ghế theo nguyên tắc *All-or-Nothing*.
4. **Bước 3 (`app/book-flight.use-case.ts`)**: Viết ~15 dòng đóng vai **Nhạc trưởng (Orchestrator)** nối `FlightRepository` -> `Flight.reserveSeats` -> `Money.multiply` -> `Booking` -> trả về `BookingResponseDto`.

---

## 3. Cách Kiểm Chứng Thực Chiến (Terminal + Postman / Thunder Client / cURL)

### Cách 1: Chạy bộ chấm 5 cổng trên Terminal
```powershell
npm --prefix labs/lesson-04-codebase-structure test
```

### Cách 2: Bật HTTP Server cổng `3004` & bắn bằng Postman / Thunder Client / cURL
```powershell
# Chế độ 1: Chạy với InMemoryAdapter (mặc định)
npm --prefix labs/lesson-04-codebase-structure start

# Chế độ 2: Hoán đổi sang JsonFileAdapter (0 sửa 1 dòng Domain/App!)
$env:ADAPTER="json"; npm --prefix labs/lesson-04-codebase-structure start
```

Thử gọi trên **Postman / Thunder Client** hoặc **PowerShell**:
- **Xem danh sách chuyến bay (`200 OK` — kiểm tra xem `internalAirlineCostVnd` đã bị ẩn chưa):**
  ```powershell
  Invoke-RestMethod http://localhost:3004/api/flights | ConvertTo-Json -Depth 5
  ```
- **Đặt 2 ghế `1A, 1B` (`201 Created` -> lần 2 bấm lại nhận ngay `409 Conflict - SEAT_ALREADY_TAKEN`):**
  ```powershell
  Invoke-RestMethod -Method POST -Uri http://localhost:3004/api/bookings `
    -ContentType "application/json" `
    -Body '{"userId":"dat-01","flightId":"FL-VN214","seats":["1A","1B"]}'
  ```
