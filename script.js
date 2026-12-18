
// BREAD BOSS - COMPLETE JAVASCRIPT

let cart = [];
let orderType = "pickup";

const money = amount => "$" + amount.toFixed(2);

function getElement(id) {
  return document.getElementById(id);
}

function showSection(section) {
  const sections = ["menu", "cart", "checkout", "confirmation"];

  sections.forEach(id => {
    const element = getElement(id);
    if (element) element.style.display = "none";
  });

  const selected = getElement(section);
  if (selected) selected.style.display = "block";
}

window.showCategory = function(category) {
  const headings = {
    sandwiches: "Sandwiches",
    drinks: "Drinks",
    sides: "Sides",
    desserts: "Desserts",
    treats: "Treats"
  };

  const target = headings[category];
  if (!target) return;

  const heading = Array.from(
    document.querySelectorAll("#menu h2, #menu h3")
  ).find(element =>
    element.textContent.toLowerCase().includes(target.toLowerCase())
  );

  if (heading) {
    heading.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
};

window.addItem = function(name, price) {
  price = Number(price);

  if (!name || !Number.isFinite(price)) return;

  const existing = cart.find(item => item.name === name);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      name: name,
      price: price,
      quantity: 1
    });
  }

  updateCart();

  const count = getElement("cartCount");
  if (count) {
    count.textContent = cart.reduce(
      (sum, item) => sum + item.quantity, 0
    );
  }
};

window.changeQuantity = function(index, amount) {
  if (!cart[index]) return;

  cart[index].quantity += amount;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  updateCart();
};

function updateCart() {
  const itemsElement = getElement("cartItems");
  const totalElement = getElement("total");
  const countElement = getElement("cartCount");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  const count = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  if (countElement) countElement.textContent = count;
  if (totalElement) totalElement.textContent = money(total);

  if (itemsElement) {
    if (cart.length === 0) {
      itemsElement.innerHTML = "<p>Your cart is empty. Add something delicious!</p>";
    } else {
      itemsElement.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
          <div>
            <strong>${item.name}</strong>
            <p>${money(item.price)} each</p>
          </div>
          <div>
            <button onclick="changeQuantity(${index}, -1)">−</button>
            <strong>${item.quantity}</strong>
            <button onclick="changeQuantity(${index}, 1)">+</button>
          </div>
          <strong>${money(item.price * item.quantity)}</strong>
        </div>
      `).join("");
    }
  }

  const checkoutTotal = getElement("checkoutTotal");
  if (checkoutTotal) checkoutTotal.textContent = money(total);
}

window.openCart = function() {
  updateCart();
  showSection("cart");
};

window.showMenu = function() {
  showSection("menu");
};

window.checkout = function() {
  if (cart.length === 0) {
    alert("Your cart is empty! Add something first.");
    return;
  }

  updateCart();
  showSection("checkout");
};

window.backToCart = function() {
  showSection("cart");
};

window.setType = function(type) {
  if (type !== "pickup" && type !== "delivery") return;

  orderType = type;

  const pickup = getElement("pickup");
  const delivery = getElement("delivery");

  if (pickup) pickup.classList.toggle("active", type === "pickup");
  if (delivery) delivery.classList.toggle("active", type === "delivery");
};

window.placeOrder = function() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const customerName = getElement("name")?.value.trim();
  const customerEmail = getElement("email")?.value.trim();
  const store = getElement("store")?.value;

  if (!customerName || !customerEmail || !store) {
    alert("Please fill in your name, email and store.");
    return;
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  const orderNumber = Math.floor(1000 + Math.random() * 9000);

  if (getElement("orderNumber")) {
    getElement("orderNumber").textContent = orderNumber;
  }

  if (getElement("confirmationItems")) {
    getElement("confirmationItems").innerHTML = cart.map(item =>
      `<p>${item.quantity} × ${item.name} — ${money(item.price * item.quantity)}</p>`
    ).join("");
  }

  if (getElement("confirmationStore")) {
    getElement("confirmationStore").textContent = store;
  }

  if (getElement("confirmationType")) {
    getElement("confirmationType").textContent =
      orderType === "pickup" ? "Pickup" : "Delivery";
  }

  if (getElement("confirmationTotal")) {
    getElement("confirmationTotal").textContent = money(total);
  }

  showSection("confirmation");
};

window.home = function() {
  cart = [];
  updateCart();
  showSection("menu");
};

// Start the app
function startBreadBoss() {
  updateCart();
  showSection("menu");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startBreadBoss);
} else {
  startBreadBoss();
}
