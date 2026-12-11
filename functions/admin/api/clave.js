/* POST {actual, nueva} → cambia la contraseña (también la provisoria del primer ingreso). Cierra las demás sesiones. */
import {json, ficha, claveOk, guardarClave, galletaSesion} from "./_auth.js";

export async function onRequestPost({request, env, data}){
  let b; try{ b = await request.json(); }catch(e){ return json({error: "Pedido inválido."}, 400); }
  const nueva = typeof b.nueva === "string" ? b.nueva : "";
  if(nueva.length < 8 || nueva.length > 100) return json({error: "La contraseña nueva tiene que tener al menos 8 letras o números."}, 400);
  if(nueva.toLowerCase().includes(data.usuaria)) return json({error: "La contraseña no puede contener tu usuario."}, 400);
  const f = await ficha(env, data.usuaria);
  if(!f || !(await claveOk(f, b.actual))) return json({error: "La contraseña actual no es correcta."}, 401);
  if(await claveOk(f, nueva)) return json({error: "Elegí una contraseña distinta de la anterior."}, 400);
  f.sv = await guardarClave(env, data.usuaria, nueva);
  return json({ok: true}, 200, {"set-cookie": await galletaSesion(env, f)});
}
