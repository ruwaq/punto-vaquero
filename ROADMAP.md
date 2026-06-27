# ROADMAP — Punto Vaquero

Estado actual y plan de implementación por fases.
Actualizar este archivo al finalizar cada tarea.

---

## 📊 Estado General

```
Fase 1 — Web Profesional:      ░░░░░░░░░░  10% (base lista, falta contenido y correcciones)
Fase 2 — WhatsApp Business:    ░░░░░░░░░░   0% (pendiente configurar app)
Fase 3 — Automatización:       ░░░░░░░░░░   0% (para cuando crezcan a 30+ msg/día)
Fase 4 — IA en el Bot:         ░░░░░░░░░░   0% (futuro)
```

---

## FASE 1 — Web Profesional para Producción
**Objetivo:** Sitio que dé confianza, muestre precios y stock, capture mayoristas.
**Plazo estimado:** 1-2 sesiones de trabajo
**Requiere del cliente:** Precios de productos, estado de stock, condiciones mayoristas

### Correcciones de código (bugs)
- [ ] Fix `filterProducts()`: cambiar `event.target` por parámetro `btn` directo
- [ ] Fix navbar móvil: añadir menú hamburguesa (toggle CSS/JS sin librerías)
- [ ] Fix imágenes: añadir `loading="lazy"` a todas excepto hero
- [ ] Eliminar `robots.txt.html` (archivo descargado por error, no debe estar en el repo)

### Contenido y funcionalidad
- [ ] **Precios visibles** en cada tarjeta de producto
  - Definir objeto `PRODUCTS` en JS con nombre, precio, stock, imagen
  - Renderizar precio en `<p class="price">` de cada card
- [ ] **Indicadores de stock** por producto
  - Badge verde: "✅ En Stock"
  - Badge naranja: "⚠️ Últimas unidades"
  - Badge rojo: "❌ Agotado" + botón desactivado
- [ ] **Sección Mayoristas** (`#mayoristas`)
  - Título y propuesta de valor B2B
  - Beneficios del canal mayorista
  - Formulario con: nombre, empresa, país, productos interés, volumen, email, teléfono
  - Conectar con Formspree (gratis, sin servidor) → llega a info@puntovaquero.com
- [ ] **Link Mayoristas** en navbar y footer

### SEO y legal
- [ ] Meta description: "Botas vaqueras y moda western premium. Importación directa desde México. Envío a toda España y Europa."
- [ ] Open Graph tags (para previews en WhatsApp, Instagram, TikTok)
- [ ] Link canónico: `https://www.puntovaquero.com`
- [ ] Schema.org tipo `Store`
- [ ] **Aviso Legal** (obligatorio España)
- [ ] **Política de Privacidad** (obligatorio RGPD/España)
- [ ] **Política de Cookies** (obligatorio RGPD)
- [ ] **Banner de cookies** (simple, sin librerías externas)
- [ ] Links a páginas legales en el footer
- [ ] `sitemap.xml` básico

### Mejoras de diseño
- [ ] Animaciones de entrada con Intersection Observer (fade-in al hacer scroll)
- [ ] Mini-carrito o resumen de pedido que genera mensaje WhatsApp pre-formateado
- [ ] Sección "Novedades" o "Recién llegados" para productos nuevos

---

## FASE 2 — WhatsApp Business App
**Objetivo:** Automatización básica gratuita con la app oficial.
**No requiere código.** El cliente lo hace manualmente en su teléfono.
**Plazo estimado:** 30 minutos en el teléfono

### Setup inicial
- [ ] Descargar WhatsApp Business (App Store / Play Store)
- [ ] Migrar número +34 657 681 488 a WhatsApp Business
- [ ] Configurar perfil: nombre "Punto Vaquero", descripción, email, web, horario

### Automatizaciones básicas (en Ajustes → Herramientas para la empresa)
- [ ] **Mensaje de bienvenida** (nuevo contacto o inactivo 14 días):
  ```
  ¡Hola! 👋 Bienvenido/a a Punto Vaquero 🤠
  Somos importadores de moda western auténtica desde México.
  Te respondemos enseguida.
  Mientras, puedes ver nuestro catálogo: www.puntovaquero.com
  ```
- [ ] **Mensaje de ausencia** (22:00 - 09:00):
  ```
  ¡Hola! Estamos descansando pero mañana te respondemos a primera hora 🌙
  Puedes ver el catálogo en: www.puntovaquero.com
  ```
- [ ] **Respuestas rápidas** (acceso con /):
  - `/precio` — rango de precios general
  - `/tallas` — tallas disponibles y cómo medirse
  - `/envio` — info de envío y costes
  - `/pago` — formas de pago aceptadas
  - `/mayorista` — info para pedidos grandes
  - `/confirmacion` — template para confirmar pedidos
  - `/seguimiento` — info para preguntar por pedido en curso
  - `/gracias` — mensaje postventa y pedir reseña

### CRM manual en Sheets
- [ ] Crear Google Sheet "Pedidos Punto Vaquero" con columnas:
  - Fecha, Nombre cliente, Teléfono, Producto, Talla, Precio, Estado, Enviado, Tracking, Notas
- [ ] Crear Google Sheet "Clientes" para base de datos y futuros broadcasts
- [ ] Etiquetas en WhatsApp Business:
  - 🟡 Interesado
  - 🟢 Pedido confirmado
  - 🔵 Mayorista
  - 🔴 Pendiente de pago
  - ⭐ Cliente VIP / Recurrente

### Catálogo de productos en WhatsApp
- [ ] Subir catálogo de productos con foto, nombre y precio
- [ ] Organizar en colecciones: Botas, Sombreros, Accesorios, Ropa

---

## FASE 3 — Automatización con Meta API + Make.com
**Objetivo:** Bot que responde 24/7 sin intervención humana en el primer contacto.
**Cuándo activar:** Cuando lleguen a 30-50 mensajes al día consistentemente.
**Coste:** Gratis hasta 1.000 conversaciones/mes (Meta) + Gratis hasta 1.000 ops/mes (Make.com)

### Requisitos previos
- [ ] Número secundario dedicado para la API (ej: SIM Lebara ~5€)
- [ ] Cuenta Meta Business Manager verificada
- [ ] Acceso a Cloudflare Workers (ya tienen cuenta)

### Infraestructura
- [ ] Registrar número en Meta WhatsApp Business Platform
- [ ] Crear app en Meta Developer Portal
- [ ] Crear Cloudflare Worker: `whatsapp-webhook-puntovaquero`
  - Verifica el webhook con `hub.challenge`
  - Valida firma HMAC del payload
  - Enruta mensajes a Make.com
- [ ] Configurar Make.com con webhook trigger

### Workflows a implementar
- [ ] **Workflow 1** — Bot bienvenida con menú interactivo:
  ```
  Trigger: Nuevo mensaje entrante
  → Enviar menú con botones:
    [1] Ver botas  [2] Ver sombreros  [3] Accesorios  [4] Mayorista  [5] Hablar con persona
  → Según respuesta → enviar foto + precio + disponibilidad del producto
  → "¿Te lo reservamos? Dime tu talla y nombre"
  → Guardar en Google Sheets
  → Notificar al equipo
  ```
- [ ] **Workflow 2** — Confirmación de pedido desde Google Sheets
- [ ] **Workflow 3** — Seguimiento posventa (48h y 7 días)
- [ ] **Workflow 4** — Recuperación de interesados (24h y 48h sin respuesta)
- [ ] **Workflow 5** — Pipeline mayoristas (formulario web → notificación → seguimiento)
- [ ] **Workflow 6** — Broadcast de novedades a clientes VIP

---

## FASE 4 — Inteligencia Artificial en el Bot
**Objetivo:** El bot responde cualquier pregunta solo, escala a humano solo para cierres complejos.
**Cuándo activar:** Cuando el volumen justifique la inversión (~100+ mensajes/día).
**Herramientas:** OpenAI API (GPT-4o mini, ~5€/mes para este volumen) integrado en Make.com

### Features
- [ ] Base de conocimiento del negocio (productos, precios, tallas, envíos, FAQs)
- [ ] Respuestas en lenguaje natural
- [ ] Detección de intención (compra, consulta, queja, mayorista)
- [ ] Handoff automático a humano cuando la IA no tiene confianza alta
- [ ] Memoria de conversación (recuerda qué preguntó antes en el mismo hilo)
- [ ] Respuesta a fotos enviadas por el cliente ("¿tenéis algo similar a esto?")

---

## 📝 Log de Cambios

### 27 Junio 2026
- Repositorio GitHub creado: `puntovaquero/punto-vaquero` (privado)
- Código del sitio en producción descargado y versionado
- CI/CD configurado: GitHub → Cloudflare Pages automático
- Documentación AI creada: `CLAUDE.md`, `ROADMAP.md`, `README.md`
- Decisión de arquitectura: HTML/CSS estático + WhatsApp Business App primero + Meta API cuando escale
- Decisión de herramientas: Make.com (gratis) sobre Zapier, n8n self-hosted como alternativa
