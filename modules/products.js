// List of products with prices
const products = [
    { id: 1, name: "Laptop", price: 250000 },
    { id: 2, name: "Phone", price: 120000 },
    { id: 3, name: "Headset", price: 15000 },
    { id: 4, name: "FPV UAV", price: 305000 },
    { id: 5, name: "Smart TV", price: 445000 },
    { id: 3, name: "Mouse", price: 4800 },

];

// A function that returns an item based on its id
export function getProductById(id) {
    return products.find(product => product.id === id);
}

export default products;