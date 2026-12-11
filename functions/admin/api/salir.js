import {json, galletaBorrar} from "./_auth.js";
export const onRequestPost = () => json({ok: true}, 200, {"set-cookie": galletaBorrar});
