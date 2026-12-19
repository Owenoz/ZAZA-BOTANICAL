// ZAZA Botanical - Clean Theme System

// Theme Management
class ThemeManager {
    constructor() {
        this.theme = localStorage.getItem('zazaTheme') || 'light';
        this.init();
    }

    init() {
        this.applyTheme(this.theme);
        
        const toggleBtn = document.getElementById('themeToggle');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => this.toggleTheme());
        }

        this.updateThemeIcon();
    }

    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        this.applyTheme(this.theme);
        localStorage.setItem('zazaTheme', this.theme);
        
        showNotification(
            `${this.theme === 'dark' ? '🌙 Dark' : '☀️ Light'} theme activated`,
            'info'
        );
    }

    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        this.updateThemeIcon();
    }

    updateThemeIcon() {
        const icon = document.querySelector('.theme-icon');
        if (icon) {
            icon.textContent = this.theme === 'dark' ? '☀️' : '🌙';
        }
    }
}

// Scroll Progress Bar
class ScrollProgress {
    constructor() {
        this.progressBar = document.getElementById('scrollProgress');
        this.init();
    }

    init() {
        if (!this.progressBar) return;
        
        window.addEventListener('scroll', () => this.updateProgress());
        this.updateProgress();
    }

    updateProgress() {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        this.progressBar.style.width = scrolled + '%';
    }
}

// Enhanced Button Effects
class ButtonEffects {
    constructor() {
        this.addRippleEffect();
    }

    addRippleEffect() {
        const buttons = document.querySelectorAll('.btn-primary, .btn-add-cart, .btn-secondary');
        
        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.createRipple(e);
            });
        });
    }

    createRipple(e) {
        const button = e.currentTarget;
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            left: ${x}px;
            top: ${y}px;
            transform: scale(0);
            animation: rippleEffect 0.6s ease-out;
            pointer-events: none;
        `;

        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);

        if (!document.querySelector('#ripple-animation')) {
            const style = document.createElement('style');
            style.id = 'ripple-animation';
            style.textContent = `
                @keyframes rippleEffect {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        setTimeout(() => ripple.remove(), 600);
    }
}

// Product Card Sparkle on Hover
class ProductSparkle {
    constructor() {
        this.addSparkleEffect();
    }

    addSparkleEffect() {
        const productCards = document.querySelectorAll('.product-card');
        
        productCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.createSparkle(card);
            });
        });
    }

    createSparkle(card) {
        const sparkle = document.createElement('div');
        sparkle.textContent = '✨';
        sparkle.style.cssText = `
            position: absolute;
            top: 15px;
            right: 15px;
            font-size: 1.5rem;
            animation: sparkleEffect 1s ease-out forwards;
            pointer-events: none;
            z-index: 100;
        `;
        
        card.style.position = 'relative';
        card.appendChild(sparkle);
        
        if (!document.querySelector('#sparkle-animation')) {
            const style = document.createElement('style');
            style.id = 'sparkle-animation';
            style.textContent = `
                @keyframes sparkleEffect {
                    0% {
                        transform: scale(0) rotate(0deg);
                        opacity: 0;
                    }
                    50% {
                        transform: scale(1.5) rotate(180deg);
                        opacity: 1;
                    }
                    100% {
                        transform: scale(0) rotate(360deg);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        setTimeout(() => sparkle.remove(), 1000);
    }
}

// Smooth Navbar on Scroll
class NavbarEffects {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.init();
    }

    init() {
        if (!this.navbar) return;
        
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 50) {
                this.navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
            } else {
                this.navbar.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
            }
        });
    }
}

// Initialize all features
document.addEventListener('DOMContentLoaded', () => {
    // Core features
    new ThemeManager();
    new ScrollProgress();
    new ButtonEffects();
    new ProductSparkle();
    new NavbarEffects();

    // Ensure all content is visible
    document.querySelectorAll('section, .section-header, .product-card, .feature-card').forEach(el => {
        el.style.opacity = '1';
        el.style.visibility = 'visible';
        el.style.transform = 'none';
    });

    console.log('%c🌟 ZAZA Botanical - Premium Theme Loaded!', 'color: #d4af37; font-size: 18px; font-weight: bold;');
    console.log('%c✨ All features active', 'color: #4a7a28; font-size: 14px;');
});

// Save theme preference
window.addEventListener('beforeunload', () => {
    const theme = document.documentElement.getAttribute('data-theme');
    localStorage.setItem('zazaTheme', theme);
});
