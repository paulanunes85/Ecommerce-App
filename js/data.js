/**
 * Product catalog data
 * Contains all fruit products with emoji images
 */

const products = [
  {
    id: 1,
    name: "Red Apples",
    description: "Crisp and sweet red apples, perfect for snacking or baking. These premium apples are hand-picked for optimal freshness and flavor.",
    price: 2.99,
    unit: "per lb",
    image: "🍎",
    category: "Fruits"
  },
  {
    id: 2,
    name: "Bananas",
    description: "Ripe yellow bananas, rich in potassium and perfect for smoothies, cereals, or eating fresh. Sourced from tropical farms.",
    price: 0.59,
    unit: "per lb",
    image: "🍌",
    category: "Fruits"
  },
  {
    id: 3,
    name: "Oranges",
    description: "Juicy navel oranges bursting with vitamin C. Great for fresh juice or as a healthy snack any time of day.",
    price: 3.49,
    unit: "per lb",
    image: "🍊",
    category: "Fruits"
  },
  {
    id: 4,
    name: "Grapes",
    description: "Sweet seedless grapes, perfect for snacking, salads, or freezing for a refreshing treat. Available in red or green varieties.",
    price: 4.99,
    unit: "per lb",
    image: "🍇",
    category: "Fruits"
  },
  {
    id: 5,
    name: "Strawberries",
    description: "Fresh, ripe strawberries picked at peak sweetness. Excellent for desserts, smoothies, or enjoying on their own.",
    price: 5.99,
    unit: "per 16oz",
    image: "🍓",
    category: "Fruits"
  },
  {
    id: 6,
    name: "Watermelon",
    description: "Sweet and refreshing seedless watermelon, perfect for summer gatherings. Each melon is selected for optimal ripeness.",
    price: 6.99,
    unit: "each",
    image: "🍉",
    category: "Fruits"
  },
  {
    id: 7,
    name: "Peaches",
    description: "Juicy, tree-ripened peaches with a sweet aroma. Perfect for pies, cobblers, or eating fresh from the hand.",
    price: 3.99,
    unit: "per lb",
    image: "🍑",
    category: "Fruits"
  },
  {
    id: 8,
    name: "Pineapple",
    description: "Tropical golden pineapple, sweet and tangy. Pre-cored for convenience. Great for fruit salads and tropical drinks.",
    price: 4.49,
    unit: "each",
    image: "🍍",
    category: "Fruits"
  },
  {
    id: 9,
    name: "Lemons",
    description: "Bright, zesty lemons perfect for cooking, baking, or making fresh lemonade. Rich in citrus flavor and vitamin C.",
    price: 0.79,
    unit: "each",
    image: "🍋",
    category: "Fruits"
  },
  {
    id: 10,
    name: "Cherries",
    description: "Premium sweet cherries, deep red and full of flavor. Perfect for snacking, baking, or topping desserts.",
    price: 7.99,
    unit: "per lb",
    image: "🍒",
    category: "Fruits"
  }
];

/**
 * Get all products
 * @returns {Array} All products
 */
function getAllProducts() {
  return products;
}

/**
 * Get product by ID
 * @param {number} id - Product ID
 * @returns {Object|undefined} Product object or undefined
 */
function getProductById(id) {
  return products.find(product => product.id === parseInt(id));
}
