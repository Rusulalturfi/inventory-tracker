import { sortByName, sortByPrice } from "./utils/productSorter";
import { PhysicalProduct } from "./models/PhysicalProduct";
import { DigitalProduct } from "./models/DigitalProduct";
import type { Product } from "./models/Product";
import { calculateTax } from "./utils/taxCalculator";

const headphones = new PhysicalProduct("P-101", "Headphones", 80, 2.5);
const ebook = new DigitalProduct("D-201", "TypeScript E-book", 15, 8);

const inventory: Product[] = [headphones, ebook];

for (const product of inventory) {
  console.log(product.displayDetails());
  console.log(`Price with tax: $${calculateTax(product).toFixed(2)}`);
}
 console.log(`Headphones after discount: $${headphones.applyDiscount(15).toFixed(2)}`);
console.log("By name:", sortByName(inventory).map((product) => product.name));
console.log("By price:", sortByPrice(inventory).map((product) => product.name));
console.log(`9 headphones with tax: $${headphones.getOrderTotal(9).toFixed(2)}`);
console.log(`10 headphones with tax: $${headphones.getOrderTotal(10).toFixed(2)}`);