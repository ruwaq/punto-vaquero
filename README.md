# Punto Vaquero — Sitio Web Oficial

> Importación directa de moda western desde México. Botas de piel exótica, sombreros y accesorios cowboy para Europa. Stock en España.

## 🌐 Links del Proyecto

| Recurso | URL |
|---|---|
| **Web en producción** | https://www.puntovaquero.com |
| **Cloudflare Pages** | https://puntovaquero.pages.dev |
| **Repositorio GitHub** | https://github.com/puntovaquero/punto-vaquero |
| **Instagram** | https://www.instagram.com/puntovaquero.es |
| **TikTok** | https://www.tiktok.com/@puntovaquero.es |

## 📁 Estructura del Proyecto

```
punto-vaquero/
├── index.html          # Página principal (HTML estático)
├── styles.css          # Estilos (CSS puro, sin frameworks)
├── assets/             # Imágenes de productos
│   ├── logo.jpeg
│   ├── hero.png
│   ├── boot.png
│   ├── bota_dubai.jpeg
│   ├── bota_bulldog.jpeg
│   ├── bota_sassy.jpeg
│   ├── bota_cristal_negra.jpeg
│   ├── bota_madame.jpeg
│   ├── bota_opera.jpeg
│   ├── sombrero_oklahoma.jpeg
│   ├── sombrero_bongora.jpeg
│   ├── sombrero_bongora_r8.jpeg
│   ├── sombrero_cheyenne_300x.jpeg
│   ├── sombrero_zacatecas_1000x.jpeg
│   ├── sombrero_roper_marron.jpeg
│   ├── sombrero_roper_negro.jpeg
│   ├── sombrero_texana_mm.jpeg
│   ├── gorras_1.jpeg
│   ├── correas.jpeg
│   ├── correas_mujer.jpeg
│   ├── carteras.jpeg
│   ├── pantalones_mujer.jpeg
│   └── vasitos_chupitos.jpeg
├── CLAUDE.md           # Instrucciones para IA (Claude, OpenCode, etc.)
├── ROADMAP.md          # Plan de implementación por fases
└── .gitignore          # Excluye info.txt y .DS_Store
```

## 🚀 Deploy

El proyecto es HTML/CSS estático puro. **No necesita build step**.

- **Hosting:** Cloudflare Pages
- **CI/CD:** Cualquier push a `main` en GitHub despliega automáticamente
- **Dominio:** puntovaquero.com gestionado desde Cloudflare DNS

```bash
# Para desplegar cambios:
git add .
git commit -m "descripción del cambio"
git push origin main
# Cloudflare Pages detecta el push y despliega en ~30 segundos
```

## 🛠️ Cómo trabajar en local

```bash
# Opción 1: Sin instalar nada (recomendado)
npx serve .

# Opción 2: Python (si está instalado)
python3 -m http.server 8080

# Opción 3: VS Code Live Server extension
# Click derecho en index.html → "Open with Live Server"
```

## 📖 Documentación para IAs

Lee `CLAUDE.md` para el contexto completo del negocio, decisiones técnicas tomadas y plan de trabajo pendiente.
