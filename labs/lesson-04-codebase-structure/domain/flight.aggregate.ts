// ============================================================================
// [PHẦN TỰ LÀM - BƯỚC 2/3] TẦNG DOMAIN — AGGREGATE ROOT FLIGHT (Slide 26–28)
// Nguyên văn Slide 27:
// "Aggregate Root faces outwards and controls all access to objects inside
//  the boundary — to restrict the violation of business invariants."
// ============================================================================

import { Money } from './money.vo.ts';

export class Flight {
  readonly id: string;
  readonly code: string;
  readonly route: string;
  readonly basePrice: Money;
  // Chi phí vận hành nội bộ của hãng bay — TUYỆT ĐỐI KHÔNG được lộ ra API DTO (Slide 15)!
  readonly internalAirlineCostVnd: number;

  private readonly totalSeatCodes: Set<string>;
  private readonly bookedSeatCodes: Set<string>;

  constructor(params: {
    id: string;
    code: string;
    route: string;
    basePrice: Money;
    internalAirlineCostVnd: number;
    seatCodes: string[];
    bookedSeats?: string[];
  }) {
    this.id = params.id;
    this.code = params.code;
    this.route = params.route;
    this.basePrice = params.basePrice;
    this.internalAirlineCostVnd = params.internalAirlineCostVnd;
    this.totalSeatCodes = new Set(params.seatCodes);
    this.bookedSeatCodes = new Set(params.bookedSeats ?? []);
  }

  get availableSeats(): string[] {
    return [...this.totalSeatCodes].filter((s) => !this.bookedSeatCodes.has(s));
  }

  get bookedSeats(): string[] {
    return [...this.bookedSeatCodes];
  }

  // --------------------------------------------------------------------------
  // [Nấc 0 — Lót phao mặc định cho TODO(Đạt) #2]
  // (1) Luồng 3 bước tiếng Việt bảo vệ bất biến chống bán trùng ghế (All-or-Nothing):
  //   - Bước A: Nếu mảng `requestedSeats.length === 0` HOẶC trong chính mảng gửi lên
  //     bị trùng ghế (ví dụ `['1A', '1A']` -> `new Set(requestedSeats).size !== requestedSeats.length`)
  //     thì `throw new Error('INVALID_SEAT_SELECTION')`.
  //   - Bước B (Kiểm tra hết trước khi ghi!): Duyệt qua từng `seat` trong `requestedSeats`:
  //     + Nếu `!this.totalSeatCodes.has(seat)` -> `throw new Error('SEAT_NOT_EXIST')`
  //     + Nếu `this.bookedSeatCodes.has(seat)` -> `throw new Error('SEAT_ALREADY_TAKEN')`
  //   - Bước C: Khi tất cả ghế đều hợp lệ & còn trống mới duyệt lại để `this.bookedSeatCodes.add(seat)`.
  // (2) Phao cú pháp hàm thư viện:
  //   - `this.totalSeatCodes.has(seat)` · `this.bookedSeatCodes.has(seat)` · `this.bookedSeatCodes.add(seat)`
  // --------------------------------------------------------------------------

  reserveSeats(requestedSeats: string[]): void {
    // TODO(Đạt): Bảo vệ bất biến không cho đặt ghế ảo hoặc đặt trùng ghế đã có chủ
    if(requestedSeats.length===0 || new Set(requestedSeats).size!==requestedSeats.length){
      throw new Error('INVALID_SEAT_SELECTION');
    }
    requestedSeats.forEach(seat=> {if (!this.totalSeatCodes.has(seat)){
      throw new Error('SEAT_NOT_EXIST')
      
    }
    if (this.bookedSeatCodes.has(seat)){
      throw new Error('SEAT_ALREADY_TAKEN')}}
    )
    
    requestedSeats.forEach(seat=> this.bookedSeatCodes.add(seat))
  }
}
