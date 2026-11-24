// trips.js - the My Trips page (create, list and delete trips)

function setupTripForm() {
  const form = document.getElementById("trip-form");
  if (!form) {
    return;
  }

  // you need a name before you can make a trip
  if (!getCurrentUser()) {
    form.classList.add("hidden");
    document.getElementById("login-needed").classList.remove("hidden");
    return;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const errorMsg = document.getElementById("trip-error");
    const name = document.getElementById("trip-name").value.trim();
    const destination = document.getElementById("trip-destination").value.trim();
    const startDate = document.getElementById("trip-start").value;
    const endDate = document.getElementById("trip-end").value;
    const membersText = document.getElementById("trip-members").value;

    if (name === "" || destination === "") {
      errorMsg.textContent = "Please fill in the trip name and destination.";
      return;
    }
    if (startDate === "" || endDate === "") {
      errorMsg.textContent = "Please pick both a start and end date.";
      return;
    }
    // dates are "YYYY-MM-DD" strings so comparing them as text works
    if (endDate < startDate) {
      errorMsg.textContent = "End date can't be before the start date.";
      return;
    }
    if (countDays(startDate, endDate) > 30) {
      errorMsg.textContent = "A trip can be at most 30 days long.";
      return;
    }

    // members are typed like "Rahul, Priya, Aman"
    const members = [getCurrentUser()];
    const typedNames = membersText.split(",");
    for (let i = 0; i < typedNames.length; i++) {
      const member = typedNames[i].trim();
      if (member !== "" && !hasName(members, member)) {
        members.push(member);
      }
    }

    const trip = {
      id: makeId(),
      name: name,
      destination: destination,
      startDate: startDate,
      endDate: endDate,
      members: members,
      places: [],
      expenses: []
    };

    saveTrip(trip);
    form.reset();
    errorMsg.textContent = "";
    showTrips();
  });
}

// checks a list of names ignoring capital letters, so "rahul" and "Rahul" count as the same
function hasName(list, name) {
  for (let i = 0; i < list.length; i++) {
    if (list[i].toLowerCase() === name.toLowerCase()) {
      return true;
    }
  }
  return false;
}

function showTrips() {
  const list = document.getElementById("trip-list");
  if (!list) {
    return;
  }
  list.innerHTML = "";

  const trips = getTrips();
  document.getElementById("trip-count").textContent = trips.length;

  if (trips.length === 0) {
    const empty = document.createElement("div");
    empty.className = "card empty-state";
    empty.textContent = "No trips yet. Create your first one using the form.";
    list.appendChild(empty);
    return;
  }

  // newest trip on top
  const newestFirst = trips.slice().reverse();
  newestFirst.forEach(function (trip) {
    list.appendChild(makeTripCard(trip));
  });
}

function makeTripCard(trip) {
  const card = document.createElement("article");
  card.className = "card trip-card";

  const title = document.createElement("h3");
  title.textContent = trip.name;

  const dest = document.createElement("p");
  dest.className = "trip-dest";
  dest.textContent = trip.destination;

  const days = countDays(trip.startDate, trip.endDate);
  const dates = document.createElement("p");
  dates.className = "trip-dates";
  dates.textContent = formatDate(trip.startDate) + " - " + formatDate(trip.endDate) + " (" + days + (days === 1 ? " day)" : " days)");

  const members = document.createElement("p");
  members.className = "trip-members";
  members.textContent = trip.members.length + " members: " + trip.members.join(", ");

  const actions = document.createElement("div");
  actions.className = "trip-actions";

  const openLink = document.createElement("a");
  openLink.className = "btn btn-small";
  openLink.href = "trip.html?id=" + encodeURIComponent(trip.id);
  openLink.textContent = "Open";
  actions.appendChild(openLink);

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "btn btn-danger btn-small";
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", function () {
    const sure = confirm("Delete \"" + trip.name + "\"? This can't be undone.");
    if (sure) {
      deleteTrip(trip.id);
      showTrips();
    }
  });
  actions.appendChild(deleteBtn);

  card.appendChild(title);
  card.appendChild(dest);
  card.appendChild(dates);
  card.appendChild(members);
  card.appendChild(actions);
  return card;
}

setupTripForm();
showTrips();
