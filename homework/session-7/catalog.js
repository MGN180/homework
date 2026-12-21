"use strict";
const ACTIVE_PRODUCT = { id: "prod-701", title: "Aura Studio Wireless Headphones", category: "Audiophile Hardware", description: "Precision-engineered 40mm beryllium drivers with adaptive active noise cancellation and 45-hour playback time.", originalPrice: 299.99, discountPercent: 20, stockCount: 4, isFeatured: true };
function calculateFinalPrice(basePrice, discountPercent = 0) { return Number((basePrice * (1 - discountPercent / 100)).toFixed(2)); }
function formatCurrency(amount) { return `$${Number(amount).toFixed(2)}`; }
function getStockLabel(stock) { if (stock === 0) return "Out of Stock"; if (stock <= 5) return `Only ${stock} left in stock — order soon!`; return `In Stock (${stock} units available)`; }
function renderProductToDOM(product) {
  const card = document.querySelector("#hero-product-card");
  if (!card) return;
  const title = card.querySelector("#product-title"); const category = card.querySelector("#product-category"); const description = card.querySelector("#product-description"); const current = card.querySelector("#current-price"); const original = card.querySelector("#original-price"); const badge = card.querySelector("#product-badge"); const inventory = card.querySelector("#inventory-status");
  if (![title, category, description, current, original, badge, inventory].every(Boolean)) return;
  title.textContent = product.title; category.textContent = product.category; description.textContent = product.description;
  current.textContent = formatCurrency(calculateFinalPrice(product.originalPrice, product.discountPercent)); inventory.textContent = getStockLabel(product.stockCount);
  original.textContent = formatCurrency(product.originalPrice); original.classList.toggle("is-discounted", product.discountPercent > 0);
  badge.textContent = product.stockCount === 0 ? "Sold out" : `${product.discountPercent}% off`;
  badge.classList.toggle("badge-sale", product.discountPercent > 0 && product.stockCount > 0); badge.classList.toggle("badge-out-of-stock", product.stockCount === 0);
  inventory.classList.toggle("low-stock", product.stockCount > 0 && product.stockCount <= 5); card.classList.toggle("card-highlight", Boolean(product.isFeatured));
}
renderProductToDOM(ACTIVE_PRODUCT);
console.assert(calculateFinalPrice(100, 20) === 80); console.assert(calculateFinalPrice(50) === 50); console.assert(formatCurrency(24.5) === "$24.50"); console.assert(getStockLabel(0) === "Out of Stock"); console.assert(getStockLabel(3).includes("Only 3 left"));
console.log("✅ Session 07 product catalog checks passed");
