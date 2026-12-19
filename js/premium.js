// ZAZA BOTANICAL — PREMIUM INTERACTIONS

// Product Data
const products = [
    { id: 1, name: "Lavender Dreams", price: 15000, weight: "100g", image: "lavender", description: "Calming lavender essential oil with shea butter for ultimate relaxation. Perfect for evening baths.", rating: 4.9, reviews: 127, category: "Relaxation" },
    { id: 2, name: "Eucalyptus Mint", price: 15000, weight: "100g", image: "mint", description: "Refreshing eucalyptus and peppermint to invigorate and awaken your senses. Great for morning showers.", rating: 4.8, reviews: 93, category: "Invigoration" },
    { id: 3, name: "Rose Garden", price: 18000, weight: "100g", image: "rose", description: "Luxurious rose petals with French pink clay for radiant, glowing skin. Anti-aging properties.", rating: 5.0, reviews: 45, category: "Radiance" },
    { id: 4, name: "Citrus Sunrise", price: 15000, weight: "100g", image: "citrus", description: "Zesty orange and lemon oils with turmeric for skin brightening and even tone.", rating: 4.7, reviews: 88, category: "Brightening" },
    { id: 5, name: "Activated Charcoal", price: 16000, weight: "100g", image: "charcoal", description: "Detoxifying charcoal with tea tree oil for deep cleansing and purifying pores.", rating: 4.9, reviews: 156, category: "Detoxifying" },
    { id: 6, name: "Honey & Oats", price: 16000, weight: "100g", image: "honey", description: "Soothing raw honey and colloidal oatmeal for sensitive skin. Gentle and moisturizing.", rating: 4.8, reviews: 102, category: "Soothing" }
];

// Shopping Cart State
let cart = JSON.parse(localStorage.getItem('zazaCart')) || [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initSearch();
    initCart();
    initProducts();
    initForms();
    initAnimations();
    updateCartUI();
});

// Navigation
function initNavigation() {
    const nav = document.getElementById('mainNav');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    // Scroll behavior
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            nav.style.padding = '1rem 0';
            nav.style.boxShadow = '0 2px 10px rgba(0,0,0,0.08)';
        } else {
            nav.style.padding = '1.5rem 0';
            nav.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });

    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offset = 80;
                    const targetPosition = target.offsetTop - offset;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    navMenu.classList.remove('active');
                    navToggle.classList.remove('active');
                }
            }
        });
    });
}

// Search
function initSearch() {
    const searchBtn = document.getElementById('searchBtn');
    const searchOverlay = document.getElementById('searchOverlay');
    const closeSearch = document.getElementById('closeSearch');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');

    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            searchOverlay.classList.add('active');
            searchInput.focus();
        });
    }

    if (closeSearch) {
        closeSearch.addEventListener('click', () => {
            searchOverlay.classList.remove('active');
            searchInput.value = '';
            searchResults.innerHTML = '';
        });
    }

    // Close on escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            searchOverlay.classList.remove('active');
        }
    });

    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            
            if (query.length < 2) {
                searchResults.innerHTML = '';
                return;
            }

            const matches = products.filter(p => 
                p.name.toLowerCase().includes(query) || 
                p.description.toLowerCase().includes(query) ||
                p.category.toLowerCase().includes(query)
            );

            if (matches.length === 0) {
                searchResults.innerHTML = '<div style="padding: 2rem; text-align: center; color: rgba(255,255,255,0.6);">No products found</div>';
                return;
            }

            searchResults.innerHTML = matches.map(product => `
                <div class="search-result" style="padding: 1rem; border-bottom: 1px solid rgba(255,255,255,0.1); cursor: pointer; color: white;" onclick="scrollToProduct(${product.id})">
                    <div style="font-weight: 600; margin-bottom: 0.25rem;">${product.name}</div>
                    <div style="font-size: 0.875rem; opacity: 0.7;">${product.category} — UGX ${formatPrice(product.price)}</div>
                </div>
            `).join('');
        });
    }
}

window.scrollToProduct = function(productId) {
    const searchOverlay = document.getElementById('searchOverlay');
    searchOverlay.classList.remove('active');
    
    const productCard = document.querySelector(`[data-id="${productId}"]`);
    if (productCard) {
        productCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Highlight effect
        productCard.style.animation = 'pulse 0.5s ease-in-out';
        setTimeout(() => {
            productCard.style.animation = '';
        }, 500);
    }
};

// Cart Functions
function initCart() {
    const cartBtn = document.getElementById('cartBtn');
    const cartDrawer = document.getElementById('cartDrawer');
    const closeCart = document.getElementById('closeCart');
    const continueShoppingBtn = document.getElementById('continueShoppingBtn');
    const checkoutBtn = document.getElementById('checkoutBtn');

    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            cartDrawer.classList.add('active');
        });
    }

    if (closeCart) {
        closeCart.addEventListener('click', () => {
            cartDrawer.classList.remove('active');
        });
    }

    if (continueShoppingBtn) {
        continueShoppingBtn.addEventListener('click', () => {
            cartDrawer.classList.remove('active');
        });
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', openCheckout);
    }
}

function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    // Update count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    }

    // Update items
    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="cart-drawer__empty">Your bag is empty</p>';
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item" style="display: flex; gap: 1rem; padding: 1rem 0; border-bottom: 1px solid var(--color-sand);">
                    <div style="width: 80px; height: 80px; background: var(--color-sand); border-radius: 4px;"></div>
                    <div style="flex: 1;">
                        <div style="font-weight: 600; margin-bottom: 0.5rem;">${item.name}</div>
                        <div style="color: var(--color-botanical); font-weight: 600; margin-bottom: 0.5rem;">UGX ${formatPrice(item.price)}</div>
                        <div style="display: flex; align-items: center; gap: 0.75rem;">
                            <button onclick="updateQuantity(${item.id}, -1)" style="width: 28px; height: 28px; border: 1px solid var(--color-sand); border-radius: 2px; display: flex; align-items: center; justify-content: center;">−</button>
                            <span style="font-weight: 600;">${item.quantity}</span>
                            <button onclick="updateQuantity(${item.id}, 1)" style="width: 28px; height: 28px; border: 1px solid var(--color-sand); border-radius: 2px; display: flex; align-items: center; justify-content: center;">+</button>
                            <button onclick="removeFromCart(${item.id})" style="margin-left: auto; color: var(--color-caramel); text-decoration: underline; font-size: 0.875rem;">Remove</button>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    }

    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (cartTotal) {
        cartTotal.textContent = `UGX ${formatPrice(total)}`;
    }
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
    showNotification(`${name} added to your bag`);
}

window.updateQuantity = function(id, change) {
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
};

window.removeFromCart = function(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartUI();
    showNotification('Item removed from bag');
};

function saveCart() {
    localStorage.setItem('zazaCart', JSON.stringify(cart));
}

// Products
function initProducts() {
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter__btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterButtons.forEach(b => b.classList.remove('filter__btn--active'));
            e.target.classList.add('filter__btn--active');

            const filter = e.target.dataset.filter;
            const products = document.querySelectorAll('.product');

            products.forEach(product => {
                if (filter === 'all') {
                    product.style.display = 'block';
                } else {
                    const category = product.dataset.category;
                    product.style.display = category === filter ? 'block' : 'none';
                }
            });
        });
    });

    // Add to cart buttons
    document.querySelectorAll('.btn-add-cart').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            const name = this.dataset.name;
            const price = parseInt(this.dataset.price);
            const image = this.dataset.image;

            addToCart(id, name, price, image);

            // Visual feedback
            this.textContent = 'Added ✓';
            this.style.backgroundColor = 'var(--color-charcoal)';
            setTimeout(() => {
                this.textContent = 'Add to Bag';
                this.style.backgroundColor = '';
            }, 2000);
        });
    });

    // Quick view
    document.querySelectorAll('.product__quick-view').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const productId = parseInt(this.dataset.id);
            showQuickView(productId);
        });
    });
}

function showQuickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('quickViewModal');
    const content = document.getElementById('quickViewContent');

    content.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: start;">
            <div>
                <div style="aspect-ratio: 3/4; background: var(--color-sand); border-radius: 4px;"></div>
            </div>
            <div>
                <span style="font-size: 0.75rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--color-caramel); display: block; margin-bottom: 0.5rem;">${product.category}</span>
                <h2 style="font-size: 2.5rem; margin-bottom: 1rem;">${product.name}</h2>
                <div style="color: var(--color-caramel); margin-bottom: 1rem;">★★★★★ <span style="color: var(--color-charcoal); opacity: 0.6;">(${product.reviews})</span></div>
                <div style="font-family: var(--font-heading); font-size: 2rem; font-weight: 600; color: var(--color-botanical); margin-bottom: 2rem;">UGX ${formatPrice(product.price)}</div>
                <p style="line-height: 1.8; color: var(--color-charcoal); opacity: 0.8; margin-bottom: 2rem;">${product.description}</p>
                <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 2rem;">
                    <label style="font-weight: 600;">Quantity:</label>
                    <button class="quantity-btn" onclick="changeModalQuantity(-1)" style="width: 36px; height: 36px; border: 1.5px solid var(--color-sand); border-radius: 2px; display: flex; align-items: center; justify-content: center; font-size: 1.25rem;">−</button>
                    <span id="modalQuantity" style="font-weight: 600; min-width: 30px; text-align: center;">1</span>
                    <button class="quantity-btn" onclick="changeModalQuantity(1)" style="width: 36px; height: 36px; border: 1.5px solid var(--color-sand); border-radius: 2px; display: flex; align-items: center; justify-content: center; font-size: 1.25rem;">+</button>
                </div>
                <button class="btn btn--primary btn--full" onclick="addFromModal(${product.id}, '${product.name}', ${product.price}, '${product.image}')">
                    Add to Bag — UGX ${formatPrice(product.price)}
                </button>
            </div>
        </div>
    `;

    modal.classList.add('active');

    // Close on backdrop click
    const backdrop = modal.querySelector('.modal__backdrop');
    if (backdrop) {
        backdrop.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }

    // Close button
    const closeBtn = modal.querySelector('.modal__close');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }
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
    document.getElementById('quickViewModal').classList.remove('active');
    document.getElementById('cartDrawer').classList.add('active');
};

// Checkout
function openCheckout() {
    if (cart.length === 0) {
        showNotification('Your bag is empty');
        return;
    }

    const modal = document.getElementById('checkoutModal');
    const summary = document.getElementById('checkoutSummary');
    const total = document.getElementById('checkoutTotal');

    // Build summary
    summary.innerHTML = cart.map(item => `
        <div style="display: flex; justify-content: space-between; padding: 0.75rem 0; border-bottom: 1px solid var(--color-sand);">
            <span>${item.name} × ${item.quantity}</span>
            <span>UGX ${formatPrice(item.price * item.quantity)}</span>
        </div>
    `).join('');

    // Update total
    const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    total.textContent = `UGX ${formatPrice(cartTotal)}`;

    modal.classList.add('active');
    document.getElementById('cartDrawer').classList.remove('active');

    // Close on backdrop click
    const backdrop = modal.querySelector('.modal__backdrop');
    if (backdrop) {
        backdrop.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }

    // Close button
    const closeBtn = modal.querySelector('.modal__close');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }
}

// Forms
function initForms() {
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const btn = this.querySelector('button[type="submit"]');
            btn.textContent = 'Sending...';
            btn.disabled = true;

            setTimeout(() => {
                showNotification('Thank you for your message! We\'ll get back to you soon.');
                this.reset();
                btn.textContent = 'Send Message';
                btn.disabled = false;
            }, 1500);
        });
    }

    // Newsletter form
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            showNotification('Successfully subscribed to our newsletter!');
            this.reset();
        });
    }

    // Checkout form
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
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

            const btn = this.querySelector('button[type="submit"]');
            btn.textContent = 'Processing...';
            btn.disabled = true;

            setTimeout(() => {
                cart = [];
                saveCart();
                updateCartUI();

                showNotification('Order placed successfully! We\'ll contact you shortly.');
                
                document.getElementById('checkoutModal').classList.remove('active');
                
                this.reset();
                btn.textContent = 'Place Order';
                btn.disabled = false;

                alert(`Thank you for your order!\n\nOrder Total: UGX ${formatPrice(orderData.total)}\n\nWe'll contact you at ${orderData.customer.phone} to confirm delivery details.\n\n— ZAZA Botanical`);
            }, 2000);
        });
    }
}

// Animations
function initAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Observe elements
    document.querySelectorAll('.section-header, .product, .promise__item, .process__step, .testimonial, .ingredient').forEach(el => {
        observer.observe(el);
    });
}

// Utility Functions
function formatPrice(price) {
    return price.toLocaleString('en-UG');
}

function showNotification(message) {
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }

    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        padding: 1rem 1.5rem;
        background-color: var(--color-botanical);
        color: var(--color-white);
        border-radius: 4px;
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        animation: slideUp 0.3s ease-out;
        font-size: 0.9375rem;
        font-weight: 500;
    `;

    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideUp {
                from {
                    transform: translateY(100px);
                    opacity: 0;
                }
                to {
                    transform: translateY(0);
                    opacity: 1;
                }
            }
            @keyframes slideDown {
                from {
                    transform: translateY(0);
                    opacity: 1;
                }
                to {
                    transform: translateY(100px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideDown 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Save cart on page unload
window.addEventListener('beforeunload', saveCart);

console.log('%c🌿 ZAZA BOTANICAL', 'color: #183D30; font-size: 20px; font-weight: bold; font-family: serif;');
console.log('%cPremium botanical soaps from Uganda', 'color: #B78A61; font-size: 14px;');
