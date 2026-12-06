# LATENCIA · Bitácora de proyecto

Página estática con los registros del proyecto LATENCIA, del más reciente al más antiguo. Cada registro lleva fecha y puede combinar texto, imágenes, videos y audios.

## Verla en local

```bash
python3 -m http.server 8170
```

Abrir `http://localhost:8170/`. Con `http://localhost:8170/?ejemplo` se ve una vista de ejemplo con cada tipo de contenido (sus archivos quedan solo en local).

## Agregar un registro

1. Copiar los archivos a `medios/AAAA-MM-DD/`.
2. Agregar el registro a `datos/registros.json`:

```json
{
  "fecha": "2026-12-06",
  "hora": "10:30",
  "titulo": "Título del registro",
  "bloques": [
    { "tipo": "texto", "contenido": "Primer párrafo.\n\nSegundo párrafo." },
    { "tipo": "imagen", "archivo": "2026-12-06/foto.jpg", "ancho": 1600, "alto": 900, "alt": "Descripción de la imagen", "leyenda": "Leyenda" },
    { "tipo": "video", "archivo": "2026-12-06/clip.mp4", "poster": "2026-12-06/clip.jpg", "ancho": 1280, "alto": 720, "leyenda": "Leyenda", "bucle": true },
    { "tipo": "audio", "archivo": "2026-12-06/nota.mp3", "leyenda": "Leyenda" }
  ]
}
```

Otros bloques:

```json
{ "tipo": "galeria", "leyenda": "Leyenda", "imagenes": [
  { "archivo": "2026-12-06/a.jpg", "miniatura": "2026-12-06/a-m.jpg", "ancho": 1600, "alto": 1200, "alt": "Descripción" }
] },
{ "tipo": "enlace", "url": "https://ejemplo.cl", "texto": "Texto del enlace" }
```

La galería muestra miniaturas cuadradas; cada una abre la imagen completa. Los enlaces abren en otra pestaña.

`hora`, `titulo`, `leyenda`, `poster` y `bucle` son opcionales. Los bloques se muestran en el orden en que se escriben. Cada registro tiene enlace propio (`#id`).

Formatos: imágenes JPG, PNG o WebP; video MP4 (H.264); audio MP3 o M4A. GitHub admite archivos de hasta 100 MB.

## Estructura

Ver [ARQUITECTURA.md](ARQUITECTURA.md). Cambios en [CONTROL_DE_CAMBIOS.md](CONTROL_DE_CAMBIOS.md).

## Publicar

Sitio estático sin compilación: sirve tal cual desde GitHub Pages (rama `main`, carpeta raíz).
