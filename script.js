// Product Data
const products = [
    { id: 1, name: 'Nasi Goreng Spesial', price: 25000, category: 'Makanan Makanan Cepat Saji', icon: '🍛', rating: 4.8 },
    { id: 2, name: 'Burger Jumbo', price: 35000, category: 'Makanan Cepat Saji', icon: '🍔', rating: 4.7 },
    { id: 3, name: 'Es Teh Manis', price: 5000, category: 'Minuman', icon: '🥤', rating: 4.9 },
    { id: 4, name: 'Pizza Pepperoni', price: 65000, category: 'Makanan Cepat Saji', icon: '🍕', rating: 4.6 },
    { id: 5, name: 'Soto Ayam', price: 20000, category: 'Makanan Tradisional', icon: '🍜', rating: 4.8 },
    { id: 6, name: 'Kentang Goreng', price: 15000, category: 'Snack', icon: '🍟', rating: 4.5 },
    { id: 7, name: 'Juice Alpukat', price: 15000, category: 'Minuman', icon: '🥑', rating: 4.7 },
    { id: 8, name: 'Rendang Sapi', price: 40000, category: 'Makanan', icon: '🍖', rating: 4.9 },
    { id: 9, name: 'Keripik Singkong', price: 10000, category: 'Snack', icon: '🍠', rating: 4.4 },
    { id: 10, name: 'Apel Fuji', price: 30000, category: 'Buah', icon: '🍎', rating: 4.6 },
    { id: 11, name: 'Sushi Set', price: 55000, category: 'Makanan Cepat Saji', icon: '🍱', rating: 4.8 },
    { id: 12, name: 'Es Krim Coklat', price: 12000, category: 'Snack', icon: '🍦', rating: 4.7 },
    { id: 13, name: 'Alpukat Manis', price: 45000, category: 'Buah', icon: '🥑', rating: 4.3 },
    { id: 14, name: 'Mangga Madu', price: 25000, category: 'Buah', icon: '🥭', rating: 4.9 },
    { id: 15, name: 'Juice Melon', price: 18000, category: 'Minuman', icon: '🍈', rating: 4.5 },
];

let cart = [];
let currentCategory = 'Semua';

// Initialize
displayProducts(products);

function displayProducts(productsToShow) {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = '';
    
    productsToShow.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">${product.icon}</div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-rating">${'⭐'.repeat(Math.floor(product.rating))} ${product.rating}</div>
                <div class="product-price">Rp ${product.price.toLocaleString('id-ID')}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">+ Keranjang</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function filterByCategory(category) {
    currentCategory = category;
    if (category === 'Semua') {
        displayProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        displayProducts(filtered);
    }
}

function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm) || 
        p.category.toLowerCase().includes(searchTerm)
    );
    displayProducts(filtered);
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartCount();
    showNotification('✓ Ditambahkan ke keranjang!');
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

function openCart() {
    displayCart();
    document.getElementById('cartModal').style.display = 'flex';
}

function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
}

function displayCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <h3>Keranjang Kosong</h3>
                <p>Yuk, mulai belanja sekarang!</p>
            </div>
        `;
        cartTotal.style.display = 'none';
        return;
    }
    
    cartItems.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        total += item.price * item.quantity;
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <div class="cart-item-icon">${item.icon}</div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">Rp ${item.price.toLocaleString('id-ID')}</div>
                <div class="cart-item-qty">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">Hapus</button>
        `;
        cartItems.appendChild(itemDiv);
    });
    
    document.getElementById('totalAmount').textContent = `Rp ${total.toLocaleString('id-ID')}`;
    cartTotal.style.display = 'block';
}

function updateQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartCount();
            displayCart();
        }
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    displayCart();
}

function openPayment() {
    if (cart.length === 0) {
        alert('Keranjang kosong!');
        return;
    }
    closeCart();
    document.getElementById('paymentModal').style.display = 'flex';
}

function closePayment() {
    document.getElementById('paymentModal').style.display = 'none';
}

function confirmPayment() {
    const selectedPayment = document.querySelector('input[name="payment"]:checked');
    if (!selectedPayment) {
        alert('Silakan pilih metode pembayaran!');
        return;
    }
    
    const paymentMethod = selectedPayment.value.toUpperCase();
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    alert(`Pesanan berhasil!\n\nMetode Pembayaran: ${paymentMethod}\nTotal: Rp ${total.toLocaleString('id-ID')}\n\nTerima kasih telah berbelanja di MakananKita!`);
    
    cart = [];
    updateCartCount();
    closePayment();
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: #2ecc71;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}