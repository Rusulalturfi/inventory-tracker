export abstract class Product {
  constructor(
    public readonly sku: string,
    public readonly name: string,
    protected readonly price: number,
  ) {}

  public get basePrice(): number {
    return this.price;
  }

  public displayDetails(): string {
    return `${this.sku} | ${this.name} | $${this.price.toFixed(2)}`;
  }

  public abstract getPriceWithTax(): number;
}