# Portal Operativo de Compras · Versión 2

Portal de uso interno de la Gerencia de Suministros y Contrataciones (Compras Mantenimiento, División Limpieza y Gestión de Residuos, Intendencia de Montevideo) para orientar solicitudes, consultar procedimientos, descargar modelos y acceder al consumo de servicios.

El portal tiene carácter informativo y operativo. Ante diferencias, prevalecen la normativa vigente, los procedimientos aprobados y las actuaciones administrativas. SAP es el registro oficial.

> **Acceso público.** GitHub Pages no tiene control de acceso: cualquiera con el enlace puede ver el sitio y descargar sus archivos, y todo lo que se sube queda en el historial del repositorio. Publicar solo información apta para el público. Las planillas de Google Sheets enlazadas sí están restringidas por sus permisos de Drive.

## Estructura

| Archivo o carpeta | Contenido |
|---|---|
| `index.html` | Inicio: presentación, accesos, trabajo conjunto, orientación rápida |
| `procedimientos.html` | Catálogo PR-01 a PR-04 y comparación PR-01 / PR-02 |
| `pr-01.html` a `pr-04.html` | Ficha de cada procedimiento |
| `documentos.html` | Modelos Word, procedimientos PDF y Protocolo |
| `servicios.html` | Acceso al Dashboard de Cuentas Corrientes (Google Sheets) |
| `planificacion.html` | Planificación anual de adquisiciones 2027 (en preparación) |
| `prevision-combustibles.html` | Previsión de combustibles: procedimiento anual, flujograma, plantilla, memoria operativa y lista de verificación. Archivos en `documentos/procedimientos/prevision-combustibles/` (ver su README) |
| `guias.html` | Guías y tutoriales (video + PDF por procedimiento) |
| `seguimiento.html` | Seguimiento general de solicitudes y compras (enlace al Registro SP en Google Sheets) |
| `como-empezar.html`, `preguntas.html` | Ayuda: cómo empezar una solicitud, preguntas frecuentes y contacto |
| `assets/css/styles.css` | Estilos |
| `assets/js/app.js` | Menú en celular, buscador y datos editables |
| `assets/img/` | Logotipo y flujogramas (tomados de los PDF de los procedimientos) |
| `documentos/procedimientos/` | PDF de PR-01 a PR-04 y Protocolo |
| `documentos/modelos/` | Modelos Word editables |
| `.nojekyll` | Indica a GitHub Pages que publique los archivos tal cual |

Todos los enlaces son relativos. El sitio funciona abriendo `index.html` en la computadora y publicado en `https://USUARIO.github.io/portal.comprasyalmacenes/`.

## Cambios frecuentes

- **Reemplazar un PDF o un Word por una versión nueva:** subirlo con el mismo nombre en la misma carpeta. Si cambia el contenido (pasos, versión), hay que actualizar también la ficha HTML correspondiente.
- **Seguimiento:** `seguimiento.html` enlaza al Registro SP en Google Sheets. Para cambiar la planilla, reemplazar la URL del botón «Abrir el Registro» en esa página.
- **Cambiar el enlace del Dashboard:** en `servicios.html`, buscar `docs.google.com`.
- **Buscador:** lista `SEARCH_INDEX` en `assets/js/app.js`.
- **Menú:** está repetido en cada página HTML; si se cambia, hay que cambiarlo en todas.

## Agregar un tutorial

1. Crear la carpeta `documentos/tutoriales/<id>/` (id corto, sin espacios ni tildes; por ejemplo `alta-pedido-sap`) y poner ahí `<id>.mp4` (H.264 + AAC, menos de 50 MB), `<id>.pdf`, `portada.jpg` y, si hay, `<id>.vtt` con los subtítulos.
2. En `guias.html`, copiar la ficha `<article class="tut" ...>…</article>` y cambiar id, tema, título, descripción, rutas, duración y tamaño del PDF (la plantilla está comentada en la página).
3. Agregar una entrada en `SEARCH_INDEX` de `assets/js/app.js` con `u: "guias.html#<id>"`.
4. Antes de publicar: comprobar que el video se reproduzca y el PDF abra, y que no se vean nombres, correos, usuarios ni otros datos internos. El enlace directo queda como `guias.html#<id>`.

## Previsión de combustibles

- Página: `prevision-combustibles.html`. Archivos y README propio en `documentos/procedimientos/prevision-combustibles/`.
- La lista de verificación guarda solo el estado de las casillas en el navegador, separado por ejercicio (`localStorage`, claves `pc-checklist-AAAA` y `pc-checklist-year`); el código está en `assets/js/prevision.js`.
- No subir planillas con datos reales de un ejercicio ni la versión interna de la guía: el repositorio es público y lo subido queda en el historial.
