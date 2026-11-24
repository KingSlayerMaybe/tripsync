// user.js - the simple "login" (just a name) and the user part of the navbar

function showNavUser() {
  const box = document.getElementById("nav-user");
  if (!box) {
    return;
  }
  box.innerHTML = "";

  const userName = getCurrentUser();

  if (!userName) {
    const link = document.createElement("a");
    link.href = "index.html#login";
    link.className = "btn btn-small";
    link.textContent = "Log in";
    box.appendChild(link);
    return;
  }

  const hello = document.createElement("span");
  hello.textContent = "Hi, ";
  const nameSpan = document.createElement("span");
  nameSpan.className = "user-name";
  nameSpan.textContent = userName;
  hello.appendChild(nameSpan);

  const logoutBtn = document.createElement("button");
  logoutBtn.className = "btn btn-outline btn-small";
  logoutBtn.textContent = "Log out";
  logoutBtn.addEventListener("click", function () {
    clearCurrentUser();
    window.location.href = "index.html";
  });

  box.appendChild(hello);
  box.appendChild(logoutBtn);
}

// only runs on the home page, where the login form is
function setupLoginForm() {
  const form = document.getElementById("login-form");
  if (!form) {
    return;
  }

  const welcomeBox = document.getElementById("welcome-box");
  const input = document.getElementById("name-input");
  const errorMsg = document.getElementById("login-error");

  function showRightBox() {
    const userName = getCurrentUser();
    if (userName) {
      form.classList.add("hidden");
      welcomeBox.classList.remove("hidden");
      document.getElementById("welcome-name").textContent = userName;
    } else {
      form.classList.remove("hidden");
      welcomeBox.classList.add("hidden");
    }
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = input.value.trim();

    if (name === "") {
      errorMsg.textContent = "Please enter your name.";
      return;
    }
    if (name.length < 2) {
      errorMsg.textContent = "Name should be at least 2 letters.";
      return;
    }

    errorMsg.textContent = "";
    setCurrentUser(name);
    input.value = "";
    showRightBox();
    showNavUser();
  });

  document.getElementById("change-user-btn").addEventListener("click", function () {
    clearCurrentUser();
    showRightBox();
    showNavUser();
    input.focus();
  });

  showRightBox();
}

// the "You are" dropdown on trip.html, so one person can demo as different friends.
// afterChange is a function to run after switching, so the page can redraw itself
function setupUserSelect(members, afterChange) {
  const select = document.getElementById("user-select");
  if (!select) {
    return;
  }
  select.innerHTML = "";

  const userName = getCurrentUser();

  // if you aren't one of the members yet, ask you to pick a name
  if (!members.includes(userName)) {
    const pick = document.createElement("option");
    pick.value = "";
    pick.textContent = "Pick your name";
    select.appendChild(pick);
  }

  members.forEach(function (member) {
    const option = document.createElement("option");
    option.value = member;
    option.textContent = member;
    select.appendChild(option);
  });

  if (members.includes(userName)) {
    select.value = userName;
  } else {
    select.value = "";
  }

  select.onchange = function () {
    if (select.value === "") {
      return;
    }
    setCurrentUser(select.value);
    showNavUser();
    // rebuild the dropdown so the "Pick your name" option goes away
    setupUserSelect(members, afterChange);
    afterChange();
  };
}

showNavUser();
setupLoginForm();
