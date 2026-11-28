// ============================================================================
// [PHẦN TỰ LÀM - BƯỚC 1/3] TẦNG DOMAIN — VALUE OBJECT MONEY (Slide 26)
// Yêu cầu từ Slide 26:
// - Không có ID (No ID), chỉ nhận diện bằng cặp giá trị (amount, currency).
// - Bất biến hoàn toàn (Immutable): mọi phép tính KHÔNG ĐƯỢC sửa trực tiếp
//   this.amount, mà phải trả về một đối tượng `new Money(...)` mới!
// ============================================================================

export type Currency = 'VND' | 'USD';

export class Money {
  readonly amount: number;
  readonly currency: Currency;

  private constructor(amount: number, currency: Currency) {
    this.amount = amount;
    this.currency = currency;
    Object.freeze(this);
  }

  // --------------------------------------------------------------------------
  // [Nấc 0 — Lót phao mặc định cho TODO(Đạt) #1]
  // (1) Luồng 3 bước tiếng Việt:
  //   - Trong `of(amount, currency)`: Kiểm tra nếu `!Number.isFinite(amount) || amount < 0`
  //     thì `throw new Error('INVALID_MONEY_AMOUNT')`, ngược lại trả về `new Money(amount, currency)`.
  //   - Trong `add(other)`: Nếu `this.currency !== other.currency` thì `throw new Error('CURRENCY_MISMATCH')`,
  //     ngược lại trả về `new Money(this.amount + other.amount, this.currency)`.
  //   - Trong `multiply(factor)`: Nếu `!Number.isInteger(factor) || factor <= 0`
  //     thì `throw new Error('INVALID_MULTIPLIER')`, ngược lại trả về `new Money(this.amount * factor, this.currency)`.
  // (2) Phao cú pháp hàm chuẩn:
  //   - `Number.isFinite(val)` · `Number.isInteger(n)` · `new Money(newAmount, this.currency)`
  // --------------------------------------------------------------------------

  static of(amount: number, currency: Currency = 'VND'): Money {
    // TODO(Đạt): Kiểm tra số tiền âm / NaN rồi khởi tạo đối tượng Money bất biến
    if(!Number.isFinite(amount) || amount<0){
      throw new Error('INVALID_MONEY_AMOUNT');
    }
    return new Money(amount,currency)
  }

  add(other: Money): Money {
    // TODO(Đạt): Kiểm tra lệch loại tiền tệ (CURRENCY_MISMATCH) rồi trả về Money mới
    if(this.currency!==other.currency){
      throw new Error('CURRENCY_MISMATCH');
    }
    return new Money(this.amount+other.amount,this.currency)
  }

  multiply(factor: number): Money {
    if(!Number.isInteger(factor)|| factor<=0){
      throw new Error('INVALID_MULTIPLIER');
    }
    // TODO(Đạt): Nhân đơn giá vé với số lượng ghế (trả về đối tượng Money mới!)
    return new Money(this.amount*factor,this.currency)
  }
}
