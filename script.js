
const products = [
    {
        id: 1,
        name: "Classic Red Sneakers",
        price: 4500,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
        id: 2,
        name: "Premium Streetwear",
        price: 3500,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
    },
    {
        id: 3,
        name: "Casual Fashion",
        price: 2800,
        image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600"
    }
];

let cart = [];

const productGrid = document.getElementById("product-grid");
const cartCount = document.getElementById("cart-count");

function displayProducts() {
    productGrid.innerHTML = "";

    products.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-price">
                    Rs. ${product.price.toLocaleString("en-PK")}
                </p>
                <button class="add-cart">
                    ADD TO CART
                </button>
            </div>
        `;

        card.querySelector(".add-cart").addEventListener("click", () => {
            addToCart(product.id);
        });

        productGrid.appendChild(card);
    });
}

function addToCart(productId) {
    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }

    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    let total = 0;
    let totalQuantity = 0;

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is currently empty.</p>';
    }

    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);

        if (!product) return;

        const subtotal = product.price * item.quantity;

        total += subtotal;
        totalQuantity += item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <div class="cart-item-info">
                <h4>${product.name}</h4>

                <p>Rs. ${subtotal.toLocaleString("en-PK")}</p>

                <div class="quantity-controls">
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>

                <button class="remove-btn"
                    onclick="removeItem(${item.id})">
                    REMOVE
                </button>
            </div>
        `;

        cartItems.appendChild(div);
    });

    cartCount.textContent = totalQuantity;

    document.getElementById("cart-total").textContent =
        "Rs. " + total.toLocaleString("en-PK");
}

function changeQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeItem(productId);
        return;
    }

    updateCart();
}

function removeItem(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function getCustomerDetails() {
    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const address = document.getElementById("customer-address").value.trim();

    if (!name || !phone || !address) {
        alert("Please enter your name, phone number and address.");
        return null;
    }

    if (!/^[0-9+\-\s()]{7,20}$/.test(phone)) {
        alert("Please enter a valid phone number.");
        return null;
    }

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return null;
    }

    return { name, phone, address };
}

function whatsappOrder() {
    const customer = getCustomerDetails();

    if (!customer) return;

    let message = `NEW ETHOS ORDER\n\n`;
    message += `Customer: ${customer.name}\n`;
    message += `Phone: ${customer.phone}\n`;
    message += `Address: ${customer.address}\n\n`;
    message += `ORDER DETAILS:\n`;

    let total = 0;

    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);

        if (!product) return;

        const subtotal = product.price * item.quantity;

        total += subtotal;

        message += `${product.name} x ${item.quantity} = Rs. ${subtotal}\n`;
    });

    message += `\nTOTAL: Rs. ${total}`;

    const shopNumber = "923103405444";

    const url =
        `https://wa.me/${shopNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
}

function websiteCheckout() {
    const customer = getCustomerDetails();

    if (!customer) return;

    alert(
        "Your cart and customer details are ready. " +
        "Online order submission will be activated " +
        "after connecting the secure database."
    );
}

displayProducts();
updateCart();
