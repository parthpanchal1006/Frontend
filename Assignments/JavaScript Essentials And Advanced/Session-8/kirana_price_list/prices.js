let items = [
  {
    name: "Toor Dal",
    unit: "1 kg",
    price: 165,
    stock: {
      shelf: 3,
      godown: 50,
    },
  },
  {
    name: "Rice",
    unit: "1 kg",
    price: 60,
    stock: {
      shelf: 2,
      godown: 100,
    },
  },
  {
    name: "Wheat Flour",
    unit: "1 kg",
    price: 45,
    stock: {
      shelf: 25,
      godown: 80,
    },
  },
  {
    name: "Sugar",
    unit: "1 kg",
    price: 45,
    stock: {
      shelf: 15,
      godown: 60,
    },
  },
  {
    name: "Cooking Oil",
    unit: "1 litre",
    price: 150,
    stock: {
      shelf: 20,
      godown: 40,
    },
  },
  {
    name: "Salt",
    unit: "1 kg",
    price: 25,
    stock: {
      shelf: 35,
      godown: 70,
    },
  },
];

let priceList = document.getElementById("priceList");
let message = document.getElementById("message");

function displayItems() {
  priceList.innerHTML = "";

  if (items.length === 0) {
    priceList.innerHTML = "<h2>No items left</h2>";
    return;
  }

  for (let item of items) {
    let card = document.createElement("div");

    card.className = "card";

    card.innerHTML = `
            <h2>${item.name}</h2>
            <p>Unit: ${item.unit}</p>
            <p class="price">₹${item.price}</p>
            <p>Shelf Stock: ${item.stock.shelf}</p>
            <p>Godown Stock: ${item.stock.godown}</p>

            ${
              item.stock.shelf < 5
                ? '<span class="low-stock">Low stock</span>'
                : ""
            }
        `;

    priceList.appendChild(card);
  }
}

function addItem() {
  items.push({
    name: "Sunflower Oil",
    unit: "1 L",
    price: 155,
    stock: {
      shelf: 10,
      godown: 30,
    },
  });

  message.innerHTML = "";
  displayItems();
}

function removeLast() {
  items.pop();

  message.innerHTML = "";
  displayItems();
}

function deleteItem() {
  let removeName = document.getElementById("removeName").value.trim();

  let index = -1;

  for (let i = 0; i < items.length; i++) {
    if (items[i].name.toLowerCase() === removeName.toLowerCase()) {
      index = i;
      break;
    }
  }

  if (index !== -1) {
    items.splice(index, 1);
    message.innerHTML = "Item deleted successfully";
  } else {
    message.innerHTML = "Item not found";
  }

  displayItems();
}

function updateStock() {
  let updateName = document.getElementById("updateName").value.trim();

  let newShelf = document.getElementById("newShelf").value;

  let found = false;

  if (newShelf === "" || Number(newShelf) < 0) {
    message.innerHTML = "Enter a valid shelf quantity";
    return;
  }

  for (let item of items) {
    if (item.name.toLowerCase() === updateName.toLowerCase()) {
      item.stock.shelf = Number(newShelf);

      found = true;
      break;
    }
  }

  if (found) {
    message.innerHTML = "Stock updated successfully";
  } else {
    message.innerHTML = "Item not found";
  }

  displayItems();
}
displayItems();
