/* Últimos cambios de la página: quién, cuándo y qué. Los hechos desde el panel se pueden deshacer. */
import {json} from "./_auth.js";
import {gh} from "./_github.js";

export async function onRequestGet({env}){
  try{
    const lista = await gh(env)("commits?sha=main&per_page=30");
    // los que ya se deshicieron (el cambio que los deshizo dice «Revierte <sha>»)
    const revertidos = new Set(lista.flatMap(c => [...c.commit.message.matchAll(/Revierte ([0-9a-f]{40})/g)].map(m => m[1])));
    return json({cambios: lista.map(c => {
      const autor = c.commit.author.name || "", panel = autor.startsWith("Panel · ");
      return {sha: c.sha, fecha: c.commit.author.date, quien: panel ? autor.slice(8) : "Daniela (con Claude)", panel,
        mensaje: c.commit.message.split("\n")[0].replace(/^Panel( · [^:]+)?: /, ""), deshecho: revertidos.has(c.sha) || /^Panel( · [^:]+)?: Deshizo /.test(c.commit.message)};
    })});
  }catch(e){
    return json({error: "No se pudo leer el historial (" + e.message + ")."}, 502);
  }
}
