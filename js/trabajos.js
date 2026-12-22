/* ============================================================
   TRABAJOS DEL CARRUSEL
   Cada trabajo tiene 3 campos:
     titulo      -> se ve bajo la foto y como pie de la imagen ampliada
     img         -> ruta de la foto (carpeta img/trabajos/)
     descripcion -> texto que sale sobre la foto al pasar el ratón
                    (o mantener el dedo) y en la imagen ampliada.
                    Si se deja vacío ("") no sale texto, pero la foto se amplía igual.
   Para añadir uno: copia una línea y cambia los tres campos.
   Si la foto no existe, se ve un hueco gris.

   REVISAR: las descripciones son provisionales; sustitúyelas por los datos reales
   (medidas, materiales, sector del cliente...).
   ============================================================ */
const TRABAJOS = [
  { titulo: "Básculas de pesaje",
    img: "img/trabajos/basculas-pesaje.jpg",
    descripcion: "Básculas de pesaje fabricadas a medida según las necesidades de cada cliente." },
  { titulo: "Curvas transportadoras en acero carbono",
    img: "img/trabajos/curvas-acero-carbono.jpg",
    descripcion: "Curvas para cintas transportadoras en acero al carbono, fabricadas a medida." },
  { titulo: "Curvas transportadoras en acero inoxidable",
    img: "img/trabajos/curvas-acero-inoxidable.jpg",
    descripcion: "Curvas para cintas transportadoras en acero inoxidable, fabricadas a medida." },
  { titulo: "Mesas de carga",
    img: "img/trabajos/mesas-carga.jpg",
    descripcion: "Mesas de carga fabricadas a medida según las necesidades de cada cliente." },
  { titulo: "Plegado de canaletas",
    img: "img/trabajos/plegado-canaletas.jpg",
    descripcion: "Plegado de canaletas a medida según las necesidades de cada cliente." },
  { titulo: "Compuertas",
    img: "img/trabajos/compuertas.jpg",
    descripcion: "Compuertas fabricadas a medida según las necesidades de cada cliente." },
  { titulo: "Escaleras con barandillas",
    img: "img/trabajos/escaleras-barandillas.jpg",
    descripcion: "Escaleras con barandillas fabricadas a medida." },
  { titulo: "Cintas transportadoras",
    img: "img/trabajos/cintas-transportadoras.jpg",
    descripcion: "Cintas transportadoras diseñadas y fabricadas a medida según las necesidades de cada cliente." }
];
