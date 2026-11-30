// money is stored in paise (whole numbers) so totals dont get decimal errors

function setupExpenseForm() {
  fillExpenseForm();
  const form = document.getElementById("expense-form");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const errorMsg = document.getElementById("expense-error");
    const title = document.getElementById("expense-title").value.trim();
    const amountText = document.getElementById("expense-amount").value;
    const date = document.getElementById("expense-date").value;
    const paidBy = document.getElementById("expense-paid-by").value;

    const splitAmong = [];
    const boxes = document.querySelectorAll("#split-list input");
    boxes.forEach(function (box) {
      if (box.checked) {
        splitAmong.push(box.value);
      }
    });

    if (title === "") {
      errorMsg.textContent = "Please say what the expense was for.";
      return;
    }
    // round because 19.99 * 100 gives 1998.9999...
    const amountPaise = Math.round(Number(amountText) * 100);
    if (amountText === "" || amountPaise <= 0) {
      errorMsg.textContent = "Please enter an amount more than 0.";
      return;
    }
    if (amountPaise > 100000000) {
      errorMsg.textContent = "That amount is too big. The limit is Rs 10,00,000.";
      return;
    }
    if (date === "") {
      errorMsg.textContent = "Please pick a date.";
      return;
    }
    if (splitAmong.length === 0) {
      errorMsg.textContent = "Tick at least one person to split it with.";
      return;
    }

    const expense = {
      id: makeId(),
      title: title,
      amountPaise: amountPaise,
      paidBy: paidBy,
      splitAmong: splitAmong,
      date: date
    };
    currentTrip.expenses.push(expense);
    saveTrip(currentTrip);

    document.getElementById("expense-title").value = "";
    document.getElementById("expense-amount").value = "";
    errorMsg.textContent = "";
    fillExpenseForm();
    showExpenses();
  });
}

function fillExpenseForm() {
  const paidBy = document.getElementById("expense-paid-by");
  paidBy.innerHTML = "";
  currentTrip.members.forEach(function (member) {
    const option = document.createElement("option");
    option.value = member;
    option.textContent = member;
    paidBy.appendChild(option);
  });
  if (currentTrip.members.includes(getCurrentUser())) {
    paidBy.value = getCurrentUser();
  }

  const splitList = document.getElementById("split-list");
  splitList.innerHTML = "";
  currentTrip.members.forEach(function (member, i) {
    const label = document.createElement("label");
    label.className = "split-item";

    const box = document.createElement("input");
    box.type = "checkbox";
    box.value = member;
    box.checked = true;
    box.id = "split-" + i;

    const name = document.createElement("span");
    name.textContent = member;

    label.appendChild(box);
    label.appendChild(name);
    splitList.appendChild(label);
  });

  document.getElementById("expense-date").value = todayString();
}

// split evenly, extra paise go to the first people. 100 rs / 3 = 33.34, 33.33, 33.33
function getShares(expense) {
  const count = expense.splitAmong.length;
  const each = Math.floor(expense.amountPaise / count);
  let leftover = expense.amountPaise - each * count;

  const shares = {};
  expense.splitAmong.forEach(function (name) {
    if (leftover > 0) {
      shares[name] = each + 1;
      leftover = leftover - 1;
    } else {
      shares[name] = each;
    }
  });
  return shares;
}

function getBalances() {
  const balances = {};
  currentTrip.members.forEach(function (member) {
    balances[member] = { paid: 0, share: 0 };
  });

  currentTrip.expenses.forEach(function (expense) {
    balances[expense.paidBy].paid += expense.amountPaise;

    const shares = getShares(expense);
    for (const name in shares) {
      balances[name].share += shares[name];
    }
  });
  return balances;
}

function showBalances() {
  const list = document.getElementById("balance-list");
  list.innerHTML = "";
  const balances = getBalances();

  currentTrip.members.forEach(function (member) {
    const paid = balances[member].paid;
    const share = balances[member].share;
    const balance = paid - share;

    const row = document.createElement("div");
    row.className = "balance-card";

    const name = document.createElement("strong");
    name.textContent = member;

    const detail = document.createElement("span");
    detail.className = "balance-detail";
    detail.textContent = "paid " + formatMoney(paid) + ", share " + formatMoney(share);

    // positive = gets money back, negative = owes
    const result = document.createElement("span");
    if (balance > 0) {
      result.className = "balance-result gets-back";
      result.textContent = "gets back " + formatMoney(balance);
    } else if (balance < 0) {
      result.className = "balance-result owes";
      result.textContent = "owes " + formatMoney(-balance);
    } else {
      result.className = "balance-result";
      result.textContent = "all settled";
    }

    row.appendChild(name);
    row.appendChild(detail);
    row.appendChild(result);
    list.appendChild(row);
  });
}

function showExpenses() {
  showBalances();

  const list = document.getElementById("expense-list");
  list.innerHTML = "";

  let total = 0;
  currentTrip.expenses.forEach(function (expense) {
    total = total + expense.amountPaise;
  });
  document.getElementById("expense-total").textContent = "(total " + formatMoney(total) + ")";

  if (currentTrip.expenses.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No expenses added yet.";
    list.appendChild(empty);
    return;
  }

  const newestFirst = currentTrip.expenses.slice().reverse();
  newestFirst.forEach(function (expense) {
    list.appendChild(makeExpenseCard(expense));
  });
}

function makeExpenseCard(expense) {
  const card = document.createElement("div");
  card.className = "expense-card";

  const info = document.createElement("div");
  info.className = "expense-info";

  const title = document.createElement("h4");
  title.textContent = expense.title;
  info.appendChild(title);

  const details = document.createElement("p");
  details.className = "place-by";
  details.textContent = formatDate(expense.date) + " - paid by " + expense.paidBy + ", split among " + expense.splitAmong.join(", ");
  info.appendChild(details);

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "link-btn";
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", function () {
    deleteExpense(expense);
  });
  info.appendChild(deleteBtn);

  const amount = document.createElement("div");
  amount.className = "expense-amount";
  amount.textContent = formatMoney(expense.amountPaise);

  card.appendChild(info);
  card.appendChild(amount);
  return card;
}

function deleteExpense(expense) {
  const sure = confirm("Delete \"" + expense.title + "\"?");
  if (!sure) {
    return;
  }
  currentTrip.expenses = currentTrip.expenses.filter(function (e) {
    return e.id !== expense.id;
  });
  saveTrip(currentTrip);
  showExpenses();
}
