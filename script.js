let cart = [];
let currentProduct = {};

function showSection(id) {
document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
document.getElementById(id).classList.add('active');
}

function openProduct(name, price, desc, img) {
currentProduct = { name, price };
document.getElementById('modalTitle').innerText = name;
document.getElementById('modalDesc').innerText = desc;
document.getElementById('modalPrice').innerText = `$${price}`;
document.getElementById('modalImg').src = img;

const q = document.getElementById('quantitySelect');
q.innerHTML = '';
for (let i=1;i<=20;i++) q.innerHTML += `<option>${i}</option>`;

document.getElementById('modal').style.display = 'block';
}

function closeProduct() {
document.getElementById('modal').style.display = 'none';
}

function addToCart() {
const qty = Number(document.getElementById('quantitySelect').value);
cart.push({...currentProduct, qty});
updateCart();
closeProduct();
}

function updateCart() {
let total = 0;
const list = document.getElementById('cartItems');
list.innerHTML = '';

cart.forEach((item,i)=>{
const t = item.price * item.qty;
total += t;
list.innerHTML += `<li>${item.name} x${item.qty} — $${t}
<button onclick="removeItem(${i})">Remove</button></li>`;
});

document.getElementById('cartTotal').innerText = `Total: $${total}`;
}

function removeItem(i) {
cart.splice(i,1);
updateCart();
}