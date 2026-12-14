document.addEventListener("DOMContentLoaded", () => {
  mountChrome("shop.html");
  const params = new URLSearchParams(location.search);
  const startCategory = params.get("category") || "all";
  const startGender = params.get("gender") || "all";
  let category = startCategory;
  let gender = startGender;

  const filters = [
    ["all", "All"],
    ["running", "Running"],
    ["basketball", "Basketball"],
    ["lifestyle", "Lifestyle"],
    ["training", "Training"],
    ["men", "Men"],
    ["women", "Women"],
    ["kids", "Kids"]
  ];

  const filterBar = document.getElementById("filters");
  filterBar.innerHTML = filters
    .map(([value, label]) => {
      const isCat = ["running", "basketball", "lifestyle", "training", "all"].includes(value);
      const active = isCat ? category === value : gender === value;
      return `<button class="chip ${active ? "active" : ""}" data-value="${value}" type="button">${label}</button>`;
    })
    .join("");

  function render() {
    const list = PRODUCTS.filter((product) => {
      const catOk = category === "all" || product.category === category;
      const genderOk =
        gender === "all" || product.gender === gender || product.gender === "unisex";
      return catOk && genderOk;
    });
    document.getElementById("catalog").innerHTML = list.map(productCard).join("");
    filterBar.querySelectorAll(".chip").forEach((chip) => {
      const value = chip.dataset.value;
      const isCat = ["running", "basketball", "lifestyle", "training", "all"].includes(value);
      chip.classList.toggle("active", isCat ? category === value : gender === value);
    });
  }

  filterBar.addEventListener("click", (event) => {
    const chip = event.target.closest(".chip");
    if (!chip) return;
    const value = chip.dataset.value;
    if (["men", "women", "kids"].includes(value)) {
      gender = gender === value ? "all" : value;
    } else {
      category = value;
    }
    render();
  });

  render();
});
