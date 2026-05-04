
// ── DATA ──
const PRODUCTS = [
  {id:1,  name:"Glow Essence Toner",       brand:"COSRX",           category:"toner",       price:18, emoji:"💧", rating:4.8, reviews:2340, badge:""},
  {id:2,  name:"Snail Mucin 96% Serum",    brand:"COSRX",           category:"serum",       price:24, emoji:"🐌", rating:4.9, reviews:5120, badge:"Best"},
  {id:3,  name:"Water Bomb Sleeping Mask", brand:"Laneige",         category:"mask",        price:34, emoji:"🫧", rating:4.7, reviews:1890, badge:""},
  {id:4,  name:"Sun Stick SPF50+",         brand:"Beauty of Joseon",category:"sunscreen",   price:16, emoji:"☀️", rating:4.8, reviews:3400, badge:""},
  {id:5,  name:"Ceramide Barrier Cream",   brand:"Dr.Jart+",        category:"moisturizer", price:48, emoji:"🍯", rating:4.6, reviews:980,  badge:""},
  {id:6,  name:"Mugwort Essence",          brand:"I'm From",        category:"serum",       price:32, emoji:"🌿", rating:4.7, reviews:1230, badge:"New"},
  {id:7,  name:"Rice Brightening Toner",   brand:"Beauty of Joseon",category:"toner",       price:14, emoji:"🌾", rating:4.9, reviews:4560, badge:""},
  {id:8,  name:"Tiger Grass Serum",        brand:"Dr.Jart+",        category:"serum",       price:42, emoji:"🐯", rating:4.5, reviews:760,  badge:""},
  {id:9,  name:"AHA·BHA Clarifying Toner", brand:"Some By Mi",      category:"toner",       price:22, emoji:"✨", rating:4.8, reviews:6700, badge:"Sale"},
  {id:10, name:"N.M.F Sheet Mask x10",     brand:"Mediheal",        category:"mask",        price:18, emoji:"🎭", rating:4.6, reviews:3200, badge:""},
  {id:11, name:"Triple HA Moisture Serum", brand:"Torriden",        category:"serum",       price:28, emoji:"💎", rating:4.7, reviews:1450, badge:"New"},
  {id:12, name:"Watermelon Glow Cream",    brand:"Glow Recipe",     category:"moisturizer", price:39, emoji:"🍉", rating:4.8, reviews:2100, badge:""},
  {id:13, name:"Birch Juice Moisturizer",  brand:"Numbuzin",        category:"moisturizer", price:44, emoji:"🌲", rating:4.6, reviews:890,  badge:""},
  {id:14, name:"Tone-Up UV SPF50+",        brand:"Etude House",     category:"sunscreen",   price:12, emoji:"🌤️", rating:4.5, reviews:2780, badge:"Sale"},
  {id:15, name:"Propolis Brightening Serum",brand:"Benton",         category:"serum",       price:26, emoji:"🍋", rating:4.7, reviews:1670, badge:""},
  {id:16, name:"Pure Rosehip Facial Oil",  brand:"Klairs",          category:"serum",       price:55, emoji:"🌹", rating:4.9, reviews:3400, badge:""},
];

let cart = [];
let currentCat = 'all';

function stars(r) {
  const full = Math.floor(r);
  const half = r % 1 >= 0.5 ? 1 : 0;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - half);
}

function renderProducts(list) {
  const grid = document.getElementById('product-grid');
  document.getElementById('result-count').textContent = `${list.length} product${list.length !== 1 ? 's' : ''} found`;

  if (!list.length) {
    grid.innerHTML = `<div class="no-products"><div class="icon">🔍</div><p>No products found. Try a different filter.</p></div>`;
    return;
  }

  grid.innerHTML = list.map((p, i) => `
    <div class="p-card" style="animation-delay:${i*0.05}s">
      <div class="p-card-img">
        ${p.badge ? `<span class="p-badge${p.badge==='New'?' new':''}">${p.badge}</span>` : ''}
        ${p.emoji}
        <div class="p-card-hover-actions">
          <button class="quick-add" onclick="event.stopPropagation();addToCart(${p.id})">+ Add to Cart</button>
        </div>
      </div>
      <div class="p-card-body">
        <div class="p-cat">${p.category}</div>
        <div class="p-name">${p.name}</div>
        <div class="p-brand">${p.brand}</div>
        <div class="p-stars">
          <span class="stars">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5-Math.floor(p.rating))}</span>
          <span class="p-reviews">(${p.reviews.toLocaleString()})</span>
        </div>
        <div class="p-footer">
          <span class="p-price">$${p.price.toFixed(2)}</span>
          <button class="p-add-btn" onclick="addToCart(${p.id})">+</button>
        </div>
      </div>
    </div>
  `).join('');
}

function applyFilters() {
  const q = document.getElementById('search-input').value.toLowerCase();
  const sort = document.getElementById('price-sort').value;

  let list = PRODUCTS.filter(p => {
    const matchCat = currentCat === 'all' || p.category === currentCat;
    const matchQ = !q || p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (sort === 'low') list.sort((a,b) => a.price - b.price);
  if (sort === 'high') list.sort((a,b) => b.price - a.price);

  renderProducts(list);
}

function setCategory(cat, el) {
  currentCat = cat;
  document.querySelectorAll('.cat-item').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  // sync tab
  document.querySelectorAll('.tab-btn').forEach(t => {
    t.classList.toggle('active', t.dataset.cat === cat);
  });
  applyFilters();
  document.getElementById('shop').scrollIntoView({behavior:'smooth'});
}

function setTabCat(btn) {
  currentCat = btn.dataset.cat;
  document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  // sync circle cats
  document.querySelectorAll('.cat-item').forEach(c => {
    const cb = c.querySelector('.cat-label').textContent.toLowerCase();
    c.classList.toggle('active', cb === currentCat || (currentCat === 'all' && cb === 'all'));
  });
  applyFilters();
}

function syncSearch(val) {
  document.getElementById('search-input').value = val;
  applyFilters();
}

// ── CART ──
function addToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  const ex = cart.find(x => x.id === id);
  if (ex) ex.qty++;
  else cart.push({...p, qty: 1});
  updateCart();
  showToast(`${p.emoji} ${p.name} added to cart!`);
}

function removeFromCart(id) {
  cart = cart.filter(x => x.id !== id);
  updateCart();
}

function changeQty(id, d) {
  const item = cart.find(x => x.id === id);
  if (!item) return;
  item.qty += d;
  if (item.qty <= 0) removeFromCart(id);
  else updateCart();
}

function updateCart() {
  const total = cart.reduce((s, c) => s + c.qty, 0);
  document.getElementById('cart-count').textContent = total;

  const list = document.getElementById('cart-list');
  const foot = document.getElementById('cart-foot');

  if (!cart.length) {
    list.innerHTML = `
      <div class="cart-empty-state">
        <div class="big-icon">🛍️</div>
        <h3>Your cart is empty</h3>
        <p>Add some K-beauty favorites to get started!</p>
      </div>`;
    foot.style.display = 'none';
    return;
  }

  list.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="ci-emoji">${item.emoji}</div>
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
  `).join('');

  const grand = cart.reduce((s,c) => s + c.price * c.qty, 0);
  document.getElementById('total-display').textContent = `$${grand.toFixed(2)}`;
  foot.style.display = 'block';
}

function openCart() {
  document.getElementById('cart-overlay').classList.add('open');
  document.getElementById('cart-drawer').classList.add('open');
}

function closeCart() {
  document.getElementById('cart-overlay').classList.remove('open');
  document.getElementById('cart-drawer').classList.remove('open');
}

function checkout() {
  showToast('🎉 Thank you! Your order has been placed.');
  cart = [];
  updateCart();
  closeCart();
}

let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}

// ── INIT ──
renderProducts(PRODUCTS);
updateCart();
