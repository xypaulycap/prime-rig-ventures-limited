let products = [];
let categoryFilters = [];

const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const categoryFilterGroup = document.getElementById('categoryFilterGroup');

async function fetchProducts() {
  try {
    productGrid.innerHTML = '<div class="no-results" style="display:block;">Loading equipment catalog...</div>';
    
    const response = await fetch('https://prime-rig.vercel.app/api/products');
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const data = await response.json();
    products = data.products || [];
    
    setupCategoryFilters();
    renderProducts(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    productGrid.innerHTML = '<div class="no-results" style="display:block;">Error loading equipment. Please try again later.</div>';
  }
}

function setupCategoryFilters() {
  if (!categoryFilterGroup) return;

  // Extract unique categories (mapping ID to Name)
  const categoriesMap = new Map();
  products.forEach(p => {
    if (p.category_id) {
      const name = (p.categories && p.categories.name) ? p.categories.name : `Category ${categoriesMap.size + 1}`;
      if (!categoriesMap.has(p.category_id)) {
        categoriesMap.set(p.category_id, name);
      }
    }
  });
  
  let html = '<h3>Filter by Category</h3>';
  
  if (categoriesMap.size === 0) {
    html += '<p style="color: var(--color-text-muted); font-size: 0.9rem;">No categories available.</p>';
  } else {
    categoriesMap.forEach((catName, catId) => {
      html += `
        <label class="filter-option">
          <input type="checkbox" class="category-filter" value="${catId}"> ${catName}
        </label>
      `;
    });
  }
  
  categoryFilterGroup.innerHTML = html;
  
  // Re-select category filters and add event listeners
  categoryFilters = document.querySelectorAll('.category-filter');
  categoryFilters.forEach(cb => cb.addEventListener('change', filterProducts));
}

function renderProducts(filteredProducts) {
  productGrid.innerHTML = '';

  if (filteredProducts.length === 0) {
    productGrid.innerHTML = '<div class="no-results" style="display:block;">No equipment found matching your criteria.</div>';
    return;
  }

  filteredProducts.forEach((product, index) => {
    const card = document.createElement('div');
    card.className = 'product-card fade-up';
    card.style.animationDelay = `${index * 0.1}s`;

    // Handle missing fields gracefully
    const imageUrl = product.image_url || 'https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&w=400&q=80';
    const name = product.name || 'Unnamed Product';
    const description = product.description || 'No description available.';
    
    // Format price if available
    let priceText = 'Price on Request';
    if (product.price) {
        priceText = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(product.price);
    }
    
    const category = (product.categories && product.categories.name) ? product.categories.name : 'Equipment';

    // Shorten description for card view
    const shortDesc = description.length > 80 ? description.substring(0, 80) + '...' : description;

    card.innerHTML = `
      <div class="product-img" style="background-image: url('${imageUrl}')">
        <span class="compliance-badge">${priceText}</span>
      </div>
      <div class="product-content">
        <div class="product-category">${category}</div>
        <h3 class="product-title" style="text-transform: capitalize;">${name}</h3>
        <p class="product-spec" style="line-height: 1.5; margin-bottom: 1rem;">${shortDesc}</p>
        <div class="product-actions" style="margin-top: auto;">
          <button class="btn btn-outline" onclick="window.location.href='contact.html?ref=${encodeURIComponent(name)}'">Request Specs</button>
          <button class="btn btn-primary" onclick="window.location.href='contact.html?ref=${encodeURIComponent(name)}'">Request Quote</button>
        </div>
      </div>
    `;
    productGrid.appendChild(card);
    
    // Trigger the animation shortly after adding to DOM
    setTimeout(() => {
      card.classList.add('is-visible');
    }, 50);
  });
}

function filterProducts() {
  const searchTerm = searchInput.value.toLowerCase().trim();
  
  const activeCategories = Array.from(categoryFilters)
    .filter(cb => cb.checked)
    .map(cb => cb.value);

  const filtered = products.filter(product => {
    const name = (product.name || '').toLowerCase();
    const desc = (product.description || '').toLowerCase();
    
    const matchesSearch = searchTerm === '' || name.includes(searchTerm) || desc.includes(searchTerm);
    const matchesCategory = activeCategories.length === 0 || activeCategories.includes(product.category_id);

    return matchesSearch && matchesCategory;
  });

  renderProducts(filtered);
}

// Event Listeners
if (searchInput) {
  searchInput.addEventListener('keyup', filterProducts);
  searchBtn.addEventListener('click', filterProducts);
}

// Initial fetch on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', fetchProducts);
} else {
  fetchProducts();
}
