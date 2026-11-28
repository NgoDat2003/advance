// ============================================================================
// BỘ KIỂM ĐỊNH 5 CỔNG LAB BÀI 4: CODEBASE STRUCTURE (Flight Booking - Slide 32)
// Chạy trực tiếp:
//   node --no-warnings --experimental-strip-types labs/lesson-04-codebase-structure/check-lab.ts
// hoặc:
//   npm --prefix labs/lesson-04-codebase-structure test
// ============================================================================

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { Money } from './domain/money.vo.ts';
import { Flight } from './domain/flight.aggregate.ts';
import { SearchFlightsUseCase } from './app/search-flights.use-case.ts';
import { BookFlightUseCase } from './app/book-flight.use-case.ts';
import {
  InMemoryBookingRepository,
  InMemoryFlightRepository,
} from './infrastructure/in-memory.adapter.ts';
import { JsonFileFlightRepository } from './infrastructure/json-file.adapter.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

type GateStatus = 'PASS' | 'TODO' | 'FAIL';

interface GateResult {
  gate: string;
  status: GateStatus;
  detail: string;
}

const results: GateResult[] = [];

async function runGate(name: string, fn: () => Promise<void> | void): Promise<void> {
  try {
    await fn();
    results.push({ gate: name, status: 'PASS', detail: 'Đạt chuẩn 100%' });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.startsWith('TODO_STEP_')) {
      results.push({ gate: name, status: 'TODO', detail: `Đang chờ hoàn thành: ${msg}` });
    } else {
      results.push({ gate: name, status: 'FAIL', detail: msg });
    }
  }
}

// ----------------------------------------------------------------------------
// CỔNG 0: Kiểm định Kiến trúc & Dependency Inversion (Slide 11, 16, 27)
// ----------------------------------------------------------------------------
await runGate('Cổng 0 — Ranh giới Domain tinh khiết (DIP)', () => {
  const domainDir = path.join(__dirname, 'domain');
  const domainFiles = fs.readdirSync(domainDir).filter((f) => f.endsWith('.ts'));
  assert.ok(domainFiles.length >= 4, 'Thiếu file trong thư mục domain/');

  const forbiddenPatterns = [
    /\bfrom\s+['"]\.\.\/api\//,
    /\bfrom\s+['"]\.\.\/app\//,
    /\bfrom\s+['"]\.\.\/infrastructure\//,
    /\bfrom\s+['"]node:(http|fs|net)\b/,
  ];

  for (const file of domainFiles) {
    const source = fs.readFileSync(path.join(domainDir, file), 'utf8');
    for (const pattern of forbiddenPatterns) {
      assert.equal(
        pattern.test(source),
        false,
        `Vi phạm Clean Architecture: domain/${file} import ngược ra tầng ngoài (${pattern})!`
      );
    }
  }
});

// ----------------------------------------------------------------------------
// CỔNG 1: Bước 1 — Value Object `Money` bất biến (Slide 26)
// ----------------------------------------------------------------------------
await runGate('Cổng 1 — Bước 1/3: Value Object Money (domain/money.vo.ts)', () => {
  const base = Money.of(1_500_000, 'VND');
  assert.equal(base.amount, 1_500_000);
  assert.equal(base.currency, 'VND');

  assert.throws(() => Money.of(-100, 'VND'), /INVALID_MONEY_AMOUNT/, 'Phải chặn số tiền âm');
  assert.throws(() => Money.of(Number.NaN, 'VND'), /INVALID_MONEY_AMOUNT/, 'Phải chặn NaN');

  const tax = Money.of(200_000, 'VND');
  const sum = base.add(tax);
  assert.equal(sum.amount, 1_700_000, 'Cộng tiền sai');
  assert.equal(base.amount, 1_500_000, 'Vi phạm Immutability: đối tượng Money gốc bị biến đổi!');
  assert.notStrictEqual(sum, base, 'add() phải trả về instance Money mới');

  const usd = Money.of(100, 'USD');
  assert.throws(() => base.add(usd), /CURRENCY_MISMATCH/, 'Phải chặn cộng VND với USD');

  const triple = base.multiply(3);
  assert.equal(triple.amount, 4_500_000, 'Nhân tiền với số ghế sai');
  assert.equal(base.amount, 1_500_000, 'multiply() không được sửa đối tượng Money gốc');
  assert.throws(() => base.multiply(0), /INVALID_MULTIPLIER/, 'Phải chặn hệ số nhân <= 0');
  assert.throws(() => base.multiply(1.5), /INVALID_MULTIPLIER/, 'Số ghế nhân phải là số nguyên');
});

// ----------------------------------------------------------------------------
// CỔNG 2: Bước 2 — Aggregate Root `Flight.reserveSeats` (Slide 27)
// ----------------------------------------------------------------------------
await runGate('Cổng 2 — Bước 2/3: Aggregate Root Flight (domain/flight.aggregate.ts)', () => {
  const flight = new Flight({
    id: 'FL-01',
    code: 'VN214',
    route: 'SGN -> HAN',
    basePrice: Money.of(1_500_000, 'VND'),
    internalAirlineCostVnd: 900_000,
    seatCodes: ['1A', '1B', '2A', '2B'],
  });

  assert.throws(
    () => flight.reserveSeats([]),
    /INVALID_SEAT_SELECTION/,
    'Phải chặn mảng ghế rỗng'
  );
  assert.throws(
    () => flight.reserveSeats(['1A', '1A']),
    /INVALID_SEAT_SELECTION/,
    'Phải chặn gửi trùng ghế trong cùng 1 request'
  );
  assert.throws(
    () => flight.reserveSeats(['99Z']),
    /SEAT_NOT_EXIST/,
    'Phải chặn mã ghế không tồn tại trên máy bay'
  );

  flight.reserveSeats(['1A', '1B']);
  assert.deepEqual(flight.availableSeats, ['2A', '2B']);

  // Kiểm tra tính nguyên tử (All-or-Nothing): đặt ['2A', '1A'] thì '1A' đã có chủ
  // -> phải ném SEAT_ALREADY_TAKEN VÀ ghế '2A' vẫn phải còn trống!
  assert.throws(
    () => flight.reserveSeats(['2A', '1A']),
    /SEAT_ALREADY_TAKEN/,
    'Phải chặn đặt lại ghế đã có người giữ'
  );
  assert.equal(
    flight.availableSeats.includes('2A'),
    true,
    'Lỗi All-or-Nothing: request thất bại ở ghế 1A nhưng ghế 2A lại bị đánh dấu đã đặt!'
  );
});

// ----------------------------------------------------------------------------
// CỔNG 3: Bước 3 — Orchestrator `BookFlightUseCase` & DTO Boundary (Slide 15, 29)
// ----------------------------------------------------------------------------
await runGate('Cổng 3 — Bước 3/3: BookFlightUseCase & DTO (app/book-flight.use-case.ts)', async () => {
  const flightRepo = new InMemoryFlightRepository([
    new Flight({
      id: 'FL-VN214',
      code: 'VN214',
      route: 'SGN -> HAN',
      basePrice: Money.of(1_500_000, 'VND'),
      internalAirlineCostVnd: 920_000,
      seatCodes: ['1A', '1B', '2A'],
    }),
  ]);
  const bookingRepo = new InMemoryBookingRepository();

  // Kiểm tra luôn Use Case làm mẫu SearchFlightsUseCase
  const searchUseCase = new SearchFlightsUseCase(flightRepo);
  const summaries = await searchUseCase.execute();
  assert.equal(summaries.length, 1);
  assert.equal(
    'internalAirlineCostVnd' in (summaries[0] as unknown as Record<string, unknown>),
    false,
    'Lộ trường nhạy cảm internalAirlineCostVnd ra ngoài DTO!'
  );

  const bookUseCase = new BookFlightUseCase(flightRepo, bookingRepo);

  await assert.rejects(
    () => bookUseCase.execute({ userId: 'user-dat', flightId: 'KHONG-TON-TAI', seats: ['1A'] }),
    /FLIGHT_NOT_FOUND/,
    'Phải ném FLIGHT_NOT_FOUND khi sai mã chuyến bay'
  );

  const dto = await bookUseCase.execute({
    userId: 'user-dat',
    flightId: 'FL-VN214',
    seats: ['1A', '1B'],
  });

  assert.ok(dto.bookingId && dto.bookingId.length > 0, 'Thiếu bookingId');
  assert.equal(dto.userId, 'user-dat');
  assert.equal(dto.flightId, 'FL-VN214');
  assert.deepEqual(dto.seats, ['1A', '1B']);
  assert.equal(dto.totalAmount, 3_000_000, 'Tổng tiền 2 ghế phải bằng 3.000.000 VND');
  assert.equal(dto.currency, 'VND');
  assert.equal(dto.status, 'CONFIRMED');
  assert.equal(
    'internalAirlineCostVnd' in (dto as unknown as Record<string, unknown>),
    false,
    'BookingResponseDto không được lộ thông tin nội bộ của Entity!'
  );

  const savedBookings = await bookingRepo.findByUserId('user-dat');
  assert.equal(savedBookings.length, 1, 'Quên gọi bookingRepo.save(booking)!');

  const updatedFlight = await flightRepo.findById('FL-VN214');
  assert.deepEqual(
    updatedFlight?.availableSeats,
    ['2A'],
    'Quên gọi flightRepo.save(flight) sau khi giữ ghế!'
  );
});

// ----------------------------------------------------------------------------
// CỔNG 4: Hexagonal Adapter Swap — Đổi RAM sang JSON File 0 sửa Domain/App (Slide 9)
// ----------------------------------------------------------------------------
await runGate('Cổng 4 — Hoán đổi Adapter InMemory -> JsonFile (Hexagonal)', async () => {
  const tempDbFile = path.join(__dirname, 'flights-db-test.json.tmp');
  try {
    if (fs.existsSync(tempDbFile)) fs.unlinkSync(tempDbFile);

    const jsonFlightRepo = new JsonFileFlightRepository(tempDbFile, [
      {
        id: 'FL-HEX-01',
        code: 'QH102',
        route: 'SGN -> PQC',
        priceAmount: 1_200_000,
        currency: 'VND',
        internalAirlineCostVnd: 700_000,
        seatCodes: ['1A', '1B'],
        bookedSeats: [],
      },
    ]);
    const bookingRepo = new InMemoryBookingRepository();

    // Cắm thẳng JsonFileFlightRepository vào CÙNG BookFlightUseCase mà không sửa 1 dòng nào!
    const bookUseCase = new BookFlightUseCase(jsonFlightRepo, bookingRepo);
    const res = await bookUseCase.execute({
      userId: 'user-dat',
      flightId: 'FL-HEX-01',
      seats: ['1A'],
    });
    assert.equal(res.totalAmount, 1_200_000);

    // Đọc lại từ một instance JsonFileFlightRepository mới tinh để chắc chắn đã ghi xuống đĩa
    const reloadedRepo = new JsonFileFlightRepository(tempDbFile);
    const reloadedFlight = await reloadedRepo.findById('FL-HEX-01');
    assert.deepEqual(reloadedFlight?.bookedSeats, ['1A']);
    assert.deepEqual(reloadedFlight?.availableSeats, ['1B']);
  } finally {
    if (fs.existsSync(tempDbFile)) fs.unlinkSync(tempDbFile);
  }
});

// ----------------------------------------------------------------------------
// IN BẢNG KẾT QUẢ
// ----------------------------------------------------------------------------
console.log('\n======================================================================');
console.log('  BẢNG KIỂM ĐỊNH LAB BÀI 4 — CLEAN ARCHITECTURE & DDD FLIGHT BOOKING');
console.log('======================================================================');
for (const r of results) {
  const icon = r.status === 'PASS' ? '✅ [PASS]' : r.status === 'TODO' ? '⏳ [TODO]' : '❌ [FAIL]';
  console.log(`${icon} ${r.gate}`);
  if (r.status !== 'PASS') {
    console.log(`          ↳ ${r.detail}`);
  }
}
console.log('======================================================================');

const passCount = results.filter((r) => r.status === 'PASS').length;
const failCount = results.filter((r) => r.status === 'FAIL').length;

if (passCount === results.length) {
  console.log(`🎉 XUẤT SẮC! Vượt qua trọn vẹn ${passCount}/${results.length} cổng kiểm định!\n`);
  process.exit(0);
} else {
  console.log(`📌 Tiến độ hiện tại: ${passCount}/${results.length} cổng PASS.\n`);
  process.exit(failCount > 0 ? 1 : 0);
}
