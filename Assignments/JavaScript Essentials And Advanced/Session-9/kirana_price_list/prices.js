let defaultItems = [
  {
    name: "Rice",
    price: 60,
    stock: { shelf: 10 },
  },
  {
    name: "Sugar",
    price: 45,
    stock: { shelf: 3 },
  },
  {
    name: "Wheat",
    price: 40,
    stock: { shelf: 8 },
  },
  {
    name: "Oil",
    price: 150,
    stock: { shelf: 4 },
  },
  {
    name: "Tea",
    price: 120,
    stock: { shelf: 12 },
  },
  {
    name: "Salt",
    price: 20,
    stock: { shelf: 2 },
  },
];


let savedItems = localStorage.getItem("kiranaItems");

let items;

if (savedItems === null) {
  items = defaultItems;
} else {
  items = JSON.parse(savedItems);
}

function saveItems() {
  localStorage.setItem("kiranaItems", JSON.stringify(items));
}

function displayJSON() {
  document.getElementById("jsonView").textContent = JSON.stringify(
    items,
    null,
    2,
  );
}

function displayItems() {
  const container = document.getElementById("priceList");

  container.innerHTML = "";

  items.forEach((item) => {
    const card = document.createElement("div");

    card.className = "card";

    card.innerHTML = `
      <h2>${item.name}</h2>
      <p class="price">₹${item.price}</p>
      <p>Shelf Stock: ${item.stock.shelf}</p>

      ${item.stock.shelf < 5 ? '<span class="low-stock">Low stock</span>' : ""}
    `;

    container.appendChild(card);
  });

  displayJSON();
}

function addItem() {
  let name = prompt("Enter item name:");
  let price = prompt("Enter item price:");
  let shelf = prompt("Enter shelf quantity:");

  if (
    name === null ||
    price === null ||
    shelf === null ||
    name.trim() === "" ||
    price.trim() === "" ||
    shelf.trim() === ""
  ) {
    alert("Please enter all details.");
    return;
  }

  price = Number(price);
  shelf = Number(shelf);

  if (
    !Number.isFinite(price) ||
    price < 0 ||
    !Number.isInteger(shelf) ||
    shelf < 0
  ) {
    alert("Enter valid price and stock quantity.");
    return;
  }

  const newItem = {
    name: name.trim(),
    price: price,
    stock: { shelf: shelf },
  };

  items.push(newItem);

  saveItems();
  displayItems();

  document.getElementById("message").innerText = "Item added successfully!";
}

function removeLast() {
  if (items.length === 0) {
    alert("No items available.");
    return;
  }

  items.pop();

  saveItems();
  displayItems();

  document.getElementById("message").innerText =
    "Last item removed successfully!";
}
function deleteItem() {
  const name = document.getElementById("removeName").value.trim().toLowerCase();

  if (name === "") {
    alert("Please enter item name.");
    return;
  }

  const index = items.findIndex((item) => item.name.toLowerCase() === name);

  if (index === -1) {
    alert("Item not found!");
    return;
  }

  items.splice(index, 1);

  saveItems();
  displayItems();

  document.getElementById("removeName").value = "";

  document.getElementById("message").innerText = "Item deleted successfully!";
}

function updateStock() {
  const name = document.getElementById("updateName").value.trim().toLowerCase();

  const newShelf = document.getElementById("newShelf").value;

  if (name === "" || newShelf === "") {
    alert("Please enter item name and shelf quantity.");
    return;
  }

  const quantity = Number(newShelf);

  if (!Number.isInteger(quantity) || quantity < 0) {
    alert("Enter valid shelf quantity.");
    return;
  }

  const index = items.findIndex((item) => item.name.toLowerCase() === name);

  if (index === -1) {
    alert("Item not found!");
    return;
  }

  items[index].stock.shelf = quantity;

  saveItems();
  displayItems();

  document.getElementById("updateName").value = "";
  document.getElementById("newShelf").value = "";

  document.getElementById("message").innerText = "Stock updated successfully!";
}

function resetPrices() {
  localStorage.removeItem("kiranaItems");

  items = JSON.parse(JSON.stringify(defaultItems));

  saveItems();

  displayItems();

  document.getElementById("message").innerText =
    "Prices reset to default successfully!";
}
saveItems();
displayItems();
