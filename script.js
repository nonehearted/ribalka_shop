// ========== PRODUCT DATA ==========
const products = [
    // УДИЛИЩА
    {
        id: 1,
        name: "CARBON ROD 01",
        price: 2100,
        desc: "УЛЬТРАЛЕГКОЕ УДИЛИЩЕ ИЗ УГЛЕРОДА.",
        mat: "T1100G CARBON",
        weight: "180Г",
        category: "rods",
        image: "./img/29355.970.png"
    },
    {
        id: 2,
        name: "TITAN SPIN PRO",
        price: 3500,
        desc: "ПРОФЕССИОНАЛЬНЫЙ СПИННИНГ С ТИТАНОВЫМИ КОЛЬЦАМИ.",
        mat: "ТИТАН + УГЛЕРОД",
        weight: "165Г",
        category: "rods",
        image: "./img/29355.970.png"
    },
    {
        id: 3,
        name: "FEEDER ALPHA",
        price: 2800,
        desc: "ФИДЕРНОЕ УДИЛИЩЕ ДЛЯ ДАЛЬНЕГО ЗАБРОСА.",
        mat: "IM12 ГРАФИТ",
        weight: "220Г",
        category: "rods",
        image: "./img/29355.970.png"
    },
    {
        id: 4,
        name: "MICRO ULTRA",
        price: 1900,
        desc: "КОМПАКТНОЕ УДИЛИЩЕ ДЛЯ ПУТЕШЕСТВИЙ.",
        mat: "CARBON FIBER",
        weight: "95Г",
        category: "rods",
        image: "./img/29355.970.png"
    },
    {
        id: 5,
        name: "DEEP SEA MASTER",
        price: 4200,
        desc: "МОРСКОЕ УДИЛИЩЕ ДЛЯ ТРОФЕЙНОЙ РЫБЫ.",
        mat: "КОМПОЗИТ",
        weight: "380Г",
        category: "rods",
        image: "./img/29355.970.png"
    },
    
    // КАТУШКИ
    {
        id: 6,
        name: "VOID REEL v.2",
        price: 1450,
        desc: "БЕСШУМНАЯ КАТУШКА ДЛЯ НОЧНОЙ ЛОВЛИ.",
        mat: "МАГНИЙ",
        weight: "210Г",
        category: "reels",
        image: "./img/29355.970.png"
    },
    {
        id: 7,
        name: "QUANTUM SPIN 5000",
        price: 2300,
        desc: "СИЛОВАЯ КАТУШКА С 12 ПОДШИПНИКАМИ.",
        mat: "АЛЮМИНИЙ",
        weight: "285Г",
        category: "reels",
        image: "./img/29355.970.png"
    },
    {
        id: 8,
        name: "STEALTH MICRO 2000",
        price: 1100,
        desc: "МИНИАТЮРНАЯ КАТУШКА ДЛЯ УЛЬТРАЛАЙТА.",
        mat: "УГЛЕПЛАСТИК",
        weight: "155Г",
        category: "reels",
        image: "./img/29355.970.png"
    },
    {
        id: 9,
        name: "OCEAN POWER 8000",
        price: 3800,
        desc: "МОРСКАЯ МУЛЬТИПЛИКАТОРНАЯ КАТУШКА.",
        mat: "НЕРЖАВЕЙКА",
        weight: "520Г",
        category: "reels",
        image: "./img/29355.970.png"
    },
    {
        id: 10,
        name: "ARCTIC SPIN",
        price: 1950,
        desc: "МОРОЗОУСТОЙЧИВАЯ КАТУШКА ДО -30°C.",
        mat: "МАГНИЙ + СТАЛЬ",
        weight: "240Г",
        category: "reels",
        image: "./img/29355.970.png"
    },

    // ЛЕСКИ И ШНУРЫ
    {
        id: 11,
        name: "MONOLITH LINE",
        price: 300,
        desc: "НЕВИДИМАЯ ЛЕСКА С АЛМАЗНЫМ ПОКРЫТИЕМ.",
        mat: "ФЛЮОРОКАРБОН",
        weight: "Н/Д",
        category: "lines",
        image: "./img/29355.970.png"
    },
    {
        id: 12,
        name: "BRAID X8 PRO",
        price: 890,
        desc: "ПЛЕТЁНЫЙ ШНУР ИЗ 8 НИТЕЙ.",
        mat: "ДАЙНЕМА",
        weight: "Н/Д",
        category: "lines",
        image: "./img/29355.970.png"
    },
    {
        id: 13,
        name: "STEALTH FLUORO 50M",
        price: 450,
        desc: "ФЛЮОРОКАРБОНОВЫЙ ПОВОДКОВЫЙ МАТЕРИАЛ.",
        mat: "ФЛЮОРОКАРБОН 100%",
        weight: "Н/Д",
        category: "lines",
        image: "./img/29355.970.png"
    },
    {
        id: 14,
        name: "DEEP MONO 300M",
        price: 380,
        desc: "УНИВЕРСАЛЬНАЯ МОНОЛЕСКА.",
        mat: "НЕЙЛОН",
        weight: "Н/Д",
        category: "lines",
        image: "./img/29355.970.png"
    },

    // ПРИМАНКИ
    {
        id: 15,
        name: "CERAMIC LURE",
        price: 450,
        desc: "ПРИМАНКА С ИДЕАЛЬНОЙ ГИДРОДИНАМИКОЙ.",
        mat: "КЕРАМИКА",
        weight: "40Г",
        category: "lures",
        image: "./img/29355.970.png"
    },
    {
        id: 16,
        name: "CYBER MINNOW 90",
        price: 320,
        desc: "ВОБЛЕР С ГОЛОГРАФИЧЕСКИМ ПОКРЫТИЕМ.",
        mat: "ABS ПЛАСТИК",
        weight: "12Г",
        category: "lures",
        image: "./img/29355.970.png"
    },
    {
        id: 17,
        name: "SHADOW WORM SET",
        price: 280,
        desc: "НАБОР СИЛИКОНОВЫХ ЧЕРВЕЙ 10ШТ.",
        mat: "СИЛИКОН",
        weight: "25Г",
        category: "lures",
        image: "./img/29355.970.png"
    },
    {
        id: 18,
        name: "CHROME SPOON 25",
        price: 190,
        desc: "КОЛЕБЛЮЩАЯСЯ БЛЕСНА ХРОМИРОВАННАЯ.",
        mat: "ЛАТУНЬ",
        weight: "25Г",
        category: "lures",
        image: "./img/29355.970.png"
    },
    {
        id: 19,
        name: "FROG KILLER",
        price: 410,
        desc: "ПОВЕРХНОСТНАЯ ЛЯГУШКА ДЛЯ ЩУКИ.",
        mat: "МЯГКИЙ ПЛАСТИК",
        weight: "18Г",
        category: "lures",
        image: "./img/29355.970.png"
    },
    {
        id: 20,
        name: "JIG HEAD PRO 5PCS",
        price: 220,
        desc: "НАБОР ДЖИГ-ГОЛОВОК 5 ШТУК.",
        mat: "СВИНЕЦ + КРЮЧОК",
        weight: "15Г",
        category: "lures",
        image: "./img/29355.970.png"
    },

    // КРЮЧКИ И ОСНАСТКА
    {
        id: 21,
        name: "RADICAL HOOKS",
        price: 150,
        desc: "КРЮЧКИ С ЛАЗЕРНОЙ ЗАТОЧКОЙ.",
        mat: "СТАЛЬ",
        weight: "10Г",
        category: "hooks",
        image: "./img/29355.970.png"
    },
    {
        id: 22,
        name: "DARK FLOAT",
        price: 90,
        desc: "ПОПЛАВОК-ИНДИКАТОР В СТИЛЕ НУАР.",
        mat: "БАЛЬСА",
        weight: "5Г",
        category: "hooks",
        image: "./img/29355.970.png"
    },
    {
        id: 23,
        name: "OFFSET HOOK SET 10",
        price: 180,
        desc: "ОФСЕТНЫЕ КРЮЧКИ 10 ШТУК.",
        mat: "ЗАКАЛЁННАЯ СТАЛЬ",
        weight: "15Г",
        category: "hooks",
        image: "./img/29355.970.png"
    },
    {
        id: 24,
        name: "FEEDER BASKET",
        price: 240,
        desc: "КОРМУШКА-МЕТОД С БЫСТРОЙ СМЕНОЙ.",
        mat: "ПЛАСТИК + СВИНЕЦ",
        weight: "50Г",
        category: "hooks",
        image: "./img/29355.970.png"
    },
    {
        id: 25,
        name: "SWIVEL PACK 20",
        price: 120,
        desc: "ВЕРТЛЮЖКИ С КАРАБИНАМИ 20ШТ.",
        mat: "НЕРЖАВЕЮЩАЯ СТАЛЬ",
        weight: "8Г",
        category: "hooks",
        image: "./img/29355.970.png"
    },

    // ОДЕЖДА И АКСЕССУАРЫ
    {
        id: 26,
        name: "SILENT WADERS",
        price: 3200,
        desc: "ЗАЩИТА ОТ ЭКСТРЕМАЛЬНОГО ХОЛОДА.",
        mat: "GORE-TEX",
        weight: "1.2КГ",
        category: "clothing",
        image: "./img/29355.970.png"
    },
    {
        id: 27,
        name: "THERMAL LAYER",
        price: 950,
        desc: "БАЗОВЫЙ СЛОЙ ДЛЯ ТЕМПЕРАТУР ДО -40C.",
        mat: "МЕРИНО",
        weight: "400Г",
        category: "clothing",
        image: "./img/29355.970.png"
    },
    {
        id: 28,
        name: "DEEP GLOVES",
        price: 600,
        desc: "ПЕРЧАТКИ ИЗ КЕВЛАРА.",
        mat: "КЕВЛАР",
        weight: "120Г",
        category: "clothing",
        image: "./img/29355.970.png"
    },
    {
        id: 29,
        name: "RAIN JACKET PRO",
        price: 2400,
        desc: "НЕПРОМОКАЕМАЯ КУРТКА С МЕМБРАНОЙ.",
        mat: "3-СЛОЙНАЯ МЕМБРАНА",
        weight: "680Г",
        category: "clothing",
        image: "./img/29355.970.png"
    },
    {
        id: 30,
        name: "TITANIUM NET",
        price: 1800,
        desc: "ТИТАНОВЫЙ КАРКАС, МЯГКАЯ СЕТКА.",
        mat: "ТИТАН",
        weight: "350Г",
        category: "accessories",
        image: "./img/29355.970.png"
    }
];

// ========== CATEGORIES ==========
const categories = [
    { id: "all", name: "ВСЕ ТОВАРЫ" },
    { id: "rods", name: "УДИЛИЩА" },
    { id: "reels", name: "КАТУШКИ" },
    { id: "lines", name: "ЛЕСКИ" },
    { id: "lures", name: "ПРИМАНКИ" },
    { id: "hooks", name: "ОСНАСТКА" },
    { id: "clothing", name: "ОДЕЖДА" },
    { id: "accessories", name: "АКСЕССУАРЫ" }
];

// ========== STATE ==========
let cart = [];
let favorites = [];
let currentCategory = "all";
let currentSort = "default";
let searchQuery = "";
let currentModalProduct = null;

// ========== PAGE NAVIGATION ==========
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    window.scrollTo(0, 0);
}

// ========== MOBILE MENU ==========
function toggleMenu() {
    if (window.innerWidth <= 900) {
        const navItems = document.getElementById('nav-items');
        const burger = document.querySelector('.burger-menu');
        
        navItems.classList.toggle('active');
        burger.classList.toggle('active');
        
        if (navItems.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }
}

function closeMenu() {
    if (window.innerWidth <= 900) {
        const navItems = document.getElementById('nav-items');
        const burger = document.querySelector('.burger-menu');
        
        navItems.classList.remove('active');
        burger.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ========== CUSTOM CURSOR ==========
document.addEventListener('mousemove', (e) => {
    const cursor = document.getElementById('cursor');
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Add hover effect for cursor
document.addEventListener('mouseenter', (e) => {
    if (e.target.tagName === 'BUTTON' || e.target.classList.contains('nav-link') || e.target.classList.contains('product-image') || e.target.classList.contains('burger-menu') || e.target.classList.contains('logo')) {
        document.getElementById('cursor').classList.add('cursor-hover');
    }
}, true);

document.addEventListener('mouseleave', (e) => {
    if (e.target.tagName === 'BUTTON' || e.target.classList.contains('nav-link') || e.target.classList.contains('product-image') || e.target.classList.contains('burger-menu') || e.target.classList.contains('logo')) {
        document.getElementById('cursor').classList.remove('cursor-hover');
    }
}, true);

// ========== TOAST NOTIFICATION ==========
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    
    // Animate cart count
    const cartCount = document.getElementById('cart-count');
    cartCount.style.transform = 'scale(1.5)';
    setTimeout(() => {
        cartCount.style.transform = 'scale(1)';
    }, 300);
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}

// ========== SEARCH PRODUCTS ==========
function searchProducts() {
    searchQuery = document.getElementById('search-input').value.toLowerCase();
    initCatalog();
}

// ========== SORT PRODUCTS ==========
function sortProducts() {
    currentSort = document.getElementById('sort-select').value;
    initCatalog();
}

// ========== GET FILTERED AND SORTED PRODUCTS ==========
function getFilteredProducts() {
    let filtered = currentCategory === "all" 
        ? [...products] 
        : products.filter(p => p.category === currentCategory);
    
    // Apply search
    if (searchQuery) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchQuery) ||
            p.desc.toLowerCase().includes(searchQuery)
        );
    }
    
    // Apply sort
    if (currentSort === "price-asc") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === "price-desc") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === "name") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }
    
    return filtered;
}

// ========== CATALOG INITIALIZATION ==========
function initCatalog() {
    const container = document.getElementById('product-list');
    const filterContainer = document.getElementById('category-filters');
    
    if (!container || !filterContainer) return; // Guard clause if we are not on catalog page

    // Render filters
    filterContainer.innerHTML = categories.map(cat => `
        <button 
            class="filter-btn ${cat.id === currentCategory ? 'active' : ''}" 
            onclick="filterByCategory('${cat.id}')"
        >
            ${cat.name}
        </button>
    `).join('');
    
    // Get filtered products
    const filteredProducts = getFilteredProducts();
    
    // Render products
    if (filteredProducts.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="grid-column: 1/-1;">
                <h3>НИЧЕГО НЕ НАЙДЕНО</h3>
                <p>Попробуйте изменить параметры поиска или фильтры</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = filteredProducts.map(p => {
        const isInCart = cart.some(item => item.id === p.id);
        const isInFav = favorites.some(item => item.id === p.id);
        
        return `
            <div class="product-card">
                <div class="product-image" style="background-image: url('${p.image}')" onclick="openQuickView(${p.id})"></div>
                <h3 onclick="openProduct(${p.id})" style="cursor:pointer">${p.name}</h3>
                <p>${p.price} РУБ</p>
                <div style="display:flex; gap:10px; margin-top:10px;">
                    <button class="btn-bal ${isInCart ? 'btn-active' : ''}" onclick="addToCart(${p.id})">
                        <span>${isInCart ? 'УБРАТЬ' : 'ДОБАВИТЬ'}</span>
                    </button>
                    <button class="btn-bal ${isInFav ? 'btn-active' : ''}" onclick="addToFav(${p.id})">
                        <span>${isInFav ? '♥' : '♡'}</span>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// ========== FILTER BY CATEGORY ==========
function filterByCategory(categoryId) {
    currentCategory = categoryId;
    initCatalog();
    window.scrollTo(0, 200);
}

// ========== QUICK VIEW MODAL ==========
function openQuickView(id) {
    const p = products.find(item => item.id === id);
    currentModalProduct = p;
    
    document.getElementById('modal-image').style.backgroundImage = `url('${p.image}')`;
    document.getElementById('modal-name').innerText = p.name;
    document.getElementById('modal-desc').innerText = p.desc;
    document.getElementById('modal-price').innerText = `${p.price} РУБ`;
    document.getElementById('modal-mat').innerText = p.mat;
    document.getElementById('modal-weight').innerText = p.weight;
    
    document.getElementById('quickViewModal').classList.add('show');
}

function closeQuickView() {
    document.getElementById('quickViewModal').classList.remove('show');
    currentModalProduct = null;
}

function addToCartFromModal() {
    if (currentModalProduct) {
        addToCart(currentModalProduct.id);
        closeQuickView();
    }
}

function addToFavFromModal() {
    if (currentModalProduct) {
        addToFav(currentModalProduct.id);
    }
}

// Close modal on outside click
document.getElementById('quickViewModal').addEventListener('click', (e) => {
    if (e.target.id === 'quickViewModal') {
        closeQuickView();
    }
});

// ========== PRODUCT DETAIL ==========
function openProduct(id) {
    const p = products.find(item => item.id === id);
    
    document.getElementById('detail-name').innerText = p.name;
    document.getElementById('detail-desc').innerText = p.desc;
    document.getElementById('detail-price').innerText = `${p.price} РУБ`;
    document.getElementById('spec-mat').innerText = p.mat;
    document.getElementById('spec-weight').innerText = p.weight;
    document.getElementById('detail-add-btn').onclick = () => addToCart(p.id);
    
    // Set product image
    const detailImage = document.querySelector('.detail-image .img-placeholder');
    detailImage.style.backgroundImage = `url('${p.image}')`;
    detailImage.style.backgroundSize = 'cover';
    detailImage.style.backgroundPosition = 'center';
    
    showPage('product-page');
}

// ========== CART MANAGEMENT ==========
function addToCart(id) {
    const index = cart.findIndex(item => item.id === id);
    
    if (index === -1) {
        // Добавляем в корзину
        cart.push(products.find(p => p.id === id));
        showToast('✓ ДОБАВЛЕНО В КОРЗИНУ');
    } else {
        // Убираем из корзины
        cart.splice(index, 1);
        showToast('✓ УБРАНО ИЗ КОРЗИНЫ');
    }
    
    updateUI();
}

// ========== FAVORITES MANAGEMENT ==========
function addToFav(id) {
    const p = products.find(p => p.id === id);
    const index = favorites.findIndex(item => item.id === id);
    
    if (index === -1) {
        favorites.push(p);
        showToast('♥ ДОБАВЛЕНО В ИЗБРАННОЕ');
    } else {
        favorites.splice(index, 1);
        showToast('♡ УБРАНО ИЗ ИЗБРАННОГО');
    }
    
    updateUI();
}

// ========== UI UPDATE ==========
function updateUI() {
    // Update counters with animation
    document.getElementById('cart-count').innerText = cart.length;
    document.getElementById('fav-count').innerText = favorites.length;

    // Update cart items
    const cartCont = document.getElementById('cart-items');
    if (cart.length === 0) {
        cartCont.innerHTML = `
            <div class="empty-state">
                <h3>КОРЗИНА ПУСТА</h3>
                <p>Добавьте товары из каталога</p>
                <button class="btn-bal" onclick="showPage('catalog')">
                    <span>ПЕРЕЙТИ В КАТАЛОГ</span>
                </button>
            </div>
        `;
    } else {
        cartCont.innerHTML = cart.map((item, i) => `
            <div class="item-row">
                <div class="img-placeholder mini" style="background-image: url('${item.image}')"></div>
                <div class="item-info">
                    <div>${item.name}</div>
                    <div>${item.price} РУБ</div>
                </div>
                <span onclick="removeFromCart(${i})" style="cursor:pointer">
                    [УДАЛИТЬ]
                </span>
            </div>
        `).join('');
    }

    // Update total price
    document.getElementById('total-price').innerText = cart.reduce((s, i) => s + i.price, 0);

    // Update favorites
    const favCont = document.getElementById('fav-items');
    if (favorites.length === 0) {
        favCont.innerHTML = `
            <div class="empty-state">
                <h3>ИЗБРАННОЕ ПУСТО</h3>
                <p>Добавьте товары, чтобы не потерять их</p>
                <button class="btn-bal" onclick="showPage('catalog')">
                    <span>ПЕРЕЙТИ В КАТАЛОГ</span>
                </button>
            </div>
        `;
    } else {
        favCont.innerHTML = favorites.map((item, i) => `
            <div class="item-row">
                <div class="img-placeholder mini" style="background-image: url('${item.image}')"></div>
                <div class="item-info">
                    <div>${item.name}</div>
                    <div>${item.price} РУБ</div>
                </div>
                <div style="display: flex; gap: 10px;">
                    <button class="btn-bal-small" onclick="addToCartFromFav(${item.id})">
                        В КОРЗИНУ
                    </button>
                    <span onclick="removeFromFav(${i})" style="cursor:pointer">
                        [УБРАТЬ]
                    </span>
                </div>
            </div>
        `).join('');
    }
    
    // Refresh catalog if we're on catalog page
    if (document.getElementById('catalog').classList.contains('active')) {
        initCatalog();
    }
}

// ========== REMOVE FROM CART ==========
function removeFromCart(index) {
    cart.splice(index, 1);
    updateUI();
}

// ========== REMOVE FROM FAVORITES ==========
function removeFromFav(index) {
    favorites.splice(index, 1);
    updateUI();
}

// ========== ADD TO CART FROM FAVORITES ==========
function addToCartFromFav(id) {
    const product = products.find(p => p.id === id);
    if (!cart.some(item => item.id === id)) {
        cart.push(product);
        showToast('✓ ДОБАВЛЕНО В КОРЗИНУ');
        updateUI();
    }
}

// ========== INITIALIZATION ==========
window.onload = () => {
    initCatalog();
    
    setTimeout(() => {
        document.getElementById('loader').style.display = 'none';
    }, 1000);
};