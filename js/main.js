function header(active) {
  const links = [
    ["index.html", "Home"],
    ["shop.html", "Shop"],
    ["about.html", "About"],
    ["contact.html", "Contact"]
  ];

  return `
    <header class="site-header">
      <div class="container header-inner">
        <a class="logo" href="index.html" aria-label="Nike Shoes home">
          <svg viewBox="0 0 69 32" fill="currentColor" aria-hidden="true">
            <path d="M68.56 4.8c-2.4 1.44-4.64 2.08-8.16 2.08-8.8 0-15.36-5.6-26.08-5.6C22.8 1.28 8.4 8.8 0 16.8c3.2-1.12 6.24-1.76 9.12-1.76 8.32 0 14.4 4.8 24.8 4.8 9.92 0 19.84-6.08 26.72-10.4C64.16 7.2 67.2 5.6 68.56 4.8z"/>
          </svg>
          Nike Shoes
        </a>
        <nav class="nav" id="site-nav">
          ${links
            .map(
              ([href, label]) =>
                `<a href="${href}" class="${active === href ? "active" : ""}">${label}</a>`
            )
            .join("")}
        </nav>
        <div class="header-actions">
          <a class="icon-link" href="cart.html" aria-label="Shopping bag">
            Bag
            <span class="cart-count" data-cart-count>0</span>
          </a>
          <button class="menu-btn" type="button" id="menu-btn" aria-label="Open menu">☰</button>
        </div>
      </div>
    </header>
  `;
}

function footer() {
  return `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div>
          <strong>Nike Shoes</strong>
          <p class="demo-note" style="margin-top:10px">Student demo store. Not affiliated with Nike, Inc.</p>
        </div>
        <div>
          <a href="shop.html">Shop all</a>
          <a href="about.html">Our story</a>
          <a href="contact.html">Support</a>
        </div>
        <div>
          <a href="cart.html">Bag</a>
          <a href="checkout.html">Checkout</a>
          <a href="shop.html?category=running">Running</a>
        </div>
      </div>
      <div class="container demo-note">Free shipping over $150 in this demo. Prices shown in USD.</div>
    </footer>
  `;
}

function mountChrome(active) {
  document.body.insertAdjacentHTML("afterbegin", header(active));
  document.body.insertAdjacentHTML("beforeend", footer());
  const nav = document.getElementById("site-nav");
  const btn = document.getElementById("menu-btn");
  btn?.addEventListener("click", () => nav.classList.toggle("open"));
  if (typeof updateCartCount === "function") updateCartCount();
}
