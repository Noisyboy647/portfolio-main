const jaar = new Date().getFullYear();

for (const plek of document.querySelectorAll("[data-year]")) {
  plek.textContent = jaar;
}
