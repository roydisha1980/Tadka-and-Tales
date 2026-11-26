
// GET FOOD ITEMS

const foodRows = document.querySelectorAll(".food-table tr[data-id]");

let prices = {};


// LOAD DEFAULT PRICES

foodRows.forEach(row => {

    let id = row.dataset.id;

    let half = Number(
        row.querySelector(".half-price").textContent.replace("₹", "")
    );

    let full = Number(
        row.querySelector(".full-price").textContent.replace("₹", "")
    );

    prices[id] = {
        name: row.dataset.name,
        half: half,
        full: full
    };

});


// LOAD SAVED PRICES

let savedPrices = JSON.parse(localStorage.getItem("foodPrices"));

if (savedPrices) {

    Object.keys(prices).forEach(id => {

        if (savedPrices[id]) {
            prices[id].half = savedPrices[id].half;
            prices[id].full = savedPrices[id].full;
        }

    });

}


// LOAD CART

let cart = JSON.parse(localStorage.getItem("foodCart")) || [];

let isAdmin = false;


// UPDATE MENU PRICES

function updateMenuPrices() {

    foodRows.forEach(row => {

        let id = row.dataset.id;

        row.querySelector(".half-price").textContent =
            "₹" + prices[id].half;

        row.querySelector(".full-price").textContent =
            "₹" + prices[id].full;

    });

}


// SAVE CART

function saveCart() {

    localStorage.setItem("foodCart", JSON.stringify(cart));

}


// ADD AND REMOVE QUANTITY

foodRows.forEach(row => {

    let plusButton = row.querySelector(".plus-btn");

    let minusButton = row.querySelector(".minus-btn");

    plusButton.addEventListener("click", function() {

        let id = row.dataset.id;

        let name = row.dataset.name;

        let size = row.querySelector(".size").value;

        let item = cart.find(item =>
            item.id === id && item.size === size
        );

        if (item) {

            item.quantity++;

        } else {

            cart.push({
                id: id,
                name: name,
                size: size,
                price: prices[id][size],
                quantity: 1
            });

        }

        saveCart();

        renderCart();

        updateQuantityControls();

        document.getElementById("cart-message").textContent =
            name + " added to your order!";

    });


    minusButton.addEventListener("click", function() {

        let id = row.dataset.id;

        let size = row.querySelector(".size").value;

        let index = cart.findIndex(item =>
            item.id === id && item.size === size
        );

        if (index !== -1) {

            cart[index].quantity--;

            if (cart[index].quantity <= 0) {

                cart.splice(index, 1);

            }

        }

        saveCart();

        renderCart();

        updateQuantityControls();

    });

});


// UPDATE QUANTITY DISPLAY

function updateQuantityControls() {

    foodRows.forEach(row => {

        let id = row.dataset.id;

        let size = row.querySelector(".size").value;

        let item = cart.find(item =>
            item.id === id && item.size === size
        );

        let count = item ? item.quantity : 0;

        row.querySelector(".item-count").textContent = count;

    });

}


// UPDATE WHEN SIZE CHANGES

document.querySelectorAll(".size").forEach(select => {

    select.addEventListener("change", updateQuantityControls);

});


// DISPLAY CART

function renderCart() {

    let cartItems = document.getElementById("cart-items");

    if (!cartItems) return;

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        let subtotal = item.price * item.quantity;

        total += subtotal;

        cartItems.innerHTML += `
            <div class="order-row">

                <span>${item.name} (${item.size})</span>

                <span>${item.quantity} x ₹${item.price}</span>

                <span>₹${subtotal}</span>

                <button class="remove-btn"
                onclick="removeItem(${index})">
                    Remove
                </button>

            </div>
        `;

    });

    document.getElementById("cart-total").textContent =
        "Total: ₹" + total;

    updateQuantityControls();

}


// REMOVE ITEM

function removeItem(index) {

    cart.splice(index, 1);

    saveCart();

    renderCart();

}


// CLEAR CART

function clearCart() {

    if (cart.length === 0) {

        alert("Your order is empty!");

        return;

    }

    if (confirm("Are you sure you want to clear your order?")) {

        cart = [];

        saveCart();

        renderCart();

        document.getElementById("cart-message").textContent = "";

    }

}


// GO TO CART

function goToCart() {

    document.getElementById("cart-section")
        .scrollIntoView({ behavior: "smooth" });

}


// CHECKOUT: save orders in this browser (no backend required)
function checkout() {
    if (!cart.length) { alert("Please add food items before checkout!"); return; }
    const section = document.getElementById("checkout-details");
    if (section) {
        section.hidden = false;
        section.scrollIntoView({ behavior: "smooth", block: "center" });
        document.getElementById("orderCustomer")?.focus();
    }
}
function cancelCheckout() {
    const section = document.getElementById("checkout-details");
    if (section) section.hidden = true;
}

const checkoutForm = document.getElementById("checkoutForm");
if (checkoutForm) checkoutForm.addEventListener("submit", function(event) {
    event.preventDefault();
    if (!cart.length) { alert("Your cart is empty."); return; }
    const message = document.getElementById("checkout-message");
    const details = {
        customer: document.getElementById("orderCustomer").value.trim(),
        address: document.getElementById("orderAddress").value.trim(),
        phone: document.getElementById("orderPhone").value.trim(),
        email: document.getElementById("orderEmail").value.trim()
    };
    if (!details.customer || !details.address || !details.phone) {
        message.textContent = "Please complete your name, address and contact number.";
        return;
    }
    const total = cart.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 0), 0);
    const orders = JSON.parse(localStorage.getItem("tadkaOrders") || "[]");
    const id = "TT-" + Date.now().toString().slice(-8);
    const order = { ...details, id, items: cart.map(item => ({...item})), total, status: "pending", createdAt: new Date().toISOString() };
    orders.unshift(order);
    localStorage.setItem("tadkaOrders", JSON.stringify(orders));
    const ids = JSON.parse(localStorage.getItem("myTadkaOrderIds") || "[]");
    ids.unshift(id);
    localStorage.setItem("myTadkaOrderIds", JSON.stringify(ids));
    message.textContent = `Order ${id} placed successfully!`;
    cart = [];
    saveCart(); renderCart(); checkoutForm.reset();
    alert(`Thank you! Your order ${id} has been received.`);
    document.getElementById("checkout-details").hidden = true;
    renderCustomerOrders();
    document.getElementById("customer-orders")?.scrollIntoView({ behavior: "smooth" });
});

// CUSTOMER ORDER STATUS AND DELIVERY CONFIRMATION
function renderCustomerOrders() {
    const container = document.getElementById("customer-order-list");
    if (!container) return;
    const allOrders = JSON.parse(localStorage.getItem("tadkaOrders") || "[]");
    const ids = JSON.parse(localStorage.getItem("myTadkaOrderIds") || "[]");
    const orders = allOrders.filter(order => ids.includes(order.id));
    container.innerHTML = "";
    if (!orders.length) { container.textContent = "You have not placed any orders yet."; return; }
    orders.forEach(order => {
        const card = document.createElement("div");
        card.className = "order-row customer-order-card";
        const details = document.createElement("div");
        const items = (order.items || []).map(item => `${item.name} (${item.size}) × ${item.quantity}`).join(", ");
        details.textContent = `Order ${order.id} · ${new Date(order.createdAt).toLocaleString("en-IN")} · ${items} · Total: ₹${order.total} · Status: ${order.status === "awaiting-confirmation" ? "Marked delivered — please confirm receipt" : order.status === "delivered" ? "Delivery confirmed" : "Order received by restaurant"}`;
        card.appendChild(details);
        if (order.status === "awaiting-confirmation") {
            const confirm = document.createElement("button");
            confirm.textContent = "Confirm Order Received";
            confirm.addEventListener("click", () => confirmOrderReceived(order.id));
            card.appendChild(confirm);
        }
        container.appendChild(card);
    });
}
function confirmOrderReceived(orderId) {
    const orders = JSON.parse(localStorage.getItem("tadkaOrders") || "[]");
    const order = orders.find(item => item.id === orderId);
    if (!order || order.status !== "awaiting-confirmation") return;
    order.status = "delivered";
    localStorage.setItem("tadkaOrders", JSON.stringify(orders));
    renderCustomerOrders();
    alert("Thank you! Your delivery confirmation has been saved.");
}
window.addEventListener("focus", renderCustomerOrders);
document.addEventListener("DOMContentLoaded", renderCustomerOrders);

// ADMIN LOGIN

function showLogin() {

    document.getElementById("login-modal").style.display = "flex";

}


function closeLogin() {

    document.getElementById("login-modal").style.display = "none";

}


// CHECK ADMIN LOGIN

function adminLogin() {

    let username = document.getElementById("admin-user").value;

    let password = document.getElementById("admin-pass").value;

    if (username === "admin" && password === "tadka123") {

        isAdmin = true;

        closeLogin();

        document.getElementById("admin-panel").style.display = "block";

        displayAdminPrices();

        document.getElementById("admin-panel")
            .scrollIntoView({ behavior: "smooth" });

    } else {

        document.getElementById("login-message").textContent =
            "Incorrect username or password!";

    }

}


// DISPLAY ADMIN PRICE PANEL

function displayAdminPrices() {

    let panel = document.getElementById("admin-prices");

    panel.innerHTML = "";

    foodRows.forEach(row => {

        let id = row.dataset.id;

        let name = row.dataset.name;

        panel.innerHTML += `

            <div class="admin-row">

                <strong>${name}</strong>

                <label>
                    Half Price:
                    <input type="number" min="0"
                    id="${id}-half"
                    value="${prices[id].half}">
                </label>

                <label>
                    Full Price:
                    <input type="number" min="0"
                    id="${id}-full"
                    value="${prices[id].full}">
                </label>

            </div>

        `;

    });

}


// SAVE ADMIN PRICES

function savePrices() {

    if (!isAdmin) {

        alert("Please login as admin first!");

        return;

    }

    let updatedPrices = {};

    for (let id in prices) {

        let halfInput = document.getElementById(id + "-half");

        let fullInput = document.getElementById(id + "-full");

        let half = Number(halfInput.value);

        let full = Number(fullInput.value);

        if (
            halfInput.value.trim() === "" ||
            fullInput.value.trim() === "" ||
            !Number.isInteger(half) ||
            !Number.isInteger(full) ||
            half < 0 ||
            full < 0
        ) {

            alert("Please enter valid prices!");

            return;

        }

        updatedPrices[id] = {
            name: prices[id].name,
            half: half,
            full: full
        };

    }

    prices = updatedPrices;

    localStorage.setItem("foodPrices", JSON.stringify(prices));

    updateMenuPrices();

    document.getElementById("admin-message").textContent =
        "Prices updated successfully!";

}


// ADMIN LOGOUT

function adminLogout() {

    isAdmin = false;

    document.getElementById("admin-panel").style.display = "none";

    document.getElementById("admin-user").value = "";

    document.getElementById("admin-pass").value = "";

    document.getElementById("login-message").textContent = "";

}


// CONTACT FORM: save feedback locally so it appears in the admin dashboard
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();
        const response = document.getElementById("response");
        if (!name || !email || !subject || !message) {
            response.textContent = "Please fill in all the fields.";
            response.style.color = "red";
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            response.textContent = "Please enter a valid email address.";
            response.style.color = "red";
            return;
        }
        const feedback = JSON.parse(localStorage.getItem("tadkaFeedback") || "[]");
        feedback.unshift({ name, email, subject, message, createdAt: new Date().toISOString() });
        localStorage.setItem("tadkaFeedback", JSON.stringify(feedback));
        response.textContent = "Thank you, " + name + "! Your message has been submitted.";
        response.style.color = "green";
        contactForm.reset();
    });
}

// INITIALIZE WEBSITE

updateMenuPrices();

renderCart();

updateQuantityControls();

