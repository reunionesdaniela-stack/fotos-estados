/* Aviso destacado: aparece como ventana al abrir la página y como tarjeta llamativa arriba de todo en el inicio.
   cada: "semana" → la ventana sale una vez por semana en cada celular (si no, una vez por día).
   boton: {texto, ir: "#seccion", abrir: "id de la parte a desplegar"} → en lugar de COMPARTIR, lleva a esa sección.
   Para sacarlo: mostrar: false. Se oculta solo después de la fecha «hasta» (vacía = sin fecha de fin). */
window.AVISO = {
  mostrar: true,
  etiqueta: "Combos navideños",
  titulo: "¿Ya viste los combos navideños?",
  texto: "Regalos listos para compartir en tu estado 🎁",
  imagen: "fotos/semana/2026-11-26-casa-dulce-navidad-pmj8.jpg",
  cada: "semana",
  boton: {texto: "Ver los combos", ir: "#fotos", abrir: "sec-semana"},
  hasta: "2026-12-26T00:00"
};

/* Ofertas de la semana: segunda tarjeta en el inicio (verde), sin ventana. Lleva a la línea indicada en «linea», ya abierta.
   ventana: true → además sale como ventana al abrir la página, una vez por día.
   Se oculta sola después de «hasta». Para sacarla antes: mostrar: false. */
window.OFERTA = {
  mostrar: false,
  etiqueta: "Ofertas de la semana",
  titulo: "Green Week Especial Navidad",
  texto: "35% OFF en aromatizantes y difusores seleccionados 🎄",
  imagen: "fotos/greenweek/2026-12-05-navidad-banner.jpg",
  boton: "Ver ofertas",
  linea: "Green Week · Especial Navidad",
  ventana: true
};

/* Guía de regalos: tarjeta en el inicio con «Ver guía» (abre el PDF) y «Compartir guía» (manda el PDF por WhatsApp).
   hasta: después de esa fecha deja de mostrarse sola. */
window.GUIA = {
  mostrar: true,
  etiqueta: "Navidad",
  titulo: "Guía de regalos navideños",
  texto: "Ideas de regalo con aromas, combos y precios. Mandásela a tus clientas 🎁",
  pdf: "guias/guia-regalos-navidad-2026.pdf",
  nombre: "Guia-de-regalos-navidenos-Biogreen.pdf",
  tapa: "guias/guia-regalos-navidad-2026-tapa.jpg",
  hasta: "2026-12-26T00:00"
};

/* Aviso corto arriba de todo en el inicio (cartel amarillo). Para sacarlo: mostrar: false.
   Se oculta solo después de «hasta». */
window.ANUNCIO = {
  mostrar: true,
  texto: "Estamos en Ciclo 4. Particularidad: último ciclo del catálogo actual. Cierre oficial: 30/12. Consultar cierre con cada director.",
  hasta: "2026-12-31T00:00"
};

/* Video debajo del cartel del ciclo, al comienzo del inicio, con botón para compartirlo.
   Para sacarlo: mostrar: false. Se oculta solo después de «hasta». */
window.VIDEO_CICLO = {
  mostrar: true,
  titulo: "Video reincorporación",
  video: "videos/video-reincorporacion.mp4",
  poster: "videos/video-reincorporacion.jpg",
  hasta: "2026-12-31T00:00"
};
