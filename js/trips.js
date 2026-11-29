// trips.js - the My Trips page (create, list and delete trips)
// and the top part of trip.html (loading the trip, tabs, members)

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

// makes a ready-made Goa trip so the app can be shown quickly
function loadDemoTrip() {
  // you are the first member. if your name clashes with a demo friend, use Aarav instead
  let me = getCurrentUser();
  if (!me || hasName(["Diya", "Kabir", "Meera"], me)) {
    me = "Aarav";
  }
  setCurrentUser(me);

  // the trip starts two weeks from today and is 4 days long
  const start = new Date();
  start.setDate(start.getDate() + 14);
  const days = [];
  for (let i = 0; i < 4; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    days.push(dateString(d));
  }

  const votes1 = {};
  votes1[me] = 1;
  votes1["Diya"] = 1;
  votes1["Kabir"] = 1;
  const votes2 = {};
  votes2[me] = 1;
  votes2["Diya"] = 1;
  votes2["Meera"] = 1;
  votes2["Kabir"] = -1;
  const votes3 = {};
  votes3[me] = -1;
  votes3["Meera"] = 1;

  const places = [
    { id: makeId() + "a", name: "Baga Beach", lat: 15.5553, lng: 73.7517, notes: "Sunset and beach shacks", addedBy: me, votes: votes1, day: 1, time: "17:00" },
    { id: makeId() + "b", name: "Fort Aguada", lat: 15.4920, lng: 73.7737, notes: "Old Portuguese fort with a lighthouse", addedBy: "Diya", votes: votes2, day: 2, time: "09:30" },
    { id: makeId() + "c", name: "Dudhsagar Falls", lat: 15.3144, lng: 74.3143, notes: "Full day trip, book a jeep", addedBy: "Kabir", votes: { "Kabir": 1, "Meera": 1 }, day: 3, time: "07:00" },
    { id: makeId() + "d", name: "Basilica of Bom Jesus", lat: 15.5009, lng: 73.9116, notes: "", addedBy: me, votes: { "Diya": 1 }, day: 2, time: "15:00" },
    { id: makeId() + "e", name: "Chapora Fort", lat: 15.6060, lng: 73.7366, notes: "Short climb, great view", addedBy: "Diya", votes: {}, day: 1, time: "10:00" },
    { id: makeId() + "f", name: "Anjuna Flea Market", lat: 15.5736, lng: 73.7407, notes: "Only open on Wednesdays", addedBy: "Meera", votes: votes3, day: null, time: "" }
  ];

  const everyone = [me, "Diya", "Kabir", "Meera"];
  const expenses = [
    { id: makeId() + "g", title: "Hotel booking (3 nights)", amountPaise: 1200000, paidBy: me, splitAmong: everyone, date: days[0] },
    { id: makeId() + "h", title: "Scooter rent", amountPaise: 180000, paidBy: "Kabir", splitAmong: everyone, date: days[0] },
    { id: makeId() + "i", title: "Dinner at the shack", amountPaise: 245000, paidBy: "Diya", splitAmong: everyone, date: days[0] },
    // Rs 1000 among 3 doesn't divide evenly, good for showing the split
    { id: makeId() + "j", title: "Jeep to Dudhsagar", amountPaise: 100000, paidBy: "Meera", splitAmong: [me, "Kabir", "Meera"], date: days[2] },
    { id: makeId() + "k", title: "Fort entry tickets", amountPaise: 15000, paidBy: me, splitAmong: [me, "Diya"], date: days[1] }
  ];

  const trip = {
    id: makeId(),
    name: "Goa trip (demo)",
    destination: "Goa",
    startDate: days[0],
    endDate: days[3],
    members: everyone,
    places: places,
    expenses: expenses
  };
  saveTrip(trip);
  window.location.href = "trip.html?id=" + encodeURIComponent(trip.id);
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

// the trip that is open on trip.html. places.js, map.js, itinerary.js and expenses.js all use it
let currentTrip = null;

function setupTripPage() {
  const page = document.getElementById("trip-page");
  if (!page) {
    return;
  }

  // the url looks like trip.html?id=id_1732270000000_482
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  currentTrip = getTripById(id);

  if (!currentTrip) {
    document.getElementById("trip-not-found").classList.remove("hidden");
    return;
  }

  page.classList.remove("hidden");
  document.title = currentTrip.name + " - TripSync";
  document.getElementById("trip-title").textContent = currentTrip.name;
  document.getElementById("trip-dest").textContent = currentTrip.destination;

  const days = countDays(currentTrip.startDate, currentTrip.endDate);
  document.getElementById("trip-dates").textContent = formatDate(currentTrip.startDate) + " - " + formatDate(currentTrip.endDate) + " (" + days + (days === 1 ? " day)" : " days)");

  showMembers();
  setupUserSelect(currentTrip.members, function () {
    // after switching user, redraw the parts that depend on who you are
    showMembers();
    showPlaces();
    fillExpenseForm();
  });
  setupTabs();

  setupPlaceForm();
  showPlaces();
  setupPlanForm();
  setupExpenseForm();
  showExpenses();
}

function showMembers() {
  const list = document.getElementById("member-list");
  list.innerHTML = "";
  const userName = getCurrentUser();

  currentTrip.members.forEach(function (member) {
    const li = document.createElement("li");
    li.className = "member";
    li.textContent = member;
    if (member === userName) {
      li.classList.add("me");
      li.textContent = member + " (you)";
    }
    list.appendChild(li);
  });
}

function setupTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      showTab(btn.dataset.tab);
    });
  });
}

// shows one tab panel and hides the rest
function showTab(name) {
  const buttons = document.querySelectorAll(".tab-btn");
  buttons.forEach(function (btn) {
    if (btn.dataset.tab === name) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  const panels = document.querySelectorAll(".tab-panel");
  panels.forEach(function (panel) {
    if (panel.id === "tab-" + name) {
      panel.classList.remove("hidden");
    } else {
      panel.classList.add("hidden");
    }
  });

  // the map has to be drawn while its tab is visible, or it comes out the wrong size
  if (name === "map") {
    showMap();
  }
  // places may have been added since last time, so redraw the plan
  if (name === "itinerary") {
    showItinerary();
  }
}

const demoBtn = document.getElementById("demo-btn");
if (demoBtn) {
  demoBtn.addEventListener("click", loadDemoTrip);
}

setupTripForm();
showTrips();
setupTripPage();
