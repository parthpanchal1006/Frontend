const parkedVehicles = [];
let attempts = 0;

const vehicleNo = document.getElementById("vehicleNo");
const parkBtn = document.getElementById("parkBtn");
const msg = document.getElementById("msg");
const attemptsSpan = document.getElementById("attempts");
const vehicleList = document.getElementById("vehicleList");

function validateVehicleNo(no) {
  if (no.length !== 10 || !no.startsWith("GJ")) {
    throw new Error("Invalid vehicle number");
  }
}

function parkVehicle(no) {
  validateVehicleNo(no);

  if (parkedVehicles.includes(no)) {
    const err = new Error("Vehicle already parked");
    err.name = "DuplicateError";
    throw err;
  }

  if (parkedVehicles.length === 5) {
    const err = new Error("Parking full");
    err.name = "ParkingFullError";
    throw err;
  }

  parkedVehicles.push(no);

  msg.textContent = "Vehicle parked successfully!";
  msg.style.color = "green";

  displayVehicles();
}

function displayVehicles() {
  vehicleList.innerHTML = "";

  parkedVehicles.forEach(function (no) {
    const li = document.createElement("li");
    li.textContent = no;
    vehicleList.appendChild(li);
  });
}

parkBtn.addEventListener("click", function () {
  const no = vehicleNo.value.trim();

  try {
    parkVehicle(no);
  } catch (error) {
    if (error.name === "ParkingFullError") {
      msg.textContent = "Parking full! No slots available.";
    } else if (error.name === "DuplicateError") {
      msg.textContent = "This vehicle is already parked.";
    } else {
      msg.textContent = error.message;
    }

    msg.style.color = "red";
  } finally {
    vehicleNo.value = "";
    vehicleNo.focus();

    attempts++;
    attemptsSpan.textContent = attempts;
  }
});
