// product.js
let products = [];
let displayedProducts = []; // To keep track of currently displayed products for filtering/sorting
const productsPerPage = 8; // Number of products to show initially and on load more
let currentPage = 1;

async function fetchProducts() {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        products = await response.json();
        displayedProducts = [...products]; // Initialize displayedProducts with all products
        return products;
    } catch (error) {
        console.error('Error fetching products:', error);
        return [];
    }
}

function renderProducts(containerId, productsToRender, append = false) {
    const productContainer = document.getElementById(containerId);
    if (productContainer) {
        if (!append) {
            productContainer.innerHTML = ''; // Clear existing products if not appending
        }

        const startIndex = (currentPage - 1) * productsPerPage;
        const endIndex = startIndex + productsPerPage;
        const productsToDisplay = productsToRender.slice(startIndex, endIndex);

        productsToDisplay.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card bg-white p-4 rounded-lg shadow hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1';
            card.innerHTML = `
                <a href="product-detail.html?id=${product.id}" class="block">
                    <img src="${product.image}" alt="${product.title}" class="w-full h-48 object-contain mb-4 mx-auto block">
                    <p class="font-semibold text-lg text-gray-800 mb-2">${product.title.slice(0, 25)}${product.title.length > 25 ? '...' : ''}</p>
                </a>
                <p class="text-gray-600 text-xl font-bold mb-4">Rp ${product.price.toLocaleString('id-ID')}.00</p>
                <div class="flex flex-col space-y-2">
                    <button onclick="addToCart(${product.id}, '${product.title.replace(/'/g, "\\'")}', ${product.price}, '${product.image}')" class="w-full bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600 hover:scale-105 transition-all shadow-md font-semibold">
                        Tambah ke Keranjang
                    </button>
                    <button onclick="buyNow(${product.id}, '${product.title.replace(/'/g, "\\'")}', ${product.price}, '${product.image}')" class="w-full bg-green-500 text-white px-4 py-2 rounded-xl hover:bg-green-600 hover:scale-105 transition-all shadow-md font-semibold">
                        Beli Sekarang
                    </button>
                </div>
            `;
            productContainer.appendChild(card);
        });

        // Show/hide load more button
        const loadMoreBtn = document.getElementById('load-more-btn');
        if (loadMoreBtn) {
            if (endIndex < productsToRender.length) {
                loadMoreBtn.classList.remove('hidden');
            } else {
                loadMoreBtn.classList.add('hidden');
            }
        }
    }
}

function filterProducts(category) {
    // Reset page to 1 when applying new filter
    currentPage = 1;

    // Remove active-filter from all category buttons
    document.querySelectorAll('aside button').forEach(btn => {
        btn.classList.remove('active-filter', 'font-bold');
    });

    // Add active-filter to the clicked button
    event.target.classList.add('active-filter', 'font-bold');


    if (category === 'all') {
        displayedProducts = [...products];
    } else {
        displayedProducts = products.filter(p => p.category === category);
    }
    applyAllFiltersAndSort();
}

function sortProducts(order) {
    currentPage = 1; // Reset page on sort
    if (order === 'asc') {
        displayedProducts.sort((a, b) => a.price - b.price);
    } else if (order === 'desc') {
        displayedProducts.sort((a, b) => b.price - a.price);
    }
    applyAllFiltersAndSort();
}

function filterByRating() {
    currentPage = 1; // Reset page on rating filter
    let tempProducts = [...products]; // Start with all products
    const checkedRatings = Array.from(document.querySelectorAll('input[name="rating-filter"]:checked'))
                                .map(checkbox => parseInt(checkbox.value));

    if (checkedRatings.length > 0) {
        tempProducts = tempProducts.filter(p => {
            // Check if product's rating.rate is greater than or equal to any of the checked ratings
            return checkedRatings.some(minRating => p.rating && p.rating.rate >= minRating);
        });
    }

    // Now, re-apply the current category filter to this tempProducts
    const currentCategoryButton = document.querySelector('aside button.active-filter');
    const currentCategory = currentCategoryButton ? currentCategoryButton.getAttribute('onclick').match(/'([^']+)'/)[1] : 'all';

    if (currentCategory !== 'all') {
        tempProducts = tempProducts.filter(p => p.category === currentCategory);
    }

    displayedProducts = tempProducts;
    applyAllFiltersAndSort();
}


function applyAllFiltersAndSort() {
    // This function will re-render products based on the current `displayedProducts` array
    // It's called after any filter or sort action to ensure consistent display.
    renderProducts('all-products', displayedProducts);
}

function loadMoreProducts() {
    currentPage++;
    renderProducts('all-products', displayedProducts, true); // Append products
}


// Modified buyNow function
function buyNow(id, title, price, image) {
    // Clear current cart and add only this item
    localStorage.removeItem('cart');
    const item = { id, title, price, image, quantity: 1 };
    localStorage.setItem('cart', JSON.stringify([item]));
    updateCartCount(); // Update cart count in UI
    window.location.href = 'checkout.html'; // Redirect to checkout page
}


// Initialize products on page load for relevant pages
document.addEventListener('DOMContentLoaded', async () => {
    await fetchProducts(); // Wait for products to be fetched
    if (document.getElementById('featured-products')) {
        renderProducts('featured-products', products.slice(0, 4));
    }
    if (document.getElementById('all-products')) {
        // Initial render of products for the homepage with pagination
        renderProducts('all-products', displayedProducts);

        const loadMoreBtn = document.getElementById('load-more-btn');
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', loadMoreProducts);
        }

        // Set initial active filter state
        const allProductsButton = document.querySelector('aside button[onclick="filterProducts(\'all\')"]');
        if (allProductsButton) {
            allProductsButton.classList.add('active-filter', 'font-bold');
        }
    }
});