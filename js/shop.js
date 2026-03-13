/* ============================================================
   EcoFoodie – Shop Page JavaScript (shop.js)
   Handles: Product filtering, search, basket counter
   ============================================================ */

'use strict';

/* ── Product Data ── */
const PRODUCTS = [
  { id: 1, name: 'Heirloom Tomatoes',    category: 'vegetables', farm: 'Green Acre Farm',    price: 2.80, unit: '500g', emoji: '🍅', seasonal: true,    organic: true,  local: true,  tag: 'Seasonal'  },
  { id: 2, name: 'Organic Kale Bunch',   category: 'vegetables', farm: 'Hillside Organics',  price: 1.95, unit: 'bunch',emoji: '🥬', seasonal: false,   organic: true,  local: true,  tag: 'Organic'   },
  { id: 3, name: 'Aylesbury Courgettes', category: 'vegetables', farm: 'Barrow Hill Farm',   price: 2.20, unit: '3 pack',emoji:'🥒', seasonal: true,    organic: true,  local: true,  tag: 'Seasonal'  },
  { id: 4, name: 'Rainbow Beetroot',     category: 'vegetables', farm: 'Meadow Roots',       price: 2.50, unit: '400g', emoji: '🫛', seasonal: false,   organic: true,  local: true,  tag: 'Organic'   },
  { id: 5, name: 'Full-Fat Whole Milk',  category: 'dairy',      farm: 'Cressida Dairy',     price: 1.30, unit: 'litre',emoji: '🥛', seasonal: false,   organic: true,  local: true,  tag: 'Organic'   },
  { id: 6, name: 'Aged Cheddar',         category: 'dairy',      farm: 'Stonefield Dairy',   price: 3.80, unit: '200g', emoji: '🧀', seasonal: false,   organic: true,  local: true,  tag: 'Organic'   },
  { id: 7, name: 'Strawberries',         category: 'fruits',     farm: 'Sunberry Farm',      price: 2.90, unit: '400g', emoji: '🍓', seasonal: true,    organic: true,  local: true,  tag: 'Seasonal'  },
  { id: 8, name: 'Cox Apples',           category: 'fruits',     farm: 'Orchard Gate',       price: 2.40, unit: '6 pack',emoji:'🍎', seasonal: true,    organic: true,  local: true,  tag: 'Seasonal'  },
  { id: 9, name: 'Fresh Rosemary',       category: 'herbs',      farm: 'Herb Haven',         price: 1.20, unit: 'bunch',emoji: '🌿', seasonal: false,   organic: true,  local: true,  tag: 'Organic'   },
  { id:10, name: 'Peppermint Leaves',    category: 'herbs',      farm: 'Herb Haven',         price: 1.10, unit: 'bag',  emoji: '🌱', seasonal: false,   organic: true,  local: true,  tag: 'Organic'   },
  { id:11, name: 'Free-Range Eggs',      category: 'eggs',       farm: 'Happy Hen Farm',     price: 2.60, unit: '6 eggs',emoji:'🥚',seasonal: false,   organic: false, local: true,  tag: 'Free Range'},
  { id:12, name: 'Duck Eggs',            category: 'eggs',       farm: 'Willow Duck Farm',   price: 3.20, unit: '6 eggs',emoji:'🥚',seasonal: false,   organic: false, local: true,  tag: 'Specialty' },
  { id:13, name: 'Wild Rocket',          category: 'vegetables', farm: 'Green Acre Farm',    price: 1.75, unit: 'bag',  emoji: '🥗', seasonal: true,    organic: true,  local: true,  tag: 'Seasonal'  },
  { id:14, name: 'Greek-Style Yoghurt',  category: 'dairy',      farm: 'Cressida Dairy',     price: 2.10, unit: '400g', emoji: '🍶', seasonal: false,   organic: true,  local: true,  tag: 'Organic'   },
  { id:15, name: 'Blueberries',          category: 'fruits',     farm: 'Sunberry Farm',      price: 3.50, unit: '300g', emoji: '🫐', seasonal: true,    organic: true,  local: true,  tag: 'Seasonal'  },
  { id:16, name: 'Garlic Bulbs',         category: 'vegetables', farm: 'Meadow Roots',       price: 1.60, unit: '3 bulbs',emoji:'🧄',seasonal: false,  organic: true,  local: true,  tag: 'Organic'   },
];

/* ── State ── */
let cart = {};
let activeFilter = 'all';
let searchQuery  = '';

/* ── Render Products ── */
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  const fragment = document.createDocumentFragment();
  let visibleCount = 0;

  PRODUCTS.forEach(product => {
    const matchesFilter = activeFilter === 'all' || product.category === activeFilter;
    const matchesSearch = !searchQuery ||
      product.name.toLowerCase().includes(searchQuery) ||
      product.farm.toLowerCase().includes(searchQuery) ||
      product.category.toLowerCase().includes(searchQuery);

    const card = document.createElement('article');
    card.className = 'shop-product-card reveal';
    card.setAttribute('data-id', product.id);
    card.setAttribute('data-category', product.category);
    card.setAttribute('aria-label', product.name);

    if (matchesFilter && matchesSearch) {
      visibleCount++;
    } else {
      card.setAttribute('data-hidden', 'true');
    }

    const inCart = cart[product.id] || 0;

    card.innerHTML = `
      <div class="product-img-wrap">
        <div class="product-tag"><span class="badge badge-green">${product.tag}</span></div>
        <button class="product-wishlist" aria-label="Save ${product.name}" title="Save to wishlist">🤍</button>
        <div style="width:100%;height:100%;background:linear-gradient(135deg,#e8f5e0,#c8dfb8);display:flex;align-items:center;justify-content:center;font-size:4rem;">${product.emoji}</div>
      </div>
      <div class="product-body">
        <div class="product-category">${product.category}</div>
        <h3 class="product-title">${product.name}</h3>
        <p class="product-origin">📍 ${product.farm}</p>
        <div class="product-bottom">
          <div class="product-pricing">
            <div class="product-amount">£${product.price.toFixed(2)}</div>
            <div class="product-unit">per ${product.unit}</div>
          </div>
          <button class="add-btn ${inCart > 0 ? 'added' : ''}"
            aria-label="Add ${product.name} to basket"
            onclick="addToCart(${product.id})">
            ${inCart > 0 ? `✓ (${inCart})` : '+ Basket'}
          </button>
        </div>
      </div>`;

    fragment.appendChild(card);
  });

  grid.innerHTML = '';
  grid.appendChild(fragment);

  /* No-results message */
  let noResults = document.getElementById('noResults');
  if (!noResults) {
    noResults = document.createElement('div');
    noResults.id = 'noResults';
    noResults.className = 'no-results';
    noResults.innerHTML = '<span style="font-size:3rem;display:block;margin-bottom:1rem;">🔍</span><h3>No products found</h3><p>Try a different filter or search term.</p>';
    grid.appendChild(noResults);
  }
  noResults.classList.toggle('visible', visibleCount === 0);

  /* Update count */
  const countEl = document.getElementById('productCount');
  if (countEl) countEl.innerHTML = `Showing <strong>${visibleCount}</strong> products`;

  /* Re-trigger scroll reveal for new cards */
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal:not(.visible)').forEach(el => obs.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  }
}

/* ── Category Filters ── */
function initFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderProducts();
    });
  });
}

/* ── Search Bar ── */
function initSearch() {
  const searchInput = document.getElementById('shopSearchInput');
  if (!searchInput) return;
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderProducts();
  });
  const searchBtn = document.getElementById('shopSearchBtn');
  if (searchBtn) {
    searchBtn.addEventListener('click', () => { searchQuery = searchInput.value.trim().toLowerCase(); renderProducts(); });
  }
}

/* ── Cart ── */
function addToCart(productId) {
  cart[productId] = (cart[productId] || 0) + 1;
  updateBasketFAB();
  renderProducts(); // re-render to update button state

  /* Small animation feedback */
  const fab = document.getElementById('basketFab');
  if (fab) { fab.style.transform = 'scale(1.12)'; setTimeout(() => fab.style.transform = '', 200); }
}

function updateBasketFAB() {
  const fab   = document.getElementById('basketFab');
  const count = document.getElementById('basketCount');
  if (!fab) return;
  const total = Object.values(cart).reduce((a, b) => a + b, 0);
  fab.classList.toggle('visible', total > 0);
  if (count) count.textContent = total;
}

/* ── Sort ── */
function initSort() {
  const sortSelect = document.getElementById('sortSelect');
  if (!sortSelect) return;
  sortSelect.addEventListener('change', (e) => {
    const val = e.target.value;
    if (val === 'price-asc')  PRODUCTS.sort((a, b) => a.price - b.price);
    if (val === 'price-desc') PRODUCTS.sort((a, b) => b.price - a.price);
    if (val === 'name')       PRODUCTS.sort((a, b) => a.name.localeCompare(b.name));
    if (val === 'default')    PRODUCTS.sort((a, b) => a.id - b.id);
    renderProducts();
  });
}

/* ── Wishlist toggle ── */
document.addEventListener('click', (e) => {
  if (e.target.closest('.product-wishlist')) {
    const btn = e.target.closest('.product-wishlist');
    const isSaved = btn.textContent === '❤️';
    btn.textContent = isSaved ? '🤍' : '❤️';
    btn.setAttribute('aria-label', isSaved ? 'Save to wishlist' : 'Remove from wishlist');
  }
});

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  initFilters();
  initSearch();
  initSort();
});
