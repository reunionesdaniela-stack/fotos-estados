/* Candado del panel de administradoras: usuario y contraseña (ver _auth.js).
   Variables en Cloudflare Pages: GITHUB_TOKEN (secreta) y la base KV «ADMIN_KV». */
import {json, sesion} from "./_auth.js";

const LIBRES = ["/admin/api/entrar", "/admin/api/salir"];

export async function onRequest({request, env, next, data}){
  if(!env.GITHUB_TOKEN || !env.ADMIN_KV)
    return json({error: "El panel todavía no está activado. Falta configurar el ingreso en Cloudflare."}, 503);
  if(LIBRES.includes(new URL(request.url).pathname)) return next();
  const f = await sesion(request, env);
  if(!f) return json({error: "Entrá con tu usuario y contraseña.", entrar: true}, 401);
  data.usuaria = f.u;
  data.email = f.u; // para el registro de cambios en GitHub
  if(f.provisoria && new URL(request.url).pathname !== "/admin/api/clave")
    return json({error: "Elegí tu contraseña para seguir.", cambiarClave: true, usuaria: f.u}, 403);
  return next();
}
