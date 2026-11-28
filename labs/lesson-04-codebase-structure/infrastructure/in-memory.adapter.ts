// ============================================================================
// [LÀM MẪU] TẦNG INFRASTRUCTURE — ADAPTER #1: IN-MEMORY (Slide 9, 16, 27)
// Dùng khi chạy Unit Test trong 2ms mà không cần chạm ổ cứng hay bật Docker DB!
// ============================================================================

import { Flight } from '../domain/flight.aggregate.ts';
import { Booking } from '../domain/booking.entity.ts';
import type { BookingRepository, FlightRepository } from '../domain/repositories.port.ts';

export class InMemoryFlightRepository implements FlightRepository {
  private readonly store = new Map<string, Flight>();

  constructor(seedFlights: Flight[] = []) {
    for (const f of seedFlights) {
      this.store.set(f.id, f);
    }
  }

  async findAll(): Promise<Flight[]> {
    return [...this.store.values()];
  }

  async findById(flightId: string): Promise<Flight | null> {
    return this.store.get(flightId) ?? null;
  }

  async save(flight: Flight): Promise<void> {
    this.store.set(flight.id, flight);
  }
}

export class InMemoryBookingRepository implements BookingRepository {
  private readonly bookings: Booking[] = [];

  async save(booking: Booking): Promise<void> {
    this.bookings.push(booking);
  }

  async findByUserId(userId: string): Promise<Booking[]> {
    return this.bookings.filter((b) => b.userId === userId);
  }
}
