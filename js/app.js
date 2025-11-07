// Main Application JavaScript
// Global state management

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Check if user is logged in
    checkAuthStatus();
    
    // Update cart badge
    updateCartBadge();
    
    // Products, cart, admin, and payment initialization are handled by their respective JS files
}

// Authentication functions
function checkAuthStatus() {
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    const loginLink = document.getElementById('loginLink');
    const logoutLink = document.getElementById('logoutLink');
    const adminLink = document.getElementById('adminLink');
    
    if (user) {
        if (loginLink) loginLink.style.display = 'none';
        if (logoutLink) logoutLink.style.display = 'block';
        
        // Show admin link if user is admin
        if (user.isAdmin && adminLink) {
            adminLink.style.display = 'block';
        }
    } else {
        if (loginLink) loginLink.style.display = 'block';
        if (logoutLink) logoutLink.style.display = 'none';
        if (adminLink) adminLink.style.display = 'none';
    }
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Cart functions
function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const badges = document.querySelectorAll('#cartBadge');
    badges.forEach(badge => {
        if (badge) {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            badge.textContent = totalItems;
            badge.style.display = totalItems > 0 ? 'inline' : 'none';
        }
    });
}

function getCart() {
    return JSON.parse(localStorage.getItem('cart') || '[]');
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
}

// Products functions
function getProducts() {
    let products = JSON.parse(localStorage.getItem('products') || '[]');
    
    // Initialize with sample products if empty
    if (products.length === 0) {
        products = [
            {
                id: 1,
                name: 'Torta de Chocolate',
                category: 'Tortas',
                price: 15000,
                description: 'Deliciosa torta de chocolate con crema',
                image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
                rating: 4.5,
                ratingCount: 12
            },
            {
                id: 2,
                name: 'Galletas de Mantequilla',
                category: 'Galletas',
                price: 5000,
                description: 'Galletas caseras de mantequilla',
                image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400',
                rating: 4.8,
                ratingCount: 8
            },
            {
                id: 3,
                name: 'Pastel Individual de Fresa',
                category: 'Pasteles individuales',
                price: 3500,
                description: 'Pastel individual con fresas frescas',
                image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400',
                rating: 4.7,
                ratingCount: 15
            },
            {
                id: 4,
                name: 'Tarta de Manzana',
                category: 'Tartas',
                price: 12000,
                description: 'Tarta tradicional de manzana',
                image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=400',
                rating: 4.9,
                ratingCount: 20
            }
        ];
        localStorage.setItem('products', JSON.stringify(products));
    }
    
    return products;
}

function saveProducts(products) {
    localStorage.setItem('products', JSON.stringify(products));
}

// Orders functions
function getOrders() {
    return JSON.parse(localStorage.getItem('orders') || '[]');
}

function saveOrder(order) {
    const orders = getOrders();
    order.id = orders.length > 0 ? Math.max(...orders.map(o => o.id)) + 1 : 1;
    order.date = new Date().toISOString();
    order.status = 'Pendiente';
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    return order;
}

// Utility functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('es-CL', {
        style: 'currency',
        currency: 'CLP',
        minimumFractionDigits: 0
    }).format(amount);
}

function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    const toastBody = document.getElementById('toastBody');
    
    if (toast && toastBody) {
        toastBody.textContent = message;
        toast.className = `toast show`;
        
        // Add type-based styling
        if (type === 'success') {
            toast.classList.add('bg-success', 'text-white');
        } else if (type === 'error') {
            toast.classList.add('bg-danger', 'text-white');
        } else {
            toast.classList.add('bg-info', 'text-white');
        }
        
        const bsToast = new bootstrap.Toast(toast);
        bsToast.show();
        
        setTimeout(() => {
            bsToast.hide();
        }, 3000);
    } else {
        alert(message);
    }
}

// Redirect to login if not authenticated (for protected pages)
function requireAuth() {
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (!user) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// Redirect to login if not admin (for admin pages)
function requireAdmin() {
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (!user || !user.isAdmin) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

