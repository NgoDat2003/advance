# Buổi 4: Codebase Structure — Kiến Trúc Phân Tầng, Clean Architecture & Domain-Driven Design (DDD)

> **Môn học:** Advance Backend Engineering  
> **Tài liệu gốc:** `Tài Liệu/advanced_backend/4. Codebase Structure.pdf` & `Tài Liệu/advanced_backend/4. Codebase Structure.md` (33 slides)  
> **Sổ tay tương tác HTML:** `reports/advanced_backend/lesson_04_codebase_structure_teacher_guide.html`  
> **Chủ đề chính:** Tiến hóa kiến trúc (Layered, Hexagonal, Onion, Clean, Functional), Bài toán Crossing Boundary (DTO & Repository Inversion), Tổ chức cấu trúc dự án, Strategic & Tactical DDD, và Bài tập thực hành Flight Booking (Slide 32).

---

## 1. Tư Duy Mở Đầu & Ba Câu Hỏi Cốt Lõi (Slides 1–5)

> *“Being deeply loved by someone gives you strength, while loving someone deeply gives you courage.”* — Lao Tzu (Slide 1)

### 1.1. Ba nỗi đau khi Codebase phình to (Slide 3)
1. **Tại sao cấu trúc dự án lại chia như vậy?** Làm theo thói quen hoặc copy template mà không hiểu lý do tồn tại của từng thư mục/tầng.
2. **Khi dự án lớn dần, tại sao càng lúc càng khó quản lý?** Khó tìm logic hiện tại đang nằm ở đâu (*hard to find*) và khi có tính năng mới thì không biết đặt code vào chỗ nào (*hard to place code logic*).
3. **Làm sao biến lý thuyết kiến trúc trừu tượng thành thực tế?** Áp dụng đúng liều lượng: *"Understand all of this, but use only what you need"* (Herberto Graça — Slide 5).

### 1.2. Hai chiều mũi tên bắt buộc phải phân biệt (Slide 5, 11, 13)
- **Runtime Flow of Control (Luồng điều khiển lúc chạy — Hình chữ U trên Slide 5):**
  ```text
  HTTP/CLI Request (UI - Bên trái) ──► Application Core ──► Database/External (Infrastructure - Bên phải)
                                  ◄── Application Core ◄── Trả dữ liệu về
  ```
- **Compile-time Source Code Dependency (Chiều `import` trong code — Slide 11 & 13):**
  ```text
  UI / Controllers (Vòng ngoài) ──imports──► Application / Domain (Vòng trong) ◄──implements── Infrastructure / DB (Vòng ngoài)
  ```
  Nhờ **Dependency Inversion Principle (DIP)**, luồng chạy có thể gọi từ trong ra ngoài (Core gọi lưu DB), nhưng chiều phụ thuộc source code **luôn luôn hướng vào tâm** (Infrastructure phụ thuộc vào Interface của Domain).

---

## 2. Năm Mẫu Kiến Trúc Cốt Lõi (Architectural Patterns — Slides 6–19)

### 2.1. Bảng đối chiếu tổng hợp 5 mẫu kiến trúc

| Mẫu kiến trúc | Slide | Tư tưởng cốt lõi | Ưu điểm (Pros) | Nhược điểm (Cons) & Rủi ro |
| :--- | :---: | :--- | :--- | :--- |
| **1. Layered Architecture** | **6–8** | Chia tầng ngang (`Presentation` ➔ `Business` ➔ `Persistence` ➔ `DB`). Mặc định các tầng là **Closed** (cấm nhảy cóc). Khi có nhiều shared components trong Business, tách thêm **Services Layer (Open)** để Business có thể gọi vào hoặc đi xuyên qua (bypass). | • Đơn giản, dễ hiểu, dựng nhanh.<br>• Dễ test ở quy mô nhỏ. | • Khó mở rộng khi dự án lớn.<br>• Các tầng phụ thuộc dây chuyền từ trên xuống đáy (**DB-driven coupling**). |
| **2. Hexagonal (Ports & Adapters)** | **9–10** | Đẩy toàn bộ I/O ra rìa. Mọi giao tiếp đi qua **Port** (`Interface`) và **Adapter** (`Implementation`). Chia làm **Driving Side** (bên trái: Controller/CLI gọi vào Core) và **Driven Side** (bên phải: Core gọi ra DB/Queue qua Output Port). Dùng Factory/DI để lắp ghép Adapter. | • Loose Coupling.<br>• Test Core độc lập 100% với dịch vụ ngoài.<br>• Dễ dàng thay thế Adapter (đổi DB/3rd-party). | • Tốn thời gian làm quen tư duy Port/Adapter (*Learning Curve*). |
| **3. Onion Architecture** | **11–12** | Tiến hóa từ Layered: đưa **Domain Model** vào tâm, đẩy **Database (Infrastructure)** ra vòng ngoài cùng ngang hàng với UI & Tests. Áp dụng **DIP**: vòng trong tuyệt đối không biết gì về vòng ngoài. | • Đặt trọng tâm vào Domain.<br>• Loose Coupling & Testability cao. | • Độ phức tạp cao (*Complexity*).<br>• Đòi hỏi cả team hiểu rõ DIP. |
| **4. Clean Architecture** | **13–17** | Đóng gói lại (*repack*) Hexagonal + Onion thành 4 vòng đồng tâm: `Entities` ➔ `Use Cases` ➔ `Interface Adapters` ➔ `Frameworks & Drivers`. Quy tắc vàng: **Không bao giờ vi phạm Dependency Inversion** và **không cố định số tầng**. | • Độc lập khỏi Framework, DB, UI.<br>• Dễ bảo trì, dễ chia việc cho team lớn.<br>• Linh hoạt & mở rộng tốt. | • Tốn thời gian dựng khung.<br>• Dễ bị Framework (ORM decorator) xâm lấn.<br>• **Cấm dùng** cho dự án nhỏ (1–3 người) hoặc tool ít nghiệp vụ (Slide 17). |
| **5. Functional Architecture** | **18–19** | **Functional Core, Imperative Shell**: Lõi Domain viết bằng **Pure Function** `f(x) → y` (tất định *deterministic*, không *mutation*, không *I/O*). Toàn bộ I/O bị đẩy ra sát rìa (`I/O ➔ Pure Code ➔ I/O`). | • Tách bạch tuyệt đối **Unit Test** (cho Domain thuần, 0 cần mock) và **Integration Test** (cho Application/I/O). | • Chuyển đổi tư duy từ OOP/Imperative sang FP tốn thời gian.<br>• Ít phổ biến hơn trong công nghiệp. |

---

### 2.2. Hai Bài Toán Crossing Boundary Kinh Điển (Slides 15–16)

#### Bài toán 1: Controller chạm trực tiếp và trả thẳng Entity về Client (Slide 15)
- **Vấn đề:** Nếu `Controller ➔ Entity` và trả nguyên `Entity` (hoặc ORM model) ra HTTP Response:
  1. Làm lộ cấu trúc lưu trữ nội bộ / trường nhạy cảm (ví dụ `passwordHash`, `BigInt`, `Decimal` nội bộ).
  2. Khóa chặt API Contract bên ngoài vào cấu trúc bảng bên trong: sửa 1 cột trong DB làm vỡ ngay ứng dụng Frontend/Mobile.
- **Giải pháp:** Dùng **DTO (Data Transfer Object)** để vận chuyển dữ liệu qua ranh giới giữa `Controller` và tầng nghiệp vụ.

#### Bài toán 2: Domain Layer cần lưu Entity xuống DB Layer (Slide 16)
- **Vấn đề:** Lúc chạy, Domain/Use Case (vòng trong) cần lưu dữ liệu xuống DB (vòng ngoài). Nếu gọi trực tiếp ORM/SQL trong Domain sẽ làm mũi tên `import` chĩa từ trong ra ngoài ➔ **vi phạm Dependency Inversion**.
- **Giải pháp:**
  1. Khai báo **`Repository Interface` (Port)** nằm ở vòng trong (Domain Layer).
  2. Viết class **`RepositoryImpl` (Adapter)** nằm ở vòng ngoài (Infrastructure Layer) `implements` interface đó.

---

### 2.3. Khi nào NÊN và KHÔNG NÊN áp dụng Clean Architecture? (Slide 17)
- **NÊN ÁP DỤNG (`Apply it if`):**
  - Ứng dụng chứa **nhiều logic nghiệp vụ phức tạp** (*Apps carry a lot of business logic*).
  - Dự án **lớn, sống dài hạn, quy mô team lớn** (*Large, long-live projects, large team size*).
- **KHÔNG NÊN ÁP DỤNG (`Do not apply it if`):**
  - **Dự án nhỏ, team nhỏ (1–3 người)** (*Small project, small team 1–3*).
  - **Tools nội bộ, thư viện lõi** không có hoặc có rất ít business logic (*having no / a few of business logic*).

---

## 3. Cấu Trúc Dự Án & Domain-Driven Design (DDD — Slides 20–30)

### 3.1. Strategic Design: Chia tách Domain như thế nào? (Slides 20–25)
1. **Problem Space vs Solution Space (Slide 23):**
   - **Core Subdomain:** Nghiệp vụ cốt lõi tạo lợi thế cạnh tranh sống còn (nơi cần đầu tư Clean Architecture + DDD bài bản nhất).
   - **Supportive Subdomain:** Nghiệp vụ bổ trợ đặc thù nhưng đơn giản (có thể dùng 3-layer/CRUD gọn nhẹ).
   - **Generic Subdomain:** Bài toán chung mọi hệ thống đều cần (Auth, Mail, Logging) ➔ ưu tiên dùng thư viện/dịch vụ sẵn có.
2. **Bounded Context (Ranh giới ngữ cảnh — Slide 24):**
   - Mỗi Bounded Context là một vùng nghiệp vụ độc lập có ngôn ngữ chung riêng. Cùng một từ nhưng bước sang Context khác sẽ mang nghĩa và cấu trúc dữ liệu hoàn toàn khác:
     - **`"Letter"`**: Trong *Post Office (Bưu điện)* là bức thư giấy có trọng lượng, địa chỉ người nhận; trong *Education (Giáo dục)* là một ký tự chữ cái (`A`, `B`, `C`).
     - **`"Credit"`**: Trong *Lending (Tín dụng/Cho vay)* là hạn mức tin cậy mua trước trả sau; trong *Payment/Accounting (Thanh toán/Kế toán)* là tài khoản nhận tiền / bút toán ghi Có.
3. **Collaborative Modeling & Ubiquitous Language (Slide 25):**
   - Developers làm việc trực tiếp với Domain Experts để xây dựng **Ubiquitous Language (Ngôn ngữ chung toàn diện)** và nhúng từ vựng đó thẳng vào tên class, method, biến trong code (ví dụ: `wallet.withdraw(money)`, `flight.reserveSeat()` thay vì `updateStatusFlag2()`).

---

### 3.2. Tactical Design: Các Khối Xây Dựng Trong DDD (Slides 26–28)

| Khối Tactical DDD | Định danh & Trạng thái | Đặc điểm & Quy tắc bắt buộc | Ví dụ trong Slide & Thực tế |
| :--- | :--- | :--- | :--- |
| **Entity** | Có **ID duy nhất** & **Vòng đời (Lifecycle)** | Hai Entity có cùng thuộc tính nhưng khác `ID` là khác nhau. Trạng thái thay đổi theo thời gian. | `User`, `Flight`, `Booking`, `Wallet` |
| **Value Object (VO)** | **Không có ID**, định danh thuần bằng **Giá trị (Value)** | **Bất biến (`Immutable`)**: mọi phép tính (như cộng/trừ tiền) phải trả về thực thể VO mới. Tự kiểm tra tính hợp lệ ngay khi khởi tạo. | `Money(Currency, Amount)`, `Address(Street, PostalCode)`, `SeatNumber` |
| **Aggregate & Aggregate Root** | Cụm `Entity` + `Value Object` gắn kết trong **1 ranh giới Transaction** | Chốt chặn bảo vệ **Business Invariants** (bất biến nghiệp vụ). Bên ngoài **chỉ được phép giữ tham chiếu và gọi hàm qua `Aggregate Root`**, cấm sửa trực tiếp các object con bên trong. | `Booking` (Root quản lý danh sách `BookingItem`), `Wallet` (Root bảo vệ số dư $\ge 0$) |
| **Domain Service** | **Stateless** (Không giữ trạng thái) | Chứa logic nghiệp vụ liên quan đến nhiều Aggregate hoặc không thuộc về riêng một Entity nào. | `BookingService`, `TransferDomainService` |
| **Repository** | Cầu nối lưu trữ Aggregate | **Interface (`BookingRepository`)** đặt tại **Domain Layer**; **Implementation (`BookingRepositoryImpl`)** đặt tại **Infrastructure Layer**. | `BookingRepository` (Domain) $\leftarrow$ `BookingRepositoryImpl` (Infra) |

---

### 3.3. Bốn Tầng Chuẩn Trong DDD (Slide 29) & Recap DIP vs DI (Slide 30)

```text
┌────────────────────────────────────────────────────────────────────────────┐
│ 1. USER INTERFACE LAYER (Presentation: Controllers, Views, CLI)            │
├────────────────────────────────────────────────────────────────────────────┤
│ 2. APPLICATION LAYER (Orchestrator: Điều phối Use Case, mở Transaction,    │
│    gọi Repo lấy Aggregate -> gọi hàm Domain -> lưu lại. KHÔNG chứa rule!)  │
├────────────────────────────────────────────────────────────────────────────┤
│ 3. DOMAIN LAYER (Trái tim: Entities, Value Objects, Aggregates,            │
│    Domain Services, Business Rules/Invariants & Repository Interfaces)     │
├────────────────────────────────────────────────────────────────────────────┤
│ 4. INFRASTRUCTURE LAYER (Hạ tầng kỹ thuật: RepositoryImpl, ORM/Prisma,     │
│    SQL FOR UPDATE, Redis Cache, Message Queue, Mail/SMS Adapters)          │
└────────────────────────────────────────────────────────────────────────────┘
```

- **Phân biệt Dependency Inversion (DIP) vs Dependency Injection (DI) (Slide 30):**
  - **Dependency Inversion (Nguyên lý thiết kế — Principle):** Module cấp cao (`Domain/Application`) không phụ thuộc vào module cấp thấp (`Infrastructure/Prisma`); cả hai cùng phụ thuộc vào **Interface (Port)** nằm ở tầng trong.
  - **Dependency Injection (Kỹ thuật lắp ghép — Technique/Wiring):** Cách truyền (tiêm) instance của `BookingRepositoryImpl` vào constructor của `BookingService` lúc khởi chạy ứng dụng (thông qua IoC Container của NestJS hoặc truyền tay).

---

## 4. Cầu Nối Thực Chiến: Từ Bài 1 (REST) + Bài 3 (Index) ➔ `omnipos-finledger-hub`

### 4.1. Giải đáp câu hỏi cầu nối cuối Bài 3 (Index nằm ở đâu trong NestJS?)
1. **Domain Layer (`domain/entities/*.ts`):** Tuyệt đối **không** đặt `@Index()` hay câu SQL vào đây; Domain chỉ định nghĩa bất biến nghiệp vụ và các hàm truy vấn trên `Repository Interface` (`Port`).
2. **Infrastructure Layer (`prisma/schema.prisma` & `prisma/migrations/*.sql`):** Là nơi định nghĩa Index vật lý (`@@index`, `@@unique`, `CREATE INDEX CONCURRENTLY`).
3. **Ai chịu trách nhiệm chạy `EXPLAIN (ANALYZE, BUFFERS)`?** Mỗi khi thêm một method lọc/tìm kiếm mới vào `Repository Port` ở Domain, kỹ sư viết class `RepositoryImpl` ở Infrastructure bắt buộc phải đối chiếu Index trong Migration và đo `EXPLAIN (ANALYZE, BUFFERS)` trước khi mở PR.

### 4.2. Soi chiếu trực tiếp vào repo `omnipos-finledger-hub`
- **Vi phạm Crossing Boundary (Slide 15):** `ProductsController.findAll()` và `StoresController.findAll()` hiện trả trực tiếp mảng Prisma model (`Promise<Product[]>`, `Promise<Store[]>`) ra thẳng HTTP. Ngược lại, `UsersService.findById()` tuân thủ tốt khi chỉ trả `UserResponseDto` (ẩn `password`).
- **Đánh đổi thực dụng (Slide 17):** Các module danh mục đơn giản (`Products`, `Stores`) chỉ cần bọc thêm Response DTO mà không cần bẻ 4 tầng DDD. Ngược lại, module lõi tài chính `Wallets` (có bất biến số dư không âm `I-01` và bút toán kép `I-02`) rất đáng tách `Money` (Value Object) + `Wallet` (Aggregate Root) + `IWalletRepository` (Port).

---

## 5. Tài Liệu Tham Khảo Gốc (Slide 31)
1. [Uncle Bob — The Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
2. [Increment — Primer on Functional Architecture](https://increment.com/software-architecture/primer-on-functional-architecture/)
3. [Herberto Graça — Explicit Architecture (DDD, Hexagonal, Onion, Clean, CQRS)](https://herbertograca.com/2017/11/16/explicit-architecture-01-ddd-hexagonal-onion-clean-cqrs-how-i-put-it-all-together)
4. [Hexagonal Architecture Example — Digging a Spring Boot Implementation](https://beyondxscratch.com/2020/08/23/hexagonal-architecture-example-digging-a-spring-boot-implementation/)
5. [SSENSE-TECH — Hexagonal Architecture: There Are Always Two Sides to Every Story](https://medium.com/ssense-tech/hexagonal-architecture-there-are-always-two-sides-to-every-story-bc0780ed7d9c)
6. [The Layered Architecture Pattern in Software Architecture](https://medium.com/kayvan-kaseb/the-layered-architecture-pattern-in-software-architecture-324922d381ad)
7. [Netflix TechBlog — Ready for Changes with Hexagonal Architecture](https://netflixtechblog.com/ready-for-changes-with-hexagonal-architecture-b315ec967749)
8. [SSENSE-TECH — Domain-Driven Design: Everything You Always Wanted to Know](https://medium.com/ssense-tech/domain-driven-design-everything-you-always-wanted-to-know-about-it-but-were-afraid-to-ask-a85e7b74497a)
9. [RAA Labs — Part 1: Domain-Driven Design Like a Pro](https://medium.com/raa-labs/part-1-domain-driven-design-like-a-pro-f9e78d081f10)
10. [Tacta — A Decade of DDD, CQRS and Event Sourcing](https://medium.com/tacta/a-decade-of-ddd-cqrs-and-event-sourcing-74edc8211039)
11. [GitHub — Awesome Domain-Driven Design (`heynickc/awesome-ddd`)](https://github.com/heynickc/awesome-ddd)
12. [YouTube Playlist — Domain-Driven Design Deep Dive](https://www.youtube.com/watch?v=fO2T5tRu3DE&list=PLYpjLpq5ZDGtR5nMKGDCa031hx1jVuHXn)

---

## 6. Bài Tập Về Nhà (Homework — Slide 32: Flight Booking)

**Đề bài gốc (Slide 32):** Thiết kế khung codebase áp dụng **Clean Architecture + DDD** cho bài toán **Đặt vé máy bay (Flight Booking)** — kế thừa trực tiếp 3 API từ Bài 1 (`GET /flights`, `POST /bookings` kèm `Idempotency-Key`, `GET /bookings` phân trang Cursor).  
*(Yêu cầu: Thiết kế ở mức High-level gồm cấu trúc packages/folders và chữ ký classes/interfaces, không cần viết code chi tiết bên trong).*

```text
flight-booking/
├── domain/                                  # TẦNG TRONG CÙNG (0 import NestJS / Prisma / Redis)
│   ├── value-objects/
│   │   ├── money.vo.ts                      # Immutable Value Object: Money(amount, currency)
│   │   └── seat-number.vo.ts                # Immutable Value Object: SeatNumber("12A", CabinClass)
│   ├── entities/
│   │   ├── flight.aggregate.ts              # Aggregate Root: Flight (reserveSeat(), releaseSeat())
│   │   ├── booking.aggregate.ts             # Aggregate Root: Booking (confirm(), cancel(), items[])
│   │   └── booking-passenger.entity.ts      # Entity con nằm trong ranh giới Booking Aggregate
│   ├── services/
│   │   └── flight-pricing.domain-service.ts # Stateless Domain Service tính giá vé theo hạng/mùa
│   └── repositories/
│       ├── flight.repository.port.ts        # Output Port: IFlightRepository
│       └── booking.repository.port.ts       # Output Port: IBookingRepository
├── application/                             # TẦNG ĐIỀU PHỐI USE CASE (Orchestrator - 0 chứa rule)
│   ├── dto/
│   │   ├── book-flight.command.ts           # Input DTO truyền vào Use Case
│   │   └── booking-result.dto.ts            # Output DTO trả ra khỏi Use Case
│   └── use-cases/
│       ├── search-flights.use-case.ts       # Điều phối tìm chuyến bay
│       ├── book-flight.use-case.ts          # Check IdempotencyPort -> lock Flight -> tạo Booking -> lưu
│       └── get-booking-history.use-case.ts  # Điều phối lấy lịch sử đặt vé theo Cursor
├── infrastructure/                          # DRIVEN ADAPTERS (Thực thi kỹ thuật bên ngoài)
│   ├── persistence/
│   │   ├── prisma-flight.repository.ts      # Adapter implements IFlightRepository (SELECT FOR UPDATE)
│   │   └── prisma-booking.repository.ts     # Adapter implements IBookingRepository (Cursor + Index)
│   └── idempotency/
│       └── redis-idempotency.adapter.ts     # Adapter lưu Idempotency-Key (SET NX EX)
└── presentation/                            # DRIVING ADAPTERS (Cổng giao tiếp HTTP/REST)
    ├── http/
    │   ├── flight-booking.controller.ts     # Nhận Request, gọi UseCase, trả Response DTO
    │   └── dto/
    │       ├── book-flight-request.dto.ts   # Validate body + đọc header Idempotency-Key
    │       └── booking-response.dto.ts      # Chuẩn hóa JSON trả về Client (Crossing Boundary)
```
