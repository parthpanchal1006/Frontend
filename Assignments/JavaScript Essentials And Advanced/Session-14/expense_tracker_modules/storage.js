export function loadExpenses() {
  const data = localStorage.getItem("expenseTrackerData");

  return data ? JSON.parse(data) : [];
}

export function saveExpenses(expenses) {
  localStorage.setItem("expenseTrackerData", JSON.stringify(expenses));
}
