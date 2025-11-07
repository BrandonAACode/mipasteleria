// Cart JavaScript

let cart = [];

// Load cart on page load
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('cartItems')) {
        loadCart();
    }
});

function loadCart() {
    cart = getCart();
    renderCart();
    updateTotal();
}

function renderCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const cartContent = document.getElementById('cartContent');
    
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        if (emptyCart) emptyCart.style.display = 'block';
        if (cartContent) cartContent.style.display = 'none';
        return;
    }
    
    if (emptyCart) emptyCart.style.display = 'none';
    if (cartContent) cartContent.style.display = 'flex';
    
    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <div class="row align-items-center">
                <div class="col-md-2">
                    <img src="${item.image || 'https://via.placeholder.com/100?text=Producto'}" 
                         alt="${item.name}" 
                         class="cart-item-image"
                         onerror="this.src='https://via.placeholder.com/100?text=Producto'">
                </div>
                <div class="col-md-4">
                    <h6 class="mb-1">${item.name}</h6>
                    <p class="text-muted mb-0 small">${formatCurrency(item.price)} c/u</p>
                </div>
                <div class="col-md-3">
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="decreaseQuantity(${index})">
                            <i class="bi bi-dash"></i>
                        </button>
                        <span class="mx-3 fw-bold">${item.quantity}</span>
                        <button class="quantity-btn" onclick="increaseQuantity(${index})">
                            <i class="bi bi-plus"></i>
                        </button>
                    </div>
                </div>
                <div class="col-md-2 text-end">
                    <strong>${formatCurrency(item.price * item.quantity)}</strong>
                </div>
                <div class="col-md-1 text-end">
                    <button class="btn btn-sm btn-outline-danger" onclick="removeFromCart(${index})">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function increaseQuantity(index) {
    if (index >= 0 && index < cart.length) {
        cart[index].quantity += 1;
        saveCart(cart);
        renderCart();
        updateTotal();
        showToast('Producto agregado', 'success');
    }
}

function decreaseQuantity(index) {
    if (index >= 0 && index < cart.length) {
        if (cart[index].quantity > 1) {
            cart[index].quantity -= 1;
            saveCart(cart);
            renderCart();
            updateTotal();
            showToast('Cantidad actualizada', 'info');
        } else {
            removeFromCart(index);
        }
    }
}

function removeFromCart(index) {
    if (index >= 0 && index < cart.length) {
        const item = cart[index];
        cart.splice(index, 1);
        saveCart(cart);
        renderCart();
        updateTotal();
        showToast(`${item.name} eliminado del carrito`, 'info');
    }
}

function updateTotal() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 5000;
    const total = subtotal + shipping;
    
    const subtotalElement = document.getElementById('subtotal');
    const totalElement = document.getElementById('total');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    if (subtotalElement) {
        subtotalElement.textContent = formatCurrency(subtotal);
    }
    
    if (totalElement) {
        totalElement.textContent = formatCurrency(total);
    }
    
    if (checkoutBtn) {
        checkoutBtn.disabled = cart.length === 0;
    }
}

function goToCheckout() {
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (!user) {
        showToast('Por favor, inicia sesión para continuar', 'info');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);
        return;
    }
    
    if (cart.length === 0) {
        showToast('Tu carrito está vacío', 'error');
        return;
    }
    
    // Save cart total for payment page
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 5000;
    const total = subtotal + shipping;
    localStorage.setItem('paymentTotal', total.toString());
    
    window.location.href = 'payment.html';
}

