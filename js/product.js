document.addEventListener("DOMContentLoaded", () => {
  mountChrome("shop.html");
  const id = new URLSearchParams(location.search).get("id");
  const product = getProduct(id);
  const root = document.getElementById("product-page");

  if (!product) {
    root.innerHTML = `<div class="empty"><h2>Shoe not found</h2><p class="muted">Try the shop instead.</p><a class="btn" href="shop.html">Back to shop</a></div>`;
    return;
  }

  document.title = `${product.name} | Nike Shoes`;
  const sizes = ["7", "8", "9", "10", "11", "12"];
  let selected = "9";
  let qty = 1;

  function draw() {
    root.innerHTML = `
      <div class="gallery"><img src="${product.image}" alt="${product.name}"></div>
      <div class="product-meta">
        <p class="muted">${product.category} · ${product.gender}</p>
        <h1>${product.name}</h1>
        <div class="price">${money(product.price)}</div>
        <p>${product.description}</p>
        <p class="muted" style="margin-top:12px">Color: ${product.color}</p>
        <p style="margin-top:18px;font-weight:700">Select size</p>
        <div class="sizes">
          ${sizes
            .map(
              (size) =>
                `<button class="size-btn ${size === selected ? "active" : ""}" data-size="${size}" type="button">${size}</button>`
            )
            .join("")}
        </div>
        <div class="qty">
          <button type="button" data-qty="-1">−</button>
          <strong>${qty}</strong>
          <button type="button" data-qty="1">+</button>
        </div>
        <button class="btn btn-accent" id="add-btn" type="button">Add to bag</button>
        <a href="shop.html" class="muted" style="display:inline-block;margin-top:16px">← Continue shopping</a>
      </div>
    `;
  }

  draw();

  root.addEventListener("click", (event) => {
    const sizeBtn = event.target.closest("[data-size]");
    if (sizeBtn) {
      selected = sizeBtn.dataset.size;
      draw();
      return;
    }
    const qtyBtn = event.target.closest("[data-qty]");
    if (qtyBtn) {
      qty = Math.max(1, qty + Number(qtyBtn.dataset.qty));
      draw();
      return;
    }
    if (event.target.id === "add-btn") {
      addToCart(product, selected, qty);
    }
  });
});
