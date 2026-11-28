// itinerary.js - the Itinerary tab (Day 1, Day 2... and which places go on each day)
// a place is "planned" when place.day is a number, and not planned when it is null

// runs every time the Itinerary tab is opened
function showItinerary() {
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
