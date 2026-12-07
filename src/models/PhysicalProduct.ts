import { Product } from "./Product";
import type { DiscountableProduct } from "./DiscountableProduct";

const TAX_RATE = 0.10;

export class PhysicalProduct extends Product implements DiscountableProduct {
  constructor(
    sku: string,
    name: string,
    price: number,
    private readonly weight: number,
  ) {
    super(sku, name, price);
  }

  public get formattedWeight(): string {
    return `${this.weight} kg`;
  }

  public override displayDetails(): string {
    return `${super.displayDetails()} | ${this.formattedWeight}`;
  }

  public override getPriceWithTax(): number {
    return this.price * (1 + TAX_RATE);
  }

  public applyDiscount(percent: number): number {
    if (!Number.isFinite(percent) || percent < 0 || percent > 100) {
      throw new RangeError("Discount must be between 0 and 100.");
    }

    return this.price * (1 - percent / 100);
  }

  public getOrderTotal(quantity: number): number {
    if (!Number.isSafeInteger(quantity) || quantity < 1) {
      throw new RangeError("Quantity must be a positive whole number.");
    }

    const discountPercent = quantity >= 10 ? 5 : 0;
    const subtotal = this.applyDiscount(discountPercent) * quantity;

    return subtotal * (1 + TAX_RATE);
  }
}