const rates = {
  1: { price: 400 },
  2: { price: 550 },
  3: { price: 700 },
};

console.table(rates);

function calculatePass() {
  const zone = Number(document.getElementById("zone").value);
  const days = Number(document.getElementById("days").value);
  const student = document.getElementById("student").checked;

  console.log("Zone:", zone);
  console.log("Travel Days:", days);
  console.log("Student:", student);

  const result = document.getElementById("result");

  if (zone !== 1 && zone !== 2 && zone !== 3) {
    console.error("Invalid zone");
    result.textContent = "Invalid zone";
    return;
  }

  if (days < 10) {
    console.warn("Daily tickets may be cheaper");
  }

  const rate = rates[zone].price;

  const discount = student ? rate * 0.25 : 0;

  const finalPrice = rate - discount;

  console.log("Monthly Rate:", rate);
  console.log("Discount:", discount);
  console.log("Final Price:", finalPrice);

  result.textContent = `Bus Pass Price: ₹${finalPrice.toFixed(2)}`;
}

document
  .getElementById("calculateBtn")
  .addEventListener("click", calculatePass);
