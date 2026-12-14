document.addEventListener("DOMContentLoaded", () => {
  mountChrome("checkout.html");
  const items = readCart();
  const summary = document.getElementById("checkout-summary");

  if (!items.length) {
    summary.innerHTML = `<p>Your bag is empty.</p><a class="btn" href="shop.html">Shop first</a>`;
    document.getElementById("checkout-form").style.display = "none";
    return;
  }

  const totals = cartTotals();
  summary.innerHTML = `
    <h2>Order</h2>
    ${items.map((item) => `<div class="summary-row"><span>${item.name} × ${item.qty}</span><span>${money(item.price * item.qty)}</span></div>`).join("")}
    <div class="summary-row"><strong>Total</strong><strong>${money(totals.total)}</strong></div>
  `;

  document.getElementById("checkout-form").addEventListener("submit", (event) => {
    event.preventDefault();
    writeCart([]);
    document.querySelector(".section .container").innerHTML = `
      <div class="empty">
        <h2>Order placed</h2>
        <p class="muted">Thanks — this was a demo checkout. No payment was taken.</p>
        <a class="btn" href="index.html">Back home</a>
      </div>
    `;
  });
});
