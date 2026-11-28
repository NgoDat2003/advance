// ============================================================================
// [PHẦN 1 - LÀM MẪU HOÀN CHỈNH] TẦNG APP — SEARCH FLIGHTS USE CASE (Slide 15 & 29)
// Đọc kỹ file mẫu này (chỉ 25 dòng) để thấy rõ vai trò Nhạc trưởng (Orchestrator):
// 1. Chỉ nhận `FlightRepository` (Interface ở domain/) -> Đạt chuẩn DIP (Slide 16).
// 2. Map sang `FlightSummaryDto` -> Ẩn sạch `internalAirlineCostVnd` (Slide 15).
// ============================================================================

import type { FlightRepository } from '../domain/repositories.port.ts';
import type { FlightSummaryDto } from '../api/booking.dto.ts';

export class SearchFlightsUseCase {
  private readonly flightRepo: FlightRepository;

  constructor(flightRepo: FlightRepository) {
    this.flightRepo = flightRepo;
  }

  async execute(): Promise<FlightSummaryDto[]> {
    const flights = await this.flightRepo.findAll();
    return flights.map((f) => ({
      id: f.id,
      code: f.code,
      route: f.route,
      priceAmount: f.basePrice.amount,
      currency: f.basePrice.currency,
      availableSeats: f.availableSeats,
    }));
  }
}
