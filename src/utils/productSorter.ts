import type { Product } from "../models/Product";

export function sortByName(products: readonly Product[]): Product[] {
  return [...products].sort((a, b) => a.name.localeCompare(b.name));
}

export function sortByPrice(products: readonly Product[]): Product[] {
  return [...products].sort((a, b) => a.basePrice - b.basePrice);
}