/* =========================================================
   CraveRush — Interactive Food Delivery Logic (Vanilla JS)
   ========================================================= */

const MENU_ITEMS = [
  {
    id: 1,
    name: "Double Smash Truffle Burger",
    category: "Burgers",
    price: 14.99,
    rating: 4.9,
    prepTime: 18,
    veg: false,
    popular: true,
    image: "images/hero.jpg",
    desc: "Two seared Angus beef patties, aged sharp cheddar, caramelized onions, house truffle aioli & crispy fries."
  },
  {
    id: 2,
    name: "Neapolitan Margherita Pizza",
    category: "Pizza",
    price: 15.50,
    rating: 4.9,
    prepTime: 20,
    veg: true,
    popular: true,
    image: "images/pizza.jpg",
    desc: "48-hour sourdough crust blistered in a wood oven, San Marzano tomato sauce, buffalo mozzarella & sweet basil."
  },
  {
    id: 3,
    name: "Tokyo Dragon & Salmon Platter",
    category: "Sushi",
    price: 21.99,
    rating: 4.9,
    prepTime: 22,
    veg: false,
    popular: true,
    image: "images/sushi.jpg",
    desc: "14-piece chef selection with Atlantic salmon nigiri, spicy tuna maki, and avocado dragon rolls."
  },
  {
    id: 4,
    name: "Wild Mushroom Truffle Tagliatelle",
    category: "Pasta",
    price: 16.99,
    rating: 4.8,
    prepTime: 19,
    veg: true,
    popular: true,
    image: "images/pasta.jpg",
    desc: "Fresh handmade pasta ribbons tossed in black truffle cream, roasted chanterelles & aged Parmigiano-Reggiano."
  },
  {
    id: 5,
    name: "Mediterranean Chicken Power Bowl",
    category: "Healthy",
    price: 13.99,
    rating: 4.8,
    prepTime: 15,
    veg: false,
    popular: false,
    image: "images/bowl.jpg",
    desc: "Char-grilled herb chicken, sliced avocado, fluffy quinoa, roasted sweet potato, feta & lemon tahini drizzle."
  },
  {
    id: 6,
    name: "Molten Dark Chocolate Lava Cake",
    category: "Desserts",
    price: 8.99,
    rating: 5.0,
    prepTime: 12,
    veg: true,
    popular: true,
    image: "images/dessert.jpg",
    desc: "Warm Belgian dark chocolate cake with a flowing ganache core, Madagascar vanilla bean gelato & raspberries."
  },
  {
    id: 7,
    name: "Smoky BBQ Brioche Burger",
    category: "Burgers",
    price: 13.50,
    rating: 4.7,
    prepTime: 17,
    veg: false,
    popular: false,
    image: "images/hero.jpg",
    desc: "Flame-grilled beef patty, smoked gouda, crispy onion strings, dill pickles & hickory BBQ glaze."
  },
  {
    id: 8,
    name: "Truffle Burrata Wood-Fired Pizza",
    category: "Pizza",
    price: 17.50,
    rating: 4.9,
    prepTime: 21,
    veg: true,
    popular: false,
    image: "images/pizza.jpg",
    desc: "Creamy pugliese burrata, roasted cherry tomatoes, extra-virgin olive oil & fresh oregano leaves."
  },
  {
    id: 9,
    name: "Avocado Quinoa Harvest Bowl",
    category: "Healthy",
    price: 12.50,
    rating: 4.7,
    prepTime: 14,
    veg: true,
    popular: false,
    image: "images/bowl.jpg",
    desc: "100% plant-rich superfood bowl with herbed quinoa, avocado, sweet potatoes, cherry tomatoes & tahini."
  },
  {
    id: 10,
    name: "Creamy Alfredo Parmigiano Pasta",
    category: "Pasta",
    price: 14.99,
    rating: 4.8,
    prepTime: 16,
    veg: true,
    popular: false,
    image: "images/pasta.jpg",
    desc: "Silky garlic butter and 24-month aged parmesan cream sauce folded over artisan ribbon tagliatelle."
  },
  {
    id: 11,
    name: "Salmon Sashimi & Maki Box",
    category: "Sushi",
    price: 18.99,
    rating: 4.8,
    prepTime: 20,
    veg: false,
    popular: false,
    image: "images/sushi.jpg",
    desc: "Fresh Norwegian salmon nigiri paired with crunchy avocado cucumber rolls, pickled ginger & wasabi."
  },
  {
    id: 12,
    name: "Raspberry Gelato Fudge Duo",
    category: "Desserts",
    price: 9.50,
    rating: 4.9,
    prepTime: 10,
    veg: true,
    popular: false,
    image: "images/dessert.jpg",
    desc: "Double scoop artisan vanilla bean gelato served over warm fudge brownie crumble and fresh berries."
  }
];

const CATEGORIES = [
  { name: "All", icon: "🍽️" },
  { name: "Burgers", icon: "🍔" },
  { name: "Pizza", icon: "🍕" },
  { name: "Sushi", icon: "🍣" },
  { name: "Pasta", icon: "🍝" },
  { name: "Healthy", icon: "🥗" },
  { name: "Desserts", icon: "🍫" }
];

const PROMO_CODES = {
  CRAVE20: { type: "percent", value: 20, minSubtotal: 20, label: "20% OFF Order" },
  FREEDEL: { type: "freedel", value: 0, minSubtotal: 0, label: "Free Express Delivery" },
  WELCOME10: { type: "fixed", value: 10, minSubtotal: 25, label: "$10 Welcome Discount" }
};

const ADDON_OPTIONS = [
  { id: "cheese", label: "Extra Cheese", price: 1.50 },
  { id: "sauce", label: "Signature Truffle Dip", price: 1.25 },
  { id: "fries", label: "Side Crispy Fries", price: 3.00 },
  { id: "drink", label: "Sparkling Lemon Drink", price: 2.50 }
];

const FREE_DELIVERY_THRESHOLD = 30;
const BASE_DELIVERY_FEE = 3.99;

// ==================== APPLICATION STATE ====================
const state = {
  category: "All",
  search: "",
  vegOnly: false,
  favOnly: false,
  sort: "featured",
  cart: JSON.parse(localStorage.getItem("craverush_cart") || "[]"),
  favorites: JSON.parse(localStorage.getItem("craverush_favs") || "[]"),
  promo: localStorage.getItem("craverush_promo") || null,
  theme: localStorage.getItem("craverush_theme") || "light",
  activeOrder: JSON.parse(localStorage.getItem("craverush_order") || "null"),
  trackerTimer: null
};

// ==================== DOM REFERENCES ====================
const dom = {
  categoryBar: document.getElementById("categoryBar"),
  menuGrid: document.getElementById("menuGrid"),
  emptyState: document.getElementById("emptyState"),
  searchInput: document.getElementById("searchInput"),
  vegOnlyToggle: document.getElementById("vegOnlyToggle"),
  sortSelect: document.getElementById("sortSelect"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),

  favFilterBtn: document.getElementById("favFilterBtn"),
  favCount: document.getElementById("favCount"),
  themeToggle: document.getElementById("themeToggle"),
  themeIcon: document.getElementById("themeIcon"),
  burgerBtn: document.getElementById("burgerBtn"),
  navLinks: document.getElementById("navLinks"),

  openCartBtn: document.getElementById("openCartBtn"),
  closeCartBtn: document.getElementById("closeCartBtn"),
  cartDrawer: document.getElementById("cartDrawer"),
  backdrop: document.getElementById("backdrop"),
  cartCount: document.getElementById("cartCount"),
  cartHeaderCount: document.getElementById("cartHeaderCount"),
  cartItemsList: document.getElementById("cartItemsList"),
  cartFooter: document.getElementById("cartFooter"),
  freeShipText: document.getElementById("freeShipText"),
  freeShipFill: document.getElementById("freeShipFill"),

  promoForm: document.getElementById("promoForm"),
  promoInput: document.getElementById("promoInput"),
  activePromoTag: document.getElementById("activePromoTag"),
  sumSubtotal: document.getElementById("sumSubtotal"),
  sumDelivery: document.getElementById("sumDelivery"),
  sumDiscountRow: document.getElementById("sumDiscountRow"),
  sumDiscount: document.getElementById("sumDiscount"),
  sumTotal: document.getElementById("sumTotal"),
  proceedCheckoutBtn: document.getElementById("proceedCheckoutBtn"),
  clearCartBtn: document.getElementById("clearCartBtn"),

  dishModal: document.getElementById("dishModal"),
  dishModalContent: document.getElementById("dishModalContent"),
  closeDishModal: document.getElementById("closeDishModal"),

  checkoutModal: document.getElementById("checkoutModal"),
  closeCheckoutModal: document.getElementById("closeCheckoutModal"),
  checkoutForm: document.getElementById("checkoutForm"),
  checkoutTotalAmount: document.getElementById("checkoutTotalAmount"),
  orderTrackerView: document.getElementById("orderTrackerView"),
  trackOrderNavBtn: document.getElementById("trackOrderNavBtn"),
  closeTrackerDoneBtn: document.getElementById("closeTrackerDoneBtn"),

  locationForm: document.getElementById("locationForm"),
  deliveryAreaInput: document.getElementById("deliveryAreaInput"),
  custAddress: document.getElementById("custAddress"),
  newsletterForm: document.getElementById("newsletterForm"),
  newsletterEmail: document.getElementById("newsletterEmail"),
  toastContainer: document.getElementById("toastContainer")
};

// ==================== HELPERS ====================
const formatMoney = (val) => `$${val.toFixed(2)}`;

function showToast(message) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  dom.toastContainer.appendChild(el);
  setTimeout(() => el.remove(), 2800);
}

function saveState() {
  localStorage.setItem("craverush_cart", JSON.stringify(state.cart));
  localStorage.setItem("craverush_favs", JSON.stringify(state.favorites));
  if (state.promo) {
    localStorage.setItem("craverush_promo", state.promo);
  } else {
    localStorage.removeItem("craverush_promo");
  }
}

// ==================== THEME ====================
function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  dom.themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("craverush_theme", theme);
}

// ==================== RENDER CATEGORIES ====================
function renderCategories() {
  dom.categoryBar.innerHTML = CATEGORIES.map((cat) => {
    const active = state.category === cat.name ? "active" : "";
    return `
      <button class="cat-pill ${active}" data-cat="${cat.name}" role="tab">
        <span>${cat.icon}</span>
        <span>${cat.name}</span>
      </button>
    `;
  }).join("");
}

// ==================== RENDER MENU ====================
function getFilteredMenu() {
  let list = MENU_ITEMS.filter((item) => {
    if (state.category !== "All" && item.category !== state.category) return false;
    if (state.vegOnly && !item.veg) return false;
    if (state.favOnly && !state.favorites.includes(item.id)) return false;
    if (state.search) {
      const q = state.search.toLowerCase();
      const hay = `${item.name} ${item.category} ${item.desc}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
  else if (state.sort === "rating") list.sort((a, b) => b.rating - a.rating);
  else if (state.sort === "fast") list.sort((a, b) => a.prepTime - b.prepTime);
  else list.sort((a, b) => Number(b.popular) - Number(a.popular));

  return list;
}

function getBaseItemQtyInCart(dishId) {
  const key = `${dishId}-Regular-`;
  const found = state.cart.find((c) => c.cartKey === key);
  return found ? found.qty : 0;
}

function renderMenu() {
  const items = getFilteredMenu();

  if (items.length === 0) {
    dom.menuGrid.innerHTML = "";
    dom.emptyState.hidden = false;
    return;
  }

  dom.emptyState.hidden = true;
  dom.menuGrid.innerHTML = items.map((dish) => {
    const isFav = state.favorites.includes(dish.id);
    const qty = getBaseItemQtyInCart(dish.id);

    return `
      <article class="dish-card" data-id="${dish.id}">
        <div class="dish-thumb" data-open-dish="${dish.id}">
          <img src="${dish.image}" alt="${dish.name}" loading="lazy" />
          <div class="dish-badges">
            ${dish.popular ? `<span class="tag-chip popular">🔥 Popular</span>` : ""}
            ${dish.veg ? `<span class="tag-chip veg">🌿 Veg</span>` : ""}
          </div>
          <button class="fav-btn ${isFav ? "active" : ""}" data-fav="${dish.id}" aria-label="Save to favorites">
            ${isFav ? "♥" : "♡"}
          </button>
          <span class="prep-chip">⏱️ ${dish.prepTime} min</span>
        </div>

        <div class="dish-body">
          <div class="dish-meta">
            <span>${dish.category}</span>
            <span class="rating-pill">★ ${dish.rating.toFixed(1)}</span>
          </div>
          <h3 class="dish-title" data-open-dish="${dish.id}">${dish.name}</h3>
          <p class="dish-desc">${dish.desc}</p>

          <div class="dish-footer">
            <span class="dish-price">${formatMoney(dish.price)}</span>
            <div class="card-actions">
              <button class="customize-btn" data-open-dish="${dish.id}">Options</button>
              ${
                qty > 0
                  ? `<div class="qty-stepper">
                      <button data-quick-dec="${dish.id}" aria-label="Decrease">−</button>
                      <span>${qty}</span>
                      <button data-quick-inc="${dish.id}" aria-label="Increase">+</button>
                    </div>`
                  : `<button class="add-btn" data-quick-inc="${dish.id}">+ Add</button>`
              }
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function updateFavoritesBadge() {
  const count = state.favorites.length;
  dom.favCount.hidden = count === 0;
  dom.favCount.textContent = count;
  dom.favFilterBtn.classList.toggle("active", state.favOnly);
}

// ==================== CART MANAGEMENT ====================
function addToCart(dishId, size = "Regular", addons = [], qtyToAdd = 1) {
  const dish = MENU_ITEMS.find((d) => d.id === dishId);
  if (!dish) return;

  const sizeExtra = size === "Large" ? 3.50 : 0;
  const addonObjs = ADDON_OPTIONS.filter((a) => addons.includes(a.id));
  const addonExtra = addonObjs.reduce((sum, a) => sum + a.price, 0);
  const unitPrice = dish.price + sizeExtra + addonExtra;

  const sortedAddonIds = addonObjs.map((a) => a.id).sort().join(",");
  const cartKey = `${dish.id}-${size}-${sortedAddonIds}`;

  const existing = state.cart.find((item) => item.cartKey === cartKey);
  if (existing) {
    existing.qty += qtyToAdd;
  } else {
    state.cart.push({
      cartKey,
      dishId: dish.id,
      name: dish.name,
      image: dish.image,
      size,
      addons: addonObjs.map((a) => a.label),
      unitPrice,
      qty: qtyToAdd
    });
  }

  saveState();
  renderMenu();
  renderCart();
  showToast(`Added "${dish.name}" to cart 🛒`);
}

function changeCartQty(cartKey, delta) {
  const idx = state.cart.findIndex((c) => c.cartKey === cartKey);
  if (idx === -1) return;

  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }

  saveState();
  renderMenu();
  renderCart();
}

function calculateTotals() {
  const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  let delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : BASE_DELIVERY_FEE;
  let discount = 0;

  if (state.promo && PROMO_CODES[state.promo] && subtotal > 0) {
    const rule = PROMO_CODES[state.promo];
    if (subtotal >= rule.minSubtotal) {
      if (rule.type === "percent") {
        discount = subtotal * (rule.value / 100);
      } else if (rule.type === "fixed") {
        discount = Math.min(subtotal, rule.value);
      } else if (rule.type === "freedel") {
        delivery = 0;
      }
    }
  }

  const total = Math.max(0, subtotal - discount + delivery);
  return { subtotal, delivery, discount, total };
}

function renderCart() {
  const totalCount = state.cart.reduce((s, i) => s + i.qty, 0);
  dom.cartCount.textContent = totalCount;
  dom.cartHeaderCount.textContent = `${totalCount} ${totalCount === 1 ? "item" : "items"}`;

  const { subtotal, delivery, discount, total } = calculateTotals();

  // Free delivery progress bar
  const pct = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);
  dom.freeShipFill.style.width = `${pct}%`;
  if (subtotal >= FREE_DELIVERY_THRESHOLD || (state.promo === "FREEDEL" && subtotal > 0)) {
    dom.freeShipText.innerHTML = `🎉 You unlocked <strong>FREE Express Delivery!</strong>`;
  } else {
    const rem = FREE_DELIVERY_THRESHOLD - subtotal;
    dom.freeShipText.innerHTML = `Add <strong>${formatMoney(rem)}</strong> more for FREE delivery!`;
  }

  if (state.cart.length === 0) {
    dom.cartItemsList.innerHTML = `
      <div class="cart-empty">
        <span>🛍️</span>
        <h4>Your cart is empty</h4>
        <p>Explore the menu and add something delicious!</p>
      </div>
    `;
    dom.proceedCheckoutBtn.disabled = true;
    dom.proceedCheckoutBtn.style.opacity = "0.5";
  } else {
    dom.proceedCheckoutBtn.disabled = false;
    dom.proceedCheckoutBtn.style.opacity = "1";
    dom.cartItemsList.innerHTML = state.cart.map((item) => {
      const optSummary = [
        item.size !== "Regular" ? `${item.size} Size` : null,
        ...item.addons
      ].filter(Boolean).join(" • ");

      return `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" />
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <div class="cart-item-opts">${optSummary || "Standard Prep"}</div>
            <div class="cart-item-bottom">
              <span class="cart-item-price">${formatMoney(item.unitPrice * item.qty)}</span>
              <div class="qty-stepper">
                <button data-cart-dec="${item.cartKey}" aria-label="Decrease">−</button>
                <span>${item.qty}</span>
                <button data-cart-inc="${item.cartKey}" aria-label="Increase">+</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  // Promo Tag
  if (state.promo && PROMO_CODES[state.promo]) {
    const rule = PROMO_CODES[state.promo];
    const meetsMin = subtotal >= rule.minSubtotal;
    dom.activePromoTag.hidden = false;
    dom.activePromoTag.innerHTML = `
      <span>🏷️ ${state.promo}: ${meetsMin ? rule.label : `Min ${formatMoney(rule.minSubtotal)}`}</span>
      <button id="removePromoBtn" aria-label="Remove promo">✕</button>
    `;
  } else {
    dom.activePromoTag.hidden = true;
  }

  dom.sumSubtotal.textContent = formatMoney(subtotal);
  dom.sumDelivery.textContent = delivery === 0 ? "FREE" : formatMoney(delivery);
  dom.sumDiscountRow.hidden = discount === 0;
  dom.sumDiscount.textContent = `-${formatMoney(discount)}`;
  dom.sumTotal.textContent = formatMoney(total);
  dom.checkoutTotalAmount.textContent = formatMoney(total);
}

function toggleCart(open) {
  dom.cartDrawer.classList.toggle("open", open);
  dom.backdrop.classList.toggle("open", open);
}

// ==================== DISH CUSTOMIZATION MODAL ====================
function openDishModal(dishId) {
  const dish = MENU_ITEMS.find((d) => d.id === dishId);
  if (!dish) return;

  dom.dishModalContent.innerHTML = `
    <div class="dish-modal-hero">
      <img src="${dish.image}" alt="${dish.name}" />
    </div>
    <form class="dish-modal-body" id="customDishForm">
      <h3>${dish.name}</h3>
      <p>${dish.desc}</p>

      <div class="opt-group">
        <h4>Choose Portion Size</h4>
        <div class="opt-list">
          <label class="opt-chip">
            <span><input type="radio" name="size" value="Regular" checked /> Regular</span>
            <span>${formatMoney(dish.price)}</span>
          </label>
          <label class="opt-chip">
            <span><input type="radio" name="size" value="Large" /> Large</span>
            <span>+${formatMoney(3.5)}</span>
          </label>
        </div>
      </div>

      <div class="opt-group">
        <h4>Optional Extras</h4>
        <div class="opt-list">
          ${ADDON_OPTIONS.map((a) => `
            <label class="opt-chip">
              <span><input type="checkbox" name="addon" value="${a.id}" /> ${a.label}</span>
              <span>+${formatMoney(a.price)}</span>
            </label>
          `).join("")}
        </div>
      </div>

      <button type="submit" class="btn btn-primary btn-block" id="customAddSubmit">
        Add to Order — ${formatMoney(dish.price)}
      </button>
    </form>
  `;

  const form = document.getElementById("customDishForm");
  const submitBtn = document.getElementById("customAddSubmit");

  const updateLivePrice = () => {
    const size = form.elements.size.value;
    const checkedAddons = [...form.querySelectorAll('input[name="addon"]:checked')].map((i) => i.value);
    const sizeExtra = size === "Large" ? 3.5 : 0;
    const addonExtra = ADDON_OPTIONS.filter((a) => checkedAddons.includes(a.id)).reduce((s, a) => s + a.price, 0);
    submitBtn.textContent = `Add to Order — ${formatMoney(dish.price + sizeExtra + addonExtra)}`;
  };

  form.addEventListener("change", updateLivePrice);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const size = form.elements.size.value;
    const checkedAddons = [...form.querySelectorAll('input[name="addon"]:checked')].map((i) => i.value);
    addToCart(dish.id, size, checkedAddons, 1);
    dom.dishModal.hidden = true;
  });

  dom.dishModal.hidden = false;
}

// ==================== CHECKOUT & LIVE ORDER TRACKER ====================
function openCheckout() {
  if (state.cart.length === 0) return;
  toggleCart(false);
  dom.checkoutForm.hidden = false;
  dom.orderTrackerView.hidden = true;
  dom.checkoutModal.hidden = false;
}

function startOrderTracker(order) {
  state.activeOrder = order;
  localStorage.setItem("craverush_order", JSON.stringify(order));
  dom.trackOrderNavBtn.hidden = false;

  dom.checkoutForm.hidden = true;
  dom.orderTrackerView.hidden = false;
  dom.checkoutModal.hidden = false;

  document.getElementById("trackerOrderId").textContent = `ORDER #${order.id}`;
  document.getElementById("trackerReceipt").innerHTML = `
    <h4>Delivery To: ${order.customer}</h4>
    <div class="receipt-line"><span>📍 ${order.address}</span><span>${order.payment}</span></div>
    <hr style="border:none;border-top:1px dashed var(--border);margin:8px 0;" />
    ${order.items.map((i) => `
      <div class="receipt-line">
        <span>${i.qty}× ${i.name}</span>
        <span>${formatMoney(i.unitPrice * i.qty)}</span>
      </div>
    `).join("")}
    <div class="receipt-line" style="font-weight:800;color:var(--text);margin-top:6px;">
      <span>Total Paid</span>
      <span>${formatMoney(order.total)}</span>
    </div>
  `;

  const stages = [
    { eta: "24 mins", desc: "Order confirmed! Sending ticket to the chef." },
    { eta: "18 mins", desc: "Chef is freshly preparing & plating your meal 👨‍🍳" },
    { eta: "8 mins", desc: "Rider picked up your order and is heading your way 🛵" },
    { eta: "Arrived!", desc: "Enjoy your meal! Hot & fresh at your doorstep 🎉" }
  ];

  let step = 0;
  const renderStep = (idx) => {
    document.getElementById("trackerEta").textContent = stages[idx].eta;
    document.getElementById("trackerStatusDesc").textContent = stages[idx].desc;
    document.querySelectorAll("#trackerSteps .t-step").forEach((el, i) => {
      el.classList.toggle("done", i < idx || idx === 3);
      el.classList.toggle("active", i === idx && idx < 3);
    });
  };

  renderStep(0);
  clearInterval(state.trackerTimer);
  state.trackerTimer = setInterval(() => {
    step++;
    if (step < stages.length) {
      renderStep(step);
    } else {
      clearInterval(state.trackerTimer);
    }
  }, 4500);
}

// ==================== EVENT LISTENERS ====================
function bindEvents() {
  // Category selection
  dom.categoryBar.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    state.category = btn.dataset.cat;
    renderCategories();
    renderMenu();
  });

  // Search, Veg, Sort, Reset
  dom.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value.trim();
    renderMenu();
  });

  dom.vegOnlyToggle.addEventListener("change", (e) => {
    state.vegOnly = e.target.checked;
    renderMenu();
  });

  dom.sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderMenu();
  });

  dom.resetFiltersBtn.addEventListener("click", () => {
    state.category = "All";
    state.search = "";
    state.vegOnly = false;
    state.favOnly = false;
    dom.searchInput.value = "";
    dom.vegOnlyToggle.checked = false;
    updateFavoritesBadge();
    renderCategories();
    renderMenu();
  });

  // Favorites filter toggle
  dom.favFilterBtn.addEventListener("click", () => {
    state.favOnly = !state.favOnly;
    updateFavoritesBadge();
    renderMenu();
    document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
  });

  // Theme toggle
  dom.themeToggle.addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  // Mobile nav burger
  dom.burgerBtn.addEventListener("click", () => {
    const open = dom.navLinks.classList.toggle("open");
    dom.burgerBtn.setAttribute("aria-expanded", String(open));
  });

  dom.navLinks.addEventListener("click", () => {
    dom.navLinks.classList.remove("open");
  });

  // Menu card interactions (event delegation)
  dom.menuGrid.addEventListener("click", (e) => {
    const favBtn = e.target.closest("[data-fav]");
    if (favBtn) {
      const id = Number(favBtn.dataset.fav);
      if (state.favorites.includes(id)) {
        state.favorites = state.favorites.filter((f) => f !== id);
        showToast("Removed from favorites");
      } else {
        state.favorites.push(id);
        showToast("Saved to favorites ♥");
      }
      saveState();
      updateFavoritesBadge();
      renderMenu();
      return;
    }

    const incBtn = e.target.closest("[data-quick-inc]");
    if (incBtn) {
      addToCart(Number(incBtn.dataset.quickInc), "Regular", [], 1);
      return;
    }

    const decBtn = e.target.closest("[data-quick-dec]");
    if (decBtn) {
      changeCartQty(`${decBtn.dataset.quickDec}-Regular-`, -1);
      return;
    }

    const openDishEl = e.target.closest("[data-open-dish]");
    if (openDishEl) {
      openDishModal(Number(openDishEl.dataset.openDish));
    }
  });

  // Promo Deal Banner Buttons
  document.querySelectorAll(".apply-promo-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.promo = btn.dataset.code;
      saveState();
      renderCart();
      showToast(`Promo code ${state.promo} applied! 🎉`);
      toggleCart(true);
    });
  });

  // Cart drawer controls
  dom.openCartBtn.addEventListener("click", () => toggleCart(true));
  dom.closeCartBtn.addEventListener("click", () => toggleCart(false));
  dom.backdrop.addEventListener("click", () => toggleCart(false));

  dom.cartItemsList.addEventListener("click", (e) => {
    const inc = e.target.closest("[data-cart-inc]");
    if (inc) changeCartQty(inc.dataset.cartInc, 1);
    const dec = e.target.closest("[data-cart-dec]");
    if (dec) changeCartQty(dec.dataset.cartDec, -1);
  });

  dom.promoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const code = dom.promoInput.value.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      state.promo = code;
      dom.promoInput.value = "";
      saveState();
      renderCart();
      showToast(`Promo ${code} applied! 🎉`);
    } else {
      showToast("Invalid promo code. Try CRAVE20 or FREEDEL");
    }
  });

  dom.activePromoTag.addEventListener("click", (e) => {
    if (e.target.id === "removePromoBtn") {
      state.promo = null;
      saveState();
      renderCart();
      showToast("Promo code removed");
    }
  });

  dom.clearCartBtn.addEventListener("click", () => {
    state.cart = [];
    saveState();
    renderMenu();
    renderCart();
  });

  dom.proceedCheckoutBtn.addEventListener("click", openCheckout);

  // Close modals
  dom.closeDishModal.addEventListener("click", () => (dom.dishModal.hidden = true));
  dom.dishModal.addEventListener("click", (e) => {
    if (e.target === dom.dishModal) dom.dishModal.hidden = true;
  });

  dom.closeCheckoutModal.addEventListener("click", () => (dom.checkoutModal.hidden = true));
  dom.closeTrackerDoneBtn.addEventListener("click", () => (dom.checkoutModal.hidden = true));
  dom.checkoutModal.addEventListener("click", (e) => {
    if (e.target === dom.checkoutModal) dom.checkoutModal.hidden = true;
  });

  // Checkout submit
  dom.checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const { total } = calculateTotals();
    const payMethod = dom.checkoutForm.querySelector('input[name="payMethod"]:checked').value;

    const order = {
      id: `CR-${Math.floor(1000 + Math.random() * 9000)}`,
      customer: document.getElementById("custName").value.trim(),
      phone: document.getElementById("custPhone").value.trim(),
      address: dom.custAddress.value.trim(),
      payment: payMethod,
      items: [...state.cart],
      total
    };

    state.cart = [];
    state.promo = null;
    saveState();
    renderMenu();
    renderCart();
    showToast("Order placed! Tracking live delivery 🛵");
    startOrderTracker(order);
  });

  // Reopen active order tracker
  dom.trackOrderNavBtn.addEventListener("click", () => {
    if (state.activeOrder) startOrderTracker(state.activeOrder);
  });

  // Hero location bar prefills checkout address & scrolls to menu
  dom.locationForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const area = dom.deliveryAreaInput.value.trim();
    if (area) {
      dom.custAddress.value = area;
      showToast(`Delivering to "${area}" — ~25 mins away! 📍`);
    }
    document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
  });

  // Newsletter form
  dom.newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    state.promo = "WELCOME10";
    saveState();
    renderCart();
    dom.newsletterEmail.value = "";
    showToast("Subscribed! Code WELCOME10 ($10 OFF) applied 🎉");
  });

  // Footer category quick jump
  document.querySelectorAll("[data-cat-jump]").forEach((link) => {
    link.addEventListener("click", () => {
      state.category = link.dataset.catJump;
      renderCategories();
      renderMenu();
    });
  });

  // Escape key closes modals / cart
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      toggleCart(false);
      dom.dishModal.hidden = true;
      dom.checkoutModal.hidden = true;
    }
  });
}

// ==================== INITIALIZE ====================
function init() {
  applyTheme(state.theme);
  renderCategories();
  updateFavoritesBadge();
  renderMenu();
  renderCart();
  if (state.activeOrder) {
    dom.trackOrderNavBtn.hidden = false;
  }
  bindEvents();
}

init();
