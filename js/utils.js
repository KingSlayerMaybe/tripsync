// utils.js - small helpers used on more than one page

// simple unique id like "id_1732270000000_482"
function makeId() {
  const random = Math.floor(Math.random() * 1000);
  return "id_" + Date.now() + "_" + random;
}

// "2026-12-05" -> "5 Dec 2026"
function formatDate(dateStr) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const parts = dateStr.split("-");
  const day = Number(parts[2]);
  const month = months[Number(parts[1]) - 1];
  return day + " " + month + " " + parts[0];
}

// number of days in a trip, counting both the start and end day
function countDays(startDate, endDate) {
  // adding T00:00:00 keeps it in local time so we don't get off-by-one errors
  const start = new Date(startDate + "T00:00:00");
  const end = new Date(endDate + "T00:00:00");
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.round((end - start) / oneDay) + 1;
}
