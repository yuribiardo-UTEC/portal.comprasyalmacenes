# Previsión anual de combustibles

**Versión 1.1 · Diciembre de 2026**
División Limpieza y Gestión de Residuos · Departamento de Desarrollo Ambiental · Intendencia de Montevideo

> Guía de referencia. No sustituye el instructivo oficial de CONVE. **Consultar siempre el instructivo vigente del ejercicio.**

Sección del portal: `prevision-combustibles.html`.

## Qué es este procedimiento

Cada año CONVE (Servicio de Gestión de Flota) solicita a los departamentos la previsión de consumo de combustible del ejercicio siguiente para el contrato marco de compra. La División recopila la previsión de sus unidades en la planilla oficial, la verifica, identifica los datos presupuestales pendientes para que las áreas competentes los completen antes de la remisión a CONVE, y la remite por expediente para que se integre al expediente departamental.

## Archivos publicados

| Archivo | Para qué sirve |
|---|---|
| `guia/Guia_Operativa_Prevision_Anual_Combustibles.pdf` | Guía, **versión pública**: objeto y alcance, flujograma, paso a paso, memoria 2027 (síntesis), lecciones aprendidas y lista de verificación. |
| `recursos/Flujograma_Prevision_Anual_Combustibles.svg` | Flujograma para ver en el portal (escalable). |
| `recursos/Flujograma_Prevision_Anual_Combustibles.png` | Misma imagen en alta resolución, para documentos o presentaciones. |
| `recursos/Flujograma_Prevision_Anual_Combustibles.webp` | Versión liviana de la imagen. |
| `herramientas/Plantilla_Control_Prevision_Anual_Combustibles.xlsx` | Planilla de seguimiento vacía: registra cada respuesta, calcula variaciones e importes y marca alertas. No reemplaza la planilla oficial de CONVE. |
| `historico/Memoria_Operativa_2027.md` | Síntesis pública de la experiencia del ejercicio 2027. |
| `Kit_Publico_Prevision_Anual_Combustibles_v1.1.zip` | Todos los archivos anteriores en un solo paquete. |

## Qué no se publica

- La versión interna de la guía (v1.0), porque su sección D incluye expedientes, cantidades consolidadas, códigos de unidad y situaciones particulares.
- `Caso_Referencia_Prevision_Combustibles_2027.xlsx`: contiene nombres, matrículas, números de caja, cantidades e importes por unidad. Se conserva en la carpeta interna de la unidad.
- El kit operativo original (v1.0), porque incluye el caso de referencia.

No agregar a esta carpeta planillas con datos reales de un ejercicio, correos, nombres de funcionarios, matrículas, números de vales ni códigos presupuestales. El portal está en GitHub Pages y es accesible al público; todo lo que se sube queda en el historial del repositorio.

## Orden recomendado de consulta

1. Flujograma: para entender el proceso de un vistazo.
2. Guía, secciones C (paso a paso) y F (lista de verificación). La lista también está en la página, para marcar en línea.
3. Guía, secciones D (memoria) y E (lecciones aprendidas).
4. Plantilla de control: para trabajar.

## Cómo reutilizar la plantilla en el próximo ejercicio

1. Descargarla y guardarla con el año en el nombre (por ejemplo, `Control_Prevision_2028.xlsx`).
2. En «Parámetros», cargar el ejercicio, los precios por litro de la planilla oficial, el umbral de variación y los plazos. «Gas Oil Especial» y los vales de gasoil usan el precio del gasoil: si la planilla oficial trae otro precio, ajustarlo en la fila.
3. En «Unidades», cargar las unidades alcanzadas y sus responsables.
4. En «Seguimiento», registrar cada respuesta (una fila por unidad y combustible). Las celdas amarillas son de carga y las grises se calculan solas.
5. Revisar las alertas (una fila puede mostrar varias) y la hoja «Resumen» antes de pasar los datos a la planilla oficial.
6. Seguir la lista de verificación (guía, sección F, o la lista interactiva de la página) en cada etapa.

## Agregar la memoria de un nuevo ejercicio

1. Crear `historico/Memoria_Operativa_AAAA.md` siguiendo la estructura de la de 2027 (cómo se organizó, metodología, dificultades, criterios, controles, mejoras, estado al cierre), sin datos operativos específicos.
2. En `prevision-combustibles.html`, copiar el bloque `<article class="memo" ...>` del ejercicio 2027 (la plantilla está comentada en la página) y completarlo. Dejar el ejercicio más reciente primero.
3. Actualizar la versión y la fecha en la guía, el flujograma y este archivo, y regenerar el kit ZIP.

Los criterios acordados para un ejercicio (por ejemplo, mantener lo solicitado el año anterior para unidades sin dato) **no son reglas automáticas**: deben acordarse y documentarse de nuevo cada año.

## Cambios de la versión 1.1 (diciembre de 2026)

- Flujograma: el seguimiento de unidades que no responden ya no queda en un circuito indefinido; al vencer el plazo, el proceso sigue en el paso 8 (coordinar criterios para faltantes).
- Flujograma y guía: identificar la información presupuestal pendiente no autoriza a omitirla; debe completarse antes de la remisión a CONVE.
- Guía: versión pública, con la memoria 2027 sintetizada sin datos operativos y sin afirmar actuaciones que no están acreditadas en las fuentes.
- Plantilla: la columna «Alerta» muestra todas las alertas de la fila, no solo la primera.
- Se agregó la imagen en formato WebP.
