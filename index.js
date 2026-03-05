import products, { getProductById } from "./modules/products.js";
import { addToCart, getCartItems, getCartTotal } from "./modules/cart.js";
import processPayment from "./modules/payment.js";

console.log("Available Products:", products);

addToCart(1, 1); // Adds one Laptop
addToCart(3, 2); // Adds two Headsets

console.log("Cart Items:", getCartItems()); // Logs cart items

const total = getCartTotal(); // Calculates total and initializes it in a variable
console.log("Total Amount:", total);

const paymentResult = processPayment(total); // Processing payment
console.log("Payment Result:", paymentResult);
