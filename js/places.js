// places.js - the Places tab on trip.html (add places, show them)
// currentTrip comes from trips.js

function setupPlaceForm() {
  const form = document.getElementById("place-form");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const errorMsg = document.getElementById("place-error");
    const name = document.getElementById("place-name").value.trim();
    const notes = document.getElementById("place-notes").value.trim();
    const userName = getCurrentUser();

    if (!currentTrip.members.includes(userName)) {
      errorMsg.textContent = "Pick your name in the \"You are\" box first.";
      return;
    }
    if (name === "") {
      errorMsg.textContent = "Please enter a place name.";
      return;
    }
    const placeNames = currentTrip.places.map(function (p) {
      return p.name;
    });
    if (hasName(placeNames, name)) {
      errorMsg.textContent = "This place is already on the list.";
      return;
    }

    const place = {
      id: makeId(),
      name: name,
      lat: null,
      lng: null,
      notes: notes,
      addedBy: userName,
      votes: {},
      day: null,
      time: ""
    };

    currentTrip.places.push(place);
    saveTrip(currentTrip);

    form.reset();
    errorMsg.textContent = "";
    showPlaces();
  });
}

function showPlaces() {
  const list = document.getElementById("place-list");
  list.innerHTML = "";

  if (currentTrip.places.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No places suggested yet. Add the first one above.";
    list.appendChild(empty);
    return;
  }

  currentTrip.places.forEach(function (place) {
    list.appendChild(makePlaceCard(place));
  });
}

function makePlaceCard(place) {
  const card = document.createElement("article");
  card.className = "place-card";

  const info = document.createElement("div");
  info.className = "place-info";

  const title = document.createElement("h3");
  title.textContent = place.name;
  info.appendChild(title);

  if (place.notes !== "") {
    const notes = document.createElement("p");
    notes.className = "place-notes";
    notes.textContent = place.notes;
    info.appendChild(notes);
  }

  const addedBy = document.createElement("p");
  addedBy.className = "place-by";
  addedBy.textContent = "Added by " + place.addedBy;
  info.appendChild(addedBy);

  card.appendChild(info);
  return card;
}
