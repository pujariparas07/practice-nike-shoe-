const PRODUCTS = [
  {
    id: "air-max-90",
    name: "Air Max 90",
    price: 129.99,
    category: "lifestyle",
    gender: "men",
    color: "White / Infrared",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
    description: "Visible Air cushioning and a classic overlay build. Made for all-day wear on the street."
  },
  {
    id: "air-force-1",
    name: "Air Force 1 '07",
    price: 115.0,
    category: "lifestyle",
    gender: "unisex",
    color: "White",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=80",
    description: "The hoop classic that became a street staple. Crisp leather and a padded collar."
  },
  {
    id: "dunk-low",
    name: "Dunk Low",
    price: 119.99,
    category: "lifestyle",
    gender: "unisex",
    color: "Panda",
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=1200&q=80",
    description: "Low-cut Dunk with a familiar silhouette and everyday comfort."
  },
  {
    id: "pegasus-41",
    name: "Pegasus 41",
    price: 139.99,
    category: "running",
    gender: "men",
    color: "Black / Volt",
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1200&q=80",
    description: "Daily trainer with responsive foam and a stable ride for miles."
  },
  {
    id: "vaporfly",
    name: "Vaporfly 3",
    price: 259.99,
    category: "running",
    gender: "women",
    color: "Bright Crimson",
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=1200&q=80",
    description: "Race-day energy return for tempo sessions and marathon efforts."
  },
  {
    id: "lebron-xxi",
    name: "LeBron XXI",
    price: 199.99,
    category: "basketball",
    gender: "men",
    color: "University Red",
    image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=1200&q=80",
    description: "Court traction and cushioning built for explosive first steps."
  },
  {
    id: "kyrie-infinity",
    name: "Kyrie Infinity",
    price: 139.99,
    category: "basketball",
    gender: "unisex",
    color: "Midnight Navy",
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1200&q=80",
    description: "Low-to-the-floor feel with grip for quick cuts and crossovers."
  },
  {
    id: "blazer-mid",
    name: "Blazer Mid '77",
    price: 105.0,
    category: "lifestyle",
    gender: "women",
    color: "Vintage White",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1200&q=80",
    description: "Retro basketball lines with a modern, everyday mid-cut fit."
  },
  {
    id: "revolution-7",
    name: "Revolution 7",
    price: 69.99,
    category: "running",
    gender: "kids",
    color: "Blue / White",
    image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&w=1200&q=80",
    description: "Soft, durable kids' runner for school, play, and first miles."
  },
  {
    id: "court-borough",
    name: "Court Borough Low 2",
    price: 54.99,
    category: "lifestyle",
    gender: "kids",
    color: "Black / White",
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1200&q=80",
    description: "Easy everyday kids' sneaker with a durable overlay design."
  },
  {
    id: "metcon-9",
    name: "Metcon 9",
    price: 149.99,
    category: "training",
    gender: "women",
    color: "Photon Dust",
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1200&q=80",
    description: "Stable platform for lifts, HIIT, and mixed gym sessions."
  },
  {
    id: "air-max-plus",
    name: "Air Max Plus",
    price: 174.99,
    category: "lifestyle",
    gender: "men",
    color: "Tn Black",
    image: "https://images.unsplash.com/photo-1543508282-6319a3e4a713?auto=format&fit=crop&w=1200&q=80",
    description: "Tuned Air, wavy overlays, and a statement silhouette."
  }
];

function getProduct(id) {
  return PRODUCTS.find((item) => item.id === id);
}

function money(value) {
  return `$${value.toFixed(2)}`;
}

function productCard(product) {
  return `
    <article class="product-card">
      <a href="product.html?id=${product.id}">
        <img src="${product.image}" alt="${product.name}">
      </a>
      <div class="info">
        <strong>${product.name}</strong>
        <span class="muted">${product.color}</span>
        <span class="price">${money(product.price)}</span>
        <a class="btn" href="product.html?id=${product.id}" style="margin-top:auto">View</a>
      </div>
    </article>
  `;
}
