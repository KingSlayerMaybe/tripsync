// map.js - the Map tab, using Leaflet with OpenStreetMap tiles
// L is the Leaflet library, loaded from the CDN in trip.html

let map = null;

// runs every time the Map tab is opened
function showMap() {
  // if there's no internet the Leaflet file doesn't load, so L won't exist
  if (typeof L === "undefined") {
    document.getElementById("map-error").textContent = "The map couldn't load. Check your internet connection and refresh the page.";
    return;
  }

  // only make the map the first time the tab is opened
  if (map === null) {
    map = L.map("map");
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);

    // middle of India, zoomed out
    map.setView([22.5, 79], 5);
  }

  // leaflet measures the map box when it is made. tell it to measure again
  // in case the box size changed while the tab was hidden
  map.invalidateSize();
}
