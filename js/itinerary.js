// itinerary.js - the Itinerary tab (Day 1, Day 2... and which places go on each day)
// a place is "planned" when place.day is a number, and not planned when it is null

function setupPlanForm() {
  const form = document.getElementById("plan-form");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const errorMsg = document.getElementById("plan-error");
    const placeId = document.getElementById("plan-place").value;
    const day = document.getElementById("plan-day").value;
    const time = document.getElementById("plan-time").value;

    if (!currentTrip.members.includes(getCurrentUser())) {
      errorMsg.textContent = "Pick your name in the \"You are\" box first.";
      return;
    }
    if (placeId === "") {
      errorMsg.textContent = "There's no place to add. Suggest places in the Places tab first.";
      return;
    }

    const place = currentTrip.places.find(function (p) {
      return p.id === placeId;
    });
    // select values are always text, so turn the day into a number
    place.day = Number(day);
    place.time = time;
    saveTrip(currentTrip);

    document.getElementById("plan-time").value = "";
    errorMsg.textContent = "";
    showItinerary();
  });
}

// fills the Place and Day dropdowns of the form
function fillPlanForm() {
  const placeSelect = document.getElementById("plan-place");
  placeSelect.innerHTML = "";

  // only places that aren't on a day yet
  const notPlanned = currentTrip.places.filter(function (p) {
    return p.day === null;
  });

  if (notPlanned.length === 0) {
    const option = document.createElement("option");
    option.value = "";
    if (currentTrip.places.length === 0) {
      option.textContent = "No places yet";
    } else {
      option.textContent = "All places are planned";
    }
    placeSelect.appendChild(option);
  }

  notPlanned.forEach(function (place) {
    const option = document.createElement("option");
    option.value = place.id;
    option.textContent = place.name;
    placeSelect.appendChild(option);
  });

  // keep the same day picked after adding, so you can add a few places to one day quickly
  const daySelect = document.getElementById("plan-day");
  const oldDay = daySelect.value;
  daySelect.innerHTML = "";

  const totalDays = countDays(currentTrip.startDate, currentTrip.endDate);
  for (let day = 1; day <= totalDays; day++) {
    const option = document.createElement("option");
    option.value = day;
    option.textContent = "Day " + day + " - " + dayLabel(currentTrip.startDate, day);
    daySelect.appendChild(option);
  }
  if (oldDay !== "") {
    daySelect.value = oldDay;
  }
}

// runs every time the Itinerary tab is opened
function showItinerary() {
  fillPlanForm();

  const list = document.getElementById("day-list");
  list.innerHTML = "";

  const totalDays = countDays(currentTrip.startDate, currentTrip.endDate);
  for (let day = 1; day <= totalDays; day++) {
    list.appendChild(makeDayCard(day));
  }
}

function makeDayCard(day) {
  const card = document.createElement("div");
  card.className = "day-card";

  const heading = document.createElement("h3");
  heading.textContent = "Day " + day;
  const date = document.createElement("span");
  date.className = "day-date";
  date.textContent = dayLabel(currentTrip.startDate, day);
  heading.appendChild(date);
  card.appendChild(heading);

  const places = currentTrip.places.filter(function (p) {
    return p.day === day;
  });

  if (places.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-day";
    empty.textContent = "Nothing planned yet.";
    card.appendChild(empty);
    return card;
  }

  const ul = document.createElement("ul");
  ul.className = "day-plan";
  places.forEach(function (place) {
    const li = document.createElement("li");

    const time = document.createElement("span");
    time.className = "plan-time";
    if (place.time === "") {
      time.textContent = "Any time";
    } else {
      time.textContent = place.time;
    }

    const name = document.createElement("span");
    name.className = "plan-name";
    name.textContent = place.name;

    li.appendChild(time);
    li.appendChild(name);
    ul.appendChild(li);
  });
  card.appendChild(ul);

  return card;
}
