/* ===========================
   nikeuzz — script.js FULL
   =========================== */

const TG_LINK = 'https://t.me/shokirov7_7';

/* ===== TRANSLATIONS ===== */
const LANG = {
    ru: {
        cart: 'КОРЗИНА', cart_empty: 'В корзине нет товаров.', cart_empty_sub: 'Добавьте что-нибудь!',
        total: 'ИТОГО', checkout: 'ОФОРМИТЬ ЗАКАЗ', clear_cart: 'Очистить корзину',
        search: 'ПОИСК', search_ph: 'Поиск товаров...',
        men: 'МУЖЧИНАМ', women: 'ЖЕНЩИНАМ', caps: 'ГОЛОВНЫЕ УБОРЫ', top: 'Верхняя одежда', bottom: 'Низ',
        shoes: 'ОБУВЬ', shoes_nav: 'Обувь', acc: 'Аксессуары',
        sale_nav: 'СКИДКИ', new_nav: 'НОВИНКИ', defect_nav: 'С ДЕФЕКТОМ', best_nav: 'ЛИДЕРЫ ПРОДАЖ',
        new_title: 'НОВИНКИ', best_title: 'ЛИДЕРЫ ПРОДАЖ', sale_title: 'СКИДКИ', defect_title: 'С ДЕФЕКТОМ',
        top_tab: 'ВЕРХ', bottom_tab: 'НИЗ', see_all: 'СМОТРЕТЬ ВСЕ →',
        cat_men: 'MEN', cat_men_sub: 'Мужская коллекция', cat_women: 'WOMEN', cat_women_sub: 'Женская коллекция',
        cat_caps: 'CAPS', cat_caps_sub: 'Головные уборы',
        hero_desc: 'Эксклюзивная одежда и обувь в Ташкенте', hero_btn: 'НАЧАТЬ ПОКУПКИ',
        stat_items: 'Товаров', stat_disc: 'Скидки', stat_support: 'Поддержка',
        tg_title: 'Подписывайтесь на наш Telegram!', tg_sub: 'Новинки и скидки первыми', tg_btn: 'ОТКРЫТЬ TELEGRAM',
        size_label: 'Размер:', add_cart: 'В КОРЗИНУ', order_tg: 'ЗАКАЗАТЬ В TELEGRAM',
        footer_q: 'ЕСТЬ ВОПРОСЫ?', work_hours: '11:00 — 23:00 ежедневно',
        nav_title: 'НАВИГАЦИЯ', company: 'КОМПАНИЯ', about: 'О нас', contacts: 'Контакты', returns: 'Возврат',
        free_del: 'Бесплатная доставка', free_del_sub: 'от 799 000 сум', support: 'Поддержка Telegram',
        ret: 'Возврат 7 дней', ret_sub: 'В течение 7 дней', safe_pay: 'Безопасная оплата',
        b_new: 'NEW', b_sale: ' СКИДКА', b_defect: 'ДЕФЕКТ', details: 'СМОТРЕТЬ',
        add_ok: 'Добавлено в корзину!', pick_size: 'Выберите размер!', show_all: 'Показаны все 50 товаров',
        bn_home: 'Главная', cart_order_msg: 'Привет! Хочу заказать:'
    },
    uz: {
        cart: 'SAVAT', cart_empty: 'Savatda mahsulot yo\'q.', cart_empty_sub: 'Qo\'shing!',
        total: 'JAMI', checkout: 'BUYURTMA BERISH', clear_cart: 'Savatni tozalash',
        search: 'QIDIRISH', search_ph: 'Mahsulot qidirish...',
        men: 'ERKAKLAR', women: 'AYOLLAR', caps: 'BOSH KIYIMLAR', top: 'Ustki kiyim', bottom: 'Pastki kiyim',
        shoes: 'POYABZAL', shoes_nav: 'Poyabzal', acc: 'Aksessuarlar',
        sale_nav: 'CHEGIRMALAR', new_nav: 'YANGILIKLAR', defect_nav: 'NUQSONLI', best_nav: 'BESTSELLER',
        new_title: 'YANGILIKLAR', best_title: 'BESTSELLER', sale_title: 'CHEGIRMALAR', defect_title: 'NUQSONLI',
        top_tab: 'USTKI', bottom_tab: 'PASTKI', see_all: 'BARCHASINI KO\'RISH →',
        cat_men: 'ERKAKLAR', cat_men_sub: 'Erkaklar kolleksiyasi', cat_women: 'AYOLLAR', cat_women_sub: 'Ayollar kolleksiyasi',
        cat_caps: 'KEPKALAR', cat_caps_sub: 'Bosh kiyimlar',
        hero_desc: 'Toshkentda eksklyuziv kiyim va poyabzal', hero_btn: 'XARID BOSHLASH',
        stat_items: 'Mahsulot', stat_disc: 'Chegirma', stat_support: 'Qo\'llab',
        tg_title: 'Telegram kanalimizga obuna bo\'ling!', tg_sub: 'Yangiliklar va chegirmalar birinchi', tg_btn: 'TELEGRAM OCHISH',
        size_label: 'O\'lcham:', add_cart: 'SAVATGA', order_tg: 'TELEGRAMDA BUYURTMA',
        footer_q: 'SAVOLLAR BORMI?', work_hours: '11:00 — 23:00 har kuni',
        nav_title: 'NAVIGATSIYA', company: 'KOMPANIYA', about: 'Biz haqimizda', contacts: 'Kontaktlar', returns: 'Qaytarish',
        free_del: 'Bepul yetkazib berish', free_del_sub: '799 000 so\'mdan', support: 'Telegram yordam',
        ret: '7 kun qaytarish', ret_sub: '7 kun ichida qaytaring', safe_pay: 'Xavfsiz to\'lov',
        b_new: 'YANGI', b_sale: ' CHEGIRMA', b_defect: 'NUQSONLI', details: 'KO\'RISH',
        add_ok: 'Savatga qo\'shildi!', pick_size: 'O\'lcham tanlang!', show_all: 'Barcha 50 ta ko\'rsatildi',
        bn_home: 'Bosh sahifa', cart_order_msg: 'Salom! Buyurtma bermoqchiman:'
    },
    en: {
        cart: 'CART', cart_empty: 'Your cart is empty.', cart_empty_sub: 'Add something!',
        total: 'TOTAL', checkout: 'CHECKOUT', clear_cart: 'Clear cart',
        search: 'SEARCH', search_ph: 'Search products...',
        men: 'MEN', women: 'WOMEN', caps: 'HEADWEAR', top: 'Tops', bottom: 'Bottoms',
        shoes: 'SHOES', shoes_nav: 'Shoes', acc: 'Accessories',
        sale_nav: 'SALE', new_nav: 'NEW IN', defect_nav: 'DEFECT', best_nav: 'BESTSELLERS',
        new_title: 'NEW ARRIVALS', best_title: 'BESTSELLERS', sale_title: 'SALE', defect_title: 'DEFECT ITEMS',
        top_tab: 'TOPS', bottom_tab: 'BOTTOMS', see_all: 'VIEW ALL →',
        cat_men: 'MEN', cat_men_sub: 'Men\'s collection', cat_women: 'WOMEN', cat_women_sub: 'Women\'s collection',
        cat_caps: 'CAPS', cat_caps_sub: 'Headwear',
        hero_desc: 'Exclusive clothing & shoes in Tashkent', hero_btn: 'SHOP NOW',
        stat_items: 'Items', stat_disc: 'Discount', stat_support: 'Support',
        tg_title: 'Follow our Telegram channel!', tg_sub: 'New arrivals and deals first', tg_btn: 'OPEN TELEGRAM',
        size_label: 'Size:', add_cart: 'ADD TO CART', order_tg: 'ORDER VIA TELEGRAM',
        footer_q: 'QUESTIONS?', work_hours: '11:00 — 23:00 daily',
        nav_title: 'NAVIGATION', company: 'COMPANY', about: 'About us', contacts: 'Contacts', returns: 'Returns',
        free_del: 'Free delivery', free_del_sub: 'from 799 000 sum', support: 'Telegram support',
        ret: '7-day returns', ret_sub: 'Return within 7 days', safe_pay: 'Secure payment',
        b_new: 'NEW', b_sale: '% OFF', b_defect: 'DEFECT', details: 'VIEW',
        add_ok: 'Added to cart!', pick_size: 'Please select a size!', show_all: 'Showing all 50 items',
        bn_home: 'Home', cart_order_msg: 'Hi! I want to order:'
    }
};
let currentLang = localStorage.getItem('nikeuzz_lang') || 'ru';
function t(k) { return (LANG[currentLang] || LANG.ru)[k] || LANG.ru[k] || k; }
function applyLang() {
    document.querySelectorAll('[data-i18n]').forEach(el => { const v = t(el.dataset.i18n); if (el.tagName === 'INPUT') el.value = v; else el.textContent = v; });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => el.placeholder = t(el.dataset.i18nPlaceholder));
    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.lang === currentLang));
    localStorage.setItem('nikeuzz_lang', currentLang);
}
document.querySelectorAll('.lang-btn').forEach(btn => btn.addEventListener('click', () => { currentLang = btn.dataset.lang; applyLang(); }));

/* ===== HELPERS ===== */
function fmt(n) { return n.toLocaleString('ru-RU') + ' сум'; }
function rndFrom(a) { return a[Math.floor(Math.random() * a.length)]; }
function rndInt(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }
function rndPrice(mn, mx) { return Math.round(rndInt(mn / 10000, mx / 10000)) * 10000; }
function rndSizes(arr) { return [...arr].sort(() => Math.random() - .5).slice(0, rndInt(2, Math.min(5, arr.length))); }

/* ===== IMAGE POOLS ===== */
const IMG_S = [
    './image.png',
    'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=500&q=70',
    'image copy.png',
    'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500&q=70',
    'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=500&q=70',
    'https://images.unsplash.com/photo-1612015498745-ce6c265a6082?w=500&q=70',
    'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&q=70',
    'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=70',
    'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=500&q=70',
    'https://images.unsplash.com/photo-1584735175315-9d5df23be620?w=500&q=70',
];
const IMG_T = [
    'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=500&q=70',
    'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500&q=70',
    'https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=500&q=70',
    'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&q=70',
    'https://images.unsplash.com/photo-1544441893-675973e31985?w=500&q=70',
    'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&q=70',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=70',
    'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&q=70',
    'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=500&q=70',
    'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=500&q=70',
];
const IMG_B = [
    'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&q=70',
    'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&q=70',
    'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=500&q=70',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=70',
    'https://images.unsplash.com/photo-1517445312882-bc9910d016b7?w=500&q=70',
];

/* ===== BRAND DATA ===== */
const SD = [
    ['Nike Air Force 1', ['White', 'Black', 'Grey', 'Wheat', 'Sage Green', 'Panda', 'Blue', 'Volt']],
    ['Nike Air Max 90', ['White/Black', 'Infrared', 'Grey', 'Dark Navy', 'Off Noir']],
    ['Nike Air Max 95', ['Neon', 'White', 'Black', 'Total Orange', 'Cool Grey']],
    ['Nike Dunk Low', ['Panda', 'Retro White', 'Black/White', 'Green Noise', 'Grey Fog', 'Setsubun']],
    ['Nike Dunk High', ['Varsity Red', 'Retro Black', 'Pro Green', 'Baroque Brown']],
    ['Nike SB Dunk Low', ['Travis Scott', 'Jarritos', 'Strangelove', 'Crenshaw']],
    ['Jordan 1 Retro High', ['Chicago', 'Bred', 'Royal', 'Shadow', 'Mocha', 'Hyper Royal']],
    ['Jordan 4 Retro', ['Military Black', 'Red Thunder', 'White Oreo', 'Oxidized Green']],
    ['Jordan 11 Retro', ['Space Jam', 'Bred', 'Win Like 96', 'DMP', 'Cool Grey']],
    ['Adidas Yeezy 350 V2', ['Zebra', 'Cream', 'Beluga', 'Black Red', 'Oreo', 'Cinder']],
    ['Adidas Yeezy 700', ['Wave Runner', 'Mauve', 'Inertia', 'Salt', 'Analog']],
    ['Adidas Samba OG', ['White/Black', 'Black/White', 'Azure Blue', 'Green Gum', 'Beige']],
    ['Adidas Gazelle Bold', ['Core Black', 'Cloud White', 'Better Scarlet', 'Sand Strata']],
    ['Adidas Forum Low', ['White/Black', 'Cloud White', 'Aqua', 'Magic Garden']],
    ['New Balance 550', ['White/Green', 'White/Navy', 'Cream/Grey', 'White/Red']],
    ['New Balance 990v3', ['Grey', 'Marblehead', 'Black', 'Navy', 'Steel Blue']],
    ['New Balance 1000', ['Castlerock', 'Black', 'Grey/White', 'Vintage Indigo']],
    ['ASICS Gel-Kayano 14', ['Cream/White', 'Black/Red', 'Birch/Oatmeal', 'Monaco Blue']],
    ['ASICS Gel-1130', ['Cream/Warm White', 'Black/White', 'Sage/Mist']],
    ['Puma Suede Classic', ['Black/White', 'White/Black', 'Team Gold', 'Deep Plum']],
];
const TD = [
    ['Nike Tech Fleece Full-Zip Hoodie', ['Black', 'Grey', 'Navy', 'Dark Heather', 'Obsidian']],
    ['Nike Tech Fleece Windrunner', ['Black/Anthracite', 'Light Smoke Grey', 'Dark Grey']],
    ['Nike NSW Club Fleece Hoodie', ['Black', 'White', 'University Red', 'Rush Orange']],
    ['Jordan Jumpman Fleece Hoodie', ['Black', 'White', 'Stealth', 'University Red']],
    ['Drake NOCTA Hoodie', ['Black/Yellow', 'White/Gold', 'Grey/Black']],
    ['Supreme Box Logo Hoodie', ['Black', 'Red', 'White', 'Navy', 'Army']],
    ['Fear of God Essentials Hoodie', ['Black', 'Tan', 'Cream', 'Dark Oatmeal', 'Sage']],
    ['Off-White Caravaggio Hoodie', ['Black', 'White', 'Grey', 'Blue']],
    ['Stone Island Compass Sweat', ['Black', 'Navy', 'Pistachio', 'Rust Orange']],
    ['Amiri MA Logo Hoodie', ['Black', 'White', 'Blue Denim']],
    ['Balenciaga BB Corp Hoodie', ['Black', 'White', 'Washed Blue']],
    ['Palm Angels Logo Hoodie', ['Black/White', 'White/Black', 'Red/White']],
    ['Represent Owners Club Hoodie', ['Flat White', 'Black', 'Racing Green', 'Cobalt Blue']],
    ['6PM x True Religion Icons Hoodie', ['Light Moss', 'Black', 'White']],
    ['Nike T-Shirt Nova Body Cropped', ['White', 'Black', 'Grey', 'University Red']],
    ['Adidas Originals Trefoil Hoodie', ['Black', 'White', 'Blue', 'Power Red']],
    ['Nike Sportswear Phoenix Fleece', ['Black/Sail', 'Dark Pony/Sail']],
    ['Jordan Flight Fleece', ['Black', 'White', 'Atmosphere/White']],
    ['Rhude Thicket Raglan', ['Black', 'White/Red', 'Oatmeal']],
    ['Kenzo Tiger Hoodie', ['Black', 'White', 'Red', 'Blue']],
];
const BD = [
    ['Nike Tech Fleece Jogger Pants', ['Black', 'Dark Grey Heather', 'Navy', 'Phantom']],
    ['Nike NSW Club Fleece Pants', ['Black', 'White', 'University Red', 'Dark Grey']],
    ['Drake NOCTA Tech Fleece Pants', ['Black/Yellow', 'Grey/White']],
    ['Fear of God Essentials Sweatpants', ['Black', 'Tan', 'Dark Oatmeal', 'Sage']],
    ['Jordan Jumpman Fleece Pants', ['Black', 'White', 'University Red']],
    ['Supreme Classic Sweatpant', ['Black', 'Grey', 'Navy', 'Army']],
    ['Off-White Track Pants', ['Black', 'White', 'Grey']],
    ['Adidas Originals Track Pants', ['Black/White', 'Navy/White', 'Fire Red']],
    ['New Balance Athletics Pant', ['Black', 'Grey', 'Navy']],
    ['Nike ACG Trail Pants', ['Black', 'Khaki', 'Summit White']],
];
const CD = [
    ['47Brand LA Cap', ['Black/White', 'Navy/White', 'Grey/White', 'Cream']],
    ['47Brand NY Yankees Cap', ['Black/White', 'Navy/White', 'Black Gamut', 'Camo']],
    ['New Era 59Fifty MLB', ['Yankees', 'Dodgers', 'Bulls', 'Red Sox']],
    ['Supreme 5-Panel Camp Cap', ['Black', 'White', 'Navy', 'Camo', 'Red']],
    ['Cayler & Sons Snapback', ['Bandana', 'Baseball', 'NYC', 'Chicago']],
    ['Nasa Cap', ['White', 'Black', 'Red', 'Army Green', 'Pink']],
    ['Stussy Stock Snapback', ['Black', 'Navy', 'White', 'Army']],
    ['Carhartt WIP Cap', ['Black', 'Hamilton Brown', 'Thyme', 'Dundee']],
    ['Palace Tri-Ferg Snapback', ['Black', 'White', 'Navy', 'Orange']],
    ['New Era 9Forty', ['Yankees Black', 'Dodgers Blue', 'Bulls Red']],
];
const SZ_S = ['38', '39', '40', '41', '42', '43', '44', '45', '46'];
const SZ_T = ['XS', 'S', 'M', 'L', 'XL', '2XL'];
const SZ_B = ['XS', 'S', 'M', 'L', 'XL', '2XL'];
const SZ_O = ['ONE SIZE'];

let _id = 1;
function mkCard(data, imgs, cat, sub, sz, mn, mx, badge, dsc) {
    const [brand, colors] = data, color = rndFrom(colors);
    const price = rndPrice(mn, mx), oldPrice = dsc ? rndPrice(price * dsc, price * (dsc + .35)) : null;
    const disc = oldPrice ? Math.round((1 - price / oldPrice) * 100) : 0;
    return { id: _id++, name: `${brand} «${color}»`, price, oldPrice, disc, img: rndFrom(imgs), sizes: rndSizes(sz), cat, sub, badge, desc: `${brand} ${color}.` };
}
function gen50(data, imgs, cat, sub, sz, mn, mx, badge, dsc) {
    const r = [];
    while (r.length < 50) r.push(mkCard(data[r.length % data.length], imgs, cat, sub, sz, mn, mx, badge, dsc));
    return r;
}

const newShoes = gen50(SD, IMG_S, 'new', 'shoes', SZ_S, 350000, 999000, 'new', null);
const newTop = gen50(TD, IMG_T, 'new', 'top', SZ_T, 250000, 699000, 'new', null);
const newBottom = gen50(BD, IMG_B, 'new', 'bottom', SZ_B, 200000, 549000, 'new', null);
const bestSel = gen50([...SD, ...TD].slice(0, 20), [...IMG_S, ...IMG_T], 'best', 'mix', SZ_S, 399000, 899000, null, null);
const saleProd = gen50([...SD, ...TD, ...CD].slice(0, 20), [...IMG_S, ...IMG_T], 'sale', 'mix', SZ_S, 99000, 399000, 'sale', 1.5);
const defectProd = gen50([...SD, ...TD, ...CD].slice(0, 15), [...IMG_S, ...IMG_T], 'defect', 'mix', SZ_S, 49000, 299000, 'defect', 3);
const ALL_PRODS = [...newShoes, ...newTop, ...newBottom, ...bestSel, ...saleProd, ...defectProd];

/* ===== STATE ===== */
let cart = JSON.parse(localStorage.getItem('nikeuzz_cart') || '[]');
let qty = 1, selectedSize = '', currentProduct = null, activeTab = 'shoes';
const showAll = { new: false, best: false, sale: false, defect: false };
const PAGE = 10;

/* ===== DOM ===== */
const $ = id => document.getElementById(id);
const loader = $('loader'), header = $('main-header');
const cartSidebar = $('cart-sidebar'), cartOverlay = $('cart-overlay');
const cartItemsEl = $('cart-items'), cartCountEl = $('cart-count'), cartFooter = $('cart-footer'), cartTotalEl = $('cart-total-price');
const searchOverlay = $('search-overlay'), searchInput = $('search-input'), searchResults = $('search-results');
const productOverlay = $('product-overlay'), productModal = $('product-modal');
const toast = $('toast'), toastMsg = $('toast-msg');
const mobileNav = $('mobile-nav');
const bnBadge = $('bn-badge'), mobCartCount = $('mob-cart-count');

/* ===== HERO SLIDESHOW ===== */
const slides = document.querySelectorAll('.hero-slide');
const dotsContainer = $('heroDots');
let heroIdx = 0, heroTimer = null;
function initSlides() {
    slides.forEach((_, i) => {
        const d = document.createElement('div');
        d.className = 'hero-dot' + (i === 0 ? ' active' : '');
        d.addEventListener('click', () => { stopTimer(); goSlide(i); startTimer(); });
        dotsContainer.appendChild(d);
    });
    startTimer();
}
function goSlide(idx) {
    slides[heroIdx].classList.remove('active');
    slides[heroIdx].classList.add('prev');
    setTimeout(() => slides[heroIdx].classList.remove('prev'), 1200);
    heroIdx = (idx + slides.length) % slides.length;
    slides[heroIdx].classList.add('active');
    document.querySelectorAll('.hero-dot').forEach((d, i) => d.classList.toggle('active', i === heroIdx));
}
function startTimer() { heroTimer = setInterval(() => goSlide(heroIdx + 1), 5000); }
function stopTimer() { clearInterval(heroTimer); }
$('heroNext').addEventListener('click', () => { stopTimer(); goSlide(heroIdx + 1); startTimer(); });
$('heroPrev').addEventListener('click', () => { stopTimer(); goSlide(heroIdx - 1); startTimer(); });

/* ===== LOADER ===== */
window.addEventListener('load', () => {
    setTimeout(() => {
        loader.classList.add('hidden');
        document.querySelectorAll('.animate-in').forEach(el => setTimeout(() => el.classList.add('visible'), 100));
        createParticles();
        initSlides();
        applyLang();
    }, 1900);
});
function createParticles() {
    const c = $('particles'); if (!c) return;
    for (let i = 0; i < 20; i++) {
        const p = document.createElement('div'); p.className = 'particle';
        p.style.cssText = `left:${Math.random() * 100}%;animation-duration:${8 + Math.random() * 12}s;animation-delay:${Math.random() * 10}s;width:${1 + Math.random() * 2.5}px;height:${1 + Math.random() * 2.5}px`;
        c.appendChild(p);
    }
}

/* ===== SCROLL HEADER ===== */
window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 60));

/* ===== BURGER ===== */
$('burger-btn').addEventListener('click', () => mobileNav.classList.toggle('open'));
document.addEventListener('click', e => {
    if (!mobileNav.contains(e.target) && !$('burger-btn').contains(e.target)) mobileNav.classList.remove('open');
});

/* ===== MOBILE NAV LINKS ===== */
document.querySelectorAll('.mob-link').forEach(link => link.addEventListener('click', e => {
    if (link.getAttribute('href') === '#' || !link.href.includes('t.me')) e.preventDefault();
    mobileNav.classList.remove('open');
    const sec = link.dataset.section;
    if (sec) $(('section-' + sec))?.scrollIntoView({ behavior: 'smooth' });
}));

/* ===== QUICK CATS ===== */
document.querySelectorAll('.quick-cat').forEach(cat => cat.addEventListener('click', e => {
    e.preventDefault();
    const sec = cat.dataset.section || 'new';
    $('section-' + sec)?.scrollIntoView({ behavior: 'smooth' });
}));

/* ===== NAV DROPDOWN LINKS ===== */
document.querySelectorAll('.nav-dropdown a').forEach(link => link.addEventListener('click', e => {
    e.preventDefault();
    const sec = link.dataset.section || 'new';
    $('section-' + sec)?.scrollIntoView({ behavior: 'smooth' });
}));

/* ===== BOTTOM NAV ===== */
$('bn-search')?.addEventListener('click', openSearch);
$('bn-cart')?.addEventListener('click', openCart);
$('mob-cart-btn')?.addEventListener('click', () => { mobileNav.classList.remove('open'); openCart(); });
$('mob-search-btn')?.addEventListener('click', () => { mobileNav.classList.remove('open'); openSearch(); });
document.querySelectorAll('.bottom-nav-item[href]').forEach(a => a.addEventListener('click', () => {
    document.querySelectorAll('.bottom-nav-item').forEach(b => b.classList.remove('active'));
    a.classList.add('active');
}));

/* ===== SEARCH ===== */
$('search-btn').addEventListener('click', openSearch);
$('close-search').addEventListener('click', closeSearch);
$('search-clear-btn').addEventListener('click', () => { searchInput.value = ''; searchResults.innerHTML = ''; searchInput.focus(); });
searchOverlay.addEventListener('click', e => { if (e.target === searchOverlay) closeSearch(); });
function openSearch() { searchOverlay.classList.add('active'); setTimeout(() => searchInput.focus(), 300); }
function closeSearch() { searchOverlay.classList.remove('active'); }
searchInput.addEventListener('input', () => {
    const q = searchInput.value.toLowerCase().trim();
    if (q.length < 2) { searchResults.innerHTML = ''; return; }
    const found = ALL_PRODS.filter(p => p.name.toLowerCase().includes(q)).slice(0, 6);
    searchResults.innerHTML = found.length ? found.map(p => cardHTML(p, true)).join('') :
        `<p style="color:var(--gray);font-size:.82rem;grid-column:span 3;text-align:center;padding:2rem">Ничего не найдено</p>`;
    searchResults.querySelectorAll('.product-card').forEach(el => el.addEventListener('click', () => { openModal(+el.dataset.id); closeSearch(); }));
});

/* ===== CARD HTML ===== */
function getBadge(p) {
    if (p.badge === 'new') return `<span class="card-badge badge-new">${t('b_new')}</span>`;
    if (p.badge === 'sale' || p.oldPrice) return `<span class="card-badge badge-percent">${p.disc}${t('b_sale')}</span>`;
    if (p.badge === 'defect') return `<span class="card-badge badge-defect">${t('b_defect')}</span>`;
    return '';
}
function cardHTML(p, small = false) {
    return `<div class="product-card reveal" data-id="${p.id}">
    <div class="card-img-wrap">
      <img src="${p.img}" alt="${p.name}" loading="lazy"/>
      ${getBadge(p)}
      <div class="card-overlay"><button class="card-overlay-btn">${t('details')}</button></div>
    </div>
    <div class="card-info">
      <div class="card-name">${p.name}</div>
      <div class="card-prices">
        <span class="price-new">${fmt(p.price)}</span>
        ${p.oldPrice ? `<span class="price-old">${fmt(p.oldPrice)}</span>` : ''}
      </div>
      ${!small ? `<div class="card-sizes">${p.sizes.slice(0, 4).map(s => `<span class="size-tag">${s}</span>`).join('')}</div>` : ''}
    </div>
  </div>`;
}
function renderGrid(id, prods) {
    const el = $(id); if (!el) return;
    el.innerHTML = prods.map(p => cardHTML(p)).join('');
    el.querySelectorAll('.product-card').forEach((c, i) => {
        c.style.transitionDelay = (i % 10) * .04 + 's';
        c.addEventListener('click', () => openModal(+c.dataset.id));
    });
    observeReveal();
}

/* ===== TABS ===== */
function renderNew(sub) {
    const map = { shoes: newShoes, top: newTop, bottom: newBottom };
    renderGrid('new-products-grid', (map[sub] || newShoes).slice(0, showAll.new ? 50 : PAGE));
}
document.querySelectorAll('.tab-btn').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active'); activeTab = btn.dataset.tab; renderNew(activeTab);
}));

/* ===== SEE ALL ===== */
function setupSeeAll(btnId, section) {
    const btn = $(btnId); if (!btn) return;
    btn.addEventListener('click', e => {
        e.preventDefault(); showAll[section] = true; btn.style.opacity = '.4'; btn.style.pointerEvents = 'none';
        if (section === 'new') renderNew(activeTab);
        else if (section === 'best') renderGrid('best-products-grid', bestSel);
        else if (section === 'sale') renderGrid('sale-products-grid', saleProd);
        else if (section === 'defect') renderGrid('defect-products-grid', defectProd);
        showToast(t('show_all'));
    });
}

/* ===== CART ===== */
$('cart-btn').addEventListener('click', openCart);
$('cart-icon-btn')?.addEventListener('click', openCart);
$('close-cart').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
$('clear-cart-btn')?.addEventListener('click', () => { cart = []; saveCart(); renderCart(); showToast('Корзина очищена'); });

function openCart() { cartSidebar.classList.add('open'); cartOverlay.classList.add('active'); renderCart(); document.body.style.overflow = 'hidden'; }
function closeCart() { cartSidebar.classList.remove('open'); cartOverlay.classList.remove('active'); document.body.style.overflow = ''; }
function renderCart() {
    updateCartCount();
    if (!cart.length) {
        cartItemsEl.innerHTML = `<div class="cart-empty"><div class="cart-empty-icon"><i class="fas fa-shopping-bag"></i></div><p>${t('cart_empty')}</p><span>${t('cart_empty_sub')}</span></div>`;
        cartFooter.style.display = 'none'; return;
    }
    cartFooter.style.display = 'block';
    let total = 0;
    cartItemsEl.innerHTML = cart.map((item, i) => {
        total += item.price * item.qty;
        return `<div class="cart-item-row">
      <img class="cart-item-img" src="${item.img}" alt="${item.name}"/>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-size">${item.size} · ×${item.qty}</div>
        <div class="cart-item-price">${fmt(item.price * item.qty)}</div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${i})"><i class="fas fa-times"></i></button>
    </div>`;
    }).join('');
    cartTotalEl.textContent = fmt(total);
}
function removeFromCart(i) { cart.splice(i, 1); saveCart(); renderCart(); }
function addToCart(p, size, q) {
    const ex = cart.find(c => c.id === p.id && c.size === size);
    if (ex) ex.qty += q; else cart.push({ id: p.id, name: p.name, price: p.price, img: p.img, size, qty: q });
    saveCart(); updateCartCount(); showToast(t('add_ok'));
}
function saveCart() { localStorage.setItem('nikeuzz_cart', JSON.stringify(cart)); }
function updateCartCount() {
    const total = cart.reduce((s, c) => s + c.qty, 0);
    [cartCountEl, bnBadge, mobCartCount].forEach(el => { if (!el) return; el.textContent = total; el.style.display = total > 0 ? 'flex' : 'none'; });
}
$('checkout-btn').addEventListener('click', () => {
    if (!cart.length) return;
    let msg = t('cart_order_msg') + '\n\n';
    cart.forEach(item => { msg += `• ${item.name}\n  ${item.size} × ${item.qty} — ${fmt(item.price * item.qty)}\n\n`; });
    msg += `ИТОГО: ${fmt(cart.reduce((s, c) => s + c.price * c.qty, 0))}`;
    window.open(`${TG_LINK}?text=${encodeURIComponent(msg)}`, '_blank');
});

/* ===== MODAL ===== */
function openModal(id) {
    const p = ALL_PRODS.find(x => x.id === id); if (!p) return;
    currentProduct = p; qty = 1; selectedSize = '';
    $('modal-img').src = p.img;
    $('modal-title').textContent = p.name;
    $('modal-new-price').textContent = fmt(p.price);
    $('modal-old-price').textContent = p.oldPrice ? fmt(p.oldPrice) : '';
    $('modal-discount').textContent = p.oldPrice ? `-${p.disc}%` : '';
    $('modal-discount').style.display = p.oldPrice ? 'inline' : 'none';
    $('modal-desc').textContent = p.desc;
    $('qty-val').textContent = '1';
    const badge = $('modal-badge');
    if (p.badge === 'new') { badge.textContent = t('b_new'); badge.style.cssText = 'background:var(--dark);color:var(--white);border:1px solid var(--gold)'; }
    else if (p.badge === 'sale' || p.oldPrice) { badge.textContent = p.disc + t('b_sale'); badge.style.cssText = 'background:var(--gold);color:var(--black)'; }
    else if (p.badge === 'defect') { badge.textContent = t('b_defect'); badge.style.cssText = 'background:var(--purple);color:var(--white)'; }
    else badge.textContent = '';
    $('modal-tags').innerHTML = p.badge === 'defect' ? `<span class="modal-tag">${t('b_defect')}</span>` :
        (p.badge === 'sale' || p.oldPrice) ? '<span class="modal-tag">SALE</span>' :
            p.badge === 'new' ? `<span class="modal-tag">${t('b_new')}</span>` : '<span class="modal-tag">HIT</span>';
    $('modal-sizes').innerHTML = p.sizes.map(s => `<div class="modal-size" onclick="selectSize(this,'${s}')">${s}</div>`).join('');
    productModal.classList.add('active');
    productOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    productModal.scrollTop = 0;
}
function selectSize(el, size) {
    document.querySelectorAll('.modal-size').forEach(s => s.classList.remove('selected'));
    el.classList.add('selected'); selectedSize = size;
}
$('close-modal').addEventListener('click', closeModal);
productOverlay.addEventListener('click', closeModal);
function closeModal() { productModal.classList.remove('active'); productOverlay.classList.remove('active'); document.body.style.overflow = ''; }
$('qty-minus').addEventListener('click', () => { if (qty > 1) { qty--; $('qty-val').textContent = qty; } });
$('qty-plus').addEventListener('click', () => { qty++; $('qty-val').textContent = qty; });
$('modal-buy-btn').addEventListener('click', () => {
    if (!currentProduct) return;
    if (!selectedSize && currentProduct.sizes[0] !== 'ONE SIZE') { showToast(t('pick_size')); return; }
    addToCart(currentProduct, selectedSize || currentProduct.sizes[0], qty); closeModal();
});
$('tg-order-btn').addEventListener('click', () => {
    if (!currentProduct) return;
    const msg = `Привет! Хочу заказать:\n\n• ${currentProduct.name}\n  ${selectedSize || currentProduct.sizes[0]}\n  ${fmt(currentProduct.price)}`;
    window.open(`${TG_LINK}?text=${encodeURIComponent(msg)}`, '_blank');
});

/* ===== CAT BANNER ===== */
document.querySelectorAll('.cat-item').forEach(item => item.addEventListener('click', () => {
    const sec = item.dataset.section || 'new';
    $('section-' + sec)?.scrollIntoView({ behavior: 'smooth' });
}));

/* ===== ACCOUNT ===== */
$('account-btn').addEventListener('click', () => window.open(TG_LINK, '_blank'));

/* ===== TOAST ===== */
function showToast(msg) {
    toastMsg.textContent = msg; toast.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(() => toast.classList.remove('show'), 2600);
}

/* ===== REVEAL ===== */
function observeReveal() {
    const obs = new IntersectionObserver(entries => {
        entries.forEach((e, i) => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add('visible'), i * 40); obs.unobserve(e.target); } });
    }, { threshold: .04, rootMargin: '0px 0px -25px 0px' });
    document.querySelectorAll('.reveal:not(.visible)').forEach(el => obs.observe(el));
}

/* ===== MOBILE SWIPE GESTURES ===== */
(function () {
    let sx = 0, sy = 0;
    // Cart: swipe right to close
    cartSidebar.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
    cartSidebar.addEventListener('touchend', e => { if (e.changedTouches[0].clientX - sx > 70) closeCart(); }, { passive: true });
    // Modal: swipe down to close
    productModal.addEventListener('touchstart', e => { sy = e.touches[0].clientY; }, { passive: true });
    productModal.addEventListener('touchend', e => { if (e.changedTouches[0].clientY - sy > 90 && productModal.scrollTop === 0) closeModal(); }, { passive: true });
    // Mobile nav: swipe left to close
    mobileNav.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
    mobileNav.addEventListener('touchend', e => { if (sx - e.changedTouches[0].clientX > 70) mobileNav.classList.remove('open'); }, { passive: true });
})();

/* ===== iOS HEIGHT FIX ===== */
function setVH() { document.documentElement.style.setProperty('--vh', window.innerHeight * .01 + 'px'); }
setVH(); window.addEventListener('resize', setVH);
document.addEventListener('touchstart', () => { }, { passive: true });

/* ===== BACK BUTTON ===== */
history.pushState(null, '', location.href);
window.addEventListener('popstate', () => {
    if (productModal.classList.contains('active')) { closeModal(); history.pushState(null, '', location.href); }
    else if (cartSidebar.classList.contains('open')) { closeCart(); history.pushState(null, '', location.href); }
    else if (mobileNav.classList.contains('open')) { mobileNav.classList.remove('open'); history.pushState(null, '', location.href); }
    else if (searchOverlay.classList.contains('active')) { closeSearch(); history.pushState(null, '', location.href); }
});

/* ===== ESC KEY ===== */
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeModal(); closeCart(); closeSearch(); mobileNav.classList.remove('open'); }
});

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
    renderGrid('new-products-grid', newShoes.slice(0, PAGE));
    renderGrid('best-products-grid', bestSel.slice(0, PAGE));
    renderGrid('sale-products-grid', saleProd.slice(0, PAGE));
    renderGrid('defect-products-grid', defectProd.slice(0, PAGE));
    updateCartCount();
    setupSeeAll('see-all-new', 'new');
    setupSeeAll('see-all-best', 'best');
    setupSeeAll('see-all-sale', 'sale');
    setupSeeAll('see-all-defect', 'defect');
    document.querySelectorAll('.section-header,.cat-item,.badge-item,.footer-col,.tg-banner-inner,.hero-stat').forEach(el => el.classList.add('reveal'));
    observeReveal();
    applyLang();
});