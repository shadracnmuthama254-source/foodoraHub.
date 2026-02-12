// dashboard.js - Vendor and Admin dashboard functions

function showDashboard() {
  if (!currentUser) return;

  if (currentUser.role === 'vendor') {
    showVendorDashboard();
  } else if (currentUser.role === 'admin') {
    showAdminDashboard();
  }
}

function showVendorDashboard() {
  content.innerHTML = `
    <h2>Vendor Dashboard</h2>
    <button onclick="showAddFoodForm()">Add New Item</button>
    <h3>Your Items</h3>
    <div id="vendor-items"></div>
    <h3>Orders</h3>
    <div id="vendor-orders"></div>
  `;

  loadVendorItems();
  loadVendorOrders();
}

async function loadVendorItems() {
  try {
    const res = await apiRequest(`${API_BASE}/food`);
    const items = await res.json();
    const vendorItems = items.filter(item => item.vendorId._id === currentUser.id);
    document.getElementById('vendor-items').innerHTML = vendorItems.map(item => `
      <div class="item">
        <h4>${item.name}</h4>
        <p>Price: $${item.price}</p>
        <button onclick="editItem('${item._id}')">Edit</button>
        <button onclick="deleteItem('${item._id}')">Delete</button>
      </div>
    `).join('');
  } catch (error) {
    alert('Failed to load items');
  }
}

async function loadVendorOrders() {
  try {
    const res = await apiRequest(`${API_BASE}/orders/vendor`);
    const orders = await res.json();
    document.getElementById('vendor-orders').innerHTML = orders.map(order => `
      <div class="order">
        <p>Order ID: ${order._id}</p>
        <p>Customer: ${order.userId.name}</p>
        <p>Total: $${order.totalPrice}</p>
        <p>Status: ${order.status}</p>
      </div>
    `).join('');
  } catch (error) {
    alert('Failed to load orders');
  }
}

function showAddFoodForm() {
  content.innerHTML += `
    <div class="form-overlay">
      <form id="add-food-form">
        <input type="text" id="food-name" placeholder="Name" required>
        <input type="number" id="food-price" placeholder="Price" required>
        <select id="food-category">
          <option value="Food">Food</option>
          <option value="Beverage">Beverage</option>
        </select>
        <input type="text" id="food-image" placeholder="Image URL" required>
        <button type="submit">Add Item</button>
        <button type="button" onclick="closeForm()">Cancel</button>
      </form>
    </div>
  `;

  document.getElementById('add-food-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('food-name').value;
    const price = document.getElementById('food-price').value;
    const category = document.getElementById('food-category').value;
    const image = document.getElementById('food-image').value;

    try {
      await apiRequest(`${API_BASE}/food`, {
        method: 'POST',
        body: JSON.stringify({ name, price, category, image })
      });
      closeForm();
      showVendorDashboard();
    } catch (error) {
      alert('Failed to add item');
    }
  });
}

function closeForm() {
  document.querySelector('.form-overlay').remove();
}

async function deleteItem(id) {
  if (confirm('Delete this item?')) {
    try {
      await apiRequest(`${API_BASE}/food/${id}`, { method: 'DELETE' });
      loadVendorItems();
    } catch (error) {
      alert('Failed to delete item');
    }
  }
}

function showAdminDashboard() {
  content.innerHTML = `
    <h2>Admin Dashboard</h2>
    <h3>All Users</h3>
    <div id="all-users"></div>
    <h3>All Orders</h3>
    <div id="all-orders"></div>
  `;

  loadAllUsers();
  loadAllOrders();
}

async function loadAllUsers() {
  // Assuming an admin endpoint exists; for simplicity, this is placeholder
  document.getElementById('all-users').innerHTML = '<p>Users list (implement admin API)</p>';
}

async function loadAllOrders() {
  try {
    const res = await apiRequest(`${API_BASE}/orders`);
    const orders = await res.json();
    document.getElementById('all-orders').innerHTML = orders.map(order => `
      <div class="order">
        <p>Order ID: ${order._id}</p>
        <p>Customer: ${order.userId.name}</p>
        <p>Total: $${order.totalPrice}</p>
        <p>Status: ${order.status}</p>
      </div>
    `).join('');
  } catch (error) {
    alert('Failed to load orders');
  }
}