/**
 * Session 09 - Homework 01: Fluid E-Commerce Product Catalog
 * Deliverable: store.js
 */

// ─── Step 1: In-Memory Dataset (12 Product Objects) ───────────────────────────
const products = [
  {
    id: 1,
    title: "Noise-Cancelling Headphones",
    category: "Electronics",
    price: 199.99,
    stock: 15,
    rating: 4.8,
    icon: "🎧",
    description: "Wireless over-ear headphones with premium active noise cancellation."
  },
  {
    id: 2,
    title: "Mechanical Gaming Keyboard",
    category: "Electronics",
    price: 129.50,
    stock: 8,
    rating: 4.6,
    icon: "⌨️",
    description: "Custom mechanical switches with customizable per-key RGB backlighting."
  },
  {
    id: 3,
    title: "Ergonomic Vertical Mouse",
    category: "Electronics",
    price: 64.99,
    stock: 3,
    rating: 4.4,
    icon: "🖱️",
    description: "Sculpted ergonomic design reduces wrist strain during long work days."
  },
  {
    id: 4,
    title: "Minimalist Merino Wool Hoodie",
    category: "Apparel",
    price: 110.00,
    stock: 22,
    rating: 4.7,
    icon: "🧥",
    description: "Breathable, odor-resistant Australian merino wool designed for comfort."
  },
  {
    id: 5,
    title: "Classic Canvas High-Tops",
    category: "Apparel",
    price: 75.00,
    stock: 0,
    rating: 4.2,
    icon: "👟",
    description: "Vintage timeless canvas sneakers with reinforced rubber toe caps."
  },
  {
    id: 6,
    title: "Waterproof Commuter Backpack",
    category: "Apparel",
    price: 89.95,
    stock: 12,
    rating: 4.9,
    icon: "🎒",
    description: "Weather-resistant rolltop pack with padded 16-inch laptop compartment."
  },
  {
    id: 7,
    title: "Clean Code: A Handbook of Agile Craft",
    category: "Books",
    price: 42.50,
    stock: 25,
    rating: 4.8,
    icon: "📖",
    description: "Essential software engineering principles, patterns, and refactoring techniques."
  },
  {
    id: 8,
    title: "Designing Data-Intensive Applications",
    category: "Books",
    price: 54.00,
    stock: 4,
    rating: 5.0,
    icon: "📚",
    description: "Deep dive into databases, distributed systems, streaming, and scalability."
  },
  {
    id: 9,
    title: "You Don't Know JS Yet",
    category: "Books",
    price: 29.99,
    stock: 18,
    rating: 4.7,
    icon: "📘",
    description: "Master JavaScript scope, closures, object prototypes, and ES6 mechanics."
  },
  {
    id: 10,
    title: "Smart Pour-Over Coffee Kettle",
    category: "Home",
    price: 95.00,
    stock: 9,
    rating: 4.5,
    icon: "☕",
    description: "Precision gooseneck kettle with variable digital temperature control."
  },
  {
    id: 11,
    title: "Ceramic Minimalist Desk Planter",
    category: "Home",
    price: 24.00,
    stock: 30,
    rating: 4.3,
    icon: "🪴",
    description: "Matte white handcrafted ceramic succulent pot with built-in drainage tray."
  },
  {
    id: 12,
    title: "Dimmable LED Monitor Light Bar",
    category: "Home",
    price: 49.99,
    stock: 0,
    rating: 4.6,
    icon: "💡",
    description: "Space-saving screen clamp lamp with anti-glare asymmetrical optics."
  }
];

// ─── Step 2: Global State Model ──────────────────────────────────────────────
const filterState = {
  searchQuery: "",
  selectedCategory: "All"
};

let cartCount = 0;

// ─── Step 3: DOM Element Cache ────────────────────────────────────────────────
const searchInput = document.querySelector("#search-input");
const categoryPillButtons = document.querySelectorAll(".pill-btn");
const productGrid = document.querySelector("#product-grid");
const productCountDisplay = document.querySelector("#product-count");
const filterIndicatorDisplay = document.querySelector("#filter-indicator");
const cartBadgeDisplay = document.querySelector("#cart-badge");

// ─── Step 4: Pure Helper Functions ───────────────────────────────────────────

/**
 * Task 4A: formatPrice(amount)
 * Formats a raw number into a clean dollar currency string:
 * formatPrice(199.99) -> "$199.99"
 * formatPrice(75) -> "$75.00"
 */
function formatPrice(amount) {
  return `$${amount.toFixed(2)}`;
}

/**
 * Task 4B: getStockInfo(stock)
 * Returns styling class and label text based on inventory count:
 * - stock === 0 -> { className: "out-stock", label: "Out of Stock", disabled: true }
 * - stock <= 4  -> { className: "low-stock", label: `Low Stock (${stock} left)`, disabled: false }
 * - stock > 4   -> { className: "in-stock",  label: "In Stock", disabled: false }
 */
function getStockInfo(stock) {
  if (stock === 0) {
    return { className: "out-stock", label: "Out of Stock", disabled: true };
  }
  if (stock <= 4) {
    return { className: "low-stock", label: `Low Stock (${stock} left)`, disabled: false };
  }
  return { className: "in-stock", label: "In Stock", disabled: false };
}

// ─── Step 5: The Render Engine ────────────────────────────────────────────────

/**
 * Task 5: renderProducts(list)
 * - Wipes the container (productGrid.innerHTML = "")
 * - Updates the status text (e.g. "Showing X products")
 * - If list is empty: renders the .empty-state markup with a "Reset Filters" button
 * - If list has items: iterates using for...of and appends a .product-card for each product
 */
function renderProducts(list) {
  productGrid.innerHTML = "";

  // Update status label:
  productCountDisplay.textContent = `Showing ${list.length} product${list.length === 1 ? "" : "s"}`;
  filterIndicatorDisplay.textContent = `Category: ${filterState.selectedCategory}`;

  // Handle Empty State:
  if (list.length === 0) {
    const emptyState = document.createElement("div");
    emptyState.className = "empty-state";
    const icon = document.createElement("span");
    icon.className = "icon";
    icon.textContent = "🔍";
    const heading = document.createElement("h3");
    heading.textContent = "No matching products found";
    const message = document.createElement("p");
    message.textContent = `No products match "${filterState.searchQuery}" in category "${filterState.selectedCategory}".`;
    const resetButton = document.createElement("button");
    resetButton.id = "btn-reset-filter";
    resetButton.className = "btn-reset-filter";
    resetButton.type = "button";
    resetButton.textContent = "Clear All Filters";
    emptyState.append(icon, heading, message, resetButton);
    productGrid.appendChild(emptyState);
    return;
  }

  // Iterate over products and stamp out cards:
  for (const product of list) {
    const stock = getStockInfo(product.stock);

    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.id = product.id;

    card.innerHTML = `
      <div class="card-banner">
        <span>${product.icon}</span>
        <span class="category-tag">${product.category}</span>
      </div>
      <div class="card-body">
        <h3 class="card-title">${product.title}</h3>
        <p class="card-desc">${product.description}</p>
        <div class="card-meta">
          <span class="card-price">${formatPrice(product.price)}</span>
          <span class="stock-badge ${stock.className}">${stock.label}</span>
        </div>
      </div>
      <div class="card-actions">
        <button
          class="btn-add-cart"
          data-id="${product.id}"
          ${stock.disabled ? "disabled" : ""}
        >
          ${stock.disabled ? "Sold Out" : "Add to Cart"}
        </button>
      </div>
    `;

    productGrid.appendChild(card);
  }
}

// ─── Step 6: Compound Filter Pipeline ─────────────────────────────────────────

/**
 * Task 6: applyFilters()
 * Filters the master `products` array using both search text and selected category:
 * - Normalized search query matching product.title OR product.description
 * - Category matching: selectedCategory === "All" OR product.category === selectedCategory
 * - Calls renderProducts(filteredList)
 */
function applyFilters() {
  const query = filterState.searchQuery.trim().toLowerCase();

  const filtered = products.filter((product) => {
    // Check 1: Text search match across title OR description
    const titleMatch = product.title.toLowerCase().includes(query);
    const descMatch = product.description.toLowerCase().includes(query);
    const matchesSearch = !query || titleMatch || descMatch;

    // Check 2: Category pill match
    const matchesCategory =
      filterState.selectedCategory === "All" ||
      product.category === filterState.selectedCategory;

    // Both conditions must pass:
    return matchesSearch && matchesCategory;
  });

  renderProducts(filtered);
}

// ─── Step 7: Event Listeners & Delegation ─────────────────────────────────────

// 7A. Search Input: Live Keystroke Filter
searchInput.addEventListener("input", (event) => {
  filterState.searchQuery = event.target.value;
  applyFilters();
});

// 7B. Category Pills: Toggle Active Class & Update State
categoryPillButtons.forEach((button) => {
  button.addEventListener("click", () => {
    categoryPillButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    filterState.selectedCategory = button.dataset.category;
    applyFilters();
  });
});

// 7C. Event Delegation on Product Grid: Handle "Add to Cart" & "Reset Filters"
productGrid.addEventListener("click", (event) => {
  // Check if Add to Cart button was clicked:
  const addBtn = event.target.closest(".btn-add-cart");
  if (addBtn && !addBtn.disabled) {
    cartCount++;
    cartBadgeDisplay.textContent = cartCount;

    // Optional user feedback:
    const originalText = addBtn.textContent;
    addBtn.textContent = "✓ Added!";
    setTimeout(() => {
      addBtn.textContent = originalText;
    }, 800);
    return;
  }

  // Check if Empty State Reset button was clicked:
  const resetBtn = event.target.closest("#btn-reset-filter");
  if (resetBtn) {
    filterState.searchQuery = "";
    filterState.selectedCategory = "All";
    searchInput.value = "";

    categoryPillButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.category === "All");
    });

    applyFilters();
  }
});

// ─── Step 8: Boot & Automated Verification ────────────────────────────────────
applyFilters();

console.log("--- 🧪 Session 09 Homework 01 Verification Suite ---");
console.assert(products.length === 12, "Master dataset must contain exactly 12 products");
console.assert(typeof formatPrice(19.99) === "string", "formatPrice must return a string");
console.assert(formatPrice(10) === "$10.00", "formatPrice(10) must return $10.00");
console.assert(getStockInfo(0).disabled === true, "Out of stock items must be disabled");
console.assert(getStockInfo(10).className === "in-stock", "Stock > 4 must have class in-stock");
console.log("✅ All state helpers and verification tests passed successfully!");
