/* Publica lo que guardó una administradora: sube las fotos nuevas y reescribe semana.js, lineas.js,
   posteos.js, aviso.js y/o calendario.js en un solo commit de GitHub. Cloudflare Pages publica solo en ~1 minuto.
   Las fotos que se quitan de la lista no se borran del repositorio. */

import {json} from "./_auth.js";
import {gh as conectar} from "./_github.js";

const CAB_SEMANA = `/* Fotos de la semana. Para actualizar: cambiar el título y la lista de fotos.
   Cada foto: archivo (dentro de /fotos) y un texto corto que se muestra debajo.
   También se puede editar desde el panel de administradoras (/admin/). */
`;
const CAB_POSTEOS = `/* Posteos para redes. Para sumar uno: guardá la imagen (o el video .mp4) en fotos/posteos
   y agregá una línea en el lanzamiento del ciclo (grupos) o en la línea que corresponda.
   Cada posteo: archivo, formato ("feed", "historia" o "reel") y el texto para copiar
   (el copy con los hashtags). Las listas vacías muestran «Pronto».
   También se puede editar desde el panel de administradoras (/admin/). */
`;

const CAB_LINEAS = `/* Fotos de estados según línea. Cada línea tiene su lista de fotos:
   {archivo: "fotos/lineas/...jpg", texto: "Nombre del producto · $precio", alta: "AAAA-MM-DD"}
   alta (opcional) = día en que se sumó: la página la marca como NUEVA durante 7 días.
   Una línea puede llevar hasta: "AAAA-MM-DDTHH:MM" (opcional): después de esa fecha deja de mostrarse sola.
   También se puede editar desde el panel de administradoras (/admin/). */
`;

const CAB_AVISO = `/* Aviso destacado: aparece como ventana al abrir la página y como tarjeta llamativa arriba de todo en el inicio.
   cada: "semana" → la ventana sale una vez por semana en cada celular (si no, una vez por día).
   boton: {texto, ir: "#seccion", abrir: "id de la parte a desplegar"} → en lugar de COMPARTIR, lleva a esa sección.
   OFERTA: segunda tarjeta (verde) que lleva a la línea «linea»; ventana: true → además sale como ventana una vez por día.
   GUIA: tarjeta con «Ver guía» (abre el PDF) y «Compartir guía».
   ANUNCIO: mensaje corto arriba de todo (por ejemplo «El cierre es el jueves»).
   Cada uno se oculta solo después de «hasta» (vacía = sin fecha de fin). Para sacarlo: mostrar: false.
   También se puede editar desde el panel de administradoras (/admin/). */
`;
const CAB_CALENDARIO = `/* Calendario: reuniones, capacitaciones y fechas importantes. Los eventos que ya pasaron se ocultan solos.
   Cada evento: fecha (AAAA-MM-DD), hora (HH:MM, opcional), titulo, detalle, link (Zoom, Meet o más info),
   para (para quién es: "Todas", "Líderes" o "Directoras") e imagen (placa para compartir, opcional, en fotos/).
   También se puede editar desde el panel de administradoras (/admin/). */
`;

const NUEVA = /^fotos\/(semana|posteos|avisos|lineas\/[a-z0-9-]+)\/[a-z0-9-]+\.(jpg|png|mp4)$/;
const HASTA = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/;
const hasta = v => typeof v === "string" && HASTA.test(v) ? {hasta: v} : {};
const ARCHIVO = /^fotos\/[A-Za-z0-9_\/-]+\.(jpe?g|png|webp|mp4)$/i;
const FORMATOS = ["feed", "historia", "reel"];

class Invalido extends Error {}
const txt = (v, max = 2000) => { if(v == null) return ""; if(typeof v !== "string" || v.length > max) throw new Invalido("texto inválido"); return v; };
const lista = v => { if(!Array.isArray(v) || v.length > 200) throw new Invalido("lista inválida"); return v; };
const archivo = v => { if(typeof v !== "string" || !ARCHIVO.test(v) || v.includes("..")) throw new Invalido("archivo inválido: " + v); return v; };

function limpiarSemana(s){
  if(!s || typeof s !== "object") throw new Invalido("semana inválida");
  const desde = txt(s.desde, 10);
  if(desde && !/^\d{4}-\d{2}-\d{2}$/.test(desde)) throw new Invalido("fecha inválida");
  return {mostrar: s.mostrar !== false, titulo: txt(s.titulo, 120), texto: txt(s.texto, 600), desde, ...hasta(s.hasta),
    fotos: lista(s.fotos).map(f => ({archivo: archivo(f && f.archivo), texto: txt(f.texto, 500), ...(f.poster ? {poster: archivo(f.poster)} : {})}))};
}

// fecha de hoy en Argentina (AAAA-MM-DD), para marcar las fotos nuevas
const hoyAR = () => new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10);

// subidas = rutas de las fotos que llegan en este guardado: esas se marcan con la fecha de hoy («alta»),
// así la página les muestra el cartel NUEVA durante unos días
function limpiarLineas(v, subidas = new Set()){
  const hoy = hoyAR();
  return lista(v).map(l => ({nombre: txt(l && l.nombre, 120),
    // «hasta» (opcional): la línea deja de mostrarse sola después de esa fecha
    ...hasta(l && l.hasta),
    fotos: lista(l.fotos).map(f => {
      const o = {archivo: archivo(f && f.archivo), texto: txt(f.texto, 500)};
      if(f.poster) o.poster = archivo(f.poster);   // portada de un video
      if(f.para) o.para = txt(f.para, 80);         // etiqueta «para quién» (ej. clientas / vendedoras)
      if(subidas.has(o.archivo)) o.alta = hoy;
      else if(typeof f.alta === "string" && /^\d{4}-\d{2}-\d{2}$/.test(f.alta)) o.alta = f.alta;
      return o;
    })}));
}

function limpiarPosteo(p){
  if(!p || !FORMATOS.includes(p.formato)) throw new Invalido("formato inválido");
  const o = {archivo: archivo(p.archivo), formato: p.formato}, t = txt(p.texto, 3000);
  if(t) o.texto = t;
  return o;
}

function limpiarPosteos(p){
  if(!p || !p.ciclo || !Array.isArray(p.ciclo.grupos) || !Array.isArray(p.lineas)) throw new Invalido("posteos inválidos");
  return {
    ciclo: {titulo: txt(p.ciclo.titulo, 120), vigencia: txt(p.ciclo.vigencia, 200),
      grupos: lista(p.ciclo.grupos).map(g => ({nombre: txt(g && g.nombre, 120), ...hasta(g && g.hasta), posteos: lista(g.posteos).map(limpiarPosteo)}))},
    lineas: lista(p.lineas).map(l => ({nombre: txt(l && l.nombre, 120), posteos: lista(l.posteos).map(limpiarPosteo)}))
  };
}

// carteles de la página (aviso.js): solo los campos conocidos, el resto se descarta
const obj = v => v && typeof v === "object" && !Array.isArray(v);
const base = a => ({mostrar: a.mostrar !== false, etiqueta: txt(a.etiqueta, 60), titulo: txt(a.titulo, 120), texto: txt(a.texto, 400)});
const imagen = v => v ? {imagen: archivo(v)} : {};
function limpiarAvisos(a){
  if(!obj(a)) throw new Invalido("carteles inválidos");
  const r = {};
  if(obj(a.aviso)){
    const x = a.aviso, b = obj(x.boton) ? x.boton : null;
    if(b && (!/^#[a-z0-9-]*$/.test(b.ir || "") || !/^[a-z0-9-]*$/.test(b.abrir || ""))) throw new Invalido("botón inválido");
    r.aviso = {...base(x), ...imagen(x.imagen), cada: x.cada === "semana" ? "semana" : "dia",
      ...(b ? {boton: {texto: txt(b.texto, 40), ir: b.ir || "", ...(b.abrir ? {abrir: b.abrir} : {})}} : {}), ...hasta(x.hasta)};
  }
  if(obj(a.oferta)){
    const x = a.oferta;
    r.oferta = {...base(x), ...imagen(x.imagen), boton: txt(x.boton, 40), linea: txt(x.linea, 120), ventana: !!x.ventana, ...hasta(x.hasta)};
  }
  if(obj(a.guia)){
    const x = a.guia, ruta = /^guias\/[a-z0-9._-]+\.(pdf|jpe?g|png)$/i;
    if(!ruta.test(x.pdf || "") || (x.tapa && !ruta.test(x.tapa))) throw new Invalido("guía inválida");
    r.guia = {...base(x), pdf: x.pdf, nombre: txt(x.nombre, 120), ...(x.tapa ? {tapa: x.tapa} : {}), ...hasta(x.hasta)};
  }
  if(obj(a.anuncio)) r.anuncio = {mostrar: a.anuncio.mostrar !== false && !!txt(a.anuncio.texto, 200).trim(), texto: txt(a.anuncio.texto, 200), ...hasta(a.anuncio.hasta)};
  return r;
}
const escribirAvisos = a => CAB_AVISO + [["AVISO", a.aviso], ["OFERTA", a.oferta], ["GUIA", a.guia], ["ANUNCIO", a.anuncio]]
  .filter(([, v]) => v).map(([n, v]) => `window.${n} = ${JSON.stringify(v, null, 2)};\n`).join("\n");

function limpiarCalendario(c){
  return lista(c).map(e => {
    if(!obj(e) || !/^\d{4}-\d{2}-\d{2}$/.test(e.fecha || "")) throw new Invalido("evento sin fecha");
    if(e.hora && !/^\d{2}:\d{2}$/.test(e.hora)) throw new Invalido("hora inválida");
    if(e.link && !/^https:\/\/[^\s"<>]+$/.test(e.link)) throw new Invalido("el link tiene que empezar con https://");
    const o = {fecha: e.fecha, titulo: txt(e.titulo, 140)};
    if(e.hora) o.hora = e.hora;
    if(e.detalle) o.detalle = txt(e.detalle, 600);
    if(e.link) o.link = txt(e.link, 500);
    o.para = ["Todas", "Líderes", "Directoras"].includes(e.para) ? e.para : "Todas";
    if(typeof e.imagen === "string" && ARCHIVO.test(e.imagen)) o.imagen = e.imagen;
    return o;
  }).sort((a, b) => (a.fecha + (a.hora || "")).localeCompare(b.fecha + (b.hora || "")));
}

export async function onRequestPost({request, env, data}){
  let cuerpo, cambios = [];
  try{
    cuerpo = await request.json();
    for(const a of lista(cuerpo.archivos || [])){
      if(!a || typeof a.ruta !== "string" || !NUEVA.test(a.ruta) || typeof a.base64 !== "string" || !a.base64) throw new Invalido("foto nueva inválida");
      cambios.push({path: a.ruta, base64: a.base64});
    }
    if(cuerpo.semana) cambios.push({path: "semana.js", content: CAB_SEMANA + "window.SEMANA = " + JSON.stringify(limpiarSemana(cuerpo.semana), null, 2) + ";\n"});
    if(cuerpo.lineas) cambios.push({path: "lineas.js", content: CAB_LINEAS + "window.LINEAS = " + JSON.stringify(limpiarLineas(cuerpo.lineas, new Set(cambios.filter(c => c.base64).map(c => c.path))), null, 2) + ";\n"});
    if(cuerpo.avisos) cambios.push({path: "aviso.js", content: escribirAvisos(limpiarAvisos(cuerpo.avisos))});
    if(cuerpo.calendario) cambios.push({path: "calendario.js", content: CAB_CALENDARIO + "window.CALENDARIO = " + JSON.stringify(limpiarCalendario(cuerpo.calendario), null, 2) + ";\n"});
    if(cuerpo.posteos) cambios.push({path: "posteos.js", content: CAB_POSTEOS + "window.POSTEOS = " + JSON.stringify(limpiarPosteos(cuerpo.posteos), null, 2) + ";\n"});
  }catch(e){
    return json({error: "Los datos no son válidos: " + (e instanceof Invalido ? e.message : "no se pudieron leer")}, 400);
  }
  if(!cambios.length) return json({error: "No hay nada para publicar."}, 400);

  const gh = conectar(env);
  const resumen = typeof cuerpo.resumen === "string" ? cuerpo.resumen.replace(/[\r\n]+/g, " ").slice(0, 200).trim() : "";

  try{
    // las fotos se suben una vez; si el commit choca con otro cambio simultáneo, se reintenta solo el commit
    const blobs = [];
    for(const c of cambios)
      blobs.push(c.base64 ? {path: c.path, mode: "100644", type: "blob", sha: (await gh("git/blobs", "POST", {content: c.base64, encoding: "base64"})).sha}
                          : {path: c.path, mode: "100644", type: "blob", content: c.content});
    for(let intento = 0; ; intento++){
      const ref = await gh("git/ref/heads/main"), padre = await gh("git/commits/" + ref.object.sha);
      const arbol = await gh("git/trees", "POST", {base_tree: padre.tree.sha, tree: blobs});
      const nuevo = await gh("git/commits", "POST", {message: `Panel · ${data.usuaria}: ${resumen || "Cambios"}`, tree: arbol.sha, parents: [ref.object.sha],
        author: {name: "Panel · " + data.usuaria, email: "panel-biogreen@users.noreply.github.com", date: new Date().toISOString()}});
      try{ await gh("git/refs/heads/main", "PATCH", {sha: nuevo.sha}); return json({ok: true, commit: nuevo.sha}); }
      catch(e){ if(e.status !== 422 || intento >= 1) throw e; }
    }
  }catch(e){
    return json({error: "No se pudo publicar (" + e.message + "). Probá de nuevo en un rato."}, 502);
  }
}
