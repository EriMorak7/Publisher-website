// Submissions Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize FAQ functionality
    initializeFAQ();
    
    // Initialize smooth scrolling
    initializeSmoothScrolling();
    
    // Initialize submission portal interactions
    initializePortalInteractions();
    
    // Add animation to process steps
    animateProcessSteps();
    
    // Add hover effects to interactive elements
    initializeHoverEffects();
});

// FAQ Accordion Functionality
function initializeFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const isActive = this.classList.contains('active');
            
            // Close all other FAQs
            document.querySelectorAll('.faq-question').forEach(q => {
                q.classList.remove('active');
                q.nextElementSibling.classList.remove('active');
            });
            
            // Open clicked FAQ if it wasn't active
            if (!isActive) {
                this.classList.add('active');
                answer.classList.add('active');
            }
        });
    });
}

// Smooth scrolling for internal links
function initializeSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Submission portal interactions
function initializePortalInteractions() {
    const submitButton = document.querySelector('.portal-actions .btn-primary');
    const faqButton = document.querySelector('.portal-actions .btn-outline');
    
    if (submitButton) {
        submitButton.addEventListener('click', function() {
            // In a real implementation, this would open the submission portal
            // For demo purposes, show a message
            showNotification('Submission portal would open here. In a live site, this would connect to your submission system.', 'info');
        });
    }
    
    if (faqButton) {
        faqButton.addEventListener('click', function() {
            // Scroll to FAQ section
            document.querySelector('.faq-section').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }
}

// Animate process steps on scroll
function animateProcessSteps() {
    const processSteps = document.querySelectorAll('.process-step');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    processSteps.forEach((step, index) => {
        step.style.opacity = '0';
        step.style.transform = 'translateX(-20px)';
        step.style.transition = `all 0.6s ease ${index * 0.2}s`;
        observer.observe(step);
    });
}

// Initialize hover effects
function initializeHoverEffects() {
    // Add hover effects to stat cards
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.stat-icon');
            icon.style.transform = 'scale(1.1) rotate(5deg)';
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.stat-icon');
            icon.style.transform = 'scale(1) rotate(0deg)';
        });
    });
    
    // Add hover effects to requirement items
    const requirements = document.querySelectorAll('.requirement');
    requirements.forEach(req => {
        req.addEventListener('mouseenter', function() {
            const icon = this.querySelector('i');
            icon.style.transform = 'scale(1.2)';
            icon.style.color = 'var(--primary)';
        });
        
        req.addEventListener('mouseleave', function() {
            const icon = this.querySelector('i');
            icon.style.transform = 'scale(1)';
            icon.style.color = 'var(--secondary)';
        });
    });
}

// Show notification (for demo purposes)
function showNotification(message, type = 'info') {
    // Create notification element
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
        border-left: 4px solid ${type === 'info' ? 'var(--accent)' : 'var(--secondary)'};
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

// Email functionality (for demo purposes)
function initializeEmailLinks() {
    const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
    emailLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (!this.getAttribute('href').includes('@')) {
                e.preventDefault();
                showNotification('This would open your email client in a live implementation.', 'info');
            }
        });
    });
}

// Print submission guidelines
function printGuidelines() {
    const printButton = document.createElement('button');
    printButton.className = 'btn btn-outline';
    printButton.innerHTML = '<i class="fas fa-print"></i> Print Guidelines';
    printButton.style.marginTop = '2rem';
    printButton.style.marginLeft = 'auto';
    printButton.style.marginRight = 'auto';
    printButton.style.display = 'block';
    
    printButton.addEventListener('click', function() {
        window.print();
    });
    
    const guidelinesSection = document.querySelector('.guidelines-section .container');
    if (guidelinesSection) {
        guidelinesSection.appendChild(printButton);
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeFAQ();
    initializeSmoothScrolling();
    initializePortalInteractions();
    animateProcessSteps();
    initializeHoverEffects();
    initializeEmailLinks();
    printGuidelines();
});

// Add print styles
const printStyles = `
@media print {
    header, footer, .author-stats, .submission-portal, .faq-section {
        display: none !important;
    }
    
    .page-header {
        background: white !important;
        color: black !important;
        padding: 2rem 0 !important;
    }
    
    .guidelines-content {
        grid-template-columns: 1fr !important;
    }
    
    .guidelines-sidebar {
        display: none !important;
    }
    
    body {
        font-size: 12pt !important;
        line-height: 1.4 !important;
    }
    
    .container {
        max-width: 100% !important;
        padding: 0 !important;
    }
}`;

const styleSheet = document.createElement('style');
styleSheet.textContent = printStyles;
document.head.appendChild(styleSheet);