const CART_KEY = "nike-shoes-cart";

function readCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function writeCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  updateCartCount();
}

function updateCartCount() {
  const count = readCart().reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll("[data-cart-count]").forEach((el) => {
    el.textContent = String(count);
  });
}

function addToCart(product, size, qty) {
  const cart = readCart();
  const existing = cart.find((item) => item.id === product.id && item.size === size);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size,
      qty
    });
  }
  writeCart(cart);
  showToast(`${product.name} added to bag`);
}

function setQty(id, size, qty) {
  const cart = readCart()
    .map((item) => {
      if (item.id === id && item.size === size) {
        return { ...item, qty };
      }
      return item;
    })
    .filter((item) => item.qty > 0);
  writeCart(cart);
}

function cartTotals() {
  const subtotal = readCart().reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal > 0 ? 8 : 0;
  return { subtotal, shipping, total: subtotal + shipping };
}

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1800);
}

document.addEventListener("DOMContentLoaded", updateCartCount);
