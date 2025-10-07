// About Page JavaScript

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Initialize animations
document.addEventListener('DOMContentLoaded', function() {
    // Add fade-in class to elements
    const animateElements = document.querySelectorAll('.value-card, .team-member, .timeline-item, .department');
    
    animateElements.forEach((element, index) => {
        element.classList.add('fade-in');
        
        // Add staggered delay
        const delayClass = `stagger-delay-${(index % 5) + 1}`;
        element.classList.add(delayClass);
        
        observer.observe(element);
    });
    
    // Mission stats counter animation
    animateStats();
    
    // Team member hover effects
    initializeTeamInteractions();
});

// Animate statistics counters
function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    const duration = 2000; // 2 seconds
    const frameRate = 30; // frames per second
    const frameDuration = 1000 / frameRate;
    const totalFrames = Math.round(duration / frameDuration);
    
    stats.forEach(stat => {
        const target = parseInt(stat.textContent);
        let current = 0;
        const increment = target / totalFrames;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            stat.textContent = Math.floor(current) + (stat.textContent.includes('+') ? '+' : '');
        }, frameDuration);
    });
}

// Team member interactions
function initializeTeamInteractions() {
    const teamMembers = document.querySelectorAll('.team-member');
    
    teamMembers.forEach(member => {
        member.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
        });
        
        member.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.15)';
        });
        
        // Click to expand bio (mobile)
        member.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                this.classList.toggle('expanded');
                
                const bio = this.querySelector('.member-bio');
                if (this.classList.contains('expanded')) {
                    bio.style.display = 'block';
                    bio.style.height = 'auto';
                } else {
                    bio.style.display = '-webkit-box';
                }
            }
        });
    });
}

// Timeline animation
function animateTimeline() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    timelineItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, index * 200);
    });
}

// Value cards hover effect enhancement
function enhanceValueCards() {
    const valueCards = document.querySelectorAll('.value-card');
    
    valueCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.value-icon');
            icon.style.transform = 'scale(1.1) rotate(5deg)';
            icon.style.backgroundColor = 'var(--secondary)';
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.value-icon');
            icon.style.transform = 'scale(1) rotate(0deg)';
            icon.style.backgroundColor = 'var(--primary)';
        });
    });
}

// Department cards interaction
function initializeDepartmentInteractions() {
    const departments = document.querySelectorAll('.department');
    
    departments.forEach(dept => {
        dept.addEventListener('mouseenter', function() {
            const listItems = this.querySelectorAll('li');
            listItems.forEach((item, index) => {
                setTimeout(() => {
                    item.style.transform = 'translateX(10px)';
                    item.style.color = 'var(--primary)';
                }, index * 100);
            });
        });
        
        dept.addEventListener('mouseleave', function() {
            const listItems = this.querySelectorAll('li');
            listItems.forEach(item => {
                item.style.transform = 'translateX(0)';
                item.style.color = '';
            });
        });
    });
}

// Initialize all interactions when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    animateStats();
    initializeTeamInteractions();
    animateTimeline();
    enhanceValueCards();
    initializeDepartmentInteractions();
});

// Smooth scrolling for internal links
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

// Parallax effect for header
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.page-header');
    if (parallax) {
        const rate = scrolled * -0.5;
        parallax.style.transform = `translate3d(0px, ${rate}px, 0px)`;
    }
});

// Mobile menu toggle (reuse from main script if needed)
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    if (hamburger && navMenu) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
}));