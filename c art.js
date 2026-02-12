// cart.js - Cart management functions

function showCart() {
  if (!token) {
    alert('Please login to view cart');
    showLogin();
    return;
  }

  apiRequest(`${API_BASE}/cart`)
    .then(res => res.json())
    .then(cart => {
      const total = cart.items.reduce((sum, item) => sum + item.quantity * item.foodItemId.price, 0);
      content.innerHTML = `
        <h2>Your Cart</h2>
        <div class="cart-items">
          ${cart.items.map(item => `
            <div class="cart-item">
              <img src="${item.foodItemId.image}" alt="${item.foodItemId.name}">
              <h3>${item.foodItemId.name}</h3>
              <p>Price: $${item.foodItemId.price}</p>
              <input type="number" value="${item.quantity}" onchange="updateQuantity('${item._id}', this.value)">
              <button onclick="removeFromCart('${item._id}')">Remove</button>
            </div>
          `).join('')}
        </div>
        <p>Total: $${total.toFixed(2)}</p>
        <button onclick="checkout()">Checkout</button>
      `;
    })
    .catch(() => alert('Failed to load cart'));
}

async function updateQuantity(itemId, quantity) {
  try {
    await apiRequest(`${API_BASE}/cart/${itemId}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity: parseInt(quantity) })
    });
    showCart(); // Refresh cart
  } catch (error) {
    alert('Failed to update quantity');
  }
}

async function removeFromCart(itemId) {
  try {
    await apiRequest(`${API_BASE}/cart/${itemId}`, {
      method: 'DELETE'
    });
    showCart(); // Refresh cart
  } catch (error) {
    alert('Failed to remove item');
  }
}

async function checkout() {
  try {
    const res = await apiRequest(`${API_BASE}/orders`, {
      method: 'POST'
    });
    if (res.ok) {
      alert('Order placed successfully!');
      showHome();
    } else {
      alert('Failed to place order');
    }
  } catch (error) {
    alert('Error placing order');
  }
}