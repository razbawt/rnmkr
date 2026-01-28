// RNMKR - Luxury Apparel JavaScript

class RNMKRSite {
    constructor() {
        this.cart = JSON.parse(localStorage.getItem('rnmkr-cart')) || [];
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateCartCount();
        this.setupScrollEffects();
        this.setupAnimations();
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', this.handleNavClick.bind(this));
        });

        // Cart
        document.querySelector('.cart-btn').addEventListener('click', this.toggleCart.bind(this));

        // Search
        document.querySelector('.search-btn').addEventListener('click', this.toggleSearch.bind(this));

        // Hero CTA
        document.querySelector('.hero .btn-primary').addEventListener('click', this.scrollToCollection.bind(this));

        // Quick view buttons
        document.querySelectorAll('.quick-view').forEach(btn => {
            btn.addEventListener('click', this.handleQuickView.bind(this));
        });

        // Newsletter
        document.querySelector('.newsletter-form').addEventListener('submit', this.handleNewsletter.bind(this));

        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', this.handleAnchorClick.bind(this));
        });

        // Window scroll
        window.addEventListener('scroll', this.handleScroll.bind(this));

        // Window resize
        window.addEventListener('resize', this.handleResize.bind(this));
    }

    handleNavClick(e) {
        const href = e.target.getAttribute('href');
        if (href && href.startsWith('#')) {
            e.preventDefault();
            this.smoothScrollTo(href);
        }
    }

    handleAnchorClick(e) {
        e.preventDefault();
        const target = e.target.getAttribute('href');
        this.smoothScrollTo(target);
    }

    smoothScrollTo(target) {
        const element = document.querySelector(target);
        if (element) {
            const offsetTop = element.offsetTop - 100; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }

    scrollToCollection() {
        this.smoothScrollTo('#collections');
    }

    toggleCart() {
        // Create cart overlay if it doesn't exist
        let cartOverlay = document.querySelector('.cart-overlay');
        
        if (!cartOverlay) {
            cartOverlay = this.createCartOverlay();
            document.body.appendChild(cartOverlay);
        }

        cartOverlay.classList.toggle('active');
        document.body.classList.toggle('cart-open');
    }

    createCartOverlay() {
        const overlay = document.createElement('div');
        overlay.className = 'cart-overlay';
        
        overlay.innerHTML = `
            <div class="cart-panel">
                <div class="cart-header">
                    <h3>Shopping Cart</h3>
                    <button class="cart-close">&times;</button>
                </div>
                <div class="cart-content">
                    ${this.cart.length === 0 ? 
                        '<p class="cart-empty">Your cart is empty</p>' : 
                        this.renderCartItems()
                    }
                </div>
                <div class="cart-footer">
                    <div class="cart-total">
                        <span>Total: $${this.getCartTotal()}</span>
                    </div>
                    <button class="btn-primary cart-checkout">Checkout</button>
                </div>
            </div>
        `;

        // Add event listeners for cart
        overlay.querySelector('.cart-close').addEventListener('click', () => {
            overlay.classList.remove('active');
            document.body.classList.remove('cart-open');
        });

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
                document.body.classList.remove('cart-open');
            }
        });

        return overlay;
    }

    renderCartItems() {
        return this.cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.material}</p>
                    <span>$${item.price}</span>
                </div>
                <div class="cart-item-actions">
                    <button onclick="rnmkr.removeFromCart('${item.id}')">Remove</button>
                </div>
            </div>
        `).join('');
    }

    getCartTotal() {
        return this.cart.reduce((total, item) => total + parseInt(item.price.replace('$', '').replace(',', '')), 0).toLocaleString();
    }

    updateCartCount() {
        const cartCount = document.querySelector('.cart-count');
        cartCount.textContent = this.cart.length;
    }

    toggleSearch() {
        // Create search overlay
        let searchOverlay = document.querySelector('.search-overlay');
        
        if (!searchOverlay) {
            searchOverlay = this.createSearchOverlay();
            document.body.appendChild(searchOverlay);
        }

        searchOverlay.classList.toggle('active');
        
        if (searchOverlay.classList.contains('active')) {
            searchOverlay.querySelector('.search-input').focus();
        }
    }

    createSearchOverlay() {
        const overlay = document.createElement('div');
        overlay.className = 'search-overlay';
        
        overlay.innerHTML = `
            <div class="search-container">
                <button class="search-close">&times;</button>
                <div class="search-form">
                    <input type="text" class="search-input" placeholder="Search collections, materials, philosophy...">
                    <button class="search-submit">Search</button>
                </div>
                <div class="search-suggestions">
                    <div class="search-category">
                        <h4>Popular Searches</h4>
                        <ul>
                            <li><a href="#collections">Alchemy Collection</a></li>
                            <li><a href="#philosophy">Japanese Selvedge</a></li>
                            <li><a href="#philosophy">Mongolian Cashmere</a></li>
                            <li><a href="#philosophy">Italian Wool</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        `;

        // Add event listeners
        overlay.querySelector('.search-close').addEventListener('click', () => {
            overlay.classList.remove('active');
        });

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
            }
        });

        overlay.querySelector('.search-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.performSearch(e.target.value);
            }
        });

        return overlay;
    }

    performSearch(query) {
        // Simple search simulation
        const searchResults = [
            { name: 'The Alchemy Collection', url: '#collections' },
            { name: 'Japanese Selvedge Materials', url: '#philosophy' },
            { name: 'Mongolian Cashmere', url: '#philosophy' },
            { name: 'Our Philosophy', url: '#philosophy' }
        ].filter(item => 
            item.name.toLowerCase().includes(query.toLowerCase())
        );

        if (searchResults.length > 0) {
            this.smoothScrollTo(searchResults[0].url);
            document.querySelector('.search-overlay').classList.remove('active');
        }
    }

    handleQuickView(e) {
        const productCard = e.target.closest('.product-card');
        const productName = productCard.querySelector('.product-name').textContent;
        const productMaterial = productCard.querySelector('.product-material').textContent;
        const productPrice = productCard.querySelector('.product-price').textContent;

        // Create quick view modal
        const modal = this.createQuickViewModal({
            name: productName,
            material: productMaterial,
            price: productPrice,
            id: this.generateId()
        });

        document.body.appendChild(modal);
        modal.classList.add('active');
    }

    createQuickViewModal(product) {
        const modal = document.createElement('div');
        modal.className = 'quick-view-modal';
        
        modal.innerHTML = `
            <div class="modal-content">
                <button class="modal-close">&times;</button>
                <div class="product-details">
                    <div class="product-image">
                        <div class="image-placeholder">
                            <div class="placeholder-text">High-Resolution<br>Product Image</div>
                        </div>
                    </div>
                    <div class="product-info">
                        <h2>${product.name}</h2>
                        <p class="product-material">${product.material}</p>
                        <div class="product-price">${product.price}</div>
                        
                        <div class="product-description">
                            <p>Meticulously crafted using traditional techniques and premium materials. 
                            Each piece is individually numbered and comes with a certificate of authenticity.</p>
                        </div>
                        
                        <div class="product-sizes">
                            <h4>Size</h4>
                            <div class="size-options">
                                <button class="size-option">S</button>
                                <button class="size-option">M</button>
                                <button class="size-option">L</button>
                                <button class="size-option">XL</button>
                            </div>
                        </div>
                        
                        <button class="btn-primary add-to-cart" onclick="rnmkr.addToCart('${product.id}', '${product.name}', '${product.material}', '${product.price}')">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;

        // Add event listeners
        modal.querySelector('.modal-close').addEventListener('click', () => {
            modal.remove();
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });

        // Size selection
        modal.querySelectorAll('.size-option').forEach(btn => {
            btn.addEventListener('click', (e) => {
                modal.querySelectorAll('.size-option').forEach(b => b.classList.remove('selected'));
                e.target.classList.add('selected');
            });
        });

        return modal;
    }

    addToCart(id, name, material, price) {
        const item = { id, name, material, price };
        this.cart.push(item);
        localStorage.setItem('rnmkr-cart', JSON.stringify(this.cart));
        this.updateCartCount();
        
        // Close modal
        document.querySelector('.quick-view-modal').remove();
        
        // Show confirmation
        this.showNotification(`${name} added to cart`);
    }

    removeFromCart(id) {
        this.cart = this.cart.filter(item => item.id !== id);
        localStorage.setItem('rnmkr-cart', JSON.stringify(this.cart));
        this.updateCartCount();
        
        // Refresh cart display
        const cartOverlay = document.querySelector('.cart-overlay');
        if (cartOverlay) {
            cartOverlay.remove();
        }
    }

    handleNewsletter(e) {
        e.preventDefault();
        const email = e.target.querySelector('.newsletter-input').value;
        
        if (this.isValidEmail(email)) {
            // Simulate API call
            setTimeout(() => {
                this.showNotification('Welcome to the inner circle!');
                e.target.reset();
            }, 500);
        } else {
            this.showNotification('Please enter a valid email address', 'error');
        }
    }

    isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    setupScrollEffects() {
        // Navbar background on scroll
        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    setupAnimations() {
        // Intersection Observer for fade-in animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe elements for animation
        document.querySelectorAll('.product-card, .material-card, .pillar').forEach(el => {
            observer.observe(el);
        });
    }

    handleScroll() {
        // Add any scroll-based interactions here
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        // Parallax effect for hero (if desired)
        const hero = document.querySelector('.hero');
        if (hero && scrolled < window.innerHeight) {
            hero.style.transform = `translateY(${rate}px)`;
        }
    }

    handleResize() {
        // Handle any responsive adjustments
    }

    generateId() {
        return Math.random().toString(36).substr(2, 9);
    }
}

// Initialize the site
let rnmkr;
document.addEventListener('DOMContentLoaded', () => {
    rnmkr = new RNMKRSite();
});

// Add CSS for dynamic elements
const dynamicStyles = `
    <style>
    /* Cart Overlay */
    .cart-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        z-index: 2000;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
    }

    .cart-overlay.active {
        opacity: 1;
        visibility: visible;
    }

    .cart-panel {
        position: absolute;
        right: 0;
        top: 0;
        bottom: 0;
        width: 400px;
        background: white;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        display: flex;
        flex-direction: column;
    }

    .cart-overlay.active .cart-panel {
        transform: translateX(0);
    }

    .cart-header {
        padding: 2rem;
        border-bottom: 1px solid #eee;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .cart-close {
        background: none;
        border: none;
        font-size: 2rem;
        cursor: pointer;
        color: #999;
    }

    .cart-content {
        flex: 1;
        padding: 2rem;
        overflow-y: auto;
    }

    .cart-empty {
        text-align: center;
        color: #999;
        font-style: italic;
    }

    .cart-footer {
        padding: 2rem;
        border-top: 1px solid #eee;
    }

    .cart-total {
        margin-bottom: 1rem;
        font-size: 1.25rem;
        font-weight: 600;
        text-align: center;
    }

    /* Search Overlay */
    .search-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.95);
        z-index: 2000;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
    }

    .search-overlay.active {
        opacity: 1;
        visibility: visible;
    }

    .search-container {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 90%;
        max-width: 600px;
        color: white;
    }

    .search-close {
        position: absolute;
        top: -50px;
        right: 0;
        background: none;
        border: none;
        color: white;
        font-size: 2rem;
        cursor: pointer;
    }

    .search-form {
        display: flex;
        gap: 1rem;
        margin-bottom: 2rem;
    }

    .search-input {
        flex: 1;
        padding: 1rem;
        background: rgba(255, 255, 255, 0.1);
        border: 2px solid rgba(255, 255, 255, 0.2);
        color: white;
        font-size: 1.25rem;
        border-radius: 2px;
    }

    .search-input::placeholder {
        color: rgba(255, 255, 255, 0.5);
    }

    .search-submit {
        padding: 1rem 2rem;
        background: white;
        color: black;
        border: none;
        border-radius: 2px;
        cursor: pointer;
    }

    .search-suggestions ul {
        list-style: none;
    }

    .search-suggestions a {
        color: rgba(255, 255, 255, 0.7);
        text-decoration: none;
        display: block;
        padding: 0.5rem 0;
        transition: color 0.3s ease;
    }

    .search-suggestions a:hover {
        color: white;
    }

    /* Quick View Modal */
    .quick-view-modal {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        z-index: 2000;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
    }

    .quick-view-modal.active {
        opacity: 1;
        visibility: visible;
    }

    .modal-content {
        background: white;
        max-width: 900px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
        position: relative;
        border-radius: 2px;
    }

    .modal-close {
        position: absolute;
        top: 1rem;
        right: 1rem;
        background: none;
        border: none;
        font-size: 2rem;
        cursor: pointer;
        z-index: 1;
        color: #999;
    }

    .product-details {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 3rem;
        padding: 3rem;
    }

    .product-details .image-placeholder {
        aspect-ratio: 4/5;
        font-size: 1rem;
    }

    .size-options {
        display: flex;
        gap: 0.5rem;
        margin-bottom: 2rem;
    }

    .size-option {
        padding: 0.75rem 1rem;
        border: 2px solid #ddd;
        background: none;
        cursor: pointer;
        transition: all 0.3s ease;
    }

    .size-option:hover,
    .size-option.selected {
        border-color: black;
        background: black;
        color: white;
    }

    /* Notifications */
    .notification {
        position: fixed;
        top: 100px;
        right: 2rem;
        background: black;
        color: white;
        padding: 1rem 2rem;
        border-radius: 2px;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        z-index: 3000;
    }

    .notification.show {
        transform: translateX(0);
    }

    .notification.error {
        background: #e74c3c;
    }

    /* Animations */
    .product-card,
    .material-card,
    .pillar {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }

    .animate-in {
        opacity: 1;
        transform: translateY(0);
    }

    /* Navbar scroll effect */
    .navbar.scrolled {
        background: rgba(255, 255, 255, 0.98);
        backdrop-filter: blur(20px);
        box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
    }

    @media (max-width: 768px) {
        .cart-panel {
            width: 100%;
        }
        
        .product-details {
            grid-template-columns: 1fr;
            gap: 2rem;
            padding: 2rem;
        }
    }
    </style>
`;

document.head.insertAdjacentHTML('beforeend', dynamicStyles);