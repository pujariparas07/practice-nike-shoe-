function renderCartPage() {
  const list = document.getElementById("cart-list");
  const summary = document.getElementById("cart-summary");
  const items = readCart();

  if (!items.length) {
    list.innerHTML = `<div class="empty"><h2>Your bag is empty</h2><a class="btn" href="shop.html">Shop shoes</a></div>`;
    summary.innerHTML = "";
    return;
  }

  list.innerHTML = items
    .map(
      (item) => `
      <article class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <strong>${item.name}</strong>
          <p class="muted">Size ${item.size}</p>
          <div class="qty">
            <button type="button" data-id="${item.id}" data-size="${item.size}" data-qty="${item.qty - 1}">−</button>
            <span>${item.qty}</span>
            <button type="button" data-id="${item.id}" data-size="${item.size}" data-qty="${item.qty + 1}">+</button>
          </div>
        </div>
        <div>
          <div class="price">${money(item.price * item.qty)}</div>
          <button class="btn btn-outline" type="button" data-id="${item.id}" data-size="${item.size}" data-qty="0" style="margin-top:10px">Remove</button>
        </div>
      </article>
    `
    )
    .join("");

  const totals = cartTotals();
  summary.innerHTML = `
    <h2>Summary</h2>
    <div class="summary-row"><span>Subtotal</span><span>${money(totals.subtotal)}</span></div>
    <div class="summary-row"><span>Shipping</span><span>${money(totals.shipping)}</span></div>
    <div class="summary-row"><strong>Total</strong><strong>${money(totals.total)}</strong></div>
    <a class="btn" href="checkout.html" style="width:100%;margin-top:16px">Checkout</a>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  mountChrome("cart.html");
  renderCartPage();
  document.getElementById("cart-list").addEventListener("click", (event) => {
    const btn = event.target.closest("[data-id]");
    if (!btn) return;
    setQty(btn.dataset.id, btn.dataset.size, Number(btn.dataset.qty));
    renderCartPage();
  });
});
