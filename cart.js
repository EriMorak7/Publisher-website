// Cart Page JavaScript

// Sample cart data
let cart = [
    {
        id: 1,
        title: "The Silent Echo",
        author: "Sarah Johnson",
        price: 24.99,
        quantity: 1,
        image: "https://via.placeholder.com/100x140/2c3e50/ffffff?text=Book+1",
        format: "Hardcover",
        isbn: "978-1-2345-6789-0"
    },
    {
        id: 2,
        title: "Beyond the Horizon",
        author: "Michael Chen",
        price: 26.99,
        quantity: 1,
        image: "https://via.placeholder.com/100x140/3498db/ffffff?text=Book+2",
        format: "Paperback",
        isbn: "978-1-2345-6789-1"
    },
    {
        id: 3,
        title: "Echoes of Yesterday",
        author: "Elena Rodriguez",
        price: 22.99,
        quantity: 1,
        image: "https://via.placeholder.com/100x140/e74c3c/ffffff?text=Book+3",
        format: "Hardcover",
        isbn: "978-1-2345-6789-2"
    }
];

let discountApplied = false;
const discountCodes = {
    'SUMMER10': 0.10,
    'WELCOME15': 0.15
};

document.addEventListener('DOMContentLoaded', function() {
    initializeCart();
    setupEventListeners();
    updateCartSummary();
});

function initializeCart() {
    renderCartItems();
    updateCartCount();
}

function setupEventListeners() {
    // Clear cart button
    document.getElementById('clearCart').addEventListener('click', clearCart);
    
    // Checkout button
    document.getElementById('checkoutBtn').addEventListener('click', proceedToCheckout);
    
    // Discount code
    document.getElementById('applyDiscount').addEventListener('click', applyDiscount);
    document.getElementById('discountCode').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            applyDiscount();
        }
    });
    
    // Recommended books add to cart
    document.querySelectorAll('.btn-add').forEach(btn => {
        btn.addEventListener('click', function() {
            const bookId = parseInt(this.getAttribute('data-book-id'));
            addToCart(bookId);
        });
    });
}

function renderCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    
    if (cart.length === 0) {
        cartItemsContainer.style.display = 'none';
        emptyCart.style.display = 'block';
        return;
    }
    
    emptyCart.style.display = 'none';
    cartItemsContainer.style.display = 'block';
    
    cartItemsContainer.innerHTML = cart.map(item => createCartItemHTML(item)).join('');
    
    // Add event listeners to quantity controls and remove buttons
    document.querySelectorAll('.quantity-btn.decrease').forEach(btn => {
        btn.addEventListener('click', function() {
            const itemId = parseInt(this.closest('.cart-item').getAttribute('data-item-id'));
            updateQuantity(itemId, -1);
        });
    });
    
    document.querySelectorAll('.quantity-btn.increase').forEach(btn => {
        btn.addEventListener('click', function() {
            const itemId = parseInt(this.closest('.cart-item').getAttribute('data-item-id'));
            updateQuantity(itemId, 1);
        });
    });
    
    document.querySelectorAll('.btn-remove').forEach(btn => {
        btn.addEventListener('click', function() {
            const itemId = parseInt(this.closest('.cart-item').getAttribute('data-item-id'));
            removeFromCart(itemId);
        });
    });
}

function createCartItemHTML(item) {
    return `
        <div class="cart-item" data-item-id="${item.id}">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.title}">
            </div>
            <div class="cart-item-details">
                <div>
                    <h3 class="cart-item-title">${item.title}</h3>
                    <p class="cart-item-author">by ${item.author}</p>
                    <div class="cart-item-meta">
                        <span class="cart-item-format">${item.format}</span>
                        <span>ISBN: ${item.isbn}</span>
                    </div>
                </div>
            </div>
            <div class="cart-item-controls">
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="quantity-controls">
                    <button class="quantity-btn decrease" ${item.quantity <= 1 ? 'disabled' : ''}>
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="quantity-display">${item.quantity}</span>
                    <button class="quantity-btn increase">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
                <button class="btn-remove">
                    <i class="fas fa-trash"></i> Remove
                </button>
            </div>
        </div>
    `;
}

function updateQuantity(itemId, change) {
    const itemIndex = cart.findIndex(item => item.id === itemId);
    if (itemIndex === -1) return;
    
    cart[itemIndex].quantity += change;
    
    if (cart[itemIndex].quantity <= 0) {
        removeFromCart(itemId);
    } else {
        renderCartItems();
        updateCartSummary();
        updateCartCount();
    }
}

function removeFromCart(itemId) {
    const itemElement = document.querySelector(`.cart-item[data-item-id="${itemId}"]`);
    if (itemElement) {
        itemElement.classList.add('removing');
        setTimeout(() => {
            cart = cart.filter(item => item.id !== itemId);
            renderCartItems();
            updateCartSummary();
            updateCartCount();
        }, 300);
    }
}

function clearCart() {
    if (cart.length === 0) return;
    
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        renderCartItems();
        updateCartSummary();
        updateCartCount();
        showNotification('Cart cleared successfully');
    }
}

function addToCart(bookId) {
    // In a real implementation, you would fetch book data from your database
    const bookData = {
        id: bookId,
        title: "New Book",
        author: "Author Name",
        price: 19.99,
        quantity: 1,
        image: "https://via.placeholder.com/100x140/9b59b6/ffffff?text=New+Book",
        format: "Paperback",
        isbn: "978-1-2345-6790-0"
    };
    
    const existingItem = cart.find(item => item.id === bookId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push(bookData);
    }
    
    renderCartItems();
    updateCartSummary();
    updateCartCount();
    showNotification('Book added to cart!');
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 4.99;
    const tax = subtotal * 0.08; // 8% tax
    let discount = 0;
    
    if (discountApplied) {
        discount = subtotal * discountApplied;
    }
    
    const total = subtotal + shipping + tax - discount;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
    
    // Update discount display
    const discountRow = document.querySelector('.discount-row');
    if (discountApplied) {
        discountRow.style.display = 'flex';
        document.querySelector('.discount-amount').textContent = `-$${discount.toFixed(2)}`;
    } else {
        discountRow.style.display = 'none';
    }
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelector('.cart-count').textContent = totalItems;
    document.querySelector('.cart-header h2').textContent = `Your Books (${totalItems} ${totalItems === 1 ? 'item' : 'items'})`;
}

function applyDiscount() {
    const codeInput = document.getElementById('discountCode');
    const code = codeInput.value.trim().toUpperCase();
    
    if (!code) {
        showNotification('Please enter a discount code', 'error');
        return;
    }
    
    if (discountCodes[code]) {
        discountApplied = discountCodes[code];
        updateCartSummary();
        showNotification(`Discount applied! ${discountApplied * 100}% off your order`);
        codeInput.value = '';
        document.querySelector('.discount-code').textContent = code;
    } else {
        showNotification('Invalid discount code', 'error');
    }
}

function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty', 'error');
        return;
    }
    
    // Show loading state
    const checkoutBtn = document.getElementById('checkoutBtn');
    const originalText = checkoutBtn.innerHTML;
    checkoutBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    checkoutBtn.disabled = true;
    
    // Simulate checkout process
    setTimeout(() => {
        // In a real implementation, this would redirect to checkout page
        showNotification('Proceeding to checkout...', 'success');
        
        // Reset button
        checkoutBtn.innerHTML = originalText;
        checkoutBtn.disabled = false;
        
        // Here you would typically redirect to checkout page
        // window.location.href = 'checkout.html';
    }, 2000);
}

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
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        border-left: 4px solid ${type === 'success' ? '#27ae60' : '#e74c3c'};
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

// Add CSS for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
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
`;
document.head.appendChild(notificationStyles);