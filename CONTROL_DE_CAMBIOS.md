# Control de cambios

## 2026-12-06 · v1 · Página de bitácora

- Qué cambió: primera versión de la página. Cabecera, lista de registros por fecha con texto, imagen, video y audio, estados cargando, vacío y error, página 404.
- Por qué: contar con una bitácora del proyecto con sus colores y su temática, lista para recibir registros.
- Archivos: `index.html`, `404.html`, `favicon.svg`, `css/`, `js/`, `datos/registros.json`, `README.md`, `ARQUITECTURA.md`.
- Comprobación: `node --check` en todos los módulos; revisión de interfaz en 390, 768 y 1280 px (vista vacía y vista de ejemplo), 0 fallas.
- Cómo revertir: es el primer registro del repositorio.

## 2026-12-06 · v2 · Estética de la presentación

- Qué cambió: colores, tipografías y cabecera según la presentación del proyecto. Fondo crema, textos vino, títulos en Anton, textos en Work Sans, cabecera con la textura de tela roja, fecha sobre banda rosa. Sin cambios en textos ni en estructura.
- Por qué: la bitácora sigue la estética de la presentación.
- Archivos: `css/tokens.css`, `css/base.css`, `css/componentes/cabecera.css`, `css/componentes/registro.css`, `css/componentes/estado.css`, `index.html`, `404.html`, `favicon.svg`, `img/textura-tela.jpg`.
- Comprobación: revisión de interfaz en 390, 768 y 1280 px (vista vacía, vista de ejemplo y 404), 0 fallas.
- Cómo revertir: `git revert` de este registro.
