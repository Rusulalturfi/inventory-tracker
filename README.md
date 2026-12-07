# Inventory Tracker

I built this TypeScript project to practice object-oriented programming. It tracks physical and digital products, displays their details, and calculates their prices with tax.

## Features

- Physical products show their weight in kilograms and have a 10% tax.
- Digital products show their file size in megabytes and have no tax.
- Products can be sorted by name or by base price.
- Physical products support a percentage discount and a 5% bulk discount for orders of 10 or more units of the same product.

## How to Run

```bash
npm install
npx tsc
node dist/main.js
```

## Critical Thinking

### 1. How does TypeScript enforce type safety in this object-oriented program?

TypeScript checks the types I use. For example, passing `"80"` as a price causes an error because the constructor expects a number.

### 2. How did inheritance reduce code duplication for `PhysicalProduct` and `DigitalProduct`?

I put the SKU, name, price, and shared display logic in `Product`. Both product classes reuse that code and add their own details and tax rules.

### 3. What are the benefits of using encapsulation and access modifiers (`public`, `private`, `protected`) in this context?

I used `public` for methods other files can call, `protected` so subclasses can access the price, and `private` to keep the raw weight and file size inside their classes. Getters return those values in a readable format.

### 4. If you had to add a new type of product (e.g., a `SubscriptionProduct`), how would polymorphism make this extension straightforward?

I could add a `SubscriptionProduct` that extends `Product` and defines its own tax calculation. The same inventory loop would work with it because it calls `getPriceWithTax()` on each product.
