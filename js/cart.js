// Shelfie - cart (saved in localStorage) and live search
let cart = JSON.parse(localStorage.getItem('shelfieCart') || '[]');

function saveCart() {
  localStorage.setItem('shelfieCart', JSON.stringify(cart));
  updateBadge();
}
function addToCart(id) {
  const item = cart.find(b => b.id === id);
  if (item) item.qty += 1;
  else cart.push({ id, qty: 1 });
  saveCart();
  renderCart();
}
function removeFromCart(id) {
  cart = cart.filter(b => b.id !== id);
  saveCart();
  renderCart();
}
function updateBadge() {
  const n = cart.reduce((s, b) => s + b.qty, 0);
  document.querySelectorAll('.badge').forEach(el => (el.textContent = n));
}
function cardHTML(b) {
  return `<article class="book-card" data-title="${b.title.toLowerCase()} ${b.author.toLowerCase()}" data-cat="${b.cat}">
    <a href="details.html?id=${b.id}">${coverTag(b)}</a>
    <span class="tag">${b.cat}</span>
    <h3>${b.title}</h3><p>${b.author}</p>
    <p class="price">Rs. ${b.price}</p>
    <button class="btn" onclick="addToCart('${b.id}')">Add to cart</button>
  </article>`;
}
function renderCart() {
  const body = document.getElementById('cartBody');
  if (!body) return;
  let total = 0;
  body.innerHTML = cart.map(c => {
    const b = BOOKS.find(x => x.id === c.id);
    total += b.price * c.qty;
    return `<tr><td>${b.title}</td><td>${c.qty}</td><td>Rs. ${b.price * c.qty}</td>
      <td><button class="chip" onclick="removeFromCart('${b.id}')">Remove</button></td></tr>`;
  }).join('') || '<tr><td colspan="4">Your cart is empty.</td></tr>';
  document.getElementById('cartTotal').textContent = 'Total: Rs. ' + total;
}
function filterBooks() {
  const q = (document.getElementById('search')?.value || '').toLowerCase();
  const on = document.querySelector('.chip.on')?.dataset.cat || 'All';
  document.querySelectorAll('.book-card').forEach(c => {
    const okText = c.dataset.title.includes(q);
    const okCat = on === 'All' || c.dataset.cat === on;
    c.hidden = !(okText && okCat);
  });
}
document.addEventListener('DOMContentLoaded', () => {
  updateBadge();
  const grid = document.getElementById('bookGrid');
  if (grid) {
    const limit = Number(grid.dataset.limit || BOOKS.length);
    grid.innerHTML = BOOKS.slice(0, limit).map(cardHTML).join('');
    const params = new URLSearchParams(location.search);
    const wanted = params.get('cat');
    document.getElementById('search')?.addEventListener('input', filterBooks);
    document.querySelectorAll('.chip[data-cat]').forEach(ch => {
      ch.addEventListener('click', () => {
        document.querySelectorAll('.chip[data-cat]').forEach(x => x.classList.remove('on'));
        ch.classList.add('on');
        filterBooks();
      });
      if (wanted && ch.dataset.cat === wanted) ch.click();
    });
  }
  renderCart();
  const menu = document.getElementById('menuBtn');
  if (menu) menu.addEventListener('click', () => document.getElementById('navLinks').classList.toggle('open'));
});
