const defaultItems = [
  { name: "Rice", unit: "1 kg", price: 60, stock: { shelf: 10, godown: 20 } },
  { name: "Wheat", unit: "1 kg", price: 40, stock: { shelf: 8, godown: 15 } },
  {
    name: "Toor Dal",
    unit: "1 kg",
    price: 165,
    stock: { shelf: 6, godown: 10 },
  },
  { name: "Oil", unit: "1 litre", price: 150, stock: { shelf: 4, godown: 10 } },
  { name: "Salt", unit: "1 kg", price: 25, stock: { shelf: 3, godown: 10 } },
  { name: "Tea", unit: "250 g", price: 80, stock: { shelf: 7, godown: 12 } },
];

let items = [...defaultItems];

const buildCard = ({ name, unit, price, stock }) => {
  const lowStockTag =
    stock.shelf < 5 ? `<span class="low-stock">Low stock</span>` : "";

  return `
        <div class="card">
            <h3>${name}</h3>
            <p>Unit: ${unit}</p>
            <p>Price: ₹${price}</p>
            <p>Shelf Stock: ${stock.shelf}</p>
            <p>Godown Stock: ${stock.godown}</p>
            ${lowStockTag}
        </div>
    `;
};

const renderItems = () => {
  const cards = document.getElementById("cards");
  const jsonView = document.getElementById("jsonView");

  cards.innerHTML = items.map(buildCard).join("");

  jsonView.textContent = JSON.stringify(items, null, 2);
};

const addItem = (name, price, unit = "1 kg", shelf = 10) => {
  const newItem = {
    name,
    unit,
    price,
    stock: {
      shelf,
      godown: 0,
    },
  };

  items = [...items, newItem];

  renderItems();
};

addItem("Sugar", 48);
addItem("Atta", 420, "5 kg", 3);

const updatePrice = (itemName, newPrice) => {
  const updatedItems = [];

  for (const item of items) {
    if (item.name === itemName) {
      updatedItems.push({
        ...item,
        price: newPrice,
      });
    } else {
      updatedItems.push(item);
    }
  }

  items = updatedItems;

  renderItems();
};

updatePrice("Toor Dal", 170);

console.log("Default Toor Dal Price:", defaultItems[2].price);

const basketTotal = (...prices) =>
  prices.reduce((total, price) => total + price, 0);

const firstThreePrices = items.slice(0, 3).map((item) => item.price);

const total = basketTotal(...firstThreePrices);

console.log(`Basket total: ₹${total}`);

renderItems();
