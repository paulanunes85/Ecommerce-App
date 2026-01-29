/**
 * Shared utilities and page initialization
 */

/**
 * Format price as currency
 * @param {number} price - Price to format
 * @returns {string} Formatted price string
 */
function formatPrice(price) {
  return '$' + price.toFixed(2);
}

/**
 * Show toast notification
 * @param {string} message - Message to display
 */
function showToast(message) {
  // Remove existing toast
  const existingToast = document.querySelector('.toast');
  if (existingToast) {
    existingToast.remove();
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);

  // Trigger animation
  setTimeout(() => toast.classList.add('toast--visible'), 10);

  // Remove after 3 seconds
  setTimeout(() => {
    toast.classList.remove('toast--visible');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/**
 * Get URL parameter
 * @param {string} name - Parameter name
 * @returns {string|null} Parameter value
 */
function getUrlParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

/**
 * Set active navigation item
 */
function setActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('[data-nav-link]');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('nav__link--active');
    } else {
      link.classList.remove('nav__link--active');
    }
  });
}

// ============================================
// Products Page (index.html)
// ============================================

function initProductsPage() {
  const productGrid = document.querySelector('[data-product-grid]');
  if (!productGrid) return;

  const products = getAllProducts();
  
  products.forEach(product => {
    const card = createProductCard(product);
    productGrid.appendChild(card);
  });

  updateCartBadge();
  setActiveNav();
}

function createProductCard(product) {
  const card = document.createElement('article');
  card.className = 'product-card';
  card.innerHTML = `
    <a href="product-details.html?id=${product.id}" class="product-card__link">
      <div class="product-card__image">${product.image}</div>
      <h3 class="product-card__name">${product.name}</h3>
      <p class="product-card__price">${formatPrice(product.price)} <span class="product-card__unit">${product.unit}</span></p>
    </a>
    <div class="product-card__actions">
      <div class="quantity-selector">
        <button type="button" class="quantity-btn" data-decrease="${product.id}">−</button>
        <input type="number" class="quantity-input" value="1" min="1" max="99" data-quantity="${product.id}">
        <button type="button" class="quantity-btn" data-increase="${product.id}">+</button>
      </div>
      <button class="btn btn--primary btn--small" data-add-to-cart="${product.id}">Add to Cart</button>
    </div>
  `;

  // Quantity controls
  const quantityInput = card.querySelector(`[data-quantity="${product.id}"]`);
  
  card.querySelector(`[data-decrease="${product.id}"]`).addEventListener('click', () => {
    const currentVal = parseInt(quantityInput.value);
    if (currentVal > 1) quantityInput.value = currentVal - 1;
  });

  card.querySelector(`[data-increase="${product.id}"]`).addEventListener('click', () => {
    const currentVal = parseInt(quantityInput.value);
    if (currentVal < 99) quantityInput.value = currentVal + 1;
  });

  // Add to cart
  card.querySelector(`[data-add-to-cart="${product.id}"]`).addEventListener('click', () => {
    const quantity = parseInt(quantityInput.value);
    addToCart(product.id, quantity);
    showToast(`Added ${quantity} × ${product.name} to cart`);
    quantityInput.value = 1;
  });

  return card;
}

// ============================================
// Product Details Page (product-details.html)
// ============================================

function initProductDetailsPage() {
  const container = document.querySelector('[data-product-details]');
  if (!container) return;

  const productId = getUrlParam('id');
  const product = getProductById(productId);

  if (!product) {
    container.innerHTML = `
      <div class="empty-state">
        <p>Product not found</p>
        <a href="index.html" class="btn btn--primary">Back to Products</a>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="product-details">
      <div class="product-details__image">${product.image}</div>
      <div class="product-details__info">
        <h1 class="product-details__name">${product.name}</h1>
        <p class="product-details__price">${formatPrice(product.price)} <span class="product-details__unit">${product.unit}</span></p>
        <p class="product-details__description">${product.description}</p>
        <div class="product-details__actions">
          <div class="quantity-selector quantity-selector--large">
            <button type="button" class="quantity-btn" data-decrease>−</button>
            <input type="number" class="quantity-input" value="1" min="1" max="99" data-quantity>
            <button type="button" class="quantity-btn" data-increase>+</button>
          </div>
          <button class="btn btn--primary btn--large" data-add-to-cart="${product.id}">Add to Cart</button>
        </div>
        <a href="index.html" class="btn btn--secondary">← Back to Products</a>
      </div>
    </div>
  `;

  // Quantity controls
  const quantityInput = container.querySelector('[data-quantity]');
  
  container.querySelector('[data-decrease]').addEventListener('click', () => {
    const currentVal = parseInt(quantityInput.value);
    if (currentVal > 1) quantityInput.value = currentVal - 1;
  });

  container.querySelector('[data-increase]').addEventListener('click', () => {
    const currentVal = parseInt(quantityInput.value);
    if (currentVal < 99) quantityInput.value = currentVal + 1;
  });

  // Add to cart
  container.querySelector(`[data-add-to-cart="${product.id}"]`).addEventListener('click', () => {
    const quantity = parseInt(quantityInput.value);
    addToCart(product.id, quantity);
    showToast(`Added ${quantity} × ${product.name} to cart`);
  });

  updateCartBadge();
  setActiveNav();
}

// ============================================
// Cart Page (cart.html)
// ============================================

function initCartPage() {
  renderCart();
  updateCartBadge();
  setActiveNav();
}

function renderCart() {
  const container = document.querySelector('[data-cart-items]');
  const summaryContainer = document.querySelector('[data-cart-summary]');
  if (!container) return;

  const cartItems = getCartWithDetails();

  if (cartItems.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state__icon">🛒</div>
        <p>Your cart is empty</p>
        <a href="index.html" class="btn btn--primary">Start Shopping</a>
      </div>
    `;
    if (summaryContainer) summaryContainer.style.display = 'none';
    return;
  }

  if (summaryContainer) summaryContainer.style.display = 'block';

  container.innerHTML = cartItems.map(item => `
    <article class="cart-item" data-cart-item="${item.id}">
      <div class="cart-item__image">${item.image}</div>
      <div class="cart-item__info">
        <h3 class="cart-item__name">${item.name}</h3>
        <p class="cart-item__price">${formatPrice(item.price)} ${item.unit}</p>
      </div>
      <div class="cart-item__quantity">
        <div class="quantity-selector">
          <button type="button" class="quantity-btn" data-cart-decrease="${item.id}">−</button>
          <input type="number" class="quantity-input" value="${item.quantity}" min="1" max="99" data-cart-quantity="${item.id}">
          <button type="button" class="quantity-btn" data-cart-increase="${item.id}">+</button>
        </div>
      </div>
      <div class="cart-item__subtotal">
        <span class="cart-item__subtotal-label">Subtotal:</span>
        <span class="cart-item__subtotal-value">${formatPrice(item.subtotal)}</span>
      </div>
      <button class="btn btn--danger btn--small" data-remove-from-cart="${item.id}">Remove</button>
    </article>
  `).join('');

  // Update summary
  updateCartSummary();

  // Add event listeners
  cartItems.forEach(item => {
    const quantityInput = container.querySelector(`[data-cart-quantity="${item.id}"]`);

    container.querySelector(`[data-cart-decrease="${item.id}"]`).addEventListener('click', () => {
      const currentVal = parseInt(quantityInput.value);
      if (currentVal > 1) {
        updateQuantity(item.id, currentVal - 1);
        renderCart();
      }
    });

    container.querySelector(`[data-cart-increase="${item.id}"]`).addEventListener('click', () => {
      const currentVal = parseInt(quantityInput.value);
      if (currentVal < 99) {
        updateQuantity(item.id, currentVal + 1);
        renderCart();
      }
    });

    quantityInput.addEventListener('change', (e) => {
      const newVal = parseInt(e.target.value);
      if (newVal >= 1 && newVal <= 99) {
        updateQuantity(item.id, newVal);
        renderCart();
      }
    });

    container.querySelector(`[data-remove-from-cart="${item.id}"]`).addEventListener('click', () => {
      removeFromCart(item.id);
      showToast(`Removed ${item.name} from cart`);
      renderCart();
    });
  });
}

function updateCartSummary() {
  const totalElement = document.querySelector('[data-cart-total]');
  const itemCountElement = document.querySelector('[data-cart-item-count]');
  
  if (totalElement) {
    totalElement.textContent = formatPrice(getCartTotal());
  }
  if (itemCountElement) {
    const count = getCartItemCount();
    itemCountElement.textContent = `${count} item${count !== 1 ? 's' : ''}`;
  }
}

// ============================================
// Checkout Page (checkout.html)
// ============================================

function initCheckoutPage() {
  renderCheckoutSummary();
  setupCheckoutForm();
  updateCartBadge();
  setActiveNav();
}

function renderCheckoutSummary() {
  const container = document.querySelector('[data-checkout-items]');
  const formContainer = document.querySelector('[data-checkout-form]');
  if (!container) return;

  const cartItems = getCartWithDetails();

  if (cartItems.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state__icon">🛒</div>
        <p>Your cart is empty</p>
        <a href="index.html" class="btn btn--primary">Start Shopping</a>
      </div>
    `;
    if (formContainer) formContainer.style.display = 'none';
    return;
  }

  container.innerHTML = `
    <h2 class="checkout__subtitle">Order Summary</h2>
    <div class="checkout-items">
      ${cartItems.map(item => `
        <div class="checkout-item">
          <span class="checkout-item__image">${item.image}</span>
          <span class="checkout-item__name">${item.name}</span>
          <span class="checkout-item__quantity">×${item.quantity}</span>
          <span class="checkout-item__price">${formatPrice(item.subtotal)}</span>
        </div>
      `).join('')}
    </div>
    <div class="checkout-total">
      <span class="checkout-total__label">Total:</span>
      <span class="checkout-total__value">${formatPrice(getCartTotal())}</span>
    </div>
  `;
}

function setupCheckoutForm() {
  const form = document.querySelector('[data-checkout-form]');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Show confirmation
    const main = document.querySelector('main');
    main.innerHTML = `
      <div class="confirmation">
        <div class="confirmation__icon">✅</div>
        <h1 class="confirmation__title">Order Placed Successfully!</h1>
        <p class="confirmation__message">Thank you for your order. Your delicious fruits are on the way!</p>
        <a href="index.html" class="btn btn--primary btn--large">Continue Shopping</a>
      </div>
    `;
    
    clearCart();
  });
}

// ============================================
// Initialize on page load
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  
  switch (page) {
    case 'products':
      initProductsPage();
      break;
    case 'product-details':
      initProductDetailsPage();
      break;
    case 'cart':
      initCartPage();
      break;
    case 'checkout':
      initCheckoutPage();
      break;
  }
});
