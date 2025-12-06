let products = JSON.parse(localStorage.getItem("products")) || [
  { id: 1, name: "Xe Điện VinFast Evo", price: 20000000, img: "https://i.imgur.com/K3sZ3zO.jpg" },
  { id: 2, name: "Xe Điện Dibao Pansy", price: 17000000, img: "https://i.imgur.com/6FjIxJx.jpg" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];

// Hiển thị sản phẩm
if (document.getElementById("productList")) {
  let html = "";
  products.forEach(p => {
    html += `
      <div class="product">
        <img src="${p.img}">
        <h3>${p.name}</h3>
        <p>${p.price.toLocaleString()}đ</p>
        <button onclick="addToCart(${p.id})">Thêm vào giỏ</button>
      </div>
    `;
  });
  document.getElementById("productList").innerHTML = html;
}

function addToCart(id) {
  let product = products.find(p => p.id === id);
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Đã thêm vào giỏ!");
}

// Giỏ hàng
if (document.getElementById("cartList")) {
  let html = "";
  cart.forEach((c, index) => {
    html += `
      <div class="product">
        <img src="${c.img}">
        <h3>${c.name}</h3>
        <p>${c.price.toLocaleString()}đ</p>
        <button onclick="removeCart(${index})">Xóa</button>
      </div>
    `;
  });
  document.getElementById("cartList").innerHTML = html;
}

function removeCart(i) {
  cart.splice(i, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}

function checkout() {
  if (cart.length === 0) return alert("Giỏ hàng trống!");

  orders.push({
    id: Date.now(),
    items: cart,
    time: new Date().toLocaleString()
  });

  localStorage.setItem("orders", JSON.stringify(orders));
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Thanh toán thành công!");
  location.href = "index.html";
}

// Admin thêm sản phẩm
function addProduct() {
  let name = document.getElementById("name").value;
  let price = Number(document.getElementById("price").value);
  let img = document.getElementById("img").value;

  let newProduct = {
    id: Date.now(),
    name,
    price,
    img
  };

  products.push(newProduct);
  localStorage.setItem("products", JSON.stringify(products));
  location.reload();
}

// Admin sản phẩm
if (document.getElementById("adminProductList")) {
  let html = "";
  products.forEach(p => {
    html += `
      <div class="product">
        <img src="${p.img}">
        <h3>${p.name}</h3>
        <p>${p.price.toLocaleString()}đ</p>
      </div>
    `;
  });
  document.getElementById("adminProductList").innerHTML = html;
}

// Admin đơn hàng
if (document.getElementById("orderList")) {
  let html = "";
  orders.forEach(o => {
    html += `
      <div class="product">
        <h3>Đơn #${o.id}</h3>
        <p>Thời gian: ${o.time}</p>
        <p>Số sản phẩm: ${o.items.length}</p>
      </div>
    `;
  });
  document.getElementById("orderList").innerHTML = html;
}
