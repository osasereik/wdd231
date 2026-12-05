import { setupPage } from "./page.mjs";

setupPage();

const params = new URLSearchParams(window.location.search);
const fields = ["name", "email", "dish", "region", "story", "sent"];

fields.forEach((field) => {
  document.querySelector(`#${field}`).textContent = params.get(field) || "Not given";
});
