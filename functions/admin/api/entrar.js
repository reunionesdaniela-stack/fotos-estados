/* POST {usuario, clave} → abre la sesión. Después de 5 intentos fallidos, esa usuaria espera 15 minutos. */
import {json, ficha, claveOk, galletaSesion, nombreUsuaria, hashClave, salNueva, huella} from "./_auth.js";
import {CORREOS} from "./_usuarias.js";


const MAX = 5, ESPERA = 15 * 60;

export async function onRequestPost({request, env}){
  let b; try{ b = await request.json(); }catch(e){ return json({error: "Pedido inválido."}, 400); }
  let u = nombreUsuaria(b.usuario);
  if(u.includes("@")){ const h = await huella(u); u = CORREOS[h] || await env.ADMIN_KV.get("e:" + h) || u; }
  const clave = typeof b.clave === "string" ? b.clave.slice(0, 200) : "";
  if(!u || !clave) return json({error: "Escribí tu usuario y tu contraseña."}, 400);
  const clFallas = "f:" + u.slice(0, 40), fallas = +(await env.ADMIN_KV.get(clFallas)) || 0;
  if(fallas >= MAX) return json({error: "Demasiados intentos. Esperá 15 minutos y probá de nuevo."}, 429);
  const f = await ficha(env, u);
  const ok = f ? await claveOk(f, clave) : (await hashClave(clave, salNueva()), false); // mismo tiempo exista o no
  if(!ok){
    await env.ADMIN_KV.put(clFallas, String(fallas + 1), {expirationTtl: ESPERA});
    return json({error: "Usuario o contraseña incorrectos." + (fallas + 1 >= MAX - 1 && fallas + 1 < MAX ? " Te queda 1 intento." : "")}, 401);
  }
  await env.ADMIN_KV.delete(clFallas);
  await env.ADMIN_KV.put("l:" + u, new Date().toISOString()); // último ingreso (lo ve la administradora principal)
  return json({ok: true, cambiarClave: f.provisoria, usuaria: u}, 200, {"set-cookie": await galletaSesion(env, f)});
}
