// ============================================
// EDEN KIRK PORTFOLIO - INTERACTIVE ELEMENTS
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all interactive features
    initMobileMenu();
    initSmoothScroll();
    initScrollAnimations();
    initFormHandler();
    initNavHighlight();
    initGalleryItems();
});

// ============================================
// MOBILE MENU TOGGLE
// ============================================

function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-link');

    if (!menuToggle || !navLinks) return;

    // Toggle menu on click
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.classList.toggle('active');
        
        // Animate hamburger icon
        const spans = menuToggle.querySelectorAll('span');
        if (navLinks.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translateY(10px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translateY(-10px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Close menu when clicking on a nav item
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
            const spans = menuToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!menuToggle.contains(e.target) && !navLinks.contains(e.target)) {
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
            const spans = menuToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// ============================================
// SMOOTH SCROLLING
// ============================================

function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');
    const ctaButton = document.querySelector('.cta-button');

    // Add smooth scroll to all nav links
    [...navLinks, ctaButton].forEach(link => {
        if (!link) return;
        
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Only handle internal links
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80; // Account for fixed nav
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for fade-in animations
    const animatedElements = document.querySelectorAll(`
        .about-content,
        .gallery-item,
        .timeline-item,
        .contact-content
    `);

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Stagger animation for gallery items
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach((item, index) => {
        item.style.transitionDelay = `${index * 0.1}s`;
    });

    // Stagger animation for timeline items
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        item.style.transitionDelay = `${index * 0.15}s`;
    });
}

// ============================================
// NAVIGATION HIGHLIGHT ON SCROLL
// ============================================

function initNavHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.pageYOffset + 150;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${current}`) {
                link.classList.add('active');
                link.style.color = 'var(--accent-purple-light)';
            } else {
                link.style.color = '';
            }
        });
    });
}

// ============================================
// CONTACT FORM HANDLER
// ============================================

function initFormHandler() {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitButton = form.querySelector('.submit-button');
        const originalText = submitButton.textContent;
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Basic validation
        if (!name || !email || !message) {
            showFormMessage('Please fill in all fields', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            showFormMessage('Please enter a valid email address', 'error');
            return;
        }

        // Simulate form submission (replace with actual backend call)
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;

        // Simulate API call
        setTimeout(() => {
            showFormMessage(`Thanks for reaching out, ${name}! I'll get back to you soon.`, 'success');
            form.reset();
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }, 1500);

        // In a real implementation, you would do:
        /*
        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, message })
            });
            
            if (response.ok) {
                showFormMessage(`Thanks for reaching out, ${name}! I'll get back to you soon.`, 'success');
                form.reset();
            } else {
                showFormMessage('Something went wrong. Please try again.', 'error');
            }
        } catch (error) {
            showFormMessage('Network error. Please try again later.', 'error');
        } finally {
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }
        */
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showFormMessage(message, type) {
    // Remove existing message if any
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    // Create and insert message
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message ${type}`;
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        margin-top: 1rem;
        padding: 1rem;
        border: 2px solid ${type === 'success' ? 'var(--accent-purple)' : '#d32f2f'};
        color: ${type === 'success' ? 'var(--accent-purple-light)' : '#ff6b6b'};
        text-align: center;
        animation: fadeIn 0.3s ease;
    `;

    const form = document.querySelector('.contact-form');
    form.appendChild(messageDiv);

    // Remove message after 5 seconds
    setTimeout(() => {
        messageDiv.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => messageDiv.remove(), 300);
    }, 5000);
}

// ============================================
// GALLERY ITEM INTERACTIONS & MODAL
// ============================================

function initGalleryItems() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const modal = document.getElementById('gallery-modal');
    const modalOverlay = modal.querySelector('.modal-overlay');
    const modalClose = modal.querySelector('.modal-close');
    const modalTitle = modal.querySelector('.modal-category-title');
    const modalGrid = modal.querySelector('.modal-gallery-grid');
    
    // Gallery data (in a real app, this would come from a backend/CMS)
    const galleryData = {
        'flash': {
            title: 'Flash Designs',
            images: Array(6).fill(null).map((_, i) => ({
                type: 'svg',
                content: `<svg viewBox="0 0 300 400"><rect width="300" height="400" fill="#1a1a1a"/><path d="M 150 ${100 + i*10} L ${180 + i*5} 160 L 150 220 L ${120 - i*5} 160 Z" fill="none" stroke="#9d4edd" stroke-width="2"/><circle cx="150" cy="160" r="${30 + i*3}" fill="none" stroke="#c77dff" stroke-width="1"/></svg>`
            }))
        },
        'line-art': {
            title: 'Line Art',
            images: Array(6).fill(null).map((_, i) => ({
                type: 'svg',
                content: `<svg viewBox="0 0 300 400"><rect width="300" height="400" fill="#1a1a1a"/><path d="M 150 80 Q ${100 + i*10} 150 150 220 Q ${200 - i*10} 150 150 80" fill="none" stroke="#e0aaff" stroke-width="2"/><circle cx="150" cy="${150 + i*5}" r="5" fill="#c77dff"/></svg>`
            }))
        },
        'botanical': {
            title: 'Botanical',
            images: Array(6).fill(null).map((_, i) => ({
                type: 'svg',
                content: `<svg viewBox="0 0 300 400"><rect width="300" height="400" fill="#1a1a1a"/><path d="M 150 ${100 + i*5} L 150 250" stroke="#9d4edd" stroke-width="2"/><circle cx="150" cy="${100 + i*5}" r="${15 + i*2}" fill="none" stroke="#c77dff" stroke-width="2"/><path d="M ${130 - i*3} 220 Q 150 240 ${170 + i*3} 220" fill="none" stroke="#e0aaff" stroke-width="2"/></svg>`
            }))
        },
        'geometric': {
            title: 'Geometric',
            images: Array(6).fill(null).map((_, i) => ({
                type: 'svg',
                content: `<svg viewBox="0 0 300 400"><rect width="300" height="400" fill="#1a1a1a"/><circle cx="150" cy="200" r="${60 + i*5}" fill="none" stroke="#9d4edd" stroke-width="2"/><path d="M 150 ${140 - i*3} L 150 ${260 + i*3} M ${90 - i*3} 200 L ${210 + i*3} 200" stroke="#c77dff" stroke-width="1"/></svg>`
            }))
        },
        'custom': {
            title: 'Custom Designs',
            images: Array(6).fill(null).map((_, i) => ({
                type: 'svg',
                content: `<svg viewBox="0 0 300 400"><rect width="300" height="400" fill="#1a1a1a"/><path d="M ${100 + i*5} 150 Q 150 ${100 + i*10} ${200 - i*5} 150 Q 150 ${200 - i*10} ${100 + i*5} 150" fill="none" stroke="#e0aaff" stroke-width="2"/><circle cx="${130 + i*2}" cy="140" r="3" fill="#c77dff"/><circle cx="${170 - i*2}" cy="140" r="3" fill="#c77dff"/></svg>`
            }))
        },
        'minimalist': {
            title: 'Minimalist',
            images: Array(6).fill(null).map((_, i) => ({
                type: 'svg',
                content: `<svg viewBox="0 0 300 400"><rect width="300" height="400" fill="#1a1a1a"/><path d="M 150 ${120 + i*5} L ${120 - i*3} ${180 + i*5} L ${180 + i*3} ${180 + i*5} Z" fill="none" stroke="#9d4edd" stroke-width="2"/><circle cx="150" cy="${220 + i*5}" r="${25 + i*2}" fill="none" stroke="#c77dff" stroke-width="2"/></svg>`
            }))
        }
    };
    
    galleryItems.forEach(item => {
        // Add subtle rotation effect on mouse move
        item.addEventListener('mousemove', (e) => {
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            item.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.transform = '';
        });

        // Click handler to open modal
        item.addEventListener('click', () => {
            const category = item.dataset.category;
            const data = galleryData[category];
            
            if (data) {
                openGalleryModal(data.title, data.images);
            }
        });
    });
    
    // Close modal handlers
    modalClose.addEventListener('click', closeGalleryModal);
    modalOverlay.addEventListener('click', closeGalleryModal);
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeGalleryModal();
        }
    });
    
    function openGalleryModal(title, images) {
        modalTitle.textContent = title;
        modalGrid.innerHTML = '';
        
        images.forEach((image, index) => {
            const item = document.createElement('div');
            item.className = 'modal-gallery-item';
            item.innerHTML = image.content;
            item.style.animationDelay = `${index * 0.05}s`;
            modalGrid.appendChild(item);
        });
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeGalleryModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ============================================
// PARALLAX EFFECT FOR FLOATING ELEMENTS
// ============================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const spirals = document.querySelectorAll('.spiral');
    
    spirals.forEach((spiral, index) => {
        const speed = 0.1 + (index * 0.05);
        const yPos = -(scrolled * speed);
        spiral.style.transform = `translateY(${yPos}px)`;
    });
});

// ============================================
// GLITCH EFFECT ON HERO TITLE (SUBTLE)
// ============================================

function initGlitchEffect() {
    const glitchElement = document.querySelector('.glitch');
    if (!glitchElement) return;

    // Occasionally add a subtle glitch effect
    setInterval(() => {
        if (Math.random() > 0.95) { // 5% chance every interval
            glitchElement.style.textShadow = `
                2px 2px 0 var(--accent-purple),
                -2px -2px 0 var(--accent-purple-lighter)
            `;
            
            setTimeout(() => {
                glitchElement.style.textShadow = `
                    0 0 20px rgba(157, 78, 221, 0.8),
                    0 0 40px rgba(157, 78, 221, 0.4)
                `;
            }, 100);
        }
    }, 3000);
}

initGlitchEffect();

// ============================================
// CURSOR TRAIL EFFECT (OPTIONAL - ARTSY)
// ============================================

function initCursorTrail() {
    let cursorTrail = [];
    const maxTrailLength = 10;

    document.addEventListener('mousemove', (e) => {
        // Create a dot
        const dot = document.createElement('div');
        dot.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: var(--accent-purple-light);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            opacity: 0.6;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            transform: translate(-50%, -50%);
            transition: opacity 0.5s ease;
        `;
        
        document.body.appendChild(dot);
        cursorTrail.push(dot);

        // Fade and remove old dots
        if (cursorTrail.length > maxTrailLength) {
            const oldDot = cursorTrail.shift();
            oldDot.style.opacity = '0';
            setTimeout(() => oldDot.remove(), 500);
        }

        // Remove current dot after delay
        setTimeout(() => {
            dot.style.opacity = '0';
            setTimeout(() => dot.remove(), 500);
        }, 200);
    });
}

// Uncomment to enable cursor trail (might be too much for some users)
// initCursorTrail();

// ============================================
// EASTER EGG - KONAMI CODE (FOR FUN)
// ============================================

let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-konamiSequence.length);

    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activateEasterEgg();
        konamiCode = [];
    }
});

function activateEasterEgg() {
    // Fun little easter egg - make everything extra gothic
    document.body.style.filter = 'hue-rotate(45deg) contrast(1.2)';
    
    const message = document.createElement('div');
    message.textContent = '✨ Extra Gothic Mode Activated ✨';
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(157, 78, 221, 0.95);
        color: white;
        padding: 2rem 4rem;
        font-family: var(--font-display);
        font-size: 2rem;
        z-index: 10000;
        border: 3px solid var(--accent-purple-lighter);
        animation: fadeIn 0.3s ease;
    `;
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            message.remove();
            document.body.style.filter = '';
        }, 300);
    }, 3000);
}

