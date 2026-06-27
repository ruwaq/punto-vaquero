# CLAUDE.md — Contexto del Proyecto para IAs

> Este archivo es la fuente de verdad para cualquier IA (Claude, OpenCode, Copilot, Cursor, etc.)
> que trabaje en este proyecto. Léelo completo antes de hacer cualquier cambio.

---

## 🏢 El Negocio: Punto Vaquero

**Qué es:** Importación y venta de moda western (botas vaqueras, sombreros cowboy, cinturones, accesorios) desde México/EEUU para el mercado europeo. Stock físico en España.

**Contacto WhatsApp:** +34 657 681 488
**Email:** info@puntovaquero.com
**Fase actual:** Negocio empezando. Primeras ventas. Creciendo vía TikTok y WhatsApp.

---

## 🎯 Modelo de Negocio (MUY IMPORTANTE para entender las decisiones técnicas)

```
DESCUBRIMIENTO      →    CONVERSIÓN           →    RETENCIÓN / ESCALA
TikTok / Instagram       WhatsApp                  Web (puntovaquero.com)
Reels, Lives             Canal PRINCIPAL            Para 2 tipos de cliente:
Contenido viral          de ventas                  1. Mayoristas / B2B
                         Bot automatizado           2. Clientes recurrentes VIP
```

**La web NO es el canal principal de ventas.**
La web sirve para:
1. Dar credibilidad y legitimidad a la marca
2. Mostrar el catálogo completo con precios
3. Captar clientes B2B/mayoristas con formulario
4. Clientes recurrentes que saben lo que quieren y van directo

**El 90% de las ventas pasan por WhatsApp**, generado por tráfico de TikTok.

---

## 📊 Estado Actual del Proyecto (27 Junio 2026)

### ✅ Lo que está hecho
- [x] Sitio web en producción en puntovaquero.com (Cloudflare Pages)
- [x] Repositorio GitHub creado: https://github.com/puntovaquero/punto-vaquero
- [x] CI/CD configurado: GitHub → Cloudflare Pages (auto-deploy en push a main)
- [x] Código HTML/CSS del sitio descargado y versionado en Git
- [x] Estructura base: Navbar, Hero, Categorías, Catálogo, Testimonios, Footer

### ❌ Lo que FALTA hacer (prioridad ordenada)

#### PRIORIDAD 1 — Web profesional para producción
- [ ] **Precios visibles** en cada producto (ahora dice "Consultar precio")
- [ ] **Indicadores de stock** por producto (En Stock / Últimas unidades / Agotado)
- [ ] **Sección Mayoristas/B2B** completa con formulario
- [ ] **Páginas legales** (OBLIGATORIO en España/UE): Aviso Legal, Política de Privacidad, Política de Cookies
- [ ] **SEO básico**: meta description, Open Graph tags, canonical URL
- [ ] **Bug fix**: función `filterProducts()` usa `event` global (falla en Safari/Firefox modernos)
- [ ] **Menú hamburguesa** para móvil (el navbar colapsa mal en pantallas pequeñas)
- [ ] **Imágenes optimizadas**: añadir `loading="lazy"` y dimensiones declaradas
- [ ] **Banner de cookies** (obligatorio RGPD España)

#### PRIORIDAD 2 — WhatsApp Business (hacer manualmente, no requiere código)
- [ ] Descargar WhatsApp Business App (mismo número +34 657 681 488)
- [ ] Configurar mensaje de bienvenida automático
- [ ] Configurar mensaje de ausencia (horario 22:00-09:00)
- [ ] Crear respuestas rápidas: `/precio`, `/tallas`, `/envio`, `/pago`, `/mayorista`, `/confirmacion`
- [ ] Configurar etiquetas: Interesado, Cliente confirmado, Mayorista, Pendiente de pago, VIP
- [ ] Subir catálogo de productos con fotos y precios

#### PRIORIDAD 3 — Automatización WhatsApp (cuando crezcan a 30+ mensajes/día)
- [ ] Registrar número secundario en Meta WhatsApp Business Cloud API
- [ ] Crear Cloudflare Worker para recibir webhooks de Meta
- [ ] Configurar Make.com (gratis hasta 1.000 ops/mes) para flujos de automatización
- [ ] Workflow 1: Bot de bienvenida con menú interactivo
- [ ] Workflow 2: Confirmación automática de pedido desde Google Sheets
- [ ] Workflow 3: Seguimiento posventa (48h y 7 días después)
- [ ] Workflow 4: Recuperación de interesados que no compraron
- [ ] Workflow 5: Pipeline B2B/mayoristas
- [ ] Workflow 6: Broadcast a clientes VIP de novedades

---

## 🛠️ Stack Técnico Acordado

### Actual (Fase 1)
```
Frontend:    HTML5 + CSS3 puro (sin frameworks, sin build step)
Fonts:       Google Fonts — Playfair Display + Inter
Hosting:     Cloudflare Pages (gratis)
CDN/DNS:     Cloudflare (ya configurado)
Versioning:  GitHub (repositorio privado)
CI/CD:       GitHub → Cloudflare Pages (automático)
```

### Futuro — Automatización WhatsApp (Fase 3)
```
WhatsApp:    Meta WhatsApp Business Cloud API (oficial, gratis hasta 1k conversaciones/mes)
Webhook:     Cloudflare Workers (ya tienen cuenta, gratis 100k req/día)
Automation:  Make.com (gratis 1k ops/mes) o n8n self-hosted
CRM simple:  Google Sheets (gratis)
Stock:       Cloudflare KV (gratis, actualizable con git push)
```

### Decisión importante: NO usar frameworks pesados ahora
El sitio es HTML/CSS puro. NO migrar a Next.js/React hasta que el negocio lo justifique.
Razones: cero mantenimiento, deploy instantáneo, sin dependencias que romper.

---

## 🎨 Sistema de Diseño

```css
/* Colores principales */
--color-bg-dark: #120c08;      /* Fondo principal */
--color-bg-panel: #1e150f;     /* Fondo de secciones alternadas */
--color-wood: #3a2516;         /* Bordes, detalles */
--color-gold: #cba365;         /* Color principal de marca (dorado) */
--color-gold-hover: #e5b976;   /* Hover dorado */
--color-text-light: #f8f1e5;   /* Texto principal */
--color-text-muted: #9b8c7c;   /* Texto secundario */
--color-whatsapp: #25D366;     /* Verde WhatsApp */

/* Tipografías */
--font-heading: 'Playfair Display', serif;   /* Títulos */
--font-body: 'Inter', sans-serif;            /* Cuerpo */

/* Estética: Dark mode, western premium, glassmorphism en navbar */
```

---

## 📦 Catálogo de Productos Actual

### Botas Hombre
- Bota Hombre Dubái (`assets/bota_dubai.jpeg`) — Precio: PENDIENTE
- Bota Hombre Bulldog (`assets/bota_bulldog.jpeg`) — Precio: PENDIENTE

### Botas Mujer
- Bota Mujer Sassy (`assets/bota_sassy.jpeg`) — TOP VENTAS — Precio: PENDIENTE
- Bota Mujer Cristal Negra (`assets/bota_cristal_negra.jpeg`) — Precio: PENDIENTE
- Bota Mujer Madame (`assets/bota_madame.jpeg`) — Precio: PENDIENTE
- Bota Modelo Opera (`assets/bota_opera.jpeg`) — Precio: PENDIENTE

### Sombreros
- Sombrero Oklahoma (`assets/sombrero_oklahoma.jpeg`) — Precio: PENDIENTE
- Sombrero Bongora (`assets/sombrero_bongora.jpeg`) — Precio: PENDIENTE
- Sombrero Bongora R-8 (`assets/sombrero_bongora_r8.jpeg`) — Precio: PENDIENTE
- Sombrero 300X Cheyenne (`assets/sombrero_cheyenne_300x.jpeg`) — Precio: PENDIENTE
- Sombrero 1000X Zacatecas (`assets/sombrero_zacatecas_1000x.jpeg`) — EXCLUSIVO — Precio: PENDIENTE
- Sombrero Roper Marrón (`assets/sombrero_roper_marron.jpeg`) — Precio: PENDIENTE
- Sombrero Roper Negro (`assets/sombrero_roper_negro.jpeg`) — Precio: PENDIENTE
- Texana Double MM (`assets/sombrero_texana_mm.jpeg`) — Precio: PENDIENTE

### Gorras
- Gorras Western (`assets/gorras_1.jpeg`) — Precio: PENDIENTE

### Accesorios
- Cinturones Western (`assets/correas.jpeg`) — Precio: PENDIENTE
- Cinturones Mujer (`assets/correas_mujer.jpeg`) — Precio: PENDIENTE
- Carteras de Piel (`assets/carteras.jpeg`) — Precio: PENDIENTE
- Vasitos Chupitos Western (`assets/vasitos_chupitos.jpeg`) — Precio: PENDIENTE

### Ropa
- Pantalones Mujer Western (`assets/pantalones_mujer.jpeg`) — Precio: PENDIENTE

> ⚠️ El dueño debe proveer los precios y estado de stock de cada producto.
> Cuando los tenga, actualizar el objeto `PRODUCTS` en `index.html`.

---

## 🔧 Configuración de Infraestructura

### Cloudflare
- **Cuenta:** maykolx20@gmail.com
- **Account ID:** 137b6b0953d5a69538576d39e5221fb4
- **Proyecto Pages:** `puntovaquero` → conectado a www.puntovaquero.com
- **Las credenciales/tokens están en `info.txt` (NO está en Git)**

### GitHub
- **Usuario:** puntovaquero
- **Repo:** https://github.com/puntovaquero/punto-vaquero (privado)
- **Rama principal:** `main`
- **El token está en `info.txt` (NO está en Git)**

### Dominio
- **Dominio:** puntovaquero.com
- **DNS:** Cloudflare
- **Email:** info@puntovaquero.com (Zoho Mail)

---

## ⚠️ Bugs Conocidos para Corregir

### Bug 1: `filterProducts()` usa `event` implícito
**Archivo:** `index.html` línea 459
**Problema:** `event.target.classList.add('active')` usa el objeto `event` global que no funciona en algunos navegadores modernos.
**Fix:**
```html
<!-- ANTES (incorrecto) -->
<button onclick="filterProducts('botas')">Botas</button>
<script>
function filterProducts(cat) {
    event.target.classList.add('active'); // ❌ event global
}
</script>

<!-- DESPUÉS (correcto) -->
<button onclick="filterProducts('botas', this)">Botas</button>
<script>
function filterProducts(cat, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active'); // ✅ referencia directa
}
</script>
```

### Bug 2: Sin menú hamburguesa en móvil
**Archivo:** `styles.css` y `index.html`
**Problema:** En móvil el navbar stacks verticalmente sin un menú toggle, ocupando mucho espacio.
**Fix:** Añadir checkbox hack o botón hamburguesa con JS mínimo.

### Bug 3: Imágenes sin lazy loading
**Archivo:** `index.html`
**Problema:** Todas las imágenes cargan al inicio → lento en móvil
**Fix:** Añadir `loading="lazy"` a todas las `<img>` excepto las del hero.

---

## 📋 Guía para la IA en la Próxima Sesión

### Checklist de inicio de sesión:
1. Leer este archivo (CLAUDE.md)
2. Revisar `ROADMAP.md` para ver qué fase está activa
3. Verificar el estado del repo: `git log --oneline -5`
4. Ver el sitio en vivo: https://www.puntovaquero.com
5. Preguntar al usuario qué quiere hacer de la lista de pendientes

### Reglas de trabajo:
- **No romper lo que funciona.** El sitio está en producción y vende.
- **Un cambio a la vez.** Commit descriptivo por cada mejora.
- **Mobile first.** Más del 80% del tráfico viene de móvil (TikTok).
- **No añadir dependencias externas** sin justificación. Sin npm, sin frameworks, sin librerías JS pesadas.
- **WhatsApp es sagrado.** Todos los links de WhatsApp usan el número +34 657 681 488.
- **El tono de la marca:** Premium, auténtico, western. No kitsch, no barato.

### Comandos útiles:
```bash
# Ver estado del repo
git status
git log --oneline -10

# Desplegar cambios
git add .
git commit -m "feat: descripción"
git push origin main

# Servir en local
npx serve .
# O: python3 -m http.server 8080
```

---

## 🗺️ Próximas Sesiones de Trabajo Previstas

### Sesión siguiente (prioritaria):
El usuario debe proveer antes de empezar:
1. **Precios de cada producto** (para mostrarlos en la web)
2. **Estado de stock actual** (qué hay disponible, qué está agotado)
3. **Mínimo de pedido para mayoristas** y condiciones

Con esa info, implementar en este orden:
1. Fix del bug de filterProducts
2. Añadir precios y stock a las tarjetas
3. Añadir sección Mayoristas con formulario (conectado a Formspree gratis)
4. Añadir SEO básico (meta description + Open Graph)
5. Añadir páginas legales (Aviso Legal, Privacidad, Cookies)
6. Fix menú hamburguesa móvil
7. Push y verificar deploy en Cloudflare
