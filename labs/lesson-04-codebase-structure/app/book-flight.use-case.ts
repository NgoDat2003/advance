// ============================================================================
// [PHẦN TỰ LÀM - BƯỚC 3/3] TẦNG APP — BOOK FLIGHT ORCHESTRATOR (Slide 15, 16, 29)
// Nguyên văn Slide 29:
// "Application Layer: an orchestrator of domain work, it does not know domain rules."
// -> KHÔNG tự viết if/else kiểm tra trùng ghế hay phép nhân tiền ở đây!
//    Hãy gọi đúng các hàm của `Flight` và `Money` trong `domain/`!
// ============================================================================

import crypto from 'node:crypto';
import { Booking } from '../domain/booking.entity.ts';
import type { BookingRepository, FlightRepository } from '../domain/repositories.port.ts';
import type { BookFlightInputDto, BookingResponseDto } from '../api/booking.dto.ts';

export class BookFlightUseCase {
  private readonly flightRepo: FlightRepository;
  private readonly bookingRepo: BookingRepository;

  constructor(flightRepo: FlightRepository, bookingRepo: BookingRepository) {
    this.flightRepo = flightRepo;
    this.bookingRepo = bookingRepo;
  }

  // --------------------------------------------------------------------------
  // [Nấc 0 — Lót phao mặc định cho TODO(Đạt) #3]
  // (1) Luồng 4 bước điều phối chuẩn Nhạc trưởng (Orchestrator):
  //   - Bước 1: Lấy chuyến bay qua Port: `const flight = await this.flightRepo.findById(input.flightId);`
  //     Nếu `!flight` thì `throw new Error('FLIGHT_NOT_FOUND');`
  //   - Bước 2 (Gọi Domain thực thi luật!):
  //     + Giữ ghế: `flight.reserveSeats(input.seats);`
  //     + Tính tổng tiền qua Value Object: `const totalPrice = flight.basePrice.multiply(input.seats.length);`
  //     + Tạo Entity `Booking`: `const booking = new Booking({ id: crypto.randomUUID(), userId: input.userId, flightId: flight.id, seats: input.seats, totalPrice });`
  //   - Bước 3 (Lưu xuống hạ tầng qua 2 Output Ports):
  //     + `await this.flightRepo.save(flight);`
  //     + `await this.bookingRepo.save(booking);`
  //   - Bước 4 (Crossing Boundary #1 - Trả về `BookingResponseDto`, không trả thẳng Entity):
  //     + Trả object khớp `BookingResponseDto`: `{ bookingId: booking.id, userId: booking.userId, flightId: booking.flightId, seats: booking.seats, totalAmount: booking.totalPrice.amount, currency: booking.totalPrice.currency, status: booking.status }`
  // --------------------------------------------------------------------------

  async execute(input: BookFlightInputDto): Promise<BookingResponseDto> {
    // TODO(Đạt): Điều phối luồng Đặt vé qua FlightRepository, Domain Flight/Money/Booking và trả DTO
    const flight = await this.flightRepo.findById(input.flightId)
    if(!flight) throw new Error('FLIGHT_NOT_FOUND')

    flight.reserveSeats(input.seats)
    const totalPrice=flight.basePrice.multiply(input.seats.length)
    const booking = new Booking({id:crypto.randomUUID(),userId:input.userId, flightId: flight.id,seats:input.seats,totalPrice})
    await this.flightRepo.save(flight)
    await this.bookingRepo.save(booking)
    return { bookingId: booking.id, userId: booking.userId, flightId: booking.flightId, seats: booking.seats, totalAmount: booking.totalPrice.amount, currency: booking.totalPrice.currency, status: booking.status }
  }
}
