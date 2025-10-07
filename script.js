// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Newsletter Form Submission
const subscribeForm = document.getElementById('subscribeForm');

subscribeForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    
    // In a real application, you would send this data to your server
    console.log('Subscription details:', { name, email });
    
    // Show success message
    alert(`Thank you, ${name}! You've been subscribed to our newsletter.`);
    
    // Reset form
    this.reset();
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Book rating interaction
document.querySelectorAll('.book-rating').forEach(rating => {
    rating.addEventListener('click', function(e) {
        if (e.target.classList.contains('fa-star') || 
            e.target.classList.contains('fa-star-half-alt') ||
            e.target.classList.contains('far')) {
            
            const stars = this.querySelectorAll('i');
            const clickedIndex = Array.from(stars).indexOf(e.target);
            
            stars.forEach((star, index) => {
                if (index <= clickedIndex) {
                    star.classList.remove('far', 'fa-star-half-alt');
                    star.classList.add('fas', 'fa-star');
                } else {
                    star.classList.remove('fas', 'fa-star');
                    star.classList.add('far', 'fa-star');
                }
            });
        }
    });
});

// Simple animation on scroll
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
document.querySelectorAll('.book-card, .link-card, .news-item, .award-item').forEach(el => {
    observer.observe(el);
});

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    .book-card, .link-card, .news-item, .award-item {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.5s, transform 0.5s;
    }
    
    .animate-in {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);