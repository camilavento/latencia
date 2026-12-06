export function crear(etiqueta, opciones = {}, hijos = []) {
  const elemento = document.createElement(etiqueta);
  if (opciones.clase) elemento.className = opciones.clase;
  if (opciones.texto !== undefined) elemento.textContent = opciones.texto;
  for (const [nombre, valor] of Object.entries(opciones.atributos ?? {})) {
    if (valor !== undefined && valor !== null && valor !== false) {
      elemento.setAttribute(nombre, valor === true ? "" : valor);
    }
  }
  elemento.append(...hijos.filter(Boolean));
  return elemento;
}
