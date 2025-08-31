function calculateTotal(cartItems) {
    let total = 0;
    cartItems.forEach(item => {
        total += parseFloat(item.price) * (item.quantity || 1);
    });
    return total;
}
///////////////////////////////////////////////////////////
function drawFavorites() {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    const favoritesGrid = document.querySelector(".favorites-grid");
    if (favoritesGrid) {
        if (favorites.length === 0) {
            favoritesGrid.innerHTML = '<p class="text-center mt-5">No products in favorites.</p>';
        } else {
            const htmlContent = favorites.map((item) => {
                return `
                    <div class="col-md-4 col-lg-3 mb-4">
                        <div class="product-item">
                            <div class="product-img">
                                <img src="${item.imageURL}" alt="${item.name}">
                            </div>
                            <div class="product-info">
                                <h3>${item.name}</h3>
                                <p class="price">Price: ${item.price} EGP</p>
                                <div class="product-actions">
                                    <button class="remove-from-favorites btn btn-danger" data-product-id="${item.id}">
                                        Remove from Favorites
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
            favoritesGrid.innerHTML = htmlContent;
        }
    }
}

///////////////////////////////////////////////////
function drawCartItems() {
    const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
    const cartGrid = document.querySelector(".cart-products-grid");
    const cartTotalElement = document.getElementById("cart-total");
    if (cartGrid) {
        if (cartItems.length === 0) {
            cartGrid.innerHTML = '<p class="text-center mt-5">No products in cart.</p>';
            cartTotalElement.textContent = "0";
        } else {
            const htmlContent = cartItems.map((item) => {
                return `
                    <div class="col-md-4 col-lg-3 mb-4">
                        <div class="product-item">
                            <div class="product-img">
                                <img src="${item.imageURL}" alt="${item.name}">
                            </div>
                            <div class="product-info">
                                <h3>${item.name}</h3>
                                <p class="price">Price: ${item.price} EGP</p>
                                <div class="quantity-control d-flex justify-content-center align-items-center my-2">
                                    <button class="btn btn-sm btn-outline-secondary minus-btn" data-product-id="${item.id}"><i class="fas fa-minus"></i></button>
                                    <span class="quantity mx-2">${item.quantity || 1}</span>
                                    <button class="btn btn-sm btn-outline-secondary plus-btn" data-product-id="${item.id}"><i class="fas fa-plus"></i></button>
                                </div>
                                <button class="remove-from-cart btn btn-danger" data-product-id="${item.id}">
                                    Remove from Cart
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
            cartGrid.innerHTML = htmlContent;
            
            const total = calculateTotal(cartItems);
            cartTotalElement.textContent = total;
        }
    }
}


function removeFromFavorites(productId) {
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    const updatedFavorites = favorites.filter(item => item.id != productId);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
    drawFavorites();
}


function removeFromCart(productId) {
    let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
    const updatedCartItems = cartItems.filter(item => item.id != productId);
    localStorage.setItem("cartItems", JSON.stringify(updatedCartItems));
    drawCartItems();
}

////////////////////////////////////////////////////////////////////////////////
function updateItemQuantity(productId, operation) {
    let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
    const itemToUpdate = cartItems.find(item => item.id == productId);
    if (itemToUpdate) {
        if (operation === 'plus') {
            itemToUpdate.quantity = (itemToUpdate.quantity || 1) + 1;
        } else if (operation === 'minus') {
            if ((itemToUpdate.quantity || 1) > 1) {
                itemToUpdate.quantity -= 1;
            } else {
                removeFromCart(productId);
                return; 
            }
        }
    }
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
    drawCartItems();
}

////////////////////////////////////////////////////////////////////
document.addEventListener('DOMContentLoaded', () => {
    drawFavorites();
    drawCartItems();

    const favoritesGrid = document.querySelector(".favorites-grid");
    if (favoritesGrid) {
        favoritesGrid.addEventListener('click', (e) => {
            if (e.target.closest('.remove-from-favorites')) {
                const productId = e.target.closest('.remove-from-favorites').dataset.productId;
                removeFromFavorites(productId);
            }
        });
    }

    const cartGrid = document.querySelector(".cart-products-grid");
    if (cartGrid) {
        cartGrid.addEventListener('click', (e) => {
            if (e.target.closest('.remove-from-cart')) {
                const productId = e.target.closest('.remove-from-cart').dataset.productId;
                removeFromCart(productId);
            } else if (e.target.closest('.plus-btn')) {
                const productId = e.target.closest('.plus-btn').dataset.productId;
                updateItemQuantity(productId, 'plus');
            } else if (e.target.closest('.minus-btn')) {
                const productId = e.target.closest('.minus-btn').dataset.productId;
                updateItemQuantity(productId, 'minus');
            }
        });
    }
});
