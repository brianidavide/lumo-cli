# Revisión de la traducción al español de lumo-cli v0.12.0

## Comprobaciones

La página contiene los 65 bloques del original inglés y los 5 de `blocchi-nuovi.md`, en ese orden. Los 70 identificadores son únicos y tienen contenido.

| Elemento | Resultado |
| --- | --- |
| Código y ejemplos | 12 bloques de código y 73 fragmentos entre comillas invertidas idénticos al original |
| Enlaces | 26 destinos en la página, incluidos 15 enlaces internos, y 11 en el índice. Todos coinciden con el original. |
| Menú | 9 enlaces en el menú completo. Los 4 del menú corto conservan las mismas etiquetas. |
| Preguntas frecuentes | Las 3 preguntas y sus respuestas coinciden palabra por palabra en la página, en FAQPage y en el índice. |
| Metadatos | 41 claves, contando las anidadas en cada objeto. Se conservan la estructura, los tipos, la versión, el precio, la moneda y las URL. |
| Título y descripción | 57 y 155 caracteres en el buscador. En Open Graph y Twitter, 57 y 154. La descripción de SoftwareApplication tiene 153 caracteres. |
| Prueba comparativa | Las 6 filas conservan las puntuaciones, el número de mensajes y los tiempos del original. |

`controlli.py` solo admite inglés e italiano para las comprobaciones lingüísticas. La revisión del español se hizo mediante lectura y cotejo con las fuentes. Para contar palabras y segmentos se usaron las funciones de extracción y segmentación del script. El recuento excluye encabezados, tablas, código y citas en bloque. En los metadatos abarca los títulos, las descripciones, el texto alternativo y el nombre de la descarga.

| Texto | Palabras | Segmentos |
| --- | ---: | ---: |
| Página | 1.843 | 167 |
| Metadatos | 157 | 14 |
| Índice | 328 | 25 |

## Registro y terminología

Se usa el tuteo en las instrucciones y el infinitivo en los botones. «Cuota» designa el límite del plan compartido con la aplicación web. Los «créditos de la API» distinguen el consumo asociado a una clave. «Claves de acceso» traduce *passkeys*, mientras que «tokens de sesión» designa los datos que la CLI recibe después del inicio de sesión. Los comandos, las teclas y la salida del terminal conservan su forma inglesa. El pie de página indica que los comandos, los mensajes y la ayuda están en inglés.

## Adaptaciones de redacción

- El título de la primera sesión distingue entre acceder a la cuenta e iniciar una sesión en el proyecto.
- En la demostración, «Repetir el ejemplo» se refiere a volver a ver el cambio en el archivo. «Repetir el cifrado» identifica la acción de la otra demostración.
- *Ring the bell* se traduce como «emitir una señal sonora». *Newline-delimited JSON* se describe como JSON con un registro por línea.
- En los metadatos, «por defecto» y «clave API» permiten conservar la diferencia entre el plan predeterminado y el consumo de créditos dentro del límite de caracteres.

La traducción no introduce afirmaciones adicionales. No quedan dudas sobre el texto de origen.

## Aggiornamento v0.16.1

Se revisaron los 10 bloques actualizados de la página, la descripción de SoftwareApplication y 3 líneas de `llms.txt` (presentación, datos y guía de plugins). Los otros 60 bloques se conservaron íntegros. En los 10 bloques revisados, los 2 bloques de código y los 63 fragmentos de código en línea coinciden con el inglés. Los 12 destinos de los enlaces de `llms.txt` coinciden con el original. Las 3 preguntas frecuentes y sus respuestas coinciden en los tres archivos.

| Texto | Palabras | Oraciones | Oraciones de más de 28 palabras |
| --- | ---: | ---: | ---: |
| 10 bloques de la página | 1.101 | 95 | 0 |
| Descripción de SoftwareApplication | 45 | 3 | 0 |
| 3 líneas de `llms.txt` | 146 | 10 | 0 |

El recuento excluye las tablas, los bloques de código y los destinos de los enlaces. Cada fragmento de código en línea cuenta como una palabra. El título de búsqueda tiene 57 caracteres y la descripción de búsqueda, 155. Como `controlli.py` solo admite inglés e italiano, el español se revisó mediante lectura y cotejo con el original.

Se mantuvo el tuteo. «Steers the current reply» se tradujo como «Lumo tiene en cuenta tu mensaje en el siguiente paso». Se usó «catálogo» para el lugar desde el que se instalan plugins y se conservó `marketplace` en los comandos. No quedan dudas de traducción.

## Aggiornamento v0.18 (benchmark)

Se revisaron siete bloques de la página y una línea de `llms.txt`. Los siete bloques suman 522 palabras y la línea del índice, 20. El recuento incluye las etiquetas de los enlaces, excluye la tabla y los destinos de los enlaces y cuenta cada fragmento de código en línea como una palabra. Los otros 65 bloques de la página conservan su texto. Las cuatro filas y las dos columnas de cifras coinciden con el original, con coma decimal en español.

Se mantuvo el tuteo en las instrucciones sobre la clave. «Nota a ciegas» es la nota que asigna cada evaluador sin saber qué agente entregó el trabajo. «Puesto medio» indica la posición en la clasificación. Los valores de la columna «Modelo y acceso» conservan la forma inglesa. Como `controlli.py` no admite español, la revisión lingüística se hizo por lectura y cotejo con el original. No quedan dudas de traducción.

## Aggiornamento 20/12 (benchmark 0.18)

Se cotejaron los dos bloques con el original inglés. El bloque de resultados tiene cuatro párrafos y una tabla con cuatro filas de datos. La hoja de ruta tiene dos párrafos. Se comprobaron los ocho valores numéricos de la tabla y el destino del enlace al README. Se mantuvieron el tono sobrio y los términos «nota a ciegas» y «puesto medio». La revisión lingüística se hizo por lectura, ya que `controlli.py` no admite español.

## Aggiornamento 21/12 (sito nuovo)

Los 105 bloques siguen el orden del inglés. Se mantiene el tuteo en las instrucciones y el infinitivo en los nombres de las tareas. «A ciegas» indica que el juez desconoce qué agente hizo el trabajo. En la revisión se comprobaron las reglas de aprobación, la cuota de mensajes y los comandos de actualización. `controlli.py` no admite español.
