// Menu compact pour les petits écrans.
const menuButton = document.querySelector("#menuButton");
if (menuButton) {
  menuButton.addEventListener("click", () => {
    const sidebar = document.querySelector(".sidebar");
    const opened = sidebar.classList.toggle("menu-open");
    menuButton.setAttribute("aria-expanded", String(opened));
    sidebar.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

// Affiche automatiquement l'année en cours dans le pied de page.
document.querySelector("#year").textContent = new Date().getFullYear();
