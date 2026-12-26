# Portal de Compras y Almacenes — V5.0

Publicado el 3 de diciembre de 2026 · Sitio: https://yuribiardo-utec.github.io/portal.comprasyalmacenes/

Portal de uso interno de la Gerencia de Suministros y Contrataciones (Compras Mantenimiento, División Limpieza y Gestión de Residuos, Intendencia de Montevideo). Orienta solicitudes, reúne los procedimientos y da acceso a modelos, herramientas de seguimiento y material de consulta.

El portal tiene carácter informativo y operativo. Ante diferencias, prevalecen la normativa vigente, los procedimientos aprobados y las actuaciones administrativas. SAP es el registro oficial.

> **Acceso público.** GitHub Pages no tiene control de acceso: cualquiera con el enlace puede ver el sitio y descargar sus archivos, y todo lo que se sube queda en el historial del repositorio. Publicar solo información apta para el público. Las planillas de Google Sheets enlazadas sí están restringidas por sus permisos de Drive.

## Objetivos

1. Que cada persona encuentre rápido qué hacer, con qué herramienta y dónde está el documento completo.
2. Conservar el conocimiento operativo (procedimientos, herramientas, antecedentes y lecciones aprendidas) para dar continuidad al trabajo.
3. Mostrar poco a primera vista y tener todo disponible cuando se necesita.

## Organización del contenido

El Inicio se organiza alrededor de la pregunta «¿Qué necesitás hacer?». El menú es un panel desplegable (botón «Menú» en el encabezado) con la misma estructura en todas las páginas:

| Grupo | Acceso | Página |
|---|---|---|
| Inicio | Inicio | `index.html` |
| ¿Qué necesitás hacer? | Solicitar una compra | `como-empezar.html` |
| | Utilizar un servicio contratado | `servicios.html` |
| | Consultar el estado de una compra | `seguimiento.html` |
| | Fondos permanentes (en preparación) | `fondos-permanentes.html` |
| | Documentos y modelos | `documentos.html` |
| | Planificación anual | `planificacion.html` (agrupa adquisiciones planificadas y previsión de combustibles) |
| | Previsión de combustibles | `prevision-combustibles.html` |
| Recursos | Procedimientos PR-01 a PR-04 | `procedimientos.html`, `pr-01.html` a `pr-04.html` |
| | Guías y tutoriales | `guias.html` |
| | Preguntas frecuentes y contacto | `preguntas.html` |
| | Criterios de publicación y acceso | `criterios.html` |

Hay un único buscador por página: en Inicio, el buscador principal; en las demás páginas, dentro del menú.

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
| `assets/css/styles.css` | Estilos (sin dependencias externas). Los bloques «V4.0» y «V5.0» al final contienen la navegación, el Inicio por tareas y el menú desplegable |
| `assets/js/app.js` | Versión (`CONFIG`), menú desplegable, buscador (`SEARCH_INDEX`, funciona en todo formulario `form.search`) y redirección de anclas del Inicio anterior |
| `assets/js/prevision.js` | Flujograma ampliable, modelos y lista de verificación de Previsión de combustibles |
| `assets/img/` | Logotipo y flujogramas (tomados de los PDF de los procedimientos) |
| `documentos/procedimientos/` | PDF de PR-01 a PR-04, Protocolo y carpeta `prevision-combustibles/` (con README propio) |
| `documentos/modelos/` | Modelos Word y Excel editables |
| `documentos/planificacion-2027/` | Plan borrador y cronograma tentativo de la planificación 2027 (versiones para el portal, sin montos ni cantidades) |
| `documentos/tutoriales/` | Un subdirectorio por tutorial (video, PDF, subtítulos, portada). El video de hojas de entrada SAP no se enlaza hasta contar con una versión con datos protegidos |
| `documentos/criterios/` | Guía «Criterios de publicación, protección y acceso a la información» (PDF, versión 1.0) |
| `CHANGELOG.md` | Historial de versiones |
| `.nojekyll` | Indica a GitHub Pages que publique los archivos tal cual |


Todos los enlaces son relativos. El sitio funciona abriendo `index.html` en la computadora y publicado en GitHub Pages (rama `main`, carpeta raíz).

## Estructura común de cada página

Cada página repite el mismo esqueleto: encabezado (con la identificación «Portal de uso interno» y el botón «Menú»), panel de menú (`<aside class="side" id="menu">`), contenido (`<main>`) y pie con el enlace a los criterios de publicación. Dentro del contenido:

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
- **Publicación y acceso:** antes de subir un archivo, clasificarlo según `criterios.html`: publicación abierta, acceso restringido (solo se enlaza; queda en Google Drive o en el sistema institucional) o evaluación previa (no se sube sin revisión y autorización).
- **Seguridad:** no subir datos personales, correos internos, información presupuestal reservada, números reales de SAP, identificación de vehículos ni planillas con datos reales. Revisar metadatos (autor, comentarios) de Word, Excel y PDF. Lo subido queda en el historial aunque luego se borre.
- **Límite de la plataforma:** GitHub Pages publica el sitio en internet sin control de acceso. La leyenda «uso interno» orienta, pero no protege: la protección está en los permisos de cada recurso restringido.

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

## Actualización anual de topes (diciembre)

1. Descargar los montos límites del INE y guardarlos en `documentos/normativa/`.
2. En `pr-04.html`: cambiar `data-tope` y `data-anio` de `#tramos`, la nota de vigencia, la tabla de tramos (35 %, 65 % y 100 %) y el 20 % del art. 50.
3. Actualizar el PDF del PR-04, la tarjeta de `documentos.html` y las novedades del Inicio.

## Revisión de procedimientos

Al revisar un PR, cambiar la fecha en su ficha (`pr-0N.html`, etiqueta y «Última revisión») y en `documentos.html`.

## Verificación de enlaces

Corre sola el día 1 de cada mes y en cada publicación. A mano: `python3 herramientas/verificar_enlaces.py`.

## Cambios frecuentes

- **Seguimiento:** `seguimiento.html` enlaza al Registro SP V7 · Piloto en Google Sheets (desde el 4/12/2026). Para cambiar de planilla, reemplazar el enlace del botón «Abrir tablero de compras».
- **Dashboard de servicios:** en `servicios.html` y en los accesos directos del Inicio (buscar `docs.google.com`).
- **Accesos directos sugeridos del Inicio:** lista `quick__list` en `index.html`. Es una selección orientativa, no surge de estadísticas de uso.

## Previsión de combustibles

- Página: `prevision-combustibles.html`. Archivos y README propio en `documentos/procedimientos/prevision-combustibles/`.
- Desde V4.0 la página se edita directamente (incluye el menú y el índice «En esta página»). Desde V5.0 depende de «Planificación anual» en la ruta de navegación.
- La lista de verificación guarda solo el estado de las casillas en el navegador, separado por ejercicio (`localStorage`, claves `pc-checklist-AAAA` y `pc-checklist-year`).
- No subir planillas con datos reales de un ejercicio ni la versión interna de la guía.

## Cambios de V5.0 (resumen)

Inicio por tareas («¿Qué necesitás hacer?»), menú desplegable, buscador único, identificación como portal de uso interno, página de criterios de publicación y acceso, sección de fondos permanentes en preparación y planificación anual agrupada. Sin cambios en procedimientos, documentos, modelos, herramientas ni direcciones existentes. Detalle en `CHANGELOG.md`.
