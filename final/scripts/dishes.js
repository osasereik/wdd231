import { setupPage } from "./page.mjs"; // Import the shared page setup helper function
import { getDishes } from "./data.mjs"; // Import the function that loads dish data

setupPage(); // Initialize common page elements (e.g., navigation, footer)

const list = document.querySelector("#dish-list"); // Get the container element where dish cards will be rendered
const categorySelect = document.querySelector("#category"); // Get the category dropdown filter element
const meatFreeBox = document.querySelector("#meat-free"); // Get the meat-free checkbox filter element
const dialog = document.querySelector("#dish-dialog"); // Get the modal dialog element for dish details

const dishes = await getDishes(); // Asynchronously fetch the array of all dishes


categorySelect.value = localStorage.getItem("category") || "all"; // Restore saved category filter from localStorage, defaulting to "all"
meatFreeBox.checked = localStorage.getItem("meatFree") === "true"; // Restore saved meat-free checkbox state from localStorage

function showDishes() { // Define a function to filter and display dishes on the page
  let shown = dishes; // Start with the full list of dishes
  if (categorySelect.value !== "all") { // Check if a specific category is selected
    shown = shown.filter((dish) => dish.category === categorySelect.value); // Keep only dishes matching the selected category
  } // End category filter condition
  if (meatFreeBox.checked) { // Check if the meat-free filter is enabled
    shown = shown.filter((dish) => dish.meatFree); // Keep only meat-free dishes
  } // End meat-free filter condition

  list.innerHTML = ""; // Clear any previously rendered dish cards
  shown.forEach((dish) => { // Loop through each filtered dish
    const card = document.createElement("section"); // Create a new <section> element for the dish card
    card.className = "dish"; // Assign the "dish" CSS class to the card
    card.innerHTML = ` <!-- Build the HTML markup inside the dish card -->
      <img src="images/${dish.image}" alt="${dish.alt}" width="400" height="267" loading="lazy"> <!-- Render the dish image with lazy loading -->
      <h2>${dish.name}</h2> <!-- Render the dish name heading -->
      <p><strong>Type:</strong> ${dish.category}</p> <!-- Render the dish category -->
      <p><strong>Region:</strong> ${dish.region}</p> <!-- Render the dish region -->
      <p><strong>Main ingredients:</strong> ${dish.ingredients}</p> <!-- Render the dish's main ingredients -->
      <button type="button">More about ${dish.name}</button>`; // Render a button to view more details about the dish
    card.querySelector("button").addEventListener("click", () => openDialog(dish)); // Open the detail dialog when this card's button is clicked
    list.appendChild(card); // Add the completed card to the dish list container
  }); // End loop over filtered dishes

  document.querySelector("#count").textContent = `Showing ${shown.length} of ${dishes.length} dishes`; // Update the counter text with displayed vs. total dishes
} // End showDishes function

function openDialog(dish) { // Define a function to populate and open the modal dialog for a dish
  dialog.querySelector("h2").textContent = dish.name; // Set the dialog heading to the selected dish's name
  dialog.querySelector("#dialog-text").innerHTML = ` <!-- Populate the dialog body HTML with dish details -->
    <p>${dish.description}</p> <!-- Render the dish description -->
    <p><strong>Served with:</strong> ${dish.servedWith}</p> <!-- Render what the dish is served with -->
    <p><strong>Meat-free:</strong> ${dish.meatFree ? "Yes" : "No"}</p>`; // Render "Yes" or "No" based on the dish's meatFree boolean
  dialog.showModal(); // Display the dialog as a modal overlay
} // End openDialog function

document.querySelector("#close-dialog").addEventListener("click", () => dialog.close()); // Close the modal dialog when the close button is clicked

categorySelect.addEventListener("change", () => { // Listen for changes on the category dropdown
  localStorage.setItem("category", categorySelect.value); // Save the newly selected category to localStorage
  showDishes(); // Re-filter and re-render the dish list
}); // End category change event listener

meatFreeBox.addEventListener("change", () => { // Listen for changes on the meat-free checkbox
  localStorage.setItem("meatFree", meatFreeBox.checked); // Save the checkbox state to localStorage
  showDishes(); // Re-filter and re-render the dish list
}); // End meat-free change event listener

showDishes(); // Perform the initial render of dishes when the script loads
