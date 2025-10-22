// ==================== FLAVOR FUSION - RESTAURANT & CAFÉ JAVASCRIPT ====================

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initAOS();
    initMenuTabs();
    initSmoothScroll();
    initContactForm();
    
    console.log('🍕 Flavor Fusion Website Loaded Successfully!');
});

// ==================== NAVBAR FUNCTIONALITY ====================
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Active nav link on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href && href.includes(current)) {
                link.classList.add('active');
            }
        });
    });
}

// ==================== AOS (ANIMATE ON SCROLL) INITIALIZATION ====================
function initAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: true,
            offset: 100,
            delay: 100,
        });
    }
}

// ==================== MENU TABS FUNCTIONALITY ====================
function initMenuTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            button.classList.add('active');
            document.getElementById(tabName).classList.add('active');
        });
    });
}

// ==================== SMOOTH SCROLL ====================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// ==================== CONTACT FORM HANDLING ====================
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            const guests = document.getElementById('guests').value;
            const occasion = document.getElementById('occasion').value;
            const message = document.getElementById('message').value;
            
            // Validate phone number
            if (phone.length < 10) {
                showNotification('Please enter a valid 10-digit phone number', 'error');
                return;
            }
            
            // Create WhatsApp message
            const whatsappMessage = createWhatsAppMessage(name, phone, date, time, guests, occasion, message);
            
            // Open WhatsApp
            const whatsappURL = `https://api.whatsapp.com/send?phone=918629933125&text=${encodeURIComponent(whatsappMessage)}`;
            window.open(whatsappURL, '_blank');
            
            // Show success notification
            showNotification('🎉 Table reserved! We\'ll confirm shortly. See you soon!', 'success');
            
            // Reset form
            contactForm.reset();
        });
    }
}

function createWhatsAppMessage(name, phone, date, time, guests, occasion, message) {
    let whatsappMsg = `*🍽️ Table Reservation - Flavor Fusion*\n\n`;
    whatsappMsg += `*Name:* ${name}\n`;
    whatsappMsg += `*Phone:* ${phone}\n`;
    whatsappMsg += `*Date:* ${date}\n`;
    whatsappMsg += `*Time:* ${time}\n`;
    whatsappMsg += `*Guests:* ${guests}\n`;
    
    if (occasion) {
        whatsappMsg += `*Occasion:* ${occasion}\n`;
    }
    
    if (message) {
        whatsappMsg += `*Special Requests:* ${message}\n`;
    }
    
    whatsappMsg += `\n_Sent from Flavor Fusion Website_`;
    
    return whatsappMsg;
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-triangle';
    const bgColor = type === 'success' ? 'linear-gradient(135deg, #FF5722, #E64A19)' : 'linear-gradient(135deg, #FFC107, #FFA000)';
    
    notification.innerHTML = `
        <i class="fas ${icon}"></i>
        <p>${message}</p>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: ${bgColor};
        color: white;
        padding: 20px 35px;
        border-radius: 15px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 15px;
        animation: slideInRight 0.5s ease, slideOutRight 0.5s ease 2.5s;
        font-family: 'Lato', sans-serif;
        font-weight: 600;
        min-width: 340px;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ==================== MENU ITEM INTERACTIONS ====================
document.addEventListener('DOMContentLoaded', () => {
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// ==================== SPECIAL CARD INTERACTIONS ====================
document.addEventListener('DOMContentLoaded', () => {
    const specialCards = document.querySelectorAll('.special-card');
    
    specialCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (!this.classList.contains('featured')) {
                this.style.transform = 'translateY(-10px)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('featured')) {
                this.style.transform = 'translateY(0)';
            }
        });
    });
});

// ==================== GALLERY LIGHTBOX ====================
function initGalleryLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            const title = this.querySelector('h3').textContent;
            
            // Create lightbox
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.innerHTML = `
                <div class="lightbox-content">
                    <span class="lightbox-close">&times;</span>
                    <img src="${img.src}" alt="${title}">
                    <h3>${title}</h3>
                </div>
            `;
            
            lightbox.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.95);
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 40px;
                animation: fadeIn 0.3s ease;
            `;
            
            const lightboxContent = lightbox.querySelector('.lightbox-content');
            lightboxContent.style.cssText = `
                position: relative;
                max-width: 900px;
                text-align: center;
            `;
            
            const closeBtn = lightbox.querySelector('.lightbox-close');
            closeBtn.style.cssText = `
                position: absolute;
                top: -40px;
                right: -40px;
                font-size: 3rem;
                color: white;
                cursor: pointer;
                transition: transform 0.3s ease;
            `;
            
            const lightboxImg = lightbox.querySelector('img');
            lightboxImg.style.cssText = `
                max-width: 100%;
                border-radius: 15px;
                margin-bottom: 20px;
            `;
            
            const lightboxTitle = lightbox.querySelector('h3');
            lightboxTitle.style.cssText = `
                font-family: 'Playfair Display', serif;
                font-size: 2rem;
                color: white;
            `;
            
            document.body.appendChild(lightbox);
            document.body.style.overflow = 'hidden';
            
            // Close lightbox
            closeBtn.addEventListener('click', () => {
                lightbox.remove();
                document.body.style.overflow = 'auto';
            });
            
            closeBtn.addEventListener('mouseenter', () => {
                closeBtn.style.transform = 'rotate(90deg)';
            });
            
            closeBtn.addEventListener('mouseleave', () => {
                closeBtn.style.transform = 'rotate(0deg)';
            });
            
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) {
                    lightbox.remove();
                    document.body.style.overflow = 'auto';
                }
            });
        });
    });
}

document.addEventListener('DOMContentLoaded', initGalleryLightbox);

// ==================== PARALLAX SCROLL EFFECT ====================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    // Parallax for hero image
    const heroBackground = document.querySelector('.hero-background img');
    if (heroBackground && scrolled < window.innerHeight) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ==================== REVEAL ANIMATIONS ====================
const revealElements = document.querySelectorAll('.menu-item, .special-card, .gallery-item, .review-card, .highlight-box');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 50);
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'all 0.6s ease';
    revealObserver.observe(element);
});

// ==================== FORM VALIDATION ====================
document.addEventListener('DOMContentLoaded', () => {
    const phoneInput = document.getElementById('phone');
    
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            this.value = this.value.replace(/[^0-9]/g, '');
            
            if (this.value.length > 10) {
                this.value = this.value.slice(0, 10);
            }
        });
    }
    
    // Set minimum date to today
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
});

// ==================== LAZY LOADING IMAGES ====================
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

document.addEventListener('DOMContentLoaded', initLazyLoading);

// ==================== SCROLL TO TOP ====================
window.addEventListener('load', () => {
    window.scrollTo(0, 0);
});

// ==================== FLOATING WHATSAPP ANIMATION ====================
const floatingWhatsapp = document.querySelector('.floating-whatsapp');

if (floatingWhatsapp) {
    setInterval(() => {
        floatingWhatsapp.style.transform = 'scale(1.1)';
        setTimeout(() => {
            floatingWhatsapp.style.transform = 'scale(1)';
        }, 200);
    }, 3000);
}

// ==================== KEYBOARD SHORTCUTS ====================
document.addEventListener('keydown', (e) => {
    // Press 'H' to go home
    if (e.key === 'h' || e.key === 'H') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    // Press 'M' to go to menu
    if (e.key === 'm' || e.key === 'M') {
        const menuSection = document.getElementById('menu');
        if (menuSection) {
            menuSection.scrollIntoView({ behavior: 'smooth' });
        }
    }
    
    // Press 'O' to open WhatsApp (Order)
    if (e.key === 'o' || e.key === 'O') {
        window.open('https://api.whatsapp.com/send?phone=918629933125&text=Hello%20I%20want%20to%20order%20from%20Flavor%20Fusion', '_blank');
    }
    
    // Press 'R' to reserve table
    if (e.key === 'r' || e.key === 'R') {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// ==================== PERFORMANCE OPTIMIZATION ====================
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

const optimizedScroll = debounce(() => {
    // Scroll optimization logic
}, 10);

window.addEventListener('scroll', optimizedScroll);

// ==================== LOADING ANIMATION ====================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ==================== CONSOLE BRANDING ====================
console.log('%c🍕 FLAVOR FUSION', 'color: #FF5722; font-size: 40px; font-weight: bold; font-family: Playfair Display;');
console.log('%cTaste the Best, Order the Best', 'color: #FFC107; font-size: 16px; font-family: Lato; font-weight: bold;');
console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #FF5722;');
console.log('%c📞 Order Now: +91 86299 33125', 'color: #4CAF50; font-size: 14px; font-weight: bold;');
console.log('%c💼 Demo Website by TUS - The Unlock Sales', 'color: #FF5722; font-size: 12px; font-weight: bold;');
console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #FF5722;');

// ==================== MOBILE TOUCH OPTIMIZATIONS ====================
if ('ontouchstart' in window) {
    document.addEventListener('touchstart', function() {}, {passive: true});
    
    const buttons = document.querySelectorAll('.btn, .btn-order, .btn-add, .btn-special, .tab-btn');
    buttons.forEach(button => {
        button.addEventListener('touchend', function(e) {
            e.preventDefault();
            this.click();
        }, {passive: false});
    });
}

// ==================== MENU FILTER (OPTIONAL) ====================
function filterMenuByCategory(category) {
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
            item.style.display = 'block';
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            }, 10);
        } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';
            setTimeout(() => {
                item.style.display = 'none';
            }, 300);
        }
    });
}

// ==================== ADD TO CART (OPTIONAL FEATURE) ====================
let cart = [];

function addToCart(itemName, itemPrice) {
    cart.push({
        name: itemName,
        price: itemPrice
    });
    
    updateCartDisplay();
    showNotification(`✅ ${itemName} added to cart!`, 'success');
}

function updateCartDisplay() {
    console.log('Cart Items:', cart);
    console.log('Total Items:', cart.length);
    
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    console.log('Total Amount: ₹' + total);
}

// ==================== SPECIAL OFFERS COUNTDOWN (OPTIONAL) ====================
function startCountdown(endDate) {
    const countdownElement = document.createElement('div');
    countdownElement.style.cssText = `
        position: fixed;
        top: 80px;
        right: 30px;
        background: linear-gradient(135deg, #D32F2F, #B71C1C);
        color: white;
        padding: 20px 30px;
        border-radius: 15px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        z-index: 999;
        font-family: 'Lato', sans-serif;
        text-align: center;
    `;
    
    document.body.appendChild(countdownElement);
    
    const timer = setInterval(() => {
        const now = new Date().getTime();
        const distance = endDate - now;
        
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        countdownElement.innerHTML = `
            <div style="font-size: 0.9rem; font-weight: bold; margin-bottom: 5px;">OFFER ENDS IN</div>
            <div style="font-size: 1.8rem; font-weight: bold;">${hours}h ${minutes}m ${seconds}s</div>
        `;
        
        if (distance < 0) {
            clearInterval(timer);
            countdownElement.innerHTML = '<div style="font-size: 1.2rem;">OFFER EXPIRED</div>';
        }
    }, 1000);
}

// Uncomment to enable countdown (set end date)
// const offerEndDate = new Date('2025-12-31T23:59:59').getTime();
// startCountdown(offerEndDate);

// ==================== RESTAURANT HOURS CHECK ====================
function checkOpeningHours() {
    const now = new Date();
    const hours = now.getHours();
    
    const isOpen = hours >= 11 && hours < 23; // 11 AM to 11 PM
    
    if (!isOpen) {
        console.log('🔴 We are currently closed. We open at 11:00 AM');
        console.log('📞 You can still order for advance booking!');
    } else {
        console.log('🟢 We are OPEN! Order now for fast delivery!');
    }
    
    return isOpen;
}

// Check opening hours on load
document.addEventListener('DOMContentLoaded', checkOpeningHours);

// ==================== FOOD EMOJI ANIMATION (OPTIONAL) ====================
function createFloatingEmoji() {
    const emojis = ['🍕', '🍔', '🍰', '☕', '🍜', '🥗', '🍗'];
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];
    
    const emojiElement = document.createElement('div');
    emojiElement.innerHTML = emoji;
    emojiElement.style.cssText = `
        position: fixed;
        bottom: -50px;
        left: ${Math.random() * 100}%;
        font-size: ${Math.random() * 30 + 30}px;
        opacity: 0.8;
        pointer-events: none;
        z-index: 9999;
        animation: floatEmoji ${Math.random() * 3 + 4}s linear;
    `;
    
    document.body.appendChild(emojiElement);
    
    setTimeout(() => {
        emojiElement.remove();
    }, 7000);
}

const emojiStyle = document.createElement('style');
emojiStyle.textContent = `
    @keyframes floatEmoji {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.8;
        }
        50% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(emojiStyle);

// Uncomment to enable floating food emojis
// setInterval(createFloatingEmoji, 5000);

// ==================== BACK TO TOP BUTTON ====================
function initBackToTop() {
    const backToTop = document.createElement('button');
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTop.className = 'back-to-top';
    backToTop.setAttribute('aria-label', 'Back to Top');
    document.body.appendChild(backToTop);
    
    const style = document.createElement('style');
    style.textContent = `
        .back-to-top {
            position: fixed;
            bottom: 110px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, #FF5722, #E64A19);
            color: white;
            border: none;
            border-radius: 50%;
            font-size: 1.2rem;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 998;
            box-shadow: 0 4px 15px rgba(255, 87, 34, 0.4);
        }
        
        .back-to-top.visible {
            opacity: 1;
            visibility: visible;
        }
        
        .back-to-top:hover {
            transform: translateY(-5px);
            box-shadow: 0 6px 20px rgba(255, 87, 34, 0.6);
        }
    `;
    document.head.appendChild(style);
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

document.addEventListener('DOMContentLoaded', initBackToTop);

// ==================== END OF SCRIPT ====================

console.log('✅ All JavaScript initialized successfully!');
console.log('🍕 Flavor Fusion is ready to serve deliciousness!');
console.log('📞 Order now: +91 86299 33125');
