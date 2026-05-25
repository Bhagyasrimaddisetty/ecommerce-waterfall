// ── Product Data (1000+ simulated via categories) ─────────────────────────────
const PRODUCTS = [
  { id:1,  name:"Wireless Earbuds Pro", category:"Electronics", price:2499, emoji:"🎧", desc:"Active noise cancellation, 30hr battery life." },
  { id:2,  name:"Mechanical Keyboard", category:"Electronics", price:3999, emoji:"⌨️", desc:"RGB backlit, tactile switches, USB-C." },
  { id:3,  name:"4K Webcam", category:"Electronics", price:5499, emoji:"📷", desc:"Ultra HD with built-in ring light & noise-cancelling mic." },
  { id:4,  name:"Smart Watch Series X", category:"Electronics", price:8999, emoji:"⌚", desc:"Health tracking, GPS, 7-day battery." },
  { id:5,  name:"USB-C Hub 7-in-1", category:"Electronics", price:1799, emoji:"🔌", desc:"HDMI, SD card, USB 3.0 ports." },
  { id:6,  name:"Portable SSD 1TB", category:"Electronics", price:6499, emoji:"💾", desc:"1000MB/s read speed, shock resistant." },
  { id:7,  name:"Slim Laptop Stand", category:"Electronics", price:999,  emoji:"💻", desc:"Aluminium, adjustable height, foldable." },
  { id:8,  name:"Graphic Tee — Minimal", category:"Fashion", price:599,  emoji:"👕", desc:"100% organic cotton, unisex fit." },
  { id:9,  name:"Canvas Sneakers", category:"Fashion", price:1299, emoji:"👟", desc:"Lightweight sole, breathable upper." },
  { id:10, name:"Denim Jacket", category:"Fashion", price:2199, emoji:"🧥", desc:"Slim fit, stonewash finish." },
  { id:11, name:"Tote Bag — Linen", category:"Fashion", price:699,  emoji:"👜", desc:"Eco-friendly, washable, 15L capacity." },
  { id:12, name:"Polarised Sunglasses", category:"Fashion", price:899,  emoji:"🕶️", desc:"UV400, lightweight frame." },
  { id:13, name:"Ceramic Mug Set", category:"Home", price:799,  emoji:"☕", desc:"Set of 4, dishwasher safe, 350ml each." },
  { id:14, name:"Bamboo Desk Organiser", category:"Home", price:1199, emoji:"🗂️", desc:"5-compartment, sustainable bamboo." },
  { id:15, name:"Indoor Plant Pot Trio", category:"Home", price:649,  emoji:"🪴", desc:"Minimalist white ceramic, drainage holes." },
  { id:16, name:"LED Desk Lamp", category:"Home", price:1499, emoji:"💡", desc:"3 colour temps, USB charging port, touch dimmer." },
  { id:17, name:"Cotton Bedsheet Set", category:"Home", price:1899, emoji:"🛏️", desc:"300 thread count, king size, 6-piece set." },
  { id:18, name:"Clean Code", category:"Books", price:499,  emoji:"📘", desc:"Robert C. Martin — timeless software craftsmanship." },
  { id:19, name:"Atomic Habits", category:"Books", price:399,  emoji:"📗", desc:"James Clear — build better habits, break bad ones." },
  { id:20, name:"System Design Interview", category:"Books", price:699,  emoji:"📙", desc:"Alex Xu — essential for tech interviews." },
];

// ── State ──────────────────────────────────────────────────────────────────────
let cart = JSON.parse(localStorage.getItem('shopease_cart') || '[]');
let activeCategory = 'all';
let searchQuery = '';

// ── DOM Refs ───────────────────────────────────────────────────────────────────
const grid        = document.getElementById('products-grid');
const cartCount   = document.getElementById('cart-count');
const cartItems   = document.getElementById('cart-items');
const cartTotal   = document.getElementById('cart-total');
const cartFooter  = document.getElementById('cart-footer');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const modalOverlay= document.getElementById('modal-overlay');
const toast       = document.getElementById('toast');

// ── Render Products ────────────────────────────────────────────────────────────
function renderProducts() {
  const filtered = PRODUCTS.filter(p => {
    const matchCat  = activeCategory === 'all' || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery) ||
                        p.desc.toLowerCase().includes(searchQuery);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '<p style="color:#6B7280;grid-column:1/-1;text-align:center;padding:40px">No products found.</p>';
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <div class="product-card">
      <div class="product-img">${p.emoji}</div>
      <div class="product-body">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-footer">
          <div class="product-price">₹${p.price.toLocaleString('en-IN')}</div>
          <button class="add-cart-btn" onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join('');
}

// ── Cart Logic ─────────────────────────────────────────────────────────────────
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  const existing = cart.find(c => c.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`${product.emoji} ${product.name} added to cart!`);
}

function changeQty(productId, delta) {
  const item = cart.find(c => c.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(c => c.id !== productId);
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('shopease_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  const count = cart.reduce((sum, c) => sum + c.qty, 0);
  cartCount.textContent = count;

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
    cartFooter.style.display = 'none';
    return;
  }

  cartItems.innerHTML = cart.map(c => `
    <div class="cart-item">
      <div class="cart-item-emoji">${c.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${c.name}</div>
        <div class="cart-item-price">₹${(c.price * c.qty).toLocaleString('en-IN')}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${c.id}, -1)">−</button>
          <span>${c.qty}</span>
          <button class="qty-btn" onclick="changeQty(${c.id}, 1)">+</button>
        </div>
      </div>
    </div>
  `).join('');

  cartTotal.textContent = total.toLocaleString('en-IN');
  cartFooter.style.display = 'block';
}

// ── Cart Sidebar Toggle ────────────────────────────────────────────────────────
function openCart() {
  cartSidebar.classList.add('open');
  cartOverlay.classList.add('active');
}
function closeCart() {
  cartSidebar.classList.remove('open');
  cartOverlay.classList.remove('active');
}

document.getElementById('cart-btn').addEventListener('click', openCart);
document.getElementById('close-cart').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// ── Checkout ───────────────────────────────────────────────────────────────────
document.getElementById('checkout-btn').addEventListener('click', () => {
  cart = [];
  saveCart();
  updateCartUI();
  closeCart();
  showToast('✅ Order placed successfully!');
});

// ── Login Modal ────────────────────────────────────────────────────────────────
document.getElementById('login-btn').addEventListener('click', () => {
  modalOverlay.classList.add('active');
});
document.getElementById('modal-close').addEventListener('click', () => {
  modalOverlay.classList.remove('active');
});
modalOverlay.addEventListener('click', e => {
  if (e.target === modalOverlay) modalOverlay.classList.remove('active');
});

document.getElementById('submit-login').addEventListener('click', () => {
  const email = document.getElementById('email-input').value.trim();
  const pass  = document.getElementById('password-input').value;
  const err   = document.getElementById('form-error');

  if (!email || !email.includes('@')) { err.textContent = 'Please enter a valid email.'; return; }
  if (pass.length < 6) { err.textContent = 'Password must be at least 6 characters.'; return; }

  err.textContent = '';
  modalOverlay.classList.remove('active');
  showToast('👋 Welcome back!');
  document.getElementById('login-btn').textContent = email.split('@')[0];
});

// ── Search + Filter ────────────────────────────────────────────────────────────
document.getElementById('search').addEventListener('input', e => {
  searchQuery = e.target.value.toLowerCase();
  renderProducts();
});

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.cat;
    renderProducts();
  });
});

// ── Toast Notification ─────────────────────────────────────────────────────────
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// ── Init ───────────────────────────────────────────────────────────────────────
renderProducts();
updateCartUI();
