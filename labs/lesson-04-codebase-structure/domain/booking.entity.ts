// ============================================================================
// [LÀM MẪU] TẦNG DOMAIN — VALUE OBJECT / ENTITY BOOKING (Slide 26)
// Chú ý: File này nằm trong domain/ nên TUYỆT ĐỐI 0 import HTTP, DB hay FS!
// ============================================================================

import { Money } from './money.vo.ts';

export type BookingStatus = 'CONFIRMED' | 'CANCELLED';

/**
 * Entity Booking (Slide 26):
 * - Có ID định danh duy nhất (id) và vòng đời thay đổi trạng thái (status).
 * - Khác với Value Object (Money), hai Booking cùng giá tiền và cùng ghế ở 2 chuyến
 *   khác nhau vẫn là 2 thực thể độc lập nhờ id.
 */
export class Booking {
  readonly id: string;
  readonly userId: string;
  readonly flightId: string;
  readonly seats: readonly string[];
  readonly totalPrice: Money;
  private _status: BookingStatus;

  constructor(params: {
    id: string;
    userId: string;
    flightId: string;
    seats: string[];
    totalPrice: Money;
    status?: BookingStatus;
  }) {
    if (!params.userId.trim()) throw new Error('INVALID_USER_ID');
    if (params.seats.length === 0) throw new Error('EMPTY_SEATS');

    this.id = params.id;
    this.userId = params.userId;
    this.flightId = params.flightId;
    this.seats = Object.freeze([...params.seats]);
    this.totalPrice = params.totalPrice;
    this._status = params.status ?? 'CONFIRMED';
  }

  get status(): BookingStatus {
    return this._status;
  }

  cancel(): void {
    if (this._status === 'CANCELLED') {
      throw new Error('BOOKING_ALREADY_CANCELLED');
    }
    this._status = 'CANCELLED';
  }
}
