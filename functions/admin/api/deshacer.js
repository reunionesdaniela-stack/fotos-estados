/* POST {sha} → deshace un cambio hecho desde el panel: vuelve los archivos de datos que tocó a como estaban antes.
   Si después alguien volvió a cambiar esos mismos archivos, no lo hace (para no pisar ese trabajo). Las fotos no se borran. */
import {json} from "./_auth.js";
import {gh, DATOS, NOMBRES} from "./_github.js";

export async function onRequestPost({request, env, data}){
  let b; try{ b = await request.json(); }catch(e){ return json({error: "Pedido inválido."}, 400); }
  if(typeof b.sha !== "string" || !/^[0-9a-f]{40}$/.test(b.sha)) return json({error: "Cambio inválido."}, 400);
  const g = gh(env);
  try{
    const c = await g("commits/" + b.sha);
    if(!(c.commit.author.name || "").startsWith("Panel · ")) return json({error: "Solo se pueden deshacer los cambios hechos desde el panel."}, 400);
    if(c.parents.length !== 1) return json({error: "Este cambio no se puede deshacer."}, 400);
    const padre = c.parents[0].sha, tocados = (c.files || []).map(f => f.filename).filter(f => DATOS.includes(f));
    if(!tocados.length) return json({error: "Ese cambio solo subió fotos: no hay nada para deshacer."}, 400);
    const ref = await g("git/ref/heads/main"), cabeza = ref.object.sha;
    const sha = async (ruta, en) => { try{ return (await g(`contents/${ruta}?ref=${en}`)).sha; }catch(e){ if(e.status === 404) return null; throw e; } };
    const arbol = [];
    for(const ruta of tocados){
      if(await sha(ruta, b.sha) !== await sha(ruta, cabeza))
        return json({error: `Después de ese cambio hubo otros en «${NOMBRES[ruta]}». Para no perderlos no lo deshago solo: corregilo a mano o pedíselo a Daniela.`}, 409);
      const antes = await sha(ruta, padre);
      arbol.push(antes ? {path: ruta, mode: "100644", type: "blob", sha: antes} : {path: ruta, mode: "100644", type: "blob", sha: null});
    }
    const base = await g("git/commits/" + cabeza);
    const nuevoArbol = await g("git/trees", "POST", {base_tree: base.tree.sha, tree: arbol});
    const fecha = new Date(c.commit.author.date).toLocaleString("es-AR", {timeZone: "America/Argentina/Buenos_Aires", day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit"});
    const nuevo = await g("git/commits", "POST", {message: `Panel · ${data.usuaria}: Deshizo el cambio de ${c.commit.author.name.slice(8)} del ${fecha} (${tocados.map(r => NOMBRES[r]).join(", ")})\n\nRevierte ${b.sha}`,
      tree: nuevoArbol.sha, parents: [cabeza], author: {name: "Panel · " + data.usuaria, email: "panel-biogreen@users.noreply.github.com", date: new Date().toISOString()}});
    await g("git/refs/heads/main", "PATCH", {sha: nuevo.sha});
    return json({ok: true});
  }catch(e){
    if(e.status === 422) return json({error: "Justo hubo otro cambio. Probá de nuevo."}, 409);
    return json({error: "No se pudo deshacer (" + e.message + ")."}, 502);
  }
}
