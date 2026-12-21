/* ============================================================
   DIRECTORIO DE CONDOMINIOS — Alpha Administración
   Para dar de alta, pausar o dar de baja un condominio, edita SOLO esta lista.

   Formato:  ['archivo', 'Nombre visible', 'ciudad', fotos]
     archivo  → nombre del logo en assets/logos/<archivo>.webp
                y de las fotos en assets/condominios/<archivo>-1.webp, -2.webp, ...
     ciudad   → 'merida' | 'cancun' | 'playa' | 'tulum'
     fotos    → cuántas fotos tiene en assets/condominios (0 si solo hay logo)

   Para pausar uno sin borrarlo, ponle // al inicio de su línea.
   ============================================================ */
window.ALPHA_CONDOS = [
  // Playa del Carmen
  ['zamora', 'Zamora', 'playa', 6],
  ['remus-i-y-ii', 'Remus I y II', 'playa', 8],
  ['cerrada-el-manglar', 'Cerrada El Manglar', 'playa', 8],
  ['punta-estrella-mz-48-y-49', 'Punta Estrella MZ 48 y 49', 'playa', 7],
  ['punta-estrella-punta-colonet', 'Punta Estrella Punta Colonet', 'playa', 8],
  ['paraiso-sur', 'Paraíso Sur', 'playa', 7],
  ['paseo-del-sol', 'Paseo Los Olivos 2', 'playa', 6],
  ['punta-diamante', 'Punta Diamante', 'playa', 6],
  ['la-joya-topacio', 'La Joya Topacio', 'playa', 7],
  ['bali-condominio-maestro', 'Bali Condominio Maestro', 'playa', 8],
  ['bali-niza', 'Bali Niza', 'playa', 8],
  ['bali-mallorca', 'Bali Mallorca', 'playa', 8],
  ['bali-oporto', 'Bali Oporto', 'playa', 8],
  ['bali-bari', 'Bali Bari', 'playa', 8],
  // ['portoalto-mazatlan', 'Portoalto Mazatlán', 'playa', 0],  // ya no lo administran (lista 2026-12-21)
  ['farallon-de-honduras', 'Farallón de Honduras', 'playa', 8],
  ['palmara', 'Palmara', 'playa', 8],
  ['valenia', 'Valenia', 'playa', 0],
  // ['marsella-3', 'Marsella 3', 'playa', 0],  // ya no lo administran (lista 2026-12-21)
  // ['aukena', 'Aukena', 'playa', 0],  // ya no lo administran (lista 2026-12-21)

  // Mérida
  ['la-rua', 'La Rúa', 'merida', 7],
  ['senda-norte', 'Senda Norte', 'merida', 7],
  ['zensia', 'Zensia', 'merida', 8],
  ['parque-natura', 'Parque Natura', 'merida', 8],
  ['guayacan', 'Guayacán', 'merida', 6],
  ['arborea', 'Arbórea', 'merida', 8],
  ['la-rejoyada', 'La Rejoyada', 'merida', 8],
  ['idilia', 'Idilia', 'merida', 8],
  ['alba-residencial', 'Alba Residencial', 'merida', 8],
  ['lirium', 'Lirium', 'merida', 8],
  ['capri', 'Capri', 'merida', 8],
  ['arietta', 'Arietta', 'merida', 0],

  // Tulum
  ['naab', 'Naab', 'tulum', 8],
  ['menesse', 'Menesse Tulum', 'tulum', 8],
  ['prana', 'Prana', 'tulum', 8],
  ['mistiq-gardens', 'Mistiq Gardens', 'tulum', 8],
  ['brava-towers', 'Brava Towers', 'tulum', 0],
  ['anah-la-quinta', 'Anah La Quinta', 'tulum', 0],

  // Cancún
  ['midtown', 'Midtown Condos', 'cancun', 8],
  ['yaxiik', 'Yaxiik', 'tulum', 0],
  ['parques-zama', 'Parques Zama', 'tulum', 0]
];

/* ============================================================
   TESTIMONIOS — solo reseñas reales (por ejemplo, de Google).
   Se pueden mostrar con iniciales: { t: 'Texto de la reseña', n: 'M. G.', c: 'Nombre del condominio' }
   Mientras la lista esté vacía, la sección no aparece en la página.
   ============================================================ */
window.ALPHA_TESTIMONIOS = [
];
