# TASKS.md — Plan de Ejecución Completo para Punto Vaquero

> **Para la IA que ejecute este plan:**
> Lee primero `CLAUDE.md` para entender el negocio y el contexto completo.
> El proyecto es HTML/CSS puro. NO hay build step, NO hay npm, NO hay framework.
> El sitio está en producción en https://www.puntovaquero.com (Cloudflare Pages).
> Cualquier `git push origin main` despliega automáticamente en ~30 segundos.
> El token de GitHub y las credenciales están en `info.txt` (no está en Git).

---

## ESTADO ACTUAL (27 Junio 2026)

### Archivos existentes en el repo:
```
punto-vaquero/
├── index.html        ← Página principal (529 líneas, tiene bugs conocidos)
├── styles.css        ← Estilos (572 líneas, funcionales pero incompletos)
├── assets/           ← 23 imágenes de productos (todas presentes)
├── robots.txt.html   ← ARCHIVO BASURA — eliminar
├── CLAUDE.md         ← Contexto del negocio para IAs
├── ROADMAP.md        ← Plan por fases
├── README.md         ← Documentación general
└── .gitignore        ← Excluye info.txt y .DS_Store
```

### Bugs conocidos a corregir:
1. `filterProducts()` usa `event` global → falla en Safari/Firefox modernos
2. No hay menú hamburguesa en móvil → navbar colapsa feo
3. Imágenes sin `loading="lazy"` → lento en móvil
4. `robots.txt.html` es un archivo descargado por error → eliminar

---

## TAREA 1 — Limpiar y corregir bugs base

### 1.1 Eliminar robots.txt.html
```bash
git rm robots.txt.html
```

### 1.2 Fix filterProducts en index.html
Buscar en `index.html` (línea ~130):
```html
<!-- ANTES: -->
<button class="filter-btn active" onclick="filterProducts('todos')">Todos</button>
<button class="filter-btn" onclick="filterProducts('botas')">🥾 Botas</button>
```
Cambiar TODOS los botones del filtro para pasar `this`:
```html
<!-- DESPUÉS: -->
<button class="filter-btn active" onclick="filterProducts('todos', this)">Todos</button>
<button class="filter-btn" onclick="filterProducts('botas', this)">🥾 Botas</button>
<button class="filter-btn" onclick="filterProducts('sombreros', this)">🤠 Sombreros</button>
<button class="filter-btn" onclick="filterProducts('gorras', this)">🧢 Gorras</button>
<button class="filter-btn" onclick="filterProducts('accesorios', this)">👜 Accesorios</button>
<button class="filter-btn" onclick="filterProducts('ropa', this)">👖 Ropa</button>
```

Buscar el `<script>` con filterProducts (línea ~454) y reemplazarlo:
```html
<!-- ANTES: -->
<script>
function filterProducts(cat) {
    const cards = document.querySelectorAll('.product-card');
    const btns = document.querySelectorAll('.filter-btn');
    btns.forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');
    cards.forEach(card => {
        if (cat === 'todos' || card.dataset.cat === cat) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}
</script>

<!-- DESPUÉS: -->
<script>
function filterProducts(cat, btn) {
    const cards = document.querySelectorAll('.product-card');
    const btns = document.querySelectorAll('.filter-btn');
    btns.forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    cards.forEach(card => {
        if (cat === 'todos' || card.dataset.cat === cat) {
            card.style.display = '';
            card.style.removeProperty('display');
        } else {
            card.style.display = 'none';
        }
    });
}
</script>
```

### 1.3 Añadir loading="lazy" a todas las imágenes de productos
En `index.html`, todas las `<img>` dentro de `.product-image-container` deben tener `loading="lazy"`. La imagen del hero (`assets/logo.jpeg` y `assets/hero.png`) NO deben tener lazy (son above the fold).

Ejemplo — buscar y reemplazar este patrón para cada img de producto:
```html
<!-- ANTES: -->
<img src="assets/bota_dubai.jpeg" alt="Bota Hombre Dubái">

<!-- DESPUÉS: -->
<img src="assets/bota_dubai.jpeg" alt="Bota Hombre Dubái" loading="lazy" width="400" height="380">
```
Hacer esto para TODOS los productos (hay 19 imágenes de producto).

---

## TAREA 2 — Mejorar el `<head>` con SEO y Open Graph

Reemplazar el `<head>` actual de `index.html` (líneas 1-11) con esta versión completa:

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <!-- SEO Primary -->
    <title>Punto Vaquero | Botas Vaqueras y Moda Western Premium · España</title>
    <meta name="description" content="Botas vaqueras, sombreros cowboy y moda western premium. Importación directa desde México. Stock en España. Envío a toda Europa.">
    <meta name="keywords" content="botas vaqueras, sombreros cowboy, moda western, botas tejanas, cinturones western, España, moda cowboy">
    <meta name="author" content="Punto Vaquero">
    <link rel="canonical" href="https://www.puntovaquero.com/">

    <!-- Open Graph (WhatsApp, Instagram, Facebook, TikTok previews) -->
    <meta property="og:type" content="website">
    <meta property="og:url" content="https://www.puntovaquero.com/">
    <meta property="og:title" content="Punto Vaquero | Moda Western Premium">
    <meta property="og:description" content="Botas vaqueras, sombreros cowboy y accesorios western auténticos. Importación directa desde México. Stock en España.">
    <meta property="og:image" content="https://www.puntovaquero.com/assets/hero.png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:locale" content="es_ES">
    <meta property="og:site_name" content="Punto Vaquero">

    <!-- Twitter / TikTok Card -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="Punto Vaquero | Moda Western Premium">
    <meta name="twitter:description" content="Botas vaqueras y moda western auténtica desde México. Stock en España.">
    <meta name="twitter:image" content="https://www.puntovaquero.com/assets/hero.png">

    <!-- Schema.org: Store -->
    <script type="application/ld+json">
    {
        "@context": "https://schema.org",
        "@type": "Store",
        "name": "Punto Vaquero",
        "description": "Importación directa de moda western desde México. Botas, sombreros y accesorios cowboy premium.",
        "url": "https://www.puntovaquero.com",
        "telephone": "+34657681488",
        "email": "info@puntovaquero.com",
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Madrid",
            "addressCountry": "ES"
        },
        "sameAs": [
            "https://www.instagram.com/puntovaquero.es",
            "https://www.tiktok.com/@puntovaquero.es",
            "https://www.facebook.com/puntovaquero.es"
        ]
    }
    </script>

    <!-- Styles y Fonts -->
    <link rel="stylesheet" href="styles.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
</head>
```

---

## TAREA 3 — Menú hamburguesa para móvil

### 3.1 Modificar el navbar en index.html
Reemplazar el `<nav>` actual (líneas 13-22):
```html
<!-- ANTES: -->
<nav class="navbar">
    <div class="logo-text">PUNTO VAQUERO</div>
    <div class="nav-links">
        <a href="#coleccion">Colección</a>
        <a href="#artesania">Artesanía</a>
        <a href="#testimonios">Reseñas</a>
        <a href="https://wa.me/34657681488" target="_blank" class="btn-primary small"><span class="wa-icon">📱</span> Contactar</a>
    </div>
</nav>

<!-- DESPUÉS: -->
<nav class="navbar" id="navbar">
    <a href="#" class="logo-text">PUNTO VAQUERO</a>
    <button class="nav-toggle" id="navToggle" aria-label="Abrir menú" aria-expanded="false" aria-controls="navLinks">
        <span></span>
        <span></span>
        <span></span>
    </button>
    <div class="nav-links" id="navLinks" role="navigation">
        <a href="#coleccion" onclick="closeMenu()">Colección</a>
        <a href="#artesania" onclick="closeMenu()">Artesanía</a>
        <a href="#mayoristas" onclick="closeMenu()">Mayoristas</a>
        <a href="#testimonios" onclick="closeMenu()">Reseñas</a>
        <a href="https://wa.me/34657681488" target="_blank" rel="noopener" class="btn-primary small" onclick="closeMenu()">
            <span aria-hidden="true">📱</span> Contactar
        </a>
    </div>
</nav>
```

### 3.2 Añadir JS del hamburger (al final del body, antes del cierre `</body>`)
```html
<script>
// Hamburger menu
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
});

function closeMenu() {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
}

// Cerrar menú al hacer click fuera
document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
        closeMenu();
    }
});
</script>
```

### 3.3 Añadir CSS del hamburger en styles.css (al final del archivo)
```css
/* ===== HAMBURGER MENU ===== */
.nav-toggle {
    display: none;
    flex-direction: column;
    justify-content: space-between;
    width: 28px;
    height: 20px;
    background: transparent;
    border: none;
    cursor: pointer;
    padding: 0;
    z-index: 1001;
}

.nav-toggle span {
    display: block;
    width: 100%;
    height: 2px;
    background-color: var(--color-gold);
    border-radius: 2px;
    transition: all 0.3s ease;
    transform-origin: center;
}

.nav-toggle.open span:nth-child(1) {
    transform: translateY(9px) rotate(45deg);
}
.nav-toggle.open span:nth-child(2) {
    opacity: 0;
    transform: scaleX(0);
}
.nav-toggle.open span:nth-child(3) {
    transform: translateY(-9px) rotate(-45deg);
}

@media (max-width: 768px) {
    .nav-toggle {
        display: flex;
    }

    .navbar {
        flex-wrap: wrap;
        padding: 16px 5%;
    }

    .nav-links {
        display: none;
        flex-direction: column;
        width: 100%;
        padding: 20px 0 10px;
        gap: 8px;
        order: 3;
    }

    .nav-links.open {
        display: flex;
    }

    .nav-links a:not(.btn-primary) {
        padding: 12px 0;
        border-bottom: 1px solid rgba(203, 163, 101, 0.1);
        font-size: 1.1rem;
    }

    .nav-links .btn-primary {
        margin-top: 10px;
        text-align: center;
        justify-content: center;
    }
}
```

---

## TAREA 4 — Sistema de productos en JavaScript (fácil de actualizar)

### 4.1 Reemplazar TODO el `<div id="productGrid">` y sus hijos con este sistema dinámico

Añadir ANTES del cierre `</body>` (pero después del script del hamburger) el objeto de productos y el renderizador. Luego vaciar el `<div id="productGrid">` en el HTML.

**Paso A:** Vaciar el productGrid en el HTML — el div debe quedar así:
```html
<div class="product-grid" id="productGrid">
    <!-- Los productos se renderizan desde JS — editar el objeto PRODUCTS abajo -->
</div>
```

**Paso B:** Añadir este bloque `<script>` al final del body:

```html
<script>
// ============================================================
// CONFIGURACIÓN DE PRODUCTOS
// Para actualizar precios: cambia price: null a price: 129
// Para actualizar stock: 'in' | 'low' | 'out'
// ============================================================
const PRODUCTS = [
    // ── BOTAS HOMBRE ──────────────────────────────────────
    {
        id: 'bota-dubai',
        name: 'Bota Hombre Dubái',
        cat: 'botas',
        tag: 'Botas · Hombre',
        img: 'assets/bota_dubai.jpeg',
        desc: 'Piel genuina, diseño exclusivo y horma texana tradicional.',
        price: null,      // ← Pon el precio: ej. 129
        stock: 'in',      // 'in' | 'low' | 'out'
        badge: 'Novedad',
    },
    {
        id: 'bota-bulldog',
        name: 'Bota Hombre Bulldog',
        cat: 'botas',
        tag: 'Botas · Hombre',
        img: 'assets/bota_bulldog.jpeg',
        desc: 'Resistencia y carácter. Piel de primera, estilo ranch clásico.',
        price: null,
        stock: 'in',
        badge: null,
    },
    // ── BOTAS MUJER ───────────────────────────────────────
    {
        id: 'bota-sassy',
        name: 'Bota Mujer Sassy',
        cat: 'botas',
        tag: 'Botas · Mujer',
        img: 'assets/bota_sassy.jpeg',
        desc: 'Western moderno con estilo. Acabados impecables y piel premium.',
        price: null,
        stock: 'in',
        badge: 'Top Ventas',
    },
    {
        id: 'bota-cristal-negra',
        name: 'Bota Mujer Cristal Negra',
        cat: 'botas',
        tag: 'Botas · Mujer',
        img: 'assets/bota_cristal_negra.jpeg',
        desc: 'Elegancia nocturna western. Detalles únicos y piel de calidad.',
        price: null,
        stock: 'in',
        badge: null,
    },
    {
        id: 'bota-madame',
        name: 'Bota Mujer Madame',
        cat: 'botas',
        tag: 'Botas · Mujer',
        img: 'assets/bota_madame.jpeg',
        desc: 'Sofisticación y autenticidad en un diseño único.',
        price: null,
        stock: 'in',
        badge: null,
    },
    {
        id: 'bota-opera',
        name: 'Bota Modelo Opera',
        cat: 'botas',
        tag: 'Botas · Mujer',
        img: 'assets/bota_opera.jpeg',
        desc: 'Estilo delicado con alma western. Perfecta para cualquier ocasión.',
        price: null,
        stock: 'in',
        badge: null,
    },
    // ── SOMBREROS ─────────────────────────────────────────
    {
        id: 'sombrero-oklahoma',
        name: 'Sombrero Oklahoma',
        cat: 'sombreros',
        tag: 'Sombrero',
        img: 'assets/sombrero_oklahoma.jpeg',
        desc: 'Fieltro premium, estilo cowboy auténtico. Fabricado por artesanos.',
        price: null,
        stock: 'in',
        badge: 'Novedad',
    },
    {
        id: 'sombrero-bongora',
        name: 'Sombrero Bongora',
        cat: 'sombreros',
        tag: 'Sombrero',
        img: 'assets/sombrero_bongora.jpeg',
        desc: 'Ala ancha y carácter. Un clásico western en su máxima expresión.',
        price: null,
        stock: 'in',
        badge: null,
    },
    {
        id: 'sombrero-bongora-r8',
        name: 'Sombrero Bongora R-8',
        cat: 'sombreros',
        tag: 'Sombrero',
        img: 'assets/sombrero_bongora_r8.jpeg',
        desc: 'Edición especial R-8. Fieltro de alta calidad y acabado fino.',
        price: null,
        stock: 'in',
        badge: null,
    },
    {
        id: 'sombrero-cheyenne',
        name: 'Sombrero 300X Cheyenne',
        cat: 'sombreros',
        tag: 'Sombrero',
        img: 'assets/sombrero_cheyenne_300x.jpeg',
        desc: 'Calidad 300X, el estándar premium del sombrero western.',
        price: null,
        stock: 'in',
        badge: null,
    },
    {
        id: 'sombrero-zacatecas',
        name: 'Sombrero 1000X Zacatecas',
        cat: 'sombreros',
        tag: 'Sombrero',
        img: 'assets/sombrero_zacatecas_1000x.jpeg',
        desc: 'La máxima calidad. Calificación 1000X, colección exclusiva.',
        price: null,
        stock: 'in',
        badge: 'Exclusivo',
    },
    {
        id: 'sombrero-roper-marron',
        name: 'Sombrero Roper Marrón',
        cat: 'sombreros',
        tag: 'Sombrero',
        img: 'assets/sombrero_roper_marron.jpeg',
        desc: 'Clásico Roper en tono marrón. Perfecto para el día a día.',
        price: null,
        stock: 'in',
        badge: null,
    },
    {
        id: 'sombrero-roper-negro',
        name: 'Sombrero Roper Negro',
        cat: 'sombreros',
        tag: 'Sombrero',
        img: 'assets/sombrero_roper_negro.jpeg',
        desc: 'Elegancia oscura. El Roper negro, un icono del estilo cowboy.',
        price: null,
        stock: 'in',
        badge: null,
    },
    {
        id: 'texana-double-mm',
        name: 'Texana Double MM',
        cat: 'sombreros',
        tag: 'Sombrero',
        img: 'assets/sombrero_texana_mm.jpeg',
        desc: 'Sombrero texano de doble uso, elegante y resistente.',
        price: null,
        stock: 'in',
        badge: null,
    },
    // ── GORRAS ────────────────────────────────────────────
    {
        id: 'gorras-western',
        name: 'Gorras Western',
        cat: 'gorras',
        tag: 'Gorras',
        img: 'assets/gorras_1.jpeg',
        desc: 'Diseños western modernos. Varios modelos y colores disponibles.',
        price: null,
        stock: 'in',
        badge: null,
    },
    // ── ACCESORIOS ────────────────────────────────────────
    {
        id: 'cinturones-western',
        name: 'Cinturones Western',
        cat: 'accesorios',
        tag: 'Accesorios · Cinturones',
        img: 'assets/correas.jpeg',
        desc: 'Cuero genuino con hebillas artesanales. El complemento perfecto.',
        price: null,
        stock: 'in',
        badge: null,
    },
    {
        id: 'cinturones-mujer',
        name: 'Cinturones Mujer',
        cat: 'accesorios',
        tag: 'Accesorios · Cinturones Mujer',
        img: 'assets/correas_mujer.jpeg',
        desc: 'Diseños femeninos en cuero genuino con detalles western.',
        price: null,
        stock: 'in',
        badge: null,
    },
    {
        id: 'carteras-piel',
        name: 'Carteras de Piel',
        cat: 'accesorios',
        tag: 'Accesorios · Carteras',
        img: 'assets/carteras.jpeg',
        desc: 'Carteras artesanales en cuero genuino con estilo western.',
        price: null,
        stock: 'in',
        badge: null,
    },
    {
        id: 'vasitos-chupitos',
        name: 'Vasitos Chupitos Western',
        cat: 'accesorios',
        tag: 'Accesorios · Decoración',
        img: 'assets/vasitos_chupitos.jpeg',
        desc: 'El detalle perfecto para un regalo o decoración con estilo cowboy.',
        price: null,
        stock: 'in',
        badge: null,
    },
    // ── ROPA ──────────────────────────────────────────────
    {
        id: 'pantalones-mujer',
        name: 'Pantalones Mujer Western',
        cat: 'ropa',
        tag: 'Ropa · Mujer',
        img: 'assets/pantalones_mujer.jpeg',
        desc: 'Corte moderno con diseño western. Comodidad y estilo en uno.',
        price: null,
        stock: 'in',
        badge: null,
    },
];

// ── Renderizador de productos ────────────────────────────────
const STOCK_MAP = {
    'in':  { cls: 'stock-in',  label: '✅ En Stock' },
    'low': { cls: 'stock-low', label: '⚠️ Últimas unidades' },
    'out': { cls: 'stock-out', label: '❌ Agotado' },
};
const WA_NUMBER = '34657681488';

function buildProductCard(p) {
    const stock   = STOCK_MAP[p.stock] || STOCK_MAP['in'];
    const priceEl = p.price
        ? `<p class="price">${p.price}€</p>`
        : `<p class="price price-consult">Consultar precio</p>`;
    const badgeEl = p.badge ? `<span class="badge">${p.badge}</span>` : '';
    const waText  = encodeURIComponent(`Hola, me interesa ${p.name}. ¿Tenéis disponibilidad y tallas?`);
    const btnEl   = p.stock === 'out'
        ? `<button class="btn-primary full-width" disabled style="opacity:.45;cursor:not-allowed">Sin stock</button>`
        : `<a href="https://wa.me/${WA_NUMBER}?text=${waText}" target="_blank" rel="noopener" class="btn-primary full-width">Pedir por WhatsApp</a>`;

    return `
    <div class="product-card fade-in-card" data-cat="${p.cat}" id="product-${p.id}">
        <div class="product-image-container">
            <img src="${p.img}" alt="${p.name}" loading="lazy" width="400" height="380">
            ${badgeEl}
            <span class="stock-badge ${stock.cls}">${stock.label}</span>
        </div>
        <div class="product-info">
            <span class="cat-tag">${p.tag}</span>
            <h3>${p.name}</h3>
            <p class="description">${p.desc}</p>
            ${priceEl}
            <div class="product-actions">${btnEl}</div>
        </div>
    </div>`;
}

function renderProducts(cat = 'todos') {
    const grid = document.getElementById('productGrid');
    const list = cat === 'todos' ? PRODUCTS : PRODUCTS.filter(p => p.cat === cat);
    grid.innerHTML = list.map(buildProductCard).join('');
    initFadeIn();
}

function filterProducts(cat, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    renderProducts(cat);
}

// Render inicial
renderProducts();

// ── Animación fade-in al hacer scroll ───────────────────────
function initFadeIn() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in-card').forEach(el => observer.observe(el));
}

// ── Cookie banner ────────────────────────────────────────────
(function() {
    const banner = document.getElementById('cookieBanner');
    const btn    = document.getElementById('acceptCookies');
    if (!banner) return;
    if (!localStorage.getItem('cookies_ok')) banner.classList.add('visible');
    btn.addEventListener('click', () => {
        localStorage.setItem('cookies_ok', '1');
        banner.classList.remove('visible');
    });
})();
</script>
```

---

## TAREA 5 — Añadir el Banner de Cookies

### 5.1 Añadir HTML del banner justo después de `<body>` (primera línea del body):
```html
<!-- Cookie Banner (RGPD España) -->
<div id="cookieBanner" class="cookie-banner" role="dialog" aria-label="Aviso de cookies">
    <p>🍪 Usamos cookies propias para mejorar tu experiencia. <a href="legal.html#cookies">Política de cookies</a></p>
    <button id="acceptCookies" class="btn-primary small">Aceptar</button>
</div>
```

### 5.2 Añadir CSS en styles.css:
```css
/* ===== COOKIE BANNER ===== */
.cookie-banner {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: rgba(18, 12, 8, 0.97);
    border-top: 1px solid var(--color-wood);
    padding: 16px 24px;
    display: none;
    align-items: center;
    justify-content: center;
    gap: 20px;
    flex-wrap: wrap;
    z-index: 9999;
    backdrop-filter: blur(8px);
}
.cookie-banner.visible {
    display: flex;
}
.cookie-banner p {
    color: var(--color-text-muted);
    font-size: 0.9rem;
    margin: 0;
}
.cookie-banner a {
    color: var(--color-gold);
    text-decoration: underline;
}
```

---

## TAREA 6 — Sección Mayoristas/B2B

### 6.1 Añadir sección en index.html ANTES de `#testimonios`

```html
<!-- ============================================================
     SECCIÓN MAYORISTAS — Clientes B2B y pedidos grandes
     ============================================================ -->
<section id="mayoristas" class="mayoristas-section">
    <div class="container">
        <div class="mayoristas-grid">
            <!-- Texto izquierda -->
            <div class="mayoristas-text">
                <span class="section-eyebrow">Para Distribuidores y Tiendas</span>
                <h2>¿Quieres vender Punto Vaquero?</h2>
                <p>Trabajamos con tiendas de moda, ferias western, distribuidores y boutiques en toda Europa. Ofrecemos condiciones especiales para pedidos al por mayor con stock garantizado desde España.</p>

                <ul class="mayoristas-benefits">
                    <li>
                        <span class="benefit-icon">📦</span>
                        <div>
                            <strong>Mínimo flexible</strong>
                            <span>Desde 5 unidades por referencia</span>
                        </div>
                    </li>
                    <li>
                        <span class="benefit-icon">💰</span>
                        <div>
                            <strong>Precio especial</strong>
                            <span>Descuentos por volumen desde el primer pedido</span>
                        </div>
                    </li>
                    <li>
                        <span class="benefit-icon">🚚</span>
                        <div>
                            <strong>Stock en España</strong>
                            <span>Entrega rápida en 24-72h en toda la UE</span>
                        </div>
                    </li>
                    <li>
                        <span class="benefit-icon">🤝</span>
                        <div>
                            <strong>Soporte dedicado</strong>
                            <span>Asesor personal por WhatsApp para tu cuenta</span>
                        </div>
                    </li>
                </ul>
            </div>

            <!-- Formulario derecha -->
            <div class="mayoristas-form-wrapper">
                <h3>Solicitar información</h3>
                <form
                    id="formMayoristas"
                    action="https://formspree.io/f/REEMPLAZAR_CON_TU_ID"
                    method="POST"
                    class="mayoristas-form"
                    novalidate
                >
                    <!-- Honeypot antispam -->
                    <input type="text" name="_gotcha" style="display:none">
                    <input type="hidden" name="_subject" value="Nuevo contacto mayorista — Punto Vaquero">
                    <input type="hidden" name="_replyto" value="">

                    <div class="form-row">
                        <div class="form-group">
                            <label for="f-nombre">Nombre *</label>
                            <input type="text" id="f-nombre" name="nombre" required placeholder="Tu nombre">
                        </div>
                        <div class="form-group">
                            <label for="f-empresa">Empresa / Tienda *</label>
                            <input type="text" id="f-empresa" name="empresa" required placeholder="Nombre de tu empresa">
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="f-pais">País de distribución *</label>
                            <input type="text" id="f-pais" name="pais" required placeholder="España, Portugal, Francia...">
                        </div>
                        <div class="form-group">
                            <label for="f-volumen">Volumen estimado/mes</label>
                            <select id="f-volumen" name="volumen">
                                <option value="">Seleccionar</option>
                                <option value="5-20">5–20 unidades</option>
                                <option value="20-50">20–50 unidades</option>
                                <option value="50-100">50–100 unidades</option>
                                <option value="+100">Más de 100 unidades</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="f-productos">Productos de interés *</label>
                        <input type="text" id="f-productos" name="productos" required placeholder="Botas, sombreros, accesorios...">
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="f-email">Email *</label>
                            <input type="email" id="f-email" name="email" required placeholder="empresa@email.com">
                        </div>
                        <div class="form-group">
                            <label for="f-telefono">Teléfono / WhatsApp</label>
                            <input type="tel" id="f-telefono" name="telefono" placeholder="+34 600 000 000">
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="f-mensaje">Mensaje (opcional)</label>
                        <textarea id="f-mensaje" name="mensaje" rows="3" placeholder="Cuéntanos más sobre tu negocio o lo que necesitas..."></textarea>
                    </div>

                    <button type="submit" class="btn-primary full-width" id="submitBtn">
                        Solicitar información mayorista
                    </button>
                    <p id="formStatus" class="form-status"></p>
                </form>
            </div>
        </div>
    </div>
</section>
```

### 6.2 Añadir JS del formulario (en el bloque de scripts al final del body):
```html
<script>
// ── Formulario mayoristas (Formspree AJAX) ───────────────────
(function() {
    const form   = document.getElementById('formMayoristas');
    const status = document.getElementById('formStatus');
    const btn    = document.getElementById('submitBtn');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        btn.textContent = 'Enviando...';
        btn.disabled = true;
        status.textContent = '';

        try {
            const res = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { 'Accept': 'application/json' },
            });
            if (res.ok) {
                status.textContent = '✅ ¡Recibido! Te contactamos en menos de 24h.';
                status.style.color = '#4caf50';
                form.reset();
            } else {
                throw new Error('server');
            }
        } catch {
            status.textContent = '❌ Error al enviar. Escríbenos a info@puntovaquero.com';
            status.style.color = '#e57373';
        } finally {
            btn.textContent = 'Solicitar información mayorista';
            btn.disabled = false;
        }
    });
})();
</script>
```

### 6.3 Añadir CSS de la sección mayoristas en styles.css:
```css
/* ===== SECCIÓN MAYORISTAS ===== */
.mayoristas-section {
    padding: 100px 0;
    background: linear-gradient(135deg, #0d0805 0%, var(--color-bg-panel) 100%);
    border-top: 1px solid var(--color-wood);
}

.mayoristas-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 60px;
    align-items: start;
}

.section-eyebrow {
    display: inline-block;
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 3px;
    color: var(--color-gold);
    margin-bottom: 16px;
    font-family: var(--font-body);
}

.mayoristas-text h2 {
    font-size: 2.4rem;
    color: var(--color-text-light);
    margin-bottom: 20px;
    line-height: 1.2;
}

.mayoristas-text > p {
    color: var(--color-text-muted);
    font-size: 1.05rem;
    margin-bottom: 36px;
    line-height: 1.7;
}

.mayoristas-benefits {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.mayoristas-benefits li {
    display: flex;
    align-items: flex-start;
    gap: 16px;
}

.benefit-icon {
    font-size: 1.6rem;
    flex-shrink: 0;
    margin-top: 2px;
}

.mayoristas-benefits strong {
    display: block;
    color: var(--color-text-light);
    font-size: 1rem;
    margin-bottom: 2px;
}

.mayoristas-benefits span {
    color: var(--color-text-muted);
    font-size: 0.9rem;
}

/* Formulario mayoristas */
.mayoristas-form-wrapper {
    background: var(--color-bg-dark);
    border: 1px solid var(--color-wood);
    border-radius: 12px;
    padding: 40px;
}

.mayoristas-form-wrapper h3 {
    font-size: 1.5rem;
    color: var(--color-gold);
    margin-bottom: 28px;
}

.mayoristas-form {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
}

.form-group {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.form-group label {
    font-size: 0.85rem;
    color: var(--color-text-muted);
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.form-group input,
.form-group select,
.form-group textarea {
    background: var(--color-bg-panel);
    border: 1px solid var(--color-wood);
    border-radius: 6px;
    padding: 12px 16px;
    color: var(--color-text-light);
    font-family: var(--font-body);
    font-size: 0.95rem;
    transition: border-color 0.2s;
    outline: none;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
    border-color: var(--color-gold);
}

.form-group input::placeholder,
.form-group textarea::placeholder {
    color: rgba(155, 140, 124, 0.5);
}

.form-group select option {
    background: var(--color-bg-panel);
}

.form-group textarea {
    resize: vertical;
    min-height: 80px;
}

.form-status {
    font-size: 0.95rem;
    margin-top: 8px;
    text-align: center;
    min-height: 24px;
}

/* Stock badges en tarjetas de producto */
.stock-badge {
    position: absolute;
    bottom: 12px;
    right: 12px;
    font-size: 0.72rem;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 20px;
    letter-spacing: 0.3px;
}
.stock-in  { background: rgba(76, 175, 80, 0.15); color: #81c784; border: 1px solid rgba(76,175,80,0.3); }
.stock-low { background: rgba(255,152,0,0.15);    color: #ffb74d; border: 1px solid rgba(255,152,0,0.3); }
.stock-out { background: rgba(229,57,53,0.15);    color: #e57373; border: 1px solid rgba(229,57,53,0.3); }

/* Precio "consultar" */
.price-consult {
    font-size: 1.1rem !important;
    color: var(--color-text-muted) !important;
    font-style: italic;
}

/* Fade-in animación al hacer scroll */
.fade-in-card {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.5s ease, transform 0.5s ease;
}
.fade-in-card.visible {
    opacity: 1;
    transform: translateY(0);
}

/* Responsive mayoristas */
@media (max-width: 900px) {
    .mayoristas-grid {
        grid-template-columns: 1fr;
    }
    .form-row {
        grid-template-columns: 1fr;
    }
}
```

---

## TAREA 7 — Actualizar el Footer con links legales

Reemplazar el `<footer>` existente con esta versión:
```html
<footer class="footer">
    <div class="container">
        <div class="footer-grid">
            <div class="footer-brand">
                <h3>Punto Vaquero</h3>
                <p>Estilo Cowboy, Campero y Llanero importado directamente desde México para Europa.</p>
                <div class="footer-social">
                    <a href="https://www.tiktok.com/@puntovaquero.es?lang=es" target="_blank" rel="noopener" aria-label="TikTok">🎵 TikTok</a>
                    <a href="https://www.instagram.com/puntovaquero.es" target="_blank" rel="noopener" aria-label="Instagram">📸 Instagram</a>
                    <a href="https://www.facebook.com/puntovaquero.es/" target="_blank" rel="noopener" aria-label="Facebook">👍 Facebook</a>
                </div>
            </div>
            <div class="footer-links">
                <h4>Navegación</h4>
                <a href="#coleccion">Catálogo</a>
                <a href="#artesania">Nuestra historia</a>
                <a href="#mayoristas">Mayoristas</a>
                <a href="#testimonios">Reseñas</a>
            </div>
            <div class="footer-contact">
                <h4>Contacto</h4>
                <p>Madrid, España</p>
                <p>
                    <a href="mailto:info@puntovaquero.com" style="color:var(--color-text-muted)">info@puntovaquero.com</a>
                </p>
                <p>
                    <a href="https://wa.me/34657681488" target="_blank" rel="noopener" style="color:var(--color-whatsapp)">+34 657 681 488</a>
                </p>
            </div>
        </div>
        <div class="footer-bottom">
            <p>© 2026 Punto Vaquero. Todos los derechos reservados.</p>
            <div class="footer-legal-links">
                <a href="legal.html#aviso">Aviso Legal</a>
                <span>·</span>
                <a href="legal.html#privacidad">Privacidad</a>
                <span>·</span>
                <a href="legal.html#cookies">Cookies</a>
            </div>
        </div>
    </div>
</footer>
```

Añadir CSS para los nuevos elementos del footer:
```css
.footer-social {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 16px;
}

.footer-social a {
    color: var(--color-text-muted);
    text-decoration: none;
    font-size: 0.9rem;
    transition: color 0.2s;
}

.footer-social a:hover {
    color: var(--color-gold);
}

.footer-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
    padding-top: 30px;
    border-top: 1px solid var(--color-wood);
    color: var(--color-text-muted);
    font-size: 0.9rem;
}

.footer-legal-links {
    display: flex;
    gap: 10px;
    align-items: center;
    color: var(--color-text-muted);
}

.footer-legal-links a {
    color: var(--color-text-muted);
    text-decoration: none;
    transition: color 0.2s;
}

.footer-legal-links a:hover {
    color: var(--color-gold);
}
```

---

## TAREA 8 — Crear legal.html

Crear el archivo `/Users/munay/dev/punto-vaquero/legal.html` con las 3 secciones legales obligatorias en España. Ver plantilla completa abajo.

El archivo debe:
- Compartir los mismos estilos (`styles.css`)
- Incluir el navbar y footer de la página principal
- Tener anclas `#aviso`, `#privacidad`, `#cookies` para los links del footer

Contenido mínimo requerido por ley española (LSSI, RGPD, LOPDGDD):

**Aviso Legal** debe incluir: datos del titular (nombre, NIF/CIF, domicilio, email, teléfono), condiciones de uso, propiedad intelectual.

**Política de Privacidad** debe incluir: responsable del tratamiento, finalidad, base legal, conservación, destinatarios, derechos ARCO+, cómo ejercerlos, derecho de reclamación a la AEPD.

**Política de Cookies** debe incluir: qué son, qué cookies usamos (propias/terceros), para qué, cómo gestionarlas.

> ⚠️ IMPORTANTE: Rellenar los datos reales del responsable (nombre, NIF, dirección exacta) antes de publicar. Si el negocio está como autónomo, usar datos personales del autónomo. Si es SL, usar los datos de la empresa.

---

## TAREA 9 — Crear sitemap.xml

Crear `/Users/munay/dev/punto-vaquero/sitemap.xml`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url>
        <loc>https://www.puntovaquero.com/</loc>
        <lastmod>2026-06-27</lastmod>
        <changefreq>weekly</changefreq>
        <priority>1.0</priority>
    </url>
    <url>
        <loc>https://www.puntovaquero.com/legal.html</loc>
        <lastmod>2026-06-27</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.3</priority>
    </url>
</urlset>
```

---

## TAREA 10 — Configurar Formspree para el formulario de mayoristas

> Esta tarea la hace el cliente, no la IA.

1. Ir a https://formspree.io y crear cuenta gratuita con info@puntovaquero.com
2. Click "New Form" → nombre: "Mayoristas Punto Vaquero"
3. Copiar el ID del formulario (formato: `xpzvXXXX`)
4. En `index.html`, reemplazar en el `<form action="...">`:
   ```
   https://formspree.io/f/REEMPLAZAR_CON_TU_ID
   ```
   por:
   ```
   https://formspree.io/f/xpzvXXXX  ← tu ID real
   ```
5. Hacer push y verificar que llegan emails de prueba

---

## TAREA 11 — Deploy y verificación

```bash
# Eliminar archivo basura
git rm robots.txt.html

# Añadir todos los cambios
git add -A

# Commit descriptivo
git commit -m "feat: mejoras profesionales web — SEO, hamburger menu, sistema de productos JS, sección mayoristas, cookie banner, páginas legales, sitemap"

# Deploy
git push origin main
```

**Verificar después del deploy:**
- [ ] https://www.puntovaquero.com carga correctamente
- [ ] El menú hamburguesa funciona en móvil
- [ ] Los filtros de categoría funcionan (sin error de `event`)
- [ ] La sección Mayoristas aparece con el formulario
- [ ] El banner de cookies aparece en primera visita
- [ ] https://www.puntovaquero.com/legal.html carga
- [ ] Los links del footer llevan a `legal.html#aviso`, `#privacidad`, `#cookies`
- [ ] Las imágenes de producto tienen `loading="lazy"`
- [ ] Verificar en Google: https://developers.google.com/speed/pagespeed/insights/?url=puntovaquero.com

---

## INFORMACION SOBRE FACTURACIÓN (Para el cliente)

La IA no puede configurar esto, lo hace el cliente. Aquí el resumen:

### Opción más segura y gratis: App oficial de la AEAT
- URL: https://sede.agenciatributaria.gob.es
- Cumple con Verifactu (nuevo requerimiento legal España 2026-2027)
- 100% gratuito, es del gobierno

### Alternativas gratuitas para empezar:
| Herramienta | Plan gratis | Link |
|---|---|---|
| **FactuChat** | Gratis con límite, incluye Verifactu | factuchat.es |
| **Contasimple** | Plan gratuito básico | contasimple.com |
| **Invoice Ninja** | Open source, self-hosted gratis | invoiceninja.com |

### ⚠️ IMPORTANTE para España 2026:
- **NO se puede facturar con Word o Excel** — es ilegal desde la Ley Antifraude
- El software debe ser compatible con **Verifactu** (obligatorio para autónomos desde julio 2027, recomendable ya)
- Para ventas a consumidores finales (B2C): vale con ticket/recibo
- Para ventas a empresas (B2B/mayoristas): factura completa obligatoria

---

## ORDEN DE EJECUCIÓN RECOMENDADO

```
1. Tarea 1  → Limpiar bugs base (10 min)
2. Tarea 2  → Mejorar <head> con SEO (5 min)
3. Tarea 3  → Menú hamburguesa (15 min)
4. Tarea 4  → Sistema de productos en JS (20 min)
5. Tarea 5  → Banner de cookies (5 min)
6. Tarea 6  → Sección Mayoristas (20 min)
7. Tarea 7  → Footer actualizado (10 min)
8. Tarea 8  → legal.html (15 min)
9. Tarea 9  → sitemap.xml (2 min)
10. Tarea 11 → Deploy y verificar (5 min)
```

**Tiempo total estimado: 1.5 - 2 horas de trabajo de IA**
