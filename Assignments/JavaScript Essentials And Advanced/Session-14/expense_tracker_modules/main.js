import { formatRupees, sumAmounts } from "./utils.js";
import categories, { CATEGORY_COLORS } from "./categories.js";
import { loadExpenses, saveExpenses } from "./storage.js";
import { checkBudget } from "./budget.js";

const categorySelect = document.getElementById("category");
const expenseForm = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");
const totalElement = document.getElementById("total");
const budgetElement = document.getElementById("budget");

categories.forEach(function (category) {
  const option = document.createElement("option");

  option.value = category;
  option.textContent = category;
  option.style.color = CATEGORY_COLORS[category];

  categorySelect.appendChild(option);
});

const sampleExpenses = [
  { title: "Tea", amount: 40, category: "Food" },
  { title: "Bus", amount: 150, category: "Travel" },
  { title: "Recharge", amount: 300, category: "Recharge" },
  { title: "Electricity", amount: 500, category: "Other" },
  { title: "Shopping", amount: 1000, category: "Other" },
  { title: "Rent", amount: 5000, category: "Rent" },
];

let expenses = loadExpenses();

if (expenses.length === 0) {
  expenses = sampleExpenses;
  saveExpenses(expenses);
}

function displayExpenses() {
  expenseList.innerHTML = "";

  expenses.forEach(function (expense) {
    const li = document.createElement("li");

    li.textContent =
      expense.title +
      " - " +
      formatRupees(expense.amount) +
      " - " +
      expense.category;

    li.style.color = CATEGORY_COLORS[expense.category];

    expenseList.appendChild(li);
  });

  const amounts = expenses.map(function (expense) {
    return expense.amount;
  });

  const total = sumAmounts(amounts);

  totalElement.textContent = "Total: " + formatRupees(total);

  const budgetMessage = checkBudget(total, 10000);

  budgetElement.textContent = budgetMessage;

  if (total <= 10000) {
    budgetElement.style.color = "green";
  } else {
    budgetElement.style.color = "red";
  }
}

expenseForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = document.getElementById("title").value;
  const amount = Number(document.getElementById("amount").value);
  const category = categorySelect.value;

  const newExpense = {
    title: title,
    amount: amount,
    category: category,
  };

  expenses.push(newExpense);

  saveExpenses(expenses);

  displayExpenses();

  expenseForm.reset();
});

displayExpenses();
