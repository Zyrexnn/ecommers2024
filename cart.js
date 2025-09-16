// cart.js versi revisi full realtime update dengan fitur checkbox

let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Tambah item ke keranjang
function addToCart(id, title, price, image, quantity = 1) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += quantity;
    } else {
        // Tambahkan properti isChecked saat menambahkan item baru
        cart.push({ id, title, price, image, quantity, isChecked: true });
    }
    saveCart();
    alert(`${quantity}x ${title} ditambahkan ke keranjang!`);
}

// Simpan cart ke localStorage dan update UI
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
}

// Update counter di icon keranjang
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 0), 0);
    document.querySelectorAll('#cart-count, #cart-count-mobile').forEach(element => {
        if (element) {
            element.textContent = `(${totalItems})`;
        }
    });
}

// Hapus item dari keranjang
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
}

// Update quantity item
function updateQuantity(id, newQuantity) {
    const item = cart.find(item => item.id === id);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(id);
        } else {
            item.quantity = newQuantity;
            saveCart();
        }
    }
}

// Kosongkan seluruh keranjang
function clearCart() {
    cart = [];
    saveCart();
    alert('Keranjang telah dikosongkan.');
}

// Render tampilan keranjang
function renderCart() {
    const cartContainer = document.getElementById('cart-items-container');
    const subtotalElement = document.getElementById('cart-subtotal');
    const totalElement = document.getElementById('cart-total');
    const emptyCartMessage = document.getElementById('empty-cart-message');
    const cartDiscountElement = document.getElementById('cart-discount');

    if (!cartContainer || !subtotalElement || !totalElement || !emptyCartMessage || !cartDiscountElement) {
        console.warn("Beberapa elemen keranjang tidak ditemukan di halaman.");
        return;
    }

    cartContainer.innerHTML = '';
    let subtotal = 0;

    if (cart.length === 0) {
        emptyCartMessage.classList.remove('hidden');
    } else {
        emptyCartMessage.classList.add('hidden');
        cart.forEach(item => {
            const itemPrice = parseFloat(item.price) || 0;
            const itemQuantity = parseInt(item.quantity) || 0;
            const itemTotal = itemPrice * itemQuantity;

            // Hanya tambahkan ke subtotal jika item dicentang
            if (item.isChecked) {
                subtotal += itemTotal;
            }

            const cartItemDiv = document.createElement('div');
            cartItemDiv.className = 'flex items-center space-x-4 border-b pb-4 mb-4 last:mb-0 last:border-b-0';
            cartItemDiv.innerHTML = `
                <input type="checkbox" class="item-checkbox w-5 h-5" data-id="${item.id}" ${item.isChecked ? 'checked' : ''}>
                <img src="${item.image || 'https://via.placeholder.com/100?text=No+Image'}" alt="${item.title}" class="w-24 h-24 object-contain rounded-lg shadow-sm">
                <div class="flex-grow">
                    <h3 class="text-xl font-semibold text-gray-800">${item.title}</h3>
                    <p class="text-gray-600">Harga: Rp ${itemPrice.toLocaleString('id-ID')}.00</p>
                    <p class="text-blue-700 font-bold text-lg">Subtotal Item: Rp ${itemTotal.toLocaleString('id-ID')}.00</p>
                </div>
                <div class="flex items-center space-x-2">
                    <button class="quantity-btn minus-btn bg-gray-200 text-gray-700 px-3 py-1 rounded-full hover:bg-gray-300 transition-colors text-lg font-bold" data-id="${item.id}">-</button>
                    <span class="text-xl font-semibold">${item.quantity}</span>
                    <button class="quantity-btn plus-btn bg-gray-200 text-gray-700 px-3 py-1 rounded-full hover:bg-gray-300 transition-colors text-lg font-bold" data-id="${item.id}">+</button>
                </div>
                <button class="remove-item-btn text-red-500 hover:text-red-700 ml-4 p-2 rounded-full hover:bg-red-100 transition-colors" data-id="${item.id}">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                </button>
            `;
            cartContainer.appendChild(cartItemDiv);
        });
    }

    subtotalElement.textContent = `Rp ${subtotal.toLocaleString('id-ID')}.00`;
    totalElement.textContent = `Rp ${subtotal.toLocaleString('id-ID')}.00`;
    cartDiscountElement.textContent = `- Rp 0.00`;
}

// Handler untuk perubahan checkbox
function handleCheckboxChange(e) {
    const checkbox = e.target.closest('.item-checkbox');
    if (checkbox) {
        const id = parseInt(checkbox.dataset.id);
        const item = cart.find(item => item.id === id);
        if (item) {
            item.isChecked = checkbox.checked; // Perbarui status isChecked
            saveCart(); // Simpan dan render ulang untuk update total
        }
    }
}

// Event Delegation Handler (ditambahkan handleCheckboxChange)
function handleCartClick(e) {
    const minusBtn = e.target.closest('.minus-btn');
    const plusBtn = e.target.closest('.plus-btn');
    const removeBtn = e.target.closest('.remove-item-btn');

    if (minusBtn) {
        const id = parseInt(minusBtn.dataset.id);
        const currentQty = parseInt(minusBtn.nextElementSibling.textContent);
        updateQuantity(id, currentQty - 1);
    }

    if (plusBtn) {
        const id = parseInt(plusBtn.dataset.id);
        const currentQty = parseInt(plusBtn.previousElementSibling.textContent);
        updateQuantity(id, currentQty + 1);
    }

    if (removeBtn) {
        const id = parseInt(removeBtn.dataset.id);
        removeFromCart(id);
    }
}

// Inisialisasi saat DOM selesai dimuat
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    if (document.getElementById('cart-items-container')) {
        renderCart();
        document.getElementById('cart-items-container').addEventListener('click', handleCartClick);
        // Tambahkan event listener untuk checkbox
        document.getElementById('cart-items-container').addEventListener('change', handleCheckboxChange);
    }

    const clearBtn = document.getElementById('clear-cart-button');
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            if (confirm('Apakah Anda yakin ingin mengosongkan keranjang?')) {
                clearCart();
            }
        });
    }



    const checkoutBtn = document.getElementById('checkout-button');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            const selectedItems = cart.filter(item => item.isChecked); // Filter item yang dicentang
            if (selectedItems.length > 0) {
                // Simpan hanya item yang dicentang untuk proses checkout
                localStorage.setItem('checkoutItems', JSON.stringify(selectedItems));
                window.location.href = 'checkout.html';
            } else {
                alert('Pilih setidaknya satu item untuk melanjutkan ke pembayaran.');
            }
        });
    }

    // Listener fitur
    const selectAllBtn = document.getElementById('select-all-button');
    if (selectAllBtn) {
        selectAllBtn.addEventListener('click', () => {
            cart.forEach(item => item.isChecked = true); // Set semua item ke checked: true
            saveCart(); // Simpan dan render ulang
        });
    }

    // Event listener untuk tombol "Batalkan Pilihan"
    const deselectAllBtn = document.getElementById('deselect-all-button');
    if (deselectAllBtn) {
        deselectAllBtn.addEventListener('click', ()   => {
            cart.forEach(item => item.isChecked = false); // Set semua item ke checked: false
            saveCart(); // Simpan dan render ulang
        });
    }
});

// Expose global (jika butuh dipanggil dari halaman lain)
window.addToCart = addToCart;
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.clearCart = clearCart;
window.renderCart = renderCart;