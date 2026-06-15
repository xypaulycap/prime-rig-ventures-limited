const products = [
  {
    id: 1,
    title: "Offshore Drill Bit Array",
    category: "energy",
    status: "instock",
    spec: "Spec: PRV-DB-100X",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    compliance: "API Certified"
  },
  {
    id: 2,
    title: "Commercial Satellite Dish",
    category: "telecom",
    status: "order",
    spec: "Spec: SAT-COM-PRO",
    image: "https://images.unsplash.com/photo-1544377193-33dce4d677d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    compliance: "ISO 9001"
  },
  {
    id: 3,
    title: "Industrial Walkie-Talkies",
    category: "telecom",
    status: "instock",
    spec: "Spec: RAD-WT-500",
    image: "https://images.unsplash.com/photo-1517520287167-4bbf64a00d66?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    compliance: "CE Marked"
  },
  {
    id: 4,
    title: "Petrochemical Solvents",
    category: "commodities",
    status: "order",
    spec: "Spec: CHEM-SOLV-A1",
    image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    compliance: "HazMat Approved"
  },
  {
    id: 5,
    title: "High-Pressure Valves",
    category: "energy",
    status: "instock",
    spec: "Spec: VAL-HP-200",
    image: "https://images.unsplash.com/photo-1581092335397-9583eb92d232?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    compliance: "API Certified"
  },
  {
    id: 6,
    title: "Fiber Optic Cabling Spool",
    category: "telecom",
    status: "instock",
    spec: "Spec: FIB-OPT-10K",
    image: "https://images.unsplash.com/photo-1558227691-41ea78d1f631?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    compliance: "RoHS Compliant"
  }
];

const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const categoryFilters = document.querySelectorAll('.category-filter');
const statusFilters = document.querySelectorAll('.status-filter');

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

    card.innerHTML = `
      <div class="product-img" style="background-image: url('${product.image}')">
        <span class="compliance-badge">${product.compliance}</span>
      </div>
      <div class="product-content">
        <div class="product-category">${product.category === 'energy' ? 'Oil Production Tools' : product.category === 'telecom' ? 'Telecom Hardware' : 'Commodities'}</div>
        <h3 class="product-title">${product.title}</h3>
        <p class="product-spec">${product.spec}</p>
        <div class="product-actions">
          <button class="btn btn-outline" onclick="window.location.href='contact.html?ref=${product.spec}'">Request Technical Specs</button>
          <button class="btn btn-primary" onclick="window.location.href='contact.html?ref=${product.spec}'">Request Quote</button>
        </div>
      </div>
    `;
    productGrid.appendChild(card);
  });
}

function filterProducts() {
  const searchTerm = searchInput.value.toLowerCase();
  
  const activeCategories = Array.from(categoryFilters)
    .filter(cb => cb.checked)
    .map(cb => cb.value);

  const activeStatuses = Array.from(statusFilters)
    .filter(cb => cb.checked)
    .map(cb => cb.value);

  const filtered = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm) || product.spec.toLowerCase().includes(searchTerm);
    const matchesCategory = activeCategories.length === 0 || activeCategories.includes(product.category);
    const matchesStatus = activeStatuses.length === 0 || activeStatuses.includes(product.status);

    return matchesSearch && matchesCategory && matchesStatus;
  });

  renderProducts(filtered);
}

// Event Listeners
if (searchInput) {
  searchInput.addEventListener('keyup', filterProducts);
  searchBtn.addEventListener('click', filterProducts);

  categoryFilters.forEach(cb => cb.addEventListener('change', filterProducts));
  statusFilters.forEach(cb => cb.addEventListener('change', filterProducts));

  // Initial render
  document.addEventListener("DOMContentLoaded", () => {
    renderProducts(products);
  });
}
