// only this file uses localStorage

const USER_KEY = "tripsync_user";
const TRIPS_KEY = "tripsync_trips";

function getCurrentUser() {
  return localStorage.getItem(USER_KEY);
}

function setCurrentUser(name) {
  localStorage.setItem(USER_KEY, name);
}

function clearCurrentUser() {
  localStorage.removeItem(USER_KEY);
}

function getTrips() {
  const data = localStorage.getItem(TRIPS_KEY);
  if (!data) {
    return [];
  }
  // in case the data is broken
  try {
    return JSON.parse(data);
  } catch (e) {
    return [];
  }
}

function saveTrips(trips) {
  localStorage.setItem(TRIPS_KEY, JSON.stringify(trips));
}

function getTripById(id) {
  const trips = getTrips();
  const trip = trips.find(function (t) {
    return t.id === id;
  });
  return trip || null;
}

// add new or replace old
function saveTrip(trip) {
  const trips = getTrips();
  const index = trips.findIndex(function (t) {
    return t.id === trip.id;
  });

  if (index === -1) {
    trips.push(trip);
  } else {
    trips[index] = trip;
  }
  saveTrips(trips);
}

function deleteTrip(id) {
  const trips = getTrips();
  const remaining = trips.filter(function (t) {
    return t.id !== id;
  });
  saveTrips(remaining);
}
