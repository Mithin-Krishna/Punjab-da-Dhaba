const menuItems = [
    {
        id: 1,
        name: "Amritsari Kulcha & Chole",
        category: "street",
        type: "veg",
        price: 180,
        spice: 3,
        prepTime: 15,
        calories: 520,
        image: "assets/images/chole-kulche.jpg",
        badge: "Street Star",
        description: "Crispy stuffed kulchas paired with smoky chickpea curry and onion relish."
    },
    {
        id: 2,
        name: "Paneer Butter Masala",
        category: "curries",
        type: "veg",
        price: 260,
        spice: 2,
        prepTime: 18,
        calories: 610,
        image: "assets/images/paneer-masala.jpg",
        badge: "Creamy Favorite",
        description: "Fresh paneer cubes folded into a silky tomato-cashew gravy finished with butter."
    },
    {
        id: 3,
        name: "Dal Makhani",
        category: "curries",
        type: "veg",
        price: 220,
        spice: 2,
        prepTime: 16,
        calories: 430,
        image: "assets/images/dal-makhani.jpg",
        badge: "Slow Cooked",
        description: "Overnight black lentils with butter, cream, and a gentle charcoal finish."
    },
    {
        id: 4,
        name: "Butter Chicken",
        category: "curries",
        type: "non-veg",
        price: 320,
        spice: 3,
        prepTime: 20,
        calories: 670,
        image: "assets/images/butter-chicken.jpg",
        badge: "Chef Pick",
        description: "Tandoor-roasted chicken simmered in our signature makhani gravy."
    },
    {
        id: 5,
        name: "Tandoori Chicken (Half)",
        category: "tandoor",
        type: "non-veg",
        price: 290,
        spice: 4,
        prepTime: 22,
        calories: 540,
        image: "assets/images/tandoori-chicken.jpg",
        badge: "Smoky Grill",
        description: "Bone-in chicken marinated in yogurt, red chilli, and roasted over fire."
    },
    {
        id: 6,
        name: "Mutton Rogan Josh",
        category: "curries",
        type: "non-veg",
        price: 380,
        spice: 4,
        prepTime: 24,
        calories: 720,
        image: "assets/images/rogan-josh.jpg",
        badge: "Bold Spice",
        description: "Tender mutton in an aromatic Kashmiri-style gravy layered with warming spices."
    },
    {
        id: 7,
        name: "Samosa Chaat",
        category: "street",
        type: "veg",
        price: 120,
        spice: 2,
        prepTime: 10,
        calories: 310,
        image: "assets/images/samosa-chaat.jpg",
        badge: "Snack Stop",
        description: "Crushed samosas with yogurt, mint chutney, tamarind, and masala crunch."
    },
    {
        id: 8,
        name: "Sarson Ka Saag & Makki Roti",
        category: "comfort",
        type: "veg",
        price: 250,
        spice: 2,
        prepTime: 19,
        calories: 480,
        image: "assets/images/makki-roti.jpeg",
        badge: "Punjab Classic",
        description: "Mustard greens with corn rotis, white butter, and jaggery on the side."
    },
    {
        id: 9,
        name: "Rajma Chawal Bowl",
        category: "comfort",
        type: "veg",
        price: 190,
        spice: 2,
        prepTime: 13,
        calories: 470,
        image: "assets/images/rajma-chawal.jpg",
        badge: "Comfort Bowl",
        description: "Kidney bean masala ladled over steaming basmati rice for a homestyle meal."
    },
    {
        id: 10,
        name: "Garlic Butter Naan",
        category: "breads",
        type: "veg",
        price: 65,
        spice: 1,
        prepTime: 6,
        calories: 210,
        image: "assets/images/butter-naan.jpg",
        badge: "Tandoor Bread",
        description: "Soft, blistered naan brushed with butter, garlic, and coriander."
    },
    {
        id: 11,
        name: "Mutton Seekh Kebab",
        category: "tandoor",
        type: "non-veg",
        price: 310,
        spice: 4,
        prepTime: 17,
        calories: 560,
        image: "assets/images/mutton-seekh.jpg",
        badge: "Fire Roast",
        description: "Juicy minced mutton skewers packed with coriander, green chilli, and smoke."
    },
    {
        id: 12,
        name: "Patiala Lassi",
        category: "drinks",
        type: "veg",
        price: 90,
        spice: 1,
        prepTime: 5,
        calories: 260,
        image: "assets/images/lassi.jpg",
        badge: "Cooler",
        description: "A thick and chilled yogurt drink crowned with malai for a classic finish."
    },
    {
        id: 13,
        name: "Masala Chaas",
        category: "drinks",
        type: "veg",
        price: 70,
        spice: 1,
        prepTime: 5,
        calories: 120,
        image: "assets/images/masala-chaas.jpg",
        badge: "Summer Saver",
        description: "Refreshing buttermilk brightened with cumin, mint, and roasted chilli."
    },
    {
        id: 14,
        name: "Gulab Jamun",
        category: "desserts",
        type: "veg",
        price: 100,
        spice: 1,
        prepTime: 8,
        calories: 330,
        image: "assets/images/gulab-jamun.jpg",
        badge: "Sweet End",
        description: "Warm syrup-soaked dumplings with saffron perfume and soft cardamom notes."
    },
    {
        id: 15,
        name: "Gajar Ka Halwa",
        category: "desserts",
        type: "veg",
        price: 140,
        spice: 1,
        prepTime: 12,
        calories: 350,
        image: "assets/images/gajar-halwa.jpg",
        badge: "Winter Dessert",
        description: "Slow-cooked carrot halwa finished with khoya, ghee, and toasted nuts."
    }
];

const teamMembers = [
    {
        name: "Chef Harpreet Singh",
        role: "Head Chef",
        bio: "Brings Amritsar's tandoor traditions and old-school spice balancing to every service.",
        accent: "Spice Memory"
    },
    {
        name: "Aman Kaur",
        role: "General Manager",
        bio: "Shapes the dining room experience so every table feels like a family gathering.",
        accent: "Warm Hospitality"
    },
    {
        name: "Rahul Sharma",
        role: "Maitre D'",
        bio: "Guides guests through pairings, portions, and celebratory meals with ease.",
        accent: "Guest Care"
    }
];

const storyMilestones = [
    {
        year: "2015",
        title: "A 4-table start on OMR",
        description: "Punjab da Dhaba opened as a tiny family kitchen built around handwritten recipes and a clay tandoor."
    },
    {
        year: "2018",
        title: "Chennai regulars made it home",
        description: "Weeknight office crowds and homesick students turned the dhaba into a local comfort stop."
    },
    {
        year: "2022",
        title: "Seasonal menu experiments",
        description: "We expanded into rotating desserts, festival thalis, and curated lassi pairings."
    },
    {
        year: "Today",
        title: "A lively North Indian retreat",
        description: "The same family recipes now power a fuller dining experience with smarter service and richer storytelling."
    }
];

const testimonials = [
    {
        quote: "The butter chicken tastes like it came straight out of a dhaba near Ludhiana. Chennai needed this.",
        guest: "Shreya Menon",
        visit: "Weekend dinner"
    },
    {
        quote: "The filters made it easy for our group to narrow down exactly what we wanted before we arrived.",
        guest: "Arjun Kapur",
        visit: "Family lunch"
    },
    {
        quote: "From the chaas to the gajar halwa, my taste buds now feels as alive as the restaurant itself.",
        guest: "Divya Raman",
        visit: "First-time guest"
    }
];

const categoryLabels = {
    all: "All dishes",
    street: "Street bites",
    curries: "Curries",
    tandoor: "Tandoor",
    comfort: "Comfort bowls",
    breads: "Breads",
    drinks: "Drinks",
    desserts: "Desserts"
};

const menuState = {
    search: "",
    category: "all",
    type: "all",
    sort: "featured"
};
let reservationSuccessTimeoutId = null;

document.addEventListener("DOMContentLoaded", initializeSite);

function initializeSite() {
    markActiveNav();
    setFooterYear();
    setServiceStatus();
    renderHomePage();
    renderAboutPage();
    renderMenuPage();
    renderContactPage();
}

function markActiveNav() {
    const page = document.body.dataset.page;
    document.querySelectorAll("[data-nav]").forEach((link) => {
        link.classList.toggle("active", link.dataset.nav === page);
    });
}

function setFooterYear() {
    const yearNode = document.getElementById("footerYear");
    if (yearNode) {
        yearNode.textContent = new Date().getFullYear();
    }
}

function setServiceStatus() {
    const status = getServiceStatus();
    const badge = document.getElementById("serviceStatusBadge");
    const copy = document.getElementById("serviceStatusCopy");
    const contactBadge = document.getElementById("contactStatusBadge");
    const contactCopy = document.getElementById("contactStatusCopy");

    [badge, contactBadge].forEach((node) => {
        if (!node) {
            return;
        }
        node.textContent = status.label;
        node.className = `badge rounded-pill status-pill ${status.open ? "text-bg-success" : "text-bg-danger"}`;
    });

    [copy, contactCopy].forEach((node) => {
        if (node) {
            node.textContent = status.message;
        }
    });
}

function getServiceStatus(now = new Date()) {
    const minutesNow = now.getHours() * 60 + now.getMinutes();
    const weekend = now.getDay() === 0 || now.getDay() === 6;
    const openMinutes = 11 * 60;
    const closeMinutes = weekend ? 23 * 60 + 30 : 22 * 60 + 30;

    if (minutesNow >= openMinutes && minutesNow < closeMinutes) {
        const remaining = closeMinutes - minutesNow;
        const closingHour = weekend ? "11:30 PM" : "10:30 PM";
        if (remaining <= 60) {
            return {
                open: true,
                label: "Closing Soon",
                message: `Last call for the kitchen is in ${remaining} minutes. Plan for a ${closingHour} close.`
            };
        }
        return {
            open: true,
            label: "Open Now",
            message: `Fresh rotis, curries, and desserts are being served right now until ${closingHour}.`
        };
    }

    return {
        open: false,
        label: "Currently Closed",
        message: "We reopen daily at 11:00 AM with the full lunch menu and chilled lassi."
    };
}

function renderHomePage() {
    const statsRow = document.getElementById("homeStats");
    if (!statsRow) {
        return;
    }

    renderHomeStats();
    renderSpecialDish(getSpecialDishByDay());
    renderFeaturedDishes();
    renderTestimonials();

    const shuffleButton = document.getElementById("shuffleSpecial");
    if (shuffleButton) {
        shuffleButton.addEventListener("click", () => {
            const randomIndex = Math.floor(Math.random() * menuItems.length);
            renderSpecialDish(menuItems[randomIndex]);
        });
    }
}

function renderHomeStats() {
    const statsRow = document.getElementById("homeStats");
    if (!statsRow) {
        return;
    }

    const averagePrice = Math.round(menuItems.reduce((sum, item) => sum + item.price, 0) / menuItems.length);
    const vegCount = menuItems.filter((item) => item.type === "veg").length;
    const metrics = [
        { label: "Signature dishes", value: String(menuItems.length).padStart(2, "0") },
        { label: "Vegetarian picks", value: String(vegCount).padStart(2, "0") },
        { label: "Avg. ticket", value: `Rs. ${averagePrice}` },
        { label: "Years of story", value: "11+" }
    ];

    statsRow.innerHTML = metrics.map((metric, index) => `
        <div class="col-sm-6 col-xl-3">
            <div class="metric-card stagger-card" style="--delay:${index * 0.08}s;">
                <p class="metric-value mb-1">${metric.value}</p>
                <p class="metric-label mb-0">${metric.label}</p>
            </div>
        </div>
    `).join("");
}

function renderSpecialDish(item) {
    const target = document.getElementById("specialSpotlight");
    if (!target || !item) {
        return;
    }

    target.innerHTML = `
        <div class="row g-0 align-items-stretch">
            <div class="col-lg-5">
                <img src="${item.image}" class="img-fluid spotlight-image" alt="${item.name}">
            </div>
            <div class="col-lg-7">
                <div class="spotlight-copy h-100 d-flex flex-column">
                    <span class="eyebrow">${item.badge}</span>
                    <h3 class="display-heading h2 mt-2">${item.name}</h3>
                    <p class="muted-copy">${item.description}</p>
                    <div class="d-flex flex-wrap gap-2 mb-3">
                        <span class="badge rounded-pill text-bg-light">Category: ${categoryLabels[item.category]}</span>
                        <span class="badge rounded-pill text-bg-light">${item.type === "veg" ? "Vegetarian" : "Non-vegetarian"}</span>
                        <span class="badge rounded-pill text-bg-light">Prep: ${item.prepTime} mins</span>
                    </div>
                    <div class="d-flex align-items-center justify-content-between mt-auto">
                        <div>
                            <p class="small text-uppercase mb-1">Recommended price</p>
                            <p class="spotlight-price mb-0">Rs. ${item.price}</p>
                        </div>
                        <a class="btn btn-warning btn-lg rounded-pill px-4" href="menu.html">Explore full menu</a>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function getSpecialDishByDay() {
    return menuItems[new Date().getDay() % menuItems.length];
}

function renderFeaturedDishes() {
    const grid = document.getElementById("featuredGrid");
    if (!grid) {
        return;
    }

    const featured = [...menuItems]
        .sort((left, right) => right.price - left.price)
        .slice(0, 3);

    grid.innerHTML = featured.map((item, index) => `
        <div class="col-md-6 col-xl-4">
            <article class="feature-tile stagger-card h-100" style="--delay:${index * 0.1}s;">
                <img src="${item.image}" class="feature-image" alt="${item.name}">
                <div class="p-4 d-flex flex-column h-100">
                    <div class="d-flex justify-content-between align-items-start gap-3 mb-3">
                        <div>
                            <span class="eyebrow">${item.badge}</span>
                            <h3 class="h4 mt-2 mb-1">${item.name}</h3>
                        </div>
                        <span class="badge rounded-pill ${item.type === "veg" ? "text-bg-success" : "text-bg-danger"}">${item.type === "veg" ? "Veg" : "Non-veg"}</span>
                    </div>
                    <p class="muted-copy flex-grow-1">${item.description}</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <strong>Rs. ${item.price}</strong>
                        <span class="small text-body-secondary">${item.calories} cal</span>
                    </div>
                </div>
            </article>
        </div>
    `).join("");
}

function renderTestimonials() {
    const indicators = document.getElementById("testimonialIndicators");
    const inner = document.getElementById("testimonialInner");
    if (!indicators || !inner) {
        return;
    }

    indicators.innerHTML = testimonials.map((_, index) => `
        <button type="button" data-bs-target="#guestVoices" data-bs-slide-to="${index}" class="${index === 0 ? "active" : ""}" aria-current="${index === 0 ? "true" : "false"}" aria-label="Slide ${index + 1}"></button>
    `).join("");

    inner.innerHTML = testimonials.map((item, index) => `
        <div class="carousel-item ${index === 0 ? "active" : ""}">
            <div class="testimonial-card">
                <p class="testimonial-mark mb-3">Guest note</p>
                <p class="fs-4 mb-4">"${item.quote}"</p>
                <div class="d-flex flex-column">
                    <strong>${item.guest}</strong>
                    <span class="text-body-secondary">${item.visit}</span>
                </div>
            </div>
        </div>
    `).join("");
}

function renderAboutPage() {
    const timeline = document.getElementById("timelineList");
    const teamGrid = document.getElementById("teamGrid");
    if (!timeline || !teamGrid) {
        return;
    }

    timeline.innerHTML = storyMilestones.map((entry, index) => `
        <div class="col-md-6">
            <article class="timeline-card stagger-card" style="--delay:${index * 0.08}s;">
                <span class="timeline-year">${entry.year}</span>
                <h3 class="h4 mt-3">${entry.title}</h3>
                <p class="mb-0 muted-copy">${entry.description}</p>
            </article>
        </div>
    `).join("");

    teamGrid.innerHTML = teamMembers.map((member, index) => `
        <div class="col-md-6 col-xl-4">
            <article class="team-card stagger-card h-100" style="--delay:${index * 0.1}s;">
                <p class="eyebrow mb-2">${member.accent}</p>
                <h3 class="h4 mb-1">${member.name}</h3>
                <p class="small text-uppercase text-body-secondary mb-3">${member.role}</p>
                <p class="muted-copy mb-0">${member.bio}</p>
            </article>
        </div>
    `).join("");
}

function renderMenuPage() {
    const grid = document.getElementById("menuGrid");
    if (!grid) {
        return;
    }

    renderCategoryFilters();
    bindMenuControls();
    renderMenuResults();
    bindMenuGridActions();
}

function renderCategoryFilters() {
    const wrapper = document.getElementById("categoryFilters");
    if (!wrapper) {
        return;
    }

    wrapper.innerHTML = Object.entries(categoryLabels).map(([value, label]) => `
        <button type="button" class="btn ${menuState.category === value ? "btn-dark" : "btn-outline-dark"} rounded-pill menu-filter-btn" data-category="${value}">
            ${label}
        </button>
    `).join("");
}

function bindMenuControls() {
    const search = document.getElementById("menuSearch");
    const typeFilter = document.getElementById("typeFilter");
    const sortSelect = document.getElementById("sortBy");
    const clearButton = document.getElementById("clearFilters");
    const filterBar = document.getElementById("categoryFilters");

    if (search) {
        search.addEventListener("input", (event) => {
            menuState.search = event.target.value.trim().toLowerCase();
            renderMenuResults();
        });
    }

    if (typeFilter) {
        typeFilter.addEventListener("change", (event) => {
            menuState.type = event.target.value;
            renderMenuResults();
        });
    }

    if (sortSelect) {
        sortSelect.addEventListener("change", (event) => {
            menuState.sort = event.target.value;
            renderMenuResults();
        });
    }

    if (clearButton) {
        clearButton.addEventListener("click", () => {
            menuState.search = "";
            menuState.category = "all";
            menuState.type = "all";
            menuState.sort = "featured";
            if (search) {
                search.value = "";
            }
            if (typeFilter) {
                typeFilter.value = "all";
            }
            if (sortSelect) {
                sortSelect.value = "featured";
            }
            renderCategoryFilters();
            renderMenuResults();
        });
    }

    if (filterBar) {
        filterBar.addEventListener("click", (event) => {
            const button = event.target.closest("[data-category]");
            if (!button) {
                return;
            }
            menuState.category = button.dataset.category;
            renderCategoryFilters();
            renderMenuResults();
        });
    }
}

function bindMenuGridActions() {
    const grid = document.getElementById("menuGrid");
    if (!grid) {
        return;
    }

    grid.addEventListener("click", (event) => {
        const actionButton = event.target.closest("[data-action]");
        if (!actionButton) {
            return;
        }

        const itemId = Number(actionButton.dataset.itemId);
        if (actionButton.dataset.action === "details") {
            openMenuModal(itemId);
        }
    });
}

function renderMenuResults() {
    const grid = document.getElementById("menuGrid");
    const summaryCount = document.getElementById("menuResultCount");
    const summaryAverage = document.getElementById("menuAveragePrice");
    if (!grid) {
        return;
    }

    let results = menuItems.filter((item) => {
        const matchesSearch = !menuState.search || item.name.toLowerCase().includes(menuState.search) || item.description.toLowerCase().includes(menuState.search);
        const matchesCategory = menuState.category === "all" || item.category === menuState.category;
        const matchesType = menuState.type === "all" || item.type === menuState.type;
        return matchesSearch && matchesCategory && matchesType;
    });

    if (menuState.sort === "price-low") {
        results = [...results].sort((left, right) => left.price - right.price);
    } else if (menuState.sort === "price-high") {
        results = [...results].sort((left, right) => right.price - left.price);
    } else if (menuState.sort === "spice-high") {
        results = [...results].sort((left, right) => right.spice - left.spice);
    }

    grid.innerHTML = results.map((item, index) => {
        return `
            <div class="col-sm-6 col-xl-4" data-card-id="${item.id}">
                <article class="menu-card stagger-card h-100" style="--delay:${index * 0.05}s;">
                    <div class="position-relative">
                        <img src="${item.image}" class="menu-card-image" alt="${item.name}">
                        <span class="badge rounded-pill ${item.type === "veg" ? "text-bg-success" : "text-bg-danger"} menu-type-badge">${item.type === "veg" ? "Veg" : "Non-veg"}</span>
                    </div>
                    <div class="p-4 d-flex flex-column h-100">
                        <div class="d-flex justify-content-between align-items-start gap-3 mb-3">
                            <div>
                                <p class="eyebrow mb-2">${item.badge}</p>
                                <h3 class="h5 mb-1">${item.name}</h3>
                            </div>
                            <strong>Rs. ${item.price}</strong>
                        </div>
                        <p class="muted-copy">${item.description}</p>
                        <div class="menu-meta d-flex flex-wrap gap-2 mt-auto mb-3">
                            <span class="badge text-bg-light">Spice: ${getSpiceLabel(item.spice)}</span>
                            <span class="badge text-bg-light">${item.prepTime} mins</span>
                            <span class="badge text-bg-light">${item.calories} cal</span>
                        </div>
                        <button type="button" class="btn btn-outline-dark mt-auto" data-action="details" data-item-id="${item.id}">
                            Quick view
                        </button>
                    </div>
                </article>
            </div>
        `;
    }).join("");

    if (!results.length) {
        grid.innerHTML = `
            <div class="col-12">
                <div class="empty-state text-center">
                    <p class="eyebrow mb-2">No dishes matched</p>
                    <h3 class="h4">Try a different keyword or reset the filters.</h3>
                </div>
            </div>
        `;
    }

    if (summaryCount) {
        summaryCount.textContent = String(results.length).padStart(2, "0");
    }

    if (summaryAverage) {
        const average = results.length ? Math.round(results.reduce((sum, item) => sum + item.price, 0) / results.length) : 0;
        summaryAverage.textContent = `Rs. ${average}`;
    }
}

function getSpiceLabel(level) {
    if (level >= 4) {
        return "Bold";
    }
    if (level === 3) {
        return "Medium";
    }
    return "Mild";
}

function openMenuModal(itemId) {
    const item = menuItems.find((dish) => dish.id === itemId);
    const title = document.getElementById("dishModalLabel");
    const body = document.getElementById("dishModalBody");
    const modalElement = document.getElementById("dishModal");
    if (!item || !title || !body || !modalElement) {
        return;
    }

    title.textContent = item.name;
    body.innerHTML = `
        <img src="${item.image}" class="img-fluid rounded-4 mb-4" alt="${item.name}">
        <p class="muted-copy">${item.description}</p>
        <div class="row g-3">
            <div class="col-sm-6">
                <div class="detail-chip">Category: ${categoryLabels[item.category]}</div>
            </div>
            <div class="col-sm-6">
                <div class="detail-chip">Style: ${item.type === "veg" ? "Vegetarian" : "Non-vegetarian"}</div>
            </div>
            <div class="col-sm-6">
                <div class="detail-chip">Spice level: ${getSpiceLabel(item.spice)}</div>
            </div>
            <div class="col-sm-6">
                <div class="detail-chip">Ready in: ${item.prepTime} mins</div>
            </div>
        </div>
    `;

    const modal = bootstrap.Modal.getOrCreateInstance(modalElement);
    modal.show();
}

function renderContactPage() {
    const form = document.getElementById("reservationForm");
    if (!form) {
        return;
    }

    setMinDate();
    bindReservationPreview(form);

    form.addEventListener("input", () => {
        updateReservationPreview(form);
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        event.stopPropagation();

        const valid = validateReservationForm(form);
        form.classList.add("was-validated");

        if (!valid) {
            return;
        }

        const reservation = serializeReservation(form);
        showReservationSuccess(reservation);
        form.reset();
        form.classList.remove("was-validated");
        setMinDate();
        updateReservationPreview(form);
    });

    updateReservationPreview(form);
}

function setMinDate() {
    const dateInput = document.getElementById("visitDate");
    if (!dateInput) {
        return;
    }

    const today = new Date();
    const isoDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
    dateInput.min = isoDate;
}

function showReservationSuccess(reservation) {
    const successNode = document.getElementById("reservationSuccessMessage");
    if (!successNode) {
        return;
    }

    const guestName = reservation.name || "Guest";
    const visitLabel = reservation.dateLabel && reservation.time
        ? `${reservation.dateLabel} at ${reservation.time}`
        : "your selected time";

    successNode.textContent = `Reservation successful for ${guestName}. Your table is booked for ${visitLabel}.`;
    successNode.hidden = false;

    if (reservationSuccessTimeoutId) {
        clearTimeout(reservationSuccessTimeoutId);
    }

    reservationSuccessTimeoutId = window.setTimeout(() => {
        successNode.hidden = true;
        reservationSuccessTimeoutId = null;
    }, 4000);
}

function bindReservationPreview(form) {
    const notes = document.getElementById("requestCount");
    const requestField = form.querySelector("#message");
    if (!notes || !requestField) {
        return;
    }

    requestField.addEventListener("input", () => {
        notes.textContent = `${requestField.value.length}/180`;
    });
}

function updateReservationPreview(form) {
    const data = serializeReservation(form, false);
    const nameNode = document.getElementById("previewName");
    const dateNode = document.getElementById("previewDate");
    const guestsNode = document.getElementById("previewGuests");
    const budgetNode = document.getElementById("previewBudget");
    const moodNode = document.getElementById("previewMood");
    const requestCount = document.getElementById("requestCount");

    if (nameNode) {
        nameNode.textContent = data.name || "Guest name";
    }
    if (dateNode) {
        const dateText = data.dateLabel ? `${data.dateLabel} at ${data.time}` : "Choose a date and time";
        dateNode.textContent = dateText;
    }
    if (guestsNode) {
        guestsNode.textContent = data.guests ? `${data.guests} guests` : "Add party size";
    }
    if (budgetNode) {
        const estimated = data.guests ? data.guests * 320 : 0;
        budgetNode.textContent = estimated ? `Approx. Rs. ${estimated}` : "Budget updates here";
    }
    if (moodNode) {
        moodNode.textContent = pickDiningMood(data.guests, data.occasion);
    }

    if (requestCount) {
        requestCount.textContent = `${data.message.length}/180`;
    }
}

function pickDiningMood(guests, occasion) {
    if (occasion === "celebration") {
        return "Celebrate with desserts and a shared tandoor platter.";
    }
    if (Number(guests) >= 6) {
        return "Large table detected. Pre-planning curries and breads is a smart move.";
    }
    if (occasion === "business") {
        return "A calmer lunch slot and lighter menu pairing will work best.";
    }
    return "A relaxed dhaba-style meal with one drink and one signature main per guest works well.";
}

function validateReservationForm(form) {
    const name = form.querySelector("#name");
    const phone = form.querySelector("#phone");
    const date = form.querySelector("#visitDate");
    const guests = form.querySelector("#guests");

    const phoneValid = /^[6-9][0-9]{9}$/.test(phone.value.trim());
    phone.setCustomValidity(phoneValid ? "" : "Enter a valid 10-digit Indian mobile number.");

    const nameValid = name.value.trim().length >= 3;
    name.setCustomValidity(nameValid ? "" : "Enter at least 3 characters.");

    const guestCount = Number(guests.value);
    const guestValid = guestCount >= 1 && guestCount <= 12;
    guests.setCustomValidity(guestValid ? "" : "Guest count must be between 1 and 12.");

    const selectedDate = date.value ? new Date(`${date.value}T00:00:00`) : null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dateValid = Boolean(selectedDate) && selectedDate >= today;
    date.setCustomValidity(dateValid ? "" : "Choose today or a future date.");

    return form.checkValidity();
}

function serializeReservation(form, includeValidationDefaults = true) {
    const formData = new FormData(form);
    const dateValue = String(formData.get("visitDate") || "");
    const formattedDate = dateValue
        ? new Date(`${dateValue}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
        : "";

    return {
        name: String(formData.get("name") || "").trim(),
        email: String(formData.get("email") || "").trim(),
        phone: String(formData.get("phone") || "").trim(),
        date: dateValue,
        dateLabel: formattedDate,
        time: String(formData.get("visitTime") || (includeValidationDefaults ? "7:30 PM" : "")).trim(),
        guests: Number(formData.get("guests") || 0),
        occasion: String(formData.get("occasion") || "").trim(),
        message: String(formData.get("message") || "").trim()
    };
}
