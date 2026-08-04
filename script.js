// ==========================================
// ELEGANCE PERFUME STORE
// CART + WISHLIST
// ==========================================

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];


// ==========================================
// SAVE DATA
// ==========================================

function saveData() {
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
}


// ==========================================
// UPDATE NAVBAR COUNTS
// ==========================================

function updateCounts() {

    // Cart count
    const cartCount = document.getElementById("cart-count");

    if (cartCount) {
        let total = 0;

        cart.forEach(function(product) {
            total += product.quantity;
        });

        cartCount.textContent = total;
    }


    // Wishlist count
    const wishlistCount =
        document.getElementById("wishlist-count");

    if (wishlistCount) {
        wishlistCount.textContent = wishlist.length;
    }
}


// ==========================================
// ADD TO CART
// ==========================================

function addToCart(name, price, image = "") {

    let existingProduct = cart.find(function(product) {
        return product.name === name;
    });


    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            name: name,
            price: Number(price),
            image: image,
            quantity: 1
        });

    }


    saveData();
    updateCounts();
    displayCart();

    alert(name + " added to cart 🛒");
}


// ==========================================
// ADD TO WISHLIST
// ==========================================

function addToWishlist(name, price, image = "") {

    let existingProduct = wishlist.find(function(product) {
        return product.name === name;
    });


    if (existingProduct) {

        alert(name + " is already in your wishlist ❤️");

        return;
    }


    wishlist.push({
        name: name,
        price: Number(price),
        image: image
    });


    saveData();
    updateCounts();
    displayWishlist();

    alert(name + " added to wishlist ❤️");
}


// ==========================================
// REMOVE FROM CART
// ==========================================

function removeFromCart(name) {

    cart = cart.filter(function(product) {
        return product.name !== name;
    });

    saveData();
    updateCounts();
    displayCart();
}


// ==========================================
// REMOVE FROM WISHLIST
// ==========================================

function removeFromWishlist(name) {

    wishlist = wishlist.filter(function(product) {
        return product.name !== name;
    });

    saveData();
    updateCounts();
    displayWishlist();
}


// ==========================================
// DISPLAY CART
// ==========================================

function displayCart() {

    const container =
        document.getElementById("cart-items");

    if (!container) return;


    container.innerHTML = "";


    if (cart.length === 0) {

        container.innerHTML = `
            <p class="empty-cart">
                Your cart is empty 🛒
            </p>
        `;

        return;
    }


    cart.forEach(function(product) {

        const item = document.createElement("div");

        item.className = "cart-item";


        item.innerHTML = `

            <div>

                <h4>${product.name}</h4>

                <p>
                    $${product.price.toFixed(2)}
                </p>

                <p>
                    Quantity: ${product.quantity}
                </p>

            </div>

            <button
                class="remove-item"
                data-name="${product.name}">
                Remove
            </button>

        `;


        container.appendChild(item);

    });


    // Total

    let total = 0;

    cart.forEach(function(product) {

        total +=
            product.price * product.quantity;

    });


    const totalElement =
        document.createElement("h3");

    totalElement.textContent =
        "Total: $" + total.toFixed(2);


    container.appendChild(totalElement);
}


// ==========================================
// DISPLAY WISHLIST
// ==========================================

function displayWishlist() {

    const container =
        document.getElementById("wishlist-items");

    if (!container) return;


    container.innerHTML = "";


    if (wishlist.length === 0) {

        container.innerHTML = `
            <p class="empty-wishlist">
                Your wishlist is empty ❤️
            </p>
        `;

        return;
    }


    wishlist.forEach(function(product) {

        const item =
            document.createElement("div");

        item.className = "wishlist-item";


        item.innerHTML = `

            <div>

                <h4>${product.name}</h4>

                <p>
                    $${product.price.toFixed(2)}
                </p>

            </div>


            <div>

                <button
                    class="wishlist-cart-btn"
                    data-name="${product.name}">
                    Add to Cart
                </button>


                <button
                    class="remove-wishlist"
                    data-name="${product.name}">
                    Remove
                </button>

            </div>

        `;


        container.appendChild(item);

    });
}


// ==========================================
// PRODUCT BUTTONS
// ==========================================

document.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) return;


    // --------------------------------------
    // ADD TO WISHLIST
    // --------------------------------------

    if (
        button.classList.contains("wishlist-btn") ||
        button.textContent.toLowerCase().includes("wishlist")
    ) {

        const productCard =
            button.closest(".product-card");

        if (!productCard) return;


        const nameElement =
            productCard.querySelector("h3");


        const priceElement =
            productCard.querySelector("h4");


        if (!nameElement || !priceElement) {

            console.log(
                "Product name or price not found."
            );

            return;
        }


        const name =
            nameElement.textContent.trim();


        const priceText =
            priceElement.textContent
                .replace("$", "")
                .replace(",", "")
                .trim();


        const price =
            parseFloat(priceText);


        const imageElement =
            productCard.querySelector("img");


        const image =
            imageElement
                ? imageElement.src
                : "";


        addToWishlist(
            name,
            price,
            image
        );


        return;
    }


    // --------------------------------------
    // ADD TO CART
    // --------------------------------------

    if (
        button.textContent
            .trim()
            .toLowerCase()
            .includes("add to cart")
        &&
        !button.classList.contains("wishlist-cart-btn")
    ) {

        const productCard =
            button.closest(".product-card");

        if (!productCard) return;


        const nameElement =
            productCard.querySelector("h3");


        const priceElement =
            productCard.querySelector("h4");


        if (!nameElement || !priceElement) return;


        const name =
            nameElement.textContent.trim();


        const priceText =
            priceElement.textContent
                .replace("$", "")
                .replace(",", "")
                .trim();


        const price =
            parseFloat(priceText);


        const imageElement =
            productCard.querySelector("img");


        const image =
            imageElement
                ? imageElement.src
                : "";


        addToCart(
            name,
            price,
            image
        );


        return;
    }


    // --------------------------------------
    // REMOVE FROM CART
    // --------------------------------------

    if (
        button.classList.contains("remove-item")
    ) {

        removeFromCart(
            button.dataset.name
        );

        return;
    }


    // --------------------------------------
    // REMOVE FROM WISHLIST
    // --------------------------------------

    if (
        button.classList.contains("remove-wishlist")
    ) {

        removeFromWishlist(
            button.dataset.name
        );

        return;
    }


    // --------------------------------------
    // WISHLIST → CART
    // --------------------------------------

    if (
        button.classList.contains(
            "wishlist-cart-btn"
        )
    ) {

        const name =
            button.dataset.name;


        const product =
            wishlist.find(function(product) {

                return product.name === name;

            });


        if (product) {

            addToCart(
                product.name,
                product.price,
                product.image
            );

        }

        return;
    }

});


// ==========================================
// PAGE LOAD
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        updateCounts();

        displayCart();

        displayWishlist();

    }
);