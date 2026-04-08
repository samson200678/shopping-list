const input = document.getElementById("inputbtn");
const clearBtn = document.getElementById("clear");
const priceInput = document.getElementById("priceinpt");
const add = document.getElementById("addbtn");
const list = document.getElementById("list");
const totalDisplay = document.getElementById("total");

let items = JSON.parse(localStorage.getItem("items")) || [];

function saveToStorage() {
  localStorage.setItem("items", JSON.stringify(items));
}

function updateTotal() {
  let total = items
    .filter(item => item.purchased)
    .reduce((sum, item) => sum + Number(item.price), 0);

  totalDisplay.textContent = total;
}

function renderList() {
  list.innerHTML = "";

  items.forEach((item, index) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = `${item.name} - $${item.price}`;
    if (item.purchased) span.classList.add("purchased");

    const markBtn = document.createElement("button");
    markBtn.textContent = "Mark Purchased";
    markBtn.onclick = () => {
      items[index].purchased = !items[index].purchased;
      saveToStorage();
      renderList();
    };

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = () => {
      const newName = prompt("Edit item name:", item.name);
      const newPrice = prompt("Edit price:", item.price);

      if (newName && newPrice) {
        items[index].name = newName;
        items[index].price = newPrice;
        saveToStorage();
        renderList();
      }
    };

    li.appendChild(span);
    li.appendChild(markBtn);
    li.appendChild(editBtn);

    list.appendChild(li);
  });

  updateTotal();
}


add.addEventListener("click", () => {
  const name = input.value.trim();
  const price = priceInput.value.trim();

  if (name === "" || price === "") return;

  items.push({
    name,
    price,
    purchased: false
  });

  saveToStorage();
  renderList();

  input.value = "";
  priceInput.value = "";
});

clearBtn.addEventListener("click", () => {
  items = [];
  saveToStorage();
  renderList();
});

