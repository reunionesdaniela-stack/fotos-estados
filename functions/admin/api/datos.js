/* Devuelve al panel todo lo que se puede editar, tal como está hoy en GitHub
   (la página publicada puede tardar un minuto en ponerse al día). */
import {json} from "./_auth.js";
import {gh} from "./_github.js";

export async function onRequestGet({env, data}){
  const g = gh(env);
  const leer = ruta => g(`contents/${ruta}?ref=main`, "GET", undefined, "application/vnd.github.raw+json").catch(e => { if(e.status === 404) return ""; throw e; });
  try{
    const [semana, posteos, lineas, aviso, calendario] = await Promise.all(["semana.js", "posteos.js", "lineas.js", "aviso.js", "calendario.js"].map(leer));
    return json({email: data.email, usuaria: data.usuaria, principal: !!data.principal, semana, posteos, lineas, aviso, calendario});
  }catch(e){
    return json({error: "No se pudieron leer los datos de GitHub (" + e.message + "). Revisá la llave GITHUB_TOKEN."}, 502);
  }
}
