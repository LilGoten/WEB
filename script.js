/* --- DATA --- */
const PRODUCTS = [
    {
        id: 1,
        name: "Koopa Troopa",
        price: 8500,
        category: "Coleccionables",
        image: "img-productos/koopa-troopa-1.png",
        images: ["img-productos/koopa-troopa-1.png", "img-productos/koopa-troopa-2.png", "img-productos/koopa-troopa-3.png"],
        description: "Figura clásica del universo Mario. Detalle y acabado suave, ideal para completar tu colección del Reino Champiñón."
    },
    {
        id: 2,
        name: "Goomba",
        price: 7500,
        category: "Coleccionables",
        image: "img-productos/goomba-1.png",
        images: ["img-productos/goomba-1.png", "img-productos/goomba-2.png", "img-productos/goomba-3.png"],
        description: "El enemigo más icónico de Mario. Pequeño pero lleno de carácter, perfecto para decorar escritorios."
    },
    {
        id: 3,
        name: "Tubería Mario Bros",
        price: 6500,
        category: "Coleccionables",
        image: "img-productos/tubo-mario-1.png",
        images: ["img-productos/tubo-mario-1.png", "img-productos/tubo-mario-2.png", "img-productos/tubo-mario-3.png"],
        description: "Clásica tubería verde. Funciona excelente como lapicero o maceta pequeña para plantas suculentas."
    },
    {
        id: 4,
        name: "Jarra Un Poco de Ruido Güiro",
        price: 5500,
        category: "Vasos",
        image: "img-productos/jarra-updr-guiro-1.png",
        images: ["img-productos/jarra-updr-guiro-1.png", "img-productos/jarra-updr-guiro-2.png"],
        description: "Jarra divertida con textura estilo güiro. Ideal para fiestas y ponerle un poco de ruido a tus bebidas."
    },
    {
        id: 5,
        name: "Vaso Carpincho con Mate",
        price: 4500,
        category: "Vasos",
        image: "img-productos/vaso-carpincho-mate-1.png",
        images: ["img-productos/vaso-carpincho-mate-1.png", "img-productos/vaso-carpincho-mate-2.png", "img-productos/vaso-carpincho-mate-3.png"],
        description: "Vaso temático de Carpincho disfrutando un mate. Ideal para tereré o bebidas frías."
    },
    {
        id: 6,
        name: "Vaso Fernetero",
        price: 4000,
        category: "Vasos",
        image: "img-productos/vaso-fernetero-1.png",
        images: ["img-productos/vaso-fernetero-1.png", "img-productos/vaso-fernetero-2.png"],
        description: "El clásico diseño de botella cortada, pero impreso en 3D con bordes suaves y seguros. Indispensable para la previa."
    },
    {
        id: 7,
        name: "Gato Silvestre",
        price: 9800,
        category: "Coleccionables",
        image: "img-productos/gato-silvestre-1.png",
        images: ["img-productos/gato-silvestre-1.png", "img-productos/gato-silvestre-2.png", "img-productos/gato-silvestre-3.png"],
        description: "Figura clásica de los Looney Tunes. Silvestre esperando atrapar a Piolín. Excelente pieza de colección."
    },
    {
        id: 8,
        name: "Toad",
        price: 7000,
        category: "Coleccionables",
        image: "img-productos/toad-1.png",
        images: ["img-productos/toad-1.png", "img-productos/toad-2.png", "img-productos/toad-3.png"],
        description: "El habitante más simpático del Reino Champiñón. Figura colorida y alegre."
    },
    {
        id: 9,
        name: "Jarra LED",
        price: 7500,
        category: "Vasos",
        image: "img-productos/jarra-led-1.png",
        images: ["img-productos/jarra-led-1.png", "img-productos/jarra-led-2.png", "img-productos/jarra-led-3.png"],
        badge: "Nuevo",
        description: "Jarra innovadora con base para luces LED. Ilumina tus bebidas en la oscuridad."
    },
    {
        id: 10,
        name: "Gallo Claudio",
        price: 9500,
        category: "Coleccionables",
        image: "img-productos/gallo-claudio-1.png",
        images: ["img-productos/gallo-claudio-1.png", "img-productos/gallo-claudio-2.png", "img-productos/gallo-claudio-3.png"],
        description: "El inconfundible gallo de los dibujos animados. Una pieza grande y llena de personalidad."
    },
    {
        id: 11,
        name: "Wolverine",
        price: 9800,
        category: "Coleccionables",
        image: "img-productos/wolverine-1.png",
        images: ["img-productos/wolverine-1.png", "img-productos/wolverine-2.png", "img-productos/wolverine-3.png"],
        description: "Figura detallada de Logan. Acabado robusto y postura de acción."
    },
    {
        id: 12,
        name: "Luigi",
        price: 7000,
        category: "Coleccionables",
        image: "img-productos/luigi-1.png",
        images: ["img-productos/luigi-1.png", "img-productos/luigi-2.png", "img-productos/luigi-3.png"],
        description: "El hermano de Mario, con su clásico traje verde. Ideal para acompañar a Mario."
    },
    {
        id: 13,
        name: "Equilibrio",
        price: 5200,
        category: "Juguetes",
        image: "img-productos/equilibrio-1.png",
        images: ["img-productos/equilibrio-1.png", "img-productos/equilibrio-2.png", "img-productos/equilibrio-3.png"],
        description: "Juego de desafío y paciencia. Pon a prueba tu pulso con esta figura de equilibrio."
    },
    {
        id: 14,
        name: "Deadpool",
        price: 9500,
        category: "Coleccionables",
        image: "img-productos/deadpool-1.png",
        images: ["img-productos/deadpool-1.png", "img-productos/deadpool-2.png", "img-productos/deadpool-3.png"],
        description: "El mercenario bocazas en formato impreso. Gran nivel de detalle en el traje."
    },
    {
        id: 15,
        name: "Boo",
        price: 6500,
        category: "Coleccionables",
        image: "img-productos/boo-1.png",
        images: ["img-productos/boo-1.png", "img-productos/boo-2.png", "img-productos/boo-3.png"],
        description: "El fantasma tímido de la mansión. Diseño redondo y simpático."
    }
];

/* --- STATE --- */
let cart = JSON.parse(localStorage.getItem('larana_cart')) || [];
let currentCategory = 'Todos';
let currentSort = 'default';
let currentModalImageIndex = 0;
let currentModalImages = [];
let currentPage = 1;
const itemsPerPage = 12;

let mp;
try {
    if(window.MercadoPago) {
        mp = new MercadoPago('TEST-73268802-5369-450f-9333-524671400000', {
            locale: 'es-AR'
        });
    } else {
        console.warn("MercadoPago SDK not loaded.");
    }
} catch (e) {
    console.error("Error initializing MercadoPago:", e);
}

/* --- DOM ELEMENTS --- */
const dom = {
    cartSidebar: document.getElementById('cart-sidebar'),
    cartBackdrop: document.getElementById('cart-backdrop'),
    cartItemsContainer: document.getElementById('cart-items'),
    cartTotal: document.getElementById('cart-total'),
    cartCountBadges: document.querySelectorAll('.cart-count-badge'),
    productGrid: document.getElementById('product-grid'),
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toast-message'),
    filterButtons: document.querySelectorAll('.filter-btn'),
    sortSelect: document.getElementById('sort-select'),
    modal: document.getElementById('product-modal'),
    modalBackdrop: document.getElementById('product-modal-backdrop'),
    modalContent: document.getElementById('product-modal-content'),
    // Modal Elements
    mImg: document.getElementById('m-img'),
    mCategory: document.getElementById('m-category'),
    mTitle: document.getElementById('m-title'),
    mPrice: document.getElementById('m-price'),
    mDesc: document.getElementById('m-desc'),
    mAddBtn: document.getElementById('m-add-btn')
};

/* --- INITIALIZATION --- */
document.addEventListener('DOMContentLoaded', () => {
    updateCartUI();
    initScrollAnimations();
    
    // Only render products if we are on the shop page
    if (dom.productGrid) {
        renderProducts();
        setupFilters();
    }
});

/* --- SCROLL ANIMATIONS --- */
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.reveal-hidden').forEach(el => observer.observe(el));
}

/* --- SCROLL HANDLER (OPTIMIZED) --- */
let lastKnownScrollPosition = 0;
let ticking = false;

window.addEventListener('scroll', () => {
    lastKnownScrollPosition = window.scrollY;

    if (!ticking) {
        window.requestAnimationFrame(() => {
            handleScroll(lastKnownScrollPosition);
            ticking = false;
        });
        ticking = true;
    }
});

function handleScroll(scrollY) {
    const navbar = document.getElementById('navbar');
    const navContainer = document.getElementById('nav-container');
    const scrollProgress = document.getElementById('scroll-progress');
    const backToTop = document.getElementById('back-to-top');
    
    // 0. Hero Parallax
    const heroBg = document.getElementById('hero-bg');
    if (heroBg) {
        heroBg.style.transform = `translateY(${scrollY * 0.3}px)`;
    }

    // 1. Navbar Logic
    if (scrollY > 20) {
        navbar?.classList.add('nav-scrolled');
        navContainer?.classList.remove('h-20');
        navContainer?.classList.add('h-16');
    } else {
        navbar?.classList.remove('nav-scrolled');
        navContainer?.classList.add('h-20');
        navContainer?.classList.add('h-16');
    }

    // 2. Progress Bar
    if (scrollProgress) {
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (scrollY / height) * 100;
        scrollProgress.style.width = scrolled + "%";
    }

    // 3. Back to Top
    if (backToTop) {
        if (scrollY > 500) {
            backToTop.classList.remove('translate-y-24', 'opacity-0');
        } else {
            backToTop.classList.add('translate-y-24', 'opacity-0');
        }
    }
}

/* --- CART LOGIC --- */
function toggleCart() {
    const isOpen = !dom.cartSidebar.classList.contains('translate-x-full');
    if (isOpen) {
        dom.cartSidebar.classList.add('translate-x-full');
        dom.cartSidebar.classList.remove('translate-x-0');
        dom.cartBackdrop.classList.add('hidden');
    } else {
        dom.cartSidebar.classList.remove('translate-x-full');
        dom.cartSidebar.classList.add('translate-x-0');
        dom.cartBackdrop.classList.remove('hidden');
    }
}

function addToCart(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartUI();
    showToast(`${product.name} agregado`);
    
    dom.cartCountBadges.forEach(badge => {
        badge.classList.remove('cart-bump');
        void badge.offsetWidth; 
        badge.classList.add('cart-bump');
    });
    
    if(dom.modal && dom.modal.classList.contains('modal-open')) {
        closeModal();
    }
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartUI();
}

function updateQuantity(id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) removeFromCart(id);
        else {
            saveCart();
            updateCartUI();
        }
    }
}

function saveCart() {
    localStorage.setItem('larana_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    dom.cartCountBadges.forEach(badge => {
        badge.textContent = totalCount;
        badge.style.display = totalCount > 0 ? 'flex' : 'none';
    });

    if (dom.cartItemsContainer) {
        dom.cartItemsContainer.innerHTML = '';
        let total = 0;

        if (cart.length === 0) {
            dom.cartItemsContainer.innerHTML = `
                <div class="flex flex-col items-center justify-center h-full text-gray-500 opacity-60 py-10">
                    <i class="fas fa-shopping-cart text-4xl mb-4 text-brand-accent"></i>
                    <p class="text-lg">Tu carrito está vacío</p>
                </div>
            `;
            document.getElementById('checkout-btn')?.classList.add('hidden');
        } else {
            cart.forEach(item => {
                total += item.price * item.quantity;
                const div = document.createElement('div');
                div.className = 'flex gap-4 p-4 rounded-xl bg-black/30 border border-brand-border animate-fade-in';
                div.innerHTML = `
                    <img src="${item.image}" onerror="this.onerror=null; this.src='img/placeholder.png'" class="w-16 h-16 rounded-lg object-cover">
                    <div class="flex-1 flex flex-col justify-between">
                        <div>
                            <h3 class="font-medium text-sm line-clamp-1 text-white">${item.name}</h3>
                            <p class="text-brand-accent font-bold mt-1 text-sm">$${item.price.toLocaleString()}</p>
                        </div>
                        <div class="flex items-center justify-between mt-2">
                            <div class="flex items-center gap-2 bg-brand-surface rounded-lg p-1 border border-brand-border">
                                <button onclick="updateQuantity(${item.id}, -1)" class="w-6 h-6 flex items-center justify-center hover:text-brand-accent transition-colors"><i class="fas fa-minus text-[10px]"></i></button>
                                <span class="text-xs font-mono w-4 text-center text-white">${item.quantity}</span>
                                <button onclick="updateQuantity(${item.id}, 1)" class="w-6 h-6 flex items-center justify-center hover:text-brand-accent transition-colors"><i class="fas fa-plus text-[10px]"></i></button>
                            </div>
                            <button onclick="removeFromCart(${item.id})" class="text-gray-500 hover:text-red-500 transition-colors"><i class="fas fa-trash-alt text-sm"></i></button>
                        </div>
                    </div>
                `;
                dom.cartItemsContainer.appendChild(div);
            });
            document.getElementById('checkout-btn')?.classList.remove('hidden');
        }

        if (dom.cartTotal) dom.cartTotal.textContent = `$${total.toLocaleString()}`;
    }
}

/* --- CHECKOUT LOGIC (MERCADO PAGO) --- */
function initCheckout() {
    if (cart.length === 0) return;
    toggleCart();
    document.getElementById('checkout-modal').classList.remove('hidden');
    goToStep1();
}

function closeCheckoutModal() {
    document.getElementById('checkout-modal').classList.add('hidden');
}

function goToStep1() {
    document.getElementById('checkout-step-1').classList.remove('hidden');
    document.getElementById('checkout-step-2').classList.add('hidden');
}

function goToStep2() {
    const requiredIds = ['input-name', 'input-phone', 'input-address', 'input-city', 'input-cp'];
    let valid = true;
    requiredIds.forEach(id => {
        const el = document.getElementById(id);
        if(!el.value.trim()) {
            el.style.borderColor = 'red';
            valid = false;
        } else {
            el.style.borderColor = 'rgba(255,255,255,0.1)';
        }
    });

    if(!valid) {
        showToast('Completa todos los campos');
        return;
    }

    renderCheckoutSummary();
    document.getElementById('checkout-step-1').classList.add('hidden');
    document.getElementById('checkout-step-2').classList.remove('hidden');
    
    createCheckoutButton();
}

function renderCheckoutSummary() {
    const container = document.getElementById('order-summary');
    container.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        total += item.price * item.quantity;
        const row = document.createElement('div');
        row.className = 'flex justify-between';
        row.innerHTML = `<span>${item.quantity}x ${item.name}</span> <span>$${(item.price * item.quantity).toLocaleString()}</span>`;
        container.appendChild(row);
    });
    document.getElementById('checkout-total').textContent = `$${total.toLocaleString()}`;
}

async function createCheckoutButton() {
    const container = document.getElementById('wallet_container');
    container.innerHTML = '<div class="text-gray-500 text-sm animate-pulse">Cargando botón de pago...</div>';
    
    if (!mp) {
        container.innerHTML = '<div class="text-red-500 text-sm">Error: No se pudo cargar Mercado Pago. Revisa tu conexión o bloqueadores de anuncios.</div>';
        return;
    }

    setTimeout(() => {
        container.innerHTML = '';
        mp.bricks().create("wallet", "wallet_container", {
            initialization: {
                preferenceId: "YOUR_PREFERENCE_ID", 
            },
            customization: {
                texts: {
                    valueProp: 'security_safety',
                },
            },
        }).catch(e => {
            console.error(e);
            container.innerHTML = '<div class="text-red-500 text-sm">Error al cargar el botón de pago. Intenta más tarde.</div>';
        });
    }, 1500);
}

/* --- PRODUCT LISTING & FILTERING --- */
function renderProducts() {
    if (!dom.productGrid) return;

    if (window.renderTimeout) clearTimeout(window.renderTimeout);

    const skeletonHTML = `
        <div class="bg-brand-surface rounded-2xl border border-white/5 overflow-hidden h-full flex flex-col">
            <div class="h-64 w-full skeleton"></div>
            <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                    <div class="h-3 w-20 skeleton mb-2"></div>
                    <div class="h-6 w-3/4 skeleton"></div>
                </div>
                <div class="flex items-end justify-between mt-4">
                    <div class="h-6 w-20 skeleton"></div>
                    <div class="h-10 w-10 rounded-full skeleton"></div>
                </div>
            </div>
        </div>
    `;
    
    dom.productGrid.innerHTML = Array(itemsPerPage).fill(skeletonHTML).join('');
    const paginationContainer = document.getElementById('pagination-controls');
    if(paginationContainer) paginationContainer.innerHTML = '';

    window.renderTimeout = setTimeout(() => {
        let filtered = PRODUCTS.filter(p => currentCategory === 'Todos' || p.category === currentCategory);

        if (currentSort === 'asc') filtered.sort((a, b) => a.price - b.price);
        if (currentSort === 'desc') filtered.sort((a, b) => b.price - a.price);

        const totalItems = filtered.length;
        const totalPages = Math.ceil(totalItems / itemsPerPage);
        
        if (currentPage > totalPages) currentPage = 1;
        
        const start = (currentPage - 1) * itemsPerPage;
        const paginatedItems = filtered.slice(start, start + itemsPerPage);

        dom.productGrid.innerHTML = '';
        
        if (paginatedItems.length === 0) {
            dom.productGrid.innerHTML = `<div class="col-span-full text-center py-20 text-gray-500">No hay productos en esta categoría.</div>`;
            return;
        }

        paginatedItems.forEach((product, index) => {
            const badgeHTML = product.badge ? 
                `<div class="absolute top-4 left-4 z-10 bg-brand-accent text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">${product.badge}</div>` : '';

            const delay = index * 50;

            const html = `
                <div class="group relative bg-brand-surface rounded-2xl border border-white/5 overflow-hidden hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 neon-shadow h-full flex flex-col animate-fade-in" style="animation-delay: ${delay}ms; opacity: 0; animation-fill-mode: forwards;">
                    ${badgeHTML}
                    
                    <div class="aspect-square w-full overflow-hidden relative cursor-pointer bg-brand-surface/50" onclick="openModal(${product.id})">
                        <div class="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                        <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20 pointer-events-none">
                            <span class="bg-black/70 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium border border-white/10">Ver Detalles</span>
                        </div>
                        <img 
                            src="${product.image}" 
                            alt="${product.name}" 
                            loading="lazy" 
                            onerror="this.onerror=null; this.src='img/placeholder.png'" 
                            onload="this.classList.remove('opacity-0')"
                            class="w-full h-full object-contain p-8 transform group-hover:scale-110 transition-all duration-700 opacity-0 relative z-0"
                        >
                    </div>

                    <div class="p-5 flex-1 flex flex-col justify-between">
                        <div>
                            <span class="text-xs text-gray-500 uppercase tracking-wider">${product.category}</span>
                            <h3 class="text-lg font-bold text-white mt-1 group-hover:text-brand-accent transition-colors cursor-pointer" onclick="openModal(${product.id})">${product.name}</h3>
                        </div>
                        <div class="flex items-end justify-between mt-4">
                            <span class="text-xl font-medium text-brand-accent">$${product.price.toLocaleString()}</span>
                            <button onclick="addToCart(${product.id})" class="w-10 h-10 rounded-full bg-white/10 hover:bg-brand-accent hover:text-black flex items-center justify-center text-white transition-colors">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
            dom.productGrid.insertAdjacentHTML('beforeend', html);
        });

        renderPagination(totalPages);
        initScrollAnimations();
    }, 600); 
}

function renderPagination(totalPages) {
    const container = document.getElementById('pagination-controls');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (totalPages <= 1) return;

    const prevBtn = document.createElement('button');
    prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
    prevBtn.className = `w-10 h-10 rounded-lg flex items-center justify-center border border-white/10 pagination-btn ${currentPage === 1 ? 'text-gray-600 cursor-not-allowed' : 'text-white cursor-pointer'}`;
    prevBtn.disabled = currentPage === 1;
    prevBtn.onclick = () => {
        if (currentPage > 1) {
            currentPage--;
            renderProducts();
            window.scrollTo({top: 0, behavior: 'smooth'});
        }
    };
    container.appendChild(prevBtn);

    for (let i = 1; i <= totalPages; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.innerText = i;
        pageBtn.className = `w-10 h-10 rounded-lg flex items-center justify-center border pagination-btn ${
            currentPage === i 
            ? 'bg-brand-accent text-black font-bold border-brand-accent' 
            : 'text-white border-white/10 cursor-pointer'
        }`;
        pageBtn.onclick = () => {
            if (currentPage !== i) {
                currentPage = i;
                renderProducts();
                window.scrollTo({top: 0, behavior: 'smooth'});
            }
        };
        container.appendChild(pageBtn);
    }

    const nextBtn = document.createElement('button');
    nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
    nextBtn.className = `w-10 h-10 rounded-lg flex items-center justify-center border border-white/10 pagination-btn ${currentPage === totalPages ? 'text-gray-600 cursor-not-allowed' : 'text-white cursor-pointer'}`;
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.onclick = () => {
        if (currentPage < totalPages) {
            currentPage++;
            renderProducts();
            window.scrollTo({top: 0, behavior: 'smooth'});
        }
    };
    container.appendChild(nextBtn);
}

function setupFilters() {
    dom.filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            dom.filterButtons.forEach(b => {
                b.classList.remove('bg-brand-accent', 'text-black', 'font-bold', 'shadow-[0_0_15px_rgba(0,224,85,0.2)]');
                b.classList.add('text-gray-400', 'filter-btn-hover', 'border-transparent');
            });
            e.target.classList.remove('text-gray-400', 'filter-btn-hover', 'border-transparent');
            e.target.classList.add('bg-brand-accent', 'text-black', 'font-bold', 'shadow-[0_0_15px_rgba(0,224,85,0.2)]');
            
            currentCategory = e.target.dataset.category;
            currentPage = 1;
            
            const breadcrumbEl = document.getElementById('breadcrumb-category');
            if (breadcrumbEl) {
                breadcrumbEl.textContent = currentCategory;
            }

            renderProducts();
        });
    });

    dom.sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        currentPage = 1;
        renderProducts();
    });
}

/* --- MODAL LOGIC (CAROUSEL) --- */
function openModal(id) {
    const product = PRODUCTS.find(p => p.id === id);
    if(!product || !dom.modal) return;

    currentModalImageIndex = 0;
    currentModalImages = product.images && product.images.length > 0 
        ? product.images 
        : [product.image]; 

    const imgContainer = dom.mImg.parentElement;
    if (!imgContainer.querySelector('.carousel-btn')) {
        imgContainer.classList.add('relative', 'group'); 
        
        const prevBtn = document.createElement('button');
        prevBtn.className = 'carousel-btn absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-brand-accent text-white hover:text-black w-10 h-10 rounded-full flex items-center justify-center transition-all z-20 opacity-0 group-hover:opacity-100';
        prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
        prevBtn.onclick = (e) => { e.stopPropagation(); prevImage(); };
        
        const nextBtn = document.createElement('button');
        nextBtn.className = 'carousel-btn absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-brand-accent text-white hover:text-black w-10 h-10 rounded-full flex items-center justify-center transition-all z-20 opacity-0 group-hover:opacity-100';
        nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
        nextBtn.onclick = (e) => { e.stopPropagation(); nextImage(); };

        imgContainer.appendChild(prevBtn);
        imgContainer.appendChild(nextBtn);
    }

    updateModalImage();

    dom.mCategory.textContent = product.category;
    dom.mTitle.textContent = product.name;
    dom.mPrice.textContent = `$${product.price.toLocaleString()}`;
    dom.mDesc.textContent = product.description || "Descripción no disponible para este producto.";
    
    const newBtn = dom.mAddBtn.cloneNode(true);
    dom.mAddBtn.parentNode.replaceChild(newBtn, dom.mAddBtn);
    dom.mAddBtn = newBtn;
    dom.mAddBtn.addEventListener('click', () => addToCart(product.id));

    document.body.style.overflow = 'hidden';
    dom.modal.classList.remove('hidden', 'modal-closed');
    dom.modal.classList.add('modal-open');
}

function updateModalImage() {
    dom.mImg.style.opacity = '0';
    setTimeout(() => {
        dom.mImg.src = currentModalImages[currentModalImageIndex];
        dom.mImg.onerror = function() { this.src = 'img/placeholder.png'; };
        dom.mImg.onload = () => { dom.mImg.style.opacity = '1'; };
    }, 150);
}

function nextImage() {
    currentModalImageIndex = (currentModalImageIndex + 1) % currentModalImages.length;
    updateModalImage();
}

function prevImage() {
    currentModalImageIndex = (currentModalImageIndex - 1 + currentModalImages.length) % currentModalImages.length;
    updateModalImage();
}

function closeModal() {
    if(!dom.modal) return;
    document.body.style.overflow = '';
    dom.modal.classList.remove('modal-open');
    dom.modal.classList.add('modal-closed');
    setTimeout(() => {
        dom.modal.classList.add('hidden');
    }, 300);
}

/* --- TOAST NOTIFICATION --- */
function showToast(message) {
    dom.toastMessage.textContent = message;
    dom.toast.classList.remove('translate-y-10', 'opacity-0');
    setTimeout(() => {
        dom.toast.classList.add('translate-y-10', 'opacity-0');
    }, 3000);
}