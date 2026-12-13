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
