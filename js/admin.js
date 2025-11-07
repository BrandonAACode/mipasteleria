// Admin JavaScript

let products = [];
let orders = [];

// Load admin data on page load
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('productsTable')) {
        // Check if user is admin
        if (!requireAdmin()) {
            return;
        }
        
        loadAdminProducts();
        loadOrders();
    }
});

function loadAdminProducts() {
    products = getProducts();
    renderProductsTable();
}

function renderProductsTable() {
    const tbody = document.getElementById('productsTable');
    if (!tbody) return;
    
    if (products.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" class="text-center text-muted py-4">
                    No hay productos. Agrega uno nuevo.
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = products.map(product => `
        <tr>
            <td>
                <img src="${product.image || 'https://via.placeholder.com/50?text=Producto'}" 
                     alt="${product.name}" 
                     style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px;"
                     onerror="this.src='https://via.placeholder.com/50?text=Producto'">
            </td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>${formatCurrency(product.price)}</td>
            <td>
                <button class="btn btn-sm btn-primary me-2" onclick="editProduct(${product.id})">
                    <i class="bi bi-pencil"></i> Editar
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteProduct(${product.id})">
                    <i class="bi bi-trash"></i> Eliminar
                </button>
            </td>
        </tr>
    `).join('');
}

function showAddProductModal() {
    document.getElementById('productModalTitle').textContent = 'Agregar Producto';
    document.getElementById('productForm').reset();
    document.getElementById('productId').value = '';
    
    const modal = new bootstrap.Modal(document.getElementById('productModal'));
    modal.show();
}

function editProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    document.getElementById('productModalTitle').textContent = 'Editar Producto';
    document.getElementById('productId').value = product.id;
    document.getElementById('productName').value = product.name;
    document.getElementById('productCategory').value = product.category;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productDescription').value = product.description || '';
    document.getElementById('productImage').value = product.image || '';
    
    const modal = new bootstrap.Modal(document.getElementById('productModal'));
    modal.show();
}

function saveProduct(event) {
    event.preventDefault();
    
    const id = document.getElementById('productId').value;
    const name = document.getElementById('productName').value;
    const category = document.getElementById('productCategory').value;
    const price = parseFloat(document.getElementById('productPrice').value);
    const description = document.getElementById('productDescription').value;
    const image = document.getElementById('productImage').value;
    
    // Validate input lengths
    if (name.length > 100) {
        showToast('El nombre no puede exceder 100 caracteres', 'error');
        return;
    }
    
    if (description.length > 500) {
        showToast('La descripción no puede exceder 500 caracteres', 'error');
        return;
    }
    
    if (id) {
        // Edit existing product
        const index = products.findIndex(p => p.id === parseInt(id));
        if (index !== -1) {
            products[index] = {
                ...products[index],
                name,
                category,
                price,
                description,
                image
            };
            showToast('Producto actualizado exitosamente', 'success');
        }
    } else {
        // Add new product
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
        products.push({
            id: newId,
            name,
            category,
            price,
            description,
            image: image || 'https://via.placeholder.com/400x250?text=Producto',
            rating: 0,
            ratingCount: 0
        });
        showToast('Producto agregado exitosamente', 'success');
    }
    
    saveProducts(products);
    renderProductsTable();
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('productModal'));
    modal.hide();
}

function deleteProduct(productId) {
    if (!confirm('¿Estás seguro de que deseas eliminar este producto?')) {
        return;
    }
    
    products = products.filter(p => p.id !== productId);
    saveProducts(products);
    renderProductsTable();
    showToast('Producto eliminado exitosamente', 'success');
}

function loadOrders() {
    orders = getOrders();
    renderOrdersTable();
}

function renderOrdersTable() {
    const tbody = document.getElementById('ordersTable');
    if (!tbody) return;
    
    if (orders.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center text-muted py-4">
                    No hay pedidos registrados.
                </td>
            </tr>
        `;
        return;
    }
    
    // Sort orders by date (newest first)
    const sortedOrders = [...orders].sort((a, b) => 
        new Date(b.date) - new Date(a.date)
    );
    
    tbody.innerHTML = sortedOrders.map(order => {
        const date = new Date(order.date);
        const formattedDate = date.toLocaleDateString('es-CL', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        const statusColors = {
            'Pendiente': 'warning',
            'Enviado': 'info',
            'Entregado': 'success'
        };
        
        const statusColor = statusColors[order.status] || 'secondary';
        
        return `
            <tr>
                <td>#${order.id}</td>
                <td>${order.userName || 'Cliente'}</td>
                <td>
                    <small>${order.items.map(item => `${item.name} (x${item.quantity})`).join(', ')}</small>
                </td>
                <td>${formatCurrency(order.total)}</td>
                <td>
                    <select class="form-select form-select-sm" 
                            onchange="updateOrderStatus(${order.id}, this.value)">
                        <option value="Pendiente" ${order.status === 'Pendiente' ? 'selected' : ''}>
                            Pendiente
                        </option>
                        <option value="Enviado" ${order.status === 'Enviado' ? 'selected' : ''}>
                            Enviado
                        </option>
                        <option value="Entregado" ${order.status === 'Entregado' ? 'selected' : ''}>
                            Entregado
                        </option>
                    </select>
                </td>
                <td><small>${formattedDate}</small></td>
                <td>
                    <button class="btn btn-sm btn-outline-primary" 
                            onclick="viewOrderDetails(${order.id})">
                        <i class="bi bi-eye"></i> Ver
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

function updateOrderStatus(orderId, newStatus) {
    const order = orders.find(o => o.id === orderId);
    if (order) {
        order.status = newStatus;
        const allOrders = getOrders();
        const index = allOrders.findIndex(o => o.id === orderId);
        if (index !== -1) {
            allOrders[index] = order;
            localStorage.setItem('orders', JSON.stringify(allOrders));
            loadOrders();
            showToast(`Estado del pedido #${orderId} actualizado a ${newStatus}`, 'success');
        }
    }
}

function viewOrderDetails(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    
    const date = new Date(order.date);
    const formattedDate = date.toLocaleDateString('es-CL', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    const itemsList = order.items.map(item => 
        `• ${item.name} - ${formatCurrency(item.price)} x ${item.quantity} = ${formatCurrency(item.price * item.quantity)}`
    ).join('\n');
    
    alert(`Detalles del Pedido #${orderId}\n\n` +
          `Cliente: ${order.userName}\n` +
          `Fecha: ${formattedDate}\n` +
          `Estado: ${order.status}\n` +
          `Método de pago: ${order.paymentMethod || 'N/A'}\n\n` +
          `Productos:\n${itemsList}\n\n` +
          `Total: ${formatCurrency(order.total)}`);
}

