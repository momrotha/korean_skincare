const PRODUCTS = [
  {
    id: 1,
    name: "Glow Essence Toner",
    brand: "COSRX",
    category: "toner",
    price: 18,
    rating: 4.8,
    reviews: 2340,
    badge: "",
    img: "https://i.pinimg.com/736x/ce/3a/63/ce3a6309df8b0682b252fa8cc4a04792.jpg",
  },
  {
    id: 2,
    name: "Snail Mucin 96% Serum",
    brand: "COSRX",
    category: "serum",
    price: 24,
    rating: 4.9,
    reviews: 5120,
    badge: "Best",
    img: "https://i.pinimg.com/1200x/dc/5d/3a/dc5d3a0c3543bdc973603fc715314b25.jpg",
  },
  {
    id: 3,
    name: "Water Bomb Sleeping Mask",
    brand: "Laneige",
    category: "mask",
    price: 34,
    rating: 4.7,
    reviews: 1890,
    badge: "",
    img: "https://i.pinimg.com/736x/30/5a/35/305a35bf333592e907cbecf37c31e0d3.jpg",
  },
  {
    id: 4,
    name: "Sun Stick SPF50+",
    brand: "Beauty of Joseon",
    category: "sunscreen",
    price: 16,
    rating: 4.8,
    reviews: 3400,
    badge: "",
    img: "https://i.pinimg.com/736x/95/74/fe/9574fe358319a858f2bf19b61d952ffa.jpg",
  },
  {
    id: 5,
    name: "Ceramide Barrier Cream",
    brand: "Dr.Jart+",
    category: "moisturizer",
    price: 48,
    rating: 4.6,
    reviews: 980,
    badge: "",
    img: "https://i.pinimg.com/736x/23/03/1b/23031b3834c7097209feeabf24663bcb.jpg",
  },
  {
    id: 6,
    name: "Mugwort Essence",
    brand: "I'm From",
    category: "serum",
    price: 32,
    rating: 4.7,
    reviews: 1230,
    badge: "New",
    img: "https://i.pinimg.com/1200x/71/64/25/7164255ca0e4fccd28254acd603b61a3.jpg",
  },
  {
    id: 7,
    name: "Rice Brightening Toner",
    brand: "Beauty of Joseon",
    category: "toner",
    price: 14,
    rating: 4.9,
    reviews: 4560,
    badge: "",
    img: "https://i.pinimg.com/736x/ef/15/4b/ef154b7b9f271996d0f1f6e528167cce.jpg",
  },
  {
    id: 8,
    name: "Tiger Grass Serum",
    brand: "Dr.Jart+",
    category: "serum",
    price: 42,
    rating: 4.5,
    reviews: 760,
    badge: "",
    img: "https://i.pinimg.com/736x/58/db/a8/58dba8453dec069aba56659b04d04332.jpg",
  },
  {
    id: 9,
    name: "AHA·BHA Clarifying Toner",
    brand: "Some By Mi",
    category: "toner",
    price: 22,
    rating: 4.8,
    reviews: 6700,
    badge: "Sale",
    img: "https://i.pinimg.com/736x/14/75/b3/1475b330216278c81d554c01d13b0f54.jpg",
  },
  {
    id: 10,
    name: "N.M.F Sheet Mask x10",
    brand: "Mediheal",
    category: "mask",
    price: 18,
    rating: 4.6,
    reviews: 3200,
    badge: "",
    img: "https://i.pinimg.com/736x/f1/4b/71/f14b713f8b230ababd8586961ba412b6.jpg",
  },
  {
    id: 11,
    name: "Triple HA Moisture Serum",
    brand: "Torriden",
    category: "serum",
    price: 28,
    rating: 4.7,
    reviews: 1450,
    badge: "New",
    img: "https://i.pinimg.com/1200x/17/5d/24/175d2486c23ff96fd396c104c1350511.jpg",
  },
  {
    id: 12,
    name: "Watermelon Glow Cream",
    brand: "Glow Recipe",
    category: "moisturizer",
    price: 39,
    rating: 4.8,
    reviews: 2100,
    badge: "",
    img: "https://i.pinimg.com/736x/dd/0d/fc/dd0dfc3adee9cc868d97e51424569411.jpg",
  },
  {
    id: 13,
    name: "Birch Juice Moisturizer",
    brand: "Numbuzin",
    category: "moisturizer",
    price: 44,
    rating: 4.6,
    reviews: 890,
    badge: "",
    img: "https://i.pinimg.com/1200x/95/be/c2/95bec23797db66cf9eaa98fb3cd6e5c0.jpg",
  },
  {
    id: 14,
    name: "Tone-Up UV SPF50+",
    brand: "Etude House",
    category: "sunscreen",
    price: 12,
    rating: 4.5,
    reviews: 2780,
    badge: "Sale",
    img: "https://i.pinimg.com/1200x/9c/cd/83/9ccd837489763c092c98a7ac75a3f16d.jpg",
  },
  {
    id: 15,
    name: "Propolis Brightening Serum",
    brand: "Benton",
    category: "serum",
    price: 26,
    rating: 4.7,
    reviews: 1670,
    badge: "",
    img: "https://i.pinimg.com/736x/02/ca/94/02ca94dc0c0af9a0c3d740ce88d291d4.jpg",
  },
  {
    id: 16,
    name: "Pure Rosehip Facial Oil",
    brand: "Klairs",
    category: "serum",
    price: 55,
    rating: 4.9,
    reviews: 3400,
    badge: "",
    img: "https://i.pinimg.com/1200x/28/fe/08/28fe089d9a84b3b394a8e06e33c8780b.jpg",
  },
];

let cart = [];
let favourites = new Set();
let currentCat = "all";

function toggleFav(id, el) {
  const btn = el.closest(".p-fav-btn") || el;
  const isFav = favourites.has(id);
  const icon = btn.querySelector("i");

  if (isFav) {
    favourites.delete(id);
    btn.classList.remove("active", "pop");
    if (icon) {
      icon.src = "images/heart-outline.png";
    }
    showToast('<i class="fa-regular fa-heart"></i> Removed from wishlist');
  } else {
    favourites.add(id);
    btn.classList.remove("pop");
    void btn.offsetWidth;
    btn.classList.add("active", "pop");
    if (icon) {
      icon.src = "images/heart-outline.png";
    }
    showToast('<i class="fa-solid fa-heart"></i> Added to wishlist!');
  }

  updateFavBadge();
  updateFavInfo();

  if (document.getElementById("price-sort").value === "fav") applyFilters();
}

function updateFavBadge() {
  const badge = document.getElementById("fav-count");
  if (!badge) return;
  badge.textContent = favourites.size;
  badge.style.display = favourites.size ? "flex" : "none";
}

function updateFavInfo() {
  const el = document.getElementById("fav-info");
  if (!el) return;
  if (favourites.size) {
    el.innerHTML = `<i class="fa-solid fa-heart" style="color:var(--rose)"></i> ${favourites.size} saved`;
    el.style.display = "inline";
  } else {
    el.style.display = "none";
  }
}

function openWishlist() {
  if (!favourites.size) {
    showToast(' <img src="images/heart-outline.png" class="fav-icon" alt="wishlist"> Your wishlist is empty');
    return;
  }
  const names = PRODUCTS.filter((p) => favourites.has(p.id)).map((p) => p.name);
  showToast(
    `<i class="fa-solid fa-heart"></i> Saved: ${names.slice(0, 2).join(", ")}${names.length > 2 ? " +more" : ""}`,
  );
}

function renderProducts(list) {
  const grid = document.getElementById("product-grid");
  document.getElementById("result-count").textContent =
    `${list.length} product${list.length !== 1 ? "s" : ""} found`;

  if (!list.length) {
    grid.innerHTML = `<div class="no-products"><div class="icon">🔍</div><p>No products found. Try a different filter.</p></div>`;
    return;
  }

  grid.innerHTML = list
    .map((p, i) => {
      const isFav = favourites.has(p.id);
      return `
    <div class="p-card" style="animation-delay:${i * 0.05}s">

      <div class="p-card-img">
        ${p.badge ? `<span class="p-badge${p.badge === "New" ? " new" : ""}">${p.badge}</span>` : ""}

        <button
          class="p-fav-btn${isFav ? " active" : ""}"
          onclick="event.stopPropagation(); toggleFav(${p.id}, this)"
          title="${isFav ? "Remove from wishlist" : "Add to wishlist"}">
          <i class="${isFav ? "fa-solid" : "fa-regular"} fa-heart"></i>
        </button>

        <img src="${p.img}" alt="${p.name}" loading="lazy">

        <div class="p-card-hover-actions">
          <button class="quick-add" onclick="event.stopPropagation(); addToCart(${p.id})">
            <i class="fa-solid fa-bag-shopping"></i> Add to Cart
          </button>
        </div>
      </div>

      <div class="p-card-body">
        <div class="p-cat">${p.category}</div>
        <div class="p-name">${p.name}</div>
        <div class="p-brand">${p.brand}</div>
        <div class="p-stars">
          <span class="stars">${"★".repeat(Math.floor(p.rating))}${"☆".repeat(5 - Math.floor(p.rating))}</span>
          <span class="p-reviews">(${p.reviews.toLocaleString()})</span>
        </div>
        <div class="p-footer">
          <span class="p-price">$${p.price.toFixed(2)}</span>
          <button class="p-add-btn" onclick="addToCart(${p.id})" title="Add to cart">
            <i class="fa-solid fa-plus"></i>
          </button>
        </div>
      </div>

    </div>`;
    })
    .join("");
}

function applyFilters() {
  const q = document.getElementById("search-input").value.toLowerCase();
  const sort = document.getElementById("price-sort").value;

  let list = PRODUCTS.filter((p) => {
    const matchCat = currentCat === "all" || p.category === currentCat;
    const matchQ =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);
  if (sort === "fav")
    list.sort(
      (a, b) => (favourites.has(b.id) ? 1 : 0) - (favourites.has(a.id) ? 1 : 0),
    );

  renderProducts(list);
}

function setCategory(cat, el) {
  currentCat = cat;
  document
    .querySelectorAll(".cat-item")
    .forEach((c) => c.classList.remove("active"));
  el.classList.add("active");
  document.querySelectorAll(".tab-btn").forEach((t) => {
    t.classList.toggle("active", t.dataset.cat === cat);
  });
  applyFilters();
  document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
}

function setTabCat(btn) {
  currentCat = btn.dataset.cat;
  document
    .querySelectorAll(".tab-btn")
    .forEach((t) => t.classList.remove("active"));
  btn.classList.add("active");
  document.querySelectorAll(".cat-item").forEach((c) => {
    const label = c.querySelector(".cat-label").textContent.toLowerCase();
    c.classList.toggle(
      "active",
      label === currentCat || (currentCat === "all" && label === "all"),
    );
  });
  applyFilters();
}

function syncSearch(val) {
  document.getElementById("search-input").value = val;
  applyFilters();
}

function addToCart(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  const ex = cart.find((x) => x.id === id);
  if (ex) ex.qty++;
  else cart.push({ ...p, qty: 1 });
  updateCart();
  showToast(`${p.name} added to cart!`);
}

function removeFromCart(id) {
  cart = cart.filter((x) => x.id !== id);
  updateCart();
}

function changeQty(id, d) {
  const item = cart.find((x) => x.id === id);
  if (!item) return;
  item.qty += d;
  if (item.qty <= 0) removeFromCart(id);
  else updateCart();
}

function updateCart() {
  const total = cart.reduce((s, c) => s + c.qty, 0);
  document.getElementById("cart-count").textContent = total;
  const mc = document.getElementById("mobile-cart-count");
  if (mc) mc.textContent = total;

  const list = document.getElementById("cart-list");
  const foot = document.getElementById("cart-foot");

  if (!cart.length) {
    list.innerHTML = `
      <div class="cart-empty-state">
        <div class="big-icon">
          <img src="https://i.pinimg.com/1200x/ef/7d/2e/ef7d2ef51d2cd5b301af47b4e0a32151.jpg" alt="Empty Cart">
        </div>
        <h3>Your cart is empty</h3>
        <p>Add some K-beauty favorites to get started!</p>
      </div>`;
    foot.style.display = "none";
    return;
  }

  list.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item">
      <div class="ci-img">
        <img src="${item.img}" alt="${item.name}">
      </div>
      <div class="ci-info">
        <div class="ci-name">${item.name}</div>
        <div class="ci-brand">${item.brand}</div>
        <div class="ci-price">$${(item.price * item.qty).toFixed(2)}</div>
        <div class="qty-row">
          <button class="qb" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="q-num">${item.qty}</span>
          <button class="qb" onclick="changeQty(${item.id}, +1)">+</button>
        </div>
      </div>
      <button class="ci-remove" onclick="removeFromCart(${item.id})">🗑</button>
    </div>
  `,
    )
    .join("");

  const grand = cart.reduce((s, c) => s + c.price * c.qty, 0);
  document.getElementById("total-display").textContent = `$${grand.toFixed(2)}`;
  foot.style.display = "block";
}

function openCart() {
  document.getElementById("cart-overlay").classList.add("open");
  document.getElementById("cart-drawer").classList.add("open");
}
function closeCart() {
  document.getElementById("cart-overlay").classList.remove("open");
  document.getElementById("cart-drawer").classList.remove("open");
}
function checkout() {
  showToast("Thank you! Your order has been placed.");
  cart = [];
  updateCart();
  closeCart();
}

let toastTimer;
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2400);
}

function openMobileNav() {
  document.getElementById("mobile-nav").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeMobileNav() {
  document.getElementById("mobile-nav").classList.remove("open");
  document.body.style.overflow = "";
}

function toggleMobileSub(e, id) {
  e.preventDefault();
  const sub = document.getElementById(id);
  const isOpen = sub.classList.contains("open");
  document
    .querySelectorAll(".mobile-sub")
    .forEach((s) => s.classList.remove("open"));
  document
    .querySelectorAll(".mobile-links .fa-chevron-right")
    .forEach((c) => (c.style.transform = ""));
  if (!isOpen) {
    sub.classList.add("open");
    const chevron = e.currentTarget.querySelector(".fa-chevron-right");
    if (chevron) chevron.style.transform = "rotate(90deg)";
  }
}

applyFilters();
updateCart();
