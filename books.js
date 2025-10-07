// Books Catalog JavaScript

// Sample book data
const books = [
    {
        id: 1,
        title: "The Silent Echo",
        author: "Sarah Johnson",
        genre: "mystery",
        year: 2023,
        description: "A gripping mystery that will keep you guessing until the final page. When a renowned archaeologist disappears from a remote dig site, her daughter must unravel clues hidden in ancient artifacts to find her.",
        cover: "_artsopolis_58510256.jpg",
        rating: 4.5,
        pages: 352,
        isbn: "978-1-2345-6789-0",
        price: "$24.99",
        publisher: "Prestige Publications",
        language: "English",
        reviews: [
            {
                author: "BookReview Weekly",
                date: "2023-06-15",
                rating: 5,
                comment: "A masterpiece of modern mystery writing. Sarah Johnson has created an unforgettable thriller."
            },
            {
                author: "Literary Insights",
                date: "2023-06-08",
                rating: 4,
                comment: "Compelling characters and a plot that keeps you turning pages late into the night."
            }
        ]
    },
    {
        id: 2,
        title: "Beyond the Horizon",
        author: "Michael Chen",
        genre: "fantasy",
        year: 2023,
        description: "An epic fantasy adventure that transports readers to new worlds. Follow Elara as she discovers her magical heritage and battles ancient forces threatening to destroy the kingdom.",
        cover: "_artsopolis_58510256.jpg",
        rating: 4.2,
        pages: 488,
        isbn: "978-1-2345-6789-1",
        price: "$26.99",
        publisher: "Prestige Publications",
        language: "English",
        reviews: [
            {
                author: "Fantasy Realm",
                date: "2023-05-20",
                rating: 4,
                comment: "World-building at its finest. Michael Chen creates a universe you'll want to revisit again and again."
            }
        ]
    },
    {
        id: 3,
        title: "Echoes of Yesterday",
        author: "Elena Rodriguez",
        genre: "history",
        year: 2023,
        description: "A poignant historical fiction set in post-war Europe. This sweeping saga follows three generations of a family as they rebuild their lives amidst the ruins of conflict.",
        cover: "_artsopolis_58510256.jpg",
        rating: 4.8,
        pages: 412,
        isbn: "978-1-2345-6789-2",
        price: "$25.99",
        publisher: "Prestige Publications",
        language: "English",
        reviews: [
            {
                author: "Historical Review",
                date: "2023-04-12",
                rating: 5,
                comment: "Elena Rodriguez captures the human spirit with breathtaking beauty and profound insight."
            }
        ]
    },
    {
        id: 4,
        title: "Whispers in the Dark",
        author: "James Peterson",
        genre: "mystery",
        year: 2022,
        description: "A psychological thriller that explores the darkest corners of the human mind. When a series of murders rocks a small town, detective Mark Rylan must confront his own demons to catch the killer.",
        cover: "_artsopolis_58510256.jpg",
        rating: 4.3,
        pages: 376,
        isbn: "978-1-2345-6789-3",
        price: "$23.99",
        publisher: "Prestige Publications",
        language: "English"
    },
    {
        id: 5,
        title: "Starlight Sonata",
        author: "Amanda Chen",
        genre: "romance",
        year: 2022,
        description: "A beautiful love story set against the backdrop of the international music scene. Two musicians from different worlds find harmony in each other's hearts.",
        cover: "_artsopolis_58510256.jpg",
        rating: 4.6,
        pages: 324,
        isbn: "978-1-2345-6789-4",
        price: "$22.99",
        publisher: "Prestige Publications",
        language: "English"
    },
    {
        id: 6,
        title: "Quantum Legacy",
        author: "Dr. Robert Kim",
        genre: "scifi",
        year: 2022,
        description: "Hard science fiction at its best. A team of scientists discovers a way to manipulate quantum reality, but their breakthrough comes with unforeseen consequences.",
        cover: "_artsopolis_58510256.jpg",
        rating: 4.4,
        pages: 512,
        isbn: "978-1-2345-6789-5",
        price: "$27.99",
        publisher: "Prestige Publications",
        language: "English"
    },
    {
        id: 7,
        title: "The Art of Silence",
        author: "Maria Gonzalez",
        genre: "fiction",
        year: 2021,
        description: "A literary exploration of communication and connection in the digital age. This novel asks what it means to truly listen in a world full of noise.",
        cover: "_artsopolis_58510256.jpg",
        rating: 4.1,
        pages: 298,
        isbn: "978-1-2345-6789-6",
        price: "$21.99",
        publisher: "Prestige Publications",
        language: "English"
    },
    {
        id: 8,
        title: "Eternal Flame",
        author: "David Thompson",
        genre: "fantasy",
        year: 2021,
        description: "The first book in the Dragonheart Chronicles. A young blacksmith discovers he's the last descendant of dragon riders and must reclaim his heritage.",
        cover: "_artsopolis_58510256.jpg",
        rating: 4.7,
        pages: 456,
        isbn: "978-1-2345-6789-7",
        price: "$25.99",
        publisher: "Prestige Publications",
        language: "English"
    },
    {
        id: 9,
        title: "The Last Diplomat",
        author: "Sarah Johnson",
        genre: "fiction",
        year: 2020,
        description: "A political thriller set in a world on the brink of war. One diplomat holds the key to peace, but at what personal cost?",
        cover: "_artsopolis_58510256.jpg",
        rating: 4.0,
        pages: 388,
        isbn: "978-1-2345-6789-8",
        price: "$22.99",
        publisher: "Prestige Publications",
        language: "English"
    },
    {
        id: 10,
        title: "Ocean's Memory",
        author: "Lisa Wang",
        genre: "fiction",
        year: 2020,
        description: "A magical realism novel about a woman who can hear the ocean's memories and the secrets it reveals about her family's past.",
        cover: "_artsopolis_58510256.jpg",
        rating: 4.5,
        pages: 336,
        isbn: "978-1-2345-6789-9",
        price: "$23.99",
        publisher: "Prestige Publications",
        language: "English"
    },
    {
        id: 11,
        title: "The Innovator's Path",
        author: "Dr. Richard Miles",
        genre: "nonfiction",
        year: 2019,
        description: "A comprehensive guide to fostering innovation in business and technology. Based on decades of research and real-world case studies.",
        cover: "_artsopolis_58510256.jpg",
        rating: 4.2,
        pages: 284,
        isbn: "978-1-2345-6790-0",
        price: "$28.99",
        publisher: "Prestige Publications",
        language: "English"
    },
    {
        id: 12,
        title: "Shadows of the Empire",
        author: "Michael Chen",
        genre: "fantasy",
        year: 2019,
        description: "An epic tale of rebellion and redemption in a world ruled by dark magic. The second book in the Shadow Realms series.",
        cover: "_artsopolis_250324526.jpg",
        rating: 4.6,
        pages: 472,
        isbn: "978-1-2345-6790-1",
        price: "$26.99",
        publisher: "Prestige Publications",
        language: "English"
    }
];

// State management
let currentView = 'grid';
let currentPage = 1;
const booksPerPage = 9;
let filteredBooks = [...books];
let currentFilters = {
    search: '',
    genre: 'all',
    year: 'all',
    sort: 'newest'
};

// DOM Elements
const booksContainer = document.getElementById('booksContainer');
const pagination = document.getElementById('pagination');
const resultsCount = document.getElementById('resultsCount');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const genreFilter = document.getElementById('genreFilter');
const yearFilter = document.getElementById('yearFilter');
const sortBy = document.getElementById('sortBy');
const resetFilters = document.getElementById('resetFilters');
const activeFilters = document.getElementById('activeFilters');
const gridViewBtn = document.getElementById('gridView');
const listViewBtn = document.getElementById('listView');
const bookDetail = document.getElementById('bookDetail');
const bookDetailContent = document.getElementById('bookDetailContent');
const backToCatalog = document.getElementById('backToCatalog');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    renderBooks();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') handleSearch();
    });
    
    genreFilter.addEventListener('change', handleFilterChange);
    yearFilter.addEventListener('change', handleFilterChange);
    sortBy.addEventListener('change', handleFilterChange);
    
    resetFilters.addEventListener('click', resetAllFilters);
    
    gridViewBtn.addEventListener('click', () => switchView('grid'));
    listViewBtn.addEventListener('click', () => switchView('list'));
    
    backToCatalog.addEventListener('click', showCatalog);
}

// Search functionality
function handleSearch() {
    currentFilters.search = searchInput.value.toLowerCase().trim();
    currentPage = 1;
    applyFilters();
}

// Filter functionality
function handleFilterChange() {
    currentFilters.genre = genreFilter.value;
    currentFilters.year = yearFilter.value;
    currentFilters.sort = sortBy.value;
    currentPage = 1;
    applyFilters();
}

// Apply all filters
function applyFilters() {
    filteredBooks = books.filter(book => {
        // Search filter
        const matchesSearch = !currentFilters.search || 
            book.title.toLowerCase().includes(currentFilters.search) ||
            book.author.toLowerCase().includes(currentFilters.search) ||
            book.description.toLowerCase().includes(currentFilters.search);
        
        // Genre filter
        const matchesGenre = currentFilters.genre === 'all' || book.genre === currentFilters.genre;
        
        // Year filter
        let matchesYear = true;
        if (currentFilters.year !== 'all') {
            if (currentFilters.year === '2019') {
                matchesYear = book.year <= 2019;
            } else {
                matchesYear = book.year === parseInt(currentFilters.year);
            }
        }
        
        return matchesSearch && matchesGenre && matchesYear;
    });
    
    // Sort books
    sortBooks();
    
    // Update active filters display
    updateActiveFilters();
    
    // Render books
    renderBooks();
}

// Sort books based on selected option
function sortBooks() {
    switch(currentFilters.sort) {
        case 'newest':
            filteredBooks.sort((a, b) => b.year - a.year);
            break;
        case 'oldest':
            filteredBooks.sort((a, b) => a.year - b.year);
            break;
        case 'title':
            filteredBooks.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case 'popular':
            // For demo, using rating as popularity proxy
            filteredBooks.sort((a, b) => b.rating - a.rating);
            break;
        case 'rating':
            filteredBooks.sort((a, b) => b.rating - a.rating);
            break;
    }
}

// Update active filters display
function updateActiveFilters() {
    activeFilters.innerHTML = '';
    
    if (currentFilters.search) {
        const searchTag = createFilterTag(`Search: "${currentFilters.search}"`, 'search');
        activeFilters.appendChild(searchTag);
    }
    
    if (currentFilters.genre !== 'all') {
        const genreTag = createFilterTag(`Genre: ${currentFilters.genre}`, 'genre');
        activeFilters.appendChild(genreTag);
    }
    
    if (currentFilters.year !== 'all') {
        const yearTag = createFilterTag(`Year: ${currentFilters.year}`, 'year');
        activeFilters.appendChild(yearTag);
    }
}

// Create filter tag element
function createFilterTag(text, type) {
    const tag = document.createElement('div');
    tag.className = 'filter-tag';
    tag.innerHTML = `
        ${text}
        <button onclick="removeFilter('${type}')"><i class="fas fa-times"></i></button>
    `;
    return tag;
}

// Remove specific filter
function removeFilter(type) {
    switch(type) {
        case 'search':
            currentFilters.search = '';
            searchInput.value = '';
            break;
        case 'genre':
            currentFilters.genre = 'all';
            genreFilter.value = 'all';
            break;
        case 'year':
            currentFilters.year = 'all';
            yearFilter.value = 'all';
            break;
    }
    applyFilters();
}

// Reset all filters
function resetAllFilters() {
    currentFilters = {
        search: '',
        genre: 'all',
        year: 'all',
        sort: 'newest'
    };
    
    searchInput.value = '';
    genreFilter.value = 'all';
    yearFilter.value = 'all';
    sortBy.value = 'newest';
    
    applyFilters();
}

// Switch between grid and list view
function switchView(view) {
    currentView = view;
    booksContainer.className = `books-container ${view}-view`;
    
    gridViewBtn.classList.toggle('active', view === 'grid');
    listViewBtn.classList.toggle('active', view === 'list');
    
    renderBooks();
}

// Render books based on current page and view
function renderBooks() {
    const startIndex = (currentPage - 1) * booksPerPage;
    const endIndex = startIndex + booksPerPage;
    const booksToShow = filteredBooks.slice(startIndex, endIndex);
    
    if (booksToShow.length === 0) {
        booksContainer.innerHTML = `
            <div class="no-results">
                <i class="fas fa-book-open"></i>
                <h3>No books found</h3>
                <p>Try adjusting your search or filters</p>
                <button class="btn btn-primary" onclick="resetAllFilters()">Reset Filters</button>
            </div>
        `;
        pagination.innerHTML = '';
        resultsCount.textContent = 'No books found';
        return;
    }
    
    booksContainer.innerHTML = booksToShow.map(book => createBookCard(book)).join('');
    renderPagination();
    updateResultsCount();
}

// Create book card HTML
// Create book card HTML
function createBookCard(book) {
    const stars = generateStarRating(book.rating);
    
    return `
        <div class="book-card" data-book-id="${book.id}">
            <div class="book-cover">
                <img src="${book.cover}" alt="${book.title}">
                <div class="book-overlay">
                    <button class="btn-quick-view" onclick="quickView(${book.id})">
                        <i class="fas fa-eye"></i> Quick View
                    </button>
                </div>
            </div>
            <div class="book-info">
                <span class="book-genre">${formatGenre(book.genre)}</span>
                <h3>${book.title}</h3>
                <p class="book-author">by ${book.author}</p>
                <p class="book-description">${book.description}</p>
                <div class="book-meta">
                    <span class="book-year">${book.year}</span>
                    <div class="book-rating">
                        ${stars}
                        <span>(${book.rating})</span>
                    </div>
                </div>
                <div class="book-price">${book.price}</div>
                <div class="book-actions">
                    <button class="btn btn-primary btn-small" onclick="viewBookDetail(${book.id})">
                        View Details
                    </button>
                    <button class="btn btn-cart btn-small" onclick="addToCartFromCatalog(${book.id})">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Generate star rating HTML
function generateStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Format genre for display
function formatGenre(genre) {
    const genreMap = {
        'fiction': 'Fiction',
        'mystery': 'Mystery & Thriller',
        'fantasy': 'Fantasy',
        'romance': 'Romance',
        'scifi': 'Science Fiction',
        'biography': 'Biography',
        'history': 'Historical Fiction',
        'nonfiction': 'Non-Fiction'
    };
    
    return genreMap[genre] || genre;
}

// Render pagination controls
function renderPagination() {
    const totalPages = Math.ceil(filteredBooks.length / booksPerPage);
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    let paginationHTML = `
        <button onclick="changePage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>
            <i class="fas fa-chevron-left"></i> Previous
        </button>
        <div class="pagination-numbers">
    `;
    
    // Show page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
            paginationHTML += `
                <button class="pagination-number ${i === currentPage ? 'active' : ''}" 
                        onclick="changePage(${i})">
                    ${i}
                </button>
            `;
        } else if (i === currentPage - 2 || i === currentPage + 2) {
            paginationHTML += `<span>...</span>`;
        }
    }
    
    paginationHTML += `
        </div>
        <button onclick="changePage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>
            Next <i class="fas fa-chevron-right"></i>
        </button>
    `;
    
    pagination.innerHTML = paginationHTML;
}

// Change current page
function changePage(page) {
    const totalPages = Math.ceil(filteredBooks.length / booksPerPage);
    
    if (page >= 1 && page <= totalPages) {
        currentPage = page;
        renderBooks();
        window.scrollTo({ top: booksContainer.offsetTop - 100, behavior: 'smooth' });
    }
}

// Update results count text
function updateResultsCount() {
    const totalBooks = filteredBooks.length;
    const start = (currentPage - 1) * booksPerPage + 1;
    const end = Math.min(currentPage * booksPerPage, totalBooks);
    
    resultsCount.textContent = `Showing ${start}-${end} of ${totalBooks} Books`;
}

// View individual book detail
function viewBookDetail(bookId) {
    const book = books.find(b => b.id === bookId);
    
    if (!book) return;
    
    bookDetailContent.innerHTML = createBookDetailHTML(book);
    bookDetail.style.display = 'block';
    
    // Scroll to top of book detail
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Initialize tabs
    initializeTabs();
}

// Create book detail HTML
function createBookDetailHTML(book) {
    const stars = generateStarRating(book.rating);
    
    return `
        <div class="book-detail-header">
            <div class="book-detail-cover">
                <img src="${book.cover}" alt="${book.title}">
            </div>
            <div class="book-detail-info">
                <h1>${book.title}</h1>
                <p class="book-detail-author">by ${book.author}</p>
                
                <div class="book-detail-meta">
                    <div class="meta-item">
                        <span class="meta-label">Published</span>
                        <span class="meta-value">${book.year}</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">Pages</span>
                        <span class="meta-value">${book.pages}</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">Genre</span>
                        <span class="meta-value">${formatGenre(book.genre)}</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">ISBN</span>
                        <span class="meta-value">${book.isbn}</span>
                    </div>
                </div>
                
                <div class="book-detail-rating">
                    <div class="rating-stars">
                        ${stars}
                    </div>
                    <span class="rating-value">${book.rating}/5.0</span>
                </div>
                
                <div class="book-detail-actions">
                    <button class="btn btn-primary">
                        <i class="fas fa-shopping-cart"></i> Add to Cart - ${book.price}
                    </button>
                    <button class="btn btn-outline">
                        <i class="fas fa-heart"></i> Add to Wishlist
                    </button>
                    <button class="btn btn-outline">
                        <i class="fas fa-share-alt"></i> Share
                    </button>
                </div>
                
                <div class="book-detail-description">
                    <p>${book.description}</p>
                </div>
            </div>
        </div>
        
        <div class="book-detail-tabs">
            <div class="tabs">
                <button class="tab active" data-tab="details">Book Details</button>
                <button class="tab" data-tab="reviews">Reviews (${book.reviews ? book.reviews.length : 0})</button>
                <button class="tab" data-tab="author">About the Author</button>
            </div>
            
            <div class="tab-content active" id="details-tab">
                <h3>Book Information</h3>
                <div class="book-info-grid">
                    <div class="info-item">
                        <strong>Publisher:</strong> ${book.publisher}
                    </div>
                    <div class="info-item">
                        <strong>Language:</strong> ${book.language}
                    </div>
                    <div class="info-item">
                        <strong>ISBN:</strong> ${book.isbn}
                    </div>
                    <div class="info-item">
                        <strong>Pages:</strong> ${book.pages}
                    </div>
                    <div class="info-item">
                        <strong>Publication Year:</strong> ${book.year}
                    </div>
                    <div class="info-item">
                        <strong>Genre:</strong> ${formatGenre(book.genre)}
                    </div>
                </div>
            </div>
            
            <div class="tab-content" id="reviews-tab">
                <h3>Reader Reviews</h3>
                ${book.reviews && book.reviews.length > 0 ? 
                    book.reviews.map(review => `
                        <div class="review">
                            <div class="review-header">
                                <span class="review-author">${review.author}</span>
                                <span class="review-date">${new Date(review.date).toLocaleDateString()}</span>
                            </div>
                            <div class="review-rating">
                                ${generateStarRating(review.rating)}
                            </div>
                            <div class="review-comment">
                                <p>${review.comment}</p>
                            </div>
                        </div>
                    `).join('') : 
                    '<p>No reviews yet. Be the first to review this book!</p>'
                }
                <button class="btn btn-primary" style="margin-top: 1rem;">
                    <i class="fas fa-pen"></i> Write a Review
                </button>
            </div>
            
            <div class="tab-content" id="author-tab">
                <h3>About ${book.author}</h3>
                <p>${getAuthorBio(book.author)}</p>
                <div class="author-books">
                    <h4>Other Books by ${book.author}</h4>
                    <div class="author-books-list">
                        ${getAuthorOtherBooks(book.author, book.id).map(otherBook => `
                            <a href="#" class="author-book-item" onclick="viewBookDetail(${otherBook.id}); return false;">
                                <img src="${otherBook.cover}" alt="${otherBook.title}" width="60">
                                <span>${otherBook.title} (${otherBook.year})</span>
                            </a>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Initialize tab functionality
function initializeTabs() {
    const tabs = document.querySelectorAll('.tab');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabId = tab.getAttribute('data-tab');
            
            // Remove active class from all tabs and contents
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            tab.classList.add('active');
            document.getElementById(`${tabId}-tab`).classList.add('active');
        });
    });
}

// Get author bio (mock data)
function getAuthorBio(authorName) {
    const bios = {
        "Sarah Johnson": "Sarah Johnson is an award-winning author of mystery and thriller novels. With a background in archaeology, she brings authentic detail to her stories of ancient mysteries and modern investigations. Her books have been translated into 15 languages and have sold over 2 million copies worldwide.",
        "Michael Chen": "Michael Chen is a bestselling fantasy author known for his intricate world-building and complex characters. A former game developer, he creates immersive universes that have captivated readers around the globe. He lives in Portland, Oregon with his family and two very spoiled cats.",
        "Elena Rodriguez": "Elena Rodriguez is a celebrated historical fiction writer whose work explores themes of family, memory, and cultural identity. Born in Spain and educated in the United States, her writing bridges continents and generations. She has received numerous literary awards for her poignant storytelling.",
        "James Peterson": "James Peterson is a master of psychological thrillers that delve into the darkest corners of the human psyche. With a degree in criminal psychology, he brings chilling authenticity to his novels. When not writing, he teaches creative writing at university level.",
        "Amanda Chen": "Amanda Chen writes heartfelt romance novels that explore the complexities of love and relationships. A former musician herself, she often incorporates musical themes into her stories. Her books have been praised for their emotional depth and relatable characters.",
        "Dr. Robert Kim": "Dr. Robert Kim is a physicist and science fiction author who brings scientific accuracy to his speculative fiction. His novels explore the ethical implications of emerging technologies while delivering thrilling narratives. He continues to work as a research scientist while writing.",
        "Maria Gonzalez": "Maria Gonzalez is a literary fiction author known for her lyrical prose and insightful explorations of modern life. Her work has been featured in numerous literary journals and she has been a finalist for several major literary prizes.",
        "David Thompson": "David Thompson creates epic fantasy worlds filled with magic, dragons, and unforgettable heroes. An avid student of mythology, he draws inspiration from ancient legends and folklore. His Dragonheart Chronicles has become a beloved series among fantasy readers.",
        "Lisa Wang": "Lisa Wang writes magical realism that blurs the line between the ordinary and the extraordinary. Her novels have been praised for their beautiful imagery and profound emotional resonance. She finds inspiration in nature, dreams, and family stories.",
        "Dr. Richard Miles": "Dr. Richard Miles is a business innovation expert and nonfiction author. With decades of experience consulting for Fortune 500 companies, he shares practical insights for fostering creativity and innovation in any organization."
    };
    
    return bios[authorName] || `${authorName} is an accomplished author published by Prestige Publications. Their work has been celebrated by critics and readers alike for its unique voice and compelling storytelling.`;
}

// Get author's other books
function getAuthorOtherBooks(authorName, currentBookId) {
    return books
        .filter(book => book.author === authorName && book.id !== currentBookId)
        .slice(0, 3); // Show max 3 other books
}

// Show catalog view
function showCatalog() {
    bookDetail.style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Make functions available globally
window.viewBookDetail = viewBookDetail;
window.changePage = changePage;
window.removeFilter = removeFilter;



// Cart functionality
let cart = JSON.parse(localStorage.getItem('prestige_cart')) || [];

// Initialize cart count
function initializeCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelector('.cart-count').textContent = totalItems;
}

// Add to cart from catalog
function addToCartFromCatalog(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;

    addToCart(book);
    showCartNotification(book);
}

// Add to cart function
function addToCart(book, quantity = 1) {
    const existingItem = cart.find(item => item.id === book.id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: book.id,
            title: book.title,
            author: book.author,
            price: parseFloat(book.price.replace('$', '')),
            quantity: quantity,
            image: book.cover,
            format: "Paperback", // Default format
            isbn: book.isbn
        });
    }
    
    // Save to localStorage
    localStorage.setItem('prestige_cart', JSON.stringify(cart));
    
    // Update cart count
    initializeCartCount();
}

// Show cart notification
function showCartNotification(book) {
    // Remove existing notification
    const existingNotification = document.querySelector('.cart-notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `
        <div class="cart-notification-icon">
            <i class="fas fa-check-circle" style="color: #27ae60; font-size: 1.5rem;"></i>
        </div>
        <div class="cart-notification-content">
            <h4>Added to Cart!</h4>
            <p>"${book.title}" has been added to your shopping cart.</p>
        </div>
        <button class="cart-notification-close">&times;</button>
    `;

    document.body.appendChild(notification);

    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    // Close button
    notification.querySelector('.cart-notification-close').addEventListener('click', () => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    });

    // Auto-remove after 4 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }
    }, 4000);
}

// Quick view function
function quickView(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;

    // Create quick view modal
    const modal = document.createElement('div');
    modal.className = 'quick-view-modal';
    modal.innerHTML = `
        <div class="quick-view-content">
            <button class="quick-view-close">&times;</button>
            <div class="quick-view-body" style="padding: 2rem;">
                <div style="display: grid; grid-template-columns: 300px 1fr; gap: 2rem;">
                    <div>
                        <img src="${book.cover}" alt="${book.title}" style="width: 100%; border-radius: 8px;">
                    </div>
                    <div>
                        <h2 style="color: var(--primary); margin-bottom: 0.5rem;">${book.title}</h2>
                        <p style="color: var(--text-light); font-size: 1.2rem; margin-bottom: 1rem;">by ${book.author}</p>
                        <div style="margin-bottom: 1rem;">
                            <span class="book-genre">${formatGenre(book.genre)}</span>
                        </div>
                        <div style="font-size: 1.5rem; font-weight: 700; color: var(--secondary); margin-bottom: 1rem;">
                            ${book.price}
                        </div>
                        <p style="line-height: 1.6; margin-bottom: 1.5rem;">${book.description}</p>
                        <div class="quantity-selector">
                            <label for="quick-quantity">Quantity:</label>
                            <select id="quick-quantity">
                                ${[1,2,3,4,5].map(num => `<option value="${num}">${num}</option>`).join('')}
                            </select>
                        </div>
                        <div style="display: flex; gap: 1rem; margin-top: 1.5rem;">
                            <button class="btn btn-primary" onclick="addToCartFromQuickView(${book.id})">
                                <i class="fas fa-shopping-cart"></i> Add to Cart
                            </button>
                            <button class="btn btn-outline" onclick="viewBookDetail(${book.id}); closeQuickView();">
                                View Full Details
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Show modal
    setTimeout(() => {
        modal.style.display = 'flex';
    }, 100);

    // Close button
    modal.querySelector('.quick-view-close').addEventListener('click', closeQuickView);
    
    // Close on background click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeQuickView();
        }
    });
}

function closeQuickView() {
    const modal = document.querySelector('.quick-view-modal');
    if (modal) {
        modal.style.display = 'none';
        setTimeout(() => {
            if (modal.parentNode) {
                modal.parentNode.removeChild(modal);
            }
        }, 300);
    }
}

function addToCartFromQuickView(bookId) {
    const book = books.find(b => b.id === bookId);
    const quantity = parseInt(document.getElementById('quick-quantity').value);
    
    if (book) {
        addToCart(book, quantity);
        showCartNotification(book);
        closeQuickView();
    }
}

// Update book detail page to include add to cart
function updateBookDetailForCart(book) {
    // This function enhances the book detail page with cart functionality
    const addToCartHTML = `
        <div class="quantity-selector">
            <label for="detail-quantity">Quantity:</label>
            <select id="detail-quantity">
                ${[1,2,3,4,5].map(num => `<option value="${num}">${num}</option>`).join('')}
            </select>
        </div>
        <button class="btn-add-to-cart" onclick="addToCartFromDetail(${book.id})">
            <i class="fas fa-shopping-cart"></i> Add to Cart - ${book.price}
        </button>
    `;

    // Insert add to cart button in book detail actions
   // In the createBookDetailHTML function, update the book-detail-actions section:
const bookDetailActions = `
    <div class="book-detail-actions">
        <button class="btn btn-primary">
            <i class="fas fa-shopping-cart"></i> Add to Cart - ${book.price}
        </button>
        <button class="btn btn-outline">
            <i class="fas fa-heart"></i> Add to Wishlist
        </button>
        <button class="btn btn-outline">
            <i class="fas fa-share-alt"></i> Share
        </button>
    </div>
`;
}

function addToCartFromDetail(bookId) {
    const book = books.find(b => b.id === bookId);
    const quantity = parseInt(document.getElementById('detail-quantity').value);
    
    if (book) {
        addToCart(book, quantity);
        showCartNotification(book);
    }
}

// Initialize cart when page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeCartCount();
    
    // Also update the existing functions to include cart functionality
    const originalViewBookDetail = window.viewBookDetail;
    window.viewBookDetail = function(bookId) {
        originalViewBookDetail(bookId);
        // After book detail is loaded, enhance it with cart functionality
        setTimeout(() => {
            const book = books.find(b => b.id === bookId);
            if (book) {
                updateBookDetailForCart(book);
            }
        }, 100);
    };
});