// News & Events Page JavaScript with Create Post Functionality

// Sample blog posts data
let blogPosts = [
    {
        id: 1,
        title: "The Art of Character Development: Insights from Bestselling Authors",
        excerpt: "Learn how top authors create memorable characters that resonate with readers and drive compelling narratives forward.",
        category: "writing",
        image: "https://via.placeholder.com/400x250/3498db/ffffff?text=Writing+Tips",
        date: "2023-12-01",
        author: "Editorial Team",
        readTime: "8 min read",
        featured: false,
        userCreated: false
    },
    {
        id: 2,
        title: "Interview with Elena Rodriguez: Writing Historical Fiction",
        excerpt: "The award-winning author discusses her research process, character development, and the challenges of bringing history to life.",
        category: "authors",
        image: "https://via.placeholder.com/400x250/e74c3c/ffffff?text=Author+Interview",
        date: "2023-11-28",
        author: "Sarah Johnson",
        readTime: "12 min read",
        featured: false,
        userCreated: false
    },
    {
        id: 3,
        title: "Industry Trends: The Future of Publishing in 2024",
        excerpt: "Exploring emerging trends in the publishing industry and what authors and readers can expect in the coming year.",
        category: "industry",
        image: "https://via.placeholder.com/400x250/9b59b6/ffffff?text=Industry+News",
        date: "2023-11-25",
        author: "Michael Chen",
        readTime: "6 min read",
        featured: false,
        userCreated: false
    }
];

// Sample events data
const events = [
    {
        id: 1,
        title: "Book Signing: Sarah Johnson",
        date: "2023-12-05",
        location: "NYC Main Library",
        time: "6:00 PM"
    },
    {
        id: 2,
        title: "Writing Workshop: Character Development",
        date: "2023-12-12",
        location: "Online Event",
        time: "7:00 PM"
    },
    {
        id: 3,
        title: "Author Reading: Michael Chen",
        date: "2023-12-15",
        location: "Chicago Book Festival",
        time: "3:00 PM"
    }
];

// Global variables
let currentFilter = 'all';
let displayedPosts = 3;
let currentDate = new Date();
let nextPostId = 4;

// Default images for categories
const categoryImages = {
    'authors': 'https://via.placeholder.com/400x250/e74c3c/ffffff?text=Author+Interview',
    'writing': 'https://via.placeholder.com/400x250/3498db/ffffff?text=Writing+Tips',
    'industry': 'https://via.placeholder.com/400x250/9b59b6/ffffff?text=Industry+News',
    'reviews': 'https://via.placeholder.com/400x250/27ae60/ffffff?text=Book+Review',
    'events': 'https://via.placeholder.com/400x250/f39c12/ffffff?text=Event+Coverage'
};

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing news page...');
    
    // Load user posts from localStorage
    loadUserPosts();
    
    // Initialize all components
    initializeBlogPosts();
    initializeCalendar();
    initializeEvents();
    initializeFilters();
    initializeLoadMore();
    initializeCreatePost();
    initializeNewsletterForms();
    initializeAnimations();
});

// Load user posts from localStorage
function loadUserPosts() {
    const savedPosts = localStorage.getItem('prestige_user_posts');
    if (savedPosts) {
        try {
            const userPosts = JSON.parse(savedPosts);
            blogPosts = [...blogPosts, ...userPosts];
            nextPostId = Math.max(...blogPosts.map(post => post.id)) + 1;
            console.log('Loaded user posts:', userPosts.length);
        } catch (e) {
            console.error('Error loading user posts:', e);
        }
    }
}

// Save user posts to localStorage
function saveUserPosts() {
    const userPosts = blogPosts.filter(post => post.userCreated);
    localStorage.setItem('prestige_user_posts', JSON.stringify(userPosts));
    console.log('Saved user posts:', userPosts.length);
}

// Initialize blog posts
function initializeBlogPosts() {
    renderBlogPosts();
    updateLoadMoreButton();
}

// Render blog posts to the page
function renderBlogPosts() {
    const blogPostsContainer = document.getElementById('blogPosts');
    if (!blogPostsContainer) {
        console.error('Blog posts container not found');
        return;
    }

    const filteredPosts = getFilteredPosts();
    const postsToShow = filteredPosts.slice(0, displayedPosts);
    
    blogPostsContainer.innerHTML = postsToShow.map(post => createBlogPostHTML(post)).join('');
    
    // Add event listeners for user-created posts
    document.querySelectorAll('.btn-edit').forEach(btn => {
        btn.addEventListener('click', function() {
            const postId = parseInt(this.closest('.blog-post').getAttribute('data-post-id'));
            editPost(postId);
        });
    });
    
    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', function() {
            const postId = parseInt(this.closest('.blog-post').getAttribute('data-post-id'));
            deletePost(postId);
        });
    });
    
    updateLoadMoreButton();
}

// Create blog post HTML
function createBlogPostHTML(post) {
    const categoryClass = getCategoryClass(post.category);
    const formattedDate = formatDate(post.date);
    const isUserPost = post.userCreated;
    
    return `
        <article class="blog-post ${isUserPost ? 'user-post' : ''}" data-category="${post.category}" data-post-id="${post.id}">
            <div class="post-image">
                <img src="${post.image}" alt="${post.title}" onerror="this.src='https://via.placeholder.com/400x250/34495e/ffffff?text=Blog+Post'">
            </div>
            <div class="post-content">
                <span class="post-category ${categoryClass}">${getCategoryLabel(post.category)}</span>
                <h3>${post.title}</h3>
                <p class="post-excerpt">${post.excerpt}</p>
                <div class="post-meta-small">
                    <div class="post-meta-left">
                        <span><i class="far fa-calendar"></i> ${formattedDate}</span>
                        <span><i class="far fa-user"></i> ${post.author}</span>
                        <span><i class="far fa-clock"></i> ${post.readTime}</span>
                    </div>
                </div>
                ${isUserPost ? `
                    <div class="post-actions">
                        <button class="btn-edit">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="btn-delete">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                ` : `
                    <a href="#" class="read-more">
                        Read More <i class="fas fa-arrow-right"></i>
                    </a>
                `}
            </div>
        </article>
    `;
}

// Get filtered posts based on current filter
function getFilteredPosts() {
    if (currentFilter === 'all') {
        return blogPosts;
    }
    return blogPosts.filter(post => post.category === currentFilter);
}

// Initialize create post functionality
function initializeCreatePost() {
    const createPostFab = document.getElementById('createPostFab');
    const createPostModal = document.getElementById('createPostModal');
    const closeModal = document.getElementById('closeModal');
    const cancelPost = document.getElementById('cancelPost');
    const createPostForm = document.getElementById('createPostForm');
    
    if (!createPostFab || !createPostModal) {
        console.error('Create post elements not found');
        return;
    }

    // FAB click handler
    createPostFab.addEventListener('click', function(e) {
        e.preventDefault();
        createPostModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });
    
    // Close modal function
    function closeModalFunc() {
        createPostModal.style.display = 'none';
        document.body.style.overflow = 'auto';
        createPostForm.reset();
        updateCharCounts();
        
        // Remove edit mode
        createPostForm.removeAttribute('data-edit-id');
        const submitBtn = createPostForm.querySelector('button[type="submit"]');
        submitBtn.innerHTML = '<i class="fas fa-plus"></i> Create Post';
        document.querySelector('.modal-header h3').textContent = 'Create New Post';
    }
    
    // Close modal handlers
    closeModal.addEventListener('click', closeModalFunc);
    cancelPost.addEventListener('click', closeModalFunc);
    
    // Close on background click
    createPostModal.addEventListener('click', function(e) {
        if (e.target === createPostModal) {
            closeModalFunc();
        }
    });
    
    // Character counters
    const titleInput = document.getElementById('postTitle');
    const excerptInput = document.getElementById('postExcerpt');
    
    if (titleInput && excerptInput) {
        titleInput.addEventListener('input', updateCharCounts);
        excerptInput.addEventListener('input', updateCharCounts);
    }
    
    // Form submission
    createPostForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const isEdit = this.hasAttribute('data-edit-id');
        if (isEdit) {
            updateExistingPost();
        } else {
            createNewPost();
        }
    });
}

// Update character counts
function updateCharCounts() {
    const titleCount = document.getElementById('titleCount');
    const excerptCount = document.getElementById('excerptCount');
    const titleInput = document.getElementById('postTitle');
    const excerptInput = document.getElementById('postExcerpt');
    
    if (titleCount && titleInput) {
        titleCount.textContent = titleInput.value.length;
        titleCount.classList.toggle('warning', titleInput.value.length > 90);
    }
    
    if (excerptCount && excerptInput) {
        excerptCount.textContent = excerptInput.value.length;
        excerptCount.classList.toggle('warning', excerptInput.value.length > 180);
    }
}

// Create new post
function createNewPost() {
    const form = document.getElementById('createPostForm');
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating...';
    submitBtn.disabled = true;
    
    // Simulate API call delay
    setTimeout(() => {
        const formData = new FormData(form);
        const newPost = {
            id: nextPostId++,
            title: formData.get('postTitle'),
            excerpt: formData.get('postExcerpt'),
            category: formData.get('postCategory'),
            author: formData.get('postAuthor'),
            content: formData.get('postContent'),
            image: formData.get('postImage') || categoryImages[formData.get('postCategory')] || 'https://via.placeholder.com/400x250/34495e/ffffff?text=New+Post',
            date: new Date().toISOString().split('T')[0],
            readTime: calculateReadTime(formData.get('postContent')),
            featured: false,
            userCreated: true,
            tags: formData.get('postTags') ? formData.get('postTags').split(',').map(tag => tag.trim()) : []
        };
        
        // Add to beginning of posts array
        blogPosts.unshift(newPost);
        
        // Save to localStorage
        saveUserPosts();
        
        // Reset and close form
        form.reset();
        document.getElementById('createPostModal').style.display = 'none';
        document.body.style.overflow = 'auto';
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Refresh posts display
        displayedPosts = 3;
        renderBlogPosts();
        
        // Show success message
        showNotification('Your post has been published successfully!', 'success');
        
    }, 1000);
}

// Update existing post
function updateExistingPost() {
    const form = document.getElementById('createPostForm');
    const postId = parseInt(form.getAttribute('data-edit-id'));
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Updating...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        const formData = new FormData(form);
        const postIndex = blogPosts.findIndex(post => post.id === postId);
        
        if (postIndex !== -1) {
            blogPosts[postIndex] = {
                ...blogPosts[postIndex],
                title: formData.get('postTitle'),
                excerpt: formData.get('postExcerpt'),
                category: formData.get('postCategory'),
                author: formData.get('postAuthor'),
                content: formData.get('postContent'),
                image: formData.get('postImage') || categoryImages[formData.get('postCategory')] || blogPosts[postIndex].image,
                readTime: calculateReadTime(formData.get('postContent')),
                tags: formData.get('postTags') ? formData.get('postTags').split(',').map(tag => tag.trim()) : []
            };
            
            // Save to localStorage
            saveUserPosts();
            
            // Refresh display
            renderBlogPosts();
            
            showNotification('Post updated successfully!', 'success');
        }
        
        // Close modal and reset
        document.getElementById('createPostModal').style.display = 'none';
        document.body.style.overflow = 'auto';
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        form.removeAttribute('data-edit-id');
        
    }, 1000);
}

// Edit post
function editPost(postId) {
    const post = blogPosts.find(p => p.id === postId);
    if (!post || !post.userCreated) return;
    
    // Pre-fill the form with post data
    document.getElementById('postTitle').value = post.title;
    document.getElementById('postCategory').value = post.category;
    document.getElementById('postAuthor').value = post.author;
    document.getElementById('postExcerpt').value = post.excerpt;
    document.getElementById('postContent').value = post.content;
    document.getElementById('postImage').value = post.image;
    document.getElementById('postTags').value = post.tags ? post.tags.join(', ') : '';
    
    // Store the post ID for updating
    document.getElementById('createPostForm').setAttribute('data-edit-id', postId);
    
    // Update UI for edit mode
    const submitBtn = document.querySelector('#createPostForm button[type="submit"]');
    submitBtn.innerHTML = '<i class="fas fa-save"></i> Update Post';
    document.querySelector('.modal-header h3').textContent = 'Edit Post';
    
    // Open modal
    document.getElementById('createPostModal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Update character counts
    updateCharCounts();
}

// Delete post
function deletePost(postId) {
    if (!confirm('Are you sure you want to delete this post? This action cannot be undone.')) {
        return;
    }
    
    blogPosts = blogPosts.filter(post => post.id !== postId);
    saveUserPosts();
    renderBlogPosts();
    showNotification('Post deleted successfully', 'success');
}

// Calculate read time
function calculateReadTime(content) {
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    const readTime = Math.ceil(wordCount / wordsPerMinute);
    return `${readTime} min read`;
}

// Initialize load more functionality
function initializeLoadMore() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            const filteredPosts = getFilteredPosts();
            
            if (displayedPosts >= filteredPosts.length) {
                showCreatePostPrompt();
            } else {
                displayedPosts += 3;
                renderBlogPosts();
            }
        });
    }
}

// Update load more button
function updateLoadMoreButton() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (!loadMoreBtn) return;
    
    const filteredPosts = getFilteredPosts();
    
    if (displayedPosts >= filteredPosts.length && filteredPosts.length > 0) {
        loadMoreBtn.innerHTML = '<i class="fas fa-plus"></i> Create New Post';
        loadMoreBtn.style.background = 'var(--secondary)';
        loadMoreBtn.style.borderColor = 'var(--secondary)';
        loadMoreBtn.style.color = 'white';
        
        // Update click handler
        loadMoreBtn.onclick = function() {
            document.getElementById('createPostFab').click();
        };
    } else {
        loadMoreBtn.innerHTML = '<i class="fas fa-plus"></i> Load More Posts';
        loadMoreBtn.style.background = '';
        loadMoreBtn.style.borderColor = '';
        loadMoreBtn.style.color = '';
        
        // Restore original click handler
        loadMoreBtn.onclick = function() {
            const filteredPosts = getFilteredPosts();
            if (displayedPosts >= filteredPosts.length) {
                showCreatePostPrompt();
            } else {
                displayedPosts += 3;
                renderBlogPosts();
            }
        };
    }
}

// Show create post prompt
function showCreatePostPrompt() {
    const loadMoreSection = document.querySelector('.load-more');
    const existingPrompt = loadMoreSection.querySelector('.load-more-options');
    
    if (!existingPrompt) {
        const promptHTML = `
            <div class="load-more-options">
                <span class="load-more-text">You've seen all posts!</span>
                <button class="btn btn-primary" onclick="document.getElementById('createPostFab').click()">
                    <i class="fas fa-plus"></i> Create Your First Post
                </button>
                <button class="btn btn-outline" onclick="resetPostsView()">
                    <i class="fas fa-eye"></i> View Fewer Posts
                </button>
            </div>
        `;
        
        loadMoreSection.innerHTML += promptHTML;
    }
}

// Reset posts view
function resetPostsView() {
    displayedPosts = 3;
    renderBlogPosts();
}

// Initialize calendar
function initializeCalendar() {
    updateCalendar();
    
    const prevMonth = document.getElementById('prevMonth');
    const nextMonth = document.getElementById('nextMonth');
    
    if (prevMonth) {
        prevMonth.addEventListener('click', () => {
            currentDate.setMonth(currentDate.getMonth() - 1);
            updateCalendar();
        });
    }
    
    if (nextMonth) {
        nextMonth.addEventListener('click', () => {
            currentDate.setMonth(currentDate.getMonth() + 1);
            updateCalendar();
        });
    }
}

// Update calendar
function updateCalendar() {
    const calendarGrid = document.getElementById('calendarGrid');
    const currentMonthElement = document.getElementById('currentMonth');
    
    if (!calendarGrid || !currentMonthElement) return;
    
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                       'July', 'August', 'September', 'October', 'November', 'December'];
    currentMonthElement.textContent = `${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
    
    const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const lastDay = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    const startingDay = firstDay.getDay();
    const daysInMonth = lastDay.getDate();
    
    let calendarHTML = '';
    
    // Add day headers
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    dayNames.forEach(day => {
        calendarHTML += `<div class="calendar-day">${day}</div>`;
    });
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDay; i++) {
        calendarHTML += `<div class="calendar-date other-month"></div>`;
    }
    
    // Add days of the month
    const today = new Date();
    const eventDates = events.map(event => event.date);
    
    for (let day = 1; day <= daysInMonth; day++) {
        const dateString = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const isToday = today.toDateString() === new Date(dateString).toDateString();
        const hasEvent = eventDates.includes(dateString);
        
        let dateClass = 'calendar-date';
        if (isToday) dateClass += ' today';
        if (hasEvent) dateClass += ' has-event';
        
        calendarHTML += `<div class="${dateClass}" data-date="${dateString}">${day}</div>`;
    }
    
    calendarGrid.innerHTML = calendarHTML;
    
    // Add click events to calendar dates
    document.querySelectorAll('.calendar-date.has-event').forEach(dateElement => {
        dateElement.addEventListener('click', () => {
            const date = dateElement.getAttribute('data-date');
            showEventsForDate(date);
        });
    });
}

// Initialize events
function initializeEvents() {
    const eventsList = document.getElementById('eventsList');
    if (eventsList) {
        const upcomingEvents = events.slice(0, 3);
        eventsList.innerHTML = upcomingEvents.map(event => createEventHTML(event)).join('');
    }
}

// Create event HTML
function createEventHTML(event) {
    const formattedDate = formatDate(event.date);
    return `
        <div class="event-item">
            <div class="event-date">${formattedDate} • ${event.time}</div>
            <h5>${event.title}</h5>
            <div class="event-location">
                <i class="fas fa-map-marker-alt"></i> ${event.location}
            </div>
        </div>
    `;
}

// Show events for date
function showEventsForDate(date) {
    const eventsForDate = events.filter(event => event.date === date);
    
    if (eventsForDate.length > 0) {
        const eventTitles = eventsForDate.map(event => event.title).join(', ');
        showNotification(`Events on ${formatDate(date)}: ${eventTitles}`);
    } else {
        showNotification('No events scheduled for this date.');
    }
}

// Initialize filters
function initializeFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            currentFilter = this.getAttribute('data-filter');
            displayedPosts = 3;
            renderBlogPosts();
        });
    });
}

// Initialize newsletter forms
function initializeNewsletterForms() {
    const newsletterForms = document.querySelectorAll('.newsletter-form, .subscribe-form');
    
    newsletterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            showNotification('Thank you for subscribing to our newsletter!');
            this.reset();
        });
    });
}

// Initialize animations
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

    document.querySelectorAll('.blog-post, .coverage-item, .gallery-item').forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    });
    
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

// Utility functions
function getCategoryClass(category) {
    const categoryClasses = {
        'authors': 'category-authors',
        'writing': 'category-writing',
        'industry': 'category-industry',
        'reviews': 'category-reviews',
        'events': 'category-events'
    };
    return categoryClasses[category] || '';
}

function getCategoryLabel(category) {
    const categoryLabels = {
        'authors': 'Author Interview',
        'writing': 'Writing Tips',
        'industry': 'Industry News',
        'reviews': 'Book Review',
        'events': 'Event Coverage'
    };
    return categoryLabels[category] || category;
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Make functions available globally
window.resetPostsView = resetPostsView;