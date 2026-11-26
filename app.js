const currentPage = location.pathname.split("/").pop() || "index.html";
for (const link of document.querySelectorAll("nav a")) {
  if (link.getAttribute("href") === currentPage) {
    link.setAttribute("aria-current", "page");
  }
}

const search = document.querySelector("#search");
if (search) {
  const category = document.querySelector("#category");
  const brand = document.querySelector("#brand");
  const params = new URLSearchParams(location.search);
  search.value = params.get("q") || "";
  const initialCategory = params.get("category");
  if ([...category.options].some(option => option.value === initialCategory)) {
    category.value = initialCategory;
  }

  const count = document.querySelector("#count");
  const cards = [...document.querySelectorAll("[data-category]")];

  function filterCatalogue() {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    for (const card of cards) {
      const matchesCategory = category.value === "All devices"
        || card.dataset.category === category.value;
      const matchesSearch = card.textContent.toLowerCase().includes(query);
      const matchesBrand = !brand.value || card.dataset.brand === brand.value;
      card.hidden = !(matchesCategory && matchesSearch && matchesBrand);
      if (!card.hidden) visible += 1;
    }
    count.textContent = visible
      ? `${visible} ${visible === 1 ? "device" : "devices"}`
      : "No device profiles match these filters yet.";
  }

  search.addEventListener("input", filterCatalogue);
  category.addEventListener("change", filterCatalogue);
  brand.addEventListener("change", filterCatalogue);
  filterCatalogue();
}
