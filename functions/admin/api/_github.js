/* Ayudas para hablar con GitHub (el repositorio de la página). */
export const REPO = env => env.GITHUB_REPO || "reunionesdaniela-stack/fotos-estados";
export function gh(env){
  return async (ruta, metodo = "GET", body, aceptar = "application/vnd.github+json") => {
    const r = await fetch(`https://api.github.com/repos/${REPO(env)}/${ruta}`, {method: metodo, body: body && JSON.stringify(body), headers: {
      "authorization": "Bearer " + env.GITHUB_TOKEN, "accept": aceptar, "user-agent": "biogreen-admin", "content-type": "application/json"}});
    if(!r.ok){ const e = new Error(`GitHub ${metodo} ${ruta.split("?")[0].split("/").slice(0, 2).join("/")}: ${r.status}`); e.status = r.status; throw e; }
    return aceptar.includes("raw") ? r.text() : r.json();
  };
}
// los archivos de datos que maneja el panel (los únicos que «Deshacer» vuelve atrás)
export const DATOS = ["semana.js", "lineas.js", "posteos.js", "aviso.js", "calendario.js"];
export const NOMBRES = {"semana.js": "Fotos de la semana", "lineas.js": "Placas por línea", "posteos.js": "Posteos", "aviso.js": "Carteles y avisos", "calendario.js": "Calendario"};
