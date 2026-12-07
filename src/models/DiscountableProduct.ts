export interface DiscountableProduct {
  applyDiscount(percent: number): number;
}