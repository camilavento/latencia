import { cargarRegistros } from "./servicios/registros.js";
import { render as renderCabecera } from "./componentes/cabecera.js?v=7";
import { render as renderRegistros } from "./componentes/registro.js";
import { render as renderEstado } from "./componentes/estado.js";

const cabecera = document.getElementById("cabecera");
const contenedor = document.getElementById("registros");
const esEjemplo = new URLSearchParams(window.location.search).has("ejemplo");

function irAlRegistroDelEnlace() {
  const id = decodeURIComponent(window.location.hash.slice(1));
  if (id) document.getElementById(id)?.scrollIntoView();
}

async function iniciar() {
  renderCabecera(cabecera, { registros: [], esEjemplo });
  renderEstado(contenedor, "cargando");
  try {
    const registros = await cargarRegistros(esEjemplo ? "ejemplo.json" : "registros.json");
    renderCabecera(cabecera, { registros, esEjemplo });
    if (registros.length === 0) {
      renderEstado(contenedor, "vacio");
      return;
    }
    renderRegistros(contenedor, registros);
    irAlRegistroDelEnlace();
  } catch {
    renderEstado(contenedor, "error");
  }
}

iniciar();
