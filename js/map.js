// map.js - the Map tab, using Leaflet with OpenStreetMap tiles
// L is the Leaflet library, loaded from the CDN in trip.html

let map = null;
let pinLayer = null;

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

    // a layer group holds all the pins so we can clear them in one go
    pinLayer = L.layerGroup().addTo(map);
    centerMap();
  }

  // leaflet measures the map box when it is made. tell it to measure again
  // in case the box size changed while the tab was hidden
  map.invalidateSize();
  showPins();
}

// start at the first place that has a location, or the middle of India if none do
function centerMap() {
  for (let i = 0; i < currentTrip.places.length; i++) {
    const place = currentTrip.places[i];
    if (place.lat !== null && place.lng !== null) {
      map.setView([place.lat, place.lng], 12);
      return;
    }
  }
  map.setView([22.5, 79], 5);
}

function showPins() {
  pinLayer.clearLayers();
  let onMap = 0;

  currentTrip.places.forEach(function (place) {
    if (place.lat === null || place.lng === null) {
      return;
    }
    const marker = L.marker([place.lat, place.lng]);
    marker.bindPopup(makePopup(place));
    pinLayer.addLayer(marker);
    onMap++;
  });

  const info = document.getElementById("map-info");
  const noLocation = currentTrip.places.length - onMap;
  info.textContent = onMap + " of " + currentTrip.places.length + " places are on the map.";
  if (noLocation > 0) {
    info.textContent += " Places without a location don't show up here.";
  }
}

// popup text is built with textContent so place names can't break the page
function makePopup(place) {
  const box = document.createElement("div");

  const name = document.createElement("strong");
  name.textContent = place.name;
  box.appendChild(name);

  const score = document.createElement("div");
  score.textContent = "Score: " + getScore(place);
  box.appendChild(score);

  const by = document.createElement("div");
  by.textContent = "Added by " + place.addedBy;
  box.appendChild(by);

  return box;
}
