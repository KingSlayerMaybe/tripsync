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

function dateString(date) {
  let month = String(date.getMonth() + 1);
  let day = String(date.getDate());
  if (month.length === 1) {
    month = "0" + month;
  }
  if (day.length === 1) {
    day = "0" + day;
  }
  return date.getFullYear() + "-" + month + "-" + day;
}

function todayString() {
  return dateString(new Date());
}

// paise to "Rs 1,234.50"
function formatMoney(paise) {
  const rupees = Math.floor(paise / 100);
  const rest = paise % 100;
  let restText = String(rest);
  if (rest < 10) {
    restText = "0" + rest;
  }
  // indian style commas
  return "Rs " + rupees.toLocaleString("en-IN") + "." + restText;
}

// eg "Sun, 20 Dec"
function dayLabel(startDate, n) {
  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const date = new Date(startDate + "T00:00:00");
  // setDate handles going into the next month
  date.setDate(date.getDate() + n - 1);
  return weekdays[date.getDay()] + ", " + date.getDate() + " " + months[date.getMonth()];
}

function countDays(startDate, endDate) {
  // T00:00:00 so it uses local time
  const start = new Date(startDate + "T00:00:00");
  const end = new Date(endDate + "T00:00:00");
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.round((end - start) / oneDay) + 1;
}
