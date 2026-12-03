const API_URL = "http://localhost:3000/drinks";

const FALLBACK_DRINKS = [
  { id: "1", name: "Monster Energy Original", series: "Original", caffeine: "160mg", calories: 210, price: 2.99, color: "#95d600", tagline: "Tear into a can of the meanest energy drink on the planet." },
  { id: "2", name: "Zero Ultra", series: "Ultra", caffeine: "150mg", calories: 10, price: 2.99, color: "#e2e8f0", tagline: "Zero sugar, lighter citrus flavor with a full load of Monster energy blend." },
  { id: "3", name: "Mango Loco", series: "Juice", caffeine: "152mg", calories: 230, price: 3.29, color: "#38bdf8", tagline: "A heavenly blend of exotic juices with our world-famous energy blend." },
  { id: "4", name: "Ultra Violet", series: "Ultra", caffeine: "150mg", calories: 10, price: 2.99, color: "#a855f7", tagline: "Crisp, sweet, and tart citrus-grape flavor with zero sugar." }
];

let drinks = [];
let apiOnline = false;
let cart = JSON.parse(localStorage.getItem("monsterCart")) || [];

document.addEventListener("DOMContentLoaded", async () => {
  updateCartBadge();
  await loadDrinks();

  if (document.getElementById("productsGrid")) {
    renderDrinks(drinks);
    setupFilters();
    setupCart();
  }

  if (document.getElementById("adminTableBody")) {
    renderAdminTable();
    setupAdminForm();
  }
});

// Load from JSON Server or fallback to localStorage
async function loadDrinks() {
  const badge = document.getElementById("apiStatus");
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error();
    drinks = await res.json();
    apiOnline = true;
    if (badge) badge.textContent = "● Live JSON Server API";
  } catch {
    apiOnline = false;
    drinks = JSON.parse(localStorage.getItem("monsterDrinks")) || [...FALLBACK_DRINKS];
    localStorage.setItem("monsterDrinks", JSON.stringify(drinks));
    if (badge) badge.textContent = "● Local Storage Mode";
  }
}

// Render Catalog
function renderDrinks(list) {
  document.getElementById("productsGrid").innerHTML = list.map(d => `
    <div class="drink-card">
      <div>
        <div class="can-graphic" style="background:${d.color};">M</div>
        <h3>${d.name}</h3>
        <p class="specs">${d.series} • ${d.caffeine} • ${d.calories} Cal</p>
        <p class="tagline">${d.tagline}</p>
      </div>
      <div class="card-bottom">
        <strong>$${Number(d.price).toFixed(2)}</strong>
        <button class="btn-neon" onclick="addToCart('${d.id}')">+ ADD</button>
      </div>
    </div>
  `).join("");
}

function setupFilters() {
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelector(".filter-btn.active").classList.remove("active");
      btn.classList.add("active");
      const series = btn.dataset.series;
      renderDrinks(series === "All" ? drinks : drinks.filter(d => d.series === series));
    });
  });
}

// Shopping Cart
function addToCart(id) {
  const item = drinks.find(d => String(d.id) === String(id));
  if (!item) return;
  cart.push(item);
  localStorage.setItem("monsterCart", JSON.stringify(cart));
  updateCartBadge();
  renderCart();
}

function updateCartBadge() {
  document.querySelectorAll("#cartCount").forEach(el => el.textContent = cart.length);
}

function setupCart() {
  renderCart();
  document.getElementById("clearCartBtn").addEventListener("click", () => {
    cart = [];
    localStorage.removeItem("monsterCart");
    updateCartBadge();
    renderCart();
  });

  document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (!cart.length) return alert("Your crate is empty!");
    alert(`Order placed for ${cart.length} item(s)!`);
    cart = [];
    localStorage.removeItem("monsterCart");
    updateCartBadge();
    renderCart();
  });
}

function renderCart() {
  const list = document.getElementById("cartItems");
  if (!list) return;
  list.innerHTML = cart.length
    ? cart.map((item, i) => `<li><span>${item.name}</span><span>$${Number(item.price).toFixed(2)} <button class="btn-del" onclick="removeCartItem(${i})">x</button></span></li>`).join("")
    : `<li style="color:#a1a1aa;">Your crate is empty.</li>`;
  document.getElementById("cartTotal").textContent = cart.reduce((s, d) => s + Number(d.price), 0).toFixed(2);
}

function removeCartItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("monsterCart", JSON.stringify(cart));
  updateCartBadge();
  renderCart();
}

// Admin POST & DELETE
function renderAdminTable() {
  document.getElementById("adminTableBody").innerHTML = drinks.map(d => `
    <tr>
      <td>${d.name}</td>
      <td>${d.series}</td>
      <td>$${Number(d.price).toFixed(2)}</td>
      <td><button class="btn-del" onclick="deleteDrink('${d.id}')">Delete</button></td>
    </tr>
  `).join("");
}

function setupAdminForm() {
  document.getElementById("addDrinkForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const newDrink = {
      id: String(Date.now()),
      name: document.getElementById("name").value,
      series: document.getElementById("series").value,
      caffeine: document.getElementById("caffeine").value,
      calories: Number(document.getElementById("calories").value),
      price: Number(document.getElementById("price").value),
      color: document.getElementById("color").value,
      tagline: document.getElementById("tagline").value
    };

    if (apiOnline) {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newDrink)
      });
      await loadDrinks();
    } else {
      drinks.push(newDrink);
      localStorage.setItem("monsterDrinks", JSON.stringify(drinks));
    }

    renderAdminTable();
    e.target.reset();
  });
}

async function deleteDrink(id) {
  if (!confirm("Delete this drink?")) return;
  if (apiOnline) {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    await loadDrinks();
  } else {
    drinks = drinks.filter(d => String(d.id) !== String(id));
    localStorage.setItem("monsterDrinks", JSON.stringify(drinks));
  }
  renderAdminTable();
}
