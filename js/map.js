// L comes from the leaflet cdn in trip.html

let map = null;
let pinLayer = null;
let pickedMarker = null;

function showMap() {
  // no internet = no leaflet
  if (typeof L === "undefined") {
    document.getElementById("map-error").textContent = "The map couldn't load. Check your internet connection and refresh the page.";
    return;
  }

  if (map === null) {
    map = L.map("map");
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);

    pinLayer = L.layerGroup().addTo(map);
    centerMap();

    map.on("click", pickLocation);
    document.getElementById("picked-btn").addEventListener("click", function () {
      showTab("places");
      document.getElementById("place-name").focus();
    });
  }

  // map was hidden so leaflet has the wrong size, this fixes it
  map.invalidateSize();
  showPins();
}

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

function pickLocation(e) {
  const lat = e.latlng.lat.toFixed(5);
  const lng = e.latlng.lng.toFixed(5);

  document.getElementById("place-lat").value = lat;
  document.getElementById("place-lng").value = lng;

  if (pickedMarker === null) {
    pickedMarker = L.circleMarker(e.latlng, { radius: 8, color: "#f97316" }).addTo(map);
  } else {
    pickedMarker.setLatLng(e.latlng);
  }

  document.getElementById("picked-text").textContent = "Picked " + lat + ", " + lng;
  document.getElementById("picked-box").classList.remove("hidden");
}

// used in places.js
function clearPicked() {
  if (pickedMarker !== null) {
    map.removeLayer(pickedMarker);
    pickedMarker = null;
  }
  document.getElementById("picked-box").classList.add("hidden");
}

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
