document.addEventListener("DOMContentLoaded", () => {
const featured = document.getElementById("featured-grid");
featured.innerHTML = PRODUCTS.filter(p => p.featured).slice(0, 4).map(productCard).join("");

const gendersEl= document.getElementById("gender-grid");
if (gendersEl && typeof PRODUCTS !== "undefined"){
    const gendersList= typeof GENDERS !=="undefined" ?GENDERS : ["Feminine", "Masculine", "Unisex"];
    const genderHues = {Feminine: 340, Masculine: 155, Unisex:32};
gendersEl.innerHTML= gendersList.map(g=> {
    const count =PRODUCTS.filter(p=>p.gender ==g).length;
    return `
    <a class="category" href="shop.html?gender=${encodeURIComponent(g)}" style="--h:${genderHues[g]?? 150}"}>
    <span class="category-name">${g}</span>
    <span class="category-count">${count} ${count==1 ? "fragrance" : "fragrances" }</span>
    </a>
    `;
}).join("");
}



const cats = document.getElementById("category-grid");
cats.innerHTML = CATEGORIES.map(cat => {
const sample = PRODUCTS.find(p => p.category === cat);
const count = PRODUCTS.filter(p => p.category === cat).length;
return `
<a class="category" href="shop.html?category=${encodeURIComponent(cat)}" style="--h:${sample.hue}">
<span class="category-name">${cat}</span>
<span class="category-count">${count} items</span>
</a>`;
}).join("");
});