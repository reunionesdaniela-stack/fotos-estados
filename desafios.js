/* Desafíos vigentes. Para sumar uno, agregá otro bloque con su título, para quién es,
   la vigencia y los niveles (desde cuántos puntos, el premio y cuánto vale).
   El de venta personal usa los premios de negocio.js, así sus valores siguen al punto.
   Opcionales: unidad (si no son puntos), etiqueta en cada nivel, imagen del premio,
   placa (para compartir) y kit (producto del desafío).
   tipo: "incorporacion" o "ventas" → en qué pestaña aparece (si falta, va en Ventas).
   hasta: "2026-12-09T23:59" → después de esa fecha deja de mostrarse solo (vacío = sin fin). */
window.DESAFIOS = [
  {
    tipo: "incorporacion",
    titulo: "Semana de la incorporación",
    para: "Todas las que suman gente nueva",
    vigencia: "1 al 9/12",
    hasta: "2026-12-09T23:59",
    detalle: "Por cada incorporación con primer pedido de 5 puntos o más, te llevás un premio. También cuentan las reincorporaciones BTI. ¡Sin tope!",
    unidad: "incorporación",
    imagen: "fotos/desafios/semana-incorporacion-premio.jpg",
    niveles: [
      {etiqueta: "Cada", premio: "Toque de Sol 500 ml (sin gatillo) + catálogo + plumín AMO.", valor: 27798}
    ]
  },
  {
    tipo: "incorporacion",
    titulo: "Competencias de incorporación",
    para: "Incorporadoras y regiones",
    vigencia: "1 al 30/12",
    hasta: "2026-12-30T23:59",
    detalle: "Competencia por las incorporaciones de diciembre.",
    unidad: "",
    imagen: "fotos/desafios/competencias-incorporacion-premio.jpg",
    niveles: [
      {etiqueta: "Por área", premio: "La mejor incorporadora de cada área gana 1 stand (mínimo 8 personales)."},
      {etiqueta: "Por región", premio: "Las regiones ganadoras se llevan 1 stand + kit feria de 35 productos (mínimo 20 en la red)."}
    ]
  },
  {
    tipo: "incorporacion",
    titulo: "Biogreen +1 · La duplicación en acción",
    para: "Todas las que suman gente nueva a su equipo",
    vigencia: "Ciclos 2, 3 y 4",
    detalle: "Según las incorporaciones que hagas en el triciclo, te llevás kits de verano: cooler + lona playera. También cuentan las reincorporaciones BTI.",
    unidad: "incorporaciones",
    imagen: "fotos/desafios/biogreen-mas-1-kit-verano.jpg",
    niveles: [
      {etiqueta: "10", premio: "¡Te llevás 1 kit de verano! Cooler + lona playera."},
      {etiqueta: "15", premio: "¡Te llevás 2 kits de verano! Cooler + lona playera."}
    ],
    kit: {
      titulo: "Kit Incorporación Crece Biogreen",
      codigo: "45417",
      precio: 19999,
      puntos: "0,95",
      incluye: ["1 Kit Reposición", "1 Aromatizante Mango & Ananá 240 ml", "1 Gatillo transparente", "1 Tiras olfativas", "1 Bolsa Biogreen gris"],
      nota: "Precio vigente durante los ciclos 2, 3 y 4 o hasta agotar stock.",
      imagen: "fotos/desafios/biogreen-mas-1-kit-incorporacion.jpg"
    },
    placa: "fotos/desafios/biogreen-mas-1-placa.jpg"
  },
  {
    tipo: "ventas",
    titulo: "Desafío Venta personal",
    para: "Distribuidoras y líderes",
    vigencia: "Ciclos 2, 3 y 4",
    detalle: "Según tu venta personal del ciclo, ganás productos de regalo. Los vendés a precio de catálogo y es todo ganancia.",
    niveles: window.NEGOCIO.premios
  }
];

/* Placa con todos los desafíos juntos: aparece al final de la sección para compartirla. */
window.DESAFIOS_PLACA = {
  titulo: "Todos los desafíos de diciembre",
  imagen: "fotos/desafios/desafios-diciembre-placa.jpg",
  hasta: "2026-12-30T23:59"
};
