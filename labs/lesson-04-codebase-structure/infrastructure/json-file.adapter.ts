// ============================================================================
// [LÀM MẪU] TẦNG INFRASTRUCTURE — ADAPTER #2: JSON FILE PERSISTENCE (Slide 9)
// Chứng minh sức mạnh của Hexagonal (Ports & Adapters):
// Cắm Adapter lưu ra đĩa cứng (flights-db.json) thay cho InMemoryAdapter mà
// KHÔNG CẦN SỬA DÙ CHỈ 1 DÒNG CODE trong `domain/` hay `app/`!
// ============================================================================

import fs from 'node:fs';
import { Money, type Currency } from '../domain/money.vo.ts';
import { Flight } from '../domain/flight.aggregate.ts';
import type { FlightRepository } from '../domain/repositories.port.ts';

interface FlightRowJson {
  id: string;
  code: string;
  route: string;
  priceAmount: number;
  currency: Currency;
  internalAirlineCostVnd: number;
  seatCodes: string[];
  bookedSeats: string[];
}

export class JsonFileFlightRepository implements FlightRepository {
  private readonly dbFilePath: string;

  constructor(dbFilePath: string, initialRows?: FlightRowJson[]) {
    this.dbFilePath = dbFilePath;
    if (initialRows && !fs.existsSync(dbFilePath)) {
      fs.writeFileSync(dbFilePath, JSON.stringify(initialRows, null, 2), 'utf8');
    }
  }

  private readRows(): FlightRowJson[] {
    if (!fs.existsSync(this.dbFilePath)) return [];
    return JSON.parse(fs.readFileSync(this.dbFilePath, 'utf8')) as FlightRowJson[];
  }

  private toDomain(row: FlightRowJson): Flight {
    return new Flight({
      id: row.id,
      code: row.code,
      route: row.route,
      basePrice: Money.of(row.priceAmount, row.currency),
      internalAirlineCostVnd: row.internalAirlineCostVnd,
      seatCodes: row.seatCodes,
      bookedSeats: row.bookedSeats,
    });
  }

  async findAll(): Promise<Flight[]> {
    return this.readRows().map((r) => this.toDomain(r));
  }

  async findById(flightId: string): Promise<Flight | null> {
    const row = this.readRows().find((r) => r.id === flightId);
    return row ? this.toDomain(row) : null;
  }

  async save(flight: Flight): Promise<void> {
    const rows = this.readRows();
    const updatedRow: FlightRowJson = {
      id: flight.id,
      code: flight.code,
      route: flight.route,
      priceAmount: flight.basePrice.amount,
      currency: flight.basePrice.currency,
      internalAirlineCostVnd: flight.internalAirlineCostVnd,
      seatCodes: [...flight.availableSeats, ...flight.bookedSeats].sort(),
      bookedSeats: flight.bookedSeats,
    };
    const idx = rows.findIndex((r) => r.id === flight.id);
    if (idx >= 0) rows[idx] = updatedRow;
    else rows.push(updatedRow);
    fs.writeFileSync(this.dbFilePath, JSON.stringify(rows, null, 2), 'utf8');
  }
}
