export function checkBudget(total, limit) {
  if (total <= limit) {
    return "Within budget";
  }

  const difference = total - limit;

  return "Over budget by ₹" + difference;
}
