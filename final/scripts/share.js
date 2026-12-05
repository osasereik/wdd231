import { setupPage } from "./page.mjs";

setupPage();

// Record when the form was sent
document.querySelector("#share-form").addEventListener("submit", () => {
  document.querySelector("#sent").value = new Date().toLocaleString();
});
