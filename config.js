// =====================================================
// PUNTO VAQUERO — config.js
// EDITA ESTE ARCHIVO PARA ACTUALIZAR PRECIOS Y STOCK
// =====================================================
//
// INSTRUCCIONES:
//   price: null       → muestra "Consultar precio"
//   price: 129        → muestra "129€"
//
//   stock: 'in'       → ✅ En Stock
//   stock: 'low'      → ⚠️ Últimas unidades
//   stock: 'out'      → ❌ Agotado
//
// PARA PUBLICAR CAMBIOS:
//   git add config.js
//   git commit -m "update: stock y precios"
//   git push origin main
//   (el sitio se actualiza en ~30 segundos)
// =====================================================

window.STOCK_CONFIG = {
    // ── BOTAS HOMBRE ──────────────────────────────────
    'bota-dubai':        { price: null,  stock: 'in'  },
    'bota-bulldog':      { price: null,  stock: 'in'  },

    // ── BOTAS MUJER ───────────────────────────────────
    'bota-sassy':        { price: null,  stock: 'in'  },
    'bota-cristal':      { price: null,  stock: 'in'  },
    'bota-madame':       { price: null,  stock: 'in'  },
    'bota-opera':        { price: null,  stock: 'in'  },

    // ── SOMBREROS ─────────────────────────────────────
    's-oklahoma':        { price: null,  stock: 'in'  },
    's-bongora':         { price: null,  stock: 'in'  },
    's-bongora-r8':      { price: null,  stock: 'in'  },
    's-cheyenne':        { price: null,  stock: 'in'  },
    's-zacatecas':       { price: null,  stock: 'in'  },
    's-roper-marron':    { price: null,  stock: 'in'  },
    's-roper-negro':     { price: null,  stock: 'in'  },
    's-texana-mm':       { price: null,  stock: 'in'  },

    // ── GORRAS ────────────────────────────────────────
    'gorras':            { price: null,  stock: 'in'  },

    // ── ACCESORIOS ────────────────────────────────────
    'cinturon':          { price: null,  stock: 'in'  },
    'cinturon-mujer':    { price: null,  stock: 'in'  },
    'carteras':          { price: null,  stock: 'in'  },
    'vasitos':           { price: null,  stock: 'in'  },

    // ── ROPA ──────────────────────────────────────────
    'pantalones-mujer':  { price: null,  stock: 'in'  },
};

// EJEMPLO DE USO REAL:
// window.STOCK_CONFIG = {
//     'bota-dubai':     { price: 149,  stock: 'in'  },
//     'bota-sassy':     { price: 129,  stock: 'low' },  // Últimas unidades
//     's-zacatecas':    { price: 220,  stock: 'out' },  // Agotado
// };
