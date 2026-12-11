const html = document.documentElement;
const knop = document.querySelector("#themaknop");

const bewaard = localStorage.getItem("modus");
const toestelDonker = window.matchMedia("(prefers-color-scheme: dark)").matches;

if (bewaard === "donker" || (bewaard === null && toestelDonker)) {
  html.classList.add("dark");
}

function zetKnoptekst() {
  if (html.classList.contains("dark")) {
    knop.textContent = "Lichte modus";
  } else {
    knop.textContent = "Donkere modus";
  }
}

knop.addEventListener("click", () => {
  const donker = html.classList.toggle("dark");
  localStorage.setItem("modus", donker ? "donker" : "licht");
  zetKnoptekst();
});

zetKnoptekst();
