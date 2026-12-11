/* Usuario y contraseña del panel de administradoras.
   - Las usuarias están en _usuarias.js con una contraseña PROVISORIA (solo el «hash», nunca la contraseña).
     En el primer ingreso cada una elige su contraseña, que se guarda en Cloudflare KV (variable ADMIN_KV), no en GitHub.
   - La administradora principal (principal: true en _usuarias.js) puede sumar, resetear y sacar usuarias desde el panel
     (se guarda en KV: «p:» provisoria nueva, «x:» dada de baja, «e:» huella del email). También se puede a mano en _usuarias.js.
   - La sesión es una galleta firmada (dura 30 días). Cambiar la contraseña cierra las otras sesiones. */
import {USUARIAS} from "./_usuarias.js";

export const json = (obj, status = 200, extra = {}) => new Response(JSON.stringify(obj), {status, headers: {"content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extra}});

const enc = new TextEncoder();
const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf)));
const b64u = buf => b64(buf).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const desdeB64u = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(s.length / 4) * 4, "=")), c => c.charCodeAt(0));
const igual = (a, b) => { if(a.length !== b.length) return false; let d = 0; for(let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };

export const ITER = 100000;
export async function hashClave(clave, salB64, iter = ITER){
  const base = await crypto.subtle.importKey("raw", enc.encode(clave), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({name: "PBKDF2", hash: "SHA-256", salt: Uint8Array.from(atob(salB64), c => c.charCodeAt(0)), iterations: iter}, base, 256);
  return b64(bits);
}
export const salNueva = () => b64(crypto.getRandomValues(new Uint8Array(16)));

export const nombreUsuaria = u => String(u || "").trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

// el registro de una usuaria (su contraseña provisoria): el de _usuarias.js, o el de KV «p:» si la sumaron
// o la resetearon desde el panel (gana el número «v» más alto). «x:» = la sacaron desde el panel.
export async function registro(env, u){
  if(!/^[a-z0-9]{2,20}$/.test(u) || await env.ADMIN_KV.get("x:" + u)) return null;
  const repo = USUARIAS[u], kvp = await env.ADMIN_KV.get("p:" + u, "json");
  if(kvp && (!repo || kvp.v >= repo.v)) return {...kvp, principal: !!(repo && repo.principal) || !!kvp.principal};
  return repo || null;
}

// la ficha vigente: la de KV si ya eligió su contraseña (y no la resetearon después), si no la provisoria
export async function ficha(env, u){
  const base = await registro(env, u); if(!base) return null;
  const kv = await env.ADMIN_KV.get("u:" + u, "json"), principal = !!base.principal;
  if(kv && kv.v >= base.v) return {u, v: base.v, principal, sal: kv.sal, hash: kv.hash, iter: kv.iter || ITER, provisoria: false, sv: kv.sv};
  return {u, v: base.v, principal, sal: base.sal, hash: base.hash, iter: base.iter || ITER, provisoria: true, sv: "r" + base.v};
}
export async function claveOk(f, clave){ return igual(await hashClave(String(clave || ""), f.sal, f.iter), f.hash); }
export async function guardarClave(env, f, clave){
  const sal = salNueva(), sv = b64u(crypto.getRandomValues(new Uint8Array(9)));
  await env.ADMIN_KV.put("u:" + f.u, JSON.stringify({v: f.v, sal, hash: await hashClave(clave, sal), iter: ITER, sv, f: new Date().toISOString()}));
  return sv;
}

// contraseña provisoria al azar (4-4-4, sin letras que se confunden)
export function claveProvisoria(){
  const abc = "abcdefghijkmnpqrstuvwxyz23456789", r = crypto.getRandomValues(new Uint8Array(12));
  return [...r].map((x, i) => (i && i % 4 === 0 ? "-" : "") + abc[x % abc.length]).join("");
}
export async function huella(t){
  const h = new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(t)));
  return [...h].map(b => b.toString(16).padStart(2, "0")).join("");
}

// galleta de sesión firmada con una llave al azar que se crea sola y queda guardada en KV (nunca sale del servidor)
async function llave(env){
  let k = await env.ADMIN_KV.get("k:sesion");
  if(!k){ k = b64(crypto.getRandomValues(new Uint8Array(32))); await env.ADMIN_KV.put("k:sesion", k); }
  return crypto.subtle.importKey("raw", Uint8Array.from(atob(k), c => c.charCodeAt(0)), {name: "HMAC", hash: "SHA-256"}, false, ["sign"]);
}
const DIAS = 30, GALLETA = "bg_panel";
export async function galletaSesion(env, f){
  const datos = b64u(enc.encode(JSON.stringify({u: f.u, sv: f.sv, exp: Date.now() + DIAS * 864e5})));
  const firma = b64u(await crypto.subtle.sign("HMAC", await llave(env), enc.encode(datos)));
  return `${GALLETA}=${datos}.${firma}; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=${DIAS * 86400}`;
}
export const galletaBorrar = `${GALLETA}=; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;
export async function sesion(request, env){
  const m = (request.headers.get("cookie") || "").match(new RegExp("(?:^|;\\s*)" + GALLETA + "=([^;]+)"));
  if(!m) return null;
  const [datos, firma] = m[1].split(".");
  if(!datos || !firma) return null;
  const esperada = b64u(await crypto.subtle.sign("HMAC", await llave(env), enc.encode(datos)));
  if(!igual(firma, esperada)) return null;
  let p; try{ p = JSON.parse(new TextDecoder().decode(desdeB64u(datos))); }catch(e){ return null; }
  if(!p.exp || p.exp < Date.now()) return null;
  const f = await ficha(env, p.u);
  if(!f || f.sv !== p.sv) return null; // la sacaron, la resetearon o cambió la contraseña
  return f;
}
