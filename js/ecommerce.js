// ZAZA Botanical E-Commerce Features

// Shopping Cart State
let cart = JSON.parse(localStorage.getItem('zazaCart')) || [];

// Product Data
const products = [
    { id: 1, name: "Lavender Dreams", price: 15000, weight: "100g", image: "lavender", description: "Calming lavender essential oil with shea butter for ultimate relaxation. Perfect for evening baths.", rating: 4.9, reviews: 127 },
    { id: 2, name: "Eucalyptus Mint", price: 15000, weight: "100g", image: "mint", description: "Refreshing eucalyptus and peppermint to invigorate and awaken your senses. Great for morning showers.", rating: 4.8, reviews: 93 },
    { id: 3, name: "Rose Garden", price: 18000, weight: "100g", image: "rose", description: "Luxurious rose petals with French pink clay for radiant, glowing skin. Anti-aging properties.", rating: 5.0, reviews: 45 },
    { id: 4, name: "Citrus Sunrise", price: 15000, weight: "100g", image: "citrus", description: "Zesty orange and lemon oils with turmeric for skin brightening and even tone.", rating: 4.7, reviews: 88 },
    { id: 5, name: "Activated Charcoal", price: 16000, weight: "100g", image: "charcoal", description: "Detoxifying charcoal with tea tree oil for deep cleansing and purifying pores.", rating: 4.9, reviews: 156 },
    { id: 6, name: "Honey & Oats", price: 16000, weight: "100g", image: "honey", description: "Soothing raw honey and colloidal oatmeal for sensitive skin. Gentle and moisturizing.", rating: 4.8, reviews: 102 },
    { id: 7, name: "Shea Butter Luxury", price: 17000, weight: "100g", image: "shea", description: "Rich African shea butter with coconut oil for intense hydration and silky smooth skin.", rating: 4.9, reviews: 67 },
    { id: 8, name: "Tea Tree Fresh", price: 15000, weight: "100g", image: "teatree", description: "Pure tea tree oil with eucalyptus for natural antibacterial cleansing. Perfect for acne-prone skin.", rating: 4.7, reviews: 74 }
];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateCartUI();
    initializeEventListeners();
});

// Initialize Event Listeners
function initializeEventListeners() {
    // Cart button
    document.getElementById('cartBtn')?.addEventListener('click', openCart);
    document.getElementById('closeCart')?.addEventListener('click', closeCart);
    document.getElementById('continueShoppingBtn')?.addEventListener('click', closeCart);
    document.getElementById('checkoutBtn')?.addEventListener('click', openCheckout);

    // Search button
    document.getElementById('searchBtn')?.addEventListener('click', openSearch);
    document.getElementById('closeSearch')?.addEventListener('click', closeSearch);
    document.getElementById('searchInput')?.addEventListener('input', handleSearch);

    // Add to cart buttons
    document.querySelectorAll('.btn-add-cart').forEach(btn => {
        btn.addEventListener('click', handleAddToCart);
    });

    // Product filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', handleFilter);
    });

    // Quick view buttons
    document.querySelectorAll('.quick-view').forEach(btn => {
        btn.addEventListener('click', handleQuickView);
    });

    // Modal close buttons
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', closeModals);
    });

    // Click outside modals to close
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModals();
        });
    });

    // Contact form
    document.getElementById('contactForm')?.addEventListener('submit', handleContactForm);

    // Newsletter form
    document.getElementById('newsletterForm')?.addEventListener('submit', handleNewsletter);

    // Checkout form
    document.getElementById('checkoutForm')?.addEventListener('submit', handleCheckout);
}

// Shopping Cart Functions
function handleAddToCart(e) {
    const btn = e.currentTarget;
    const productId = parseInt(btn.dataset.id);
    const productName = btn.dataset.name;
    const productPrice = parseInt(btn.dataset.price);
    const productImage = btn.dataset.image;

    addToCart(productId, productName, productPrice, productImage);

    // Visual feedback
    btn.textContent = 'Added! ✓';
    btn.style.backgroundColor = '#27ae60';
    setTimeout(() => {
        btn.textContent = 'Add to Cart';
        btn.style.backgroundColor = '';
    }, 2000);

    showNotification(`${productName} added to cart!`, 'success');
}

function addToCart(id, name, price, image, quantity = 1) {
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ id, name, price, image, quantity });
    }

    saveCart();
    updateCartUI();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartUI();
    showNotification('Item removed from cart', 'info');
}

function updateQuantity(id, change) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

function saveCart() {
    localStorage.setItem('zazaCart', JSON.stringify(cart));
}

function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'block' : 'none';
    }

    // Update cart items
    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item" data-id="${item.id}">
                    <div class="cart-item-image placeholder ${item.image}">
                        ${getEmojiForImage(item.image)}
                    </div>
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">UGX ${formatPrice(item.price)}</div>
                        <div class="cart-item-quantity">
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                            <span class="quantity-value">${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                </div>
            `).join('');
        }
    }

    // Update cart total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (cartTotal) {
        cartTotal.textContent = `UGX ${formatPrice(total)}`;
    }
}

function getEmojiForImage(image) {
    const emojiMap = {
        lavender: '🌸',
        mint: '🍃',
        rose: '🌹',
        citrus: '🍊',
        charcoal: '⚫',
        honey: '🍯',
        shea: '🥥',
        teatree: '🌱'
    };
    return emojiMap[image] || '🧼';
}

function formatPrice(price) {
    return price.toLocaleString('en-UG');
}

function openCart() {
    document.getElementById('cartSidebar')?.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    document.getElementById('cartSidebar')?.classList.remove('active');
    document.body.style.overflow = '';
}

// Search Functions
function openSearch() {
    document.getElementById('searchOverlay')?.classList.add('active');
    document.getElementById('searchInput')?.focus();
}

function closeSearch() {
    document.getElementById('searchOverlay')?.classList.remove('active');
    document.getElementById('searchInput').value = '';
    document.getElementById('searchResults').innerHTML = '';
}

function handleSearch(e) {
    const query = e.target.value.toLowerCase();
    const results = document.getElementById('searchResults');

    if (query.length < 2) {
        results.innerHTML = '';
        return;
    }

    const matches = products.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query)
    );

    if (matches.length === 0) {
        results.innerHTML = '<div style="padding: 20px; text-align: center; color: #999;">No products found</div>';
        return;
    }

    results.innerHTML = matches.map(product => `
        <div class="search-result-item" onclick="scrollToProduct(${product.id})">
            <div class="cart-item-image placeholder ${product.image}" style="width: 60px; height: 60px; border-radius: 8px;">
                ${getEmojiForImage(product.image)}
            </div>
            <div class="search-result-info">
                <h4>${product.name}</h4>
                <p>UGX ${formatPrice(product.price)} - ${product.description.substring(0, 50)}...</p>
            </div>
        </div>
    `).join('');
}

function scrollToProduct(productId) {
    closeSearch();
    const productCard = document.querySelector(`[data-id="${productId}"]`);
    if (productCard) {
        productCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        productCard.style.animation = 'pulse 0.5s ease-in-out';
    }
}

// Filter Functions
function handleFilter(e) {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => btn.classList.remove('active'));
    e.currentTarget.classList.add('active');

    const filter = e.currentTarget.dataset.filter;
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        if (filter === 'all') {
            card.style.display = 'block';
        } else {
            const category = card.dataset.category;
            card.style.display = category === filter ? 'block' : 'none';
        }
    });
}

// Quick View Functions
function handleQuickView(e) {
    const productId = parseInt(e.currentTarget.dataset.id);
    const product = products.find(p => p.id === productId);
    
    if (!product) return;

    const modal = document.getElementById('quickViewModal');
    const content = document.getElementById('quickViewContent');

    content.innerHTML = `
        <div class="modal-product">
            <div class="modal-product-image">
                <div class="cart-item-image placeholder ${product.image}" style="width: 100%; height: 400px; border-radius: 8px;">
                    ${getEmojiForImage(product.image)}
                </div>
            </div>
            <div class="modal-product-info">
                <h2>${product.name}</h2>
                <div class="product-rating">⭐ ${product.rating} (${product.reviews} reviews)</div>
                <div class="modal-product-price">UGX ${formatPrice(product.price)}</div>
                <div class="product-meta">
                    <span class="product-weight">Weight: ${product.weight}</span>
                </div>
                <p class="modal-product-description">${product.description}</p>
                <div class="modal-quantity">
                    <label>Quantity:</label>
                    <button class="quantity-btn" onclick="changeModalQuantity(-1)">−</button>
                    <span class="quantity-value" id="modalQuantity">1</span>
                    <button class="quantity-btn" onclick="changeModalQuantity(1)">+</button>
                </div>
                <button class="btn btn-primary btn-full" onclick="addFromModal(${product.id}, '${product.name}', ${product.price}, '${product.image}')">
                    Add to Cart - UGX ${formatPrice(product.price)}
                </button>
            </div>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

window.changeModalQuantity = function(change) {
    const quantityEl = document.getElementById('modalQuantity');
    let quantity = parseInt(quantityEl.textContent);
    quantity = Math.max(1, quantity + change);
    quantityEl.textContent = quantity;
};

window.addFromModal = function(id, name, price, image) {
    const quantity = parseInt(document.getElementById('modalQuantity').textContent);
    addToCart(id, name, price, image, quantity);
    closeModals();
    openCart();
    showNotification(`${quantity}x ${name} added to cart!`, 'success');
};

// Checkout Functions
function openCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }

    const modal = document.getElementById('checkoutModal');
    const summary = document.getElementById('checkoutSummary');
    const total = document.getElementById('checkoutTotal');

    // Build summary
    summary.innerHTML = cart.map(item => `
        <div class="checkout-summary-item">
            <span>${item.name} × ${item.quantity}</span>
            <span>UGX ${formatPrice(item.price * item.quantity)}</span>
        </div>
    `).join('');

    // Update total
    const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    total.textContent = `UGX ${formatPrice(cartTotal)}`;

    modal.classList.add('active');
    closeCart();
}

function handleCheckout(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const orderData = {
        customer: {
            name: formData.get('fullname'),
            phone: formData.get('phone'),
            email: formData.get('email'),
            address: formData.get('address'),
            city: formData.get('city')
        },
        items: cart,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        payment: formData.get('payment'),
        date: new Date().toISOString()
    };

    console.log('Order placed:', orderData);

    // Simulate order processing
    const btn = e.target.querySelector('button[type="submit"]');
    btn.textContent = 'Processing Order...';
    btn.disabled = true;

    setTimeout(() => {
        // Clear cart
        cart = [];
        saveCart();
        updateCartUI();

        // Show success
        showNotification('Order placed successfully! We\'ll contact you shortly.', 'success');
        
        // Close modal
        closeModals();
        
        // Reset form
        e.target.reset();
        btn.textContent = 'Place Order';
        btn.disabled = false;

        // Show order confirmation
        alert(`Thank you for your order!\n\nOrder Total: UGX ${formatPrice(orderData.total)}\n\nWe'll contact you at ${orderData.customer.phone} to confirm delivery details.\n\nPayment Method: ${orderData.payment}\n\n- ZAZA Botanicals`);
    }, 2000);
}

// Modal Functions
function closeModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
    document.body.style.overflow = '';
}

// Form Handlers
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        inquiryType: formData.get('inquiry-type'),
        message: formData.get('message')
    };

    console.log('Contact form submitted:', data);

    // Simulate submission
    const btn = e.target.querySelector('button[type="submit"]');
    btn.textContent = 'Sending...';
    btn.disabled = true;

    setTimeout(() => {
        showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
        e.target.reset();
        btn.textContent = 'Send Message';
        btn.disabled = false;
    }, 1500);
}

function handleNewsletter(e) {
    e.preventDefault();
    
    const email = e.target.querySelector('input[type="email"]').value;
    console.log('Newsletter subscription:', email);

    showNotification('Successfully subscribed to our newsletter!', 'success');
    e.target.reset();
}

// Notification System
function showNotification(message, type = 'info') {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    const bgColors = {
        success: '#27ae60',
        error: '#e74c3c',
        info: '#3498db',
        warning: '#f39c12'
    };

    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: ${bgColors[type] || bgColors.info};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        max-width: 350px;
        font-weight: 500;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Make functions global for inline onclick handlers
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.scrollToProduct = scrollToProduct;

// Save cart on page unload
window.addEventListener('beforeunload', saveCart);

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // ESC to close modals
    if (e.key === 'Escape') {
        closeModals();
        closeCart();
        closeSearch();
    }
    
    // Ctrl/Cmd + K to open search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        openSearch();
    }
});

// Add to CSS animations if not present
if (!document.querySelector('#notification-animation-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-animation-styles';
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
        }
    `;
    document.head.appendChild(style);
}

console.log('%c🌿 ZAZA Botanical E-Commerce Ready! 🌿', 'color: #2d5016; font-size: 18px; font-weight: bold;');
console.log('%c🛍️ Shopping cart, search, and checkout features active', 'color: #8b7355; font-size: 14px;');
