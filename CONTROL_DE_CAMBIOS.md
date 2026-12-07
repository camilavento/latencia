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

## 2026-12-06 · v3 · Primeros 18 registros

- Qué cambió: 18 registros del 22 de octubre al 5 de diciembre de 2026, con 59 imágenes y 7 videos. Bloques nuevos de galería y de enlace.
- Por qué: cargar el proceso del proyecto con sus fechas.
- Archivos: `datos/registros.json`, `medios/`, `js/componentes/bloques.js`, `js/componentes/registro.js`, `js/servicios/registros.js`, `css/componentes/medios.css`, `index.html`, `404.html`, `README.md`, `ARQUITECTURA.md`.
- Comprobación: `node --check` en los módulos; revisión de interfaz en 390, 768 y 1280 px, 0 fallas.
- Cómo revertir: `git revert` de este registro.

## 2026-12-06 · v3.1 · Foto del prototipo al 2 de noviembre

- Qué cambió: la foto del prototipo pequeño pasa del registro del 3 de diciembre al del 2 de noviembre, con leyenda.
- Por qué: es uno de los prototipos entregados el 2 de noviembre y quedó como referencia inicial.
- Archivos: `datos/registros.json`, `medios/2026-11-02/prototipo.jpg`.
- Comprobación: revisión de interfaz en 390, 768 y 1280 px.
- Cómo revertir: `git revert` de este registro.

## 2026-12-06 · v4 · Cronología completa del proyecto

- Qué cambió: 7 registros nuevos (20-oct, 9-nov, 10-nov, 17-nov, 24-nov, 26-nov, 1-dic) y textos ajustados en 14 registros existentes (26-oct, 2-nov, 5-nov, 12-nov, 16-nov, 18-nov, 19-nov, 22-nov, 27-nov, 30-nov, 2-dic, 3-dic, 4-dic, 5-dic). Total: 25 registros. Imágenes y videos sin cambios.
- Por qué: la cronología sigue el relato del equipo sobre qué se hizo cada día.
- Archivos: `datos/registros.json`.
- Comprobación: revisión de interfaz en 390, 768 y 1280 px, 0 fallas.
- Cómo revertir: `git revert` de este registro.

## 2026-12-06 · v4.1 · Registro del 20 de octubre

- Qué cambió: el registro del 20 de octubre pasa de "Conformación del grupo" a "Creación del grupo de WhatsApp".
- Por qué: ese día se creó el grupo de WhatsApp; la confirmación del grupo fue un lunes.
- Archivos: `datos/registros.json`.
- Comprobación: lectura del registro en el navegador.
- Cómo revertir: `git revert` de este registro.

## 2026-12-06 · v4.2 · Registro del 19 de octubre

- Qué cambió: registro nuevo del 19 de octubre, "Conformación del grupo". Total: 26 registros.
- Por qué: el lunes 19 de octubre se conformó el grupo en el aula de clases.
- Archivos: `datos/registros.json`.
- Comprobación: lectura del registro en el navegador.
- Cómo revertir: `git revert` de este registro.

## 2026-12-06 · v4.3 · Sin franja rosa en la fecha

- Qué cambió: se quita la franja rosa detrás de la fecha de cada registro; la fecha queda en negrita sin fondo.
- Por qué: no gustaba la franja.
- Archivos: `css/componentes/registro.css`, `index.html`, `404.html`.
- Comprobación: revisión de interfaz en 390, 768 y 1280 px.
- Cómo revertir: `git revert` de este registro.

## 2026-12-06 · v4.4 · Fotos restantes del chat de WhatsApp

- Qué cambió: 22 fotos del chat, ubicadas por la fecha del archivo: 26 oct (1), 16 nov (1), 30 nov (4), 2 dic (5, incluida una galería nueva de compras), 3 dic (4) y 4 dic (galería nueva de 5 referencias). Quedan 166 archivos JPG en `medios/` (imágenes y miniaturas).
- Por qué: cargar las fotos del proceso que aún no estaban en la bitácora.
- Archivos: `datos/registros.json`, `medios/`.
- Quedan fuera: capturas de notas y de mapas, fotos de productos (cables), fotos con personas en primer plano, duplicados y stickers.
- Comprobación: revisión de interfaz en 390, 768 y 1280 px, 0 fallas; ninguna imagen rota en el navegador.
- Cómo revertir: `git revert` de este registro.

## 2026-12-06 · v4.5 · Apuntes de clase de la bitácora del taller

- Qué cambió: apuntes de clase resumidos del 19, 22 y 29 de octubre y del 5 de noviembre; descripción ampliada del prototipo del 2 de noviembre; 9 imágenes y 1 video: pizarra y presentación del 22 oct, lámina del 26 oct, video de protoboard del 2 nov y 5 bocetos del 5 nov.
- Por qué: incorporar el contenido de la bitácora del taller de interacción digital, desde el 19 de octubre.
- Fuente: repositorio público de la bitácora del taller (carpeta `Clases`, del 19 de octubre al 5 de noviembre). El documento de Google compartido no se pudo abrir con la conexión disponible y no se incorporó.
- Archivos: `datos/registros.json`, `medios/`.
- Comprobación: revisión de interfaz en 390, 768 y 1280 px, 0 fallas; ninguna imagen rota en el navegador.
- Cómo revertir: `git revert` de este registro.

## 2026-12-06 · v4.6 · Solo contenido del trabajo

- Qué cambió: se quitan los apuntes de clase que no tratan del proyecto (19 oct, 22 oct con su pizarra y la diapositiva de Git y GitHub, y 29 oct y 5 nov en lo teórico). Se conservan la lámina del 26 oct, la descripción y el video del prototipo del 2 nov, y los comentarios, el sistema y los bocetos del 5 nov. El 29 oct queda con el pendiente para el lunes.
- Por qué: la bitácora lleva solo lo relacionado con el trabajo.
- Archivos: `datos/registros.json`, `medios/2026-10-22/` (eliminado).
- Comprobación: revisión de interfaz en 390, 768 y 1280 px.
- Cómo revertir: `git revert` de este registro.

## 2026-12-06 · v4.7 · Primeros prototipos y documentos de concepto

- Qué cambió: 2 de noviembre: cuatro prototipos (tubo de carne, cápsula de slime, mesa escutoide y tablero de percepción) con su ilustración y descripción, más la imagen del Matadero Franklin con piezas de colores. 19 de noviembre: dos textos con el contenido de los primeros documentos del qué, el porqué y el cómo, elaborados tras la reunión del 18 y 19 de noviembre.
- Por qué: los prototipos se presentaron el 2 de noviembre y los documentos salieron de la reunión del 18 y 19 de noviembre.
- Fuente: carpeta de prototipos (ilustraciones y explicaciones en PDF) y dos documentos de Word del proyecto. Los planos técnicos, los PDF y el código de Arduino no se incorporaron.
- Archivos: `datos/registros.json`, `medios/2026-11-02/`.
- Comprobación: revisión de interfaz en 390, 768 y 1280 px, 0 fallas; ninguna imagen rota en el navegador.
- Cómo revertir: `git revert` de este registro.

## 2026-12-06 · v4.8 · Registro del 5 de diciembre

- Qué cambió: el texto del 5 de diciembre pasa de "Jornada de montaje..." a "Se cose, se pinta y se agregan cables azules de 5 mm, que se suman a los cables colocados antes." Foto de los cables azules, recortada para dejar solo el cable.
- Por qué: ese día se cosió, se pintó y se agregaron cables azules.
- Archivos: `datos/registros.json`, `medios/2026-12-05/cables-azules.jpg`.
- Comprobación: revisión de interfaz en 390, 768 y 1280 px.
- Cómo revertir: `git revert` de este registro.

## 2026-12-06 · v4.9 · Textos sin dos puntos ni punto y coma

- Qué cambió: todos los textos, leyendas y descripciones de imagen de los 26 registros se reescriben en prosa corrida, explicativa y cercana, sin los signos de dos puntos ni punto y coma. Lo mismo en el aviso de la vista de ejemplo.
- Por qué: se pidió una escritura de corrido, humana y fácil de leer, sin esos caracteres.
- Archivos: `datos/registros.json`, `js/componentes/cabecera.js`, `js/main.js` (versión de caché).
- Comprobación: búsqueda automática sin ninguno de los dos signos en los textos; revisión de interfaz en 390, 768 y 1280 px, 0 fallas.
- Cómo revertir: `git revert` de este registro.

## 2026-12-06 · v4.10 · Título con el rótulo del PPT

- Qué cambió: el título de la cabecera usa el rótulo LATENCIA tomado de la portada del PPT de Canva, como imagen transparente en crema. Títulos en Anton, texto en Work Sans y fondo de tela roja con velo vino se mantienen, ya coincidían con el diseño.
- Por qué: se pidió tomar del diseño de Canva la estética de tipografías y fondos.
- Archivos: `img/latencia-titulo.png`, `js/componentes/cabecera.js`, `css/componentes/cabecera.css`, `index.html`, `404.html`.
- Comprobación: revisión de interfaz en 390, 768 y 1280 px, 0 fallas; rótulo visible en el navegador.
- Cómo revertir: `git revert` de este registro.

## 2026-12-06 · v4.11 · Sin el registro del 29 de octubre

- Qué cambió: se quita el registro "Trabajo en clases" del 29 de octubre (solo texto, sin archivos). La bitácora queda con 25 registros.
- Por qué: se pidió quitarlo, por no ser trabajo del proyecto LATENCIA.
- Archivos: `datos/registros.json`.
- Comprobación: el resto de los registros no cambió (el cambio son 15 líneas quitadas).
- Cómo revertir: `git revert` de este registro.

## 2026-12-06 · v4.12 · Publicación en GitHub

- Qué cambió: repositorio público `alicevento/latencia`, GitHub Pages desde `main` y colaboradora invitada. El autor de las versiones pasa a un correo anónimo de GitHub.
- Por qué: se pidió subir la bitácora a GitHub e invitar a la colaboradora.
- Archivos: sin cambios en el sitio.
- Comprobación: la página publicada carga con 25 registros y sin imágenes rotas.
- Cómo revertir: volver el repositorio a privado o borrarlo desde GitHub; las versiones locales se conservan.
