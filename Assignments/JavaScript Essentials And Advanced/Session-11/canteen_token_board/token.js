const status = document.getElementById("status");
const button = document.getElementById("orderButton");

status.textContent = "Preparing your Masala Dosa...";

console.log("Order placed");

setTimeout(function () {
  status.textContent = "Token 42: Masala Dosa is ready";
}, 2000);

function prepareStage(stageName, callback) {
  setTimeout(function () {
    status.textContent = stageName;
    callback();
  }, 1000);
}

function callbackOrder() {
  prepareStage("Cooking", function () {
    prepareStage("Packing", function () {
      prepareStage("Ready", function () {
        console.log("Callback order completed");
      });
    });
  });
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function promiseOrder() {
  wait(1000)
    .then(function () {
      status.textContent = "Cooking";
      return wait(1000);
    })
    .then(function () {
      status.textContent = "Packing";
      return wait(1000);
    })
    .then(function () {
      status.textContent = "Ready";
    });
}

let tokenNumber = 42;

async function runOrder() {
  button.disabled = true;

  tokenNumber++;

  status.textContent = `Token ${tokenNumber}: Cooking Masala Dosa...`;

  await wait(1000);

  status.textContent = `Token ${tokenNumber}: Packing Masala Dosa...`;

  await wait(1000);

  status.textContent = `Token ${tokenNumber}: Ready`;

  button.disabled = false;
}
