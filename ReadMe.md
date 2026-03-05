A simple JavaScript implementation of an e-commerce cart system.

Modules
1. products.js
    - Exports: products (list), getProductById(id)
2. cart.js
    - Exports: addToCart(productId, quantity), getCartItems(), getCartTotal()
3. payment.js
    - Exports: processPayment(amount)

Usage
import products, { getProductById } from "./modules/products.js";
import { addToCart, getCartItems, getCartTotal } from "./modules/cart.js";
import processPayment from "./modules/payment.js";

addToCart(1, 1); // add Laptop
addToCart(3, 2); // add 2 Headsets
console.log(getCartItems());
const total = getCartTotal();
console.log("Total:", total);
console.log(processPayment(total));


Functionality- Add products to cart by ID
- Calculate cart total
- Process payment (returns success object with reference)