/* Usuarias del panel. Acá NO hay contraseñas: solo el hash de la contraseña provisoria del primer ingreso.
   Para resetear a una usuaria: poner un hash nuevo y subir «v» (v: 2, 3…). Para sacarla: borrar su renglón.
   Para sumar una: desde el panel (la administradora principal, «principal: true») o pidiéndole a Claude su renglón. */
export const USUARIAS = {
  "agostina": {
    "principal": true,
    "v": 1,
    "sal": "IlvCcHuFbYTIvQDiVSKhuA==",
    "hash": "bwZ2JiZzKElXHlce+pBnWt96r0HoV/d2Z5fIXPqADrk="
  },
  "angela": {
    "v": 1,
    "sal": "BxrMRaa3yW+s1Y347RtoXQ==",
    "hash": "4nj/0fAixErmBDRimmYKGpKfVy8LdwfavRIzTg+GyWQ="
  },
  "lourdes": {
    "v": 1,
    "sal": "veNMwxvo7mp7ewi+P/MduA==",
    "hash": "lUEZN54yCfzgawyKG6Z5/w+W0/fv+Bv03dwfcKuSAjY="
  },
  "valeria": {
    "v": 1,
    "sal": "/PHzT0MshXX+uqmoFNyTUA==",
    "hash": "PJdnArJK7C94oy+MwJZd5bk3H2gIc8lpkky51BoKhZs="
  },
  "alejandra": {
    "v": 1,
    "sal": "Gkoe8X5k9zEoLV/L5gubwA==",
    "hash": "cOFi4lKxDq8bGDZGvOJ7FJEVQ79eoJsem9CSsExVn7k="
  },
  "biopedidos": {
    "v": 1,
    "sal": "brNRNsgogXHwf3oqv9SY2g==",
    "hash": "jByeUHq/PDguROuoHqp/kDU3n6Puk4uuBHnAh6Pbbk4="
  }
};

/* También pueden entrar escribiendo su email en «Usuario». Acá va solo la huella (SHA-256) del email en minúsculas,
   no el email, porque el repositorio es público. */
export const CORREOS = {
  "1098553f32e7a972dd445f1814792d557162062ee71b65ed78ce03c943a211ee": "agostina",
  "bc156e4bd0fc4a1f25b937a2adcb4c5c224d4706bada158dfac9ecf00c96eed7": "angela",
  "47a64a78e42e2de16721084c88373483eb8fd2e3d63891383e56260bfef25697": "lourdes",
  "bcfda20edb00868e5ceeac1f87fbdc2f4a7a446da15aca44d282aec56e9ec1ec": "valeria",
  "7992ee4ac82f9918e76608a1d52cd87fb5a5e2d851e8e4c3881a0811c87b965f": "alejandra",
  "9026dae3b6f62c60157cfa7aadd6d7d7973c7719699dfb030c309130e4ddac37": "biopedidos",
};
