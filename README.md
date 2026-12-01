# Portal de Compras y Almacenes — V4.0

Publicado el 1 de diciembre de 2026 · Sitio: https://yuribiardo-utec.github.io/portal.comprasyalmacenes/

Portal de uso interno de la Gerencia de Suministros y Contrataciones (Compras Mantenimiento, División Limpieza y Gestión de Residuos, Intendencia de Montevideo). Orienta solicitudes, reúne los procedimientos y da acceso a modelos, herramientas de seguimiento y material de consulta.

El portal tiene carácter informativo y operativo. Ante diferencias, prevalecen la normativa vigente, los procedimientos aprobados y las actuaciones administrativas. SAP es el registro oficial.

> **Acceso público.** GitHub Pages no tiene control de acceso: cualquiera con el enlace puede ver el sitio y descargar sus archivos, y todo lo que se sube queda en el historial del repositorio. Publicar solo información apta para el público. Las planillas de Google Sheets enlazadas sí están restringidas por sus permisos de Drive.

## Objetivos

1. Que cada persona encuentre rápido qué hacer, con qué herramienta y dónde está el documento completo.
2. Conservar el conocimiento operativo (procedimientos, herramientas, antecedentes y lecciones aprendidas) para dar continuidad al trabajo.
3. Mostrar poco a primera vista y tener todo disponible cuando se necesita.

## Organización del contenido

El menú agrupa las páginas según el tipo de tarea:

| Grupo | Páginas | Tipo de contenido |
|---|---|---|
| Inicio | `index.html` | Presentación, buscador, accesos agrupados, accesos directos, orientación rápida |
| Procesos anuales | `planificacion.html`, `prevision-combustibles.html` | Procedimientos que se repiten cada ejercicio, con herramientas, antecedentes y lecciones |
| Trámites de compra | `como-empezar.html`, `procedimientos.html`, `pr-01.html` a `pr-04.html`, `documentos.html` | Procedimientos vigentes (síntesis + PDF) y modelos |
| Seguimiento | `seguimiento.html`, `servicios.html` | Herramientas en Google Sheets e ítems críticos |
| Consulta y ayuda | `guias.html`, `preguntas.html` | Tutoriales, preguntas frecuentes y contacto |

Categorías de conocimiento que usa el portal (para ubicar contenido nuevo):

| Categoría | Dónde vive |
|---|---|
| Procedimientos vigentes | Fichas `pr-0x.html` y PDF en `documentos/procedimientos/` |
| Herramientas de trabajo | Planillas de Google Sheets (enlazadas), plantillas Excel |
| Modelos | `documentos/modelos/` y modelos de comunicación de cada proceso |
| Material de consulta | `guias.html`, `preguntas.html` |
| Antecedentes y lecciones aprendidas | Memoria por ejercicio dentro de cada proceso anual (por ejemplo, `prevision-combustibles.html#memoria`) |

Cada archivo existe una sola vez; las páginas enlazan al mismo archivo en lugar de duplicarlo.

## Estructura de archivos

| Archivo o carpeta | Contenido |
|---|---|
| `*.html` (raíz) | Páginas del portal. Las direcciones se mantienen entre versiones |
| `assets/css/styles.css` | Estilos (sin dependencias externas). El bloque «V4.0» al final contiene la navegación agrupada, el Inicio y los índices de página |
| `assets/js/app.js` | Versión (`CONFIG`), menú en celular y buscador (`SEARCH_INDEX`). El buscador funciona en todo formulario `form.search` |
| `assets/js/prevision.js` | Flujograma ampliable, modelos y lista de verificación de Previsión de combustibles |
| `assets/img/` | Logotipo y flujogramas (tomados de los PDF de los procedimientos) |
| `documentos/procedimientos/` | PDF de PR-01 a PR-04, Protocolo y carpeta `prevision-combustibles/` (con README propio) |
| `documentos/modelos/` | Modelos Word y Excel editables |
| `documentos/planificacion-2027/` | Plan borrador y cronograma tentativo de la planificación 2027 (versiones para el portal, sin montos ni cantidades) |
| `documentos/tutoriales/` | Un subdirectorio por tutorial (video, PDF, subtítulos, portada) |
| `CHANGELOG.md` | Historial de versiones |
| `.nojekyll` | Indica a GitHub Pages que publique los archivos tal cual |

En la raíz quedan archivos de versiones anteriores que ninguna página enlaza (`PR-0x.pdf`, `protocolo.pdf`, `RET-Servicios.docx`, `app.js`, `styles.css`, `flujograma-pr0*.png`, `logo-im.png`). No se borraron; su eliminación queda a decisión del responsable.

Todos los enlaces son relativos. El sitio funciona abriendo `index.html` en la computadora y publicado en GitHub Pages (rama `main`, carpeta raíz).

## Estructura común de cada página

Cada página repite el mismo esqueleto: encabezado, menú lateral (`<aside class="side">`), contenido (`<main>`) y pie. Dentro del contenido:

1. Ruta de navegación (salvo Inicio).
2. Encabezado de página: tema, título, texto breve.
3. En procedimientos: datos clave, botón al PDF completo e índice «En esta página».
4. Secciones con `h2` con `id` (permiten enlaces directos y alimentan el índice).
5. En procedimientos: bloque «Relacionados» al final.

## Criterios de mantenimiento

- **No cambiar direcciones** de páginas ni de archivos: hay enlaces guardados y compartidos. Si fuera imprescindible, dejar una página de redirección con el nombre anterior.
- **Documentos protegidos:** los PDF, Word, Excel, modelos e instructivos se reemplazan solo por versiones aprobadas, con el mismo nombre. Si cambia el contenido, actualizar la ficha HTML.
- **Menú:** está repetido en cada página; si se cambia, cambiarlo en todas (es el bloque `<nav class="side-nav">`).
- **Versión:** cambiar `CONFIG.version` en `assets/js/app.js` y el texto de respaldo `V4.0` en las páginas; registrar el cambio en `CHANGELOG.md`.
- **Seguridad:** no subir datos personales, correos internos, información presupuestal reservada ni planillas con datos reales. Lo subido queda en el historial aunque luego se borre.

## Agregar un procedimiento

1. Subir el PDF aprobado a `documentos/procedimientos/` (nombre sin espacios ni tildes).
2. Copiar una ficha existente (por ejemplo `pr-03.html`) con un nombre nuevo (`pr-05.html`) y reemplazar: título, datos clave, ruta del PDF en el botón «Abrir el procedimiento completo», secciones, índice «En esta página» (un enlace por cada `h2` con `id`) y bloque «Relacionados».
3. Agregar la tarjeta en `procedimientos.html` y una fila en la «Vista rápida».
4. Agregar la entrada en `SEARCH_INDEX` (`assets/js/app.js`).
5. Si corresponde, agregar el enlace en `documentos.html#procedimientos` y en el Inicio.
6. Probar en computadora y celular: enlaces, PDF, buscador.

## Agregar un tutorial

1. Crear la carpeta `documentos/tutoriales/<id>/` (id corto, sin espacios ni tildes) con `<id>.mp4` (H.264 + AAC, menos de 50 MB), `<id>.pdf`, `portada.jpg` y, si hay, `<id>.vtt`.
2. En `guias.html`, copiar la ficha `<article class="tut" ...>…</article>` y cambiar id, tema, título, descripción, rutas, duración y tamaño del PDF.
3. Agregar una entrada en `SEARCH_INDEX` con `u: "guias.html#<id>"`.
4. Antes de publicar, comprobar que no se vean nombres, correos, usuarios ni otros datos internos.

## Cambios frecuentes

- **Seguimiento:** `seguimiento.html` enlaza al Registro SP (V7) en Google Sheets; el mismo enlace está en los accesos directos del Inicio.
- **Dashboard de servicios:** en `servicios.html` y en los accesos directos del Inicio (buscar `docs.google.com`).
- **Accesos directos sugeridos del Inicio:** lista `quick__list` en `index.html`. Es una selección orientativa, no surge de estadísticas de uso.

## Previsión de combustibles

- Página: `prevision-combustibles.html`. Archivos y README propio en `documentos/procedimientos/prevision-combustibles/`.
- Desde V4.0 la página se edita directamente (incluye el menú agrupado y el índice «En esta página»).
- La lista de verificación guarda solo el estado de las casillas en el navegador, separado por ejercicio (`localStorage`, claves `pc-checklist-AAAA` y `pc-checklist-year`).
- No subir planillas con datos reales de un ejercicio ni la versión interna de la guía.

## Cambios de V4.0 (resumen)

Reorganización de la presentación y la navegación, sin cambios en procedimientos, documentos, modelos, herramientas ni enlaces externos. Detalle en `CHANGELOG.md`.
