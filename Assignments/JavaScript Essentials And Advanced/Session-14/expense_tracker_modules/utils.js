export function formatRupees(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

export function sumAmounts(amounts) {
  return amounts.reduce((total, amount) => total + amount, 0);
}
