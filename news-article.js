// News Article Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Table of Contents functionality
    initializeTOC();
    
    // Share functionality
    initializeShareButtons();
    
    // Reading progress indicator
    initializeReadingProgress();
    
    // Smooth scrolling for anchor links
    initializeSmoothScrolling();
    
    // Initialize animations
    initializeAnimations();
});

// Table of Contents
function initializeTOC() {
    const tocLinks = document.querySelectorAll('.toc-link');
    const sections = document.querySelectorAll('.article-body h2');
    
    if (tocLinks.length === 0 || sections.length === 0) return;
    
    // Update active TOC link on scroll
    const observerOptions = {
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                tocLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        // Add IDs to sections for TOC
        if (!section.id) {
            section.id = section.textContent.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        }
        observer.observe(section);
        
        // Update TOC links with correct hrefs
        const sectionId = section.id;
        tocLinks.forEach(link => {
            const linkText = link.textContent.toLowerCase().replace(/[^a-z0-9]+/g, '-');
            if (linkText === sectionId) {
                link.href = `#${sectionId}`;
            }
        });
    });
}

// Share functionality
function initializeShareButtons() {
    const shareButtons = document.querySelectorAll('.share-btn');
    const currentUrl = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(document.title);
    
    shareButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            let shareUrl;
            const platform = this.className.includes('facebook') ? 'facebook' :
                           this.className.includes('twitter') ? 'twitter' :
                           this.className.includes('linkedin') ? 'linkedin' : 'link';
            
            switch(platform) {
                case 'facebook':
                    shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`;
                    break;
                case 'twitter':
                    shareUrl = `https://twitter.com/intent/tweet?url=${currentUrl}&text=${title}`;
                    break;
                case 'linkedin':
                    shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${currentUrl}`;
                    break;
                case 'link':
                    // Copy to clipboard
                    navigator.clipboard.writeText(window.location.href).then(() => {
                        showNotification('Link copied to clipboard!');
                    });
                    return;
            }
            
            if (platform !== 'link') {
                window.open(shareUrl, '_blank', 'width=600,height=400');
            }
        });
    });
}

// Reading progress indicator
function initializeReadingProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'reading-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, var(--secondary), var(--accent));
        z-index: 1000;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const scrollTop = window.pageYOffset;
        const progress = (scrollTop / documentHeight) * 100;
        
        progressBar.style.width = `${progress}%`;
    });
}

// Smooth scrolling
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

// Animations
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
    document.querySelectorAll('.initiative-card, .stat-item, .feature-list li').forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// Notification system
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        border-left: 4px solid #27ae60;
        z-index: 1000;
        max-width: 300px;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Add CSS for animations
const animationStyles = document.createElement('style');
animationStyles.textContent = `
    .fade-in {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s, transform 0.6s;
    }
    
    .animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .initiative-card:nth-child(1) { transition-delay: 0.1s; }
    .initiative-card:nth-child(2) { transition-delay: 0.2s; }
    .initiative-card:nth-child(3) { transition-delay: 0.3s; }
    
    .stat-item:nth-child(1) { transition-delay: 0.1s; }
    .stat-item:nth-child(2) { transition-delay: 0.2s; }
    .stat-item:nth-child(3) { transition-delay: 0.3s; }
    .stat-item:nth-child(4) { transition-delay: 0.4s; }
    
    .feature-list li:nth-child(1) { transition-delay: 0.1s; }
    .feature-list li:nth-child(2) { transition-delay: 0.2s; }
    .feature-list li:nth-child(3) { transition-delay: 0.3s; }
    .feature-list li:nth-child(4) { transition-delay: 0.4s; }
`;
document.head.appendChild(animationStyles);