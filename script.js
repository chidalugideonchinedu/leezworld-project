function formatNaira(amount) {
  return '₦' + Number(amount).toLocaleString('en-NG');
}

function showNotification(message, type) {
  type = type || 'success';
  var existing = document.querySelector('.lw-toast');
  if (existing) existing.remove();

  var toast = document.createElement('div');
  toast.className = 'lw-toast';
  toast.innerHTML = '<i class="fas fa-' + (type === 'success' ? 'check-circle' : 'exclamation-circle') + '"></i> ' + message;
  toast.style.cssText = 'position:fixed;top:90px;right:20px;z-index:9999;background:' + (type === 'success' ? '#f36f21' : '#e74c3c') + ';color:#fff;padding:14px 22px;border-radius:10px;font-weight:600;font-size:14px;display:flex;align-items:center;gap:10px;box-shadow:0 8px 25px rgba(0,0,0,0.2);animation:lwToastIn .35s ease;';
  document.body.appendChild(toast);

  setTimeout(function() {
    toast.style.animation = 'lwToastOut .35s ease forwards';
    setTimeout(function() { toast.remove(); }, 350);
  }, 3000);
}

(function() {
  var s = document.createElement('style');
  s.textContent = '@keyframes lwToastIn{from{transform:translateX(110%);opacity:0}to{transform:translateX(0);opacity:1}}@keyframes lwToastOut{from{transform:translateX(0);opacity:1}to{transform:translateX(110%);opacity:0}}';
  document.head.appendChild(s);
})();

var cart = [];
try { cart = JSON.parse(localStorage.getItem('leezCart')) || []; } catch(e) { cart = []; }

function addToCart(idOrObj, name, price, img) {
  var newItem;
  if (typeof name !== 'undefined') {
    newItem = { id: Number(idOrObj), name: name, price: Number(price), image: img, qty: 1 };
  } else {
    var allProds = (typeof allProducts !== 'undefined') ? allProducts : [];
    var product = allProds.find(function(p) { return p.id === Number(idOrObj); });
    if (!product) return;
    newItem = { id: product.id, name: product.name, price: product.price, image: product.image, qty: 1 };
  }

  var existing = cart.find(function(i) { return i.id === newItem.id; });
  if (existing) {
    existing.qty++;
  } else {
    cart.push(newItem);
  }

  _saveCart();
  updateCartCount();
  updateCartDisplay();
  showNotification('"' + newItem.name + '" added to cart!');
}

function removeFromCart(id) {
  cart = cart.filter(function(i) { return i.id !== Number(id); });
  _saveCart();
  updateCartCount();
  updateCartDisplay();
}

function updateCartItemQty(id, change) {
  var item = cart.find(function(i) { return i.id === Number(id); });
  if (!item) return;
  item.qty = Math.max(0, item.qty + change);
  if (item.qty === 0) {
    cart = cart.filter(function(i) { return i.id !== Number(id); });
  }
  _saveCart();
  updateCartCount();
  updateCartDisplay();
}

function _saveCart() {
  localStorage.setItem('leezCart', JSON.stringify(cart));
}

function updateCartCount() {
  var count = cart.reduce(function(s, i) { return s + i.qty; }, 0);
  document.querySelectorAll('#cart-count').forEach(function(el) { el.textContent = count; });
}

function updateCartDisplay() {
  var container = document.getElementById('cart-items');
  var totalEl = document.getElementById('cart-total');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = '<p class="empty-msg">Your bag is empty.</p>';
    if (totalEl) totalEl.textContent = '₦0.00';
    return;
  }

  container.innerHTML = cart.map(function(item) {
    return '<div class="cart-item"><img src="' + item.image + '" alt="' + item.name + '" onerror="this.src=\'https://via.placeholder.com/80x80/FF6600/ffffff?text=LW\'"><div class="cart-item-info"><h4>' + item.name + '</h4><span class="cart-item-price">' + formatNaira(item.price) + '</span><div class="cart-item-qty"><button onclick="updateCartItemQty(' + item.id + ', -1)">-</button><span>' + item.qty + '</span><button onclick="updateCartItemQty(' + item.id + ', 1)">+</button></div></div><span class="remove-item" onclick="removeFromCart(' + item.id + ')" title="Remove"><i class="fas fa-trash"></i></span></div>';
  }).join('');

  var total = cart.reduce(function(s, i) { return s + i.price * i.qty; }, 0);
  if (totalEl) totalEl.textContent = formatNaira(total);
}

function toggleCart(forceOpen) {
  var sidebar = document.getElementById('cart-sidebar');
  var overlay = document.getElementById('overlay');
  if (!sidebar) return;

  var isOpen = sidebar.classList.contains('open') || sidebar.classList.contains('active');

  if (forceOpen === true || (!isOpen && forceOpen !== false)) {
    sidebar.classList.add('open', 'active');
    if (overlay) overlay.classList.add('active');
  } else {
    sidebar.classList.remove('open', 'active');
    if (overlay) overlay.classList.remove('active');
  }
  updateCartDisplay();
}

function checkout() {
  if (cart.length === 0) {
    showNotification('Your cart is empty!', 'error');
    return;
  }
  window.location.href = 'cart.html';
}

var wishlist = [];
try { wishlist = JSON.parse(localStorage.getItem('leezWishlist')) || []; } catch(e) { wishlist = []; }

function addToWishlist(productId) {
  var allProds = (typeof allProducts !== 'undefined') ? allProducts : homeProducts;
  var product = allProds.find(function(p) { return p.id === Number(productId); });
  if (!product) return;

  var exists = wishlist.find(function(i) { return i.id === product.id; });
  if (exists) {
    wishlist = wishlist.filter(function(i) { return i.id !== product.id; });
    showNotification('"' + product.name + '" removed from wishlist');
  } else {
    wishlist.push({ id: product.id, name: product.name, price: product.price, image: product.image || product.img });
    showNotification('"' + product.name + '" added to wishlist!');
  }
  localStorage.setItem('leezWishlist', JSON.stringify(wishlist));
}

function _getUsers() {
  try {
    var raw = localStorage.getItem('lw_users');
    if (!raw) {
      var defaults = [{ name: 'Admin', email: 'admin@leez.com', password: 'admin123', role: 'admin', created: Date.now() }];
      localStorage.setItem('lw_users', JSON.stringify(defaults));
      return defaults;
    }
    return JSON.parse(raw);
  } catch(e) { return []; }
}

function _saveUsers(users) {
  localStorage.setItem('lw_users', JSON.stringify(users));
}

function _getCurrentUser() {
  try { return JSON.parse(localStorage.getItem('lw_currentUser')); } catch(e) { return null; }
}

function _setCurrentUser(user) {
  localStorage.setItem('lw_currentUser', JSON.stringify(user));
}

function logout() {
  localStorage.removeItem('lw_currentUser');
  showNotification('Logged out successfully');
  setTimeout(function() { window.location.href = 'index.html'; }, 800);
}

function requireAuth(roles) {
  var user = _getCurrentUser();
  if (!user) { window.location.href = 'login.html'; return false; }
  if (roles && roles.length && roles.indexOf(user.role) === -1) {
    window.location.href = user.role === 'admin' ? 'admin.html' : 'dashboard.html';
    return false;
  }
  return true;
}

var _googleButtonInitialized = false;

function initGoogleButton() {
  if (_googleButtonInitialized) return;
  try {
    if (window.google &&
        window.google.accounts &&
        window.google.accounts.id &&
        window.GOOGLE_CLIENT_ID &&
        document.getElementById('googleSignInButton')) {

      window.google.accounts.id.initialize({
        client_id: window.GOOGLE_CLIENT_ID,
        callback: handleGoogleCredentialResponse
      });

      window.google.accounts.id.renderButton(
        document.getElementById('googleSignInButton'),
        {
          type: 'standard',
          theme: 'outline',
          size: 'large',
          width: 320,
          shape: 'pill',
          text: 'continue_with'
        }
      );

      _googleButtonInitialized = true;
    }
  } catch (e) {
    // fail silently if Google SDK is not available or misconfigured
  }
}

function decodeJwtPayload(token) {
  try {
    var parts = (token || '').split('.');
    if (parts.length < 2) return null;
    var base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    var padded = base64 + '==='.slice((base64.length + 3) % 4);
    var json = atob(padded);
    return JSON.parse(json);
  } catch (e) {
    return null;
  }
}

function handleGoogleCredentialResponse(response) {
  if (!response || !response.credential) {
    showNotification('Unable to sign in with Google. Please try again.', 'error');
    return;
  }

  var payload = decodeJwtPayload(response.credential);
  if (!payload || !payload.email) {
    showNotification('Google sign-in did not return a valid profile.', 'error');
    return;
  }

  var email = String(payload.email || '').toLowerCase();
  var name = payload.name || (email.split('@')[0] || '').replace(/[._-]/g, ' ').replace(/\b\w/g, function(c) { return c.toUpperCase(); });

  var users = _getUsers();
  var existing = users.find(function(u) { return u.email === email; });
  var role = existing ? existing.role : (email === 'admin@leez.com' ? 'admin' : 'user');

  if (!existing) {
    var newUser = {
      name: name,
      email: email,
      password: 'google-oauth',
      role: role,
      created: Date.now(),
      provider: 'google'
    };
    users.push(newUser);
    _saveUsers(users);
  }

  _setCurrentUser({ name: name, email: email, role: role, provider: 'google' });
  showNotification('Signed in with Google as ' + name + '!');

  setTimeout(function() {
    window.location.href = role === 'admin' ? 'admin.html' : 'dashboard.html';
  }, 800);
}

function signupHandler(e) {
  e.preventDefault();
  var form = e.target;
  var name = form.name.value.trim();
  var email = form.email.value.trim().toLowerCase();
  var password = form.password.value;
  var confirm = form.confirm.value;

  if (!name || !email || !password) { showNotification('Please fill all fields', 'error'); return; }
  if (password.length < 6) { showNotification('Password must be at least 6 characters', 'error'); return; }
  if (password !== confirm) { showNotification('Passwords do not match', 'error'); return; }

  var users = _getUsers();
  if (users.find(function(u) { return u.email === email; })) {
    showNotification('An account with this email already exists', 'error');
    return;
  }

  var role = email === 'admin@leez.com' ? 'admin' : 'user';
  var user = { name: name, email: email, password: password, role: role, created: Date.now() };
  users.push(user);
  _saveUsers(users);
  _setCurrentUser({ name: user.name, email: user.email, role: user.role });

  showNotification('Welcome, ' + name + '! Account created.');
  setTimeout(function() {
    window.location.href = role === 'admin' ? 'admin.html' : 'dashboard.html';
  }, 1000);
}

function loginHandler(e) {
  e.preventDefault();
  var form = e.target;
  var email = form.email.value.trim().toLowerCase();
  var password = form.password.value;

  if (!email || !password) { showNotification('Please enter your email and password', 'error'); return; }

  var users = _getUsers();
  var user = users.find(function(u) { return u.email === email; });

  if (!user) {
    var role = email === 'admin@leez.com' ? 'admin' : 'user';
    var name = email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, function(c) { return c.toUpperCase(); });
    user = { name: name, email: email, password: password, role: role, created: Date.now() };
    users.push(user);
    _saveUsers(users);
  }

  _setCurrentUser({ name: user.name, email: user.email, role: user.role });
  showNotification('Welcome back, ' + user.name + '!');
  setTimeout(function() {
    window.location.href = user.role === 'admin' ? 'admin.html' : 'dashboard.html';
  }, 1000);
}

function renderAuthUI() {
  var user = _getCurrentUser();
  var userIconLink = document.querySelector('a.user-icon');

  if (user) {
    if (userIconLink) userIconLink.href = 'dashboard.html';
    document.querySelectorAll('.profile-card h3, .dash-name').forEach(function(el) { el.textContent = user.name; });
    document.querySelectorAll('.dash-email').forEach(function(el) { el.textContent = user.email; });

    var navIcons = document.querySelector('.nav-icons');
    if (navIcons && !document.getElementById('navLogoutBtn')) {
      var btn = document.createElement('a');
      btn.href = '#';
      btn.id = 'navLogoutBtn';
      btn.textContent = 'Logout';
      btn.style.cssText = 'font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#f36f21;cursor:pointer;';
      btn.addEventListener('click', function(e) { e.preventDefault(); logout(); });
      navIcons.insertBefore(btn, navIcons.firstChild);
    }
  } else {
    if (userIconLink) userIconLink.href = 'login.html';
  }
}

function subscribeNewsletter(e) {
  e.preventDefault();
  var input = e.target.querySelector('input[type="email"]');
  var email = input ? input.value.trim() : '';
  if (!email) return;

  var subs = [];
  try { subs = JSON.parse(localStorage.getItem('lw_newsletter') || '[]'); } catch(ex) {}
  if (subs.indexOf(email) !== -1) {
    showNotification('You are already subscribed!');
  } else {
    subs.push(email);
    localStorage.setItem('lw_newsletter', JSON.stringify(subs));
    showNotification('Thank you for subscribing!');
  }
  e.target.reset();
}

var currentSlide = 0;

function showSlide(n) {
  var slides = document.querySelectorAll('.hero-bg');
  var contents = document.querySelectorAll('.hero-content');
  var dots = document.querySelectorAll('.dot');
  if (!slides.length) return;

  slides.forEach(function(s) { s.classList.remove('active'); });
  contents.forEach(function(c) { c.classList.remove('active'); });
  dots.forEach(function(d) { d.classList.remove('active'); });

  currentSlide = (n + slides.length) % slides.length;
  if (slides[currentSlide]) slides[currentSlide].classList.add('active');
  if (contents[currentSlide]) contents[currentSlide].classList.add('active');
  if (dots[currentSlide]) dots[currentSlide].classList.add('active');
}

function nextSlide() { showSlide(currentSlide + 1); }
function prevSlide() { showSlide(currentSlide - 1); }
function goToSlide(n) { showSlide(n); }

function handleHomeSearch() {
  var input = document.getElementById('homeSearchInput');
  var query = input ? input.value.trim() : '';
  if (query) window.location.href = 'product.html?search=' + encodeURIComponent(query);
}

var homeProducts = [
  { id: 1, name: 'Velvet Sofa King', price: 1200000, cat: 'living-room', img: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&w=400', badge: 'NEW' },
  { id: 2, name: 'Royal Bed Frame', price: 850000, cat: 'bedroom', img: 'https://images.pexels.com/photos/1648768/pexels-photo-1648768.jpeg?auto=compress&w=400', badge: 'HOT' },
  { id: 3, name: 'Marble Dining Set', price: 2100000, cat: 'dining', img: 'https://images.pexels.com/photos/3144580/pexels-photo-3144580.jpeg?auto=compress&w=400', badge: 'SALE' },
  { id: 4, name: 'Office Boss Chair', price: 250000, cat: 'office', img: 'https://images.pexels.com/photos/1957477/pexels-photo-1957477.jpeg?auto=compress&w=400' },
  { id: 5, name: 'Gold Mirror Frame', price: 145000, cat: 'decor', img: 'https://images.pexels.com/photos/6207818/pexels-photo-6207818.jpeg?auto=compress&w=400', badge: 'NEW' },
  { id: 6, name: 'Antalya Sofa Set', price: 8800000, cat: 'living-room', img: 'https://images.pexels.com/photos/6492403/pexels-photo-6492403.jpeg?auto=compress&w=400', badge: 'HOT' },
  { id: 7, name: 'Palermo Dining Set', price: 7050888, cat: 'dining', img: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&w=400', badge: 'SALE' },
  { id: 8, name: 'Luxury Recliner', price: 650000, cat: 'living-room', img: 'https://images.pexels.com/photos/6782351/pexels-photo-6782351.jpeg?auto=compress&w=400', badge: 'NEW' }
];

// Compact global search index that maps to real products on the products page
var globalSearchIndex = [
  // living room
  { id: 1, name: 'Royal Gold Velvet Sofa', category: 'living-room', image: 'https://images.pexels.com/photos/5848589/pexels-photo-5848589.jpeg?auto=compress&cs=tinysrgb&w=600', price: 1250000, material: 'velvet', color: 'gold' },
  { id: 6, name: 'Luxury Recliner Sofa Set', category: 'living-room', image: 'https://images.pexels.com/photos/5848589/pexels-photo-5848589.jpeg?auto=compress&cs=tinysrgb&w=600', price: 1850000, material: 'leather', color: 'black' },
  { id: 23, name: 'Gold Frame Mirror', category: 'living-room', image: 'https://images.pexels.com/photos/5824485/pexels-photo-5824485.jpeg?auto=compress&cs=tinysrgb&w=600', price: 195000, material: 'glass', color: 'gold' },
  // bedroom
  { id: 106, name: 'Panel Bed Frame King', category: 'bedroom', image: 'https://images.pexels.com/photos/1648768/pexels-photo-1648768.jpeg?auto=compress&cs=tinysrgb&w=600', price: 520000, material: 'wood', color: 'brown' },
  { id: 112, name: 'Velvet Bed Frame Queen', category: 'bedroom', image: 'https://images.pexels.com/photos/6782567/pexels-photo-6782567.jpeg?auto=compress&cs=tinysrgb&w=600', price: 620000, material: 'velvet', color: 'pink' },
  // dining
  { id: 286, name: '6-Seater Dining Set', category: 'dining', image: 'https://images.pexels.com/photos/3144580/pexels-photo-3144580.jpeg?auto=compress&cs=tinysrgb&w=600', price: 750000, material: 'wood', color: 'brown' },
  { id: 359, name: 'Marble Dining Set 6pc', category: 'dining', image: 'https://images.pexels.com/photos/3144580/pexels-photo-3144580.jpeg?auto=compress&cs=tinysrgb&w=600', price: 1850000, material: 'marble', color: 'white' },
  // office
  { id: 371, name: 'Executive Office Chair', category: 'office', image: 'https://images.pexels.com/photos/1957477/pexels-photo-1957477.jpeg?auto=compress&cs=tinysrgb&w=600', price: 450000, material: 'leather', color: 'black' },
  // decor / others
  { id: 141, name: 'Full Length Mirror', category: 'bedroom', image: 'https://images.pexels.com/photos/6207818/pexels-photo-6207818.jpeg?auto=compress&cs=tinysrgb&w=600', price: 195000, material: 'glass', color: 'gold' }
];

function loadHomeProducts(filter) {
  filter = filter || 'all';
  var grid = document.getElementById('homeProductGrid');
  if (!grid) return;

  var filtered = filter === 'all' ? homeProducts : homeProducts.filter(function(p) { return p.cat === filter; });

  grid.innerHTML = filtered.map(function(p) { return createHomeProductCard(p); }).join('');
}

function createHomeProductCard(product) {
  var badgeHTML = product.badge ? '<span class="product-badge badge-' + product.badge.toLowerCase() + '">' + product.badge.toUpperCase() + '</span>' : '';
  var stars = generateHomeStars(4.7);
  var safeName = product.name.replace(/'/g, "\\'");
  var categoryLabel = (product.cat || '').replace(/-/g, ' ');

  return '<div class="product-card" data-id="' + product.id + '" data-category="' + product.cat + '">' +
    badgeHTML +
    '<div class="product-image">' +
      '<img src="' + product.img + '" alt="' + product.name + '" loading="lazy" onerror="this.src=\'https://via.placeholder.com/300x300/FF6600/ffffff?text=LEEZ+WORLD\'">' +
      '<div class="product-actions">' +
        '<button class="action-btn" onclick="openHomeProductDetail(' + product.id + ')" title="Quick View">' +
          '<i class="fas fa-eye"></i>' +
        '</button>' +
        '<button class="action-btn" onclick="addToWishlist(' + product.id + ')" title="Add to Wishlist">' +
          '<i class="fas fa-heart"></i>' +
        '</button>' +
        '<button class="action-btn" onclick="addToCart(' + product.id + ', \'' + safeName + '\', ' + product.price + ', \'' + product.img + '\')" title="Add to Cart">' +
          '<i class="fas fa-shopping-bag"></i>' +
        '</button>' +
      '</div>' +
    '</div>' +
    '<div class="product-info">' +
      '<span class="product-category">' + categoryLabel + '</span>' +
      '<h3 class="product-name">' + product.name + '</h3>' +
      '<div class="product-rating">' +
        '<span class="stars">' + stars + '</span>' +
        '<span class="rating-count">(120)</span>' +
      '</div>' +
      '<div class="product-price"><span class="current-price">' + formatNaira(product.price) + '</span></div>' +
      '<button class="add-to-cart-btn" onclick="addToCart(' + product.id + ', \'' + safeName + '\', ' + product.price + ', \'' + product.img + '\')">' +
        '<i class="fas fa-shopping-bag"></i> Add to Cart' +
      '</button>' +
    '</div>' +
  '</div>';
}

function generateHomeStars(rating) {
  var stars = '';
  var fullStars = Math.floor(rating);
  for (var i = 0; i < fullStars; i++) stars += '&#9733;';
  for (var j = 0; j < (5 - fullStars); j++) stars += '&#9734;';
  return stars;
}

function toNumberPrice(text) {
  var n = Number(String(text || '').replace(/[^0-9]/g, ''));
  return isNaN(n) ? 0 : n;
}

function initPromoCardsAsProductCards() {
  var promoSection = document.querySelector('.promo-section');
  if (!promoSection) return;

  var promoGrid = promoSection.querySelector('.product-grid');
  if (!promoGrid) return;

  var sourceCards = Array.prototype.slice.call(promoGrid.querySelectorAll('.promo-card'));
  if (!sourceCards.length) return;

  var promoProducts = sourceCards.map(function(card, idx) {
    var titleEl = card.querySelector('h3');
    var imgEl = card.querySelector('img');
    var newPriceEl = card.querySelector('.new-price');

    return {
      id: 9000 + idx,
      name: titleEl ? titleEl.textContent.trim() : ('Promo Product ' + (idx + 1)),
      price: toNumberPrice(newPriceEl ? newPriceEl.textContent : ''),
      cat: 'promo',
      img: imgEl ? imgEl.src : 'https://via.placeholder.com/300x300/FF6600/ffffff?text=LEEZ+WORLD',
      badge: 'sale'
    };
  });

  promoProducts.forEach(function(p) {
    var exists = homeProducts.some(function(h) { return h.id === p.id; });
    if (!exists) homeProducts.push(p);
  });

  promoGrid.innerHTML = promoProducts.map(function(p) { return createHomeProductCard(p); }).join('');
}

var homeModalQty = 1;

function openHomeProductDetail(id) {
  var p = homeProducts.find(function(x) { return x.id === id; });
  if (!p) return;
  homeModalQty = 1;
  var catLabel = (p.cat || '').replace(/-/g, ' ');
  var body = document.getElementById('homeModalBody');
  body.innerHTML =
    '<div class="hm-image"><img src="' + p.img + '" alt="' + p.name + '"></div>' +
    '<div class="hm-info">' +
      '<p class="hm-cat">' + catLabel + '</p>' +
      '<h2>' + p.name + '</h2>' +
      '<div class="hm-price">' + formatNaira(p.price) + '</div>' +
      '<p class="hm-desc">Experience luxury with our ' + p.name + '. A premium piece crafted for modern Nigerian homes, perfect for your ' + catLabel + ' space.</p>' +
      '<div class="hm-qty"><span>Quantity:</span><button onclick="changeHomeQty(-1)">-</button><span class="hm-qty-count" id="homeModalQtyCount">1</span><button onclick="changeHomeQty(1)">+</button></div>' +
      '<button class="hm-add-btn" onclick="addHomeProductToCart(' + id + ')"><i class="fas fa-shopping-bag"></i> Add to Cart</button>' +
      '<a href="product.html" class="hm-view-all">Browse all products &rarr;</a>' +
    '</div>';
  document.getElementById('homeProductModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeHomeProductDetail() {
  document.getElementById('homeProductModal').classList.remove('active');
  document.body.style.overflow = '';
}

function changeHomeQty(delta) {
  homeModalQty = Math.max(1, homeModalQty + delta);
  var el = document.getElementById('homeModalQtyCount');
  if (el) el.textContent = homeModalQty;
}

function addHomeProductToCart(id) {
  var p = homeProducts.find(function(x) { return x.id === id; });
  if (!p) return;
  for (var i = 0; i < homeModalQty; i++) {
    addToCart(p.id, p.name, p.price, p.img);
  }
  closeHomeProductDetail();
}

function openPromoDetail(cardEl) {
  var name = cardEl.querySelector('h3').textContent.trim();
  var newPriceText = (cardEl.querySelector('.new-price') || {}).textContent || '';
  var oldPriceText = (cardEl.querySelector('.old-price') || {}).textContent || '';
  var img = cardEl.querySelector('img').src;
  var price = parseInt(newPriceText.replace(/[^0-9]/g, '')) || 0;

  var pid = 1000;
  for (var i = 0; i < name.length; i++) { pid = ((pid << 5) - pid + name.charCodeAt(i)) | 0; }
  pid = Math.abs(pid);

  homeModalQty = 1;
  var safeImg = img.replace(/'/g, '%27');
  var safeName = name.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

  var body = document.getElementById('homeModalBody');
  body.innerHTML =
    '<div class="hm-image"><img src="' + img + '" alt="' + name + '"></div>' +
    '<div class="hm-info">' +
      '<p class="hm-cat">Promo Deal</p>' +
      '<h2>' + name + '</h2>' +
      (oldPriceText ? '<div style="color:#999;font-size:13px;text-decoration:line-through;margin-bottom:4px;">' + oldPriceText + '</div>' : '') +
      '<div class="hm-price">' + newPriceText.trim() + '</div>' +
      '<p class="hm-desc">Premium quality ' + name + '. Crafted for modern Nigerian homes. Limited time promo — don\'t miss out!</p>' +
      '<div class="hm-qty"><span>Quantity:</span><button onclick="changeHomeQty(-1)">-</button><span class="hm-qty-count" id="homeModalQtyCount">1</span><button onclick="changeHomeQty(1)">+</button></div>' +
      '<button class="hm-add-btn" onclick="addPromoProductToCart(' + pid + ',\'' + safeName + '\',' + price + ',\'' + safeImg + '\')"><i class="fas fa-shopping-bag"></i> Add to Cart</button>' +
      '<a href="product.html" class="hm-view-all">Browse all products &rarr;</a>' +
    '</div>';

  document.getElementById('homeProductModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function addPromoProductToCart(pid, name, price, img) {
  for (var i = 0; i < homeModalQty; i++) {
    addToCart(pid, name, price, img);
  }
  closeHomeProductDetail();
}

function filterHomeProducts(cat, el) {
  document.querySelectorAll('.filter-tab').forEach(function(t) { t.classList.remove('active'); });
  if (el) el.classList.add('active');
  loadHomeProducts(cat);
}

function openSearchOverlay() {
  var overlay = document.getElementById('searchOverlay');
  if (overlay) {
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    var inp = document.getElementById('overlaySearchInput');
    if (inp) inp.focus();
  }
}

function closeSearchOverlay() {
  var overlay = document.getElementById('searchOverlay');
  if (overlay) {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    var inp = document.getElementById('overlaySearchInput');
    if (inp) inp.value = '';
    var grid = document.getElementById('searchResultsGrid');
    if (grid) grid.innerHTML = '';
    showSearchSuggestions();
  }
}

function showSearchSuggestions() {
  var container = document.getElementById('searchResultsContainer');
  if (!container) return;
  container.innerHTML = '<div class="search-suggestions"><h3>Popular Searches</h3><div class="suggestion-tags"><span class="suggestion-tag" onclick="searchByTag(this)">Sofa</span><span class="suggestion-tag" onclick="searchByTag(this)">Bed Frame</span><span class="suggestion-tag" onclick="searchByTag(this)">Dining Table</span><span class="suggestion-tag" onclick="searchByTag(this)">Office Chair</span><span class="suggestion-tag" onclick="searchByTag(this)">Decor</span><span class="suggestion-tag" onclick="searchByTag(this)">Mirror</span></div></div>';
}

function searchByTag(element) {
  var term = element.textContent;
  var inp = document.getElementById('overlaySearchInput');
  if (inp) inp.value = term;
  performSearchOverlay(term);
}

function getAllProducts() {
  if (typeof allProducts !== 'undefined' && Array.isArray(allProducts)) return allProducts;
  return globalSearchIndex.slice();
}

function performSearchOverlay(query) {
  var inp = document.getElementById('overlaySearchInput');
  var term = ((query || (inp ? inp.value : '')) + '').toLowerCase().trim();
  var resultsGrid = document.getElementById('searchResultsGrid');
  var suggestionsContainer = document.getElementById('searchResultsContainer');
  if (!resultsGrid) return;

  if (!term) {
    showSearchSuggestions();
    resultsGrid.innerHTML = '';
    return;
  }

  var prods = getAllProducts();
  var results = prods.filter(function(p) {
    return p.name.toLowerCase().includes(term) ||
      (p.category || p.cat || '').toLowerCase().includes(term) ||
      (p.material || '').toLowerCase().includes(term) ||
      (p.color || '').toLowerCase().includes(term);
  });

  if (suggestionsContainer) suggestionsContainer.innerHTML = '';

  if (results.length === 0) {
    resultsGrid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:40px;color:#666;"><i class="fas fa-search" style="font-size:3rem;color:#ccc;margin-bottom:15px;display:block;"></i><h3>No results found</h3><p>Try different search terms</p></div>';
    return;
  }

  resultsGrid.innerHTML = results.slice(0, 12).map(function(p) {
    var img = p.image || p.img || '';
    var catSlug = (p.category || p.cat || 'Product');
    var cat = catSlug.replace('-', ' ');
    var id = p.id != null ? String(p.id) : '';
    var encodedId = encodeURIComponent(id);
    return '<div class="search-result-item" onclick="window.location.href=\'product.html?id=' + encodedId + '\'" style="cursor:pointer;"><img src="' + img + '" alt="' + (p.name || '') + '" class="search-result-img" onerror="this.src=\'https://via.placeholder.com/120x120/FF6600/ffffff?text=LW\'"><div class="search-result-info"><div class="search-result-category">' + cat + '</div><h3 class="search-result-name">' + (p.name || '') + '</h3><p class="search-result-price">' + formatNaira(p.price || 0) + '</p></div></div>';
  }).join('');
}

function openHeaderPanel() {
  var panel = document.getElementById('headerSearchPanel');
  var input = document.getElementById('headerPanelInput');
  if (!panel || !input) return;
  panel.classList.add('open');
  input.focus();
}

function closeHeaderPanel() {
  var panel = document.getElementById('headerSearchPanel');
  var input = document.getElementById('headerPanelInput');
  var results = document.getElementById('headerPanelResults');
  if (!panel || !input) return;
  panel.classList.remove('open');
  input.value = '';
  if (results) results.innerHTML = '';
}

function performHeaderPanelSearch() {
  var input = document.getElementById('headerPanelInput');
  var resultsEl = document.getElementById('headerPanelResults');
  if (!input || !resultsEl) return;

  var term = input.value.toLowerCase().trim();
  if (!term) {
    resultsEl.innerHTML = '';
    return;
  }

  var prods = getAllProducts();
  var results = prods.filter(function(p) {
    return (p.name || '').toLowerCase().includes(term) ||
      (p.category || p.cat || '').toLowerCase().includes(term) ||
      (p.material || '').toLowerCase().includes(term) ||
      (p.color || '').toLowerCase().includes(term);
  }).slice(0, 10);

  if (!results.length) {
    resultsEl.innerHTML = '<li class="header-search-empty">No matching items found</li>';
    return;
  }

  resultsEl.innerHTML = results.map(function(p) {
    var img = p.image || p.img || 'https://via.placeholder.com/80x80/FF6600/ffffff?text=LW';
    var cat = (p.category || p.cat || 'Product').replace(/-/g, ' ');
    var id = p.id != null ? String(p.id) : '';
    var safeId = id.replace(/"/g, '&quot;');
    return '<li class="header-search-item" data-id="' + safeId + '" data-name="' + (p.name || '').replace(/"/g, '&quot;') + '">' +
      '<img class="header-search-thumb" src="' + img + '" alt="' + (p.name || '') + '" onerror="this.src=\'https://via.placeholder.com/80x80/FF6600/ffffff?text=LW\'">' +
      '<div class="header-search-text">' +
        '<div class="header-search-title">' + (p.name || '') + '</div>' +
        '<div class="header-search-meta">' +
          '<span>' + cat + '</span>' +
          ' &bull; ' +
          '<span class="header-search-price">' + formatNaira(p.price || 0) + '</span>' +
        '</div>' +
      '</div>' +
    '</li>';
  }).join('');
}

function initHamburger() {
  var hamburger = document.getElementById('hamburger');
  var navLinks = document.getElementById('navLinks');
  var mobileOverlay = document.getElementById('mobileOverlay');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', function() {
    var open = navLinks.classList.toggle('nav-open');
    hamburger.classList.toggle('active', open);
    if (mobileOverlay) mobileOverlay.classList.toggle('active', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  if (mobileOverlay) {
    mobileOverlay.addEventListener('click', function() {
      navLinks.classList.remove('nav-open');
      hamburger.classList.remove('active');
      mobileOverlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  navLinks.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
      navLinks.classList.remove('nav-open');
      hamburger.classList.remove('active');
      if (mobileOverlay) mobileOverlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

function initContactForm() {
  var form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    var name = (form.querySelector('#name') || {}).value || '';
    var email = (form.querySelector('#email') || {}).value || '';
    var message = (form.querySelector('#message') || {}).value || '';
    name = name.trim(); email = email.trim(); message = message.trim();

    if (!name) { showNotification('Please enter your name', 'error'); return; }
    if (!email || !/^[^@]+@[^@]+\.[a-z]{2,}$/i.test(email)) { showNotification('Please enter a valid email', 'error'); return; }
    if (!message) { showNotification('Please enter a message', 'error'); return; }

    var btn = form.querySelector('button[type="submit"]');
    if (btn) { btn.textContent = 'Sending…'; btn.disabled = true; }

    setTimeout(function() {
      showNotification("Message sent! We'll respond within 24 hours.");
      form.reset();
      if (btn) { btn.textContent = 'Send Message'; btn.disabled = false; }
    }, 1200);
  });
}

function initShowroomForm() {
  var form = document.getElementById('showroomForm');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    var name = form.name ? form.name.value.trim() : '';
    var email = form.email ? form.email.value.trim() : '';
    var date = form.date ? form.date.value : '';
    if (!name || !email || !date) { showNotification('Please fill all required fields', 'error'); return; }
    showNotification('Visit request for ' + date + ' confirmed. We\'ll contact you at ' + email + '.');
    form.reset();
  });
}

function renderDashboard() {
  if (!window.location.pathname.includes('dashboard.html')) return;
  if (!requireAuth(['user', 'admin'])) return;

  var user = _getCurrentUser();
  if (!user) return;

  document.querySelectorAll('.profile-card h3, .dash-name').forEach(function(el) { el.textContent = user.name; });
  document.querySelectorAll('.dash-email').forEach(function(el) { el.textContent = user.email; });

  var savedGrid = document.querySelector('.saved-items-grid');
  if (savedGrid) {
    if (wishlist.length > 0) {
      savedGrid.innerHTML = wishlist.map(function(item) {
        return '<div style="background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,0.08);"><img src="' + item.image + '" alt="' + item.name + '" style="width:100%;height:180px;object-fit:cover;"><div style="padding:12px;"><h4 style="font-size:14px;margin-bottom:6px;">' + item.name + '</h4><p style="color:#f36f21;font-weight:700;margin-bottom:10px;">' + formatNaira(item.price) + '</p><button onclick="addToCart(' + item.id + ', \'' + item.name.replace(/'/g, "\\'") + '\', ' + item.price + ', \'' + item.image + '\')" style="background:#f36f21;color:#fff;border:none;padding:8px 16px;border-radius:6px;cursor:pointer;font-size:12px;font-weight:600;width:100%;">Add to Cart</button></div></div>';
      }).join('');
    } else {
      savedGrid.innerHTML = '<p style="color:#999;text-align:center;grid-column:1/-1;padding:40px;">No saved items yet. <a href="product.html" style="color:#f36f21;">Browse products</a></p>';
    }
  }
}

function buildAutocomplete(input, getMatches, onPick) {
  var container = input.closest('form') || input.closest('.search-input-container') || input.parentElement;
  if (getComputedStyle(container).position === 'static') container.style.position = 'relative';

  var box = document.createElement('ul');
  box.className = 'lw-autocomplete';
  box.style.display = 'none';
  container.appendChild(box);

  var activeIdx = -1;

  function render(q) {
    if (!q) { box.style.display = 'none'; return; }
    var results = getMatches(q);
    if (!results.length) { box.style.display = 'none'; return; }
    activeIdx = -1;
    box.innerHTML = results.map(function(p) {
      var name = p.name;
      var cat = (p.category || p.cat || '').replace(/-/g, ' ');
      var idx = name.toLowerCase().indexOf(q.toLowerCase());
      var hl = idx >= 0
        ? name.slice(0, idx) + '<mark>' + name.slice(idx, idx + q.length) + '</mark>' + name.slice(idx + q.length)
        : name;
      return '<li data-name="' + name.replace(/"/g, '&quot;') + '"><i class="fas fa-search"></i><span class="ac-name">' + hl + '</span><span class="ac-cat">' + cat + '</span></li>';
    }).join('');
    box.style.display = 'block';
  }

  input.addEventListener('input', function() { render(this.value.trim()); });

  input.addEventListener('keydown', function(e) {
    var items = box.querySelectorAll('li');
    if (!items.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      activeIdx = Math.min(activeIdx + 1, items.length - 1);
      items.forEach(function(li, i) { li.classList.toggle('ac-active', i === activeIdx); });
      if (items[activeIdx]) input.value = items[activeIdx].dataset.name;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      activeIdx = Math.max(activeIdx - 1, -1);
      items.forEach(function(li, i) { li.classList.toggle('ac-active', i === activeIdx); });
      if (activeIdx >= 0 && items[activeIdx]) input.value = items[activeIdx].dataset.name;
    } else if (e.key === 'Escape') {
      box.style.display = 'none';
    }
  });

  box.addEventListener('click', function(e) {
    var li = e.target.closest('li');
    if (li) {
      input.value = li.dataset.name;
      box.style.display = 'none';
      onPick(li.dataset.name);
    }
  });

  document.addEventListener('click', function(e) {
    if (!container.contains(e.target)) box.style.display = 'none';
  });
}

function handleNavSearch(e) {
  e.preventDefault();
  var input = document.getElementById('navSearchInput');
  var q = input ? input.value.trim() : '';
  if (!q) return;
  window.location.href = 'product.html?search=' + encodeURIComponent(q);
}

document.addEventListener('DOMContentLoaded', function() {
  updateCartCount();
  updateCartDisplay();
  renderAuthUI();
  renderDashboard();
  if (typeof initGoogleButton === 'function') {
    initGoogleButton();
  }

  if (window.location.pathname.includes('admin.html')) requireAuth(['admin']);

  var signupForm = document.getElementById('signupForm');
  if (signupForm) signupForm.addEventListener('submit', signupHandler);

  var loginForm = document.getElementById('loginForm');
  if (loginForm) loginForm.addEventListener('submit', loginHandler);

  initContactForm();
  initShowroomForm();
  initHamburger();

  var closeCartBtn = document.getElementById('close-cart');
  if (closeCartBtn) closeCartBtn.addEventListener('click', function() { toggleCart(false); });

  var overlay = document.getElementById('overlay');
  if (overlay) overlay.addEventListener('click', function() {
    toggleCart(false);
    if (typeof closeQuickView === 'function') closeQuickView();
  });

  var homeSearch = document.getElementById('homeSearchInput');
  if (homeSearch) {
    homeSearch.addEventListener('keypress', function(e) { if (e.key === 'Enter') handleHomeSearch(); });
    buildAutocomplete(homeSearch, function(q) {
      return getAllProducts().filter(function(p) {
        var lq = q.toLowerCase();
        return p.name.toLowerCase().includes(lq) ||
          (p.category || p.cat || '').toLowerCase().includes(lq) ||
          (p.type || '').toLowerCase().includes(lq);
      }).slice(0, 7);
    }, function(name) {
      window.location.href = 'product.html?search=' + encodeURIComponent(name);
    });
  }

  var navSearch = document.getElementById('navSearchInput');
  if (navSearch) {
    buildAutocomplete(navSearch, function(q) {
      return getAllProducts().filter(function(p) {
        var lq = q.toLowerCase();
        return p.name.toLowerCase().includes(lq) ||
          (p.category || p.cat || '').toLowerCase().includes(lq) ||
          (p.type || '').toLowerCase().includes(lq);
      }).slice(0, 7);
    }, function(name) {
      window.location.href = 'product.html?search=' + encodeURIComponent(name);
    });
  }

  var searchIcon = document.querySelector('.search-icon');
  if (searchIcon) {
    searchIcon.addEventListener('click', function(e) { e.preventDefault(); openSearchOverlay(); });
  }

  var closeSearchBtn = document.getElementById('searchCloseBtn');
  if (closeSearchBtn) closeSearchBtn.addEventListener('click', closeSearchOverlay);

  var overlaySearchInput = document.getElementById('overlaySearchInput');
  if (overlaySearchInput) {
    overlaySearchInput.addEventListener('input', function() { performSearchOverlay(); });
    overlaySearchInput.addEventListener('keydown', function(e) { if (e.key === 'Escape') closeSearchOverlay(); });
  }

  var searchOverlayEl = document.getElementById('searchOverlay');
  if (searchOverlayEl) {
    searchOverlayEl.addEventListener('click', function(e) { if (e.target === this) closeSearchOverlay(); });
  }

  var headerSearchToggle = document.getElementById('headerSearchToggle');
  var headerPanelInput = document.getElementById('headerPanelInput');
  var headerPanelClose = document.getElementById('headerPanelClose');
  var headerPanelResults = document.getElementById('headerPanelResults');
  var headerSearchPanel = document.getElementById('headerSearchPanel');

  if (headerSearchToggle && headerSearchPanel) {
    headerSearchToggle.addEventListener('click', function(e) {
      e.preventDefault();
      var isOpen = headerSearchPanel.classList.contains('open');
      if (isOpen) {
        closeHeaderPanel();
      } else {
        openHeaderPanel();
      }
    });
  }

  if (headerPanelClose) {
    headerPanelClose.addEventListener('click', function(e) {
      e.preventDefault();
      closeHeaderPanel();
    });
  }

  if (headerPanelInput) {
    headerPanelInput.addEventListener('input', performHeaderPanelSearch);
    headerPanelInput.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeHeaderPanel();
      } else if (e.key === 'Enter') {
        var first = headerPanelResults && headerPanelResults.querySelector('.header-search-item');
        if (first) {
          var id = first.getAttribute('data-id');
          if (id) {
            window.location.href = 'product.html?id=' + encodeURIComponent(id);
          } else {
            var term = first.getAttribute('data-name') || headerPanelInput.value;
            window.location.href = 'product.html?search=' + encodeURIComponent(term);
          }
        } else if (headerPanelInput.value.trim()) {
          window.location.href = 'product.html?search=' + encodeURIComponent(headerPanelInput.value.trim());
        }
      }
    });
  }

  if (headerPanelResults) {
    headerPanelResults.addEventListener('click', function(e) {
      var item = e.target.closest('.header-search-item');
      if (!item) return;
      var id = item.getAttribute('data-id');
      if (id) {
        window.location.href = 'product.html?id=' + encodeURIComponent(id);
      } else {
        var term = item.getAttribute('data-name') || '';
        if (term) {
          window.location.href = 'product.html?search=' + encodeURIComponent(term);
        }
      }
    });
  }

  document.addEventListener('click', function(e) {
    var panel = document.getElementById('headerSearchPanel');
    var toggle = document.getElementById('headerSearchToggle');
    if (!panel) return;
    if (!panel.contains(e.target) && (!toggle || !toggle.contains(e.target))) {
      closeHeaderPanel();
    }
  });

  loadHomeProducts();
  initPromoCardsAsProductCards();

  // Initialize hero carousel if present
  var heroSlides = document.querySelectorAll('.hero-bg');
  if (heroSlides.length) {
    showSlide(0);
    if (heroSlides.length > 1) {
      setInterval(nextSlide, 4000);
    }
  }

  var urlParams = new URLSearchParams(window.location.search);
  var searchParam = urlParams.get('search');
  var categoryParam = urlParams.get('category');

  if (searchParam) {
    var searchInput = document.getElementById('searchInput');
    if (searchInput) {
      searchInput.value = searchParam;
      if (typeof searchProducts === 'function') searchProducts();
    }
  }

  if (categoryParam && typeof filterByCategory === 'function') {
    filterByCategory(categoryParam);
  } else if (!searchParam && typeof loadProducts === 'function') {
    loadProducts();
  }
});

(function() {
  var s = document.createElement('style');
  s.textContent = '.hamburger{display:none;flex-direction:column;gap:5px;cursor:pointer;padding:4px;z-index:200;}.hamburger span{display:block;width:24px;height:2px;background:#1a1a1a;transition:all .3s;border-radius:2px;}.hamburger.active span:nth-child(1){transform:translateY(7px) rotate(45deg);}.hamburger.active span:nth-child(2){opacity:0;}.hamburger.active span:nth-child(3){transform:translateY(-7px) rotate(-45deg);}.mobile-overlay{display:none;position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:98;}.mobile-overlay.active{display:block;}.cart-item{display:flex;align-items:flex-start;gap:12px;padding:12px 0;border-bottom:1px solid #f0f0f0;}.cart-item img{width:70px;height:70px;object-fit:cover;border-radius:8px;flex-shrink:0;}.cart-item-info{flex:1;}.cart-item-info h4{font-size:13px;font-weight:600;margin-bottom:4px;}.cart-item-price{font-size:13px;color:#f36f21;font-weight:700;display:block;margin-bottom:6px;}.cart-item-qty{display:flex;align-items:center;gap:8px;}.cart-item-qty button{width:24px;height:24px;border:1px solid #ddd;background:#f9f9f9;border-radius:4px;cursor:pointer;font-size:14px;font-weight:700;}.cart-item-qty span{font-size:13px;font-weight:600;min-width:20px;text-align:center;}.remove-item{cursor:pointer;color:#ccc;transition:color .2s;padding:4px;}.remove-item:hover{color:#e74c3c;}.cart-sidebar{position:fixed;right:-420px;top:0;width:380px;max-width:100vw;height:100vh;background:#fff;z-index:1000;display:flex;flex-direction:column;box-shadow:-5px 0 30px rgba(0,0,0,0.15);transition:right .35s cubic-bezier(.4,0,.2,1);}.cart-sidebar.open,.cart-sidebar.active{right:0;}.cart-header{display:flex;justify-content:space-between;align-items:center;padding:20px 24px;border-bottom:1px solid #f0f0f0;}.cart-header h3{font-size:18px;font-weight:700;}.cart-header button{background:none;border:none;font-size:24px;cursor:pointer;color:#999;transition:color .2s;}.cart-header button:hover{color:#1a1a1a;}.cart-items{flex:1;overflow-y:auto;padding:0 24px;}.cart-footer{padding:20px 24px;border-top:1px solid #f0f0f0;}.total{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;font-size:16px;font-weight:700;}.checkout-btn{width:100%;background:#f36f21;color:#fff;border:none;padding:15px;border-radius:8px;font-size:15px;font-weight:700;cursor:pointer;transition:background .3s;}.checkout-btn:hover{background:#d15810;}.overlay{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:999;display:none;}.overlay.active{display:block;}.empty-msg{text-align:center;color:#999;padding:40px 20px;font-size:14px;}@media(max-width:768px){.hamburger{display:flex;}.nav-links{position:fixed;top:0;left:-100%;width:280px;height:100vh;background:#fff;z-index:101;padding:80px 30px 30px;transition:left .35s;box-shadow:5px 0 30px rgba(0,0,0,0.15);}.nav-links.nav-open{left:0;display:block;}.nav-links ul{flex-direction:column;gap:0;}.nav-links a{display:block;padding:14px 0;font-size:13px;border-bottom:1px solid #f5f5f5;}}';
  document.head.appendChild(s);
})();
