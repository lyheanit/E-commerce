const products = [
  { id: 1, name: "Everyday Tote", category: "Accessories", price: 38, tag: "BESTSELLER", color: "Natural canvas", image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=85" },
  { id: 2, name: "Soft Form Shirt", category: "Clothing", price: 54, tag: "NEW", color: "Cloud white", image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=85" },
  { id: 3, name: "Sculptural Shades", category: "Accessories", price: 29, tag: "", color: "Tortoise", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=85" },
  { id: 4, name: "Weekend Sneakers", category: "Clothing", price: 76, tag: "POPULAR", color: "Stone / cream", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85" },
  { id: 5, name: "Daily Ritual Bottle", category: "Lifestyle", price: 24, tag: "", color: "Soft sage", image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=85" },
  { id: 6, name: "Essential Crossbody", category: "Accessories", price: 62, tag: "LIMITED", color: "Warm brown", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=85" }
];

const grid = document.getElementById("productGrid");
const cart = [];
let activeCategory = "All";
let searchTerm = "";

function renderProducts() {
  let visible = products.filter(p =>
    (activeCategory === "All" || p.category === activeCategory) &&
    `${p.name} ${p.category} ${p.color}`.toLowerCase().includes(searchTerm)
  );
  const sort = document.getElementById("sortSelect").value;
  if (sort === "low") visible.sort((a,b) => a.price - b.price);
  if (sort === "high") visible.sort((a,b) => b.price - a.price);

  grid.innerHTML = visible.length ? visible.map(p => `
    <article class="product-card">
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        ${p.tag ? `<span class="product-tag">${p.tag}</span>` : ""}
        <button class="quick-add" data-add="${p.id}">ADD TO BAG　＋</button>
      </div>
      <div class="product-info">
        <div><h3>${p.name}</h3><p>${p.color}</p></div>
        <span class="product-price">$${p.price.toFixed(2)}</span>
      </div>
    </article>
  `).join("") : `<p class="no-results">No products found. Try another search.</p>`;
}

function addToCart(id) {
  const item = cart.find(p => p.id === id);
  if (item) item.quantity++;
  else cart.push({ ...products.find(p => p.id === id), quantity: 1 });
  renderCart();
  showToast();
}

function changeQuantity(id, amount) {
  const item = cart.find(p => p.id === id);
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart.splice(cart.indexOf(item), 1);
  renderCart();
}

function removeFromCart(id) {
  const index = cart.findIndex(p => p.id === id);
  if (index !== -1) cart.splice(index, 1);
  renderCart();
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("drawerCount").textContent = `(${count})`;
  document.getElementById("subtotal").textContent = `$${total.toFixed(2)}`;

  document.getElementById("cartItems").innerHTML = cart.length ? cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h4>${item.name}</h4><p>$${item.price.toFixed(2)}</p>
        <div class="qty-controls">
          <button data-qty="${item.id}" data-change="-1" aria-label="Decrease quantity">−</button>
          <span>${item.quantity}</span>
          <button data-qty="${item.id}" data-change="1" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <button class="remove-item" data-remove="${item.id}">Remove</button>
    </div>
  `).join("") : `<div class="empty-cart">Your bag is waiting for something good.</div>`;
}

function openCart() {
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("overlay").classList.add("show");
  document.getElementById("cartDrawer").setAttribute("aria-hidden", "false");
}
function closeCart() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("overlay").classList.remove("show");
  document.getElementById("cartDrawer").setAttribute("aria-hidden", "true");
}
let toastTimer;
function showToast() {
  const toast = document.getElementById("toast");
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1700);
}

document.getElementById("filters").addEventListener("click", e => {
  const btn = e.target.closest("[data-category]");
  if (!btn) return;
  activeCategory = btn.dataset.category;
  document.querySelectorAll(".filter").forEach(el => el.classList.toggle("active", el === btn));
  renderProducts();
});
grid.addEventListener("click", e => {
  const btn = e.target.closest("[data-add]");
  if (btn) addToCart(Number(btn.dataset.add));
});
document.getElementById("cartItems").addEventListener("click", e => {
  const qty = e.target.closest("[data-qty]");
  const remove = e.target.closest("[data-remove]");
  if (qty) changeQuantity(Number(qty.dataset.qty), Number(qty.dataset.change));
  if (remove) removeFromCart(Number(remove.dataset.remove));
});
document.getElementById("sortSelect").addEventListener("change", renderProducts);
document.getElementById("openCart").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
document.getElementById("overlay").addEventListener("click", closeCart);
document.getElementById("searchToggle").addEventListener("click", () => {
  document.getElementById("searchRow").classList.toggle("show");
  document.getElementById("searchInput").focus();
});
document.getElementById("closeSearch").addEventListener("click", () => {
  document.getElementById("searchRow").classList.remove("show");
  document.getElementById("searchInput").value = "";
  searchTerm = "";
  renderProducts();
});
document.getElementById("searchInput").addEventListener("input", e => {
  searchTerm = e.target.value.toLowerCase().trim();
  renderProducts();
});
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("nav").classList.toggle("open");
});
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => {
  document.getElementById("nav").classList.remove("open");
}));
document.getElementById("checkoutBtn").addEventListener("click", () => {
  alert(cart.length ? "Demo checkout — connect a payment provider to accept real orders." : "Your bag is empty.");
});

renderProducts();
renderCart();
