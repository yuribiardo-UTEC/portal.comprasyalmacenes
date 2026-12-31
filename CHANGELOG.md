# Historial de versiones

## Actualización del 31 de diciembre de 2026

- Modelos y documentos: «Planilla descargable para realizar los Estudios Técnicos» (`documentos/modelos/EstudioTecnico_Plantilla.xlsx`), plantilla vacía para diez posiciones.

## HITO · V5.1 · 26 de diciembre de 2026

Primera actualización anual de topes y primera revisión con fecha a la vista. Detalle y referencias en `HITOS.md`.

- **Topes TOCAF 2027:** PR-04 (página y PDF) pasa de $ 1.024.000 a $ 1.076.000. Tramos: $ 376.600 (35 %), $ 699.400 (65 %) y $ 215.200 (20 %, art. 50). Fuente: INE, 11/12/2026. El PDF pasa a versión 1.1; no cambian los criterios.
- **Consulta de tramo** en PR-04: se escribe el monto y se marca la fila que corresponde. No guarda ni envía datos.
- **Fecha de revisión** en PR-01 a PR-04 (23/12/2026) y autoría al final del pie.
- **Accesos ilustrados** en el Inicio: dibujos isométricos propios, generados con `herramientas/ilustraciones.py`.
- **Novedades** y circuito de compra en el Inicio, con animaciones breves que respetan la opción «reducir movimiento».
- **Verificación mensual de enlaces** (`herramientas/verificar_enlaces.py` y `.github/workflows/verificar-enlaces.yml`).
- **Encabezado:** isotipo oficial de la IM en blanco, sin recuadro ni escudo; el nombre del portal pasa a verse también en el celular. Pendiente: archivo original y conformidad del Área Creativa de la IM.
- Buscador: se quita una entrada duplicada (flujograma SP) y se corrige una que apuntaba a una sección inexistente.
- Documento nuevo: montos límites 2027 del INE, en `documentos/normativa/`.

## V5.0 · actualización del 4 de diciembre de 2026

- Seguimiento: el flujograma «Desde la SP hasta la adjudicación» reemplaza el aviso «En construcción» (PDF en `documentos/seguimiento/` e imagen en la página).
- Consultar el estado de una compra: el botón del tablero apunta al Registro SP V7 · Piloto y la sección se identifica como piloto. La planilla anterior deja de enlazarse desde el portal (no se modificó ni se borró).

## V5.0 · 3 de diciembre de 2026

Rediseño de la presentación y la navegación para el trabajo diario. Sin cambios en procedimientos, PDF, modelos, plantillas, tutoriales, herramientas, enlaces a Google Sheets ni direcciones de páginas (verificado por SHA-256 e inventario de enlaces).

- Inicio organizado en «¿Qué necesitás hacer?» con seis accesos: solicitar una compra, utilizar un servicio contratado, consultar el estado de una compra, fondos permanentes, documentos y modelos, y planificación anual.
- Procedimientos, tutoriales, preguntas frecuentes y contacto pasan a recursos complementarios al pie del Inicio.
- El menú lateral pasa a un panel desplegable (botón «Menú») en todas las páginas. Se cierra con Escape o con un clic fuera.
- Un único buscador por página.
- Encabezado con la identificación «Portal de uso interno» y nota institucional en el Inicio. Pie con versión resumida y enlace a «Criterios de publicación, protección y acceso a la información».
- Páginas nuevas: `criterios.html` (finalidad, tipos de información, límites de la plataforma, marco normativo; documento completo pendiente de validación) y `fondos-permanentes.html` (en preparación, sin procedimiento).
- «Planificación anual» agrupa las adquisiciones planificadas 2027 y la previsión de combustibles.
- «Servicios contratados» suma accesos a PR-03, al tutorial de hojas de entrada y al control de ejecución.
- «Cómo trabajamos juntos» pasa del Inicio a «Cómo empezar una solicitud». Se retiran del Inicio los accesos directos sugeridos y la tabla «¿Por dónde empiezo?» (sus destinos siguen accesibles en uno o dos clics).
- Guía «Criterios de publicación, protección y acceso a la información», versión 1.0 (PDF), publicada en `documentos/criterios/` y enlazada desde `criterios.html`.
- Tutorial de hojas de entrada SAP: la guía PDF se reemplazó por una versión con los datos de ejemplo protegidos (números de pedido, hojas, documentos y servicio, identificación de vehículos e importes). El video se retiró del portal hasta contar con una versión protegida; el archivo se conserva sin enlace.
- Se retiraron de la raíz los archivos de versiones anteriores que ninguna página enlazaba (`PR-01.pdf`, `PR-02.pdf`, `PR-03.pdf`, `protocolo.pdf`, `RET-Servicios.docx`, `app.js`, `styles.css`, `flujograma-pr0*.png`, `logo-im.png`). Las versiones vigentes siguen en `documentos/`.
- Compatibilidad: los enlaces antiguos `index.html#juntos`, `#por-donde` y `#sobre` redirigen a su nueva ubicación.

## V4.0 · actualización del 1 de diciembre de 2026

- Planificación anual de adquisiciones 2027: sección «Plan borrador y cronograma» con el Plan de Adquisiciones 2027 · Mantenimiento de Flota (Word) y el Cronograma tentativo de centralizadas planificadas 2027 (PDF), en `documentos/planificacion-2027/`. Versiones para el portal: sin el monto de la base 2026, sin la cantidad estimada de pastillas de freno y sin la mención a licencias.

## V4.0 — 1 de diciembre de 2026

Reorganización de la arquitectura de información, la presentación y la navegación. Principio: menos información a primera vista, toda la información disponible cuando se necesita.

**Sin cambios:** procedimientos, PDF, instructivos, modelos, plantillas Excel, fórmulas, enlaces a Google Drive y Google Sheets, recursos externos, criterios operativos, antecedentes y funcionalidades. Ningún archivo de documento fue modificado (verificado por SHA-256) y ninguna dirección de página cambió.

Cambios:

- Nombre del sitio: «Portal de Compras y Almacenes» (antes «Portal Operativo de Compras»). Versión V4.0 en encabezado, pie y `CONFIG.version`.
- Menú agrupado por tarea: Inicio · Procesos anuales · Trámites de compra · Seguimiento · Consulta y ayuda. La sección actual queda marcada; las fichas PR-01 a PR-04 marcan «Procedimientos».
- Se quitó del menú lateral el recuadro «Trabajo compartido»; su contenido está en Inicio, «Cómo trabajamos juntos».
- Inicio: presentación breve, buscador principal, accesos agrupados en cuatro bloques con descripción, accesos directos sugeridos (selección orientativa), «¿Por dónde empiezo?» y «Cómo trabajamos juntos» (detalle de roles desplegable). Se eliminó el bloque decorativo «Mantenimiento + Compras»; su texto se conserva en «Cómo trabajamos juntos».
- Fichas PR-01 a PR-04: botón al PDF completo debajo de los datos clave, índice «En esta página» y bloque «Relacionados». El contenido de las fichas no cambió.
- Procedimientos: tabla «Vista rápida» (cuándo usar cada procedimiento, herramientas y PDF).
- Índice «En esta página» en Previsión de combustibles, Seguimiento, Servicios, Cómo empezar y Modelos y documentos.
- Buscador: funciona en varios formularios por página; nuevas entradas para secciones de Previsión de combustibles, tablero V7 e ítems críticos.
- Pie: texto de acceso público reformulado sin cambiar su alcance.
- Documentación: README reescrito (objetivos, organización, criterios de mantenimiento, cómo agregar procedimientos) y este CHANGELOG.

## V3 — noviembre de 2026

- Seguimiento de Compras de Artículos con tablero V7, ítems críticos y flujograma en construcción.
- Planificación anual de adquisiciones 2027 (en preparación).
- Guías y tutoriales: hojas de entrada de servicios en SAP.
- Previsión de combustibles v1.2: guía pública, flujograma, plantilla, memoria 2027, lista de verificación por ejercicio, cronograma, modelos y kit.
- Auditoría de accesibilidad y correcciones generales.

## V2 y anteriores

Fichas PR-01 a PR-04, modelos y Dashboard de Cuentas Corrientes.
