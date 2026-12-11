/* Administradoras del panel. Solo para la administradora principal.
   GET  → la lista: usuario, si ya eligió su contraseña y su último ingreso.
   POST {accion: "sumar", usuario, email?} → la suma y devuelve UNA vez su contraseña provisoria.
   POST {accion: "resetear", usuario}     → contraseña provisoria nueva (la anterior y sus sesiones dejan de servir).
   POST {accion: "quitar", usuario}       → ya no puede entrar. */
import {json, registro, ficha, hashClave, salNueva, claveProvisoria, huella, nombreUsuaria} from "./_auth.js";
import {USUARIAS} from "./_usuarias.js";

async function nombres(env){
  const kv = (await env.ADMIN_KV.list({prefix: "p:"})).keys.map(k => k.name.slice(2));
  return [...new Set([...Object.keys(USUARIAS), ...kv])].sort();
}

export async function onRequestGet({env, data}){
  if(!data.principal) return json({error: "Solo la administradora principal puede ver esto."}, 403);
  const lista = [];
  for(const u of await nombres(env)){
    const f = await ficha(env, u); if(!f) continue;
    lista.push({usuario: u, principal: f.principal, activa: !f.provisoria, ultimo: await env.ADMIN_KV.get("l:" + u)});
  }
  return json({usuarias: lista});
}

async function provisoriaNueva(env, u, extra = {}){
  const repo = USUARIAS[u], kvp = await env.ADMIN_KV.get("p:" + u, "json"), kvu = await env.ADMIN_KV.get("u:" + u, "json");
  const v = Math.max(repo ? repo.v : 0, kvp ? kvp.v : 0, kvu ? kvu.v : 0) + 1;
  const clave = claveProvisoria(), sal = salNueva();
  await env.ADMIN_KV.put("p:" + u, JSON.stringify({v, sal, hash: await hashClave(clave, sal), alta: new Date().toISOString(), ...(kvp && kvp.email ? {email: kvp.email} : {}), ...extra}));
  await env.ADMIN_KV.delete("x:" + u);
  await env.ADMIN_KV.delete("f:" + u);
  return clave;
}

export async function onRequestPost({request, env, data}){
  if(!data.principal) return json({error: "Solo la administradora principal puede hacer esto."}, 403);
  let b; try{ b = await request.json(); }catch(e){ return json({error: "Pedido inválido."}, 400); }
  const u = nombreUsuaria(b.usuario);
  if(!/^[a-z0-9]{2,20}$/.test(u)) return json({error: "El usuario tiene que ser una sola palabra, sin espacios ni símbolos (por ejemplo: maria)."}, 400);
  const existe = !!(await registro(env, u));

  if(b.accion === "sumar"){
    if(existe) return json({error: `Ya existe la usuaria «${u}».`}, 400);
    const extra = {};
    const email = String(b.email || "").trim().toLowerCase();
    if(email){
      if(!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(email)) return json({error: "El email no parece válido."}, 400);
      extra.email = await huella(email);
      await env.ADMIN_KV.put("e:" + extra.email, u);
    }
    return json({ok: true, usuario: u, clave: await provisoriaNueva(env, u, extra)});
  }
  if(!existe) return json({error: `No existe la usuaria «${u}».`}, 404);
  if(u === data.usuaria) return json({error: "Esto no se puede hacer con tu propia cuenta. Para cambiar tu contraseña usá «Cambiar mi contraseña»."}, 400);
  if((await registro(env, u)).principal) return json({error: "No se puede cambiar a la administradora principal desde el panel."}, 400);

  if(b.accion === "resetear") return json({ok: true, usuario: u, clave: await provisoriaNueva(env, u)});
  if(b.accion === "quitar"){
    await env.ADMIN_KV.put("x:" + u, new Date().toISOString());
    const kvp = await env.ADMIN_KV.get("p:" + u, "json");
    if(kvp && kvp.email) await env.ADMIN_KV.delete("e:" + kvp.email);
    return json({ok: true});
  }
  return json({error: "Acción desconocida."}, 400);
}
