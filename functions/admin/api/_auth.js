/* Usuario y contraseña del panel de administradoras.
   - Las usuarias están en _usuarias.js con una contraseña PROVISORIA (solo el «hash», nunca la contraseña).
     En el primer ingreso cada una elige su contraseña, que se guarda en Cloudflare KV (variable ADMIN_KV), no en GitHub.
   - Para resetear a alguien: cambiar su hash en _usuarias.js y subir su número «v». Para sacarla: borrarla de _usuarias.js.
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

// la ficha vigente: la de KV si ya eligió su contraseña (y no la resetearon después), si no la provisoria
export async function ficha(env, u){
  const repo = USUARIAS[u]; if(!repo) return null;
  const kv = await env.ADMIN_KV.get("u:" + u, "json");
  if(kv && kv.v >= repo.v) return {u, sal: kv.sal, hash: kv.hash, iter: kv.iter || ITER, provisoria: false, sv: kv.sv};
  return {u, sal: repo.sal, hash: repo.hash, iter: repo.iter || ITER, provisoria: true, sv: "r" + repo.v};
}
export async function claveOk(f, clave){ return igual(await hashClave(String(clave || ""), f.sal, f.iter), f.hash); }
export async function guardarClave(env, u, clave){
  const sal = salNueva(), sv = b64u(crypto.getRandomValues(new Uint8Array(9)));
  await env.ADMIN_KV.put("u:" + u, JSON.stringify({v: USUARIAS[u].v, sal, hash: await hashClave(clave, sal), iter: ITER, sv, f: new Date().toISOString()}));
  return sv;
}

// galleta de sesión firmada con una llave derivada de GITHUB_TOKEN (secreta, solo del servidor)
async function llave(env){
  const k = await crypto.subtle.importKey("raw", enc.encode(env.GITHUB_TOKEN), {name: "HMAC", hash: "SHA-256"}, false, ["sign"]);
  const crudo = await crypto.subtle.sign("HMAC", k, enc.encode("sesion-panel-biogreen"));
  return crypto.subtle.importKey("raw", crudo, {name: "HMAC", hash: "SHA-256"}, false, ["sign"]);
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
