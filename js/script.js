const productsData = [
    {
    id: 1,
    title: "Golden Watch",
    title3: "480",
    imageURL: "img/1.jpeg",
    category: "Watches" 
    },
    {
     id: 2,
    title: "Silver whatch",
    title3:"400",
    imageURL:"img/2.jpeg",
    category: "Watches"
},
    {
    id: 3,
    title: "Black watch",
    title3: "380",
    imageURL: "img/3.jpeg",
    category: "Watches"
},
    {
    id: 4,
    title: "men's glasses",
    title3: "250",
    imageURL: "img/4.jpeg",
    category: "Glasses"
},
    {
    id: 5,
    title: "women's glasses",
    title3: "200",
    imageURL: "img/5.jpeg",
    category: "Glasses"
},
    {
    id: 6, 
    title: "golden necklace", 
    title3: "180", 
    imageURL: "img/6.jpeg", 
    category: "Necklaces" 
},
    { 
    id: 7, 
    title: "silver ring", 
    title3: "130", 
    imageURL: "img/7.jpeg", 
    category: "Rings" 
},
    { 
    id: 8, 
    title: "silver ring", 
    title3: "150", 
    imageURL: "img/8.jpeg", 
    category: "Rings" 
},
    {
    id: 9,
    title: "silver bracelet", 
    title3: "150", 
    imageURL: "img/9.jpeg", 
    category: "Bracelets" 
},
    { 
    id: 10, 
    title: "golden braclet", 
    title3: "140", 
    imageURL: "img/10.jpeg", 
    category: "Braclets" 
},
    { 
    id: 11, 
    title: "Silver braclet", 
    title3: "150", 
    imageURL: "img/11.jpeg", 
    category: "Braclets" 
},
    { 
    id: 12, 
    title: "black bag", 
    title3: "260", 
    imageURL: "img/12.jpeg", 
    category: "Bags" 
},
    { 
    id: 13, 
    title: "black bag", 
    title3: "230", 
    imageURL: "img/13.jpeg", 
    category: "Bags" 
},
    { 
    id: 14, 
    title: "black bag", 
    title3: "240", 
    imageURL: "img/14.jpeg", 
    category: "Bags" 
},
    { 
    id: 15, 
    title: "black bag", 
    title3: "270", 
    imageURL: "img/15.jpeg", 
    category: "Bags" 
},
    { 
    id: 16, 
    title: "beige bag", 
    title3: "250", 
    imageURL: "img/16.jpeg", 
    category: "Bags" 
},
    {
    id: 17, 
    title: "beige bag", 
    title3: "210", 
    imageURL: "img/17.jpeg", 
    category: "Bags" 
}
];

//////////////////////////////////////////////////////////////////////////////
function drawItems() {
    const allproducts = document.querySelector(".products-grid");
    if (!allproducts) return;

    const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

    const y = productsData.map((item) => {
        const isInCart = cartItems.some(cartItem => cartItem.id == item.id);
        const buttonText = isInCart ? "Remove from Cart" : "Add to Cart";
        const buttonClass = isInCart ? "btn-danger" : "btn-primary";

        return `
            <div class="col-md-4 col-lg-3 mb-4" 
                data-product-name="${item.title}" 
                data-product-category="${item.category}"
                data-product-id="${item.id}">
                <div class="product-item">
                    <div class="product-img">
                        <img src="${item.imageURL}" alt="${item.title}">
                    </div>
                    <div class="product-info">
                        <h3>${item.title}</h3>
                        <p class="price">Price: ${item.title3} EGP</p>
                        <p class="category">Category: ${item.category}</p>
                        <div class="product-actions">
                            <button class="add-to-cart btn ${buttonClass}"
                                data-product-id="${item.id}"
                                data-product-name="${item.title}"
                                data-product-price="${item.title3}"
                                data-product-image="${item.imageURL}">
                                ${buttonText}
                            </button>
                            <a href="#" class="add-to-favorites" 
                                data-product-id="${item.id}"
                                data-product-name="${item.title}"
                                data-product-price="${item.title3}"
                                data-product-image="${item.imageURL}"><i class="fas fa-heart"></i></a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    allproducts.innerHTML = y;
}

function updateCartCount() {
    const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = cartItems.length;
    }
}

function drawMiniCart() {
    const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    const miniCartContainer = document.getElementById('mini-cart-items');
    
    if (cartItems.length > 0) {
        const itemsHtml = cartItems.map(item => `
            <div class="col-12 mini-cart-item">
                <img src="${item.imageURL}" alt="${item.name}">
                <span>${item.name}</span>
            </div>
        `).join('');
        miniCartContainer.innerHTML = itemsHtml;
    } else {
        miniCartContainer.innerHTML = '<p class="text-center">Your cart is empty.</p>';
    }
}

function addToFavorites(product) {
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const isAlreadyInFavorites = favorites.some(item => item.id == product.id);
    if (!isAlreadyInFavorites) {
        favorites.push(product);
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }
}

function addToCart(product) {
    let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    const existingItem = cartItems.find(item => item.id == product.id);

    if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
        const newProduct = { ...product, quantity: 1 };
        cartItems.push(newProduct);
    }
    
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    updateCartCount();
    drawMiniCart();
}

function removeFromCart(productId) {
    let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    const updatedCartItems = cartItems.filter(item => item.id != productId);
    localStorage.setItem('cartItems', JSON.stringify(updatedCartItems));
    updateCartCount();
    drawMiniCart();
}

///////////////////////////////////////////////////////////////
function checkUserStatus() {
    const username = localStorage.getItem('username');
    const authLinks = document.getElementById('auth-links');
    const userInfo = document.getElementById('user-info');
    const usernameDisplay = document.getElementById('username-display');

    if (username) {
        if (authLinks && userInfo) {
            authLinks.classList.add('d-none');
            userInfo.classList.remove('d-none');
            usernameDisplay.textContent = `Hello, ${username}!`;
        }
    } else {
        if (authLinks && userInfo) {
            authLinks.classList.remove('d-none');
            userInfo.classList.add('d-none');
        }
    }
}

function handleLogout() {
    localStorage.removeItem('username');
    checkUserStatus();
    window.location.href = 'index.html';
}

function redirectToLogin() {
    window.location.href = 'login.html';
}

////////////////////////////////////////////////////////////////////
document.addEventListener('DOMContentLoaded', () => {
    drawItems();
    updateCartCount();
    checkUserStatus();

    const searchButton = document.getElementById('search-button');
    const searchInput = document.getElementById('search-input');
    const searchBy = document.getElementById('search-by');
    const productsGrid = document.querySelector('.products-grid');
    const cartIconLink = document.getElementById('cart-icon-link');
    const miniCartWrapper = document.getElementById('mini-cart-container');
    const logoutLink = document.getElementById('logout-link');

    if (searchButton) {
        searchButton.addEventListener('click', () => {
            const searchTerm = searchInput.value.toLowerCase();
            const searchType = searchBy.value;
            const productCards = document.querySelectorAll('.col-md-4');
            productCards.forEach(card => {
                const productName = card.dataset.productName.toLowerCase();
                const productCategory = card.dataset.productCategory.toLowerCase();
                let matches = false;
                if (searchType === 'name' && productName.includes(searchTerm)) {
                    matches = true;
                } else if (searchType === 'category' && productCategory.includes(searchTerm)) {
                    matches = true;
                }
                if (matches || searchTerm === '') {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    if (productsGrid) {
        productsGrid.addEventListener('click', (e) => {
            const addToFavBtn = e.target.closest('.add-to-favorites');
            const addToCartBtn = e.target.closest('.add-to-cart');
            const username = localStorage.getItem('username');

            if (!username) {
                redirectToLogin();
                return;
            }

            if (addToFavBtn) {
                e.preventDefault(); 
                const product = {
                    id: addToFavBtn.dataset.productId,
                    name: addToFavBtn.dataset.productName,
                    price: addToFavBtn.dataset.productPrice,
                    imageURL: addToFavBtn.dataset.productImage,
                };
                addToFavorites(product);
            }
            if (addToCartBtn) {
                const productId = addToCartBtn.dataset.productId;
                const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
                const isInCart = cartItems.some(item => item.id == productId);

                if (isInCart) {
                    removeFromCart(productId);
                    addToCartBtn.textContent = "Add to Cart";
                    addToCartBtn.classList.remove("btn-danger");
                    addToCartBtn.classList.add("btn-primary");
                } else {
                    const product = {
                        id: productId,
                        name: addToCartBtn.dataset.productName,
                        price: addToCartBtn.dataset.productPrice,
                        imageURL: addToCartBtn.dataset.productImage,
                    };
                    addToCart(product);
                    addToCartBtn.textContent = "Remove from Cart";
                    addToCartBtn.classList.remove("btn-primary");
                    addToCartBtn.classList.add("btn-danger");
                }
            }
        });
    }

    if (cartIconLink) {
        cartIconLink.addEventListener('click', (e) => {
            e.preventDefault();
            drawMiniCart();
            miniCartWrapper.classList.toggle('d-none');
        });
    }
    
    if(logoutLink) logoutLink.addEventListener('click', handleLogout);
});