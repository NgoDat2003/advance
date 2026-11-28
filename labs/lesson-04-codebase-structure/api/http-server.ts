// ============================================================================
// [LÀM MẪU] TẦNG API — DRIVING ADAPTER + ADAPTER FACTORY (Slide 9, 15, 29)
// Chạy server:
//   - Dùng RAM (In-Memory):  npm --prefix labs/lesson-04-codebase-structure start
//   - Đổi sang ổ cứng JSON:  ADAPTER=json npm --prefix labs/lesson-04-codebase-structure start
// Mặc định lắng nghe tại http://localhost:3004 (test bằng Postman / Thunder Client / cURL).
// ============================================================================

import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Money } from '../domain/money.vo.ts';
import { Flight } from '../domain/flight.aggregate.ts';
import type { FlightRepository } from '../domain/repositories.port.ts';
import { SearchFlightsUseCase } from '../app/search-flights.use-case.ts';
import { BookFlightUseCase } from '../app/book-flight.use-case.ts';
import {
  InMemoryBookingRepository,
  InMemoryFlightRepository,
} from '../infrastructure/in-memory.adapter.ts';
import { JsonFileFlightRepository } from '../infrastructure/json-file.adapter.ts';
import type { BookFlightInputDto } from './booking.dto.ts';

const PORT = Number(process.env.PORT ?? 3004);
const ADAPTER_MODE = (process.env.ADAPTER ?? 'memory').toLowerCase();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const JSON_DB_PATH = path.join(__dirname, '..', 'flights-db.json.tmp');

interface AppContext {
  searchFlights: SearchFlightsUseCase;
  bookFlight: BookFlightUseCase;
}

let cachedContext: AppContext | null = null;

/**
 * Factory for Adapters (Slide 9 — Hexagonal Architecture):
 * Khởi tạo lười (lazy) ở request đầu tiên để server vẫn bật lên được ngay cả khi
 * học viên chưa gõ xong Bước 1 (`Money.of`).
 */
function getAppContext(): AppContext {
  if (cachedContext) return cachedContext;

  let flightRepo: FlightRepository;
  if (ADAPTER_MODE === 'json') {
    flightRepo = new JsonFileFlightRepository(JSON_DB_PATH, [
      {
        id: 'FL-VN214',
        code: 'VN214',
        route: 'SGN -> HAN',
        priceAmount: 1_500_000,
        currency: 'VND',
        internalAirlineCostVnd: 920_000,
        seatCodes: ['1A', '1B', '2A', '2B'],
        bookedSeats: [],
      },
      {
        id: 'FL-VJ120',
        code: 'VJ120',
        route: 'SGN -> DAD',
        priceAmount: 950_000,
        currency: 'VND',
        internalAirlineCostVnd: 580_000,
        seatCodes: ['1A', '1B', '1C'],
        bookedSeats: ['1A'],
      },
    ]);
  } else {
    flightRepo = new InMemoryFlightRepository([
      new Flight({
        id: 'FL-VN214',
        code: 'VN214',
        route: 'SGN -> HAN',
        basePrice: Money.of(1_500_000, 'VND'),
        internalAirlineCostVnd: 920_000,
        seatCodes: ['1A', '1B', '2A', '2B'],
      }),
      new Flight({
        id: 'FL-VJ120',
        code: 'VJ120',
        route: 'SGN -> DAD',
        basePrice: Money.of(950_000, 'VND'),
        internalAirlineCostVnd: 580_000,
        seatCodes: ['1A', '1B', '1C'],
        bookedSeats: ['1A'],
      }),
    ]);
  }

  const bookingRepo = new InMemoryBookingRepository();
  cachedContext = {
    searchFlights: new SearchFlightsUseCase(flightRepo),
    bookFlight: new BookFlightUseCase(flightRepo, bookingRepo),
  };
  return cachedContext;
}

function sendJson(res: http.ServerResponse, statusCode: number, payload: unknown): void {
  res.writeHead(statusCode, { 'content-type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload, null, 2));
}

function readJsonBody(req: http.IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
    });
    req.on('end', () => {
      try {
        resolve(raw ? (JSON.parse(raw) as Record<string, unknown>) : {});
      } catch {
        reject(new Error('INVALID_JSON_BODY'));
      }
    });
    req.on('error', reject);
  });
}

function mapDomainErrorToHttpStatus(code: string): number {
  if (code.startsWith('TODO_STEP_')) return 501;
  if (code === 'FLIGHT_NOT_FOUND') return 404;
  if (code === 'SEAT_ALREADY_TAKEN') return 409;
  if (
    code.startsWith('INVALID_') ||
    code === 'EMPTY_SEATS' ||
    code === 'SEAT_NOT_EXIST' ||
    code === 'CURRENCY_MISMATCH'
  ) {
    return 400;
  }
  return 500;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', `http://localhost:${PORT}`);

  try {
    if (req.method === 'GET' && url.pathname === '/api/flights') {
      const { searchFlights } = getAppContext();
      const flights = await searchFlights.execute();
      sendJson(res, 200, { adapter: ADAPTER_MODE, data: flights });
      return;
    }

    if (req.method === 'POST' && url.pathname === '/api/bookings') {
      const body = await readJsonBody(req);
      const input: BookFlightInputDto = {
        userId: String(body.userId ?? ''),
        flightId: String(body.flightId ?? ''),
        seats: Array.isArray(body.seats) ? body.seats.map(String) : [],
      };
      const { bookFlight } = getAppContext();
      const result = await bookFlight.execute(input);
      sendJson(res, 201, { adapter: ADAPTER_MODE, data: result });
      return;
    }

    sendJson(res, 404, {
      error: 'ROUTE_NOT_FOUND',
      endpoints: ['GET /api/flights', 'POST /api/bookings'],
    });
  } catch (err) {
    const code = err instanceof Error ? err.message : 'UNKNOWN_ERROR';
    const status = mapDomainErrorToHttpStatus(code);
    sendJson(res, status, {
      error: code,
      hint: code.startsWith('TODO_STEP_')
        ? 'Hãy hoàn thành khối TODO(Đạt) tương ứng rồi gọi lại API nhé!'
        : undefined,
    });
  }
});

server.listen(PORT, () => {
  console.log(
    `[Flight Booking Lab - Bài 4] Server đang chạy tại http://localhost:${PORT} (Adapter: ${ADAPTER_MODE})`
  );
  console.log('  • GET  http://localhost:' + PORT + '/api/flights');
  console.log('  • POST http://localhost:' + PORT + '/api/bookings');
});
