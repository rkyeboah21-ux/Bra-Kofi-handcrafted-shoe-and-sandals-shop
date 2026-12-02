document.addEventListener("DOMContentLoaded", () => {
  const featured = document.getElementById("featured-grid");
  featured.innerHTML = PRODUCTS
    .filter(p => p.featured)
    .slice(0, 4)
    .map(productCard)
    .join("");

  const cats = document.getElementById("category-grid");
  cats.innerHTML = CATEGORIES.map(cat => {
    const sample = PRODUCTS.find(p => p.category === cat);
    const count = PRODUCTS.filter(p => p.category === cat).length;
    const media = sample && sample.image
      ? `<img class="category-thumb" src="${sample.image}" alt="${cat}" loading="lazy">`
      : `<div class="category-thumb placeholder" style="--h:${sample ? sample.hue : 25}" aria-hidden="true">${cat.charAt(0)}</div>`;

    return `
      <a class="category" href="shop.html?category=${encodeURIComponent(cat)}">
        ${media}
        <div class="category-body">
          <span class="category-name">${cat}</span>
          <span class="category-count">${count} ${count === 1 ? "item" : "items"}</span>
        </div>
      </a>`;
  }).join("");
});
