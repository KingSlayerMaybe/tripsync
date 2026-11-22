// utils.js - small helpers used on more than one page

// simple unique id like "id_1732270000000_482"
function makeId() {
  const random = Math.floor(Math.random() * 1000);
  return "id_" + Date.now() + "_" + random;
}
