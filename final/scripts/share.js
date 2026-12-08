import { setupPage } from "./page.mjs";

setupPage();

document.querySelector("#share-form").addEventListener("submit", () => {
  document.querySelector("#sent").value = new Date().toLocaleString();
});
