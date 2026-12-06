import { crear } from "../utilidades/dom.js";
import { fechaLarga } from "../utilidades/fechas.js";

function resumen(registros) {
  if (registros.length === 0) return "";
  const cantidad = registros.length === 1 ? "1 registro" : `${registros.length} registros`;
  const ultima = registros[0].fecha;
  const primera = registros[registros.length - 1].fecha;
  if (primera === ultima) return `${cantidad} · ${fechaLarga(ultima)}`;
  return `${cantidad} · del ${fechaLarga(primera)} al ${fechaLarga(ultima)}`;
}

export function render(contenedor, { registros, esEjemplo }) {
  const textoResumen = resumen(registros);
  contenedor.replaceChildren(
    crear("div", { clase: "cabecera__interior" }, [
      crear("h1", { clase: "cabecera__titulo" }, [
        crear("img", {
          clase: "cabecera__rotulo",
          atributos: { src: "img/latencia-titulo.png", alt: "LATENCIA", width: 900, height: 134 },
        }),
      ]),
      crear("p", { clase: "cabecera__bajada", texto: "Bitácora de proyecto" }),
      textoResumen && crear("p", { clase: "cabecera__resumen", texto: textoResumen }),
      esEjemplo &&
        crear("p", {
          clase: "cabecera__aviso",
          texto: "Vista de ejemplo. Muestra cómo se ve cada tipo de contenido.",
        }),
    ]),
  );
}
