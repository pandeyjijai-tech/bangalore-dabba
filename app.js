// The Bangalore Dabba - Interactive Functionality with Carousel Support

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initializeNavigation();
    initializeCarousels();
    initializeVideoPlayers();
    initializeScrollEffects();
    initializeFormHandling();
    initializeCTAButtons();
    initializeAnimations();
});

// Navigation functionality
function initializeNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav__link');
    
    // Mobile menu toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (navToggle && navMenu) {
            const isClickInsideNav = navMenu.contains(event.target) || navToggle.contains(event.target);
            if (!isClickInsideNav && navMenu.classList.contains('active')) {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        }
    });
}

// Carousel functionality
function initializeCarousels() {
    // Initialize transparency carousel
    const transparencyCarousel = document.getElementById('transparency-carousel');
    if (transparencyCarousel) {
        initializeCarousel('transparency-carousel', 4000); // 4 second intervals
    }
    
    // Initialize menu carousel
    const menuCarousel = document.getElementById('menu-carousel');
    if (menuCarousel) {
        initializeCarousel('menu-carousel', 5000); // 5 second intervals
    }
}

function initializeCarousel(carouselId, autoRotateInterval = 4000) {
    const carousel = document.getElementById(carouselId);
    if (!carousel) return;
    
    const slides = carousel.querySelectorAll('.carousel-slide');
    const dots = carousel.parentElement.querySelectorAll('.carousel-dot');
    let currentSlide = 0;
    let autoRotateTimer;
    let isUserInteracting = false;
    
    if (slides.length === 0) return;
    
    // Show specific slide
    function showSlide(index) {
        // Hide all slides
        slides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        // Remove active class from all dots
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Show current slide
        if (slides[index]) {
            slides[index].classList.add('active');
        }
        
        // Activate current dot
        if (dots[index]) {
            dots[index].classList.add('active');
        }
        
        currentSlide = index;
    }
    
    // Next slide
    function nextSlide() {
        const nextIndex = (currentSlide + 1) % slides.length;
        showSlide(nextIndex);
    }
    
    // Start auto rotation
    function startAutoRotate() {
        if (autoRotateTimer) clearInterval(autoRotateTimer);
        autoRotateTimer = setInterval(() => {
            if (!isUserInteracting) {
                nextSlide();
            }
        }, autoRotateInterval);
    }
    
    // Stop auto rotation
    function stopAutoRotate() {
        if (autoRotateTimer) {
            clearInterval(autoRotateTimer);
        }
    }
    
    // Initialize dots functionality
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            isUserInteracting = true;
            showSlide(index);
            
            // Resume auto rotation after 3 seconds of no interaction
            setTimeout(() => {
                isUserInteracting = false;
            }, 3000);
        });
    });
    
    // Pause on hover
    carousel.addEventListener('mouseenter', () => {
        isUserInteracting = true;
    });
    
    carousel.addEventListener('mouseleave', () => {
        isUserInteracting = false;
    });
    
    // Keyboard navigation
    carousel.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            isUserInteracting = true;
            nextSlide();
            setTimeout(() => { isUserInteracting = false; }, 3000);
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            isUserInteracting = true;
            const prevIndex = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(prevIndex);
            setTimeout(() => { isUserInteracting = false; }, 3000);
        }
    });
    
    // Make carousel focusable for keyboard navigation
    carousel.setAttribute('tabindex', '0');
    
    // Initialize first slide and start auto rotation
    showSlide(0);
    startAutoRotate();
    
    // Pause auto rotation when page is not visible
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            stopAutoRotate();
        } else {
            startAutoRotate();
        }
    });
}

// Video player functionality
function initializeVideoPlayers() {
    // Sample meal prep video
    const sampleVideoButton = document.getElementById('play-sample-video');
    if (sampleVideoButton) {
        sampleVideoButton.addEventListener('click', function() {
            playVideo('sample', 'Watch How We Make Today\'s Dal Tadka', 'sample-cooking-video.mp4');
        });
    }
    
    // Chef introduction video
    const chefVideoButton = document.getElementById('play-chef-video');
    if (chefVideoButton) {
        chefVideoButton.addEventListener('click', function() {
            playVideo('chef', 'Meet Chef Priya Sharma', 'chef-introduction-video.mp4');
        });
    }
    
    // Watch sample videos buttons
    const watchSampleButtons = document.querySelectorAll('.hero__cta-secondary, .btn:contains("Watch Sample Videos")');
    watchSampleButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.textContent.includes('Watch Sample') || this.textContent.includes('Sample Videos')) {
                e.preventDefault();
                scrollToSection('about');
                showNotification('Scroll down to watch our daily meal preparation videos!', 'info');
            }
        });
    });
}

function playVideo(type, title, videoUrl) {
    // Create modal for video playback (simulated)
    const modal = createVideoModal(type, title, videoUrl);
    document.body.appendChild(modal);
    
    // Show modal with animation
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
    
    // Track video play event
    trackEvent('Video', 'play', type);
}

function createVideoModal(type, title, videoUrl) {
    const modal = document.createElement('div');
    modal.className = 'video-modal';
    modal.innerHTML = `
        <div class="video-modal__backdrop"></div>
        <div class="video-modal__content">
            <div class="video-modal__header">
                <h3>${title}</h3>
                <button class="video-modal__close" aria-label="Close video">&times;</button>
            </div>
            <div class="video-modal__player">
                <div class="video-placeholder-large">
                    <div class="video-placeholder__icon">🎬</div>
                    <p>Video player will be integrated here</p>
                    <p class="video-note">Currently showing placeholder for: ${videoUrl}</p>
                    <button class="btn btn--primary">Play ${type === 'chef' ? 'Chef Introduction' : 'Cooking Process'}</button>
                </div>
            </div>
        </div>
    `;
    
    // Add styles for the modal
    const style = document.createElement('style');
    style.textContent = `
        .video-modal {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            z-index: 10000;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
        }
        
        .video-modal.active {
            opacity: 1;
            visibility: visible;
        }
        
        .video-modal__backdrop {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.8);
        }
        
        .video-modal__content {
            position: relative;
            max-width: 800px;
            margin: 5vh auto;
            background: var(--color-surface);
            border-radius: var(--radius-lg);
            overflow: hidden;
            box-shadow: var(--shadow-lg);
        }
        
        .video-modal__header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: var(--space-20);
            border-bottom: 1px solid var(--color-border);
        }
        
        .video-modal__header h3 {
            margin: 0;
            color: var(--color-text);
        }
        
        .video-modal__close {
            background: none;
            border: none;
            font-size: var(--font-size-2xl);
            cursor: pointer;
            color: var(--color-text-secondary);
            transition: color 0.2s ease;
        }
        
        .video-modal__close:hover {
            color: var(--color-error);
        }
        
        .video-modal__player {
            aspect-ratio: 16/9;
            background: var(--color-background);
        }
        
        .video-placeholder-large {
            height: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: var(--space-32);
            text-align: center;
            background: linear-gradient(135deg, var(--color-bg-1), var(--color-bg-2));
        }
        
        .video-placeholder-large .video-placeholder__icon {
            font-size: 4rem;
            margin-bottom: var(--space-20);
        }
        
        .video-note {
            color: var(--color-text-secondary);
            font-size: var(--font-size-sm);
            margin-bottom: var(--space-20);
        }
    `;
    
    if (!document.querySelector('.video-modal-styles')) {
        style.className = 'video-modal-styles';
        document.head.appendChild(style);
    }
    
    // Close modal functionality
    const closeButton = modal.querySelector('.video-modal__close');
    const backdrop = modal.querySelector('.video-modal__backdrop');
    
    function closeModal() {
        modal.classList.remove('active');
        setTimeout(() => {
            if (modal.parentNode) {
                modal.parentNode.removeChild(modal);
            }
        }, 300);
    }
    
    closeButton.addEventListener('click', closeModal);
    backdrop.addEventListener('click', closeModal);
    
    // Close with Escape key
    modal.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
    
    return modal;
}

// Smooth scrolling and scroll effects
function initializeScrollEffects() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            scrollToSection(targetId.substring(1));
        });
    });
    
    // Header background on scroll
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', debounce(function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add/remove scrolled class for styling
        if (scrollTop > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Hide/show header on scroll direction change
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    }, 10));
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll(
        '.feature-card, .menu-card, .chef-section, .why-choose__item, .testimonial, .pricing__card, .eco-feature'
    );
    
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

function scrollToSection(sectionId) {
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        const offsetTop = targetSection.offsetTop - 80; // Account for fixed header
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Form handling and validation
function initializeFormHandling() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission(this);
        });
        
        // Real-time validation
        const formInputs = contactForm.querySelectorAll('.form-control');
        formInputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                if (this.classList.contains('error')) {
                    validateField(this);
                }
            });
        });
    }
}

// Handle form submission
function handleFormSubmission(form) {
    const submitButton = form.querySelector('button[type="submit"]');
    const formData = new FormData(form);
    
    // Validate all fields
    const isValid = validateForm(form);
    
    if (!isValid) {
        showNotification('Please fill in all required fields correctly.', 'error');
        return;
    }
    
    // Show loading state
    submitButton.classList.add('loading');
    submitButton.disabled = true;
    
    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
        // Reset loading state
        submitButton.classList.remove('loading');
        submitButton.disabled = false;
        
        // Show success message
        showNotification('Thank you! We\'ll get in touch with you soon.', 'success');
        
        // Reset form
        form.reset();
        
        // Track form submission
        trackEvent('Form', 'submit', 'contact');
        
        // Log form data for development (remove in production)
        console.log('Form submitted with data:', Object.fromEntries(formData));
        
    }, 2000);
}

// Form validation functions
function validateForm(form) {
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Remove existing error styles
    field.classList.remove('error');
    removeFieldError(field);
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required.';
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address.';
        }
    }
    
    // Phone validation (Indian phone numbers)
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[+]?[0-9]{10,13}$/;
        if (!phoneRegex.test(value.replace(/\s/g, ''))) {
            isValid = false;
            errorMessage = 'Please enter a valid phone number.';
        }
    }
    
    // Show error if validation failed
    if (!isValid) {
        field.classList.add('error');
        showFieldError(field, errorMessage);
    }
    
    return isValid;
}

function showFieldError(field, message) {
    const errorElement = document.createElement('span');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    errorElement.style.color = 'var(--color-error)';
    errorElement.style.fontSize = 'var(--font-size-sm)';
    errorElement.style.marginTop = 'var(--space-4)';
    errorElement.style.display = 'block';
    
    field.parentNode.appendChild(errorElement);
}

function removeFieldError(field) {
    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
        errorElement.remove();
    }
}

// CTA Button functionality
function initializeCTAButtons() {
    const ctaButtons = document.querySelectorAll(
        '.nav__cta, .hero__cta-primary, .hero__cta-secondary, .btn--primary, .btn--outline'
    );
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const buttonText = this.textContent.trim();
            
            // Check for all trial-related button texts
            if (buttonText.includes('Trial') || buttonText.includes('₹99') || buttonText.includes('Start Your Trial')) {
                e.preventDefault();
                handleTrialSignup();
            } else if (buttonText.includes('Watch Sample') || buttonText.includes('Sample Videos')) {
                e.preventDefault();
                handleSampleVideoView();
            } else if (buttonText.includes('Choose Plan')) {
                e.preventDefault();
                handlePlanSelection(this);
            } else if (buttonText.includes('Send Inquiry')) {
                // Form submission is handled by form event listener
                return;
            }
        });
    });
}

function handleTrialSignup() {
    // Scroll to contact form and pre-select trial option
    scrollToSection('contact');
    
    const mealPreferenceSelect = document.getElementById('meal-preference');
    
    // Pre-fill the meal preference with trial option
    if (mealPreferenceSelect) {
        setTimeout(() => {
            mealPreferenceSelect.value = 'trial';
            // Add a subtle highlight to show it was pre-filled
            mealPreferenceSelect.style.backgroundColor = 'var(--color-bg-3)';
            mealPreferenceSelect.style.transition = 'background-color 0.5s ease';
            
            setTimeout(() => {
                mealPreferenceSelect.style.backgroundColor = '';
            }, 2000);
            
        }, 1000);
    }
    
    showNotification('Fill out the form below to start your ₹99 trial!', 'info');
    trackEvent('CTA', 'click', 'trial-signup');
}

function handleSampleVideoView() {
    // Scroll to meal prep section
    scrollToSection('about');
    
    setTimeout(() => {
        showNotification('Click on the video thumbnails to watch our cooking process!', 'info');
    }, 1000);
    
    trackEvent('CTA', 'click', 'sample-videos');
}

function handlePlanSelection(button) {
    // Find the closest pricing card and get plan details
    const pricingCard = button.closest('.pricing__card');
    if (!pricingCard) return;
    
    const planName = pricingCard.querySelector('h3').textContent;
    const planPrice = pricingCard.querySelector('.pricing__amount').textContent;
    
    // Scroll to contact form and pre-fill information
    scrollToSection('contact');
    
    const mealPreferenceSelect = document.getElementById('meal-preference');
    
    if (mealPreferenceSelect) {
        setTimeout(() => {
            let optionValue = 'medium'; // default
            
            if (planName.toLowerCase().includes('trial')) {
                optionValue = 'trial';
            } else if (planName.toLowerCase().includes('large')) {
                optionValue = 'large';
            } else if (planName.toLowerCase().includes('medium')) {
                optionValue = 'medium';
            }
            
            mealPreferenceSelect.value = optionValue;
            
            // Add a subtle highlight to show it was pre-filled
            mealPreferenceSelect.style.backgroundColor = 'var(--color-bg-3)';
            mealPreferenceSelect.style.transition = 'background-color 0.5s ease';
            
            setTimeout(() => {
                mealPreferenceSelect.style.backgroundColor = '';
            }, 2000);
            
        }, 1000);
    }
    
    showNotification(`Selected ${planName} (₹${planPrice}). Fill out the form below!`, 'success');
    trackEvent('CTA', 'click', `plan-${planName.toLowerCase()}`);
}

// Animation initialization
function initializeAnimations() {
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        .feature-card,
        .menu-card,
        .chef-section,
        .why-choose__item,
        .testimonial,
        .pricing__card,
        .eco-feature {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .feature-card.animate-in,
        .menu-card.animate-in,
        .chef-section.animate-in,
        .why-choose__item.animate-in,
        .testimonial.animate-in,
        .pricing__card.animate-in,
        .eco-feature.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .form-control.error {
            border-color: var(--color-error);
            box-shadow: 0 0 0 3px rgba(var(--color-error-rgb), 0.1);
        }
        
        .header {
            transition: transform 0.3s ease;
        }
        
        .header.scrolled {
            background: rgba(var(--color-surface-rgb, 255, 255, 253), 0.95);
            backdrop-filter: blur(20px);
        }
    `;
    document.head.appendChild(style);
    
    // Typing effect for hero title (optional)
    const heroTitle = document.querySelector('.hero__title');
    if (heroTitle) {
        // Simple fade-in effect instead of typing (more professional)
        setTimeout(() => {
            heroTitle.style.opacity = '0';
            heroTitle.style.transform = 'translateY(20px)';
            heroTitle.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            
            setTimeout(() => {
                heroTitle.style.opacity = '1';
                heroTitle.style.transform = 'translateY(0)';
            }, 200);
        }, 300);
    }
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.textContent = message;
    
    // Styling
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--color-${type === 'error' ? 'error' : type === 'success' ? 'success' : 'info'});
        color: ${type === 'info' ? 'var(--color-text)' : 'var(--color-btn-primary-text)'};
        padding: var(--space-12) var(--space-20);
        border-radius: var(--radius-base);
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        max-width: 300px;
        font-size: var(--font-size-sm);
        font-weight: var(--font-weight-medium);
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
    `;
    
    if (type === 'info') {
        notification.style.background = 'var(--color-surface)';
        notification.style.border = '1px solid var(--color-border)';
    }
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 4000);
    
    // Click to dismiss
    notification.addEventListener('click', () => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    });
}

// Utility functions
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

// Performance optimization
function optimizeImages() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (img.loading !== 'lazy') {
            img.loading = 'lazy';
        }
    });
}

// Initialize image optimization
optimizeImages();

// Handle page visibility changes
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Page is hidden - could pause carousels or videos
        console.log('Page hidden');
    } else {
        // Page is visible - resume functionality
        console.log('Page visible');
    }
});

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    // Could send error reporting to analytics service
});

// Service worker registration (for future PWA features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Uncomment when service worker is implemented
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered'))
        //     .catch(error => console.log('SW registration failed'));
    });
}

// Initialize keyboard navigation
document.addEventListener('keydown', function(e) {
    // Add keyboard shortcuts if needed
    if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
            case 'k':
                e.preventDefault();
                // Focus on contact form
                const firstInput = document.querySelector('.contact__form input');
                if (firstInput) {
                    firstInput.focus();
                    scrollToSection('contact');
                }
                break;
        }
    }
    
    // Escape key to close any open modals
    if (e.key === 'Escape') {
        const openModal = document.querySelector('.video-modal.active');
        if (openModal) {
            const closeButton = openModal.querySelector('.video-modal__close');
            if (closeButton) {
                closeButton.click();
            }
        }
    }
});

// Analytics tracking (placeholder)
function trackEvent(category, action, label) {
    // Integration with Google Analytics or other analytics service
    console.log('Event tracked:', { category, action, label });
    
    // Example: gtag('event', action, {
    //     event_category: category,
    //     event_label: label
    // });
}

// Track CTA clicks
document.addEventListener('click', function(e) {
    if (e.target.matches('.btn--primary, .nav__cta')) {
        const buttonText = e.target.textContent.trim();
        trackEvent('CTA', 'click', buttonText);
    }
    
    // Track carousel dot clicks
    if (e.target.matches('.carousel-dot')) {
        trackEvent('Carousel', 'navigation', 'dot-click');
    }
    
    // Track video play buttons
    if (e.target.matches('.play-button, .play-button *')) {
        trackEvent('Video', 'play-attempt', 'thumbnail-click');
    }
});

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        validateField,
        validateForm,
        showNotification,
        handleTrialSignup,
        initializeCarousel
    };
}

// Touch/swipe support for carousels on mobile
function addSwipeSupport() {
    let touchStartX = 0;
    let touchEndX = 0;
    
    document.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    document.addEventListener('touchend', function(e) {
        const carouselElement = e.target.closest('.carousel-slides');
        if (!carouselElement) return;
        
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe(carouselElement);
    });
    
    function handleSwipe(carouselElement) {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) < swipeThreshold) return;
        
        const slides = carouselElement.querySelectorAll('.carousel-slide');
        const currentSlide = Array.from(slides).findIndex(slide => slide.classList.contains('active'));
        
        if (diff > 0) {
            // Swipe left - next slide
            const nextSlide = (currentSlide + 1) % slides.length;
            showSlideInCarousel(carouselElement, nextSlide);
        } else {
            // Swipe right - previous slide
            const prevSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlideInCarousel(carouselElement, prevSlide);
        }
        
        trackEvent('Carousel', 'navigation', 'swipe');
    }
    
    function showSlideInCarousel(carouselElement, index) {
        const slides = carouselElement.querySelectorAll('.carousel-slide');
        const dots = carouselElement.parentElement.querySelectorAll('.carousel-dot');
        
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        if (slides[index]) slides[index].classList.add('active');
        if (dots[index]) dots[index].classList.add('active');
    }
}

// Initialize swipe support
addSwipeSupport();

console.log('🍛 The Bangalore Dabba - Website Loaded Successfully!');
console.log('💚 Features: Carousel navigation, Video modals, Form validation, Mobile swipe support');
console.log('🎨 Transparent, eco-friendly, and delicious - Your kitchen, our transparency!');