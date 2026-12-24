/* Fotos de estados según línea. Cada línea tiene su lista de fotos:
   {archivo: "fotos/lineas/...jpg", texto: "Nombre del producto · $precio", alta: "AAAA-MM-DD"}
   alta (opcional) = día en que se sumó: la página la marca como NUEVA durante 7 días.
   Una línea puede llevar hasta: "AAAA-MM-DDTHH:MM" (opcional): después de esa fecha deja de mostrarse sola.
   También se puede editar desde el panel de administradoras (/admin/). */
window.LINEAS = [
  {
    "nombre": "Línea Esenciales",
    "fotos": [
      {
        "archivo": "fotos/lineas/esenciales/capullos-de-lino.jpg",
        "texto": "Capullos de Lino · 500 ml $20.999 · 240 ml $12.499 🌿"
      },
      {
        "archivo": "fotos/lineas/esenciales/glicinas-y-violetas.jpg",
        "texto": "Glicinas & Violetas · 500 ml $20.999 · 240 ml $12.499 🌿"
      },
      {
        "archivo": "fotos/lineas/esenciales/lavanda.jpg",
        "texto": "Lavanda · 500 ml $20.999 · 240 ml $12.499 🌿"
      },
      {
        "archivo": "fotos/lineas/esenciales/nardos-y-magnolias.jpg",
        "texto": "Nardos & Magnolias · 500 ml $20.999 · 240 ml $12.499 🌿"
      },
      {
        "archivo": "fotos/lineas/esenciales/asarina.jpg",
        "texto": "Asarina · 500 ml $20.999 · 240 ml $12.499 🌿"
      },
      {
        "archivo": "fotos/lineas/esenciales/cedro-y-jazmin.jpg",
        "texto": "Cedro & Jazmín · 500 ml $20.999 · 240 ml $12.499 🌿"
      },
      {
        "archivo": "fotos/lineas/esenciales/peonias-y-oud.jpg",
        "texto": "Peonías & Oud · 500 ml $20.999 · 240 ml $12.499 🌿"
      },
      {
        "archivo": "fotos/lineas/esenciales/jengibre-limon-y-rosas.jpg",
        "texto": "Jengibre, Limón & Rosas · 500 ml $20.999 · 240 ml $12.499 🌿"
      },
      {
        "archivo": "fotos/lineas/esenciales/praline-y-rosa-china.jpg",
        "texto": "Praliné & Rosa China · 500 ml $20.999 · 240 ml $12.499 🌿"
      },
      {
        "archivo": "fotos/lineas/esenciales/vainilla-y-caramelo.jpg",
        "texto": "Vainilla & Caramelo · 500 ml $20.999 · 240 ml $12.499 🌿"
      },
      {
        "archivo": "fotos/lineas/esenciales/coco-y-avellanas.jpg",
        "texto": "Coco & Avellanas · 500 ml $20.999 · 240 ml $12.499 🌿"
      },
      {
        "archivo": "fotos/lineas/esenciales/lima-y-menta.jpg",
        "texto": "Lima & Menta · 500 ml $20.999 · 240 ml $12.499 🌿"
      },
      {
        "archivo": "fotos/lineas/esenciales/verbena-y-petitgrain.jpg",
        "texto": "Verbena & Petitgrain · 500 ml $20.999 · 240 ml $12.499 🌿"
      },
      {
        "archivo": "fotos/lineas/esenciales/te-verde-y-cedron.jpg",
        "texto": "Té Verde & Cedrón · 500 ml $20.999 · 240 ml $12.499 🌿"
      },
      {
        "archivo": "fotos/lineas/esenciales/mango-y-anana.jpg",
        "texto": "Mango & Ananá · 500 ml $20.999 · 240 ml $12.499 🌿"
      },
      {
        "archivo": "fotos/lineas/esenciales/papaya-y-frambuesa.jpg",
        "texto": "Papaya & Frambuesa · 500 ml $20.999 · 240 ml $12.499 🌿"
      }
    ]
  },
  {
    "nombre": "Difusores Línea Esenciales",
    "fotos": [
      {
        "archivo": "fotos/lineas/esenciales/difusor-capullos-de-lino.jpg",
        "texto": "Capullos de Lino · Difusor 100 ml $30.999 · Recarga $20.999 🌿",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/esenciales/difusor-glicinas-y-violetas.jpg",
        "texto": "Glicinas & Violetas · Difusor 100 ml $30.999 · Recarga $20.999 🌿",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/esenciales/difusor-nardos-y-magnolias.jpg",
        "texto": "Nardos & Magnolias · Difusor 100 ml $30.999 · Recarga $20.999 🌿",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/esenciales/difusor-jengibre-limon-y-rosas.jpg",
        "texto": "Jengibre, Limón & Rosas · Difusor 100 ml $30.999 · Recarga $20.999 🌿",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/esenciales/difusor-vainilla-y-caramelo.jpg",
        "texto": "Vainilla & Caramelo · Difusor 100 ml $30.999 · Recarga $20.999 🌿",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/esenciales/difusor-lima-y-menta.jpg",
        "texto": "Lima & Menta · Difusor 100 ml $30.999 · Recarga $20.999 🌿",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/esenciales/difusor-te-verde-y-cedron.jpg",
        "texto": "Té Verde & Cedrón · Difusor 100 ml $30.999 · Recarga $20.999 🌿",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/esenciales/difusor-papaya-y-frambuesa.jpg",
        "texto": "Papaya & Frambuesa · Difusor 100 ml $30.999 · Recarga $20.999 🌿",
        "alta": "2026-12-07"
      }
    ]
  },
  {
    "nombre": "Botica Natural",
    "fotos": [
      {
        "archivo": "fotos/lineas/botica/biofeet.jpg",
        "texto": "Spray Biofeet 100 ml · $23.499 🌱"
      },
      {
        "archivo": "fotos/lineas/botica/biofree.jpg",
        "texto": "Spray Biofree 100 ml · $28.499 🌱"
      },
      {
        "archivo": "fotos/lineas/botica/bioaliv.jpg",
        "texto": "Spray Bioaliv 100 ml · $46.799 🌱"
      },
      {
        "archivo": "fotos/lineas/botica/biocalm.jpg",
        "texto": "Spray Biocalm 100 ml · $20.499 🌱"
      },
      {
        "archivo": "fotos/lineas/botica/jabon-liquido-naranja.jpg",
        "texto": "Jabón Líquido Naranja 250 ml · con bomba $22.899 · repuesto $20.699 🌱"
      },
      {
        "archivo": "fotos/lineas/botica/roll-on-dulces-suenos.jpg",
        "texto": "Aceite corporal Dulces Sueños 10 ml · $22.999 🌱"
      },
      {
        "archivo": "fotos/lineas/botica/roll-on-alivio.jpg",
        "texto": "Aceite corporal Alivio 10 ml · $22.999 🌱"
      },
      {
        "archivo": "fotos/lineas/botica/roll-on-seduccion.jpg",
        "texto": "Aceite corporal Seducción 10 ml · $22.999 🌱"
      },
      {
        "archivo": "fotos/lineas/botica/roll-on-vitalidad.jpg",
        "texto": "Aceite corporal Vitalidad 10 ml · $22.999 🌱"
      },
      {
        "archivo": "fotos/lineas/botica/roll-on-claridad.jpg",
        "texto": "Aceite corporal Claridad 10 ml · $22.999 🌱"
      },
      {
        "archivo": "fotos/lineas/botica/oleo-35.jpg",
        "texto": "Óleo 35+ · blend 10 ml $28.499 🌱"
      },
      {
        "archivo": "fotos/lineas/botica/tea-tree-tomillo-oregano.jpg",
        "texto": "Tea Tree, Tomillo & Orégano · blend 10 ml $28.799 🌱"
      },
      {
        "archivo": "fotos/lineas/botica/aceite-lavanda.jpg",
        "texto": "Aceite esencial de Lavanda 10 ml · $35.699 🌱"
      },
      {
        "archivo": "fotos/lineas/botica/aceite-eucalipto.jpg",
        "texto": "Aceite esencial de Eucalipto 10 ml · $24.499 🌱"
      },
      {
        "archivo": "fotos/lineas/botica/aceite-enebro.jpg",
        "texto": "Aceite esencial de Enebro 10 ml · $35.999 (30% OFF) 🌱"
      },
      {
        "archivo": "fotos/lineas/botica/anfora.jpg",
        "texto": "Ánfora para Aromaterapia · $5.299 🌱"
      },
      {
        "archivo": "fotos/lineas/botica/aceite-naranja.jpg",
        "texto": "Aceite esencial de Naranja 10 ml · $19.499 🌱"
      },
      {
        "archivo": "fotos/lineas/botica/aceite-limon.jpg",
        "texto": "Aceite esencial de Limón 10 ml · $15.699 (30% OFF) 🌱"
      },
      {
        "archivo": "fotos/lineas/botica/aceite-romero.jpg",
        "texto": "Aceite esencial de Romero 10 ml · $24.899 🌱"
      },
      {
        "archivo": "fotos/lineas/botica/aceite-menta.jpg",
        "texto": "Aceite esencial de Menta 10 ml · $24.499 🌱"
      },
      {
        "archivo": "fotos/lineas/botica/aceite-almendras-dulces.jpg",
        "texto": "Aceite Puro de Almendras Dulces 55 ml · $35.699 🌱"
      },
      {
        "archivo": "fotos/lineas/botica/crema-manos-almendras.jpg",
        "texto": "Crema Manos y Uñas Almendras Dulces 75 ml · $18.999 🌱"
      },
      {
        "archivo": "fotos/lineas/botica/exfoliante-almendras.jpg",
        "texto": "Exfoliante Manos y Cuerpo Almendras Dulces 100 ml · $18.999 🌱"
      },
      {
        "archivo": "fotos/lineas/botica/emulsion-almendras.jpg",
        "texto": "Emulsión Corporal Almendras Dulces 200 ml · $25.499 🌱"
      },
      {
        "archivo": "fotos/lineas/botica/emulsion-lavanda.jpg",
        "texto": "Emulsión Corporal Lavanda 200 ml · $20.499 (30% OFF) 🌱"
      },
      {
        "archivo": "fotos/lineas/botica/crema-manos-lavanda.jpg",
        "texto": "Crema Manos y Uñas Lavanda 75 ml · $18.999 🌱"
      },
      {
        "archivo": "fotos/lineas/botica/emulsion-enebro.jpg",
        "texto": "Emulsión Corporal Enebro 100 ml · $32.499 🌱"
      }
    ]
  },
  {
    "nombre": "Dermaelia",
    "fotos": [
      {
        "archivo": "fotos/lineas/dermaelia/gel-limpieza.jpg",
        "texto": "Gel de Limpieza sin sulfatos Dermaelia · purifica y equilibra · todo tipo de piel · 95 ml $22.999 ✨",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/dermaelia/gel-limpieza-2.jpg",
        "texto": "Gel de Limpieza sin sulfatos Dermaelia · purifica y equilibra · todo tipo de piel · 95 ml $22.999 ✨",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/dermaelia/emulsion-limpieza.jpg",
        "texto": "Emulsión de Limpieza Dermaelia · desmaquilla y suaviza · apta piel sensible · 95 ml $23.799 ✨",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/dermaelia/emulsion-limpieza-2.jpg",
        "texto": "Emulsión de Limpieza Dermaelia · desmaquilla y suaviza · apta piel sensible · 95 ml $23.799 ✨",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/dermaelia/desmaquillante-bifasico.jpg",
        "texto": "Desmaquillante Bifásico Dermaelia · desmaquilla y suaviza · ojos, labios y rostro · 100 ml $24.699 ✨",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/dermaelia/exfoliante-facial.jpg",
        "texto": "Exfoliante Facial Dermaelia · ilumina y suaviza · con partículas de arroz · 50 ml $25.499 ✨",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/dermaelia/exfoliante-facial-2.jpg",
        "texto": "Exfoliante Facial Dermaelia · ilumina y suaviza · con partículas de arroz · 50 ml $25.499 ✨",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/dermaelia/hidratante-dia-secas.jpg",
        "texto": "Hidratante Día FPS 25 Dermaelia · pieles normales a secas · nutre y repara · 50 ml $30.999 ✨",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/dermaelia/hidratante-dia-secas-2.jpg",
        "texto": "Hidratante Día FPS 25 Dermaelia · pieles normales a secas · nutre y repara · 50 ml $30.999 ✨",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/dermaelia/hidratante-dia-mixtas.jpg",
        "texto": "Hidratante Día FPS 25 Dermaelia · pieles mixtas a oleosas · equilibra y matifica · 50 ml $30.999 ✨",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/dermaelia/hidratante-dia-mixtas-2.jpg",
        "texto": "Hidratante Día FPS 25 Dermaelia · pieles mixtas a oleosas · equilibra y matifica · 50 ml $30.999 ✨",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/dermaelia/hidratante-noche.jpg",
        "texto": "Hidratante Noche Dermaelia · regenera y reafirma · todo tipo de piel · 50 ml $30.999 ✨",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/dermaelia/hidratante-noche-2.jpg",
        "texto": "Hidratante Noche Dermaelia · regenera y reafirma · todo tipo de piel · 50 ml $30.999 ✨",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/dermaelia/serum-contorno-ojos.jpg",
        "texto": "Serum & Contorno de Ojos Dermaelia · hidrata y revitaliza · 30 ml $44.699 ✨",
        "alta": "2026-12-07"
      }
    ]
  },
  {
    "nombre": "Fragancias BE Masculinas",
    "fotos": [
      {
        "archivo": "fotos/lineas/be-masculinas/01-ysl.jpg",
        "texto": "BE inspirado en Y de Yves Saint Laurent · Eau de Parfum 60 ml $35.999 🖤"
      },
      {
        "archivo": "fotos/lineas/be-masculinas/02-212-men.jpg",
        "texto": "BE inspirado en 212 Men de Carolina Herrera · Eau de Parfum 60 ml $35.999 🖤"
      },
      {
        "archivo": "fotos/lineas/be-masculinas/03-212-sexy.jpg",
        "texto": "BE inspirado en 212 Sexy Men de Carolina Herrera · Eau de Parfum 60 ml $28.999 (30% OFF) 🖤"
      },
      {
        "archivo": "fotos/lineas/be-masculinas/04-212-vip.jpg",
        "texto": "BE inspirado en 212 VIP Men de Carolina Herrera · Eau de Parfum 60 ml $35.999 🖤"
      },
      {
        "archivo": "fotos/lineas/be-masculinas/05-acqua-di-gio.jpg",
        "texto": "BE inspirado en Acqua di Giò de Giorgio Armani · Eau de Parfum 60 ml $28.999 (30% OFF) 🖤"
      },
      {
        "archivo": "fotos/lineas/be-masculinas/06-acqua-di-gio-profondo.jpg",
        "texto": "BE inspirado en Acqua di Giò Profondo de Giorgio Armani · Eau de Parfum 60 ml $35.999 🖤"
      },
      {
        "archivo": "fotos/lineas/be-masculinas/07-ch-men.jpg",
        "texto": "BE inspirado en Carolina Herrera Men · Eau de Parfum 60 ml $35.999 🖤"
      },
      {
        "archivo": "fotos/lineas/be-masculinas/08-boss.jpg",
        "texto": "BE inspirado en Boss de Hugo Boss · Eau de Parfum 60 ml $35.999 🖤"
      },
      {
        "archivo": "fotos/lineas/be-masculinas/09-boss-bottled-absolu.jpg",
        "texto": "BE inspirado en Boss Bottled Absolu de Hugo Boss · Eau de Parfum 60 ml $35.999 🖤"
      },
      {
        "archivo": "fotos/lineas/be-masculinas/10-invictus.jpg",
        "texto": "BE inspirado en Invictus de Paco Rabanne · Eau de Parfum 60 ml $35.999 🖤"
      },
      {
        "archivo": "fotos/lineas/be-masculinas/11-invictus-intense.jpg",
        "texto": "BE inspirado en Invictus Intense de Paco Rabanne · Eau de Parfum 60 ml $35.999 🖤"
      },
      {
        "archivo": "fotos/lineas/be-masculinas/12-bad-boy.jpg",
        "texto": "BE inspirado en Bad Boy de Carolina Herrera · Eau de Parfum 60 ml $35.999 🖤"
      },
      {
        "archivo": "fotos/lineas/be-masculinas/13-kenzo-pour-homme.jpg",
        "texto": "BE inspirado en Kenzo pour Homme · Eau de Parfum 60 ml $35.999 🖤"
      },
      {
        "archivo": "fotos/lineas/be-masculinas/14-ck-one.jpg",
        "texto": "BE inspirado en CK One de Calvin Klein · Eau de Parfum 60 ml $35.999 🖤"
      },
      {
        "archivo": "fotos/lineas/be-masculinas/15-one-million-lucky.jpg",
        "texto": "BE inspirado en One Million Lucky de Paco Rabanne · Eau de Parfum 60 ml $35.999 🖤"
      },
      {
        "archivo": "fotos/lineas/be-masculinas/16-one-million.jpg",
        "texto": "BE inspirado en One Million de Paco Rabanne · Eau de Parfum 60 ml $35.999 🖤"
      },
      {
        "archivo": "fotos/lineas/be-masculinas/17-one-million-intense.jpg",
        "texto": "BE inspirado en One Million Intense de Paco Rabanne · Eau de Parfum 60 ml $35.999 🖤"
      },
      {
        "archivo": "fotos/lineas/be-masculinas/18-one-million-prive.jpg",
        "texto": "BE inspirado en One Million Privé de Paco Rabanne · Eau de Parfum 60 ml $35.999 🖤"
      },
      {
        "archivo": "fotos/lineas/be-masculinas/19-polo-black.jpg",
        "texto": "BE inspirado en Polo Black de Ralph Lauren · Eau de Parfum 60 ml $35.999 🖤"
      },
      {
        "archivo": "fotos/lineas/be-masculinas/20-polo-blue.jpg",
        "texto": "BE inspirado en Polo Blue de Ralph Lauren · Eau de Parfum 60 ml $35.999 🖤"
      },
      {
        "archivo": "fotos/lineas/be-masculinas/21-sauvage.jpg",
        "texto": "BE inspirado en Sauvage de Dior · Eau de Parfum 60 ml $35.999 🖤"
      },
      {
        "archivo": "fotos/lineas/be-masculinas/22-phantom.jpg",
        "texto": "BE inspirado en Phantom de Paco Rabanne · Eau de Parfum 60 ml $35.999 🖤"
      },
      {
        "archivo": "fotos/lineas/be-masculinas/23-asad.jpg",
        "texto": "BE inspirado en Asad de Lattafa · Eau de Parfum 60 ml $35.999 🖤"
      },
      {
        "archivo": "fotos/lineas/be-masculinas/24-al-noble-wazeer.jpg",
        "texto": "BE inspirado en Al Noble Wazeer de Lattafa · Eau de Parfum 60 ml $35.999 🖤"
      }
    ]
  },
  {
    "nombre": "Fragancias BE Femeninas",
    "fotos": [
      {
        "archivo": "fotos/lineas/be-femeninas/01-212.jpg",
        "texto": "BE inspirado en 212 de Carolina Herrera · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/02-212-sexy.jpg",
        "texto": "BE inspirado en 212 Sexy de Carolina Herrera · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/03-212-vip.jpg",
        "texto": "BE inspirado en 212 VIP de Carolina Herrera · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/04-5th-avenue.jpg",
        "texto": "BE inspirado en 5th Avenue de Elizabeth Arden · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/05-acqua-di-gioia.jpg",
        "texto": "BE inspirado en Acqua di Gioia de Giorgio Armani · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/06-ange-ou-demon.jpg",
        "texto": "BE inspirado en Ange ou Démon de Givenchy · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/07-anais-anais.jpg",
        "texto": "BE inspirado en Anaïs Anaïs de Cacharel · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/08-be-delicious.jpg",
        "texto": "BE inspirado en Be Delicious de DKNY · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/09-ch-woman.jpg",
        "texto": "BE inspirado en CH Woman de Carolina Herrera · Eau de Parfum $28.999 (30% OFF) 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/10-ch.jpg",
        "texto": "BE inspirado en CH de Carolina Herrera · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/11-chanel-n-5.jpg",
        "texto": "BE inspirado en Chanel N° 5 · Eau de Parfum $28.999 (30% OFF) 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/12-cool-water-woman.jpg",
        "texto": "BE inspirado en Cool Water Woman de Davidoff · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/13-flower.jpg",
        "texto": "BE inspirado en Flower de Kenzo · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/14-fame.jpg",
        "texto": "BE inspirado en Fame de Paco Rabanne · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/15-good-girl.jpg",
        "texto": "BE inspirado en Good Girl de Carolina Herrera · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/16-idole.jpg",
        "texto": "BE inspirado en Idôle de Lancôme · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/17-j-adore.jpg",
        "texto": "BE inspirado en J'adore de Dior · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/18-la-vie-est-belle.jpg",
        "texto": "BE inspirado en La Vie Est Belle de Lancôme · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/19-la-vie-est-belle-intensement.jpg",
        "texto": "BE inspirado en La Vie Est Belle Intensément de Lancôme · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/20-lady-million.jpg",
        "texto": "BE inspirado en Lady Million de Paco Rabanne · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/21-l-elixir.jpg",
        "texto": "BE inspirado en L'Elixir de Kenzo · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/22-light-blue.jpg",
        "texto": "BE inspirado en Light Blue de Dolce & Gabbana · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/23-libre.jpg",
        "texto": "BE inspirado en Libre de YSL · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/24-l-interdit.jpg",
        "texto": "BE inspirado en L'Interdit de Givenchy · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/25-my-way.jpg",
        "texto": "BE inspirado en My Way de Giorgio Armani · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/26-nina.jpg",
        "texto": "BE inspirado en Nina de Nina Ricci · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/27-nina-l-extase.jpg",
        "texto": "BE inspirado en Nina L'Extase de Nina Ricci · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/28-olympea.jpg",
        "texto": "BE inspirado en Olympéa de Paco Rabanne · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/29-olympea-intense.jpg",
        "texto": "BE inspirado en Olympéa Intense de Paco Rabanne · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/30-poison-girl.jpg",
        "texto": "BE inspirado en Poison Girl de Dior · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/31-ralph.jpg",
        "texto": "BE inspirado en Ralph de Ralph Lauren · Eau de Parfum $28.999 (30% OFF) 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/32-si.jpg",
        "texto": "BE inspirado en Sì de Giorgio Armani · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/33-tommy-girl.jpg",
        "texto": "BE inspirado en Tommy Girl de Tommy Hilfiger · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/34-tresor.jpg",
        "texto": "BE inspirado en Trésor de Lancôme · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/35-very-irresistible.jpg",
        "texto": "BE inspirado en Very Irrésistible de Givenchy · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/36-the-scent-elixir.jpg",
        "texto": "BE inspirado en The Scent Elixir de Boss · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/37-yara.jpg",
        "texto": "BE inspirado en Yara de Lattafa · Eau de Parfum $35.999 🌸"
      },
      {
        "archivo": "fotos/lineas/be-femeninas/38-la-bomba.jpg",
        "texto": "BE inspirado en La Bomba de Carolina Herrera · Eau de Parfum $35.999 🌸"
      }
    ]
  },
  {
    "nombre": "Fragancias Inspira",
    "fotos": [
      {
        "archivo": "fotos/lineas/inspira/creo.jpg",
        "texto": "Inspira Creo · cítrica amaderada · Eau de Parfum 100 ml $54.499 ✨"
      },
      {
        "archivo": "fotos/lineas/inspira/descubro.jpg",
        "texto": "Inspira Descubro · gourmand · Eau de Parfum 100 ml $54.499 ✨"
      },
      {
        "archivo": "fotos/lineas/inspira/siento.jpg",
        "texto": "Inspira Siento · floral especiada · Eau de Parfum 100 ml $54.499 ✨"
      },
      {
        "archivo": "fotos/lineas/inspira/conecto.jpg",
        "texto": "Inspira Conecto · amaderada especiada · Eau de Parfum 100 ml $54.499 ✨"
      },
      {
        "archivo": "fotos/lineas/inspira/vibro.jpg",
        "texto": "Inspira Vibro · amaderada especiada · Eau de Parfum 100 ml $54.499 ✨"
      },
      {
        "archivo": "fotos/lineas/inspira/amo.jpg",
        "texto": "¡Nuevo! Inspira AMO · floral acuático · Eau de Parfum 100 ml $43.599 promo ✨",
        "alta": "2026-12-06"
      }
    ]
  },
  {
    "nombre": "Alma Botánica",
    "fotos": [
      {
        "archivo": "fotos/lineas/alma-botanica/maracuya.jpg",
        "texto": "Alma Botánica Maracuyá · Repuesto 330 ml $19.499 · Difusor 250 ml $39.299 🍃"
      },
      {
        "archivo": "fotos/lineas/alma-botanica/arbol-de-higo.jpg",
        "texto": "Alma Botánica Árbol de Higo · Repuesto 330 ml $15.699 (30% OFF) · Difusor 250 ml $31.599 (30% OFF) · Hornillo 10 ml $11.499 🍃"
      },
      {
        "archivo": "fotos/lineas/alma-botanica/flor-de-cerezo.jpg",
        "texto": "Alma Botánica Flor de Cerezo · Repuesto 330 ml $19.499 · Difusor 250 ml $39.299 🍃"
      },
      {
        "archivo": "fotos/lineas/alma-botanica/flor-de-nispero.jpg",
        "texto": "Alma Botánica Flor de Níspero · Repuesto 330 ml $19.499 · Difusor 250 ml $39.299 🍃"
      },
      {
        "archivo": "fotos/lineas/alma-botanica/tangerina.jpg",
        "texto": "Alma Botánica Tangerina · Repuesto 330 ml $19.499 · Difusor 250 ml $39.299 · Hornillo 10 ml $11.499 🍃"
      },
      {
        "archivo": "fotos/lineas/alma-botanica/jazmin-del-cabo.jpg",
        "texto": "Alma Botánica Jazmín del Cabo · Repuesto 330 ml $19.499 · Difusor 250 ml $39.299 · Hornillo 10 ml $11.499 🍃"
      },
      {
        "archivo": "fotos/lineas/alma-botanica/rosa-bulgara.jpg",
        "texto": "Alma Botánica Rosa Búlgara · Repuesto 330 ml $19.499 · Difusor 250 ml $39.299 · Hornillo 10 ml $11.499 🍃"
      },
      {
        "archivo": "fotos/lineas/alma-botanica/lemongrass.jpg",
        "texto": "Alma Botánica Lemongrass · Repuesto 330 ml $19.499 · Difusor 250 ml $39.299 🍃"
      },
      {
        "archivo": "fotos/lineas/alma-botanica/canela-de-ceylan.jpg",
        "texto": "Alma Botánica Canela de Ceylán · Repuesto 330 ml $19.499 · Difusor 250 ml $39.299 🍃"
      },
      {
        "archivo": "fotos/lineas/alma-botanica/sandalo.jpg",
        "texto": "Alma Botánica Sándalo · Repuesto 330 ml $19.499 · Hornillo 10 ml $11.499 🍃"
      },
      {
        "archivo": "fotos/lineas/alma-botanica/haba-tonka.jpg",
        "texto": "Alma Botánica Haba Tonka · Repuesto 330 ml $19.499 · Hornillo 10 ml $11.499 🍃"
      }
    ]
  },
  {
    "nombre": "Hornillos y Esencias",
    "fotos": [
      {
        "archivo": "fotos/lineas/hornillos/hornillo.jpg",
        "texto": "Hornillo para Esencias · $38.999 promo 🕯️",
        "alta": "2026-12-06"
      },
      {
        "archivo": "fotos/lineas/hornillos/alegria.jpg",
        "texto": "Aromatizante para Hornillo Alegría · naranja & neroli · 10 ml $10.999 🕯️",
        "alta": "2026-12-06"
      },
      {
        "archivo": "fotos/lineas/hornillos/relax.jpg",
        "texto": "Aromatizante para Hornillo Relax · lavanda & camomila · 10 ml $10.999 🕯️",
        "alta": "2026-12-06"
      },
      {
        "archivo": "fotos/lineas/hornillos/serenidad.jpg",
        "texto": "Aromatizante para Hornillo Serenidad · tilo & miel · 10 ml $10.999 🕯️",
        "alta": "2026-12-06"
      },
      {
        "archivo": "fotos/lineas/hornillos/calidez.jpg",
        "texto": "Aromatizante para Hornillo Calidez · palo santo & flores · 10 ml $10.999 🕯️",
        "alta": "2026-12-06"
      },
      {
        "archivo": "fotos/lineas/hornillos/equilibrio.jpg",
        "texto": "Aromatizante para Hornillo Equilibrio · maderas & notas verdes · 10 ml $10.999 🕯️",
        "alta": "2026-12-06"
      }
    ]
  },
  {
    "nombre": "Hamsa",
    "fotos": [
      {
        "archivo": "fotos/lineas/hamsa/hamsa-flowers.jpg",
        "texto": "Hamsa Flowers · Aromatizante 330 ml $19.299 · Difusor 200 ml $36.499 · Hornillo 10 ml $11.499 🌹",
        "alta": "2026-12-06"
      },
      {
        "archivo": "fotos/lineas/hamsa/hamsa-spices.jpg",
        "texto": "Hamsa Spices · Aromatizante 330 ml $15.499 promo 🧡",
        "alta": "2026-12-06"
      }
    ]
  },
  {
    "nombre": "La Pâtisserie",
    "fotos": [
      {
        "archivo": "fotos/lineas/la-patisserie/cookies.jpg",
        "texto": "La Pâtisserie Cookies · Difusor 250 ml $39.299 🧁",
        "alta": "2026-12-06"
      },
      {
        "archivo": "fotos/lineas/la-patisserie/lemon-pie.jpg",
        "texto": "La Pâtisserie Lemon Pie · Difusor 250 ml $39.299 🧁",
        "alta": "2026-12-06"
      },
      {
        "archivo": "fotos/lineas/la-patisserie/apple-crumble.jpg",
        "texto": "La Pâtisserie Apple Crumble · Difusor 250 ml $39.299 🧁",
        "alta": "2026-12-06"
      },
      {
        "archivo": "fotos/lineas/la-patisserie/creme-brulee.jpg",
        "texto": "La Pâtisserie Crème Brûlée · Difusor 250 ml $39.299 🧁",
        "alta": "2026-12-06"
      }
    ]
  },
  {
    "nombre": "Armonía Textil",
    "fotos": [
      {
        "archivo": "fotos/lineas/armonia-textil/algodon.jpg",
        "texto": "Armonía Textil Algodón · Textil 250 ml $15.999 · Difusor 250 ml $39.299 🤍"
      },
      {
        "archivo": "fotos/lineas/armonia-textil/organza.jpg",
        "texto": "Armonía Textil Organza · Textil 250 ml $15.999 · Piedras 65 g $16.499 · Difusor 250 ml $39.299 🤍"
      },
      {
        "archivo": "fotos/lineas/armonia-textil/lino.jpg",
        "texto": "Armonía Textil Lino · Textil 250 ml $15.999 · Piedras 65 g $13.299 (30% OFF) · Difusor 250 ml $39.299 🤍"
      },
      {
        "archivo": "fotos/lineas/armonia-textil/seda.jpg",
        "texto": "Armonía Textil Seda · Textil 250 ml $15.999 · Piedras 65 g $16.499 · Difusor 250 ml $39.299 🤍"
      }
    ]
  },
  {
    "nombre": "Agua de Ropa",
    "fotos": [
      {
        "archivo": "fotos/lineas/agua-de-ropa/caricias-de-algodon.jpg",
        "texto": "Agua para Ropa Caricias de Algodón · 500 ml $22.199 👕"
      },
      {
        "archivo": "fotos/lineas/agua-de-ropa/toque-de-sol.jpg",
        "texto": "Agua para Ropa Toque de Sol · 500 ml $22.199 👕"
      },
      {
        "archivo": "fotos/lineas/agua-de-ropa/brisa-pura.jpg",
        "texto": "Agua para Ropa Brisa Pura · 500 ml $22.199 👕"
      },
      {
        "archivo": "fotos/lineas/agua-de-ropa/frescura-matinal.jpg",
        "texto": "Agua para Ropa Frescura Matinal · 500 ml $22.199 👕"
      },
      {
        "archivo": "fotos/lineas/agua-de-ropa/pompas-de-jabon.jpg",
        "texto": "Agua para Ropa Pompas de Jabón · 500 ml $22.199 👕"
      },
      {
        "archivo": "fotos/lineas/agua-de-ropa/abrazo-de-suavidad.jpg",
        "texto": "Agua para Ropa Abrazo de Suavidad · 500 ml $22.199 👕"
      }
    ]
  },
  {
    "nombre": "Brumas para Almohada",
    "fotos": [
      {
        "archivo": "fotos/lineas/brumas/suenos-de-amor.jpg",
        "texto": "Bruma para Almohada Sueños de Amor · 100 ml · con estuche $12.299 · repuesto $10.299 🌙",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/brumas/suenos-de-alegria.jpg",
        "texto": "Bruma para Almohada Sueños de Alegría · 100 ml · con estuche $12.299 · repuesto $10.299 🌙",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/brumas/suenos-de-calma.jpg",
        "texto": "Bruma para Almohada Sueños de Calma · 100 ml · con estuche $12.299 · repuesto $10.299 🌙",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/brumas/suenos-de-abundancia.jpg",
        "texto": "Bruma para Almohada Sueños de Abundancia · 100 ml · con estuche $9.899 promo · repuesto $10.299 🌙",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/brumas/estuche-suenos.jpg",
        "texto": "Estuche Sueños · 4 brumas para almohada (Amor, Alegría, Calma y Abundancia) · $39.599 promo 🎁",
        "alta": "2026-12-07"
      }
    ]
  },
  {
    "nombre": "Piedras Aromáticas",
    "fotos": [
      {
        "archivo": "fotos/lineas/piedras/capullos-de-lino.jpg",
        "texto": "Piedras Aromáticas Capullos de Lino · perfuman cajones y placares · 65 g $16.499 🤍",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/piedras/frescura-matinal.jpg",
        "texto": "Piedras Aromáticas Frescura Matinal · perfuman cajones y placares · 65 g $16.499 🤍",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/piedras/brisa-pura.jpg",
        "texto": "Piedras Aromáticas Brisa Pura · perfuman cajones y placares · 65 g $16.499 🤍",
        "alta": "2026-12-08"
      }
    ]
  },
  {
    "nombre": "Línea Premium",
    "fotos": [
      {
        "archivo": "fotos/lineas/premium/arabia.jpg",
        "texto": "Línea Premium Arabia · $18.499 🌍"
      },
      {
        "archivo": "fotos/lineas/premium/toscana.jpg",
        "texto": "Línea Premium Toscana · $14.899 (30% OFF) 🌍"
      },
      {
        "archivo": "fotos/lineas/premium/serrana.jpg",
        "texto": "Línea Premium Serrana · $18.499 🌍"
      },
      {
        "archivo": "fotos/lineas/premium/alerces.jpg",
        "texto": "Línea Premium Alerces · $18.499 🌍"
      },
      {
        "archivo": "fotos/lineas/premium/ipanema.jpg",
        "texto": "Línea Premium Ipanema · $18.499 🌍"
      },
      {
        "archivo": "fotos/lineas/premium/indonesia.jpg",
        "texto": "Línea Premium Indonesia · $18.499 🌍"
      },
      {
        "archivo": "fotos/lineas/premium/andalucia.jpg",
        "texto": "Línea Premium Andalucía · $18.499 🌍"
      },
      {
        "archivo": "fotos/lineas/premium/parisina.jpg",
        "texto": "Línea Premium Parisina · $18.499 🌍"
      }
    ]
  },
  {
    "nombre": "Esencias de Armonización",
    "fotos": [
      {
        "archivo": "fotos/lineas/esencias-de-armonizacion/union.jpg",
        "texto": "Esencia de Armonización Unión · aromatizante 300 ml $29.499 🌙"
      },
      {
        "archivo": "fotos/lineas/esencias-de-armonizacion/prosperidad.jpg",
        "texto": "Esencia de Armonización Prosperidad · aromatizante 300 ml $29.499 🌙"
      },
      {
        "archivo": "fotos/lineas/esencias-de-armonizacion/energia.jpg",
        "texto": "Esencia de Armonización Energía · aromatizante 300 ml $29.499 🌙"
      },
      {
        "archivo": "fotos/lineas/esencias-de-armonizacion/proteccion.jpg",
        "texto": "Esencia de Armonización Protección · aromatizante 300 ml $29.499 🌙"
      },
      {
        "archivo": "fotos/lineas/esencias-de-armonizacion/purificacion.jpg",
        "texto": "Esencia de Armonización Purificación · aromatizante 300 ml $29.499 🌙"
      },
      {
        "archivo": "fotos/lineas/esencias-de-armonizacion/equilibrio.jpg",
        "texto": "Esencia de Armonización Equilibrio · aromatizante 300 ml $29.499 🌙"
      },
      {
        "archivo": "fotos/lineas/esencias-de-armonizacion/difusor-union.jpg",
        "texto": "Esencia de Armonización Unión · difusor 150 ml $47.999 🌙",
        "alta": "2026-12-06"
      },
      {
        "archivo": "fotos/lineas/esencias-de-armonizacion/difusor-prosperidad.jpg",
        "texto": "Esencia de Armonización Prosperidad · difusor 150 ml $47.999 🌙",
        "alta": "2026-12-06"
      },
      {
        "archivo": "fotos/lineas/esencias-de-armonizacion/difusor-energia.jpg",
        "texto": "Esencia de Armonización Energía · difusor 150 ml $47.999 🌙",
        "alta": "2026-12-06"
      },
      {
        "archivo": "fotos/lineas/esencias-de-armonizacion/difusor-proteccion.jpg",
        "texto": "Esencia de Armonización Protección · difusor 150 ml $47.999 🌙",
        "alta": "2026-12-06"
      },
      {
        "archivo": "fotos/lineas/esencias-de-armonizacion/difusor-purificacion.jpg",
        "texto": "Esencia de Armonización Purificación · difusor 150 ml $47.999 🌙",
        "alta": "2026-12-06"
      },
      {
        "archivo": "fotos/lineas/esencias-de-armonizacion/difusor-equilibrio.jpg",
        "texto": "Esencia de Armonización Equilibrio · difusor 150 ml $47.999 🌙",
        "alta": "2026-12-06"
      }
    ]
  },
  {
    "nombre": "Línea Hogar",
    "fotos": [
      {
        "archivo": "fotos/lineas/hogar/limpiador-multiuso.jpg",
        "texto": "Limpiador Multiuso · 800 ml $29.499 · 300 ml $14.499 · colaborás con TECHO 🏠"
      },
      {
        "archivo": "fotos/lineas/hogar/limpiador-electronicos.jpg",
        "texto": "Limpiador para Electrónicos 100 ml · $10.399 (30% OFF) · incluye paño 📱"
      },
      {
        "archivo": "fotos/lineas/hogar/liquido-lavado-ropa.jpg",
        "texto": "Líquido para Lavado de Ropa 800 ml · $36.499 · rinde 26 lavados 👕"
      },
      {
        "archivo": "fotos/lineas/hogar/limpiador-automovil.jpg",
        "texto": "Limpiador para Automóvil · 800 ml $29.799 · 300 ml $14.999 🚗"
      },
      {
        "archivo": "fotos/lineas/hogar/limpiador-vidrios.jpg",
        "texto": "Limpiador para Vidrios, Alfombras y Tapizados · 800 ml $24.999 · 300 ml $12.999 ✨"
      },
      {
        "archivo": "fotos/lineas/hogar/lavavajillas.jpg",
        "texto": "Líquido Lavavajillas Limón o Menta · 800 ml $29.499 · 300 ml $14.499 🍋"
      },
      {
        "archivo": "fotos/lineas/hogar/pano-multiuso.jpg",
        "texto": "Paño Multiuso · $11.499 🧽"
      },
      {
        "archivo": "fotos/lineas/hogar/desinfectante.jpg",
        "texto": "Desinfectante para Superficies · alcohol al 70% · elimina el 99,9% de gérmenes · repuesto 500 ml sin fragancia $11.499 🧴",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/hogar/sanitizante-familiar.jpg",
        "texto": "Sanitizante Uso Familiar · elimina el 99,9% de los gérmenes · humectante · fragancia Toque de Sol 330 ml $8.699 🧴",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/hogar/sanitizante-natureza.jpg",
        "texto": "Sanitizante Natureza · alcohol 70% y glicerina · notas de lima, té verde y pepino · 100 ml $6.499 🌿",
        "alta": "2026-12-08"
      }
    ]
  },
  {
    "nombre": "Aromatizantes para Auto",
    "fotos": [
      {
        "archivo": "fotos/lineas/auto/aqua-y-brisa.jpg",
        "texto": "Aromatizante para Auto Aqua & Brisa · 100 ml $9.699 🚗",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/auto/citrus-y-maderas.jpg",
        "texto": "Aromatizante para Auto Citrus & Maderas · 100 ml $9.699 🚗",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/auto/coco-y-lima.jpg",
        "texto": "Aromatizante para Auto Coco & Lima · 100 ml $9.699 🚗",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/auto/magnolias-y-osmanthus.jpg",
        "texto": "Aromatizante para Auto Magnolias & Osmanthus · 100 ml $9.699 🚗",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/auto/pomelo-y-neroli.jpg",
        "texto": "Aromatizante para Auto Pomelo & Neroli · 100 ml $9.699 🚗",
        "alta": "2026-12-07"
      }
    ]
  },
  {
    "nombre": "Bidones",
    "fotos": [
      {
        "archivo": "fotos/lineas/bidones/energia.jpg",
        "texto": "Esencia de Armonización Energía · Repuesto Bidón 900 ml $66.999 · rinde 3 recargas 🌙"
      },
      {
        "archivo": "fotos/lineas/bidones/union.jpg",
        "texto": "Esencia de Armonización Unión · Repuesto Bidón 900 ml $66.999 · rinde 3 recargas 🌙"
      },
      {
        "archivo": "fotos/lineas/bidones/equilibrio.jpg",
        "texto": "Esencia de Armonización Equilibrio · Repuesto Bidón 900 ml $66.999 · rinde 3 recargas 🌙"
      },
      {
        "archivo": "fotos/lineas/bidones/prosperidad.jpg",
        "texto": "Esencia de Armonización Prosperidad · Repuesto Bidón 900 ml $66.999 · rinde 3 recargas 🌙"
      },
      {
        "archivo": "fotos/lineas/bidones/purificacion.jpg",
        "texto": "Esencia de Armonización Purificación · Repuesto Bidón 900 ml $66.999 · rinde 3 recargas 🌙"
      },
      {
        "archivo": "fotos/lineas/bidones/proteccion.jpg",
        "texto": "Esencia de Armonización Protección · Repuesto Bidón 900 ml $66.999 · rinde 3 recargas 🌙"
      },
      {
        "archivo": "fotos/lineas/bidones/rosa-bulgara.jpg",
        "texto": "Alma Botánica Rosa Búlgara · Bidón 20 lts $810.599 · 5 lts $232.199 🌿"
      },
      {
        "archivo": "fotos/lineas/bidones/jazmin-del-cabo.jpg",
        "texto": "Alma Botánica Jazmín del Cabo · Bidón 20 lts $810.599 · 5 lts $232.199 🌿"
      },
      {
        "archivo": "fotos/lineas/bidones/alerces.jpg",
        "texto": "Línea Premium Alerces · Bidón 20 lts $784.299 · 5 lts $224.299 🌍"
      },
      {
        "archivo": "fotos/lineas/bidones/serrana.jpg",
        "texto": "Línea Premium Serrana · Bidón 20 lts $784.299 · 5 lts $224.299 🌍"
      },
      {
        "archivo": "fotos/lineas/bidones/capullos-de-lino.jpg",
        "texto": "Capullos de Lino · Bidón 20 lts $572.299 · 5 lts $163.399 🌿"
      },
      {
        "archivo": "fotos/lineas/bidones/lavanda.jpg",
        "texto": "Lavanda · Bidón 20 lts $572.299 · 5 lts $163.399 🌿"
      },
      {
        "archivo": "fotos/lineas/bidones/te-verde-y-cedron.jpg",
        "texto": "Té Verde & Cedrón · Bidón 20 lts $572.299 · 5 lts $163.399 🌿"
      },
      {
        "archivo": "fotos/lineas/bidones/jengibre-limon-y-rosas.jpg",
        "texto": "Jengibre, Limón & Rosas · Bidón 20 lts $572.299 · 5 lts $163.399 🌿"
      },
      {
        "archivo": "fotos/lineas/bidones/coco-y-avellanas.jpg",
        "texto": "Coco & Avellanas · Bidón 20 lts $572.299 · 5 lts $163.399 🌿"
      },
      {
        "archivo": "fotos/lineas/bidones/frescura-matinal.jpg",
        "texto": "Agua para Ropa Frescura Matinal · Bidón 20 lts $633.599 👕"
      },
      {
        "archivo": "fotos/lineas/bidones/caricias-de-algodon.jpg",
        "texto": "Agua para Ropa Caricias de Algodón · Bidón 20 lts $633.599 · 5 lts $179.699 👕"
      },
      {
        "archivo": "fotos/lineas/bidones/toque-de-sol.jpg",
        "texto": "Agua para Ropa Toque de Sol · Bidón 20 lts $633.599 · 5 lts $179.699 👕"
      },
      {
        "archivo": "fotos/lineas/bidones/hamsa.jpg",
        "texto": "Hamsa y Hamsa Flowers · Bidón 5 lts $232.199 🧡"
      },
      {
        "archivo": "fotos/lineas/bidones/limpiadores.jpg",
        "texto": "Limpiador Multiuso 5 lts $146.999 · Limpiador para Vidrios, Alfombras y Tapizados 5 lts $118.499 · rinden 50 litros 🏠"
      },
      {
        "archivo": "fotos/lineas/bidones/lavavajillas.jpg",
        "texto": "Líquido Lavavajillas Menta o Limón · Bidón 5 lts $146.699 🍋"
      },
      {
        "archivo": "fotos/lineas/bidones/automovil-y-ropa.jpg",
        "texto": "Limpiador para Automóvil 5 lts $148.899 · Líquido para Lavado de Ropa 5 lts $186.499 🚗"
      }
    ]
  },
  {
    "nombre": "Body Splash",
    "fotos": [
      {
        "archivo": "fotos/lineas/body-splash/loving-dream.jpg",
        "texto": "Body Splash Loving Dream · 150 ml $17.999 💗"
      },
      {
        "archivo": "fotos/lineas/body-splash/addicted-to-love.jpg",
        "texto": "Body Splash Addicted to Love · 150 ml $17.999 💗"
      },
      {
        "archivo": "fotos/lineas/body-splash/coconut-bliss.jpg",
        "texto": "Body Splash Coconut Bliss · 150 ml $17.999 💗"
      },
      {
        "archivo": "fotos/lineas/body-splash/best-celebration.jpg",
        "texto": "Body Splash Best Celebration · 150 ml $17.999 💗"
      },
      {
        "archivo": "fotos/lineas/body-splash/sparkling-star.jpg",
        "texto": "Body Splash Sparkling Star · 150 ml $17.999 💗"
      },
      {
        "archivo": "fotos/lineas/body-splash/blue-ocean.jpg",
        "texto": "Body Splash Blue Ocean · 150 ml $17.999 💗"
      },
      {
        "archivo": "fotos/lineas/body-splash/midnight-seduction.jpg",
        "texto": "Body Splash Midnight Seduction · 150 ml $17.999 💗"
      }
    ]
  },
  {
    "nombre": "Bebé",
    "fotos": [
      {
        "archivo": "fotos/lineas/bebe/agua-de-colonia.jpg",
        "texto": "Agua de Colonia Bebé · hipoalergénica · 115 ml $26.999 🍼",
        "alta": "2026-12-06"
      },
      {
        "archivo": "fotos/lineas/bebe/bano-liquido.jpg",
        "texto": "Baño Líquido Bebé de pies a cabeza · 190 g $25.899 🍼",
        "alta": "2026-12-06"
      },
      {
        "archivo": "fotos/lineas/bebe/aromatizante-textil.jpg",
        "texto": "Aromatizante Textil y de Ambientes Bebé · 190 ml $15.299 🍼",
        "alta": "2026-12-06"
      },
      {
        "archivo": "fotos/lineas/bebe/difusor.jpg",
        "texto": "Difusor de Aromas Bebé · 190 ml $36.299 🍼",
        "alta": "2026-12-06"
      },
      {
        "archivo": "fotos/lineas/bebe/piedras-aromaticas.jpg",
        "texto": "Piedras Aromáticas Bebé · perfuman cajones y placares · 65 g $17.299 🍼",
        "alta": "2026-12-06"
      },
      {
        "archivo": "fotos/lineas/bebe/aromatizante-infantil-oso.jpg",
        "texto": "Aromatizante Infantil Oso · 200 ml $14.499 promo 🧸",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/bebe/colonia-infantil-conejo.jpg",
        "texto": "Colonia Infantil Conejo · hipoalergénica · 100 ml $12.999 promo 🐰",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/bebe/difusor-infantil-jirafa.jpg",
        "texto": "Difusor Infantil Jirafa · 200 ml $36.999 promo 🦒",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/bebe/set-regalable.jpg",
        "texto": "Set Regalable Bebé · Agua de Colonia, Baño Líquido y Aromatizante Textil · el regalo ideal para Navidad · $58.999 promo 🎁",
        "alta": "2026-12-07"
      }
    ]
  },
  {
    "nombre": "Labiales Gloss 💋",
    "fotos": [
      {
        "archivo": "fotos/lineas/labiales/rose-petal.jpg",
        "texto": "Labial Líquido Gloss Rose Petal · $20.799 💋",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/labiales/rose-petal-2.jpg",
        "texto": "Labial Líquido Gloss Rose Petal · $20.799 💋",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/labiales/toffee-glow.jpg",
        "texto": "Labial Líquido Gloss Toffee Glow · $20.799 💋",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/labiales/toffee-glow-2.jpg",
        "texto": "Labial Líquido Gloss Toffee Glow · $20.799 💋",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/labiales/toasted-coffee.jpg",
        "texto": "Labial Líquido Gloss Toasted Coffee · $20.799 💋",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/labiales/toasted-coffee-2.jpg",
        "texto": "Labial Líquido Gloss Toasted Coffee · $20.799 💋",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/labiales/red-wine.jpg",
        "texto": "Labial Líquido Gloss Red Wine · $20.799 💋",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/labiales/apple-candy.jpg",
        "texto": "Labial Líquido Gloss Apple Candy · $16.599 promo 💋",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/labiales/apple-candy-2.jpg",
        "texto": "Labial Líquido Gloss Apple Candy · $16.599 promo 💋",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/labiales/pink-bomb.jpg",
        "texto": "Labial Líquido Gloss Pink Bomb · $16.599 promo 💋",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/labiales/pink-bomb-2.jpg",
        "texto": "Labial Líquido Gloss Pink Bomb · $16.599 promo 💋",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/labiales/soft-caramel.jpg",
        "texto": "Labial Líquido Gloss Soft Caramel · $16.599 promo 💋",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/labiales/soft-caramel-2.jpg",
        "texto": "Labial Líquido Gloss Soft Caramel · $16.599 promo 💋",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/labiales/sparkling-stars.jpg",
        "texto": "Labial Líquido Gloss Sparkling Stars · $16.599 promo 💋",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/labiales/sparkling-stars-2.jpg",
        "texto": "Labial Líquido Gloss Sparkling Stars · $16.599 promo 💋",
        "alta": "2026-12-08"
      }
    ]
  },
  {
    "nombre": "Esmaltes y Uñas 💅",
    "fotos": [
      {
        "archivo": "fotos/lineas/esmaltes/brownie.jpg",
        "texto": "Esmalte en Gel Brownie · alta cobertura y secado rápido · $14.499 💅",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/esmaltes/brownie-2.jpg",
        "texto": "Esmalte en Gel Brownie · alta cobertura y secado rápido · $14.499 💅",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/esmaltes/soft-olive.jpg",
        "texto": "Esmalte en Gel Soft Olive · alta cobertura y secado rápido · $14.499 💅",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/esmaltes/redvolution.jpg",
        "texto": "Esmalte en Gel Redvolution · alta cobertura y secado rápido · $14.499 💅",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/esmaltes/gray-storm.jpg",
        "texto": "Esmalte en Gel Gray Storm · alta cobertura y secado rápido · $14.499 💅",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/esmaltes/red-tomato.jpg",
        "texto": "Esmalte en Gel Red Tomato · alta cobertura y secado rápido · $11.599 promo 💅",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/esmaltes/passion-pink.jpg",
        "texto": "Esmalte en Gel Passion Pink · alta cobertura y secado rápido · $11.599 promo 💅",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/esmaltes/pink-silk.jpg",
        "texto": "Esmalte en Gel Pink Silk · alta cobertura y secado rápido · $11.599 promo 💅",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/esmaltes/buttercream.jpg",
        "texto": "Esmalte en Gel Buttercream · alta cobertura y secado rápido · $11.599 promo 💅",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/esmaltes/green-mood.jpg",
        "texto": "Esmalte en Gel Green Mood · alta cobertura y secado rápido · $11.599 promo 💅",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/esmaltes/light-blue.jpg",
        "texto": "Esmalte en Gel Light Blue · alta cobertura y secado rápido · $11.599 promo 💅",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/esmaltes/base-hidratante.jpg",
        "texto": "Base para Uñas Hidratante · magnesio, aloe vera y aceite de coco · hipoalergénica y vegana · 10 ml $14.299 💅",
        "alta": "2026-12-08"
      }
    ]
  },
  {
    "nombre": "Incorporaciones 🤝",
    "fotos": [
      {
        "archivo": "fotos/lineas/incorporaciones/kit-inicio-paso-1.jpg",
        "texto": "Kit Inicio Perfecto · Paso 1 «Conectar con la esencia» · recuperás $80.996 en productos · suma 4 puntos 🌿",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/incorporaciones/kit-inicio-paso-2.jpg",
        "texto": "Kit Inicio Perfecto · Paso 2 «Inspirar con tu mejor versión» · recuperás $71.998 en productos · suma 4 puntos 🌿",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/incorporaciones/kit-inicio-paso-3.jpg",
        "texto": "Kit Inicio Perfecto · Paso 3 «Crecer con la experiencia» · recuperás $53.998 en productos · suma 2 puntos 🌿",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/incorporaciones/kit-inicio-paso-4.jpg",
        "texto": "Kit Inicio Perfecto · Paso 4 «Expandir el ser Biogreen» · recuperás $30.998 en productos · suma 2 puntos 🌿",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/incorporaciones/kit-incorporacion.jpg",
        "texto": "Kit Incorporación «Crece Biogreen» · catálogo, plumín AMO, aromatizante Mango & Ananá 240 ml, tiras y bolsa · $19.999 · suma 1 punto 🤝",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/incorporaciones/muestrario-ambientales.jpg",
        "texto": "Emprendé con Biogreen · Muestrario Ambientales · $46.999 · suma 2,24 puntos 🌿",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/incorporaciones/muestrario-fragancias.jpg",
        "texto": "Emprendé con Biogreen · Muestrario Fragancias · $65.499 · suma 3,12 puntos 🌸",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/incorporaciones/kit-reposicion.jpg",
        "texto": "Kit Reposición · 1 catálogo + 1 plumín AMO · $5.599 📖",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/incorporaciones/whatsapp-image-2026-12-01-at-1-eovh.jpg",
        "texto": "",
        "alta": "2026-12-01"
      },
      {
        "archivo": "fotos/incorporaciones/buscarlos-al-cole.jpg",
        "texto": "Buscarlos al cole y que tu proyecto siga creciendo. Escribime y te cuento 🌱"
      },
      {
        "archivo": "fotos/incorporaciones/despues-de-ensenar.jpg",
        "texto": "Después de enseñar tanto, llegó tu momento de empezar algo nuevo. Me encantaría conversar con vos 🌿"
      },
      {
        "archivo": "fotos/incorporaciones/tu-forma-de-acompanar.jpg",
        "texto": "Tu forma de acompañar a otras puede ser tu camino. Si algo de esto te identifica, escribime 🌷"
      },
      {
        "archivo": "fotos/incorporaciones/te-jubilaste-del-aula.jpg",
        "texto": "Te jubilaste del aula, no de tus ganas de crear. Si algo de esto te identifica, escribime 🌿"
      },
      {
        "archivo": "fotos/incorporaciones/construi-lo-tuyo.jpg",
        "texto": "Construí lo tuyo sin perderte los momentos que importan. Escribime y te cuento 🌷"
      },
      {
        "archivo": "fotos/incorporaciones/ingreso-extra.jpg",
        "texto": "¿Te gustaría tener un ingreso extra sin descuidar tu casa ni tu familia? Sí, contame / Quiero saber más 🏡"
      },
      {
        "archivo": "fotos/incorporaciones/diciembre-mes-que-mas-se-regala.jpg",
        "texto": "Diciembre es el mes en que más se regala. Sumate ahora y aprovechalo. Escribime QUIERO 🎁"
      },
      {
        "archivo": "fotos/incorporaciones/nunca-es-tarde.jpg",
        "texto": "Nunca es tarde para empezar algo propio. Escribime y te cuento cómo 🌿"
      },
      {
        "archivo": "fotos/incorporaciones/se-vienen-las-fiestas.jpg",
        "texto": "Se vienen las fiestas: el momento ideal para empezar. Sumate ahora y llegá con stock 🎄"
      },
      {
        "archivo": "fotos/incorporaciones/fragancia-favorita-tu-negocio.jpg",
        "texto": "Tu fragancia favorita, ahora también puede ser tu negocio. Respondé este estado y te cuento ✨"
      },
      {
        "archivo": "fotos/lineas/incorporaciones/crea-ingresos-con-biogreen-tuz2.jpg",
        "texto": "Te jubilaste del aula, no de tus ganas de crear. Si algo de esto te identifica, escribime 🌿"
      },
      {
        "archivo": "fotos/incorporaciones/productos-que-cuidan-el-planeta.jpg",
        "texto": "Vendé productos que cuidan tu casa y el planeta. Escribime y te cuento 🌿"
      },
      {
        "archivo": "fotos/incorporaciones/estas-fiestas-regala-biogreen.jpg",
        "texto": "Estas fiestas, regalá Biogreen y armá tu propio emprendimiento. Escribime QUIERO 🎁"
      },
      {
        "archivo": "fotos/incorporaciones/emprende-desde-casa.jpg",
        "texto": "Emprendé desde casa, con tus tiempos y tus hijos cerca. Escribime QUIERO 🏡"
      },
      {
        "archivo": "fotos/incorporaciones/emprende-marca-que-hace-bien.jpg",
        "texto": "Emprendé con una marca que hace las cosas bien 🌿"
      },
      {
        "archivo": "fotos/incorporaciones/productos-que-se-regalan-solos.jpg",
        "texto": "Productos que se regalan solos. Vendelos vos 🎁"
      },
      {
        "archivo": "fotos/incorporaciones/recomenda-marca-verificable.jpg",
        "texto": "Recomendá una marca que podés verificar: Empresa B Certificada 🌿"
      },
      {
        "archivo": "fotos/incorporaciones/mas-facil-vender.jpg",
        "texto": "Es más fácil vender lo que vos misma usás 💚"
      },
      {
        "archivo": "fotos/lineas/incorporaciones/tu-experiencia-todavia-tiene-m-7hap.jpg",
        "texto": ""
      },
      {
        "archivo": "fotos/incorporaciones/casa-oliera-increible.jpg",
        "texto": "¿Y si tu casa oliera increíble y además te generara ingresos? 🌿"
      },
      {
        "archivo": "fotos/incorporaciones/lo-que-ya-amas-asarina.jpg",
        "texto": "Lo que ya amás en tu casa, también puede ser tu negocio. Usalos, recomendalos y vendelos 🌿"
      },
      {
        "archivo": "fotos/incorporaciones/consumo-consciente.jpg",
        "texto": "Tu consumo consciente, convertido en tu emprendimiento 🌿"
      },
      {
        "archivo": "fotos/lineas/incorporaciones/whatsapp-image-2026-12-01-at-1-b9j1.jpg",
        "texto": "",
        "alta": "2026-12-01"
      },
      {
        "archivo": "fotos/lineas/incorporaciones/whatsapp-image-2026-12-01-at-1-kkvt.jpg",
        "texto": "",
        "alta": "2026-12-01"
      }
    ]
  },
  {
    "nombre": "Promociones",
    "fotos": [
      {
        "archivo": "fotos/promos/arbol-de-higo.jpg",
        "texto": "Árbol de Higo: perfumina $15.699 y difusor $31.599 🌿"
      },
      {
        "archivo": "fotos/promos/arbol-de-higo-hornillo.jpg",
        "texto": "Árbol de Higo también para hornillo: $11.499 🌿"
      },
      {
        "archivo": "fotos/promos/lino.jpg",
        "texto": "Lino: textil $15.999, piedras $13.299 y difusor $39.299 🤍"
      },
      {
        "archivo": "fotos/promos/piedras-lino.jpg",
        "texto": "Piedras aromáticas Lino para cajones y placares: $13.299"
      },
      {
        "archivo": "fotos/promos/piedras-aromaticas.jpg",
        "texto": "Piedras aromáticas en todos sus aromas, desde $13.299"
      },
      {
        "archivo": "fotos/promos/piedras-toque-de-sol.jpg",
        "texto": "Piedras aromáticas Toque de Sol: $13.299 ☀️"
      },
      {
        "archivo": "fotos/promos/brumas-suenos.jpg",
        "texto": "Brumas Sueños para tu descanso, desde $9.899 🌙"
      },
      {
        "archivo": "fotos/promos/lavanda.jpg",
        "texto": "Emulsión corporal Lavanda 200 ml: $20.499 💜"
      },
      {
        "archivo": "fotos/promos/limon.jpg",
        "texto": "Aceite esencial puro de Limón: $15.699 🍋"
      },
      {
        "archivo": "fotos/promos/limon-y-naranja.jpg",
        "texto": "Aceites esenciales en promo: Limón $15.699 y Naranja $19.499 🍊"
      },
      {
        "archivo": "fotos/promos/enebro.jpg",
        "texto": "Aceite esencial Enebro $35.999 y ánfora $5.299 🌿"
      },
      {
        "archivo": "fotos/promos/hamsa-spices.jpg",
        "texto": "Hamsa Spices, calidez para tu hogar: $15.499"
      },
      {
        "archivo": "fotos/promos/toscana.jpg",
        "texto": "Toscana, un viaje irresistible: $14.899 🌿"
      },
      {
        "archivo": "fotos/promos/ambar-y-frutas.jpg",
        "texto": "Ámbar & Frutas para el auto: $7.699 🚗"
      },
      {
        "archivo": "fotos/promos/set-para-auto.jpg",
        "texto": "Set para auto, un regalo para disfrutar el camino: $32.499 🎁"
      },
      {
        "archivo": "fotos/promos/limpiador-electronicos.jpg",
        "texto": "Limpiador para electrónicos con paño: $10.399 ✨"
      }
    ]
  },
  {
    "nombre": "Green Week · Especial Navidad",
    "hasta": "2026-12-17T00:00",
    "fotos": [
      {
        "archivo": "fotos/greenweek/2026-12-05-navidad-banner.jpg",
        "texto": "Green Week Especial Navidad · 35% OFF en aromatizantes y difusores seleccionados · los aromatizantes no incluyen gatillo 🎄",
        "alta": "2026-12-05"
      },
      {
        "archivo": "fotos/greenweek/2026-12-05-navidad-video-clientas.mp4",
        "texto": "Para compartir en tu estado y con tus clientas: presenta la Green Week Especial Navidad con 35% OFF 🎄",
        "poster": "fotos/greenweek/2026-12-05-navidad-video-clientas.jpg",
        "para": "🛍️ Video para clientas",
        "alta": "2026-12-05"
      },
      {
        "archivo": "fotos/greenweek/2026-12-05-navidad-video-vendedoras.mp4",
        "texto": "Para tu equipo de vendedoras: les cuenta que arrancó la Green Week Especial Navidad 🎄",
        "poster": "fotos/greenweek/2026-12-05-navidad-video-vendedoras.jpg",
        "para": "💼 Video para vendedoras",
        "alta": "2026-12-05"
      },
      {
        "archivo": "fotos/greenweek/2026-12-05-navidad-ipanema.jpg",
        "texto": "Green Week Especial Navidad · Ipanema aromatizante de ambientes 330 ml · $13.899 (antes $21.299) · 35% OFF · no incluye gatillo 🌴",
        "alta": "2026-12-05"
      },
      {
        "archivo": "fotos/greenweek/2026-12-05-navidad-flor-de-cerezo.jpg",
        "texto": "Green Week Especial Navidad · Flor de Cerezo Ilusión, Alma Botánica · aromatizante 330 ml $14.599 (antes $22.399, no incluye gatillo) · difusor 250 ml $29.399 (antes $45.199) · 35% OFF 🌸",
        "alta": "2026-12-05"
      },
      {
        "archivo": "fotos/greenweek/2026-12-05-navidad-organza.jpg",
        "texto": "Green Week Especial Navidad · Organza, Armonía Textil · aromatizante textil 250 ml $11.999 (antes $18.399, no incluye gatillo) · difusor 250 ml $29.399 (antes $45.199) · 35% OFF 🛏️",
        "alta": "2026-12-05"
      },
      {
        "archivo": "fotos/greenweek/2026-12-05-navidad-hamsa-flowers.jpg",
        "texto": "Green Week Especial Navidad · Hamsa Flowers · aromatizante 330 ml $14.499 (antes $22.199, no incluye gatillo) · difusor 200 ml $27.299 (antes $41.999) · 35% OFF 🌹",
        "alta": "2026-12-05"
      },
      {
        "archivo": "fotos/greenweek/2026-12-05-navidad-30-anos.jpg",
        "texto": "Green Week Especial Navidad · Línea 30 años · aromatizante 330 ml $16.999 (antes $26.299, no incluye gatillo) · difusor 120 ml $29.599 (antes $45.399) · 35% OFF ✨",
        "alta": "2026-12-05"
      },
      {
        "archivo": "fotos/greenweek/2026-12-05-navidad-mango-anana.jpg",
        "texto": "Green Week Especial Navidad · Mango & Ananá · difusor 100 ml $23.199 (antes $35.599) · aromatizante 240 ml $9.399 (antes $14.399) · aromatizante 500 ml $15.799 (antes $24.199) · no incluyen gatillo · 35% OFF 🍍",
        "alta": "2026-12-05"
      },
      {
        "archivo": "fotos/greenweek/2026-12-05-navidad-costos-aromatizantes.jpg",
        "texto": "Green Week Especial Navidad · Costos de aromatizantes: códigos, puntos y precio por nivel (DBRO, DPLA, LIP) · los aromatizantes no incluyen gatillo",
        "alta": "2026-12-05"
      },
      {
        "archivo": "fotos/greenweek/2026-12-05-navidad-costos-difusores.jpg",
        "texto": "Green Week Especial Navidad · Costos de difusores: códigos, puntos y precio por nivel (DBRO, DPLA, LIP)",
        "alta": "2026-12-05"
      },
      {
        "archivo": "fotos/lineas/green-week-especial-navidad/un-pedacito-de-brasil-en-casa-96t0.jpg",
        "texto": "",
        "alta": "2026-12-11"
      },
      {
        "archivo": "fotos/lineas/green-week-especial-navidad/hamsa-flowers-en-un-rincon-flo-d9t4.jpg",
        "texto": "",
        "alta": "2026-12-11"
      },
      {
        "archivo": "fotos/lineas/green-week-especial-navidad/organza-en-dormitorio-intimo-c-1c9i.jpg",
        "texto": "",
        "alta": "2026-12-11"
      },
      {
        "archivo": "fotos/lineas/green-week-especial-navidad/mango-y-anana-entre-hojas-trop-wx8z.jpg",
        "texto": "",
        "alta": "2026-12-11"
      },
      {
        "archivo": "fotos/lineas/green-week-especial-navidad/edicion-30-anos-navidad-elegan-72pi.jpg",
        "texto": "",
        "alta": "2026-12-11"
      },
      {
        "archivo": "fotos/lineas/green-week-especial-navidad/oferta-green-week-pedi-el-tuyo-i5ua.jpg",
        "texto": "",
        "alta": "2026-12-11"
      },
      {
        "archivo": "fotos/lineas/green-week-especial-navidad/oferta-green-week-pedi-el-tuyo-4v5k.jpg",
        "texto": "",
        "alta": "2026-12-11"
      }
    ]
  },
  {
    "nombre": "Green Week · Esenciales 240 ml",
    "hasta": "2026-12-30T00:00",
    "fotos": [
      {
        "archivo": "fotos/lineas/green-week-esenciales/2026-12-24-green-week-esenciales-240.jpg",
        "texto": "Green Week Esenciales 240 ml 🧡 35% OFF · $9.399 c/u (antes $14.399) · Capullos de Lino, Jengibre Limón & Rosas, Papaya & Frambuesa, Lima & Menta, Coco & Avellanas, Cedro & Jazmín y Verbena & Petitgrain · No incluyen gatillos",
        "alta": "2026-12-24"
      },
      {
        "archivo": "fotos/lineas/green-week-esenciales/2026-12-24-coco-avellanas.jpg",
        "texto": "Green Week · Aromatizante de Ambientes Coco & Avellanas · dulce, fresco y gourmand 🥥 · 240 ml · $9.399 (antes $14.399) · 35% OFF · No incluye gatillo",
        "alta": "2026-12-24"
      },
      {
        "archivo": "fotos/lineas/green-week-esenciales/2026-12-24-papaya-frambuesa.jpg",
        "texto": "Green Week · Aromatizante de Ambientes Papaya & Frambuesa · frutal, dulce y fresco 🍓 · 240 ml · $9.399 (antes $14.399) · 35% OFF · No incluye gatillo",
        "alta": "2026-12-24"
      },
      {
        "archivo": "fotos/lineas/green-week-esenciales/2026-12-24-lima-menta.jpg",
        "texto": "Green Week · Aromatizante de Ambientes Lima & Menta · brinda energía 🍋 · 240 ml · $9.399 (antes $14.399) · 35% OFF · No incluye gatillo",
        "alta": "2026-12-24"
      },
      {
        "archivo": "fotos/lineas/green-week-esenciales/2026-12-24-cedro-jazmin.jpg",
        "texto": "Green Week · Aromatizante de Ambientes Cedro & Jazmín · floral amaderado, calidez y elegancia 🤍 · 240 ml · $9.399 (antes $14.399) · 35% OFF · No incluye gatillo",
        "alta": "2026-12-24"
      },
      {
        "archivo": "fotos/lineas/green-week-esenciales/2026-12-24-verbena-petitgrain.jpg",
        "texto": "Green Week · Aromatizante de Ambientes Verbena & Petitgrain · cítrico, verde y fresco 🌿 · 240 ml · $9.399 (antes $14.399) · 35% OFF · No incluye gatillo",
        "alta": "2026-12-24"
      },
      {
        "archivo": "fotos/lineas/green-week-esenciales/2026-12-24-jengibre-limon-rosas.jpg",
        "texto": "Green Week · Aromatizante de Ambientes Jengibre, Limón & Rosas · cítrico y chispeante 🍋 · 240 ml · $9.399 (antes $14.399) · 35% OFF · No incluye gatillo",
        "alta": "2026-12-24"
      },
      {
        "archivo": "fotos/lineas/green-week-esenciales/2026-12-24-capullos-de-lino.jpg",
        "texto": "Green Week · Aromatizante de Ambientes Capullos de Lino · olorcito a limpio 💜 · 240 ml · $9.399 (antes $14.399) · 35% OFF · No incluye gatillo",
        "alta": "2026-12-24"
      },
      {
        "archivo": "fotos/lineas/green-week-esenciales/2026-12-24-los-7-aromas.jpg",
        "texto": "Green Week Línea Esenciales 🧡 Los 7 aromas de 240 ml a $9.399 c/u (antes $14.399) · 35% OFF · No incluyen gatillos. ¡Pedime el tuyo!",
        "alta": "2026-12-24"
      }
    ]
  },
  {
    "nombre": "Green Week · Glicinas & Violetas",
    "hasta": "2026-12-23T00:00",
    "fotos": [
      {
        "archivo": "fotos/lineas/green-week-glicinas-violetas/2026-12-17-green-week-oficial.jpg",
        "texto": "Green Week Glicinas & Violetas 💜 35% OFF en aromatizantes de ambientes, difusor de aromas y recarga · Válido: consultá con tu patrocinante",
        "alta": "2026-12-17"
      },
      {
        "archivo": "fotos/lineas/green-week-glicinas-violetas/2026-12-17-green-week-3-productos-v2.jpg",
        "texto": "Green Week Glicinas & Violetas · 35% OFF · Aromatizante 240 ml $9.399 · Recarga difusor 100 ml $15.799 · Difusor 100 ml $23.199 💜 · Válido: consultá con tu patrocinante",
        "alta": "2026-12-17"
      },
      {
        "archivo": "fotos/lineas/green-week-glicinas-violetas/2026-12-17-aromatizante-glicinas-240-v2.jpg",
        "texto": "Green Week · Aromatizante de Ambientes Glicinas & Violetas 240 ml · $9.399 (antes $14.399) · 35% OFF 💜 · Válido: consultá con tu patrocinante",
        "alta": "2026-12-17"
      },
      {
        "archivo": "fotos/lineas/green-week-glicinas-violetas/2026-12-17-recarga-difusor-glicinas-100-v2.jpg",
        "texto": "Green Week · Recarga Difusor Glicinas & Violetas 100 ml · $15.799 (antes $24.199) · 35% OFF 💜 · Válido: consultá con tu patrocinante",
        "alta": "2026-12-17"
      },
      {
        "archivo": "fotos/lineas/green-week-glicinas-violetas/2026-12-17-difusor-glicinas-100-v2.jpg",
        "texto": "Green Week · Difusor de Aromas Glicinas & Violetas 100 ml · $23.199 (antes $35.599) · 35% OFF 💜 · Válido: consultá con tu patrocinante",
        "alta": "2026-12-17"
      },
      {
        "archivo": "fotos/lineas/green-week-glicinas-violetas/2026-12-17-green-week-costos-v2.jpg",
        "texto": "Green Week Glicinas & Violetas · Costos por categoría, códigos y puntos (para tu equipo) · Válido: consultá con tu patrocinante",
        "para": "👩‍💼 Para tu equipo",
        "alta": "2026-12-17"
      }
    ]
  },
  {
    "nombre": "Regalos de Navidad 🎄",
    "hasta": "2026-12-26T00:00",
    "fotos": [
      {
        "archivo": "fotos/lineas/regalos-navidad/arbol-regalos-biogreen-v2.jpg",
        "texto": "Esta Navidad, regalá Biogreen 🎄 Regalos con aroma para todos los gustos. ¡Pedime el tuyo! 🎁",
        "alta": "2026-12-17"
      },
      {
        "archivo": "fotos/lineas/regalos-navidad/difusor-ultrasonico.jpg",
        "texto": "Regalo de Navidad · Difusor Ultrasónico + 2 aromatizantes para hornillo (Equilibrio y Energía) · $88.999 promo 🎄",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/regalos-navidad/auto-hornillo-sandalo.jpg",
        "texto": "Regalo de Navidad · Aromatizante para auto + hornillo Sándalo · $32.499 promo 🎄",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/regalos-navidad/auto-hornillo-rosa-bulgara.jpg",
        "texto": "Regalo de Navidad · Aromatizante para auto + hornillo Rosa Búlgara · $32.499 promo 🎄",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/brumas/estuche-suenos.jpg",
        "texto": "Estuche Sueños · 4 brumas para almohada (Amor, Alegría, Calma y Abundancia) · $39.599 promo 🎁",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/bebe/set-regalable.jpg",
        "texto": "Set Regalable Bebé · Agua de Colonia, Baño Líquido y Aromatizante Textil · el regalo ideal para Navidad · $58.999 promo 🎁",
        "alta": "2026-12-07"
      },
      {
        "archivo": "fotos/lineas/regalos-navidad/kit-purificacion.jpg",
        "texto": "Regalo de Navidad · Kit Purificación · Esencia de Armonización 300 ml + Difusor 150 ml · $61.999 promo 🎄",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/regalos-navidad/kit-equilibrio.jpg",
        "texto": "Regalo de Navidad · Kit Equilibrio · Esencia de Armonización 300 ml + Difusor 150 ml · $61.999 promo 🎄",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/regalos-navidad/kit-union.jpg",
        "texto": "Regalo de Navidad · Kit Unión · Esencia de Armonización 300 ml + Difusor 150 ml · $61.999 promo 🎄",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/regalos-navidad/kit-proteccion.jpg",
        "texto": "Regalo de Navidad · Kit Protección · Esencia de Armonización 300 ml + Difusor 150 ml · $61.999 promo 🎄",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/regalos-navidad/kit-energia.jpg",
        "texto": "Regalo de Navidad · Kit Energía · Esencia de Armonización 300 ml + Difusor 150 ml · $61.999 promo 🎄",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/regalos-navidad/kit-prosperidad.jpg",
        "texto": "Regalo de Navidad · Kit Prosperidad · Esencia de Armonización 300 ml + Difusor 150 ml · $61.999 promo 🎄",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/regalos-navidad/difusor-infantil.jpg",
        "texto": "Regalo de Navidad · Kit Difusor Ultrasónico Infantil + Aromatizante para Hornillo Infantil · $81.499 promo 🐧🎄",
        "alta": "2026-12-08"
      },
      {
        "archivo": "fotos/lineas/regalos-navidad/regalable-premium.jpg",
        "texto": "Regalo de Navidad · Regalable Premium «Un viaje aromático» · 4 aromatizantes x 60 ml · $22.999 promo 🎄",
        "alta": "2026-12-08"
      }
    ]
  },
  {
    "nombre": "Green Week - Body Splash",
    "hasta": "2026-12-17T00:00",
    "fotos": [
      {
        "archivo": "fotos/lineas/green-week-body-splash/2026-12-11-green-week-body-splash-video-v3.mp4",
        "texto": "Green Week Body Splash · 7 aromas de 150 ml · 40% OFF: $12.399 (antes $20.699) · por tiempo limitado, consultá con tu proveedor 🌿",
        "poster": "fotos/lineas/green-week-body-splash/2026-12-11-green-week-body-splash-video-v3.jpg",
        "para": "🛍️ Video para clientas",
        "alta": "2026-12-11"
      },
      {
        "archivo": "fotos/lineas/green-week-body-splash/loving-dream-peonias-rosa-blan-pvwh.jpg",
        "texto": ""
      },
      {
        "archivo": "fotos/lineas/green-week-body-splash/biogreen-notas-para-celebrar-6-t5c3.jpg",
        "texto": ""
      },
      {
        "archivo": "fotos/lineas/green-week-body-splash/biogreen-midnight-seduction-no-qpjx.jpg",
        "texto": ""
      },
      {
        "archivo": "fotos/lineas/green-week-body-splash/blue-ocean-citricos-notas-mari-c50e.jpg",
        "texto": ""
      },
      {
        "archivo": "fotos/lineas/green-week-body-splash/frescura-citrica-y-floral-de-v-6p1k.jpg",
        "texto": ""
      },
      {
        "archivo": "fotos/lineas/green-week-body-splash/green-week-fragancia-y-notas-3-6zel.jpg",
        "texto": ""
      },
      {
        "archivo": "fotos/lineas/green-week-body-splash/green-week-coco-vainilla-y-pra-g695.jpg",
        "texto": ""
      },
      {
        "archivo": "fotos/lineas/green-week-body-splash/green-week-body-splash-azul-7-ynn8.jpg",
        "texto": ""
      },
      {
        "archivo": "fotos/lineas/green-week-body-splash/midnight-seduction-verano-en-o-v7c9.jpg",
        "texto": ""
      },
      {
        "archivo": "fotos/lineas/green-week-body-splash/body-splash-en-oferta-de-veran-n3up.jpg",
        "texto": ""
      },
      {
        "archivo": "fotos/lineas/green-week-body-splash/campana-veraniega-de-body-spla-hv8b.jpg",
        "texto": ""
      },
      {
        "archivo": "fotos/lineas/green-week-body-splash/green-week-verano-con-body-spl-1nd3.jpg",
        "texto": ""
      },
      {
        "archivo": "fotos/lineas/green-week-body-splash/green-week-sparkling-star-en-o-xcix.jpg",
        "texto": ""
      },
      {
        "archivo": "fotos/lineas/green-week-body-splash/coconut-bliss-frescura-de-vera-4x0w.jpg",
        "texto": ""
      }
    ]
  },
  {
    "nombre": "Green Week Navidad EXTENDIDA",
    "hasta": "2026-12-17T00:00",
    "fotos": [
      {
        "archivo": "fotos/lineas/green-week-navidad-extendida/un-pedacito-de-brasil-en-casa-euk3.jpg",
        "texto": "",
        "alta": "2026-12-11"
      },
      {
        "archivo": "fotos/lineas/green-week-navidad-extendida/hamsa-flowers-en-un-rincon-flo-b1u3.jpg",
        "texto": "",
        "alta": "2026-12-11"
      },
      {
        "archivo": "fotos/lineas/green-week-navidad-extendida/organza-en-dormitorio-intimo-c-wq3c.jpg",
        "texto": "",
        "alta": "2026-12-11"
      },
      {
        "archivo": "fotos/lineas/green-week-navidad-extendida/mango-y-anana-entre-hojas-trop-prgv.jpg",
        "texto": "",
        "alta": "2026-12-11"
      },
      {
        "archivo": "fotos/lineas/green-week-navidad-extendida/edicion-30-anos-navidad-elegan-zoe6.jpg",
        "texto": "",
        "alta": "2026-12-11"
      },
      {
        "archivo": "fotos/lineas/green-week-navidad-extendida/oferta-green-week-pedi-el-tuyo-83yy.jpg",
        "texto": "",
        "alta": "2026-12-11"
      },
      {
        "archivo": "fotos/lineas/green-week-navidad-extendida/oferta-green-week-pedi-el-tuyo-k1ep.jpg",
        "texto": "",
        "alta": "2026-12-11"
      },
      {
        "archivo": "fotos/lineas/green-week-navidad-extendida/whatsapp-image-2026-12-04-at-1-v4k8.jpg",
        "texto": "",
        "alta": "2026-12-11"
      },
      {
        "archivo": "fotos/lineas/green-week-navidad-extendida/whatsapp-image-2026-12-04-at-1-vo56.jpg",
        "texto": "",
        "alta": "2026-12-11"
      },
      {
        "archivo": "fotos/lineas/green-week-navidad-extendida/whatsapp-image-2026-12-04-at-1-04em.jpg",
        "texto": "",
        "alta": "2026-12-11"
      },
      {
        "archivo": "fotos/lineas/green-week-navidad-extendida/whatsapp-image-2026-12-04-at-1-4538.jpg",
        "texto": "",
        "alta": "2026-12-11"
      },
      {
        "archivo": "fotos/lineas/green-week-navidad-extendida/whatsapp-image-2026-12-04-at-1-581b.jpg",
        "texto": "",
        "alta": "2026-12-11"
      },
      {
        "archivo": "fotos/lineas/green-week-navidad-extendida/whatsapp-image-2026-12-04-at-1-abfl.jpg",
        "texto": "",
        "alta": "2026-12-11"
      },
      {
        "archivo": "fotos/lineas/green-week-navidad-extendida/whatsapp-image-2026-12-04-at-1-qspz.jpg",
        "texto": "",
        "alta": "2026-12-11"
      },
      {
        "archivo": "fotos/lineas/green-week-navidad-extendida/whatsapp-image-2026-12-04-at-1-q4rk.jpg",
        "texto": "",
        "alta": "2026-12-11"
      },
      {
        "archivo": "fotos/lineas/green-week-navidad-extendida/whatsapp-image-2026-12-04-at-1-bnr5.jpg",
        "texto": "",
        "alta": "2026-12-11"
      }
    ]
  }
];
