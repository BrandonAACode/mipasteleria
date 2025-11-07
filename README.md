# Pastelería Online - Tienda Virtual

Aplicación web completa para una tienda online de pastelería y repostería, desarrollada con HTML, Bootstrap y JavaScript.

## Características

### Sistema de Autenticación
- Login con email y contraseña
- Login simulado con redes sociales (Google, Facebook, Instagram, X)
- Recuperación de contraseña
- Mostrar/ocultar contraseña
- Validación de longitud máxima de caracteres (prevención de buffer overflow)

### Catálogo de Productos
- Visualización de productos con imágenes
- Filtros por categoría (Galletas, Tortas, Pasteles individuales, Tartas)
- Búsqueda de productos
- Sistema de calificación con estrellas (1-5)
- Diseño responsivo y minimalista

### Carrito de Compras
- Agregar productos al carrito
- Incrementar/decrementar cantidad
- Eliminar productos
- Cálculo automático de totales
- Badge con cantidad de productos

### Sistema de Pago
- Pago con tarjeta de crédito o débito
- Validación de tarjeta (algoritmo de Luhn)
- Verificación de saldo simulado
- Selección de banco
- Validación de fecha de vencimiento y CVV

### Panel de Administración
- Gestión de productos (agregar, editar, eliminar)
- Actualización de precios
- Gestión de pedidos
- Cambio de estado de pedidos (Pendiente, Enviado, Entregado)
- Vista de detalles de pedidos

## Estructura del Proyecto

```
Programa/
├── index.html          # Página principal (catálogo)
├── login.html          # Página de login
├── cart.html           # Carrito de compras
├── payment.html         # Página de pago
├── admin.html          # Panel de administración
├── css/
│   └── style.css       # Estilos personalizados
├── js/
│   ├── app.js          # Funciones principales y utilidades
│   ├── auth.js         # Autenticación y login
│   ├── products.js     # Gestión de productos y catálogo
│   ├── cart.js         # Carrito de compras
│   ├── payment.js      # Procesamiento de pagos
│   └── admin.js        # Panel de administración
└── README.md           # Este archivo
```

## Cómo Usar

### Iniciar la Aplicación

1. Abre `index.html` en tu navegador web
2. La aplicación funciona completamente en el cliente usando localStorage

### Cuentas de Prueba

**Administrador:**
- Email: `admin@pasteleria.com`
- Contraseña: `admin123`

**Cliente:**
- Email: `cliente@pasteleria.com`
- Contraseña: `cliente123`

### Login Social

Puedes usar los botones de login social (Google, Facebook, Instagram, X) para iniciar sesión. El login con Google otorga permisos de administrador.

### Agregar Productos al Carrito

1. Navega por el catálogo
2. Haz clic en "Agregar al Carrito" en cualquier producto
3. Ve al carrito para ver tus productos

### Realizar un Pedido

1. Agrega productos al carrito
2. Ve a la página del carrito
3. Haz clic en "Ir a Pagar"
4. Completa el formulario de pago
5. Usa una tarjeta válida (números que terminan en 0-4 tienen saldo suficiente)

### Panel de Administración

1. Inicia sesión como administrador
2. Ve a "Admin" en el menú
3. Gestiona productos y pedidos

## Validación de Tarjetas

Para probar el sistema de pago, usa números de tarjeta válidos:
- Tarjetas que terminan en 0-4: tienen saldo suficiente
- Tarjetas que terminan en 5-9: no tienen saldo suficiente

Ejemplo de tarjeta válida: `4532 1234 5678 9010`

## Tecnologías Utilizadas

- HTML5
- CSS3
- JavaScript (ES6+)
- Bootstrap 5.3.0
- Bootstrap Icons
- LocalStorage para persistencia de datos

## Características de Seguridad

- Validación de longitud máxima en todos los campos de entrada
- Validación de tarjetas con algoritmo de Luhn
- Verificación de fechas de vencimiento
- Validación de CVV

## Diseño

El diseño es minimalista y 100% responsivo, optimizado para dispositivos móviles, tablets y escritorio.

## Notas

- Todos los datos se almacenan en localStorage del navegador
- Los datos persisten entre sesiones
- La aplicación es completamente funcional sin necesidad de servidor
- Las imágenes de productos se cargan desde URLs externas (puedes agregar tus propias imágenes)

## Licencia

Este proyecto fue desarrollado como solución para una tienda online de pastelería.

# mipasteleria
