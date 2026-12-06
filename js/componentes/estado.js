import { crear } from "../utilidades/dom.js";

const ESTADOS = {
  cargando: { titulo: "Cargando registros" },
  vacio: {
    titulo: "La bitácora está lista para su primer registro",
    texto: "Los registros se muestran aquí, del más reciente al más antiguo.",
  },
  error: {
    titulo: "Los registros no se pudieron cargar",
    texto: "Revisa la conexión y vuelve a cargar la página.",
    boton: "Volver a cargar",
  },
};

export function render(contenedor, nombre) {
  const estado = ESTADOS[nombre];
  const boton =
    estado.boton &&
    crear("button", { clase: "estado__boton", texto: estado.boton, atributos: { type: "button" } });
  if (boton) boton.addEventListener("click", () => window.location.reload());
  contenedor.replaceChildren(
    crear("section", { clase: "estado" }, [
      crear("h2", { clase: "estado__titulo", texto: estado.titulo }),
      estado.texto && crear("p", { clase: "estado__texto", texto: estado.texto }),
      boton,
    ]),
  );
}
