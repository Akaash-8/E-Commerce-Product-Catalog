// Mock Product Data
const products = [
    { id: 1, name: "Noise Cancelling Headphones", price: 299.99, category: "Audio", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80" },
    { id: 2, name: "Smart Fitness Watch", price: 199.50, category: "Wearables", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80" },
    { id: 3, name: "Wireless Earbuds Pro", price: 149.00, category: "Audio", img: "https://images.unsplash.com/photo-1590658268037-6f1115ea90fb?auto=format&fit=crop&w=600&q=80" },
    { id: 4, name: "Minimalist Leather Wallet", price: 45.00, category: "Accessories", img: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80" },
    { id: 5, name: "Ergonomic Desk Mouse", price: 89.99, category: "Accessories", img: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80" },
    { id: 6, name: "Health Tracking Ring", price: 249.00, category: "Wearables", img: "https://images.unsplash.com/photo-1625121332243-7f2122b51cc6?auto=format&fit=crop&w=600&q=80" }
];

// DOM Elements
const productGrid = document.getElementById('product-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const currentCategoryText = document.getElementById('current-category');
const productCountText = document.getElementById('product-count');
const cartCount = document.getElementById('cart-count');
const toast = document.getElementById('toast');

let cartItems = 0;

// Function to render products to the DOM
function renderProducts(productsToRender) {
    productGrid.innerHTML = ''; // Clear grid

    if (productsToRender.length === 0) {
        productGrid.innerHTML = '<p class="text-muted">No products found.</p>';
        return;
    }

    productsToRender.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.img}" alt="${product.name}" class="product-img" loading="lazy">
            <span class="product-category">${product.category}</span>
            <h3 class="product-title">${product.name}</h3>
            <div class="product-footer">
                <span class="product-price">$${product.price.toFixed(2)}</span>
                <button class="add-btn" onclick="addToCart()">Add to Cart</button>
            </div>
        `;
        productGrid.appendChild(card);
    });

    productCountText.textContent = `Showing ${productsToRender.length} product(s)`;
}

// Function to handle filtering
function filterProducts(e) {
    const category = e.target.getAttribute('data-category');
    
    // Update active button styling
    filterBtns.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');

    // Update Category Title
    currentCategoryText.textContent = category === 'All' ? 'All Products' : category;

    // Filter array
    const filtered = category === 'All' 
        ? products 
        : products.filter(product => product.category === category);
    
    renderProducts(filtered);
}

// Function to handle Add to Cart interaction
window.addToCart = function() {
    cartItems++;
    
    // Animate cart counter slightly
    cartCount.textContent = cartItems;
    cartCount.style.transform = 'scale(1.3)';
    setTimeout(() => {
        cartCount.style.transform = 'scale(1)';
    }, 200);

    // Show Toast Notification
    toast.classList.add('show');
    
    // Hide toast after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Event Listeners
filterBtns.forEach(btn => {
    btn.addEventListener('click', filterProducts);
});

// Initial Render
renderProducts(products);