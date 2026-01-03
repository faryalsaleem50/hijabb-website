 // User icon → login.html 
document.addEventListener('DOMContentLoaded', function() {
  const userIcon = document.getElementById('go-to-login');
  
  if (userIcon) {
    userIcon.style.cursor = 'pointer';
    
    userIcon.addEventListener('click', function() {
      console.log('👤 Going to login.html');
      window.location.href = 'login.html';
    });
  }
});
 
 // Shopping Cart
 
 class ShoppingCart {
            constructor() {
                this.cart = JSON.parse(localStorage.getItem('hautehijab_cart')) || [];
                this.init();
            }

            init() {
                this.bindEvents();
                this.updateCartCount();
                this.renderCart();
            }

            bindEvents() {
                // Add to cart
                document.addEventListener('click', (e) => {
                    if (e.target.classList.contains('add-to-cart-btn')) {
                        e.preventDefault();
                        this.addToCart(e.target.dataset.product);
                    }
                });

                // Cart icon
                document.querySelector('.cart-icon')?.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.toggleCart();
                });

                // Close cart
                document.addEventListener('click', (e) => {
                    if (e.target.id === 'close-cart' || e.target.classList.contains('offcanvas-overlay')) {
                        this.closeCart();
                    }
                });

                // Quantity controls
                document.addEventListener('click', (e) => {
                    if (e.target.classList.contains('qty-btn')) {
                        this.changeQuantity(e.target.dataset.productId, e.target.dataset.action);
                    }
                });

                // Remove item
                document.addEventListener('click', (e) => {
                    if (e.target.classList.contains('remove-item')) {
                        this.removeItem(e.target.dataset.productId);
                    }
                });
            }

            addToCart(productData) {
                const product = JSON.parse(productData);
                const existingItem = this.cart.find(item => 
                    item.name === product.name && item.price === product.price
                );

                if (existingItem) {
                    existingItem.quantity += 1;
                } else {
                    product.id = Date.now() + Math.random();
                    product.quantity = 1;
                    this.cart.push(product);
                }

                this.saveCart();
                this.updateCartCount();
                this.renderCart();
                this.showNotification(product.name);
                this.openCart(); // OFFCANVAS AUTOMATIC OPEN
            }

            changeQuantity(productId, action) {
                const item = this.cart.find(item => item.id == productId);
                if (!item) return;

                if (action === 'increase') {
                    item.quantity += 1;
                } else if (action === 'decrease' && item.quantity > 1) {
                    item.quantity -= 1;
                } else if (action === 'decrease' && item.quantity === 1) {
                    this.removeItem(productId);
                    return;
                }

                this.saveCart();
                this.updateCartCount();
                this.renderCart();
            }

            removeItem(productId) {
                this.cart = this.cart.filter(item => item.id != productId);
                this.saveCart();
                this.updateCartCount();
                this.renderCart();
            }

            saveCart() {
                localStorage.setItem('hautehijab_cart', JSON.stringify(this.cart));
            }

            updateCartCount() {
                const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
                const cartCount = document.querySelector('.cart-count');
                if (cartCount) {
                    cartCount.textContent = totalItems || '0';
                    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
                }
            }

            renderCart() {
                const cartItems = document.getElementById('cart-items');
                const cartTotal = document.getElementById('cart-total');
                const emptyCartMsg = document.getElementById('empty-cart-msg');

                if (this.cart.length === 0) {
                    if (cartItems) cartItems.innerHTML = '';
                    if (emptyCartMsg) emptyCartMsg.style.display = 'block';
                    if (cartTotal) cartTotal.textContent = '0.00';
                    return;
                }

                if (emptyCartMsg) emptyCartMsg.style.display = 'none';
                if (cartItems) {
                    cartItems.innerHTML = this.cart.map(item => `
                        <div class="cart-item">
                            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                            <div class="cart-item-details">
                                <h4>${item.name}</h4>
                                <div class="cart-price">$${item.price.toFixed(2)}</div>
                            </div>
                            <div class="quantity-controls">
                                <button class="qty-btn" data-product-id="${item.id}" data-action="decrease">-</button>
                                <span class="qty">${item.quantity}</span>
                                <button class="qty-btn" data-product-id="${item.id}" data-action="increase">+</button>
                            </div>
                            <div class="cart-item-total">$${(item.price * item.quantity).toFixed(2)}</div>
                            <button class="remove-item" data-product-id="${item.id}">×</button>
                        </div>
                    `).join('');
                }

                const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
                if (cartTotal) cartTotal.textContent = total.toFixed(2);
            }

            toggleCart() {
                const offcanvas = document.getElementById('offcanvas-cart');
                const overlay = document.getElementById('offcanvas-overlay');
                offcanvas?.classList.toggle('active');
                overlay?.classList.toggle('active');
                document.body.style.overflow = offcanvas?.classList.contains('active') ? 'hidden' : '';
            }

            openCart() {
                const offcanvas = document.getElementById('offcanvas-cart');
                const overlay = document.getElementById('offcanvas-overlay');
                offcanvas?.classList.add('active');
                overlay?.classList.add('active');
                document.body.style.overflow = 'hidden';
            }

            closeCart() {
                const offcanvas = document.getElementById('offcanvas-cart');
                const overlay = document.getElementById('offcanvas-overlay');
                offcanvas?.classList.remove('active');
                overlay?.classList.remove('active');
                document.body.style.overflow = '';
            }

            showNotification(productName) {
                const notification = document.createElement('div');
                notification.className = 'cart-notification';
                notification.textContent = `${productName} added to cart!`;
                document.body.appendChild(notification);
                setTimeout(() => {
                    notification.classList.add('show');
                }, 100);
                setTimeout(() => notification.remove(), 2500);
            }
        }

        document.addEventListener('DOMContentLoaded', () => {
            new ShoppingCart();
        });