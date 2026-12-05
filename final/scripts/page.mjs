// Shared setup for every page: menu button and footer dates
export function setupPage() {
  const menuButton = document.querySelector("#menu");
  const nav = document.querySelector("#nav-links");

  menuButton.addEventListener("click", () => {
    nav.classList.toggle("open");
    menuButton.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", nav.classList.contains("open"));
  });

  document.querySelector("#year").textContent = new Date().getFullYear();
  document.querySelector("#modified").textContent = document.lastModified;
}
