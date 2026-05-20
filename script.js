const cartToggle = document.getElementById('cartToggle');
const cartPanel = document.getElementById('cartPanel');
const closeCart = document.getElementById('closeCart');
const overlay = document.getElementById('overlay');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const cartTotalEl = document.getElementById('cartTotal');
const checkoutBtn = document.querySelector('.checkout-btn');

let cart = [];

function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}

function updateCart() {
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartCountEl.textContent = totalQuantity;
  cartTotalEl.textContent = formatPrice(totalPrice);
  renderCartItems();
}

function renderCartItems() {
  cartItemsEl.innerHTML = '';
  if (cart.length === 0) {
    const emptyText = document.createElement('p');
    emptyText.className = 'empty-cart';
    emptyText.textContent = 'កំពុងទទេ។ បន្ថែមទំនិញបន្ទាប់ពីចុច "បញ្ចូលក្នុងកន្ត្រក"។';
    cartItemsEl.appendChild(emptyText);
    return;
  }

  cart.forEach(item => {
    const itemEl = document.createElement('div');
    itemEl.className = 'cart-item';
    itemEl.innerHTML = `
      <div>
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-details">${item.quantity} × ${formatPrice(item.price)}</p>
      </div>
      <button class="remove-item" data-product="${item.name}">លុប</button>
    `;
    cartItemsEl.appendChild(itemEl);
  });
}

function addToCart(name, price) {
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ name, price, quantity: 1 });
  }
  updateCart();
  openCart();
}

function removeFromCart(name) {
  cart = cart.filter(item => item.name !== name);
  updateCart();
}

function openCart() {
  cartPanel.classList.add('open');
  overlay.classList.add('active');
}

function closeCartPanel() {
  cartPanel.classList.remove('open');
  overlay.classList.remove('active');
}

function setupCartButtons() {
  document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', event => {
      const card = event.target.closest('.product-card');
      const name = card.dataset.name;
      const price = Number(card.dataset.price);
      addToCart(name, price);
    });
  });

  cartItemsEl.addEventListener('click', event => {
    if (event.target.matches('.remove-item')) {
      removeFromCart(event.target.dataset.product);
    }
  });

  cartToggle.addEventListener('click', openCart);
  closeCart.addEventListener('click', closeCartPanel);
  overlay.addEventListener('click', closeCartPanel);
  checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
      alert('ទូទាត់មិនអាចធ្វើបានទេ អ្នកត្រូវបញ្ចូលទំនិញក្នុងកន្ត្រក។');
      return;
    }
    alert('សូមអរគុណ! ការកាន់បញ្ជាទិញរបស់អ្នកត្រូវបានទទួល។');
    cart = [];
    updateCart();
    closeCartPanel();
  });
}

setupCartButtons();
updateCart();
