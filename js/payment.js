// Payment JavaScript

// Load payment total on page load
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('paymentTotal')) {
        loadPaymentTotal();
    }
});

function loadPaymentTotal() {
    const total = parseFloat(localStorage.getItem('paymentTotal') || '0');
    const totalElement = document.getElementById('paymentTotal');
    if (totalElement) {
        totalElement.textContent = formatCurrency(total);
    }
}

// Format card number with spaces
function formatCardNumber(input) {
    let value = input.value.replace(/\s/g, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
    input.value = formattedValue;
}

// Format expiry date as MM/AA
function formatExpiryDate(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    input.value = value;
}

// Validate card number using Luhn algorithm
function validateCardNumber(cardNumber) {
    const cleaned = cardNumber.replace(/\s/g, '');
    if (cleaned.length < 13 || cleaned.length > 19) {
        return false;
    }
    
    let sum = 0;
    let isEven = false;
    
    for (let i = cleaned.length - 1; i >= 0; i--) {
        let digit = parseInt(cleaned[i]);
        
        if (isEven) {
            digit *= 2;
            if (digit > 9) {
                digit -= 9;
            }
        }
        
        sum += digit;
        isEven = !isEven;
    }
    
    return sum % 10 === 0;
}

// Validate expiry date
function validateExpiryDate(expiryDate) {
    const parts = expiryDate.split('/');
    if (parts.length !== 2) return false;
    
    const month = parseInt(parts[0]);
    const year = parseInt('20' + parts[1]);
    
    if (month < 1 || month > 12) return false;
    
    const now = new Date();
    const expiry = new Date(year, month - 1);
    
    return expiry > now;
}

// Validate CVV
function validateCVV(cvv) {
    return /^\d{3,4}$/.test(cvv);
}

// Simulate card balance check
function checkCardBalance(cardNumber) {
    // Simulate different card scenarios
    const cleaned = cardNumber.replace(/\s/g, '');
    
    // Cards ending in 0-4 have sufficient balance
    const lastDigit = parseInt(cleaned[cleaned.length - 1]);
    return lastDigit >= 0 && lastDigit <= 4;
}

// Process payment
function processPayment(event) {
    event.preventDefault();
    
    const cardNumber = document.getElementById('cardNumber').value;
    const expiryDate = document.getElementById('expiryDate').value;
    const cvv = document.getElementById('cvv').value;
    const cardName = document.getElementById('cardName').value;
    const cardType = document.querySelector('input[name="cardType"]:checked').value;
    const bank = document.getElementById('bank').value;
    const total = parseFloat(localStorage.getItem('paymentTotal') || '0');
    
    // Validate inputs
    if (cardName.length > 50) {
        showToast('El nombre no puede exceder 50 caracteres', 'error');
        return;
    }
    
    // Validate card number
    if (!validateCardNumber(cardNumber)) {
        showToast('Número de tarjeta inválido', 'error');
        return;
    }
    
    // Validate expiry date
    if (!validateExpiryDate(expiryDate)) {
        showToast('Fecha de vencimiento inválida o expirada', 'error');
        return;
    }
    
    // Validate CVV
    if (!validateCVV(cvv)) {
        showToast('CVV inválido', 'error');
        return;
    }
    
    // Check card balance
    showToast('Verificando tarjeta...', 'info');
    
    setTimeout(() => {
        if (!checkCardBalance(cardNumber)) {
            showToast('La tarjeta no tiene saldo suficiente', 'error');
            return;
        }
        
        // Process payment
        showToast('Procesando pago...', 'info');
        
        setTimeout(() => {
            // Create order
            const cart = getCart();
            const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
            
            const order = {
                userId: user.id,
                userName: user.name || user.email,
                items: cart.map(item => ({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    quantity: item.quantity
                })),
                total: total,
                paymentMethod: `${cardType === 'credit' ? 'Crédito' : 'Débito'} - ${bank}`,
                cardLast4: cardNumber.slice(-4),
                status: 'Pendiente',
                date: new Date().toISOString()
            };
            
            saveOrder(order);
            
            // Clear cart
            saveCart([]);
            localStorage.removeItem('paymentTotal');
            
            showToast('¡Pago realizado exitosamente!', 'success');
            
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
        }, 2000);
    }, 1500);
}

