// Contact Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize form functionality
    initializeContactForm();
    
    // Initialize email link functionality
    initializeEmailLinks();
    
    // Initialize social media interactions
    initializeSocialInteractions();
    
    // Add animations
    initializeAnimations();
});

// Contact Form Handling
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate form
        if (validateForm()) {
            // Show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                // In a real implementation, you would send the form data to your server
                const formData = new FormData(contactForm);
                const formObject = Object.fromEntries(formData);
                
                console.log('Form submission:', formObject);
                
                // Show success message
                showFormSuccess();
                
                // Reset form
                contactForm.reset();
                
                // Restore button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        }
    });
    
    // Real-time validation
    const formInputs = contactForm.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            clearFieldError(this);
        });
    });
}

// Form Validation
function validateForm() {
    const contactForm = document.getElementById('contactForm');
    const requiredFields = contactForm.querySelectorAll('[required]');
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
    const fieldName = field.getAttribute('name') || field.getAttribute('id');
    
    // Clear previous error
    clearFieldError(field);
    
    // Check required fields
    if (field.hasAttribute('required') && !value) {
        showFieldError(field, 'This field is required');
        return false;
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showFieldError(field, 'Please enter a valid email address');
            return false;
        }
    }
    
    // Phone validation (basic)
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        const cleanPhone = value.replace(/[^\d+]/g, '');
        if (!phoneRegex.test(cleanPhone)) {
            showFieldError(field, 'Please enter a valid phone number');
            return false;
        }
    }
    
    // Show success state
    field.classList.add('success');
    return true;
}

function showFieldError(field, message) {
    field.classList.add('error');
    
    const errorElement = document.createElement('div');
    errorElement.className = 'form-message error';
    errorElement.textContent = message;
    
    field.parentNode.appendChild(errorElement);
}

function clearFieldError(field) {
    field.classList.remove('error', 'success');
    
    const existingError = field.parentNode.querySelector('.form-message');
    if (existingError) {
        existingError.remove();
    }
}

// Form Success Message
function showFormSuccess() {
    const notification = document.createElement('div');
    notification.className = 'form-success-notification';
    notification.innerHTML = `
        <div class="success-content">
            <i class="fas fa-check-circle"></i>
            <div>
                <h4>Message Sent Successfully!</h4>
                <p>Thank you for contacting Prestige Publications. We'll get back to you within 24-48 hours.</p>
            </div>
            <button class="close-notification">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        padding: 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        border-left: 4px solid #27ae60;
        z-index: 1000;
        max-width: 400px;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.close-notification');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    });
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }
    }, 5000);
}

// Email Link Functionality
function initializeEmailLinks() {
    const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
    
    emailLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // In a real implementation, you might want to track email clicks
            console.log('Email link clicked:', this.href);
            
            // You could add analytics tracking here
            // trackEmailClick(this.href);
        });
    });
}

// Social Media Interactions
function initializeSocialInteractions() {
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const platform = this.className.includes('facebook') ? 'Facebook' :
                           this.className.includes('twitter') ? 'Twitter' :
                           this.className.includes('instagram') ? 'Instagram' :
                           this.className.includes('linkedin') ? 'LinkedIn' :
                           this.className.includes('goodreads') ? 'Goodreads' :
                           this.className.includes('youtube') ? 'YouTube' : 'Social Media';
            
            // Show notification
            showNotification(`This would open ${platform} in a new window. In a live site, this would link to your ${platform} profile.`);
            
            // In a real implementation, you would actually open the social media link
            // window.open(this.href, '_blank');
        });
    });
}

// Show Notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'info' ? 'info-circle' : 'check-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        border-left: 4px solid ${type === 'info' ? 'var(--accent)' : '#27ae60'};
        z-index: 1000;
        max-width: 400px;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    });
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }
    }, 5000);
}

// Initialize Animations
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.contact-method, .faq-item, .social-link').forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// Phone Number Formatting
function initializePhoneFormatting() {
    const phoneInput = document.getElementById('phone');
    
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length > 0) {
                value = value.match(/(\d{0,3})(\d{0,3})(\d{0,4})/);
                e.target.value = !value[2] ? value[1] : '(' + value[1] + ') ' + value[2] + (value[3] ? '-' + value[3] : '');
            }
        });
    }
}

// Department Contact Hover Effects
function initializeDepartmentHover() {
    const contactMethods = document.querySelectorAll('.contact-method');
    
    contactMethods.forEach(method => {
        method.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        method.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
}

// Add CSS for animations and additional styles
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    .fade-in {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s, transform 0.6s;
    }
    
    .animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .form-success-notification .success-content {
        display: flex;
        align-items: flex-start;
        gap: 1rem;
    }
    
    .form-success-notification .success-content i {
        color: #27ae60;
        font-size: 1.5rem;
        margin-top: 0.2rem;
    }
    
    .form-success-notification h4 {
        color: var(--primary);
        margin-bottom: 0.5rem;
        font-size: 1.1rem;
    }
    
    .form-success-notification p {
        color: var(--text-light);
        margin: 0;
        font-size: 0.9rem;
        line-height: 1.4;
    }
    
    .close-notification {
        background: none;
        border: none;
        font-size: 1.2rem;
        cursor: pointer;
        color: var(--text-light);
        margin-left: auto;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .notification-close {
        background: none;
        border: none;
        font-size: 1.2rem;
        cursor: pointer;
        margin-left: auto;
    }
    
    /* Staggered animation delays */
    .contact-method:nth-child(1) { transition-delay: 0.1s; }
    .contact-method:nth-child(2) { transition-delay: 0.2s; }
    .contact-method:nth-child(3) { transition-delay: 0.3s; }
    .contact-method:nth-child(4) { transition-delay: 0.4s; }
    .contact-method:nth-child(5) { transition-delay: 0.5s; }
    .contact-method:nth-child(6) { transition-delay: 0.6s; }
    
    .social-link:nth-child(1) { transition-delay: 0.1s; }
    .social-link:nth-child(2) { transition-delay: 0.2s; }
    .social-link:nth-child(3) { transition-delay: 0.3s; }
    .social-link:nth-child(4) { transition-delay: 0.4s; }
    .social-link:nth-child(5) { transition-delay: 0.5s; }
    .social-link:nth-child(6) { transition-delay: 0.6s; }
`;
document.head.appendChild(additionalStyles);

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeContactForm();
    initializeEmailLinks();
    initializeSocialInteractions();
    initializeAnimations();
    initializePhoneFormatting();
    initializeDepartmentHover();
});