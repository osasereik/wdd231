import { setupPage } from "./page.mjs";
import { getDishes } from "./data.mjs";

setupPage();

const list = document.querySelector("#dish-list");
const categorySelect = document.querySelector("#category");
const meatFreeBox = document.querySelector("#meat-free");
const dialog = document.querySelector("#dish-dialog");

const dishes = await getDishes();


categorySelect.value = localStorage.getItem("category") || "all";
meatFreeBox.checked = localStorage.getItem("meatFree") === "true";

function showDishes() {
  let shown = dishes;
  if (categorySelect.value !== "all") {
    shown = shown.filter((dish) => dish.category === categorySelect.value);
  }
  if (meatFreeBox.checked) {
    shown = shown.filter((dish) => dish.meatFree);
  }

  list.innerHTML = "";
  shown.forEach((dish) => {
    const card = document.createElement("section");
    card.className = "dish";
    card.innerHTML = ` <!-- Build the HTML markup inside the dish card -->
      <img src="images/${dish.image}" alt="${dish.alt}" width="400" height="267" loading="lazy"> 
      <h2>${dish.name}</h2> <!-- Render the dish name heading -->
      <p><strong>Type:</strong> ${dish.category}</p> 
      <p><strong>Region:</strong> ${dish.region}</p> 
      <p><strong>Main ingredients:</strong> ${dish.ingredients}</p>
      <button type="button">More about ${dish.name}</button>`;
    card.querySelector("button").addEventListener("click", () => openDialog(dish));
    list.appendChild(card);
  });

  document.querySelector("#count").textContent = `Showing ${shown.length} of ${dishes.length} dishes`;
}

function openDialog(dish) {
  dialog.querySelector("h2").textContent = dish.name;
  dialog.querySelector("#dialog-text").innerHTML = `
    <p>${dish.description}</p> <!-- Render the dish description -->
    <p><strong>Served with:</strong> ${dish.servedWith}</p>
    <p><strong>Meat-free:</strong> ${dish.meatFree ? "Yes" : "No"}</p>`;
  dialog.showModal();
}

document.querySelector("#close-dialog").addEventListener("click", () => dialog.close());

categorySelect.addEventListener("change", () => {
  localStorage.setItem("category", categorySelect.value);
  showDishes();
});

meatFreeBox.addEventListener("change", () => {
  localStorage.setItem("meatFree", meatFreeBox.checked);
  showDishes();
});

showDishes();
