// Original
let product = { name: "Beans", price: 5000 };
console.log(product.quantity.toFixed(2));

// Fixed
let product = { name: "Beans", price: 5000, quantity: 10 };
console.log(product.quantity.toFixed(2));
// Bug 3: Runtime Error
// Fault: Tried to call .toFixed() on product.quantity,
// but 'quantity' was never defined in the product object.
// This causes: TypeError: Cannot read properties of undefined.
// Fix: Define 'quantity' in the product object before using .toFixed().
let product = { name: "Beans", price: 5000, quantity: 10 };
console.log(product.quantity.toFixed(2));

let product = {
  name: "Beans",
  price: 5000
};
console.log(product.quantity.toFixed(2));