# Copilot Instructions for Ecommerce-App

## Project Overview
A client-side e-commerce prototype using vanilla HTML, CSS, and JavaScript. No frameworks or build tools.

## Architecture

### File Structure
```
/
├── index.html              # Products listing (home page)
├── product-details.html    # Single product view
├── cart.html               # Shopping cart
├── checkout.html           # Checkout flow
├── css/styles.css          # All styling (single file)
├── js/
│   ├── data.js             # Product catalog data
│   ├── cart.js             # Cart state management (localStorage)
│   └── app.js              # Shared utilities and page init
└── docs/PRD.md             # Product requirements
```

### Data Flow
- Product data lives in `js/data.js` as a const array
- Cart state persists in `localStorage` under key `ecommerce-cart`
- Product ID passed via URL params: `product-details.html?id=1`

## Code Conventions

### JavaScript
- ES6+ syntax (const/let, arrow functions, template literals)
- No frameworks - vanilla JS only
- Functions should be small and single-purpose
- Use `data-` attributes for DOM element selection over classes

### CSS
- Mobile-first responsive design
- Use CSS custom properties for colors: `--primary`, `--secondary`, `--accent`
- Flexbox for navigation, Grid for product layouts
- BEM-lite naming: `.product-card`, `.product-card__image`, `.product-card--featured`

### HTML
- Semantic elements: `<header>`, `<main>`, `<nav>`, `<article>`
- Each page includes consistent header with nav and cart badge
- Use `<template>` elements for dynamic content patterns

## Key Patterns

### Cart Operations (js/cart.js)
```javascript
// Standard cart interface
getCart()           // Returns array of {productId, quantity}
addToCart(id, qty)  // Adds or updates item
removeFromCart(id)  // Removes item
updateQuantity(id, qty)  // Updates quantity
getCartTotal()      // Calculates total price
clearCart()         // Empties cart
```

### Price Formatting
Always format prices with: `price.toFixed(2)` and prepend currency symbol.

### Page Initialization
Each HTML page calls its init function on DOMContentLoaded:
```javascript
document.addEventListener('DOMContentLoaded', initProductsPage);
```

## Testing
Open HTML files directly in browser or use VS Code Live Server extension.
No build step required.

## Common Tasks

| Task | Command/Action |
|------|----------------|
| Run locally | Open `index.html` in browser or use Live Server |
| Add product | Add object to array in `js/data.js` |
| Modify styling | Edit `css/styles.css` |
| Debug cart | Check `localStorage` in browser DevTools |
