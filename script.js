// Implement mobile navigation toggle and smooth scrolling

document.addEventListener('DOMContentLoaded', function() {
    // Page Loader
    initPageLoader();
    
    // Enhanced Stars Animation
    createTwinkleStars();
    createShootingStars();
    
    // Initialize Animation System
    initScrollAnimations();
    initCounterAnimations();
    initParallaxEffects();
    initProgressBars();

    // Enhanced Mobile Navigation Toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Add staggered animation to nav links
    navLinks.forEach((link, index) => {
        link.style.transitionDelay = `${index * 0.1}s`;
    });

    // Toggle mobile menu with enhanced animations
    mobileMenu.addEventListener('click', function() {
        const isActive = mobileMenu.classList.contains('active');
        
        mobileMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Animate hamburger lines
        if (!isActive) {
            // Opening animation
            navMenu.style.animation = 'slideInFromTop 0.3s ease-out';
            
            // Stagger nav link animations
            navLinks.forEach((link, index) => {
                setTimeout(() => {
                    link.style.animation = 'fadeInUp 0.3s ease-out forwards';
                }, index * 100);
            });
        } else {
            // Closing animation
            navMenu.style.animation = 'slideOutToTop 0.3s ease-in';
            
            navLinks.forEach(link => {
                link.style.animation = 'fadeOutDown 0.3s ease-in forwards';
            });
        }
        
        // Toggle aria-expanded for accessibility
        mobileMenu.setAttribute('aria-expanded', !isActive);
    });

    // Enhanced nav link interactions
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.animation = 'pulse 0.3s ease';
        });
        
        link.addEventListener('click', function() {
            // Add click animation
            this.style.animation = 'bounce 0.5s ease';
            
            // Close menu with animation
            setTimeout(() => {
                mobileMenu.classList.remove('active');
                navMenu.classList.remove('active');
                mobileMenu.setAttribute('aria-expanded', 'false');
            }, 200);
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideNav = navMenu.contains(event.target) || mobileMenu.contains(event.target);
        
        if (!isClickInsideNav && navMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
            mobileMenu.setAttribute('aria-expanded', 'false');
        }
    });

    // Add mobile menu animations CSS
    const mobileMenuCSS = `
        @keyframes slideInFromTop {
            0% { transform: translateY(-100%); opacity: 0; }
            100% { transform: translateY(0); opacity: 1; }
        }
        
        @keyframes slideOutToTop {
            0% { transform: translateY(0); opacity: 1; }
            100% { transform: translateY(-100%); opacity: 0; }
        }
        
        @keyframes fadeInUp {
            0% { transform: translateY(20px); opacity: 0; }
            100% { transform: translateY(0); opacity: 1; }
        }
        
        @keyframes fadeOutDown {
            0% { transform: translateY(0); opacity: 1; }
            100% { transform: translateY(20px); opacity: 0; }
        }
        
        .nav-link {
            transition: all 0.3s ease;
        }
        
        .nav-link:hover {
            color: var(--primary-color) !important;
            transform: translateX(10px);
        }
    `;
    
    const mobileMenuStyle = document.createElement('style');
    mobileMenuStyle.textContent = mobileMenuCSS;
    document.head.appendChild(mobileMenuStyle);

    // Smooth Scrolling for Navigation Links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Header Scroll Effect
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        
        // Add shadow when scrolled
        if (currentScrollY > 10) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        }
        
        // Hide/show header on scroll (optional)
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
    });

    // Active Navigation Link Highlighting
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveNavLink() {
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const correspondingNavLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // Remove active class from all nav links
                navLinks.forEach(link => link.classList.remove('active'));
                // Add active class to current nav link
                if (correspondingNavLink) {
                    correspondingNavLink.classList.add('active');
                }
            }
        });
    }

    window.addEventListener('scroll', updateActiveNavLink);

    // Form Submission Handler
    const contactForm = document.querySelector('.contact-form');
    const newsletterForm = document.querySelector('.newsletter-form');

    if (contactForm) {
        // Enhanced form validation functions
        function validateField(field, value, fieldName) {
            const errorSpan = field.parentNode.querySelector('.error-message');
            const formGroup = field.parentNode;
            
            let isValid = true;
            let errorMessage = '';
            
            // Remove previous states
            field.classList.remove('error', 'success');
            formGroup.classList.remove('shake');
            
            switch(fieldName) {
                case 'name':
                    if (!value.trim()) {
                        errorMessage = 'Name is required';
                        isValid = false;
                    } else if (value.trim().length < 2) {
                        errorMessage = 'Name must be at least 2 characters';
                        isValid = false;
                    }
                    break;
                    
                case 'email':
                    if (!value.trim()) {
                        errorMessage = 'Email is required';
                        isValid = false;
                    } else if (!isValidEmail(value)) {
                        errorMessage = 'Please enter a valid email address';
                        isValid = false;
                    }
                    break;
                    
                case 'subject':
                    if (!value.trim()) {
                        errorMessage = 'Subject is required';
                        isValid = false;
                    } else if (value.trim().length < 3) {
                        errorMessage = 'Subject must be at least 3 characters';
                        isValid = false;
                    }
                    break;
                    
                case 'message':
                    if (!value.trim()) {
                        errorMessage = 'Message is required';
                        isValid = false;
                    } else if (value.trim().length < 10) {
                        errorMessage = 'Message must be at least 10 characters';
                        isValid = false;
                    }
                    break;
            }
            
            if (isValid) {
                field.classList.add('success');
                if (errorSpan) {
                    errorSpan.textContent = '';
                    errorSpan.classList.remove('show');
                }
            } else {
                field.classList.add('error');
                formGroup.classList.add('shake');
                if (errorSpan) {
                    errorSpan.textContent = errorMessage;
                    errorSpan.classList.add('show');
                }
            }
            
            return isValid;
        }
        
        // Real-time validation
        const formFields = contactForm.querySelectorAll('input, textarea');
        formFields.forEach(field => {
            field.addEventListener('blur', () => {
                const fieldName = field.getAttribute('name');
                validateField(field, field.value, fieldName);
            });
            
            field.addEventListener('input', () => {
                // Clear error state while typing
                if (field.classList.contains('error')) {
                    field.classList.remove('error');
                    const errorSpan = field.parentNode.querySelector('.error-message');
                    if (errorSpan) {
                        errorSpan.classList.remove('show');
                    }
                }
            });
            
            field.addEventListener('focus', () => {
                field.parentNode.classList.add('focused');
            });
            
            field.addEventListener('blur', () => {
                field.parentNode.classList.remove('focused');
            });
        });

        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const formObject = Object.fromEntries(formData);
            
            // Validate all fields
            let isFormValid = true;
            formFields.forEach(field => {
                const fieldName = field.getAttribute('name');
                const isFieldValid = validateField(field, field.value, fieldName);
                if (!isFieldValid) {
                    isFormValid = false;
                }
            });
            
            if (!isFormValid) {
                // Scroll to first error
                const firstError = contactForm.querySelector('.error');
                if (firstError) {
                    firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    firstError.focus();
                }
                return;
            }
            
            const submitBtn = contactForm.querySelector('.btn');
            const btnText = submitBtn.querySelector('.btn-text');
            const btnLoader = submitBtn.querySelector('.btn-loader');
            const originalText = btnText ? btnText.textContent : submitBtn.textContent;
            
            try {
                // Add loading state
                submitBtn.classList.add('loading');
                submitBtn.disabled = true;
                
                if (btnText && btnLoader) {
                    btnText.style.display = 'none';
                    btnLoader.style.display = 'flex';
                } else {
                    submitBtn.textContent = 'Sending...';
                }
                
                // Simulate form submission (replace with actual API call)
                console.log('Sending message:', formObject);
                
                // Simulate API call delay
                await new Promise(resolve => setTimeout(resolve, 2000));
                
                // Success state
                submitBtn.classList.remove('loading');
                submitBtn.classList.add('success');
                submitBtn.style.backgroundColor = '#10b981';
                
                if (btnText && btnLoader) {
                    btnLoader.style.display = 'none';
                    btnText.style.display = 'block';
                    btnText.textContent = 'Message Sent!';
                } else {
                    submitBtn.textContent = 'Message Sent!';
                }
                
                // Show success animation
                submitBtn.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    submitBtn.style.transform = 'scale(1)';
                }, 200);
                
                // Reset form and button
                setTimeout(() => {
                    this.reset();
                    formFields.forEach(field => {
                        field.classList.remove('success', 'error');
                        const errorSpan = field.parentNode.querySelector('.error-message');
                        if (errorSpan) {
                            errorSpan.classList.remove('show');
                        }
                    });
                    
                    submitBtn.classList.remove('success');
                    submitBtn.disabled = false;
                    submitBtn.style.backgroundColor = '';
                    
                    if (btnText && btnLoader) {
                        btnText.textContent = originalText;
                        btnLoader.style.display = 'none';
                        btnText.style.display = 'block';
                    } else {
                        submitBtn.textContent = originalText;
                    }
                    
                    // Show thank you message
                    showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
                }, 3000);
                
            } catch (error) {
                console.error('Error sending message:', error);
                
                // Error state
                submitBtn.classList.remove('loading');
                submitBtn.classList.add('error');
                submitBtn.style.backgroundColor = '#ef4444';
                
                if (btnText && btnLoader) {
                    btnLoader.style.display = 'none';
                    btnText.style.display = 'block';
                    btnText.textContent = 'Try Again';
                } else {
                    submitBtn.textContent = 'Try Again';
                }
                
                submitBtn.disabled = false;
                showNotification('Error sending message. Please try again.', 'error');
                
                // Reset error state after 3 seconds
                setTimeout(() => {
                    submitBtn.classList.remove('error');
                    submitBtn.style.backgroundColor = '';
                    
                    if (btnText && btnLoader) {
                        btnText.textContent = originalText;
                    } else {
                        submitBtn.textContent = originalText;
                    }
                }, 3000);
            }
        });
    }

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            
            if (!email) {
                showNotification('Please enter your email address.', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }
            
            // Simulate subscription
            showNotification('Thank you for subscribing to our newsletter!', 'success');
            this.reset();
        });
    }

    // Email validation function
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Notification system
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 1rem;
            min-width: 300px;
            max-width: 500px;
            animation: slideInRight 0.3s ease;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        `;
        
        // Set background color based on type
        switch (type) {
            case 'success':
                notification.style.background = '#10b981';
                break;
            case 'error':
                notification.style.background = '#ef4444';
                break;
            default:
                notification.style.background = '#4f46e5';
        }
        
        // Add close button functionality
        const closeButton = notification.querySelector('.notification-close');
        closeButton.style.cssText = `
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            padding: 0;
            margin-left: auto;
        `;
        
        closeButton.addEventListener('click', () => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        });
        
        // Add to document
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }

    // Add CSS animations for notifications
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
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
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        .nav-link.active::after {
            width: 100%;
        }
    `;
    document.head.appendChild(style);

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for fade-in animation
    const animatedElements = document.querySelectorAll('.service-card, .testimonial-card, .feature, .about-text, .about-image');
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });

    // Button hover effects
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Service card tilt effect (optional)
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) rotateX(5deg)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotateX(0deg)';
        });
    });

    // Lazy loading for images
    const images = document.querySelectorAll('img');
    const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.3s ease';
                
                img.onload = function() {
                    this.style.opacity = '1';
                };
                
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => {
        imageObserver.observe(img);
    });

    // Keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // Close mobile menu with Escape key
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
            mobileMenu.setAttribute('aria-expanded', 'false');
        }
    });

    // Initialize ARIA attributes
    mobileMenu.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-label', 'Toggle navigation menu');

    console.log('Landing page JavaScript initialized successfully!');
});

// Enhanced Stars Animation Functions
function createTwinkleStars() {
    const starsContainer = document.querySelector('.stars-container');
    if (!starsContainer) return;

    // Create additional twinkling stars
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.className = 'twinkle-star';
        star.style.cssText = `
            position: absolute;
            width: ${Math.random() * 3 + 1}px;
            height: ${Math.random() * 3 + 1}px;
            background: white;
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: twinkle ${Math.random() * 3 + 2}s infinite;
            animation-delay: ${Math.random() * 2}s;
            opacity: 0;
        `;
        starsContainer.appendChild(star);
    }

    // Add twinkle animation CSS
    const twinkleCSS = `
        @keyframes twinkle {
            0%, 100% { opacity: 0; transform: scale(1); }
            50% { opacity: 1; transform: scale(1.2); }
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = twinkleCSS;
    document.head.appendChild(styleSheet);
}

function createShootingStars() {
    const starsContainer = document.querySelector('.stars-container');
    if (!starsContainer) return;

    function createShootingStar() {
        const shootingStar = document.createElement('div');
        shootingStar.className = 'shooting-star';
        
        const startX = Math.random() * window.innerWidth;
        const startY = Math.random() * window.innerHeight * 0.5;
        
        shootingStar.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: linear-gradient(45deg, white, transparent);
            border-radius: 50%;
            left: ${startX}px;
            top: ${startY}px;
            box-shadow: 0 0 6px 2px rgba(255, 255, 255, 0.8);
            animation: shoot 1.5s linear forwards;
        `;
        
        starsContainer.appendChild(shootingStar);
        
        // Remove shooting star after animation
        setTimeout(() => {
            if (shootingStar.parentNode) {
                shootingStar.parentNode.removeChild(shootingStar);
            }
        }, 1500);
    }

    // Create shooting stars periodically
    setInterval(createShootingStar, Math.random() * 5000 + 3000);

    // Add shooting star animation CSS
    const shootingCSS = `
        @keyframes shoot {
            0% {
                transform: translateX(0) translateY(0) scale(1);
                opacity: 1;
            }
            100% {
                transform: translateX(300px) translateY(300px) scale(0);
                opacity: 0;
            }
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = shootingCSS;
    document.head.appendChild(styleSheet);
}

// Add constellation effect on mouse move
document.addEventListener('mousemove', function(e) {
    const starsContainer = document.querySelector('.stars-container');
    if (!starsContainer) return;

    // Create temporary constellation effect
    if (Math.random() < 0.1) { // 10% chance on mouse move
        const constellation = document.createElement('div');
        constellation.style.cssText = `
            position: absolute;
            width: 1px;
            height: 1px;
            background: rgba(255, 255, 255, 0.8);
            border-radius: 50%;
            left: ${e.clientX + Math.random() * 100 - 50}px;
            top: ${e.clientY + Math.random() * 100 - 50}px;
            pointer-events: none;
            animation: fadeOut 2s ease-out forwards;
            box-shadow: 0 0 4px rgba(255, 255, 255, 0.5);
        `;
        
        document.body.appendChild(constellation);
        
        setTimeout(() => {
            if (constellation.parentNode) {
                constellation.parentNode.removeChild(constellation);
            }
        }, 2000);
    }
});

// Add fade out animation for constellation effect
const constellationCSS = `
    @keyframes fadeOut {
        0% { opacity: 1; transform: scale(1); }
        100% { opacity: 0; transform: scale(2); }
    }
`;

const constellationStyle = document.createElement('style');
constellationStyle.textContent = constellationCSS;
document.head.appendChild(constellationStyle);

// ========== ENHANCED ANIMATION SYSTEM ==========

// Page Loader
function initPageLoader() {
    const pageLoader = document.getElementById('pageLoader');
    
    // Simulate loading time
    setTimeout(() => {
        if (pageLoader) {
            pageLoader.classList.add('hidden');
            
            // Remove loader from DOM after animation
            setTimeout(() => {
                pageLoader.remove();
                // Trigger initial animations
                triggerInitialAnimations();
            }, 500);
        }
    }, 2000);
}

// Initial animations after page load
function triggerInitialAnimations() {
    // Add entrance animations to hero elements
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');
    
    if (heroContent) heroContent.classList.add('animate');
    if (heroImage) heroImage.classList.add('animate');
    
    // Start typewriter effect
    startTypewriterEffect();
}

// Typewriter effect for hero title
function startTypewriterEffect() {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle) return;
    
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    heroTitle.style.borderRight = '3px solid rgba(255, 255, 255, 0.8)';
    
    let i = 0;
    const typeSpeed = 100;
    
    function typeWriter() {
        if (i < text.length) {
            heroTitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, typeSpeed);
        } else {
            // Blinking cursor effect
            setInterval(() => {
                heroTitle.style.borderRight = heroTitle.style.borderRight === '3px solid transparent' 
                    ? '3px solid rgba(255, 255, 255, 0.8)' 
                    : '3px solid transparent';
            }, 750);
        }
    }
    
    // Start typing after a delay
    setTimeout(typeWriter, 1000);
}

// Scroll-triggered animations
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(`
        .animate-on-scroll, .slide-in-left, .slide-in-right, 
        .scale-in, .fade-in, .fade-in-up, .bounce-in, 
        .rotate-in, .flip-in, .card-3d
    `);
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add a small delay for staggered elements
                const delay = entry.target.classList.contains('stagger-1') ? 100 :
                            entry.target.classList.contains('stagger-2') ? 200 :
                            entry.target.classList.contains('stagger-3') ? 300 :
                            entry.target.classList.contains('stagger-4') ? 400 :
                            entry.target.classList.contains('stagger-5') ? 500 :
                            entry.target.classList.contains('stagger-6') ? 600 : 0;
                
                setTimeout(() => {
                    entry.target.classList.add('animate');
                }, delay);
                
                // Unobserve after animation
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Animated counters
function initCounterAnimations() {
    const counters = document.querySelectorAll('.counter');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target')) || 100;
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;
                
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                };
                
                updateCounter();
                counterObserver.unobserve(counter);
            }
        });
    });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// Parallax scrolling effects
function initParallaxEffects() {
    const parallaxElements = document.querySelectorAll('.parallax');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach(element => {
            const rate = scrolled * -0.5;
            element.style.transform = `translateY(${rate}px)`;
        });
    });
}

// Progress bars animation
function initProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                progressObserver.unobserve(entry.target);
            }
        });
    });
    
    progressBars.forEach(bar => {
        progressObserver.observe(bar);
    });
}

// Enhanced button interactions
function initButtonAnimations() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        // Ripple effect
        button.addEventListener('click', function(e) {
            if (!this.classList.contains('ripple')) return;
            
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                left: ${x}px;
                top: ${y}px;
                width: 0;
                height: 0;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.6);
                transform: translate(-50%, -50%);
                animation: rippleEffect 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
        
        // Wobble effect on double click
        button.addEventListener('dblclick', function() {
            this.classList.add('wobble');
            setTimeout(() => {
                this.classList.remove('wobble');
            }, 1000);
        });
    });
    
    // Add ripple effect CSS
    const rippleCSS = `
        @keyframes rippleEffect {
            0% {
                width: 0;
                height: 0;
                opacity: 1;
            }
            100% {
                width: 200px;
                height: 200px;
                opacity: 0;
            }
        }
    `;
    
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = rippleCSS;
    document.head.appendChild(rippleStyle);
}

// Text reveal animation
function initTextRevealAnimations() {
    const textRevealElements = document.querySelectorAll('.text-reveal');
    
    const textObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'reveal 2s ease-in-out';
                textObserver.unobserve(entry.target);
            }
        });
    });
    
    textRevealElements.forEach(element => {
        textObserver.observe(element);
    });
}

// Enhanced form animations
function initFormAnimations() {
    const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');
    
    formInputs.forEach(input => {
        // Focus animations
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
        
        // Typing animation
        input.addEventListener('input', function() {
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = 'pulse 0.3s ease';
            }, 10);
        });
    });
}

// Scroll-based navbar animations
function initNavbarAnimations() {
    const navbar = document.querySelector('.header');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        // Enhanced header effects
        if (currentScrollY > 100) {
            navbar.style.background = 'rgba(249, 250, 251, 0.98)';
            navbar.style.backdropFilter = 'blur(20px)';
            navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(249, 250, 251, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        }
        
        // Auto-hide/show navbar
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
    });
}

// Initialize all animation systems
function initAllAnimations() {
    initButtonAnimations();
    initTextRevealAnimations();
    initFormAnimations();
    initNavbarAnimations();
}

// Call initialization
document.addEventListener('DOMContentLoaded', initAllAnimations);