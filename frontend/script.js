// ================== CONFIG ==================
const API_URL = "http://127.0.0.1:5000/api/products/";

// ================== LOAD PRODUCTS ==================
document.addEventListener("DOMContentLoaded", () => {

  // ===== PRODUCTS PAGE =====
  const productContainer = document.querySelector(".product-container");

  if (productContainer) {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        productContainer.innerHTML = "";

        data.forEach(product => {
          const div = document.createElement("div");
          div.classList.add("product");

          div.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button>Add to Cart</button>
          `;

          div.querySelector("button").addEventListener("click", () => {
            addToCart(product);
          });

          productContainer.appendChild(div);
        });
      })
      .catch(err => console.log("Fetch error:", err));
  }

  // ===== CART PAGE =====
  const cartContainer = document.querySelector("#cart-items");

  if (cartContainer) {
    renderCart();
  }

});

// ================== ADD TO CART ==================
function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart ✅");
}

// ================== RENDER CART ==================
function renderCart() {
  const cartContainer = document.querySelector("#cart-items");
  if (!cartContainer) return;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cartContainer.innerHTML = "";

  if (cart.length === 0) {
    cartContainer.innerHTML = "<h2>Your cart is empty</h2>";
    return;
  }

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    const div = document.createElement("div");
    div.classList.add("cart-item");

    div.innerHTML = `
      <img src="${item.image}" width="100">
      <h3>${item.name}</h3>
      <p>₹${item.price}</p>
      <p>Qty: ${item.quantity}</p>
      <button onclick="removeItem(${index})">Remove</button>
    `;

    cartContainer.appendChild(div);
  });

  const totalDiv = document.createElement("h2");
  totalDiv.innerText = "Total: ₹" + total;

  cartContainer.appendChild(totalDiv);
}

// ================== REMOVE ITEM ==================
function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.splice(index, 1);

  localStorage.setItem("cart", JSON.stringify(cart));

  renderCart();
}

// ================== LOGOUT ==================
function logout() {
  localStorage.removeItem("user");
  window.location.href = "login.html";
}

// ================== LOGIN ==================
const loginForm = document.querySelector("#loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.querySelector("#username").value;
    const password = document.querySelector("#password").value;

    if (username && password) {
      localStorage.setItem("user", username);
      alert("Login successful");
      window.location.href = "index.html";
    } else {
      alert("Enter valid details");
    }
  });
}

// ================== SIGNUP ==================
const signupForm = document.querySelector("#registerForm");

if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.querySelector("#regUsername").value;
    const password = document.querySelector("#regPassword").value;

    if (username && password) {
      localStorage.setItem("user", username);
      alert("Signup successful");
      window.location.href = "index.html";
    } else {
      alert("Fill all fields");
    }
  });
}

// ================== SESSION CHECK ==================
const currentPage = window.location.pathname;

if (
  !localStorage.getItem("user") &&
  !currentPage.includes("login.html") &&
  !currentPage.includes("signup.html")
) {
  window.location.href = "login.html";
}