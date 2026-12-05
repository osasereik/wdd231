import { setupPage } from "./page.mjs";
import { getDishes } from "./data.mjs";

setupPage();

const dishes = await getDishes();

// Dish of the day changes once a day
if (dishes.length > 0) {
  const dayNumber = Math.floor(Date.now() / 86400000);
  const today = dishes[dayNumber % dishes.length];

  document.querySelector("#today").innerHTML = `
    <img src="images/${today.image}" alt="${today.alt}" width="400" height="267">
    <div>
      <h3>${today.name}</h3>
      <p>${today.description}</p>
      <p><strong>Main ingredients:</strong> ${today.ingredients}</p>
      <a href="dishes.html">See all dishes &rarr;</a>
    </div>`;
}

// Three Edo dishes for the featured section
const edoDishes = dishes.filter((dish) => dish.region.includes("Edo"));

document.querySelector("#featured").innerHTML = edoDishes
  .map((dish) => `
    <section class="dish">
      <img src="images/${dish.image}" alt="${dish.alt}" width="400" height="267" loading="lazy">
      <h3>${dish.name}</h3>
      <p>${dish.servedWith}</p>
    </section>`)
  .join("");
