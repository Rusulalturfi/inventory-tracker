import { Product } from "./Product";

export class DigitalProduct extends Product {
  constructor(
    sku: string,
    name: string,
    price: number,
    private readonly fileSize: number,
  ) {
    super(sku, name, price);
  }

  public get formattedFileSize(): string {
    return `${this.fileSize} MB`;
  }

  public override displayDetails(): string {
    return `${super.displayDetails()} | ${this.formattedFileSize}`;
  }

  public override getPriceWithTax(): number {
    return this.price;
  }
}