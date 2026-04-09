const stats = [
  { label: 'Total Listings', value: '59' },
  { label: 'Active Users', value: '1,284' },
  { label: 'Pending Reports', value: '14' },
  { label: 'Verified Sellers', value: '72%' }
];

const switches = [
  { label: 'Accept New Listings', enabled: true },
  { label: 'Enable Wishlist Feature', enabled: true },
  { label: 'Show WhatsApp Buttons', enabled: true },
  { label: 'Allow Product Comments', enabled: false },
  { label: 'Maintenance Mode Banner', enabled: false }
];

const categoryHealth = [
  { name: 'Cycles', listings: 8, pending: 2 },
  { name: 'Tech & Gadgets', listings: 9, pending: 4 },
  { name: 'Furniture', listings: 8, pending: 1 },
  { name: 'Instruments', listings: 9, pending: 3 },
  { name: 'Clothing', listings: 7, pending: 1 },
  { name: 'Rooms', listings: 7, pending: 2 },
  { name: 'Books', listings: 6, pending: 0 },
  { name: 'Others', listings: 5, pending: 1 }
];

const reports = [
  { product: 'iPhone 13 - 128GB', reason: 'Price mismatch in description', reporter: 'Rahul V.', status: 'Open' },
  { product: 'Double Sharing Room', reason: 'Old photos uploaded', reporter: 'Ananya P.', status: 'In Review' },
  { product: 'Acoustic Guitar', reason: 'Duplicate listing', reporter: 'Vikram S.', status: 'Closed' },
  { product: 'Office Chair', reason: 'Seller not responding', reporter: 'Meera K.', status: 'Open' }
];

const topSellers = [
  { name: 'Sneha Roy', score: '4.8', listings: 6 },
  { name: 'Vikram Singh', score: '4.7', listings: 4 },
  { name: 'Reema Sen', score: '4.6', listings: 4 },
  { name: 'Priya Kumar', score: '4.6', listings: 5 }
];

function statusClass(status) {
  if (status === 'Open') return 'badge badge-open';
  if (status === 'In Review') return 'badge badge-review';
  return 'badge badge-closed';
}

async function renderDashboard() {
  const statsGrid = document.getElementById('stats-grid');
  const switchList = document.getElementById('switch-list');
  const categoryBody = document.getElementById('category-health-body');
  const reportsBody = document.getElementById('reports-body');
  const sellerList = document.getElementById('seller-list');

  try {
    const response = await fetch('/api/admin/stats');
    const data = await response.json();

    statsGrid.innerHTML = data.stats
      .map((item) => `
        <article class="stat-card">
          <h3>${item.label}</h3>
          <p>${item.value}</p>
        </article>
      `)
      .join('');

    reportsBody.innerHTML = data.reports
      .map(
        (item) => `
        <tr>
          <td>${item.product}</td>
          <td>${item.reason}</td>
          <td>${item.reporter}</td>
          <td><span class="${statusClass(item.status)}">${item.status}</span></td>
        </tr>
      `
      )
      .join('');

  } catch (err) {
    console.error('Failed to load admin stats', err);
    statsGrid.innerHTML = '<p>Error loading stats...</p>';
  }

  // Keep static mock data for these sections
  switchList.innerHTML = switches
    .map(
      (item) => `
      <div class="switch-row">
        <label>${item.label}</label>
        <input type="checkbox" ${item.enabled ? 'checked' : ''}>
      </div>
    `
    )
    .join('');

  categoryBody.innerHTML = categoryHealth
    .map(
      (item) => `
      <tr>
        <td>${item.name}</td>
        <td>${item.listings}</td>
        <td>${item.pending}</td>
      </tr>
    `
    )
    .join('');

  sellerList.innerHTML = topSellers
    .map(
      (item) => `
      <li class="seller-item">
        <div>
          <strong>${item.name}</strong>
          <span>${item.listings} listings</span>
        </div>
        <div>
          ⭐ ${item.score}
        </div>
      </li>
    `
    )
    .join('');
}

let allProducts = [];

async function loadProducts() {
  try {
    const response = await fetch('/api/products');
    allProducts = await response.json();
    renderProducts(allProducts);
  } catch (err) {
    console.error('Failed to load products', err);
    const productsBody = document.getElementById('products-body');
    productsBody.innerHTML = '<tr><td colspan="7">Error loading products...</td></tr>';
  }
}

function renderProducts(products) {
  const productsBody = document.getElementById('products-body');
  
  if (products.length === 0) {
    productsBody.innerHTML = '<tr><td colspan="7" style="text-align: center;">No products found</td></tr>';
    return;
  }

  productsBody.innerHTML = products
    .map((product) => `
      <tr>
        <td>${product.id}</td>
        <td>${product.title}</td>
        <td>${product.category}</td>
        <td>₹${product.price}</td>
        <td>${product.seller}</td>
        <td><span class="badge badge-live">${product.status || 'live'}</span></td>
        <td>
          <button class="btn-delete" onclick="deleteProduct(${product.id}, '${product.title}')">
            <i data-lucide="trash-2"></i>
            Delete
          </button>
        </td>
      </tr>
    `)
    .join('');
  
  if (window.lucide) {
    lucide.createIcons();
  }
}

async function deleteProduct(productId, productTitle) {
  if (!confirm(`Are you sure you want to delete "${productTitle}"?`)) {
    return;
  }

  try {
    const response = await fetch(`/api/products/${productId}`, {
      method: 'DELETE'
    });

    const data = await response.json();

    if (data.success) {
      alert('Product deleted successfully!');
      loadProducts();
    } else {
      alert('Failed to delete product: ' + data.message);
    }
  } catch (err) {
    console.error('Error deleting product:', err);
    alert('Error deleting product');
  }
}

function filterAndSearchProducts() {
  const searchTerm = document.getElementById('product-search').value.toLowerCase();
  const categoryFilter = document.getElementById('product-filter').value;

  const filtered = allProducts.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm) || 
                          product.category.toLowerCase().includes(searchTerm);
    const matchesCategory = !categoryFilter || product.category.toLowerCase() === categoryFilter.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  renderProducts(filtered);
}

document.addEventListener('DOMContentLoaded', () => {
  renderDashboard();
  loadProducts();
  
  // Add event listeners for product search and filter
  document.getElementById('product-search').addEventListener('input', filterAndSearchProducts);
  document.getElementById('product-filter').addEventListener('change', filterAndSearchProducts);
  
  if (window.lucide) {
    lucide.createIcons();
  }
});

