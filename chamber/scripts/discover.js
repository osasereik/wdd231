import { places } from "../data/discover.mjs";

const grid = document.querySelector("#discover-grid");

places.forEach((place) => {
  const card = document.createElement("section");
  card.className = "place";
  card.innerHTML = `
    <h2>${place.name}</h2>
    <figure>
      <img src="images/discover/${place.image}" alt="${place.alt}" width="300" height="200" loading="lazy">    </figure>
    <address>${place.address}</address>
    <p>${place.description}</p>
    <button type="button">Learn More</button>`;
  grid.appendChild(card);
});

const message = document.querySelector("#visit-message");
const lastVisit = Number(localStorage.getItem("lastVisit"));
const now = Date.now();

if (!lastVisit) {
  message.textContent = "Welcome! Let us know if you have any questions.";
} else {
  const days = Math.floor((now - lastVisit) / 86400000);
    message.textContent = `You last visited ${days} days ago.`;
}

localStorage.setItem("lastVisit", now);
