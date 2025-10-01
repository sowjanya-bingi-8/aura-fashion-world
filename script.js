// AURA Product Database
const allProducts = {
    "001": { name: "The Tokyo Drift Tee", price: 1299, image: "https://i.pinimg.com/1200x/2f/ac/81/2fac8125d34de95d53de3bbf6290d38a.jpg", description: "Premium oversized tee with a vintage racing graphic, perfect for that streetwear look." },
    "005": { name: "Cyber-Punk Graphic Tee", price: 1499, image: "https://i.pinimg.com/1200x/c6/1e/24/c61e240193fd1ca10cb93bcf7753de56.jpg", description: "Channel your inner netrunner with this oversized graphic tee. Perfect for a dystopian future." },
    "006": { name: "Angelcore Baby Tee", price: 999, image: "https://i.pinimg.com/1200x/ac/3e/ec/ac3eec06b907e04281c89890736840cc.jpg", description: "A cute, fitted baby tee with a delicate angel graphic. Pure Y2K vibes." },
    "007": { name: "Vintage Dragon Tee", price: 1399, image: "https://i.pinimg.com/1200x/8b/22/9e/8b229ea6213f15a6f36fd1fb8d2a948b.jpg", description: "Washed-out black tee with a vintage-style dragon graphic on the front and back." },
    "011": { name: "Oni Mask Graphic Tee", price: 1399, image: "https://i.pinimg.com/1200x/3d/23/c1/3d23c1fb99bc591d7bae94d5688e5f26.jpg", description: "A Japanese-inspired design with a striking Oni mask. Perfect for anime fans." },
    "012": { name: "Varsity Block Oversized Tee", price: 999, image: "https://i.pinimg.com/736x/2b/51/0e/2b510ecc43037542c9df4f8fef07119f.jpg", description: "Get that collegiate look with this oversized tee featuring bold varsity lettering." },
    "013": { name: "Abstract Line Art Tee", price: 899, image: "https://i.pinimg.com/1200x/df/58/a5/df58a57a1e2ab330a98d337d3e4162c6.jpg", description: "For the minimalist art lover. A simple, elegant line art design on a soft cotton tee." },
    "014": { name: "Good Vibes Pastel Tee", price: 1000, image: "https://i.pinimg.com/1200x/e4/d8/20/e4d82045bba0981dc3ba94ff7de8fb1a.jpg", description: "Spread positivity with this comfortable tee in a soft pastel color." },
    "015": { name: "Essential Oversized Tee", price: 999, image: "https://i.pinimg.com/1200x/2d/04/7c/2d047cd7fd67da203ebe7b52aab15ba8.jpg", description: "The perfect foundation for any outfit. A high-quality, heavyweight oversized tee." },
    "016": { name: "Acid Wash Skull Tee", price: 1399, image: "https://i.pinimg.com/736x/e1/8d/b6/e18db68d91bebf21e70d69202669f370.jpg", description: "Heavy metal vibes with this acid-washed, oversized tee featuring a skull graphic." },
    "017": { name: "Mumbai Serenity Tee", price: 1100, image: "https://i.pinimg.com/1200x/52/5b/18/525b1845210ae277ddc7fa95f0c03593.jpg", description: "Minimalist design with 'Mumbai' embroidered on the chest. Clean and classy." },
    "018": { name: "Y2K Butterfly Crop Tee", price: 1000, image: "https://i.pinimg.com/736x/92/59/8d/92598dc7cd8528e73e1cb92a170aa271.jpg", description: "A classic 2000s look. This cropped tee features a sparkly butterfly print." }
};


document.addEventListener('DOMContentLoaded', () => {
    // --- General Site Functionality (Fade-in on scroll) ---
    const sections = document.querySelectorAll('section');
    if (sections.length) {
        const options = { threshold: 0.1, rootMargin: "0px" };
        const observer = new IntersectionObserver(function(entries, observer) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, options);
        sections.forEach(section => {
            section.classList.add('fade-in-section');
            observer.observe(section);
        });
    }

    // --- Shopping Cart Functionality ---
    let cart = JSON.parse(localStorage.getItem('auraCart')) || [];

    function addToCart(product) {
        const existingProductIndex = cart.findIndex(item => item.id === product.id);
        if (existingProductIndex > -1) {
            cart[existingProductIndex].quantity += 1;
        } else {
            product.quantity = 1;
            cart.push(product);
        }
        saveCart();
        alert(`${product.name} has been added to your cart!`);
    }

    function saveCart() {
        localStorage.setItem('auraCart', JSON.stringify(cart));
    }

    // --- Event Listeners for Add to Cart Buttons ---
    
    // For "Quick Add" buttons on homepage
    document.querySelectorAll('.btn-secondary').forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const productCard = e.target.closest('.product-card');
            const product = {
                id: productCard.dataset.productId,
                name: productCard.querySelector('h3').textContent,
                price: parseFloat(productCard.querySelector('p').textContent.replace('₹', '').replace(',', '')),
                image: productCard.querySelector('img').src,
            };
            addToCart(product);
        });
    });

    // For "Add to Cart" buttons on product listing pages
    document.querySelectorAll('.btn-add-to-cart-listing').forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const productCard = e.target.closest('.product-card');
            const product = {
                id: productCard.dataset.productId,
                name: productCard.dataset.productName,
                price: parseFloat(productCard.dataset.productPrice),
                image: productCard.dataset.productImage,
            };
            addToCart(product);
        });
    });

    // For "Add to Cart" button on the product detail page
    const detailAddToCartButton = document.querySelector('#product-detail-container .btn-add-to-cart');
    if (detailAddToCartButton) {
        detailAddToCartButton.addEventListener('click', () => {
            const productContainer = document.getElementById('product-detail-container');
            const product = {
                id: productContainer.dataset.productId,
                name: productContainer.dataset.productName,
                price: parseFloat(productContainer.dataset.productPrice),
                image: productContainer.dataset.productImage,
            };
            addToCart(product);
        });
    }


    // --- Cart Page Specific Logic ---
    if (window.location.pathname.endsWith('cart.html')) {
        const cartItemsContainer = document.getElementById('cart-items-container');
        const subtotalElement = document.getElementById('subtotal-price');

        function renderCartItems() {
            cartItemsContainer.innerHTML = '';
            if (cart.length === 0) {
                cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is feeling a little empty...</p>';
                updateSubtotal();
                return;
            }

            cart.forEach((item, index) => {
                const cartItemElement = document.createElement('div');
                cartItemElement.classList.add('cart-item');
                cartItemElement.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-details">
                        <h3 class="cart-item-title">${item.name}</h3>
                        <p class="cart-item-price">₹${item.price.toLocaleString()}</p>
                        <div class="cart-item-quantity">
                            <button class="quantity-change" data-index="${index}" data-change="-1">-</button>
                            <span>${item.quantity}</span>
                            <button class="quantity-change" data-index="${index}" data-change="1">+</button>
                        </div>
                    </div>
                    <button class="cart-item-remove" data-index="${index}">Remove</button>
                `;
                cartItemsContainer.appendChild(cartItemElement);
            });
            updateSubtotal();
            addCartEventListeners();
        }

        function updateSubtotal() {
            const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
            subtotalElement.textContent = `₹${subtotal.toLocaleString()}`;
        }

        function addCartEventListeners() {
            document.querySelectorAll('.cart-item-remove').forEach(button => {
                button.addEventListener('click', e => {
                    const index = parseInt(e.target.dataset.index);
                    cart.splice(index, 1);
                    saveCart();
                    renderCartItems();
                });
            });

            document.querySelectorAll('.quantity-change').forEach(button => {
                button.addEventListener('click', e => {
                    const index = parseInt(e.target.dataset.index);
                    const change = parseInt(e.target.dataset.change);
                    cart[index].quantity += change;
                    if (cart[index].quantity <= 0) {
                        cart.splice(index, 1);
                    }
                    saveCart();
                    renderCartItems();
                });
            });
        }
        
        renderCartItems();
    }


    // --- Dynamic Product Detail Page Logic ---
    if (window.location.pathname.endsWith('product-detail.html')) {
        const urlParams = new URLSearchParams(window.location.search);
        const productId = urlParams.get('id');
        const productData = allProducts[productId];

        const productContainer = document.getElementById('product-detail-container');
        const productImage = document.getElementById('product-image');
        const productName = document.getElementById('product-name');
        const productPrice = document.getElementById('product-price');
        const productDescription = document.getElementById('product-description');

        if (productData && productContainer) {
            productContainer.dataset.productId = productId;
            productContainer.dataset.productName = productData.name;
            productContainer.dataset.productPrice = productData.price;
            productContainer.dataset.productImage = productData.image;

            document.title = `${productData.name} - AURA`;
            productImage.src = productData.image;
            productImage.alt = productData.name;
            productName.textContent = productData.name;
            productPrice.textContent = `₹${productData.price.toLocaleString()}`;
            productDescription.textContent = productData.description;
        } else if (productName) {
            productName.textContent = "Oops! Product not found.";
            productDescription.textContent = "Please check the URL or go back to the products page.";
        }
    }
    // --- DYNAMIC SEARCH PAGE LOGIC ---
if (window.location.pathname.endsWith('search.html')) {
    const searchInput = document.getElementById('search-input');
    const searchButton = document.getElementById('search-button');
    const resultsContainer = document.getElementById('search-results-container');

    function displayResults(results) {
        resultsContainer.innerHTML = ''; // Clear previous results

        if (results.length === 0) {
            resultsContainer.innerHTML = '<p class="no-results">No vibes found. Try searching for something else!</p>';
            return;
        }

        results.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            // Set all necessary data attributes
            productCard.dataset.productId = product.id;
            productCard.dataset.productName = product.name;
            productCard.dataset.productPrice = product.price;
            productCard.dataset.productImage = product.image;

            productCard.innerHTML = `
                <a href="product-detail.html?id=${product.id}" class="product-image-link">
                    <div class="product-image"><img src="${product.image}" alt="${product.name}"></div>
                </a>
                <div class="product-info"><h3>${product.name}</h3><p>₹${product.price.toLocaleString()}</p></div>
                <button class="btn-primary btn-add-to-cart-listing">Add to Cart</button>
            `;
            resultsContainer.appendChild(productCard);
        });
        
        // Re-add event listeners for the newly created "Add to Cart" buttons
        document.querySelectorAll('.btn-add-to-cart-listing').forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const productCard = e.target.closest('.product-card');
                const product = {
                    id: productCard.dataset.productId,
                    name: productCard.dataset.productName,
                    price: parseFloat(productCard.dataset.productPrice),
                    image: productCard.dataset.productImage,
                };
                addToCart(product); // This function is already defined in your script
            });
        });
    }

    function performSearch() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        if (searchTerm.length === 0) {
            resultsContainer.innerHTML = '<p class="no-results">Type something in the search bar to find your vibe.</p>';
            return;
        }

        // Convert the allProducts object into an array to filter it
        const productArray = Object.keys(allProducts).map(key => ({
            id: key,
            ...allProducts[key]
        }));
        
        const filteredResults = productArray.filter(product => 
            product.name.toLowerCase().includes(searchTerm)
        );

        displayResults(filteredResults);
    }

    searchButton.addEventListener('click', performSearch);
    searchInput.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            performSearch();
        }
    });
}
// For "Add to Cart" buttons on the New Arrivals page
document.querySelectorAll('.btn-add-to-cart-new').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const productCard = e.target.closest('.arrival-item');
        const product = {
            id: productCard.dataset.productId,
            name: productCard.dataset.productName,
            price: parseFloat(productCard.dataset.productPrice),
            image: productCard.dataset.productImage,
        };
        // We reuse the same addToCart function from before!
        addToCart(product);
    });
});
// --- DYNAMIC CHECKOUT PAGE LOGIC ---
if (window.location.pathname.endsWith('checkout.html')) {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    
    // Update the order summary
    document.getElementById('summary-subtotal').textContent = `₹${subtotal.toLocaleString()}`;
    document.getElementById('summary-total').textContent = `₹${subtotal.toLocaleString()}`;

    // Handle form submission
    const checkoutForm = document.getElementById('checkout-form');
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent the form from actually submitting
        
        // Clear the cart
        localStorage.removeItem('auraCart');
        
        // Redirect to the new success page
        window.location.href = 'order-success.html'; // <<< THIS LINE IS KEY
    });
}
// --- DYNAMIC ACCOUNT PAGE LOGIC ---
if (window.location.pathname.endsWith('account.html')) {
    const loginView = document.getElementById('login-view');
    const accountDetailsView = document.getElementById('account-details-view');
    const loginForm = document.getElementById('login-form');
    const loginEmailInput = document.getElementById('login-email');
    const userEmailDisplay = document.getElementById('user-email-display');
    const logoutButton = document.getElementById('logout-button');

    // Function to show the account details
    function showAccountView(email) {
        loginView.style.display = 'none';
        accountDetailsView.style.display = 'block';
        userEmailDisplay.textContent = email;
    }

    // Function to show the login form
    function showLoginView() {
        accountDetailsView.style.display = 'none';
        loginView.style.display = 'block';
        localStorage.removeItem('loggedInUser'); // Clear user from memory
    }

    // Check if a user is already "logged in" when the page loads
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser) {
        showAccountView(loggedInUser);
    }

    // Handle the login form submission
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = loginEmailInput.value;
        localStorage.setItem('loggedInUser', email); // "Log in" the user
        showAccountView(email);
    });

    // Handle the logout button click
    logoutButton.addEventListener('click', () => {
        showLoginView();
    });
}
});