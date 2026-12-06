# Arquitectura

Sitio estático, sin framework ni compilación. Módulos nativos del navegador.

```mermaid
flowchart LR
  datos[datos/registros.json] --> servicio[servicios/registros.js]
  servicio --> main[main.js]
  main --> cabecera[componentes/cabecera.js]
  main --> registro[componentes/registro.js]
  main --> estado[componentes/estado.js]
  registro --> bloques[componentes/bloques.js]
  bloques --> medios[medios/]
  fechas[utilidades/fechas.js] --> servicio
  fechas --> cabecera
  fechas --> registro
  dom[utilidades/dom.js] --> cabecera
  dom --> registro
  dom --> bloques
  dom --> estado
```

| Módulo | Qué hace | Qué expone | Depende de |
| --- | --- | --- | --- |
| `js/main.js` | Arranque: carga los registros y monta cabecera, lista o estado | — | servicio y componentes |
| `js/servicios/registros.js` | Lee el JSON, valida fechas, ordena del más reciente al más antiguo | `cargarRegistros(archivo)` | `utilidades/fechas.js` |
| `js/componentes/cabecera.js` | Título, bajada y resumen (cantidad y rango de fechas) | `render(contenedor, datos)` | `dom`, `fechas` |
| `js/componentes/registro.js` | Un registro: fecha, tipos de contenido, título y bloques | `render(contenedor, registros)` | `bloques`, `dom`, `fechas` |
| `js/componentes/bloques.js` | Bloques de texto, imagen, galería, video, audio y enlace | `crearBloque(bloque)` | `dom` |
| `js/componentes/estado.js` | Estados cargando, vacío y error | `render(contenedor, nombre)` | `dom` |
| `js/utilidades/` | Fechas en español y creación de elementos | funciones puras | — |
| `img/` | Textura de la cabecera | — | — |
| `css/tokens.css` | Colores, tipografía y espacios | variables | — |
| `css/componentes/` | Un archivo por componente | — | `tokens.css` |
| `datos/` | Registros (`registros.json`) | — | — |
| `medios/` | Imágenes, videos y audios, una carpeta por fecha | — | — |
