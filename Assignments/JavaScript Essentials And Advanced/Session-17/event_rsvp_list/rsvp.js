const guestForm = document.getElementById("guestForm");
const guestName = document.getElementById("guestName");
const seats = document.getElementById("seats");
const guestList = document.getElementById("guestList");
const counts = document.getElementById("counts");
const eventLog = document.getElementById("eventLog");
const clearLog = document.getElementById("clearLog");

function updateCounts() {
  const going = guestList.querySelectorAll('[data-status="Going"]').length;

  const maybe = guestList.querySelectorAll('[data-status="Maybe"]').length;

  counts.textContent = `Going: ${going} | Maybe: ${maybe}`;
}

guestForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = guestName.value.trim();
  const seatCount = seats.value;

  if (name === "") {
    return;
  }

  const li = document.createElement("li");

  li.innerHTML = `
        ${name} - ${seatCount} seat(s)

        <button class="status-btn" data-status="Maybe">
            Maybe
        </button>

        <button class="remove-btn">X</button>
    `;

  guestList.appendChild(li);

  updateCounts();

  guestForm.reset();
});

document.body.addEventListener(
  "click",
  function (event) {
    const log = document.createElement("p");

    log.textContent = "capture: body";

    eventLog.appendChild(log);
  },
  true,
);

guestList.addEventListener("click", function (event) {
  const log = document.createElement("p");

  log.textContent = "bubble: list";

  eventLog.appendChild(log);

  if (event.target.classList.contains("remove-btn")) {
    event.target.closest("li").remove();

    updateCounts();
  }

  if (event.target.classList.contains("status-btn")) {
    const button = event.target;

    if (button.dataset.status === "Maybe") {
      button.dataset.status = "Going";
      button.textContent = "Going";
    } else {
      button.dataset.status = "Maybe";
      button.textContent = "Maybe";
    }

    updateCounts();
  }
});

clearLog.addEventListener("click", function () {
  eventLog.innerHTML = "";
});
