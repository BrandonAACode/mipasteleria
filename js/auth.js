// Authentication JavaScript

// Toggle password visibility
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.getElementById('passwordToggle');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('bi-eye');
        toggleIcon.classList.add('bi-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('bi-eye-slash');
        toggleIcon.classList.add('bi-eye');
    }
}

// Social login simulation
function socialLogin(provider) {
    // Simulate social login
    const providers = {
        'google': 'Google',
        'facebook': 'Facebook',
        'instagram': 'Instagram',
        'x': 'X (Twitter)'
    };
    
    // Simulate login delay
    showToast(`Iniciando sesión con ${providers[provider]}...`, 'info');
    
    setTimeout(() => {
        // Create a mock user
        const user = {
            id: Date.now(),
            email: `user@${provider}.com`,
            name: `Usuario ${providers[provider]}`,
            provider: provider,
            isAdmin: provider === 'google' // Make Google login admin for demo
        };
        
        localStorage.setItem('currentUser', JSON.stringify(user));
        showToast(`¡Bienvenido! Sesión iniciada con ${providers[provider]}`, 'success');
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    }, 1500);
}

// Handle login form submission
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Validate input lengths (prevent buffer overflow)
    if (email.length > 100) {
        showToast('El email no puede exceder 100 caracteres', 'error');
        return;
    }
    
    if (password.length > 50) {
        showToast('La contraseña no puede exceder 50 caracteres', 'error');
        return;
    }
    
    // Get users from localStorage
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Initialize with default admin user if empty
    if (users.length === 0) {
        users = [
            {
                id: 1,
                email: 'admin@pasteleria.com',
                password: 'admin123', // In production, this should be hashed
                name: 'Administrador',
                isAdmin: true
            },
            {
                id: 2,
                email: 'cliente@pasteleria.com',
                password: 'cliente123',
                name: 'Cliente',
                isAdmin: false
            }
        ];
        localStorage.setItem('users', JSON.stringify(users));
    }
    
    // Find user
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Remove password before storing
        const { password, ...userWithoutPassword } = user;
        localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
        
        showToast(`¡Bienvenido, ${user.name}!`, 'success');
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    } else {
        showToast('Email o contraseña incorrectos', 'error');
    }
}

// Show forgot password form
function showForgotPassword() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('forgotPasswordForm').style.display = 'block';
}

// Show login form
function showLogin() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('forgotPasswordForm').style.display = 'none';
}

// Handle forgot password form submission
function handleForgotPassword(event) {
    event.preventDefault();
    
    const email = document.getElementById('resetEmail').value;
    
    // Validate input length
    if (email.length > 100) {
        showToast('El email no puede exceder 100 caracteres', 'error');
        return;
    }
    
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email);
    
    if (user) {
        showToast(`Se ha enviado un enlace de recuperación a ${email}`, 'success');
        
        // Simulate sending recovery email
        setTimeout(() => {
            showLogin();
        }, 2000);
    } else {
        showToast('No se encontró una cuenta con ese email', 'error');
    }
}

