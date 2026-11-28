// ============================================================================
// [LÀM MẪU] TẦNG DOMAIN — REPOSITORY INTERFACES / OUTPUT PORTS (Slide 16 & 27)
// Nguyên văn Slide 27:
// "All repository interface definitions should reside in the Domain Layer,
//  but their concrete implementations belong in the Infrastructure Layer."
// ============================================================================

import { Flight } from './flight.aggregate.ts';
import { Booking } from './booking.entity.ts';

export interface FlightRepository {
  findAll(): Promise<Flight[]>;
  findById(flightId: string): Promise<Flight | null>;
  save(flight: Flight): Promise<void>;
}

export interface BookingRepository {
  save(booking: Booking): Promise<void>;
  findByUserId(userId: string): Promise<Booking[]>;
}
