/**
 * Cart state management
 * Handles all cart operations with localStorage persistence
 */

const CART_STORAGE_KEY = 'ecommerce-cart';

/**
 * Get cart from localStorage
 * @returns {Array} Array of cart items {productId, quantity}
 */
function getCart() {
  const cart = localStorage.getItem(CART_STORAGE_KEY);
  return cart ? JSON.parse(cart) : [];
}

/**
 * Save cart to localStorage
 * @param {Array} cart - Cart items array
 */
function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  updateCartBadge();
}

/**
 * Add item to cart or update quantity if exists
 * @param {number} productId - Product ID to add
 * @param {number} quantity - Quantity to add (default: 1)
 */
function addToCart(productId, quantity = 1) {
  const cart = getCart();
  const existingItem = cart.find(item => item.productId === parseInt(productId));
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ productId: parseInt(productId), quantity });
  }
  
  saveCart(cart);
}

/**
 * Remove item from cart
 * @param {number} productId - Product ID to remove
 */
function removeFromCart(productId) {
  const cart = getCart();
  const updatedCart = cart.filter(item => item.productId !== parseInt(productId));
  saveCart(updatedCart);
}

/**
 * Update item quantity in cart
 * @param {number} productId - Product ID to update
 * @param {number} quantity - New quantity
 */
function updateQuantity(productId, quantity) {
  if (quantity <= 0) {
    removeFromCart(productId);
    return;
  }
  
  const cart = getCart();
  const item = cart.find(item => item.productId === parseInt(productId));
  
  if (item) {
    item.quantity = quantity;
    saveCart(cart);
  }
}

/**
 * Get total number of items in cart
 * @returns {number} Total item count
 */
function getCartItemCount() {
  const cart = getCart();
  return cart.reduce((total, item) => total + item.quantity, 0);
}

/**
 * Get cart total price
 * @returns {number} Total price of all items
 */
function getCartTotal() {
  const cart = getCart();
  return cart.reduce((total, item) => {
    const product = getProductById(item.productId);
    return product ? total + (product.price * item.quantity) : total;
  }, 0);
}

/**
 * Get cart items with full product details
 * @returns {Array} Array of items with product details and quantity
 */
function getCartWithDetails() {
  const cart = getCart();
  return cart.map(item => {
    const product = getProductById(item.productId);
    return {
      ...product,
      quantity: item.quantity,
      subtotal: product ? product.price * item.quantity : 0
    };
  }).filter(item => item.id); // Filter out items where product wasn't found
}

/**
 * Clear all items from cart
 */
function clearCart() {
  localStorage.removeItem(CART_STORAGE_KEY);
  updateCartBadge();
}

/**
 * Update cart badge in header
 */
function updateCartBadge() {
  const badge = document.querySelector('[data-cart-badge]');
  if (badge) {
    const count = getCartItemCount();
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  }
}
