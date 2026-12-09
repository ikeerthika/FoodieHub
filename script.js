/* ==================== 1. MENU DATA & INITIAL STATE ==================== */
const MENU_ITEMS = [
    {
        id: 1,
        name: "Double Smash Cheese Burger",
        category: "non-veg",
        isPizza: false,
        trending: true,
        price: 169,
        calories: "640 kcal",
        prepTime: "15 mins",
        rating: 4.8,
        img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700",
        desc: "Juicy double-seared patty, aged cheddar slice, caramelized onions, and smoky house sauce."
    },
    {
        id: 2,
        name: "Truffle Margherita Pizza",
        category: "veg",
        isPizza: true,
        trending: true,
        price: 249,
        calories: "720 kcal",
        prepTime: "20 mins",
        rating: 4.9,
        img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700",
        desc: "Hand-stretched sourdough crust, San Marzano tomato sauce, fresh mozzarella, and basil."
    },
    {
        id: 3,
        name: "Royal Dum Chicken Biryani",
        category: "non-veg",
        isPizza: false,
        trending: true,
        price: 229,
        calories: "780 kcal",
        prepTime: "18 mins",
        rating: 4.9,
       img: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600',
        desc: "Aromatic seeraga samba rice slow-cooked with tender spiced chicken, saffron, and raita."
    },
    {
        id: 4,
        name: "Paneer Tikka Supreme Pizza",
        category: "veg",
        isPizza: true,
        trending: false,
        price: 279,
        calories: "750 kcal",
        prepTime: "20 mins",
        rating: 4.7,
        img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=700",
        desc: "Char-grilled tandoori paneer cubes, bell peppers, red paprika, and molten mozzarella."
    },
    {
        id: 5,
        name: "Mediterranean Harvest Bowl",
        category: "veg",
        isPizza: false,
        trending: false,
        price: 189,
        calories: "410 kcal",
        prepTime: "12 mins",
        rating: 4.6,
        img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=700",
        desc: "Avocado, roasted chickpeas, quinoa, cherry tomatoes, feta, and lemon-herb dressing."
    },
    {
        id: 6,
        name: "Crispy Peri-Peri Chicken Wings",
        category: "non-veg",
        isPizza: false,
        trending: true,
        price: 199,
        calories: "560 kcal",
        prepTime: "16 mins",
        rating: 4.8,
        img: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=700",
        desc: "6 pcs golden crispy chicken wings tossed in fiery African bird's eye chili glaze."
    },
    {
        id: 7,
        name: "Creamy Alfredo Mushroom Pasta",
        category: "veg",
        isPizza: false,
        trending: false,
        price: 219,
        calories: "610 kcal",
        prepTime: "17 mins",
        rating: 4.7,
        img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=700",
        desc: "Al dente penne folded into velvety parmesan garlic cream sauce with sautéed mushrooms."
    },
    {
        id: 8,
        name: "Belgian Chocolate Lava Cake",
        category: "veg",
        isPizza: false,
        trending: false,
        price: 139,
        calories: "450 kcal",
        prepTime: "10 mins",
        rating: 4.9,
        img: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=700",
        desc: "Warm dark chocolate cake with a molten fudge center, dusted with cocoa sugar."
    }
];

const DEFAULT_REVIEWS = [
    { name: "Karthik Raja", dish: "Royal Dum Chicken Biryani", rating: 5, comment: "Authentic aroma and super generous portion! Customizing the spice level worked like a charm.", date: "2 days ago" },
    { name: "Priya Dharshini", dish: "Truffle Margherita Pizza", rating: 5, comment: "Loved the Large size with extra mozzarella cheese. Ordered straight via WhatsApp in seconds.", date: "5 days ago" },
    { name: "Aravind Swamy", dish: "Double Smash Cheese Burger", rating: 4, comment: "Crispy edges, juicy patty, and super clean UI to track my order status.", date: "1 week ago" }
];

const TRACKING_STAGES = [
    { title: "Order Placed", desc: "We have received your order details and notified the kitchen." },
    { title: "Preparing", desc: "Our chefs are freshly preparing and customizing your dishes." },
    { title: "Ready for Pickup", desc: "Your meal is packed hot and sealed for dispatch." },
    { title: "Out for Delivery", desc: "Our delivery partner is on the way to your location." },
    { title: "Delivered", desc: "Enjoy your meal! Don't forget to check your new loyalty points." }
];

const I18N = {
    en: {
        offer_badge: "FLASH DEAL",
        offer_text: "Use code FOODIE10 for 10% OFF! Offer ends in:",
        nav_home: "Home",
        nav_specials: "Specials",
        nav_menu: "Menu",
        nav_track: "Orders",
        nav_gallery: "Gallery",
        nav_reviews: "Reviews",
        btn_book: "Book Table",
        btn_cart: "Cart",
        hero_badge: "CRAFTED FRESH DAILY IN MADURAI",
        hero_title: "Delicious Food, Happy Moments!",
        hero_subtitle: "Experience artisanal recipes, customizable gourmet dishes, and lightning-fast WhatsApp ordering with live order simulation & loyalty rewards.",
        hero_cta_menu: "Explore Menu",
        hero_cta_table: "Reserve a Table",
        stat_rating: "Customer Rating",
        stat_delivery: "Express Dispatch",
        stat_fresh: "Fresh Ingredients",
        todays_special: "TODAY'S CHEF SPECIAL",
        trending_now: "Trending Now",
        menu_eyebrow: "Curated Culinary Delights",
        menu_title: "Our Popular Menu",
        menu_subtitle: "Customize spice levels, extra cheese, toppings, or pizza sizes. Compare dishes side-by-side or save favorites to your wishlist.",
        filter_all: "All Dishes",
        filter_veg: "Pure Veg",
        filter_nonveg: "Non-Veg",
        recently_viewed: "Recently Viewed Dishes",
        track_title: "Live Order Status Timeline",
        order_history: "Your Order History",
        gallery_title: "Live Kitchen & Dish Gallery",
        reviews_title: "Customer Reviews"
    },
    ta: {
        offer_badge: "சிறப்பு சலுகை",
        offer_text: "10% தள்ளுபடிக்கு FOODIE10 குறியீட்டைப் பயன்படுத்தவும்! சலுகை முடியும் நேரம்:",
        nav_home: "முகப்பு",
        nav_specials: "சிறப்பு உணவுகள்",
        nav_menu: "மெனு",
        nav_track: "ஆர்டர்கள்",
        nav_gallery: "கேலரி",
        nav_reviews: "விமர்சனங்கள்",
        btn_book: "மேசை முன்பதிவு",
        btn_cart: "கூடை",
        hero_badge: "மதுரையில் தினமும் புதிதாக தயாரிக்கப்படுகிறது",
        hero_title: "சுவையான உணவு, மகிழ்ச்சியான தருணங்கள்!",
        hero_subtitle: "உங்களுக்கு பிடித்த வகையில் உணவுகளை மாற்றி, வாட்ஸ்அப் மூலம் உடனடியாக ஆர்டர் செய்யுங்கள்.",
        hero_cta_menu: "மெனுவைப் பார்க்க",
        hero_cta_table: "மேசை முன்பதிவு",
        stat_rating: "வாடிக்கையாளர் மதிப்பீடு",
        stat_delivery: "விரைவான டெலிவரி",
        stat_fresh: "புதிய பொருட்கள்",
        todays_special: "இன்றைய சிறப்பு உணவு",
        trending_now: "பிரபலமான உணவுகள்",
        menu_eyebrow: "சிறப்பு உணவு வகைகள்",
        menu_title: "எங்கள் பிரபலமான மெனு",
        menu_subtitle: "காரம், சீஸ் மற்றும் அளவை உங்கள் விருப்பத்திற்கு ஏற்ப தேர்ந்தெடுக்கவும்.",
        filter_all: "அனைத்து உணவுகள்",
        filter_veg: "சைவம் (Veg)",
        filter_nonveg: "அசைவம் (Non-Veg)",
        recently_viewed: "சமீபத்தில் பார்த்த உணவுகள்",
        track_title: "நேரடி ஆர்டர் நிலை",
        order_history: "முந்தைய ஆர்டர்கள்",
        gallery_title: "சமையலறை & உணவு கேலரி",
        reviews_title: "வாடிக்கையாளர் விமர்சனங்கள்"
    }
};

/* ==================== 2. PERSISTENT STATE (LOCALSTORAGE) ==================== */
let cart = JSON.parse(localStorage.getItem("fh_cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("fh_wishlist")) || [];
let recentlyViewed = JSON.parse(localStorage.getItem("fh_recent")) || [];
let orderHistory = JSON.parse(localStorage.getItem("fh_orders")) || [];
let reviews = JSON.parse(localStorage.getItem("fh_reviews")) || DEFAULT_REVIEWS;
let loyaltyPoints = parseInt(localStorage.getItem("fh_points"), 10) || 150;
let compareList = [];
let currentFilter = "all";
let currentLang = localStorage.getItem("fh_lang") || "en";
let promoApplied = false;
let currentCustomDish = null;
let trackingStageIndex = 0;

/* ==================== 3. INITIALIZATION ==================== */
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initLanguage();
    startCountdownTimer();
    generateQRCode();
    updateLoyaltyUI();
    renderTrending();
    renderReviews();
    renderWishlist();
    renderRecentlyViewed();
    renderOrderHistory();
    renderCart();
    setupStarRatingInput();
    setupEventListeners();

    const resDateInput = document.getElementById("resDate");
    if (resDateInput) {
        resDateInput.valueAsDate = new Date();
    }

    setTimeout(() => {
        document.getElementById("skeletonLoader").classList.add("d-none");
        document.getElementById("foodContainer").classList.remove("d-none");
        renderMenu();
    }, 550);
});

/* ==================== 4. MENU RENDERING, SEARCH, FILTER & SORT ==================== */
function renderMenu() {
    const container = document.getElementById("foodContainer");
    const noResults = document.getElementById("noResultsBox");
    const searchVal = document.getElementById("foodSearchInput").value.trim().toLowerCase();
    const sortVal = document.getElementById("sortSelect").value;

    let filtered = MENU_ITEMS.filter(item => {
        const matchesCategory = currentFilter === "all" || item.category === currentFilter;
        const matchesSearch = item.name.toLowerCase().includes(searchVal) || item.desc.toLowerCase().includes(searchVal);
        return matchesCategory && matchesSearch;
    });

    if (sortVal === "price-asc") filtered.sort((a, b) => a.price - b.price);
    if (sortVal === "price-desc") filtered.sort((a, b) => b.price - a.price);
    if (sortVal === "rating-desc") filtered.sort((a, b) => b.rating - a.rating);

    container.innerHTML = "";

    if (filtered.length === 0) {
        noResults.classList.remove("d-none");
        return;
    }
    noResults.classList.add("d-none");

    filtered.forEach(item => {
        const isWished = wishlist.includes(item.id);
        const isCompared = compareList.includes(item.id);
        const dietBadge = item.category === "veg"
            ? `<span class="diet-dot veg-dot me-1"></span>Veg`
            : `<span class="diet-dot nonveg-dot me-1"></span>Non-Veg`;

        container.innerHTML += `
            <div class="col-sm-6 col-lg-3">
                <div class="food-card">
                    <div class="food-img-wrap" onclick="trackRecentlyViewed(${item.id})" style="cursor:pointer;">
                        <img src="${item.img}" alt="${item.name}">
                        <span class="diet-badge-pill">${dietBadge}</span>
                        <button class="wishlist-fab ${isWished ? "active" : ""}" onclick="event.stopPropagation(); toggleWishlist(${item.id})" title="Save to Wishlist">
                            <i class="bi ${isWished ? "bi-heart-fill" : "bi-heart"}"></i>
                        </button>
                    </div>
                    <div class="p-3 d-flex flex-column flex-grow-1">
                        <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
                            <h6 class="fw-bold mb-0">${item.name}</h6>
                            <span class="badge bg-warning-subtle text-dark fw-bold flex-shrink-0">★ ${item.rating}</span>
                        </div>
                        <p class="small text-muted-custom mb-2 flex-grow-1">${item.desc}</p>
                        <div class="d-flex justify-content-between align-items-center small text-muted-custom mb-3">
                            <span><i class="bi bi-clock me-1"></i>${item.prepTime}</span>
                            <div class="form-check mb-0">
                                <input class="form-check-input" type="checkbox" id="cmp_${item.id}" ${isCompared ? "checked" : ""} onchange="toggleCompare(${item.id})">
                                <label class="form-check-label small" for="cmp_${item.id}">Compare</label>
                            </div>
                        </div>
                        <div class="d-flex justify-content-between align-items-center pt-2 border-top">
                            <span class="fs-5 fw-bold text-accent">₹${item.price}</span>
                            <div class="d-flex gap-1">
                                <button class="btn btn-sm btn-outline-accent rounded-pill px-2" onclick="openCustomizeModal(${item.id})" title="Customize Dish">
                                    <i class="bi bi-sliders"></i>
                                </button>
                                <button class="btn btn-sm btn-accent rounded-pill px-3" onclick="quickAddToCart(${item.id})">
                                    + Add
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
}

function renderTrending() {
    const container = document.getElementById("trendingContainer");
    const trendingItems = MENU_ITEMS.filter(i => i.trending).slice(0, 4);
    container.innerHTML = trendingItems.map(item => `
        <div class="col-sm-6">
            <div class="d-flex align-items-center gap-3 p-2 rounded-3 border h-100">
                <img src="${item.img}" alt="${item.name}" class="rounded-3 object-fit-cover flex-shrink-0" style="width:60px; height:60px;">
                <div class="flex-grow-1 min-w-0">
                    <h6 class="fw-bold small text-truncate mb-0">${item.name}</h6>
                    <span class="text-accent fw-bold small">₹${item.price}</span>
                </div>
                <button class="btn btn-sm btn-accent rounded-circle flex-shrink-0" style="width:32px;height:32px;padding:0;" onclick="quickAddToCart(${item.id})" title="Add to Cart">
                    <i class="bi bi-plus-lg"></i>
                </button>
            </div>
        </div>
    `).join("");
}

function resetFilters() {
    document.getElementById("foodSearchInput").value = "";
    document.getElementById("sortSelect").value = "default";
    currentFilter = "all";
    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.filter === "all");
    });
    renderMenu();
}

/* ==================== 5. FOOD CUSTOMIZATION MODAL ==================== */
function openCustomizeModal(id) {
    const dish = MENU_ITEMS.find(i => i.id === id);
    if (!dish) return;
    currentCustomDish = dish;
    trackRecentlyViewed(id);

    document.getElementById("custDishTitle").innerText = dish.name;
    document.getElementById("custDishImg").src = dish.img;
    document.getElementById("custDishDesc").innerText = dish.desc;
    document.getElementById("custBasePrice").innerText = dish.price;

    const sizeGroup = document.getElementById("pizzaSizeGroup");
    sizeGroup.style.display = dish.isPizza ? "block" : "none";
    document.getElementById("sizeSmall").checked = true;

    document.querySelectorAll(".cust-addon").forEach(cb => cb.checked = false);
    document.getElementById("spiceLevelSelect").value = "Medium";

    updateCustomPrice();
    new bootstrap.Modal(document.getElementById("customizeModal")).show();
}

function updateCustomPrice() {
    if (!currentCustomDish) return 0;
    let total = currentCustomDish.price;

    if (currentCustomDish.isPizza) {
        const selectedSize = document.querySelector('input[name="pizzaSize"]:checked');
        if (selectedSize) total += parseInt(selectedSize.dataset.extra, 10);
    }

    document.querySelectorAll(".cust-addon:checked").forEach(cb => {
        total += parseInt(cb.dataset.price, 10);
    });

    document.getElementById("custCalculatedPrice").innerText = total;
    return total;
}

document.getElementById("confirmCustomAddBtn").addEventListener("click", () => {
    if (!currentCustomDish) return;
    const finalPrice = updateCustomPrice();
    const notes = [];

    if (currentCustomDish.isPizza) {
        const size = document.querySelector('input[name="pizzaSize"]:checked').value;
        notes.push(`Size: ${size}`);
    }
    document.querySelectorAll(".cust-addon:checked").forEach(cb => notes.push(cb.value));
    const spice = document.getElementById("spiceLevelSelect").value;
    notes.push(`Spice: ${spice}`);

    addItemToCart({
        cartKey: `${currentCustomDish.id}_${notes.join("|")}`,
        id: currentCustomDish.id,
        name: currentCustomDish.name,
        price: finalPrice,
        img: currentCustomDish.img,
        customNote: notes.join(" • "),
        qty: 1
    });

    bootstrap.Modal.getInstance(document.getElementById("customizeModal")).hide();
});

/* ==================== 6. CART, PROMO CODE, DELIVERY & WHATSAPP ORDER ==================== */
function quickAddToCart(id) {
    const dish = MENU_ITEMS.find(i => i.id === id);
    if (!dish) return;
    trackRecentlyViewed(id);

    const defaultNote = dish.isPizza ? "Size: Small • Spice: Medium" : "Spice: Medium";
    addItemToCart({
        cartKey: `${dish.id}_default`,
        id: dish.id,
        name: dish.name,
        price: dish.price,
        img: dish.img,
        customNote: defaultNote,
        qty: 1
    });
}

function addItemToCart(newItem) {
    const existing = cart.find(c => c.cartKey === newItem.cartKey);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push(newItem);
    }
    saveCart();
    renderCart();
    showToast(`${newItem.name} added to your order bag!`);
}

function changeCartQty(index, delta) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    saveCart();
    renderCart();
}

function removeCartItem(index) {
    cart.splice(index, 1);
    saveCart();
    renderCart();
}

function saveCart() {
    localStorage.setItem("fh_cart", JSON.stringify(cart));
}

function applyPromoCode() {
    const code = document.getElementById("promoCodeInput").value.trim().toUpperCase();
    const msgEl = document.getElementById("promoStatusMsg");
    if (code === "FOODIE10") {
        promoApplied = true;
        msgEl.innerHTML = `<span class="text-success fw-semibold"><i class="bi bi-check-circle-fill"></i> Code FOODIE10 applied (10% OFF)!</span>`;
        showToast("Promo code FOODIE10 applied!");
    } else {
        promoApplied = false;
        msgEl.innerHTML = `<span class="text-danger">Invalid code. Try <strong>FOODIE10</strong></span>`;
    }
    renderCart();
}

function renderCart() {
    const container = document.getElementById("cartItemsContainer");
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);

    document.getElementById("desktopCartBadge").innerText = totalCount;
    document.getElementById("mobileCartBadge").innerText = totalCount;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="text-center py-5">
                <i class="bi bi-bag-x fs-1 text-muted"></i>
                <p class="text-muted mt-2">Your cart is empty. Add delicious dishes from the menu!</p>
            </div>`;
    } else {
        container.innerHTML = cart.map((item, idx) => `
            <div class="d-flex align-items-center gap-3 p-2 mb-2 rounded-3 border">
                <img src="${item.img}" alt="${item.name}" class="rounded-3 object-fit-cover flex-shrink-0" style="width:56px; height:56px;">
                <div class="flex-grow-1 min-w-0">
                    <h6 class="fw-bold small mb-0 text-truncate">${item.name}</h6>
                    <div class="text-muted" style="font-size:0.74rem;">${item.customNote}</div>
                    <span class="fw-bold text-accent small">₹${item.price * item.qty}</span>
                </div>
                <div class="d-flex align-items-center gap-1 flex-shrink-0">
                    <button class="btn btn-sm btn-outline-secondary px-2 py-0" onclick="changeCartQty(${idx}, -1)">-</button>
                    <span class="fw-bold small px-1">${item.qty}</span>
                    <button class="btn btn-sm btn-outline-secondary px-2 py-0" onclick="changeCartQty(${idx}, 1)">+</button>
                    <button class="btn btn-sm text-danger ms-1 p-0" onclick="removeCartItem(${idx})" aria-label="Remove item"><i class="bi bi-trash"></i></button>
                </div>
            </div>
        `).join("");
    }

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const deliveryFee = subtotal > 0 ? parseInt(document.getElementById("deliveryZoneSelect").value, 10) : 0;
    const promoDiscount = promoApplied && subtotal > 0 ? Math.round(subtotal * 0.1) : 0;

    const maxRedeemableDiscount = Math.min(Math.floor(loyaltyPoints / 10), Math.floor(subtotal * 0.5));
    const pointsUsed = maxRedeemableDiscount * 10;
    document.getElementById("redeemablePointsLabel").innerText = pointsUsed;
    document.getElementById("redeemableDiscountLabel").innerText = maxRedeemableDiscount;

    const usePoints = document.getElementById("redeemPointsSwitch").checked && subtotal > 0;
    const pointsDiscount = usePoints ? maxRedeemableDiscount : 0;

    const grandTotal = Math.max(0, subtotal + deliveryFee - promoDiscount - pointsDiscount);
    const tierRate = loyaltyPoints >= 1000 ? 0.20 : loyaltyPoints >= 500 ? 0.15 : 0.10;
    const pointsEarned = Math.round(subtotal * tierRate);

    document.getElementById("cartSubtotal").innerText = subtotal;
    document.getElementById("cartDeliveryFee").innerText = deliveryFee;
    document.getElementById("cartGrandTotal").innerText = grandTotal;
    document.getElementById("earnedPointsPreview").innerText = pointsEarned;

    const promoRow = document.getElementById("promoDiscountRow");
    if (promoDiscount > 0) {
        promoRow.style.removeProperty("display");
        document.getElementById("cartPromoDiscount").innerText = promoDiscount;
    } else {
        promoRow.style.setProperty("display", "none", "important");
    }

    const ptsRow = document.getElementById("pointsDiscountRow");
    if (pointsDiscount > 0) {
        ptsRow.style.removeProperty("display");
        document.getElementById("cartPointsDiscount").innerText = pointsDiscount;
    } else {
        ptsRow.style.setProperty("display", "none", "important");
    }
}

function placeWhatsAppOrder() {
    if (cart.length === 0) {
        showToast("Please add at least one dish to your cart first!");
        return;
    }

    const subtotal = parseInt(document.getElementById("cartSubtotal").innerText, 10);
    const deliveryFee = parseInt(document.getElementById("cartDeliveryFee").innerText, 10);
    const grandTotal = parseInt(document.getElementById("cartGrandTotal").innerText, 10);
    const pointsEarned = parseInt(document.getElementById("earnedPointsPreview").innerText, 10);
    const usePoints = document.getElementById("redeemPointsSwitch").checked;
    const pointsSpent = usePoints ? parseInt(document.getElementById("redeemablePointsLabel").innerText, 10) : 0;

    loyaltyPoints = Math.max(0, loyaltyPoints - pointsSpent) + pointsEarned;
    localStorage.setItem("fh_points", loyaltyPoints);
    updateLoyaltyUI();

    const orderId = "FH-" + Math.floor(1000 + Math.random() * 9000);
    const orderSummary = {
        id: orderId,
        date: new Date().toLocaleString(),
        items: cart.map(c => `${c.name} x${c.qty} (${c.customNote})`),
        total: grandTotal
    };
    orderHistory.unshift(orderSummary);
    localStorage.setItem("fh_orders", JSON.stringify(orderHistory));
    renderOrderHistory();

    document.getElementById("activeOrderId").innerText = `Order #${orderId}`;
    trackingStageIndex = 0;
    updateTrackingUI();

    let msg = `*New Order — FoodieHub (${orderId})*\n\n`;
    cart.forEach(item => {
        msg += `• *${item.name}* x${item.qty} = ₹${item.price * item.qty}\n  _${item.customNote}_\n`;
    });
    msg += `\nSubtotal: ₹${subtotal}`;
    msg += `\nDelivery: ₹${deliveryFee}`;
    if (promoApplied) msg += `\nPromo (FOODIE10): Applied`;
    if (pointsSpent > 0) msg += `\nPoints Redeemed: ${pointsSpent} pts`;
    msg += `\n*Total Payable: ₹${grandTotal}*`;

    cart = [];
    promoApplied = false;
    document.getElementById("redeemPointsSwitch").checked = false;
    saveCart();
    renderCart();

    const phone = "919597593231";
    const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    showToast(`Order #${orderId} saved! Earned +${pointsEarned} FoodiePts.`);
}

/* ==================== 7. ORDER TRACKING TIMELINE & HISTORY ==================== */
function advanceOrderStage() {
    trackingStageIndex = (trackingStageIndex + 1) % TRACKING_STAGES.length;
    updateTrackingUI();
}

function updateTrackingUI() {
    const steps = document.querySelectorAll(".timeline-step");
    steps.forEach((step, idx) => {
        step.classList.remove("active", "completed");
        if (idx < trackingStageIndex) step.classList.add("completed");
        if (idx === trackingStageIndex) step.classList.add("active");
    });

    const current = TRACKING_STAGES[trackingStageIndex];
    document.getElementById("trackingStatusTitle").innerText = `Status: ${current.title}`;
    document.getElementById("trackingStatusDesc").innerText = current.desc;
}

function renderOrderHistory() {
    const container = document.getElementById("orderHistoryList");
    if (orderHistory.length === 0) {
        container.innerHTML = `<p class="text-muted-custom small mb-0">No past orders yet. Complete an order in your cart to see it saved here!</p>`;
        return;
    }

    container.innerHTML = orderHistory.map(ord => `
        <div class="p-3 mb-2 rounded-3 border">
            <div class="d-flex justify-content-between align-items-center mb-1">
                <strong class="text-accent small">#${ord.id}</strong>
                <span class="badge bg-success-subtle text-success">₹${ord.total}</span>
            </div>
            <div class="small text-muted-custom mb-1">${ord.date}</div>
            <div class="small">${ord.items.join("<br>")}</div>
        </div>
    `).join("");
}

function clearOrderHistory() {
    orderHistory = [];
    localStorage.removeItem("fh_orders");
    renderOrderHistory();
    showToast("Order history cleared.");
}

/* ==================== 8. WISHLIST & RECENTLY VIEWED ==================== */
function toggleWishlist(id) {
    const idx = wishlist.indexOf(id);
    if (idx > -1) {
        wishlist.splice(idx, 1);
        showToast("Removed from Wishlist.");
    } else {
        wishlist.push(id);
        showToast("Saved to your Wishlist!");
    }
    localStorage.setItem("fh_wishlist", JSON.stringify(wishlist));
    renderMenu();
    renderWishlist();
}

function renderWishlist() {
    const badge = document.getElementById("wishlistBadge");
    if (badge) badge.innerText = wishlist.length;

    const container = document.getElementById("wishlistContainer");
    if (wishlist.length === 0) {
        container.innerHTML = `<p class="text-muted text-center mt-5">Your wishlist is empty. Tap the heart icon on any dish to save it!</p>`;
        return;
    }

    container.innerHTML = wishlist.map(id => {
        const item = MENU_ITEMS.find(m => m.id === id);
        if (!item) return "";
        return `
            <div class="d-flex align-items-center gap-3 p-2 mb-2 rounded-3 border">
                <img src="${item.img}" alt="${item.name}" class="rounded-3 object-fit-cover flex-shrink-0" style="width:58px; height:58px;">
                <div class="flex-grow-1 min-w-0">
                    <h6 class="fw-bold small mb-0 text-truncate">${item.name}</h6>
                    <span class="text-accent fw-bold small">₹${item.price}</span>
                </div>
                <button class="btn btn-sm btn-accent rounded-pill flex-shrink-0" onclick="quickAddToCart(${item.id})">+ Cart</button>
                <button class="btn btn-sm btn-outline-danger rounded-circle flex-shrink-0" onclick="toggleWishlist(${item.id})" aria-label="Remove wishlist item"><i class="bi bi-x"></i></button>
            </div>
        `;
    }).join("");
}

function trackRecentlyViewed(id) {
    recentlyViewed = [id, ...recentlyViewed.filter(item => item !== id)].slice(0, 4);
    localStorage.setItem("fh_recent", JSON.stringify(recentlyViewed));
    renderRecentlyViewed();
}

function renderRecentlyViewed() {
    const section = document.getElementById("recentlyViewedSection");
    const container = document.getElementById("recentlyViewedContainer");

    if (recentlyViewed.length === 0) {
        section.classList.add("d-none");
        return;
    }

    section.classList.remove("d-none");
    container.innerHTML = recentlyViewed.map(id => {
        const item = MENU_ITEMS.find(m => m.id === id);
        if (!item) return "";
        return `
            <div class="col-6 col-md-3">
                <div class="p-2 rounded-3 border d-flex align-items-center gap-2 surface-card h-100">
                    <img src="${item.img}" alt="${item.name}" class="rounded-2 object-fit-cover flex-shrink-0" style="width:46px; height:46px;">
                    <div class="min-w-0 flex-grow-1">
                        <div class="fw-bold small text-truncate">${item.name}</div>
                        <div class="text-accent small fw-semibold">₹${item.price}</div>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

function clearRecentlyViewed() {
    recentlyViewed = [];
    localStorage.removeItem("fh_recent");
    renderRecentlyViewed();
}

/* ==================== 9. SIDE-BY-SIDE FOOD COMPARISON ==================== */
function toggleCompare(id) {
    const idx = compareList.indexOf(id);
    if (idx > -1) {
        compareList.splice(idx, 1);
    } else {
        if (compareList.length >= 3) {
            showToast("You can compare up to 3 dishes at once.");
            renderMenu();
            return;
        }
        compareList.push(id);
    }
    document.getElementById("compareCount").innerText = compareList.length;
    renderCompareModal();
}

function renderCompareModal() {
    const body = document.getElementById("compareModalBody");
    if (compareList.length === 0) {
        body.innerHTML = `<p class="text-muted text-center py-4">Select up to 3 dishes using the "Compare" checkbox on menu cards.</p>`;
        return;
    }

    const items = compareList.map(id => MENU_ITEMS.find(m => m.id === id));
    body.innerHTML = `
        <div class="table-responsive">
            <table class="table table-bordered align-middle text-center mb-0">
                <thead>
                    <tr>
                        <th>Feature</th>
                        ${items.map(i => `<th><img src="${i.img}" class="rounded-3 mb-1" style="width:70px;height:55px;object-fit:cover;"><br>${i.name}</th>`).join("")}
                    </tr>
                </thead>
                <tbody>
                    <tr><td><strong>Price</strong></td>${items.map(i => `<td class="fw-bold text-accent">₹${i.price}</td>`).join("")}</tr>
                    <tr><td><strong>Diet Type</strong></td>${items.map(i => `<td>${i.category === "veg" ? "🟢 Pure Veg" : "🔴 Non-Veg"}</td>`).join("")}</tr>
                    <tr><td><strong>Rating</strong></td>${items.map(i => `<td>★ ${i.rating} / 5</td>`).join("")}</tr>
                    <tr><td><strong>Calories</strong></td>${items.map(i => `<td>${i.calories}</td>`).join("")}</tr>
                    <tr><td><strong>Prep Time</strong></td>${items.map(i => `<td>${i.prepTime}</td>`).join("")}</tr>
                    <tr><td><strong>Action</strong></td>${items.map(i => `<td><button class="btn btn-sm btn-accent rounded-pill" onclick="quickAddToCart(${i.id})">+ Add</button></td>`).join("")}</tr>
                </tbody>
            </table>
        </div>
    `;
}

function clearCompare() {
    compareList = [];
    document.getElementById("compareCount").innerText = "0";
    renderMenu();
    renderCompareModal();
}

/* ==================== 10. CUSTOMER REVIEWS & 5-STAR RATING ==================== */
function setupStarRatingInput() {
    const stars = document.querySelectorAll(".star-btn");
    stars.forEach(star => {
        star.addEventListener("click", () => {
            const val = parseInt(star.dataset.rating, 10);
            document.getElementById("selectedRating").value = val;
            stars.forEach(s => {
                const sVal = parseInt(s.dataset.rating, 10);
                s.classList.toggle("bi-star-fill", sVal <= val);
                s.classList.toggle("bi-star", sVal > val);
            });
        });
    });
}

function renderReviews() {
    const container = document.getElementById("reviewsContainer");
    const avg = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);

    document.getElementById("avgRatingValue").innerText = avg;
    document.getElementById("heroAvgRating").innerText = `${avg} ★`;
    document.getElementById("totalReviewsCount").innerText = reviews.length;

    container.innerHTML = reviews.map(rev => `
        <div class="col-md-6">
            <div class="card border-0 shadow-sm rounded-4 p-3 h-100 surface-card">
                <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <div>
                        <h6 class="fw-bold mb-0">${rev.name}</h6>
                        <small class="text-accent fw-semibold">${rev.dish}</small>
                    </div>
                    <span class="text-warning flex-shrink-0">${"★".repeat(rev.rating)}${"☆".repeat(5 - rev.rating)}</span>
                </div>
                <p class="small text-muted-custom mb-2">"${rev.comment}"</p>
                <small class="text-muted-custom mt-auto">${rev.date}</small>
            </div>
        </div>
    `).join("");
}

/* ==================== 11. LOYALTY REWARDS, QR CODE, TIMER & THEME ==================== */
function updateLoyaltyUI() {
    let tier = "Silver";
    let progress = Math.min(100, Math.round((loyaltyPoints / 500) * 100));
    let nextText = `Earn ${Math.max(0, 500 - loyaltyPoints)} more points to unlock Gold Tier!`;

    if (loyaltyPoints >= 1000) {
        tier = "Platinum";
        progress = 100;
        nextText = "You have unlocked our highest Platinum VIP Tier (20% earn rate)!";
    } else if (loyaltyPoints >= 500) {
        tier = "Gold";
        progress = Math.min(100, Math.round(((loyaltyPoints - 500) / 500) * 100));
        nextText = `Earn ${1000 - loyaltyPoints} more points to unlock Platinum Tier!`;
    }

    document.getElementById("navPoints").innerText = loyaltyPoints;
    document.getElementById("navTierBadge").innerText = tier;
    document.getElementById("modalPointsBalance").innerText = loyaltyPoints;
    document.getElementById("modalTierBadge").innerText = `${tier.toUpperCase()} MEMBER`;
    document.getElementById("tierProgressBar").style.width = `${progress}%`;
    document.getElementById("tierProgressText").innerText = nextText;
}

function generateQRCode() {
    const menuUrl = window.location.href.split("#")[0] + "#menu";
    const qrApi = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(menuUrl)}`;
    document.getElementById("qrCodeImage").src = qrApi;
}

function startCountdownTimer() {
    let totalSeconds = 2 * 3600 + 45 * 60;
    setInterval(() => {
        if (totalSeconds <= 0) totalSeconds = 3 * 3600;
        totalSeconds--;
        const h = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
        const m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
        const s = String(totalSeconds % 60).padStart(2, "0");
        document.getElementById("cdHours").innerText = h;
        document.getElementById("cdMins").innerText = m;
        document.getElementById("cdSecs").innerText = s;
    }, 1000);
}

function initTheme() {
    const savedTheme = localStorage.getItem("fh_theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
    updateThemeIcons(savedTheme);
}

function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("fh_theme", next);
    updateThemeIcons(next);
}

function updateThemeIcons(theme) {
    const iconClass = theme === "dark" ? "bi-sun-fill text-warning" : "bi-moon-stars-fill";
    document.getElementById("themeToggleDesktop").innerHTML = `<i class="bi ${iconClass}"></i>`;
    document.getElementById("themeToggleMobile").innerHTML = `<i class="bi ${iconClass}"></i>`;
}

function initLanguage() {
    applyTranslations(currentLang);
}

function toggleLanguage() {
    currentLang = currentLang === "en" ? "ta" : "en";
    localStorage.setItem("fh_lang", currentLang);
    applyTranslations(currentLang);
}

function applyTranslations(lang) {
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) el.innerText = dict[key];
    });
    const btnLabel = lang === "en" ? "தமிழ்" : "English";
    document.getElementById("langToggleDesktop").innerText = btnLabel;
    document.getElementById("langToggleMobile").innerText = btnLabel;
}

/* ==================== 12. LIGHTBOX, TOASTS & EVENT LISTENERS ==================== */
function openLightbox(src, title) {
    document.getElementById("lightboxImg").src = src;
    document.getElementById("lightboxTitle").innerText = title;
    new bootstrap.Modal(document.getElementById("lightboxModal")).show();
}

function showToast(message) {
    const container = document.getElementById("toastContainer");
    const toastEl = document.createElement("div");
    toastEl.className = "toast align-items-center text-bg-dark border-0 show mb-2";
    toastEl.innerHTML = `
        <div class="d-flex">
            <div class="toast-body"><i class="bi bi-check-circle-fill text-warning me-2"></i>${message}</div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
    `;
    container.appendChild(toastEl);
    setTimeout(() => toastEl.remove(), 3200);
}

function setupEventListeners() {
    const searchInput = document.getElementById("foodSearchInput");
    const clearBtn = document.getElementById("clearSearchBtn");
    searchInput.addEventListener("input", () => {
        clearBtn.classList.toggle("d-none", searchInput.value.length === 0);
        renderMenu();
    });
    clearBtn.addEventListener("click", () => {
        searchInput.value = "";
        clearBtn.classList.add("d-none");
        renderMenu();
    });

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentFilter = btn.dataset.filter;
            renderMenu();
        });
    });

    document.getElementById("sortSelect").addEventListener("change", renderMenu);

    document.getElementById("themeToggleDesktop").addEventListener("click", toggleTheme);
    document.getElementById("themeToggleMobile").addEventListener("click", toggleTheme);
    document.getElementById("langToggleDesktop").addEventListener("click", toggleLanguage);
    document.getElementById("langToggleMobile").addEventListener("click", toggleLanguage);

    document.getElementById("reviewForm").addEventListener("submit", e => {
        e.preventDefault();
        const newReview = {
            name: document.getElementById("reviewerName").value.trim(),
            dish: document.getElementById("reviewedDish").value.trim(),
            rating: parseInt(document.getElementById("selectedRating").value, 10),
            comment: document.getElementById("reviewComment").value.trim(),
            date: "Just now"
        };
        reviews.unshift(newReview);
        localStorage.setItem("fh_reviews", JSON.stringify(reviews));
        renderReviews();
        e.target.reset();
        showToast("Thank you! Your review has been published.");
    });

    document.getElementById("reservationForm").addEventListener("submit", e => {
        e.preventDefault();
        const name = document.getElementById("resName").value;
        const guests = document.getElementById("resGuests").value;
        const date = document.getElementById("resDate").value;
        const time = document.getElementById("resTime").value;
        const msg = `*Table Reservation — FoodieHub*\nName: ${name}\nGuests: ${guests}\nDate: ${date}\nTime: ${time}`;
        window.open(`https://wa.me/919597593231?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
        bootstrap.Modal.getInstance(document.getElementById("reservationModal")).hide();
        showToast("Opening WhatsApp to confirm your table reservation!");
    });

    document.getElementById("contactForm").addEventListener("submit", e => {
        e.preventDefault();
        const name = document.getElementById("contactName").value;
        showToast(`Thank you ${name}! Your message has been received.`);
        e.target.reset();
    });
}