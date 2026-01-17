/**
 * INHOSTING.CZ - Modern Responsive Website
 * JavaScript Functionality with Animations
 */

// DOM Ready
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all modules
    initPreloader();
    initNavigation();
    initScrollAnimations();
    initPricingToggle();
    initDomainChecker();
    initContactForm();
    initBackToTop();
    initCounters();
    initSmoothScroll();
});

/**
 * Preloader
 */
function initPreloader() {
    const preloader = document.getElementById('preloader');
    
    window.addEventListener('load', function() {
        setTimeout(function() {
            preloader.classList.add('hidden');
        }, 500);
    });
    
    // Fallback: Hide preloader after 3 seconds regardless
    setTimeout(function() {
        preloader.classList.add('hidden');
    }, 3000);
}

/**
 * Navigation
 */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const navItems = navLinks.querySelectorAll('a');
    
    // Scroll behavior
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // Add scrolled class
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    
    // Close mobile menu on link click
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
    
    // Active section highlighting
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === '#' + current) {
                item.classList.add('active');
            }
        });
    });
}

/**
 * Scroll Animations (AOS-like)
 */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-aos]');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-aos-delay') || 0;
                
                setTimeout(function() {
                    entry.target.classList.add('aos-animate');
                }, delay);
                
                // Don't unobserve to allow re-animation
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

/**
 * Pricing Toggle
 */
function initPricingToggle() {
    const toggle = document.getElementById('pricingToggle');
    const toggleLabels = document.querySelectorAll('.toggle-label');
    const priceAmounts = document.querySelectorAll('.pricing-price .amount');
    
    toggle.addEventListener('change', function() {
        const isYearly = this.checked;
        
        // Update toggle labels
        toggleLabels.forEach((label, index) => {
            label.classList.toggle('active', index === (isYearly ? 1 : 0));
        });
        
        // Animate price change
        priceAmounts.forEach(amount => {
            const monthly = amount.getAttribute('data-monthly');
            const yearly = amount.getAttribute('data-yearly');
            const targetPrice = isYearly ? yearly : monthly;
            
            // Add animation class
            amount.style.transform = 'scale(0.8)';
            amount.style.opacity = '0.5';
            
            setTimeout(function() {
                amount.textContent = targetPrice;
                amount.style.transform = 'scale(1)';
                amount.style.opacity = '1';
            }, 150);
        });
    });
}

/**
 * Domain Checker
 */
function initDomainChecker() {
    const domainInput = document.getElementById('domainInput');
    const domainExtension = document.getElementById('domainExtension');
    const checkButton = document.getElementById('checkDomain');
    const resultDiv = document.getElementById('domainResult');
    
    checkButton.addEventListener('click', function() {
        const domain = domainInput.value.trim();
        const extension = domainExtension.value;
        
        if (!domain) {
            showResult('Prosím zadejte název domény.', false);
            return;
        }
        
        // Validate domain name
        const domainRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]*[a-zA-Z0-9]$/;
        if (!domainRegex.test(domain) && domain.length > 2) {
            showResult('Neplatný formát domény. Použijte pouze písmena, čísla a pomlčky.', false);
            return;
        }
        
        // Simulate domain check (in real app, this would be an API call)
        checkButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Kontroluji...';
        checkButton.disabled = true;
        
        setTimeout(function() {
            // Random availability for demo
            const isAvailable = Math.random() > 0.3;
            const fullDomain = domain + extension;
            
            if (isAvailable) {
                showResult(`Doména <strong>${fullDomain}</strong> je dostupná! 🎉`, true);
            } else {
                showResult(`Doména <strong>${fullDomain}</strong> je již registrována.`, false);
            }
            
            checkButton.innerHTML = '<i class="fas fa-search"></i> Ověřit';
            checkButton.disabled = false;
        }, 1500);
    });
    
    // Enter key support
    domainInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkButton.click();
        }
    });
    
    function showResult(message, isAvailable) {
        resultDiv.innerHTML = message;
        resultDiv.className = 'checker-result ' + (isAvailable ? 'available' : 'unavailable');
        resultDiv.style.display = 'block';
    }
}

/**
 * Contact Form
 */
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };
        
        // Validate
        if (!formData.name || !formData.email || !formData.message) {
            showNotification('Prosím vyplňte všechna povinná pole.', 'error');
            return;
        }
        
        if (!isValidEmail(formData.email)) {
            showNotification('Prosím zadejte platný e-mail.', 'error');
            return;
        }
        
        // Simulate form submission
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Odesílám...';
        submitBtn.disabled = true;
        
        setTimeout(function() {
            showNotification('Děkujeme! Vaše zpráva byla úspěšně odeslána.', 'success');
            form.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
    
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
}

/**
 * Show Notification
 */
function showNotification(message, type) {
    // Remove existing notifications
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? 'rgba(16, 185, 129, 0.95)' : 'rgba(239, 68, 68, 0.95)'};
        color: white;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        z-index: 9999;
        animation: slideInRight 0.3s ease;
        max-width: 90%;
    `;
    
    // Add keyframes
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
            .notification-close {
                background: none;
                border: none;
                color: white;
                font-size: 1.25rem;
                cursor: pointer;
                padding: 0;
                margin-left: 0.5rem;
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Close button handler
    notification.querySelector('.notification-close').addEventListener('click', function() {
        removeNotification(notification);
    });
    
    // Auto remove after 5 seconds
    setTimeout(function() {
        removeNotification(notification);
    }, 5000);
    
    function removeNotification(el) {
        el.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => el.remove(), 300);
    }
}

/**
 * Back to Top Button
 */
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * Animated Counters
 */
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
    
    function animateCounter(element) {
        const target = parseFloat(element.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(function() {
            current += step;
            
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            // Format number
            if (target === 99.9) {
                element.textContent = current.toFixed(1) + '%';
            } else if (target >= 1000) {
                element.textContent = Math.floor(current).toLocaleString() + '+';
            } else {
                element.textContent = Math.floor(current) + '+';
            }
        }, 16);
    }
}

/**
 * Smooth Scroll
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navbarHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Parallax Effect on Hero
 */
window.addEventListener('scroll', function() {
    const hero = document.querySelector('.hero');
    const shapes = document.querySelectorAll('.hero-shape');
    
    if (hero && window.pageYOffset < window.innerHeight) {
        const scrolled = window.pageYOffset;
        
        shapes.forEach((shape, index) => {
            const speed = (index + 1) * 0.1;
            shape.style.transform = `translateY(${scrolled * speed}px)`;
        });
    }
});

/**
 * Typing Effect for Hero (optional enhancement)
 */
function initTypingEffect() {
    const element = document.querySelector('.hero h1 .gradient-text');
    
    if (!element) return;
    
    const words = ['správné ceny,', 'kvalitní služby,', 'rychlý hosting,'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            element.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            element.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }
        
        let typeSpeed = isDeleting ? 50 : 100;
        
        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500;
        }
        
        setTimeout(type, typeSpeed);
    }
    
    // Uncomment to enable typing effect
    // type();
}

/**
 * Interactive Server Lights
 */
document.querySelectorAll('.server-unit').forEach(unit => {
    unit.addEventListener('mouseenter', function() {
        const lights = this.querySelectorAll('.light');
        lights.forEach(light => {
            light.style.animation = 'none';
            light.style.opacity = '1';
        });
    });
    
    unit.addEventListener('mouseleave', function() {
        const lights = this.querySelectorAll('.light');
        lights.forEach(light => {
            light.style.animation = 'blink 2s ease-in-out infinite';
        });
    });
});

/**
 * Cursor Glow Effect (optional enhancement)
 */
function initCursorGlow() {
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    glow.style.cssText = `
        position: fixed;
        width: 300px;
        height: 300px;
        background: radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        z-index: -1;
        transform: translate(-50%, -50%);
        transition: transform 0.1s ease;
    `;
    document.body.appendChild(glow);
    
    document.addEventListener('mousemove', function(e) {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
    });
}

// Initialize cursor glow on larger screens
if (window.innerWidth > 1024) {
    initCursorGlow();
}

/**
 * Form Input Animation
 */
document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
        if (!this.value) {
            this.parentElement.classList.remove('focused');
        }
    });
});

/**
 * Ripple Effect on Buttons
 */
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        if (!document.querySelector('#ripple-styles')) {
            const style = document.createElement('style');
            style.id = 'ripple-styles';
            style.textContent = `
                @keyframes ripple {
                    to { transform: scale(4); opacity: 0; }
                }
                .btn { position: relative; overflow: hidden; }
            `;
            document.head.appendChild(style);
        }
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

console.log('🚀 Inhosting.cz - Modern Website Loaded Successfully!');
