const PRODUCTS = [

{ id: 1,  name: "Fatima Velvet Love", gender:"Feminine", category: "Floral & Rose",  price: 230 ,  
hue: 295,  featured: false, image:"Images/fatima-velvet-love.jpg", description: "Zimaya • 100ml Extrait de Parfum. Velvety Damask rose, passionfruit, and warm vanilla."
 },
{ id: 2,  name: "After 12 Pour Homme", gender:"Masculine",  category: "Oud & Woody", price: 170 ,  
hue: 210, featured: true, image:"Images/after-12-pour-homme.jpg", description: "Efolia Parfums • 100ml Eau de Parfum. Midnight bean." 
 },
 { id: 3,  name: "Club de Nuit Intense Overdose", gender:"Masculine",  category: "Amber & Spice", price: 520,  
hue: 10,  featured: false, image:"Images/cdn-intense-overdose.jpg",  description: "Armaf • 100ml Eau de Parfum. Bold crimson spice, warm woods, and magnetic amber." 
 },
{ id: 4,  name: "Club de Nuit Intense Man", gender:"Masculine",  category: "Fresh & Citrus",  price: 520,  
hue: 110,  featured: false, image:"Images/cdn-intense-man-extrait.jpg",  description: "Armaf Extrait de Parfum • 100ml. Crisp bergamot, smoky birch, and dark musk." 
 },
{ id: 5,  name: "Explore The One", gender:"Unisex",  category: "Amber & Spice", price: 160 , 
hue: 85,  featured: false, image:"Images/explore-the-one.jpg", description: "Ex Parfum • 100ml Eau de Parfum. Warm cardamom, tobacco leaf, and rich amberwood."
 },
{ id: 6,  name: "Proud Of You Intense", gender:"Unisex", category: "Amber & Spice", price: 150, 
hue: 22,  featured: true, image:"Images/proud-of-you-intense.jpg", description: "100ml Eau de Parfum. Spiced pink pepper, candied chestnut, and warm vanilla suede."
},
{ id: 7,  name: "Rose Seduction Secret: Reveal Cloud  of Cream", gender:"Feminine", category: "Floral & Rose", price: 150 ,  
hue: 340, featured: false, image:"Images/rose-seduction-secret.jpg", description: "Fragrance World • 100ml Eau de Parfum. Whipped cream, soft rose petals, and powdery musk." 
},
{ id: 8,  name: "Shamokhi", gender:"Unisex", category: "Oud & Woody", price: 200 ,  
hue: 45, featured: true, image:"Images/shamokhi.jpg", description: "100ml Eau de Parfum. Opulent golden saffron, aged agarwood, and resinous incense." 
},
{ id: 9, name: "Velvet Rose", gender:"Feminine", category: "Floral & Rose",   price: 220 ,  
hue: 345, featured: true, image:"Images/velvet-rose.jpeg",description: "Lattafa • 100ml Eau de Parfum. Damask rose petals, velvety patchouli, and soft musk." 
},
{ id: 10, name: "Intensio", gender:"Masculine",  category: "Fresh & Citrus", price: 200 ,  
hue: 145,  featured: true, image:"Images/intensio.jpg", description: "L'Affair • 100ml Eau de Parfum. Aromatic lavender, crisp citrus zest, and cedar." 
},
{ id: 11, name: "Barakkat Satin Oud", gender:"Unisex", category: "Oud & Woody",  price: 150,  
hue: 162, featured: false, image :"Images/barakkat-satin-oud.jpg", description: "Maison • 100ml Eau de Parfum. Silky violet, Laotian oud, benzoin, and vanilla." 
},
{ id: 12, name: "Hayam", gender:"Feminine",  category: "Floral & Rose",  price: 230 ,  
hue: 355,  featured: true, image:"Images/hayam.jpg", description: "Zimaya • 100ml Eau de Parfum. Lush crimson rose, white florals, and sweet amber." 
},
{ id: 13, name: "Ameer Al Oudh", gender:"Unisex",  category: "Oud & Woody", price:200 ,  
hue: 32,  featured: false,  image:"Images/ameer-al-oudh.jpg", description: "Lattafa • 100ml Eau de Parfum. Rich smoky agarwood, caramelized sugar, and warm labdanum." 
},
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];
const GENDERS =["Feminine", "Masculine", "Unisex"];

function formatPrice(n) {
  return "GHC" + n.toFixed(2);
}
// Builds the image area for a product card (real image or placeholder).
function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
  }
  return `<div class="placeholder" style="--h:${p.hue}" aria
hidden="true">${p.name.charAt(0)}</div>`;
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
(function () {
  if (typeof GENDERS === "undefined" || typeof PRODUCTS === "undefined" || typeof productCard !== "function") {
    return;
  }

  let selectedGender = "All";

  function getProductGrid() {
    const sampleCard = document.querySelector(".card");
    if (sampleCard && sampleCard.parentElement) {
      return sampleCard.parentElement;
    }
    return (
      document.getElementById("products") ||
      document.getElementById("catalog") ||
      document.querySelector(".products-grid, .catalog-grid, .grid")
    );
  }

  function renderGenderFilters() {
    const container = document.getElementById("gender-filters");
    if (!container) return;

    const options = ["All", ...GENDERS];
    container.innerHTML = options
      .map(
        (gender) =>
          `<button type="button" class="chip${selectedGender === gender ? " active is-active" : ""}" data-gender-filter="${gender}">${gender}</button>`
      )
      .join("");
  }

  function applyGenderFilter() {
    const grid = getProductGrid();
    if (!grid) return;

    const filtered =
      selectedGender === "All"
        ? PRODUCTS
        : PRODUCTS.filter(
            (p) => String(p.gender || "").trim().toLowerCase() === selectedGender.toLowerCase()
          );

    grid.innerHTML = filtered.map(productCard).join("");
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-gender-filter]");
    if (!btn) return;

    selectedGender = btn.getAttribute("data-gender-filter");
    renderGenderFilters();
    applyGenderFilter();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderGenderFilters);
  } else {
    renderGenderFilters();
  }
})();
