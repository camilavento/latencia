import { crear } from "../utilidades/dom.js";
import { diaSemana, fechaLarga } from "../utilidades/fechas.js";
import { crearBloque } from "./bloques.js";

const NOMBRES_TIPO = {
  texto: "Texto",
  imagen: "Imagen",
  galeria: "Imagen",
  video: "Video",
  audio: "Audio",
  enlace: "Enlace",
};

function tiposDelRegistro(bloques) {
  const tipos = [...new Set(bloques.map((bloque) => bloque.tipo))];
  return [...new Set(tipos.map((tipo) => NOMBRES_TIPO[tipo]))].join(", ");
}

function fecha(registro) {
  const dia = diaSemana(registro.fecha);
  const diaYHora = registro.hora ? `${dia}, ${registro.hora}` : dia;
  return crear("p", { clase: "registro__fecha" }, [
    crear("time", { texto: fechaLarga(registro.fecha), atributos: { datetime: registro.fecha } }),
    crear("span", { clase: "registro__meta" }, [
      crear("span", { clase: "registro__dia", texto: diaYHora }),
      crear("span", { clase: "registro__tipos", texto: tiposDelRegistro(registro.bloques) }),
    ]),
  ]);
}

function crearRegistro(registro) {
  const titulo =
    registro.titulo &&
    crear("h2", { clase: "registro__titulo" }, [
      crear("a", { texto: registro.titulo, atributos: { href: `#${registro.id}` } }),
    ]);
  return crear("article", { clase: "registro", atributos: { id: registro.id } }, [
    fecha(registro),
    crear("div", { clase: "registro__cuerpo" }, [titulo, ...registro.bloques.map(crearBloque)]),
  ]);
}

export function render(contenedor, registros) {
  contenedor.replaceChildren(...registros.map(crearRegistro));
}
