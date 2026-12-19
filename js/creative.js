/* =========================================
   ZAZA BOTANICAL - CREATIVE INTERACTIONS
   Smooth animations and sophisticated effects
   ========================================= */

// =========================================
// SMOOTH SCROLL & HEADER BEHAVIOR
// =========================================
let lastScrollTop = 0;
const header = document.querySelector('.site-header');
const scrollThreshold = 100;

window.addEventListener('scroll', () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  
  // Hide/show header on scroll
  if (scrollTop > scrollThreshold) {
    if (scrollTop > lastScrollTop) {
      header.classList.add('hidden');
    } else {
      header.classList.remove('hidden');
    }
  }
  
  lastScrollTop = scrollTop;
});

// =========================================
// PARALLAX EFFECTS
// =========================================
const parallaxElements = document.querySelectorAll('[data-parallax]');

window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  
  parallaxElements.forEach(element => {
    const speed = element.dataset.parallax || 0.5;
    const yPos = -(scrolled * speed);
    element.style.transform = `translateY(${yPos}px)`;
  });
});

// =========================================
// INTERSECTION OBSERVER - FADE IN
// =========================================
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -100px 0px'
};

const fadeInObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Apply fade-in to key elements
document.addEventListener('DOMContentLoaded', () => {
  const fadeElements = document.querySelectorAll('.product-card, .value-card, .story-content');
  
  fadeElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    fadeInObserver.observe(el);
  });
});

// =========================================
// PRODUCT CARD HOVER EFFECTS
// =========================================
document.addEventListener('DOMContentLoaded', () => {
  const productCards = document.querySelectorAll('.product-card');
  
  productCards.forEach(card => {
    const image = card.querySelector('.product-image img');
    
    card.addEventListener('mouseenter', () => {
      // Subtle tilt effect
      card.style.transform = 'translateY(-8px) rotateX(2deg)';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
    
    // Mouse move parallax within card
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;
      
      if (image) {
        image.style.transform = `scale(1.05) translateX(${rotateY}px) translateY(${rotateX}px)`;
      }
    });
    
    card.addEventListener('mouseleave', () => {
      if (image) {
        image.style.transform = '';
      }
    });
  });
});

// =========================================
// FLOATING BADGES ANIMATION
// =========================================
document.addEventListener('DOMContentLoaded', () => {
  const badges = document.querySelectorAll('.floating-badge');
  
  badges.forEach((badge, index) => {
    // Add random subtle movement
    setInterval(() => {
      const randomX = (Math.random() - 0.5) * 10;
      const randomY = (Math.random() - 0.5) * 10;
      badge.style.transform = `translate(${randomX}px, ${randomY}px) rotate(${randomX / 2}deg)`;
    }, 2000 + index * 500);
  });
});

// =========================================
// SMOOTH BUTTON INTERACTIONS
// =========================================
document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.btn, .btn-add-cart');
  
  buttons.forEach(button => {
    // Ripple effect on click
    button.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      ripple.style.position = 'absolute';
      ripple.style.borderRadius = '50%';
      ripple.style.background = 'rgba(255, 255, 255, 0.5)';
      ripple.style.transform = 'scale(0)';
      ripple.style.animation = 'ripple 0.6s ease-out';
      ripple.style.pointerEvents = 'none';
      
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      
      setTimeout(() => ripple.remove(), 600);
    });
  });
});

// Add ripple animation to stylesheet dynamically
const style = document.createElement('style');
style.textContent = `
  @keyframes ripple {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// =========================================
// SCROLL PROGRESS INDICATOR
// =========================================
document.addEventListener('DOMContentLoaded', () => {
  const progressBar = document.createElement('div');
  progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 2px;
    background: linear-gradient(90deg, #183D30, #B78A61);
    width: 0%;
    z-index: 9999;
    transition: width 0.1s ease;
  `;
  document.body.appendChild(progressBar);
  
  window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
  });
});

// =========================================
// LAZY LOAD IMAGES
// =========================================
document.addEventListener('DOMContentLoaded', () => {
  const images = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        observer.unobserve(img);
      }
    });
  });
  
  images.forEach(img => imageObserver.observe(img));
});

// =========================================
// SECTION BACKGROUND COLOR TRANSITIONS
// =========================================
document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('section[data-bg-color]');
  
  const colorObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const color = entry.target.dataset.bgColor;
        document.body.style.backgroundColor = color;
      }
    });
  }, { threshold: 0.5 });
  
  sections.forEach(section => colorObserver.observe(section));
});

// =========================================
// MAGNETIC BUTTONS (SUBTLE ATTRACTION)
// =========================================
document.addEventListener('DOMContentLoaded', () => {
  const magneticButtons = document.querySelectorAll('.btn-primary, .icon-button');
  
  magneticButtons.forEach(button => {
    button.addEventListener('mousemove', (e) => {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      button.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
    
    button.addEventListener('mouseleave', () => {
      button.style.transform = '';
    });
  });
});

// =========================================
// STATS COUNTER ANIMATION
// =========================================
function animateCounter(element, target) {
  const duration = 2000;
  const start = 0;
  const startTime = performance.now();
  
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing function
    const easeOutQuart = 1 - Math.pow(1 - progress, 4);
    const current = Math.floor(start + (target - start) * easeOutQuart);
    
    element.textContent = current + (element.dataset.suffix || '');
    
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = target + (element.dataset.suffix || '');
    }
  }
  
  requestAnimationFrame(update);
}

document.addEventListener('DOMContentLoaded', () => {
  const statNumbers = document.querySelectorAll('.stat-number');
  
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
        const target = parseInt(entry.target.dataset.count);
        animateCounter(entry.target, target);
        entry.target.classList.add('counted');
      }
    });
  }, { threshold: 0.5 });
  
  statNumbers.forEach(stat => statsObserver.observe(stat));
});

// =========================================
// CURSOR ENHANCEMENT (DESKTOP ONLY)
// =========================================
if (window.innerWidth > 1024) {
  document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.createElement('div');
    cursor.style.cssText = `
      position: fixed;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #183D30;
      pointer-events: none;
      z-index: 10000;
      mix-blend-mode: difference;
      transition: transform 0.2s ease, opacity 0.3s ease;
      opacity: 0;
    `;
    document.body.appendChild(cursor);
    
    const cursorOuter = document.createElement('div');
    cursorOuter.style.cssText = `
      position: fixed;
      width: 40px;
      height: 40px;
      border: 1px solid #183D30;
      border-radius: 50%;
      pointer-events: none;
      z-index: 10000;
      mix-blend-mode: difference;
      transition: transform 0.15s ease, opacity 0.3s ease;
      opacity: 0;
    `;
    document.body.appendChild(cursorOuter);
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let outerX = 0, outerY = 0;
    
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.opacity = '1';
      cursorOuter.style.opacity = '0.5';
    });
    
    document.addEventListener('mouseleave', () => {
      cursor.style.opacity = '0';
      cursorOuter.style.opacity = '0';
    });
    
    function animateCursor() {
      // Smooth follow
      cursorX += (mouseX - cursorX) * 0.2;
      cursorY += (mouseY - cursorY) * 0.2;
      outerX += (mouseX - outerX) * 0.1;
      outerY += (mouseY - outerY) * 0.1;
      
      cursor.style.transform = `translate(${cursorX - 5}px, ${cursorY - 5}px)`;
      cursorOuter.style.transform = `translate(${outerX - 20}px, ${outerY - 20}px)`;
      
      requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
    
    // Expand on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .product-card');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.transform = `translate(${cursorX - 5}px, ${cursorY - 5}px) scale(2)`;
        cursorOuter.style.transform = `translate(${outerX - 20}px, ${outerY - 20}px) scale(1.5)`;
      });
      
      el.addEventListener('mouseleave', () => {
        cursor.style.transform = `translate(${cursorX - 5}px, ${cursorY - 5}px) scale(1)`;
        cursorOuter.style.transform = `translate(${outerX - 20}px, ${outerY - 20}px) scale(1)`;
      });
    });
  });
}

// =========================================
// PERFORMANCE OPTIMIZATION
// =========================================

// Debounce function for performance
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Throttle function for scroll events
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// Use throttled scroll for better performance
const throttledScroll = throttle(() => {
  // Scroll-based animations here
}, 16); // ~60fps

window.addEventListener('scroll', throttledScroll);

// =========================================
// ACCESSIBILITY ENHANCEMENTS
// =========================================
document.addEventListener('DOMContentLoaded', () => {
  // Respect reduced motion preferences
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (prefersReducedMotion) {
    document.body.classList.add('reduce-motion');
    
    // Add CSS to disable animations
    const style = document.createElement('style');
    style.textContent = `
      .reduce-motion *,
      .reduce-motion *::before,
      .reduce-motion *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    `;
    document.head.appendChild(style);
  }
  
  // Focus visible for keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      document.body.classList.add('keyboard-nav');
    }
  });
  
  document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
  });
});

// Add focus styles
const focusStyle = document.createElement('style');
focusStyle.textContent = `
  .keyboard-nav *:focus {
    outline: 2px solid #183D30;
    outline-offset: 4px;
  }
`;
document.head.appendChild(focusStyle);

// =========================================
// CONSOLE BRANDING
// =========================================
console.log(
  '%cZAZA BOTANICAL',
  'font-family: Cormorant Garamond, serif; font-size: 48px; color: #183D30; font-weight: 300;'
);
console.log(
  '%cRediscover the Beauty of Nature',
  'font-family: Inter, sans-serif; font-size: 14px; color: #8A9A7E; letter-spacing: 0.1em;'
);
console.log(
  '%cCrafted with love in Uganda 🇺🇬',
  'font-family: Inter, sans-serif; font-size: 12px; color: #B78A61;'
);
