// Products JavaScript

let allProducts = [];
let filteredProducts = [];

// Load products on page load
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('productsContainer')) {
        loadProducts();
        setupFilters();
    }
});

function loadProducts() {
    allProducts = getProducts();
    filteredProducts = [...allProducts];
    renderProducts();
}

function renderProducts() {
    const container = document.getElementById('productsContainer');
    if (!container) return;
    
    if (filteredProducts.length === 0) {
        container.innerHTML = `
            <div class="col-12">
                <div class="empty-state">
                    <i class="bi bi-search"></i>
                    <p>No se encontraron productos</p>
                </div>
            </div>
        `;
        return;
    }
    
    container.innerHTML = filteredProducts.map(product => `
        <div class="col-md-6 col-lg-4 col-xl-3">
            <div class="product-card">
                <img src="${product.image || 'https://via.placeholder.com/400x250?text=Producto'}" 
                     alt="${product.name}" 
                     class="product-image"
                     onerror="this.src='https://via.placeholder.com/400x250?text=Producto'">
                <div class="product-body">
                    <div class="product-category">${product.category}</div>
                    <h5 class="product-title">${product.name}</h5>
                    <div class="rating mb-2">
                        ${renderStars(product.rating)}
                        <span class="ms-2 text-muted small">(${product.ratingCount || 0})</span>
                    </div>
                    <div class="product-price">${formatCurrency(product.price)}</div>
                    <button class="btn btn-primary w-100" onclick="addToCart(${product.id})">
                        <i class="bi bi-cart-plus"></i> Agregar al Carrito
                    </button>
                    <button class="btn btn-outline-secondary w-100 mt-2" 
                            onclick="showProductRating(${product.id})">
                        <i class="bi bi-star"></i> Calificar
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="bi bi-star-fill star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="bi bi-star-half star"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="bi bi-star star empty"></i>';
    }
    
    return stars;
}

function setupFilters() {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    
    if (searchInput) {
        searchInput.addEventListener('input', filterProducts);
    }
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterProducts);
    }
}

function filterProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    
    filteredProducts = allProducts.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
                             product.description.toLowerCase().includes(searchTerm);
        const matchesCategory = !category || product.category === category;
        return matchesSearch && matchesCategory;
    });
    
    renderProducts();
}

function addToCart(productId) {
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (!user) {
        showToast('Por favor, inicia sesión para agregar productos al carrito', 'info');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);
        return;
    }
    
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;
    
    let cart = getCart();
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    saveCart(cart);
    showToast(`${product.name} agregado al carrito`, 'success');
}

function showProductRating(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;
    
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (!user) {
        showToast('Por favor, inicia sesión para calificar productos', 'info');
        return;
    }
    
    let selectedRating = 0;
    
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.id = 'ratingModal';
    modal.innerHTML = `
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Calificar: ${product.name}</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body text-center">
                    <div class="rating mb-3" id="ratingStars" style="justify-content: center; font-size: 2rem; cursor: pointer;">
                        ${[1, 2, 3, 4, 5].map(i => `
                            <i class="bi bi-star star" data-rating="${i}"></i>
                        `).join('')}
                    </div>
                    <p class="text-muted">Selecciona una calificación de 1 a 5 estrellas</p>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
                    <button type="button" class="btn btn-primary" id="submitRatingBtn">Enviar Calificación</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    const bsModal = new bootstrap.Modal(modal);
    bsModal.show();
    
    // Setup star interactions
    const ratingStars = modal.querySelector('#ratingStars');
    const stars = ratingStars.querySelectorAll('.star');
    
    stars.forEach((star, index) => {
        const rating = index + 1;
        
        star.addEventListener('mouseenter', () => {
            highlightStars(rating, stars);
        });
        
        star.addEventListener('click', () => {
            selectedRating = rating;
            highlightStars(rating, stars);
        });
    });
    
    ratingStars.addEventListener('mouseleave', () => {
        if (selectedRating > 0) {
            highlightStars(selectedRating, stars);
        } else {
            resetStars(stars);
        }
    });
    
    // Submit button
    const submitBtn = modal.querySelector('#submitRatingBtn');
    submitBtn.addEventListener('click', () => {
        if (selectedRating === 0) {
            showToast('Por favor, selecciona una calificación', 'error');
            return;
        }
        
        // Update product rating
        const productToUpdate = allProducts.find(p => p.id === productId);
        if (productToUpdate) {
            const currentRating = productToUpdate.rating || 0;
            const currentCount = productToUpdate.ratingCount || 0;
            const newRating = ((currentRating * currentCount) + selectedRating) / (currentCount + 1);
            
            productToUpdate.rating = Math.round(newRating * 10) / 10;
            productToUpdate.ratingCount = (currentCount || 0) + 1;
            
            saveProducts(allProducts);
            loadProducts();
            showToast('¡Gracias por tu calificación!', 'success');
        }
        
        bsModal.hide();
        setTimeout(() => {
            if (document.body.contains(modal)) {
                document.body.removeChild(modal);
            }
        }, 300);
    });
    
    modal.addEventListener('hidden.bs.modal', function() {
        if (document.body.contains(modal)) {
            document.body.removeChild(modal);
        }
    });
    
    function highlightStars(rating, starElements) {
        starElements.forEach((star, index) => {
            if (index < rating) {
                star.classList.remove('bi-star');
                star.classList.add('bi-star-fill');
                star.style.color = '#FFD700';
            } else {
                star.classList.remove('bi-star-fill');
                star.classList.add('bi-star');
                star.style.color = '#DDD';
            }
        });
    }
    
    function resetStars(starElements) {
        starElements.forEach(star => {
            star.classList.remove('bi-star-fill');
            star.classList.add('bi-star');
            star.style.color = '#DDD';
        });
    }
}

