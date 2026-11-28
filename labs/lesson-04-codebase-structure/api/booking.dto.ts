// ============================================================================
// [LÀM MẪU] DATA TRANSFER OBJECTS — CROSSING BOUNDARY #1 (Slide 15)
// Cấm trả trực tiếp Entity `Flight` ra Client vì `Flight` chứa trường nhạy cảm
// `internalAirlineCostVnd` (chi phí nội bộ hãng bay). Phải đóng gói qua DTO!
// ============================================================================

export interface FlightSummaryDto {
  id: string;
  code: string;
  route: string;
  priceAmount: number;
  currency: string;
  availableSeats: string[];
}

export interface BookFlightInputDto {
  userId: string;
  flightId: string;
  seats: string[];
}

export interface BookingResponseDto {
  bookingId: string;
  userId: string;
  flightId: string;
  seats: readonly string[];
  totalAmount: number;
  currency: string;
  status: string;
}
