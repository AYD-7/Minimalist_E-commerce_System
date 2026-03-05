import { getProductById } from "./products.js";

const cart = []; // Creating a cart variable and initializing it with an empty array, to be fillled with dynamic data.

// Add-to-cart function
export function addToCart(productId, quantity = 1) {
    const product = getProductById(productId); // Getting a product

    if (!product) return "Product not found"; // Executes when the product's id cannot be found

    cart.push({ ...product, quantity }); // Updates the cart
}

// Calculating cart's total price
export function getCartTotal() {
    return cart.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);
}

// Getting all items in cart
export function getCartItems() {
    return [...cart];
}
