// ===== SEARCH OVERLAY FUNCTIONALITY =====

// Open search overlay
function openSearchOverlay() {
  const searchOverlay = document.getElementById('searchOverlay');
  if (searchOverlay) {
    searchOverlay.classList.add('active');
    document.getElementById('overlaySearchInput').focus();
    document.body.style.overflow = 'hidden';
  }
}

// Close search overlay
function closeSearchOverlay() {
  const searchOverlay = document.getElementById('searchOverlay');
  if (searchOverlay) {
    searchOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
    document.getElementById('overlaySearchInput').value = '';
    document.getElementById('searchResultsGrid').innerHTML = '';
    showSearchSuggestions();
  }
}

// Show search suggestions
function showSearchSuggestions() {
  const container = document.getElementById('searchResultsContainer');
  container.innerHTML = `
    <div class="search-suggestions">
      <h3>Popular Searches</h3>
      <div class="suggestion-tags">
        <span class="suggestion-tag" onclick="searchByTag(this)">Sofa</span>
        <span class="suggestion-tag" onclick="searchByTag(this)">Bed Frame</span>
        <span class="suggestion-tag" onclick="searchByTag(this)">Dining Table</span>
        <span class="suggestion-tag" onclick="searchByTag(this)">Office Chair</span>
        <span class="suggestion-tag" onclick="searchByTag(this)">Decor</span>
        <span class="suggestion-tag" onclick="searchByTag(this)">Mirror</span>
      </div>
    </div>
  `;
}

// Search by tag
function searchByTag(element) {
  const searchTerm = element.textContent;
  document.getElementById('overlaySearchInput').value = searchTerm;
  performSearchOverlay(searchTerm);
}

// Perform search in overlay
function performSearchOverlay(query = '') {
  const searchInput = document.getElementById('overlaySearchInput');
  const searchTerm = (query || searchInput.value).toLowerCase().trim();
  const resultsGrid = document.getElementById('searchResultsGrid');
  const suggestionsContainer = document.getElementById('searchResultsContainer');

  if (searchTerm === '') {
    showSearchSuggestions();
    resultsGrid.innerHTML = '';
    return;
  }

  // Get all products from your page (adjust based on your product structure)
  const allProducts = getAllProducts(); // You'll define this below
  
  // Filter products
  const results = allProducts.filter(product =>
    product.name.toLowerCase().includes(searchTerm) ||
    product.category.toLowerCase().includes(searchTerm) ||
    (product.material && product.material.toLowerCase().includes(searchTerm)) ||
    (product.color && product.color.toLowerCase().includes(searchTerm))
  );

  // Clear suggestions
  suggestionsContainer.innerHTML = '';

  // Display results
  if (results.length === 0) {
    resultsGrid.innerHTML = `
      <div class="search-no-results" style="grid-column: 1 / -1;">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <h3>No results found</h3>
        <p>Try adjusting your search terms</p>
      </div>
    `;
  } else {
    resultsGrid.innerHTML = results.map(product => `
      <div class="search-result-item" onclick="goToProduct(${product.id})">
        <img src="${product.img}" alt="${product.name}" class="search-result-img">
        <div class="search-result-info">
          <div class="search-result-category">${product.category || product.cat || 'Product'}</div>
          <h3 class="search-result-name">${product.name}</h3>
          <p class="search-result-price">₦${product.price.toLocaleString()}</p>
        </div>
      </div>
    `).join('');
  }
}

// Get all products function (adjust based on your actual products structure)
function getAllProducts() {
  // This should return all your products
  // Adapt this based on how your products are stored (could be from products variable, API, etc.)
  
  // Option 1: If you have a global products array (like in your script.js)
  if (typeof products !== 'undefined' && Array.isArray(products)) {
    return products;
  }
  
  // Option 2: If you have products on the page, extract them
  const productCards = document.querySelectorAll('.product-card, .post-card');
  if (productCards.length > 0) {
    return Array.from(productCards).map(card => ({
      id: Math.random(),
      name: card.querySelector('h3')?.textContent || 'Product',
      price: parseInt(card.querySelector('.new-price, .price')?.textContent?.replace(/[^\d]/g, '') || 0),
      img: card.querySelector('img')?.src || '',
      category: card.querySelector('p')?.textContent || 'General',
      cat: card.querySelector('p')?.textContent || 'General'
    }));
  }
  
  // Option 3: Sample data if no products found
  return [
    { id: 1, name: "Velvet Sofa King", price: 1200000, cat: "living-room", img: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&w=400", category: "Living Room" },
    { id: 2, name: "Royal Bed Frame", price: 850000, cat: "bedroom", img: "https://images.pexels.com/photos/1648768/pexels-photo-1648768.jpeg?auto=compress&w=400", category: "Bedroom" },
    { id: 3, name: "Marble Dining Set", price: 2100000, cat: "dining", img: "https://images.pexels.com/photos/3144580/pexels-photo-3144580.jpeg?auto=compress&w=400", category: "Dining" },
  ];
}

// Navigate to product
function goToProduct(productId) {
  // Implement navigation based on your site structure
  // For example: window.location.href = `product.html?id=${productId}`;
  closeSearchOverlay();
  console.log('Navigate to product:', productId);
}

// Event listeners - Add to your DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
  // Open search overlay on search icon click
  const searchIcon = document.querySelector('.search-icon, [onclick*="toggleSearch"], [class*="search"]');
  if (searchIcon) {
    searchIcon.addEventListener('click', (e) => {
      e.preventDefault();
      openSearchOverlay();
    });
  }

  // Close button
  const closeBtn = document.getElementById('searchCloseBtn');
  if (closeBtn) {
    closeBtn.addEventListener('click', closeSearchOverlay);
  }

  // Input field real-time search
  const searchInput = document.getElementById('overlaySearchInput');
  if (searchInput) {
    searchInput.addEventListener('keyup', function(e) {
      performSearchOverlay();
    });

    // Close on Escape key
    searchInput.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        closeSearchOverlay();
      }
    });
  }

  // Click overlay background to close
  const overlay = document.getElementById('searchOverlay');
  if (overlay) {
    overlay.addEventListener('click', function(e) {
      if (e.target === this) {
        closeSearchOverlay();
      }
    });
  }
});

// Alternative: Make search icon clickable if it doesn't have a click handler
window.addEventListener('load', function() {
  const searchIcons = document.querySelectorAll('.search-icon, .icon-btn[href*="search"]');
  searchIcons.forEach(icon => {
    if (!icon.hasClickListener) {
      icon.addEventListener('click', function(e) {
        e.preventDefault();
        openSearchOverlay();
      });
      icon.hasClickListener = true;
    }
  });
});
