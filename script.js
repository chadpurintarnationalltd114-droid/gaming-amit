// Product data
const products = [
  { id: 1, name: "Excellent Tulsi Juice", unit: "1 Box", price: 500 },
  { id: 2, name: "Excellent Tulsi Tea", unit: "1 Box", price: 400 },
  { id: 3, name: "Excellent Power Source King", unit: "1 Box", price: 1050 },
  { id: 4, name: "Excellent Triphala Powder Premium", unit: "1 Box", price: 550 },
  { id: 5, name: "Excellent Protein Plus", unit: "1 Pcs", price: 850 },
  { id: 6, name: "Excellent Baby Life", unit: "1 Pcs", price: 850 },
  { id: 7, name: "Excellent Female Care Plus", unit: "1 Pcs", price: 850 },
  { id: 8, name: "Excellent Neem Body Lotion", unit: "1 Tube", price: 375 },
  { id: 9, name: "Excellent Aloe Vera Body Lotion", unit: "1 Tube", price: 375 },
  { id: 10, name: "Excellent Neem Oil", unit: "2 Bottle", price: 550 },
  { id: 11, name: "Excellent Neem Aloe/Mushroom Toothpaste", unit: "2 Pack", price: 550 },
  { id: 12, name: "Excellent Neem Aloe Tulsi/Cucumber Face Wash", unit: "1 Tube", price: 275 },
  { id: 13, name: "Excellent Orange/Turmeric Face Wash", unit: "1 Tube", price: 275 },
  { id: 14, name: "Excellent Vegetable Fairness/Turmeric Sandal Skin Cream", unit: "1 Pack", price: 325 },
  { id: 15, name: "Excellent Spotless Skin Cream", unit: "1 Pack", price: 325 },
  { id: 16, name: "Excellent Soap (any 5 pcs)", unit: "5 Pcs", price: 875 },
  { id: 17, name: "Excellent Aloe Vera Gel", unit: "1 Tube", price: 250 },
  { id: 18, name: "Excellent Shower Gel", unit: "1 Pcs", price: 320 }
];

const WHATSAPP = "8801959563229";

// ===== Secret Admin: 5 fast clicks on logo =====
let clickCount = 0;
let clickTimer = null;

function setupSecretAdmin() {
  const logo = document.getElementById("secret-logo");
  if (!logo) return;

  logo.style.cursor = "pointer";

  logo.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();

    clickCount++;

    // Reset counter if too slow
    if (clickTimer) clearTimeout(clickTimer);
    clickTimer = setTimeout(function () {
      clickCount = 0;
    }, 1500); // 1.5 second window

    // 5 clicks → open Admin Panel
    if (clickCount >= 5) {
      clickCount = 0;
      clearTimeout(clickTimer);
      window.location.href = "admin.html";
    }
  });
}

function loadOffer() {
  const offer = localStorage.getItem("gamingAmitOffer");
  if (offer) {
    try {
      const data = JSON.parse(offer);
      if (data.active && data.text) {
        const banner = document.getElementById("offer-banner");
        const textEl = document.getElementById("offer-text");
        if (banner && textEl) {
          banner.style.display = "block";
          textEl.textContent = data.text;
        }
      }
    } catch (e) {}
  }
}

function renderProducts() {
  const grid = document.getElementById("products-grid");
  if (!grid) return;

  let customPrices = {};
  try {
    customPrices = JSON.parse(localStorage.getItem("gamingAmitPrices") || "{}");
  } catch (e) {}

  grid.innerHTML = products.map(p => {
    const price = customPrices[p.id] !== undefined ? customPrices[p.id] : p.price;
    const msg = encodeURIComponent(`আমি অর্ডার করতে চাই: ${p.name} (${p.unit}) - ${price} টাকা`);
    return `
      <div class="product-card">
        <div class="name">${p.name}</div>
        <div class="price">${price} টাকা</div>
        <div class="unit">${p.unit}</div>
        <a href="https://wa.me/${WHATSAPP}?text=${msg}" target="_blank" class="order-btn">
          WhatsApp এ অর্ডার
        </a>
      </div>
    `;
  }).join("");
}

function renderPriceTable() {
  const tbody = document.getElementById("price-tbody");
  if (!tbody) return;

  let customPrices = {};
  try {
    customPrices = JSON.parse(localStorage.getItem("gamingAmitPrices") || "{}");
  } catch (e) {}

  tbody.innerHTML = products.map(p => {
    const price = customPrices[p.id] !== undefined ? Number(customPrices[p.id]) : p.price;
    return `
      <tr>
        <td>${p.id}</td>
        <td>${p.name}</td>
        <td>${p.unit}</td>
        <td>${price} Taka</td>
      </tr>
    `;
  }).join("");
}

document.addEventListener("DOMContentLoaded", function () {
  setupSecretAdmin();
  loadOffer();
  renderProducts();
  renderPriceTable();
});
