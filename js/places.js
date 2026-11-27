// places.js - the Places tab on trip.html (add, vote, sort, delete)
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

    // location is optional, but if you give one you need both numbers
    const latText = document.getElementById("place-lat").value.trim();
    const lngText = document.getElementById("place-lng").value.trim();
    let lat = null;
    let lng = null;
    if (latText !== "" || lngText !== "") {
      if (latText === "" || lngText === "") {
        errorMsg.textContent = "Fill in both latitude and longitude, or leave both empty.";
        return;
      }
      lat = Number(latText);
      lng = Number(lngText);
      if (lat < -90 || lat > 90 || lng < -180 || lng > 180) {
        errorMsg.textContent = "That location isn't valid. Try clicking on the map instead.";
        return;
      }
    }

    const place = {
      id: makeId(),
      name: name,
      lat: lat,
      lng: lng,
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

    // the map only exists after the Map tab was opened once
    if (map !== null) {
      clearPicked();
    }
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

  // highest score first. slice() makes a copy so the saved order doesn't change.
  // if two places have the same score they stay in the order they were added
  const sorted = currentTrip.places.slice().sort(function (a, b) {
    return getScore(b) - getScore(a);
  });

  sorted.forEach(function (place) {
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
  if (place.lat === null) {
    addedBy.textContent += " - no location";
  }
  info.appendChild(addedBy);

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "link-btn";
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", function () {
    deletePlace(place);
  });
  info.appendChild(deleteBtn);

  card.appendChild(info);
  card.appendChild(makeVoteBox(place));
  return card;
}

// the up arrow, the score and the down arrow on the right of each card
function makeVoteBox(place) {
  const box = document.createElement("div");
  box.className = "vote-box";

  const myVote = place.votes[getCurrentUser()];

  const upBtn = document.createElement("button");
  upBtn.className = "vote-btn";
  upBtn.textContent = "▲";
  upBtn.title = "Upvote";
  if (myVote === 1) {
    upBtn.classList.add("voted-up");
  }
  upBtn.addEventListener("click", function () {
    vote(place, 1);
  });

  const score = document.createElement("span");
  score.className = "vote-score";
  score.textContent = getScore(place);

  const downBtn = document.createElement("button");
  downBtn.className = "vote-btn";
  downBtn.textContent = "▼";
  downBtn.title = "Downvote";
  if (myVote === -1) {
    downBtn.classList.add("voted-down");
  }
  downBtn.addEventListener("click", function () {
    vote(place, -1);
  });

  box.appendChild(upBtn);
  box.appendChild(score);
  box.appendChild(downBtn);
  return box;
}

// value is 1 for up, -1 for down
function vote(place, value) {
  const userName = getCurrentUser();
  if (!currentTrip.members.includes(userName)) {
    alert("Pick your name in the \"You are\" box first.");
    return;
  }

  // votes looks like { "Kartik": 1, "Rahul": -1 }, so each person has only one vote
  if (place.votes[userName] === value) {
    // clicked the same button again, so take the vote back
    delete place.votes[userName];
  } else {
    // new vote, or switching from up to down (or down to up)
    place.votes[userName] = value;
  }

  saveTrip(currentTrip);
  showPlaces();
}

function deletePlace(place) {
  const sure = confirm("Delete \"" + place.name + "\"?");
  if (!sure) {
    return;
  }
  currentTrip.places = currentTrip.places.filter(function (p) {
    return p.id !== place.id;
  });
  saveTrip(currentTrip);
  showPlaces();
}

// adds up all the 1s and -1s
function getScore(place) {
  let score = 0;
  for (const name in place.votes) {
    score = score + place.votes[name];
  }
  return score;
}
