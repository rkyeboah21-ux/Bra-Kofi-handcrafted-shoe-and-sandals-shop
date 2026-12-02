const PRODUCTS = [
  {
    id: 1,
    name: "Braided Cross-Strap Leather Slide",
    category: "Slides",
    price: 190,
    hue: 28,
    featured: true,
    image: "images/IMG_2050.JPG",
    description: "Woven tan leather and smooth brown cross-straps on a cushioned footbed."
  },
  {
    id: 2,
    name: "Chunky Lug-Sole Penny Loafer",
    category: "Loafers",
    price: 300,
    hue: 220,
    featured: true,
    image: "images/IMG_2042.JPG",
    description: "Polished black leather penny loafer set on a durable lugged rubber outsole."
  },
  {
    id: 3,
    name: "Mahogany Brogue Derby Shoe",
    category: "Formal Shoes",
    price: 500,
    hue: 16,
    featured: true,
    image: "images/IMG_2045.JPG",
    description: "Burnished dark brown wingtip brogue with heavy-duty lug sole."
  },
  {
    id: 4,
    name: "Two-Tone Suede & Grey Slide",
    category: "Slides",
    price: 165,
    hue: 205,
    featured: true,
    image: "images/IMG_2048.JPG",
    description: "Plush black suede band accented with a slate-grey leather buckle strap."
  },
  {
    id: 5,
    name: "Double-Buckle Cork Footbed Sandal",
    category: "Sandals",
    price: 170,
    hue: 24,
    featured: false,
    image: "images/IMG_2046.JPG",
    description: "Dark brown matte straps with bronze buckles and an anatomical cork sole."
  },
  {
    id: 6,
    name: "Classic Brown Leather Thong Sandal",
    category: "Sandals",
    price: 150,
    hue: 20,
    featured: false,
    image: "images/IMG_2052.JPG",
    description: "Hand-stitched rich brown leather straps with a padded all-day footbed."
  },
  {
    id: 7,
    name: "Black Buckled Slingback Sandal",
    category: "Sandals",
    price: 180,
    hue: 215,
    featured: false,
    image: "images/IMG_2049.JPG",
    description: "Modern open-toe black leather sandal with side buckle and adjustable heel strap."
  },
  {
    id: 8,
    name: "Tan Asymmetrical Leather Slide",
    category: "Slides",
    price: 120,
    hue: 34,
    featured: false,
    image: "images/IMG_2051.JPG",
    description: "Soft caramel leather cross-strap slide with contrast stitching on a black sole."
  },
  {
    id: 9,
    name: "Black Suede Buckled Clog Mule",
    category: "Loafers",
    price: 160,
    hue: 25,
    featured: false,
    image: "images/IMG_2047.JPG",
    description: "Closed-toe black suede slip-on mule with copper buckle and cork midsole."
  },
  {
    id: 10,
    name: "High-Shine Espresso Oxford",
    category: "Formal Shoes",
    price: 500,
    hue: 12,
    featured: false,
    image: "images/IMG_2044.JPG",
    description: "Glossy deep espresso lace-up formal shoe built on a sturdy lug sole."
  }
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
  return "GHS " + n.toFixed(2);
}

function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
  }
  return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}

function productCard(p) {
  return `
    <article class="card">
      <div class="card-media">${productMedia(p)}</div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>`;
}
