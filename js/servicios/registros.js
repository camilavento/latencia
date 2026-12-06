import { esFechaValida } from "../utilidades/fechas.js";

const TIPOS = ["texto", "imagen", "galeria", "video", "audio", "enlace"];

function claveOrden(registro) {
  return `${registro.fecha} ${registro.hora ?? "00:00"}`;
}

function normalizar(registro, posicion) {
  return {
    id: registro.id ?? `${registro.fecha}-${posicion + 1}`,
    fecha: registro.fecha,
    hora: registro.hora,
    titulo: registro.titulo ?? "",
    bloques: (registro.bloques ?? []).filter((bloque) => TIPOS.includes(bloque.tipo)),
  };
}

export async function cargarRegistros(archivo) {
  const respuesta = await fetch(`datos/${archivo}`, { cache: "no-cache" });
  if (!respuesta.ok) throw new Error(`No se pudo leer datos/${archivo}`);
  const lista = await respuesta.json();
  return lista
    .filter((registro) => esFechaValida(registro.fecha))
    .map(normalizar)
    .sort((a, b) => claveOrden(b).localeCompare(claveOrden(a)));
}
