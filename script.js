let cart = [];
let total = 0;

document.addEventListener('DOMContentLoaded', () => {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const cartBtn = document.getElementById('cart-btn');
    const cartSection = document.getElementById('cart');
    const checkoutSection = document.getElementById('checkout');
    const productsSection = document.getElementById('products');
    const cartItems = document.getElementById('cart-items');
    const totalSpan = document.getElementById('total');
    const cartCount = document.getElementById('cart-count');
    const checkoutBtn = document.getElementById('checkout-btn');
    const backBtn = document.getElementById('back-btn');
    const backToCartBtn = document.getElementById('back-to-cart');
    const checkoutForm = document.getElementById('checkout-form');

    // Tambah ke keranjang
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            const id = button.dataset.id;
            const name = button.dataset.name;
            const price = parseInt(button.dataset.price);
            cart.push({ id, name, price });
            total += price;
            updateCart();
        });
    });

    // Tampilkan keranjang
    cartBtn.addEventListener('click', () => {
        productsSection.style.display = 'none';
        checkoutSection.style.display = 'none';
        cartSection.style.display = 'block';
    });

    // Kembali ke produk
    backBtn.addEventListener('click', () => {
        cartSection.style.display = 'none';
        checkoutSection.style.display = 'none';
        productsSection.style.display = 'block';
    });

    // Checkout
    checkoutBtn.addEventListener('click', () => {
        cartSection.style.display = 'none';
        productsSection.style.display = 'none';
        checkoutSection.style.display = 'block';
    });

    // Kembali ke keranjang dari checkout
    backToCartBtn.addEventListener('click', () => {
        checkoutSection.style.display = 'none';
        cartSection.style.display = 'block';
    });

    // Submit checkout (simulasi)
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Pesanan berhasil! Terima kasih.');
        cart = [];
        total = 0;
        updateCart();
        checkoutSection.style.display = 'none';
        productsSection.style.display = 'block';
    });

    function updateCart() {
        cartItems.innerHTML = '';
        cart.forEach(item => {
            const li = document.createElement('li');
            li.textContent = `${item.name} - Rp ${item.price}`;
            cartItems.appendChild(li);
        });
        totalSpan.textContent = total;
        cartCount.textContent = cart.length;
    }
});