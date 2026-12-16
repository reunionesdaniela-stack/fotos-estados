/* Desafíos vigentes. Para sumar uno, agregá otro bloque con su título, para quién es,
   la vigencia y los niveles (desde cuántos puntos, el premio y cuánto vale).
   El de venta personal usa los premios de negocio.js, así sus valores siguen al punto.
   Opcionales: unidad (si no son puntos), etiqueta en cada nivel, imagen del premio,
   placa (para compartir, una o varias: ["a.jpg", "b.jpg"]; placaArriba: true la pone primera;
   placaRotulos: ["", "Propuesta de la empresa"] → una aclaración arriba de cada placa) y kit (producto del desafío).
   tipo: "incorporacion" o "ventas" → en qué pestaña aparece (si falta, va en Ventas).
   pasos: ["...", "..."] → el paso a paso de cómo participar.
   hasta: "2026-12-09T23:59" → después de esa fecha deja de mostrarse solo (vacío = sin fin).
   pasosTitulo: "..." → otro título para la lista de pasos. Sin niveles no muestra «Premios». */
window.DESAFIOS = [
  {
    tipo: "ventas",
    titulo: "Ciclo 4 · Todo lo que suma en ventas",
    vigencia: "Ciclo 4",
    hasta: "2026-12-30T23:59",
    detalle: "Lo que presentaron en el Bioencuentro nacional para el Ciclo 4.",
    placa: "fotos/desafios/ciclo4-todo-lo-que-suma.jpg",
    placaArriba: true,
    pasosTitulo: "Lo que suma este ciclo",
    pasos: [
      "Kit Activación (KT 45437) durante todo el ciclo: lo ves en Incorporaciones, en Los kits vigentes.",
      "Premio por pasar pedido en los ciclos 2, 3 y 4, o en los ciclos 3 y 4 (lo ves en el Desafío Actividad, más abajo).",
      "GreenWeek Navidad extendida + GreenWeek Body Splash.",
      "2da semana: preventa PL.",
      "3ra semana: venta PL para distris y novedades en GreenWeek."
    ]
  },
  {
    tipo: "ventas",
    titulo: "Programa especial Ciclo 4 · Directoras y Coordinadoras",
    para: "Coordinadoras/es y Directoras/es",
    vigencia: "Ciclo 4",
    hasta: "2026-12-30T23:59",
    detalle: "Programa especial Ciclo 4, tu desafío de verano: crecé +200 puntos con tu grupo y ganá una gift card.",
    pasosTitulo: "Cómo funciona",
    pasos: [
      "Tu desafío: crecé +200 puntos con tu grupo personal/directo. Se mide contra tu Ciclo 1 (en pocos casos, ciclo 2 o 3).",
      "Requisitos: cumplí la incorporación personal mínima del ciclo y mantené el nivel de tus Líderes Plata y Oro del ciclo 1.",
      "Si vos y tu equipo también crecen, ganás más: tu comisión puede crecer de +10% a +25% o más, gracias al crecimiento de tu 1ª, 2ª y 3ª línea.",
      "Ejemplo ilustrativo de una Directora con una comisión de $1.000.000 por ciclo: gift card de $300.000, más $100.000 si la comisión crece 10% o $250.000 si crece 25%. Hasta $550.000 en el ciclo. Hacé la cuenta con tu comisión real."
    ],
    unidad: "",
    niveles: [
      {etiqueta: "Directoras", premio: "Gift card de $300.000."},
      {etiqueta: "Coordinadoras", premio: "Gift card de $150.000."}
    ],
    placa: ["fotos/desafios/ciclo4-programa-especial-1.jpg", "fotos/desafios/ciclo4-programa-especial-2.jpg", "fotos/desafios/ciclo4-programa-especial-3.jpg"]
  },
  {
    tipo: "ventas",
    titulo: "Impulso Verano Tandil",
    vigencia: "Ciclo 3 al 8",
    detalle: "¡Crecé y viajá a Tandil! El programa va del Ciclo 3 al Ciclo 8, y el Ciclo 4 es el 2do ciclo de competencia.",
    video: {titulo: "Video · Todas las pautas del desafío, paso a paso", src: "videos/recorrido-desafio-tandil.mp4", poster: "videos/recorrido-desafio-tandil.jpg"},
    placa: ["fotos/desafios/impulso-verano-tandil.jpg", "fotos/desafios/tandil-repechaje-ciclo4.png"],
    placaTitulos: ["", "Aún estás a tiempo de comenzar"],
    placaArriba: true,
    secciones: [
      {titulo: "Requisitos para líderes", tipo: "ul", items: [
        "Crecé cada ciclo sobre tu base: Líder Plata +30 pts, Líder Oro +35 pts y Coordinadora +45 pts por ciclo.",
        "Tu base es tu puntaje de cierre del Ciclo 1.",
        "Al menos 1 incorporación personal en cada ciclo, del Ciclo 3 al Ciclo 8.",
        "Al Ciclo 8 tenés que llegar a tu total acumulado, sin bajar de categoría."
      ]},
      {titulo: "Requisitos para distribuidoras (pueden sumarse hasta el Ciclo 5)", tipo: "ol", items: [
        "Llegá a Coordinadora: 250 pts al cierre del Ciclo 8.",
        "Incorporá: al menos 1 incorporación personal en cada ciclo.",
        "Sin decrecer: ningún ciclo por debajo del anterior.",
        "Acumulá 600 pts desde tu ciclo de ingreso hasta el Ciclo 8."
      ]},
      {titulo: "¿Un ciclo quedó corto? Se recupera", tipo: "ul", items: [
        "Los puntos que te faltaron se suman al objetivo del ciclo siguiente. Ejemplo: si tu objetivo era 135 y te faltaron 10, tu nuevo objetivo es 145.",
        "Los puntos se compensan entre ciclos, siempre que al Ciclo 8 llegues a tu total acumulado y no bajes de categoría.",
        "La incorporación de cada ciclo no se compensa. La excepción es el Ciclo 4: quien hizo los puntos del Ciclo 3 pero le faltó la incorporación tiene repechaje."
      ]},
      {titulo: "Hoja de ruta del Ciclo 4 (3 semanas)", tipo: "ol", items: [
        "Mirá tu objetivo del Ciclo 4 en tu placa.",
        "Restale lo que ya facturaste.",
        "Dividilo por 3 semanas (y por 6 días).",
        "Anotá tu meta de cada semana acá abajo."
      ]},
      {titulo: "Mis semanas del Ciclo 4", tipo: "semanas", clave: "tandil-c4", columnas: ["Meta pts", "Hice", "Incorp."], filas: ["10 al 16/12", "17 al 23/12", "24 al 30/12"], nota: "Lo que escribís queda guardado en este celular."},
      {titulo: "Todos los días", tipo: "check", clave: "tandil", items: [
        "5 contactos nuevos o clientas para recomprar.",
        "2 muestras de aroma (plumín, perfumero).",
        "1 invitación a sumarse a Biogreen.",
        "1 historia en redes con un producto.",
        "Anotar ventas y puntos del día."
      ]},
      {titulo: "Tus herramientas del Ciclo 4 (10 al 30/12)", tipo: "ul", items: [
        "Regalo para incorporar: quien se suma en el Ciclo 4 se lleva el Agua para Ropa Abrazo de Suavidad 500 ml (valor al público $22.199, sin gatillo). Se entrega con su pedido del Ciclo 5.",
        "Kit Activación KT 45437, 6 productos: aromatizante de auto, Capullos de Lino, Ambientes 30 Años, Tea Tree, plumín CREO y perfumero 30 Años.",
        "Kit Activación, pagás y ganás: Líder Plata paga $43.151 y gana $39.245; Líder Oro paga $41.759 y gana $40.637; Coordinadora paga $39.439 y gana $42.957. Vigente del 10 al 30 de diciembre inclusive."
      ]},
      {titulo: "Tips para sumar puntos e incorporar", tipo: "ol", items: [
        "Regalos de fin de año: combos de aromas para Navidad (empresas, docentes, amigas).",
        "Hacé que lo prueben: llevá plumines y perfumeros.",
        "Volvé a tus clientas: escribile a quien te compró en el Ciclo 3.",
        "El regalo abre la puerta: quien se suma en el Ciclo 4 se lleva el Abrazo de Suavidad.",
        "Mostrá el negocio: con el kit de activación se ve la ganancia, hasta $42.957 por kit.",
        {texto: "Publicá todos los días: una historia por día con producto, precio y cómo pedirte.", links: [
          {link: "#posteos", linkTexto: "Posteos de productos"},
          {link: "#posteos", abrir: "incorporaciones", linkTexto: "Posteos de incorporación"}
        ]}
      ], nota: "Consultá tu plan de objetivos con tu patrocinante o tu gerente de negocios. ¡Nos vemos en Tandil!"}
    ]
  },
  {
    tipo: "incorporacion",
    titulo: "Ciclo 4 · Todo lo que suma en incorporaciones",
    vigencia: "Ciclo 4",
    hasta: "2026-12-30T23:59",
    detalle: "Lo que presentaron en el Bioencuentro nacional para el Ciclo 4.",
    placa: "fotos/desafios/ciclo4-todo-lo-que-suma.jpg",
    pasosTitulo: "Lo que suma este ciclo",
    pasos: [
      "Abrazo de Suavidad: ¡Sumate a Biogreen y ganá! (lo ves más abajo, con la placa para compartir).",
      "Stands Biogreen: premios por área y por región (lo ves en Competencias de incorporación, más abajo)."
    ]
  },
  {
    tipo: "incorporacion",
    titulo: "Sumate a Biogreen en este Ciclo 4 · Abrazo de Suavidad",
    para: "Las personas que se incorporan en el Ciclo 4",
    vigencia: "Ciclo 4",
    hasta: "2026-12-30T23:59",
    detalle: "Durante todo el Ciclo 4, quien se incorpora se lleva de regalo un Agua para Ropa Abrazo de Suavidad (500 ml). Válido hasta el 30 de diciembre.",
    placa: ["fotos/desafios/ciclo4-sumate-abrazo-de-suavidad.jpg", "fotos/desafios/ciclo4-sumate-y-gana.jpg"],
    placaRotulos: ["", "Propuesta de la empresa"],
    placaTitulos: ["Idea sugerida · No es oficial de la empresa", "Oficial de empresa"],
    placaArriba: true,
    pasos: [
      "Invitá a alguien a sumarse a Biogreen durante el Ciclo 4.",
      "Acompañala a hacer su primer pedido.",
      "Con la placa 1 (idea sugerida, no es oficial de la empresa): se lleva el Agua para Ropa Abrazo de Suavidad (500 ml) y el nuevo catálogo.",
      "Con la placa 2 (oficial de empresa): se lleva el Agua para Ropa Abrazo de Suavidad 500 ml, sin gatillo (valor de venta al público $22.199). No lleva el nuevo catálogo. El regalo le llega con su pedido del Ciclo 5.",
      "Compartí en tus estados la placa que vayas a usar."
    ]
  },
  {
    tipo: "incorporacion",
    titulo: "Semana de la incorporación",
    para: "Todas las que suman gente nueva",
    vigencia: "1 al 9/12",
    hasta: "2026-12-09T23:59",
    detalle: "Por cada persona que incorpores, ganás un premio. ¡Sin tope!",
    pasos: [
      "Invitá a alguien a sumarse a Biogreen. La incorporación es gratis.",
      "Acompañala a hacer su primer pedido de 5 puntos o más entre el 1 y el 9 de diciembre.",
      "Por cada persona que se incorpore así, te llevás el premio. No hay tope: cuantas más sumes, más premios.",
      "También cuentan las reincorporaciones BTI."
    ],
    unidad: "incorporación",
    imagen: "fotos/desafios/semana-incorporacion-placa.jpg",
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
    pasos: [
      "Sumá incorporaciones personales del 1 al 30 de diciembre.",
      "Por área: la mejor incorporadora de cada área gana un stand, con un mínimo de 8 incorporaciones personales.",
      "Por región: las regiones ganadoras se llevan un stand + kit feria de 35 productos, con un mínimo de 20 incorporaciones en la red.",
      "Consultá a tu líder cómo va tu área y tu región."
    ],
    unidad: "",
    imagen: "fotos/desafios/competencias-stand.jpg",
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
    pasos: [
      "Sumá incorporaciones y reincorporaciones BTI durante los ciclos 2, 3 y 4.",
      "Se cuentan todas juntas en los tres ciclos.",
      "Con 10 te llevás 1 kit de verano (lona + cooler). Con 15, te llevás 2.",
      "Para incorporar podés usar el Kit Incorporación Crece Biogreen (lo ves más abajo)."
    ],
    unidad: "incorporaciones",
    imagen: "fotos/desafios/biogreen-mas-1-cooler-lona.jpg",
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
    titulo: "Productividad · acumulado del ciclo",
    para: "Distribuidoras y líderes",
    vigencia: "Ciclos 2, 3 y 4",
    detalle: "Sumá los puntos de todos tus pedidos del ciclo y ganás productos de regalo. Los vendés a precio de catálogo y es todo ganancia.",
    pasos: [
      "Hacé tus pedidos del ciclo como siempre.",
      "Se suman los puntos de todos tus pedidos del ciclo.",
      "Según el total, ganás el premio de tu escalón (lo ves abajo).",
      "Vendé esos productos a precio de catálogo: lo que cobrás es todo ganancia."
    ],
    imagen: "fotos/desafios/productividad-capullos-500.jpg",
    placa: "fotos/desafios/productividad-placa.jpg",
    placaArriba: true,
    niveles: window.NEGOCIO.premios
  },
  {
    tipo: "ventas",
    titulo: "Desafío Actividad · Kit de verano",
    para: "Distribuidoras y líderes",
    vigencia: "Ciclos 2, 3 y 4",
    detalle: "Pasá un pedido de 10 puntos o más en cada ciclo y te llevás aromatizantes de regalo + la guía digital de verano. ¿No llegaste en el ciclo 2? Todavía podés sumarte.",
    placa: "fotos/desafios/actividad-placa.jpg",
    placaArriba: true,
    pasos: [
      "Pasá un pedido de 10 puntos o más en cada uno de los ciclos 2, 3 y 4.",
      "Si pediste en los tres ciclos, te llevás Rosa Búlgara 100 ml + Capullos de Lino 100 ml + la guía digital de verano.",
      "¿No llegaste en el ciclo 2? Si pasás un pedido de 10 puntos o más en los ciclos 3 y 4, te llevás 1 aromatizante de 100 ml (Rosa Búlgara o Capullos de Lino) + la guía digital de verano.",
      "Vendé los aromatizantes a precio de catálogo: lo que cobrás es todo ganancia."
    ],
    unidad: "",
    niveles: [
      {etiqueta: "Ciclos 2, 3 y 4", premio: "Rosa Búlgara 100 ml + Capullos de Lino 100 ml + guía digital de verano."},
      {etiqueta: "Ciclos 3 y 4", premio: "1 aromatizante de 100 ml (Rosa Búlgara o Capullos de Lino) + guía digital de verano."}
    ]
  }
];

/* Plan del ciclo: tarjeta arriba de todo en Desafíos, con «Ver plan» (abre el PDF) y «Compartir plan».
   Para sacarla: mostrar: false. Se oculta sola después de «hasta». */
window.PLAN_CICLO = {
  mostrar: true,
  etiqueta: "Ciclo 4",
  titulo: "Plan de acción hasta el cierre",
  texto: "Las prioridades en orden y qué hacer cada día, del 16 al 30/12, para incorporaciones y ventas.",
  pdf: "guias/plan-de-accion-ciclo-4.pdf",
  nombre: "Plan-de-accion-Ciclo-4-Biogreen.pdf",
  tapa: "guias/plan-de-accion-ciclo-4-tapa.jpg",
  hasta: "2026-12-31T00:00"
};
