
// CHECK ADMIN LOGIN

if (sessionStorage.getItem("adminLoggedIn") !== "true") {
    window.location.href = "admin-login.html";
}


// DEFAULT EXISTING MENU ITEMS

const defaultMenu = [
    {id: "paneer-tikka", name: "Paneer Tikka", half: 120, full: 220},
    {id: "dahi-bhalla", name: "Dahi Bhalla", half: 70, full: 120},
    {id: "shahi-paneer", name: "Shahi Paneer", half: 160, full: 280},
    {id: "chhole-bhature", name: "Chhole Bhature", half: 140, full: 250},
    {id: "dal-makhani", name: "Dal Makhani", half: 140, full: 240},
    {id: "dosa", name: "Dosa", half: 140, full: 250},
    {id: "idli-sambhar", name: "Idli Sambhar", half: 110, full: 200},
    {id: "jeera-rice", name: "Jeera Rice", half: 90, full: 160},
    {id: "aloo-paratha", name: "Aloo Paratha with Lassi", half: 100, full: 180},
    {id: "pav-bhaji", name: "Pav Bhaji", half: 130, full: 230},
    {id: "special-thali", name: "Special Thali", half: 170, full: 280},
    {id: "tandoori-roti", name: "Tandoori Roti", half: 10, full: 15},
    {id: "naan", name: "Naan", half: 25, full: 40},
    {id: "rasmalai", name: "Rasmalai", half: 120, full: 220},
    {id: "rasgulla", name: "Royal Rasgulla", half: 100, full: 200}
];


// SHOW DASHBOARD SECTION

function showSection(sectionId) {
    document.querySelectorAll(".admin-section").forEach(section => {
        section.hidden = true;
    });

    document.getElementById(sectionId).hidden = false;
    loadData();
}


// SAVE DATA

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));

    const message = document.getElementById("successMessage");

    if (message) {
        message.textContent = "Changes saved successfully!";
    }
}


// GET DATA

function getData(key, fallback = {}) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch (error) {
        return fallback;
    }
}


// LOAD DASHBOARD DATA

function loadData() {

    // HOME PAGE

    const home = getData("homeData");

    if (document.getElementById("homeHeading")) {
        document.getElementById("homeHeading").value =
            home.heading || "Welcome to Tadka & Tales";

        document.getElementById("homeDescription").value =
            home.description ||
            "Discover the authentic flavours of India with a modern twist.";

        document.getElementById("heroImage").value =
            home.image || "";
    }


    // WEBSITE HEADING AND TAGLINE

    const site = getData("siteData");

    if (document.getElementById("siteHeading")) {
        document.getElementById("siteHeading").value =
            site.siteHeading || "Tadka & Tales";

        document.getElementById("tagline").value =
            site.tagline || "Where Every Bite Tells a Story!";

        document.getElementById("introHeading").value =
            site.introHeading ||
            "A Taste of Tradition, A Touch of Modernity";

        document.getElementById("introDescription").value =
            site.introDescription ||
            "At Tadka & Tales, we bring together traditional Indian recipes and contemporary cooking to create memorable dining experiences.";

        document.getElementById("footer").value =
            site.footer || "Your Happiness Our Delight";
    }


    // ABOUT PAGE

    const about = getData("aboutData");

    if (document.getElementById("aboutStory")) {
        document.getElementById("aboutStory").value =
            about.story ||
            "Tadka & Tales is a contemporary Indian cuisine restaurant that celebrates the richness of Indian food and culture. Our concept combines traditional Indian flavours, fresh ingredients and modern presentation.";

        document.getElementById("aboutMission").value =
            about.mission ||
            "Our mission is to provide delicious food. We believe that great food begins with great quality. We are committed to serving fresh, hygienically prepared and delicious meals made with carefully selected ingredients. Customer satisfaction, trust and quality are at the heart of everything we do. From the first bite to the last, we ensure that every dish is prepared with love, care and authentic flavours. Your trust is our biggest achievement, and your happiness is our priority! ❤️";

        document.getElementById("aboutVision").value =
            about.vision || "";
    }


    // CONTACT PAGE

    const contact = getData("contactData");

    if (document.getElementById("address")) {
        document.getElementById("address").value =
            contact.address || "Gwalior, Madhya Pradesh, India";

        document.getElementById("phone").value =
            contact.phone || "+91 xxxxxxxxx1";

        document.getElementById("email").value =
            contact.email || "tadkaandtales@gmail.com";

        document.getElementById("hours").value =
            contact.hours || "";
    }


    // APPEARANCE

    const appearance = getData("appearanceData");

    if (document.getElementById("headerColor")) {
        document.getElementById("headerColor").value =
            appearance.header || "#7b241c";

        document.getElementById("backgroundColor").value =
            appearance.background || "#fff8ef";

        document.getElementById("accentColor").value =
            appearance.accent || "#d35400";
    }


    // MENU AND GALLERY

    renderAdminMenu();
    renderAdminGallery();
}


// SAVE HOME PAGE

function saveHome() {

    saveData("homeData", {
        heading: document.getElementById("homeHeading").value,
        description: document.getElementById("homeDescription").value,
        image: document.getElementById("heroImage").value
    });

    saveData("siteData", {
        siteHeading: document.getElementById("siteHeading").value,
        tagline: document.getElementById("tagline").value,
        introHeading: document.getElementById("introHeading").value,
        introDescription: document.getElementById("introDescription").value,
        footer: document.getElementById("footer").value
    });
}


// SAVE ABOUT PAGE

function saveAbout() {
    saveData("aboutData", {
        story: document.getElementById("aboutStory").value,
        mission: document.getElementById("aboutMission").value,
        vision: document.getElementById("aboutVision").value
    });
}


// SAVE CONTACT PAGE

function saveContact() {
    saveData("contactData", {
        address: document.getElementById("address").value,
        phone: document.getElementById("phone").value,
        email: document.getElementById("email").value,
        hours: document.getElementById("hours").value
    });
}


// SAVE APPEARANCE

function saveAppearance() {
    saveData("appearanceData", {
        header: document.getElementById("headerColor").value,
        background: document.getElementById("backgroundColor").value,
        accent: document.getElementById("accentColor").value
    });
}


// ADD NEW DISH

function addDish() {
    const name = document.getElementById("dishName").value.trim();

    if (!name) {
        alert("Please enter a dish name.");
        return;
    }

    const menu = getData("adminDishes", []);

    menu.push({
        name: name,
        description: document.getElementById("dishDescription").value,
        half: Number(document.getElementById("halfPrice").value),
        full: Number(document.getElementById("fullPrice").value),
        image: document.getElementById("dishImage").value
    });

    saveData("adminDishes", menu);

    document.getElementById("dishName").value = "";
    document.getElementById("dishDescription").value = "";
    document.getElementById("halfPrice").value = "";
    document.getElementById("fullPrice").value = "";
    document.getElementById("dishImage").value = "";

    renderAdminMenu();
}


// DISPLAY EXISTING MENU PRICES

function renderAdminMenu() {
    const container = document.getElementById("existingPricesList");
    const newDishContainer = document.getElementById("adminMenuList");

    if (!container || !newDishContainer) return;

    const savedPrices = getData("foodPrices", {});

    container.innerHTML = "";

    defaultMenu.forEach(dish => {
        const current = savedPrices[dish.id] || dish;

        const row = document.createElement("div");
        row.className = "admin-row";

        row.innerHTML = `
            <strong>${dish.name}</strong>

            <label>
                Half Price:
                <input type="number" min="0"
                    id="${dish.id}-half"
                    value="${current.half}">
            </label>

            <label>
                Full Price:
                <input type="number" min="0"
                    id="${dish.id}-full"
                    value="${current.full}">
            </label>
        `;

        container.appendChild(row);
    });


    // DISPLAY NEWLY ADDED DISHES

    const newDishes = getData("adminDishes", []);

    newDishContainer.innerHTML = "";

    newDishes.forEach((dish, index) => {
        const item = document.createElement("div");
        item.className = "admin-item";

        const name = document.createElement("span");
        name.textContent = dish.name;

        const remove = document.createElement("button");
        remove.textContent = "Delete";

        remove.onclick = () => {
            newDishes.splice(index, 1);
            saveData("adminDishes", newDishes);
            renderAdminMenu();
        };

        item.append(name, remove);
        newDishContainer.appendChild(item);
    });
}


// SAVE UPDATED FOOD PRICES

function savePrices() {
    const updatedPrices = {};

    for (const dish of defaultMenu) {
        const halfInput = document.getElementById(dish.id + "-half");
        const fullInput = document.getElementById(dish.id + "-full");

        if (!halfInput || !fullInput) {
            alert("Menu price fields could not be found.");
            return;
        }

        const half = Number(halfInput.value);
        const full = Number(fullInput.value);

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

        updatedPrices[dish.id] = {
            name: dish.name,
            half: half,
            full: full
        };
    }

    localStorage.setItem("foodPrices", JSON.stringify(updatedPrices));

    document.getElementById("successMessage").textContent =
        "Food prices updated successfully!";
}


// ADD GALLERY IMAGE

function addGalleryImage() {
    const image = document.getElementById("galleryImage").value.trim();
    const description = document.getElementById("galleryDescription").value;

    if (!image) {
        alert("Please enter an image path.");
        return;
    }

    const gallery = getData("galleryData", []);

    gallery.push({image, description});

    saveData("galleryData", gallery);

    document.getElementById("galleryImage").value = "";
    document.getElementById("galleryDescription").value = "";

    renderAdminGallery();
}


// DISPLAY AND EDIT GALLERY

function renderAdminGallery() {
    const container = document.getElementById("adminGalleryList");

    if (!container) return;

    const gallery = getData("galleryData", []);

    container.innerHTML = "";

    gallery.forEach((item, index) => {
        const row = document.createElement("div");
        row.className = "admin-item";

        const imageInput = document.createElement("input");
        imageInput.type = "text";
        imageInput.value = item.image;
        imageInput.placeholder = "Image path";

        const descriptionInput = document.createElement("input");
        descriptionInput.type = "text";
        descriptionInput.value = item.description || "";
        descriptionInput.placeholder = "Image description";

        const update = document.createElement("button");
        update.textContent = "Update";

        update.onclick = () => {
            gallery[index].image = imageInput.value.trim();
            gallery[index].description = descriptionInput.value;

            if (!gallery[index].image) {
                alert("Please enter an image path.");
                return;
            }

            saveData("galleryData", gallery);
            renderAdminGallery();
        };

        const remove = document.createElement("button");
        remove.textContent = "Delete";

        remove.onclick = () => {
            gallery.splice(index, 1);
            saveData("galleryData", gallery);
            renderAdminGallery();
        };

        row.append(
            imageInput,
            descriptionInput,
            update,
            remove
        );

        container.appendChild(row);
    });
}


// LOGOUT

function logout() {
    sessionStorage.removeItem("adminLoggedIn");
    window.location.href = "admin-login.html";
}


// CUSTOMER ORDERS, ADMIN NOTIFICATIONS AND MONTHLY FOOD CHART (localStorage)
function getOrders() {
    return JSON.parse(localStorage.getItem("tadkaOrders") || "[]");
}
function markOrderDelivered(orderId) {
    const orders = getOrders();
    const order = orders.find(item => item.id === orderId);
    if (!order) return;
    order.status = "awaiting-confirmation";
    localStorage.setItem("tadkaOrders", JSON.stringify(orders));
    showOrderToast(`Order ${orderId} marked as delivered. Customer can now confirm receipt.`);
    renderAdminOrders();
}
function showOrderToast(message, isError=false) {
    let toast=document.getElementById("orderToast");
    if(!toast){toast=document.createElement("div");toast.id="orderToast";toast.setAttribute("role","status");toast.style.cssText="position:fixed;right:22px;bottom:22px;z-index:9999;padding:14px 20px;border-radius:10px;background:#254b35;color:white;box-shadow:0 8px 25px #0003;font-weight:700;";document.body.appendChild(toast);}
    toast.style.background=isError?"#8b2626":"#254b35"; toast.textContent=message; toast.style.display="block";
    clearTimeout(window.orderToastTimer); window.orderToastTimer=setTimeout(()=>toast.style.display="none",3500);
}
function renderAdminOrders() {
    const container = document.getElementById("orderNotifications");
    if (!container) return;
    const orders = getOrders();
    container.innerHTML = "";
    if (!orders.length) container.textContent = "No customer orders have been placed yet.";
    orders.forEach(order => {
        const card=document.createElement("div"); card.className="admin-item order-notification";
        const info=document.createElement("div");
        const items=(order.items||[]).map(item=>`${item.name} (${item.size}) × ${item.quantity}`).join(", ");
        info.textContent = `Order ${order.id} | Customer: ${order.customer} | Address: ${order.address} | Contact: ${order.phone} | Email: ${order.email || "Not provided"} | Date: ${new Date(order.createdAt).toLocaleString("en-IN")} | Items: ${items} | Total: ₹${order.total} | Status: ${order.status === "pending" ? "New order" : order.status === "awaiting-confirmation" ? "Awaiting customer confirmation" : "Delivered and confirmed"}`;
        card.appendChild(info);
        if(order.status === "pending") {
            const button=document.createElement("button"); button.textContent="Mark as Delivered";
            button.addEventListener("click",()=>markOrderDelivered(order.id)); card.appendChild(button);
        }
        container.appendChild(card);
    });
    renderMonthlyFoodChart(orders);
}
function renderMonthlyFoodChart(orders) {
    const chart = document.getElementById("monthlyFoodChart");
    const subtitle = document.getElementById("monthlyChartSubtitle");
    if (!chart) return;
    const now = new Date();
    const monthOrders = orders.filter(order => {
        const date = new Date(order.createdAt);
        return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    });
    const counts = {};
    monthOrders.forEach(order => (order.items || []).forEach(item => { counts[item.name] = (counts[item.name] || 0) + Number(item.quantity || 0); }));
    const sorted = Object.entries(counts).sort((a,b)=>b[1]-a[1]);
    if (subtitle) subtitle.textContent = `${now.toLocaleString("en-IN", {month:"long",year:"numeric"})} · Based on ${monthOrders.length} order(s)`;
    chart.innerHTML = "";
    if (!sorted.length) { chart.textContent = "No orders recorded this month yet. The chart will update as customers place orders."; return; }
    const max = sorted[0][1] || 1;
    sorted.forEach(([name, quantity]) => {
        const row=document.createElement("div"); row.className="chart-row";
        const label=document.createElement("span"); label.className="chart-label"; label.textContent=name;
        const track=document.createElement("div"); track.className="chart-track";
        const bar=document.createElement("div"); bar.className="chart-bar"; bar.style.width=`${Math.max(4,quantity/max*100)}%`;
        const value=document.createElement("strong"); value.textContent=quantity;
        track.appendChild(bar); row.append(label,track,value); chart.appendChild(row);
    });
}
function renderCustomerFeedback() {
    const container=document.getElementById("customerFeedbackList");
    if(!container)return;
    const entries=JSON.parse(localStorage.getItem("tadkaFeedback") || "[]");
    container.innerHTML="";
    if(!entries.length){container.textContent="No customer feedback has been submitted yet.";return;}
    entries.forEach(entry=>{
        const card=document.createElement("article"); card.className="admin-item";
        const title=document.createElement("strong"); title.textContent=entry.subject+" · "+entry.name;
        const meta=document.createElement("p"); meta.textContent=entry.email+" · "+new Date(entry.createdAt).toLocaleString("en-IN");
        const message=document.createElement("p"); message.textContent=entry.message;
        card.append(title,meta,message); container.appendChild(card);
    });
}
window.addEventListener("focus", () => { renderAdminOrders(); renderCustomerFeedback(); });
window.addEventListener("storage", () => { renderAdminOrders(); renderCustomerFeedback(); });

// LOAD DATA WHEN PAGE OPENS

document.addEventListener("DOMContentLoaded", () => {
    loadData();
    renderAdminOrders();
    renderCustomerFeedback();
});
