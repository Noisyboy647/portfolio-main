const plek = [51.2299, 4.4175];

const kaart = L.map("kaart").setView(plek, 16);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

const logoIcoon = L.icon({
  iconUrl: "images/logo-marker.svg",
  iconSize: [48, 48],
  iconAnchor: [24, 24],
  popupAnchor: [0, -24]
});

L.marker(plek, {
  icon: logoIcoon,
  alt: "Mijn logo TB op campus Spoor Noord",
  title: "AP Hogeschool, campus Spoor Noord"
})
  .addTo(kaart)
  .bindPopup("<strong>AP Hogeschool</strong><br>Campus Spoor Noord, Antwerpen");
