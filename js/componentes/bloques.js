import { crear } from "../utilidades/dom.js";

const RUTA_MEDIOS = "medios/";

function leyenda(bloque) {
  return bloque.leyenda && crear("figcaption", { clase: "medio__leyenda", texto: bloque.leyenda });
}

function claseMedio(bloque) {
  const vertical = bloque.alto > bloque.ancho ? " medio--vertical" : "";
  return `medio medio--${bloque.tipo}${vertical}`;
}

function texto(bloque) {
  const parrafos = String(bloque.contenido ?? "")
    .split(/\n\s*\n/)
    .map((parrafo) => parrafo.trim())
    .filter(Boolean);
  return crear(
    "div",
    { clase: "registro__texto" },
    parrafos.map((parrafo) => crear("p", { texto: parrafo })),
  );
}

function imagen(bloque) {
  return crear("figure", { clase: claseMedio(bloque) }, [
    crear("img", {
      atributos: {
        src: RUTA_MEDIOS + bloque.archivo,
        alt: bloque.alt ?? "",
        width: bloque.ancho,
        height: bloque.alto,
        loading: "lazy",
        decoding: "async",
      },
    }),
    leyenda(bloque),
  ]);
}

function video(bloque) {
  return crear("figure", { clase: claseMedio(bloque) }, [
    crear("video", {
      atributos: {
        src: RUTA_MEDIOS + bloque.archivo,
        poster: bloque.poster && RUTA_MEDIOS + bloque.poster,
        width: bloque.ancho,
        height: bloque.alto,
        controls: true,
        playsinline: true,
        loop: bloque.bucle === true,
        preload: bloque.poster ? "none" : "metadata",
        "aria-label": bloque.alt ?? bloque.leyenda,
      },
    }),
    leyenda(bloque),
  ]);
}

function audio(bloque) {
  return crear("figure", { clase: claseMedio(bloque) }, [
    leyenda(bloque),
    crear("audio", {
      atributos: {
        src: RUTA_MEDIOS + bloque.archivo,
        controls: true,
        preload: "metadata",
        "aria-label": bloque.alt ?? bloque.leyenda,
      },
    }),
  ]);
}

const CONSTRUCTORES = { texto, imagen, video, audio };

export function crearBloque(bloque) {
  return CONSTRUCTORES[bloque.tipo](bloque);
}
