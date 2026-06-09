 const garments = [
  { name: "T-Shirt", price: 10, discount: 5 },
  { name: "Jeans", price: 25, discount: 10 },
  { name: "Kurtis", price: 18, discount: 8 },
  { name: "Jackets", price: 30, discount: 15 }
];

let orders = JSON.parse(localStorage.getItem("orders")) || [];

const productSelect = document.getElementById("productSelect");
const garmentTableBody = document.getElementById("garmentTableBody");
const orderForm = document.getElementById("orderForm");
const ordersList = document.getElementById("ordersList");
const totalSalesEl = document.getElementById("totalSales");

// Populate product dropdown and garment table
function init() {
  garments.forEach(g => {
    const opt = document.createElement("option");
    opt.value = g.name;
    opt.textContent = `${g.name} ($${g.price}, ${g.discount}% off)`;
    productSelect.appendChild(opt);

    const row = document.createElement("tr");
    const discounted = g.price - (g.price * g.discount / 100);
    row.innerHTML = `
      <td>${g.name}</td>
      <td>$${g.price.toFixed(2)}</td>
      <td>${g.discount}%</td>
      <td>$${discounted.toFixed(2)}</td>
    `;
    garmentTableBody.appendChild(row);
  });

  renderOrders();
}

orderForm.addEventListener("submit", e => {
  e.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  const product = productSelect.value;
  const quantity = parseInt(document.getElementById("quantity").value);

  const garment = garments.find(g => g.name === product);
  const unitPrice = garment.price;
  const discount = garment.discount;
  const finalPrice = unitPrice - (unitPrice * discount / 100);
  const total = finalPrice * quantity;

  const newOrder = {
    name,
    phone,
    address,
    product,
    quantity,
    unitPrice,
    discount,
    total,
    date: new Date().toLocaleString()
  };

  orders.push(newOrder);
  localStorage.setItem("orders", JSON.stringify(orders));
  renderOrders();
  orderForm.reset();
});

function renderOrders() {
  ordersList.innerHTML = "";
  let grandTotal = 0;

  orders.forEach((o, index) => {
    const box = document.createElement("div");
    box.className = "order-box";
    box.innerHTML = `
      <strong>${o.name}</strong> (${o.phone})<br>
      Address: ${o.address}<br>
      Product: ${o.product}<br>
      Quantity: ${o.quantity}<br>
      Unit Price: $${o.unitPrice} <br>
      Discount: ${o.discount}% <br>
      <strong>Total: $${o.total.toFixed(2)}</strong><br>
      Date: ${o.date}<br>
    `;
    ordersList.appendChild(box);
    grandTotal += o.total;
  });

  totalSalesEl.textContent = grandTotal.toFixed(2);
}

window.onload = init;
