## hero.title

lumo-cli, un agente de terminal no oficial para Proton Lumo

## hero.lead

lumo-cli es un proyecto independiente, sin afiliación con Proton. Con tu plan de Lumo o una clave de la API de Lumo puedes leer y editar archivos del proyecto, buscar en el código y ejecutar comandos. Esta guía corresponde a la versión v0.12.0.

## hero.install

[Instalar en Linux, macOS o Windows](#installtitle)

## a11y.skip

Saltar al contenido

## nav.label

Secciones de la página

## nav.menu

Secciones

## nav.sections

[Primera sesión](#starttitle) · [Permisos](#permissionstitle) · [Datos y almacenamiento](#datatitle) · [FAQ](#faqtitle)

## nav.language

Idioma de la página

## nav.current

Español

## lang.unavailable

Traducción pendiente

## copy.button

Copiar al portapapeles

## copy.done

Copiado al portapapeles

## copy.failed

No se ha podido copiar. Selecciona el texto y cópialo manualmente.

## install.title

Instalar lumo-cli

## install.tabs

npm · Archivo · Código fuente

## install.npm

Instala el paquete publicado en npm con Node.js 22 o posterior.

```sh
npm install -g @brianidavide/lumo-cli
```

## install.binary

Para instalarlo sin Node.js, [descarga el archivo de la versión v0.12.0 para tu sistema](https://github.com/brianidavide/lumo-cli/releases/latest).

| Sistema | Terminación del nombre del archivo |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| Windows x64 | `windows-x64.zip` |

Descomprime el archivo. Coloca `lumo-cli` (`lumo-cli.exe` en Windows) en un directorio incluido en PATH. Si macOS bloquea el primer inicio, ejecuta este comando desde la carpeta del ejecutable.

```sh
xattr -d com.apple.quarantine lumo-cli
```

## install.source

Compila esta versión a partir del código fuente con Node.js 22 o posterior.

```sh
git clone --branch v0.12.0 https://github.com/brianidavide/lumo-cli.git
cd lumo-cli
npm install
npm run build
npm link
```

## start.title

Acceder a tu cuenta e iniciar una sesión en el proyecto

## start.login

Inicia sesión en tu cuenta desde la carpeta del proyecto.

```sh
lumo-cli login
```

Abre el enlace en cualquier dispositivo. Vuelve al terminal después de iniciar sesión. Si el tiempo de espera de la CLI se agota al cabo de diez minutos, ejecuta de nuevo el comando.

## start.run

Comprueba los modelos y, si usas un plan de Lumo, los mensajes que te quedan. Después, inicia una sesión.

```sh
lumo-cli status
lumo-cli
```

Escribe mientras Lumo trabaja. Con Enter, Lumo tiene en cuenta tu mensaje en el siguiente paso. Si hay una herramienta en curso, Lumo espera a que termine. Si la respuesta termina antes, el mensaje pasa a ser la siguiente petición. Alt+Enter lo deja en cola para la próxima respuesta. Esc detiene la respuesta en curso.

El terminal muestra tablas Markdown y bloques de código. Ctrl+V adjunta una imagen del portapapeles (Linux necesita `wl-paste` o `xclip`). Los textos largos que pegues se muestran plegados en pantalla y llegan completos a Lumo. El título del terminal indica si hay actividad. De forma predeterminada, el terminal emite una señal sonora cuando una respuesta tarda más de diez segundos.

## example.title

Ejemplo de aprobación de un cambio en un archivo

## example.edit

Supongamos que `README.md` solo contiene `# Setup`. Introduce esta petición en modo `ask`.

```text
Change the README.md heading from “Setup” to “Installation”.
```

La CLI muestra el cambio y pide permiso.

```text
  @@ -1,1 +1,1 @@
  -# Setup
  +# Installation
? Allow edit README.md ? [y]es / [n]o / [a]lways for edit / [f] always for this file / [s]ave as a rule:
```

## demo.hint

Pulsa «y» para aplicar el cambio o «n» para rechazarlo. Cambia de modo para ver cuándo pide permiso la CLI.

## demo.keys

Teclas para autorizar cambios

## demo.replay

Repetir el ejemplo

## demo.mode

| Modo actual | Etiqueta del botón |
| --- | --- |
| ask | Cambiar de ask a auto-edit |
| auto-edit | Cambiar de auto-edit a yolo |
| yolo | Cambiar de yolo a plan |
| plan | Cambiar de plan a ask |

## work.files

Adjunta documentos PDF o archivos de Office (DOCX, ODT, XLSX, ODS o RTF) con `@path`. La CLI extrae el texto y puede leer varios archivos a la vez. Puede aplicar varios cambios a un archivo en una sola llamada. Guarda los documentos en Markdown y Word, y en PDF si lo pides. Guarda las diapositivas en PowerPoint y las imágenes generadas en `./lumo-images/`.

Para un trabajo de redacción, pide a Lumo que lea dos borradores, compare lo que afirman y guarde un resumen. Para investigar, Lumo puede buscar en la web a través de Proton. Las peticiones locales de `fetch_url` pueden acceder a localhost y a direcciones de redes privadas.

El razonamiento está activado de forma predeterminada en todas las peticiones. Usa `/thinking` para desactivarlo. En los trabajos de varios pasos, Lumo muestra su lista de tareas (`todo_write`) en el terminal. Los comandos que tardan en terminar, como los de compilación, pueden ejecutarse en segundo plano. Las tareas en segundo plano se detienen al salir de la CLI.

## work.schedules

En Linux o macOS, ejecuta este comando desde la carpeta del proyecto para pedir que se actualice TODO.md a las 9 de la mañana de lunes a viernes.

```sh
lumo-cli schedule add "0 9 * * 1-5" -p "Read the open TODOs and update TODO.md" --name todo
```

Las tareas programadas usan tu plan de Lumo. Las inicia crontab o, en su defecto, un temporizador de usuario de systemd en Linux. El modo predeterminado `auto-edit` permite modificar el proyecto. Usa `--mode plan` para trabajar en modo de solo lectura. Las tareas sin supervisión rechazan los comandos de shell, las operaciones de red de las herramientas y cualquier acción que requiera aprobación.

## permissions.title

Elige qué puede modificar Lumo

## permissions.modes

Pulsa Shift+Tab o usa `/mode` para cambiar de modo durante una sesión.

| Modo | Herramientas locales |
| --- | --- |
| `ask` (predeterminado) | Lee archivos. Pide permiso antes de hacer cambios o ejecutar comandos de shell. |
| `auto-edit` | Hace cambios ordinarios. Pide permiso antes de ejecutar comandos de shell. |
| `yolo` | Omite las solicitudes de aprobación integradas y señala las acciones de riesgo en la salida. |
| `plan` | Lee y realiza búsquedas. |

## permissions.try

Elige un modo para volver a probar las mismas seis llamadas a herramientas.

## permissions.web

Añadir contenido de la web a esta sesión.

## permissions.guards

En `ask` y `auto-edit`, las acciones marcadas requieren aprobación incluso con una regla `allow`. Entre ellas están las subidas de archivos, las peticiones a direcciones privadas, `git push` y los comandos de administrador. También se incluyen el acceso a credenciales o archivos `.env` y los cambios fuera del proyecto. Si nadie puede aprobarlas, la CLI rechaza estas acciones. Estos controles no aíslan el shell.

Si una sesión recibe contenido externo que no es de confianza, `auto-edit` pide permiso antes de realizar más acciones. La CLI elimina los caracteres de control invisibles de los archivos externos y de los resultados de MCP.

## permissions.rules

Cuando la CLI pide permiso para una acción ordinaria, `s` guarda una regla de autorización en `.lumo/settings.local.json` para futuras sesiones. En las reglas de permisos de Claude Code, `deny` tiene prioridad sobre `ask`, y `ask` sobre `allow`. Una regla `ask` explícita o un hook pueden exigir aprobación incluso en `yolo`.

## permissions.trust

Ejecuta `lumo-cli trust` en la carpeta del proyecto para activar sus hooks y sus reglas de autorización. Las reglas ask y deny se aplican incluso antes.

## data.title

Qué se envía a Lumo y qué se guarda en disco

## data.machine

En este equipo

## data.lumo

Enviado a Lumo

## data.network

En una sesión de Lumo, las herramientas de archivos y de shell se ejecutan localmente y envían sus resultados a Lumo. Para cada petición de chat, la CLI cifra el contenido de los mensajes con una nueva clave AES-GCM y cifra esa clave para Lumo.

Las definiciones de las herramientas, incluidas las de MCP, se transmiten fuera del contenido cifrado. Evita incluir secretos en ellas. Los hooks y los servidores MCP pueden contactar con otros servicios. [Notas sobre el protocolo (en italiano)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/protocollo-lumo.md)

## data.providers

Con `--provider`, el servicio compatible con OpenAI que elijas recibe los mensajes y los resultados de las herramientas en JSON sin el cifrado de mensajes de Lumo. Por ejemplo, estos comandos enumeran los modelos de Ollama e inician una sesión.

```sh
lumo-cli models --provider ollama
lumo-cli --provider ollama -m qwen3:8b
```

Configura los servicios personalizados en `~/.config/lumo-cli/providers.json`. Las herramientas locales requieren un modelo que admita llamadas a herramientas. Con otro proveedor no están disponibles la cuota de Lumo, la búsqueda web, la generación de imágenes ni las tareas que se pueden reanudar.

## data.history

De forma predeterminada, la CLI guarda la sesión en JSON sin cifrar en `~/.config/lumo-cli/sessions/` después de cada paso. Tras un cierre inesperado, `-r <session-id>` reanuda la sesión desde el último paso guardado. Si se pierde la conexión con Lumo, la CLI vuelve a intentar ese paso durante unos dos minutos. Esc interrumpe la espera.

Las sesiones no se sincronizan con la aplicación web. Inicia la sesión con `--no-save` para evitar que se guarde la conversación. Asigna un nombre a la sesión con `-n` o `/rename`. Reanuda la última sesión de esta carpeta con `-c`.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

La exportación usa Markdown de forma predeterminada. Lumo puede buscar y leer sesiones anteriores de esta carpeta. Al iniciar una sesión, recupera de `~/.config/lumo-cli/projects/<project>/memory/` las decisiones y preferencias del proyecto. Usa `/memory` para consultarlas.

Para consultar las instrucciones compartidas, Lumo lee `LUMO.md` (o `CLAUDE.md`) y `AGENTS.md` desde la raíz del repositorio hasta la carpeta de trabajo. Ejecuta `/init` para crear un primer archivo `LUMO.md`.

## integrations.title

Integraciones con Claude Code, Proton Mail y editores

## integrations.claude

lumo-cli lee los formatos de Claude Code para hooks, servidores MCP, subagentes, comandos de barra, permisos y plugins. También carga Agent Skills. Los plugins instalados en Claude Code permanecen desactivados en lumo-cli salvo que los actives con `--claude-plugins` o con el ajuste `claudePlugins`.

Para instalar un plugin directamente, usa `lumo-cli plugin add owner/repo`. Para instalarlo desde un catálogo, ejecuta `lumo-cli plugin marketplace add owner/repo` y después `lumo-cli plugin add name@marketplace`. De forma predeterminada, los plugins instalados desde Git se actualizan una vez al día al iniciar una sesión interactiva. El manifiesto opcional `.lumo-plugin/plugin.json` contiene los ajustes para lumo-cli.

Los 15 plugins de Proton incluidos contienen 68 habilidades de las aplicaciones de Lumo. Todos los plugins están desactivados inicialmente. Puedes ver la lista con `lumo-cli proton-plugins` o activar uno con `lumo-cli proton-plugins enable engineering`.

Usa `lumo-cli mcp list` para consultar los servidores y `lumo-cli mcp login <name>` para autenticarte mediante OAuth en el navegador. Cuando los servidores ofrecen muchas herramientas, Lumo puede buscarlas y activarlas cuando las necesita.

## integrations.mail

Ejecuta `lumo-cli mcp add proton-mail`. Cuando se te solicite, introduce el nombre de usuario y la contraseña de Proton Mail Bridge. Bridge descifra el correo en este equipo. Lumo puede enumerar, buscar y leer mensajes. La CLI trata el correo como contenido externo. En `ask` y `auto-edit`, la CLI pide permiso cada vez que envías un mensaje. En `yolo` omite esa solicitud.

## integrations.zed

Zed y otros editores compatibles con Agent Client Protocol (ACP) ejecutan `lumo-cli --acp` mediante la entrada y la salida estándar. Inicia sesión una vez en un terminal y añade la entrada de Lumo al archivo `settings.json` de Zed.

```json
{
  "agent_servers": {
    "Lumo": { "command": "lumo-cli", "args": ["--acp"] }
  }
}
```

## integrations.hosts

Los programas que usan el formato JSON de Claude Code con un registro por línea pueden iniciar la CLI con estas opciones.

```sh
lumo-cli --input-format stream-json --output-format stream-json
```

[Ejemplo de configuración de Reasonance](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/integrations/reasonance/lumo.json)

## quota.title

Modelos, cuota y créditos de la API

## quota.models

`lumo-max` es el modelo predeterminado. Si usas un plan, la línea de estado muestra por separado los saldos de Max y Lite. `lumo-lite`, `apertus-15`, `lumo-preview` y `auto` consumen la cuota de Lite. La disponibilidad de Preview puede variar. Lite describe las imágenes nuevas para Max. Cada paso con imágenes nuevas consume un mensaje de Lite. La generación de imágenes tiene una cuota aparte.

## quota.apikey

Si has iniciado sesión con tu plan, `lumo-cli keys` muestra las claves y sus fechas de caducidad. `lumo-cli keys create "laptop"` muestra una nueva clave una sola vez y `lumo-cli keys delete laptop` la elimina. Para pasar del plan predeterminado a los créditos de la API, guarda una clave con `lumo-cli keys add` y selecciónala con `lumo-cli --auth api-key`. La clave queda oculta mientras la introduces. El comando también puede leerla por una tubería. `lumo-cli keys forget` elimina de este equipo la clave guardada.

Con una clave, la línea de estado muestra los créditos de la API consumidos en la sesión. Si has iniciado sesión con tu plan, también muestra el saldo restante o el gasto del mes, según los datos que facilite Proton. Consulta el gasto del mes con `lumo-cli status`.

## quota.rounds

Con un plan, cada ronda consume un mensaje, incluido cada paso de un subagente. Cada título automático consume un mensaje de Lite. Usa `--no-title` para omitir los títulos. Introduce `/limits` para comprobar el saldo del plan.

Lumo usa herramientas hasta que puede responder. De forma predeterminada, no hay límite de pasos. Se detiene en la quinta llamada idéntica con el mismo resultado. También se detiene si los mensajes restantes del plan llegan a la reserva o quedan por debajo de ella. La reserva predeterminada es de 50 mensajes. En una sesión interactiva, la CLI te pregunta si quieres continuar. Ajusta la reserva con `--quota-reserve <n>` o fija un límite de pasos con `--max-turns <n>`.

Lumo continúa las respuestas que se cortan al llegar al límite de longitud. La línea de estado muestra cuánto contexto se ha utilizado, incluidas las imágenes. De forma predeterminada, al llegar al 85 %, la CLI borra las imágenes y los resultados de herramientas antiguos sin consumir mensajes. Si hace falta, resume los intercambios anteriores y conserva la petición y los últimos pasos. El resumen consume un mensaje del plan. Si un paso sigue superando la ventana de contexto, la CLI libera espacio y vuelve a intentarlo. Durante la sesión, `read_output` recupera las partes omitidas de los resultados largos.

## quota.try

Repetir petición

## quota.limits

El proyecto advierte que un uso muy superior al habitual puede considerarse excesivo. Los cambios en el servicio pueden interrumpir el funcionamiento de la CLI. [Hoja de ruta del proyecto](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Si usas un plan, valora la última respuesta con `/feedback up` o `/feedback down`. Proton solo recibe la petición y la respuesta con tu consentimiento. Usa `/sign on` para añadir a Lumo como coautor en los comandos `git commit` simples.

## benchmark.title

Comparativa de agentes

## benchmark.caption

La tabla compara la nota media de la evaluación a ciegas y el puesto medio de cuatro agentes en diez tareas e indica sus modelos y formas de acceso.

## benchmark.results

Cada agente recibe la misma petición y los mismos archivos en una carpeta nueva, sin límite de tiempo ni de pasos. Las comprobaciones automáticas dependen de la tarea. Por ejemplo, se ejecutan pruebas ocultas o se miden páginas con el ancho de pantalla de un móvil. Claude Code y Codex examinan por separado los resultados anonimizados en orden aleatorio, los puntúan del 0 al 10 y los clasifican. Cada ejecución deja un registro del razonamiento del agente, sus llamadas a herramientas y los resultados.

| Agente | Nota a ciegas (0–10) | Puesto medio | Modelo y acceso |
| --- | ---: | ---: | --- |
| Claude Code 2.1.353 | 8,9 | 1,9 | Opus |
| lumo-cli 0.18.1 | 8,6 | 2,2 | `lumo-max`, Lumo plan |
| Codex CLI 0.179.0 | 8,3 | 2,5 | gpt-6.2-astra, effort high |
| Lumo Code 0.6.10 (Proton) | 7,3 | 3,4 | `lumo-max`, Lumo API key |

La comparativa del 20 de diciembre de 2026 abarcó diez tareas. Cada agente realizó cada tarea dos veces. Según la nota media de los dos evaluadores, lumo-cli quedó segundo, por detrás de Claude Code y por delante de Codex y Lumo Code. Fue la primera vez que lumo-cli superó a Codex. En la comparación entre tres agentes, lumo-cli 0.17.1 obtuvo una media de 7,9. La versión 0.17.2 obtuvo un 8,0 y, al repetir la prueba, un 8,3. En la comparación entre cuatro agentes, la versión 0.17.2 obtuvo un 8,1 y la 0.18.1, un 8,6.

Los evaluadores detectaron una media mal calculada en el informe de lumo-cli y un pie de figura que indicaba una categoría equivocada. En el panel encontraron cifras escritas directamente en el código. Con unos 23 minutos para las diez tareas, lumo-cli siguió siendo el agente más lento. Claude Code dio un 8,4 a lumo-cli y un 7,1 a Codex. Codex se dio un 9,4 y puntuó a lumo-cli con un 8,8. La comparativa reutilizó las dos ejecuciones de Claude Code y las dos de Codex del 18 de diciembre, además de una de Lumo Code del 19 de diciembre.

[Método y resultados completos de la comparativa](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md#benchmark)

## benchmark.roadmap.title

Hoja de ruta de la comparativa

## benchmark.roadmap

La versión 0.17.2 incorporó comprobaciones antes de dar el trabajo por terminado y mediciones de páginas a partir de 320 píxeles de ancho. La versión 0.18 conserva notas de trabajo entre pasos, agrupa llamadas independientes a herramientas en una misma respuesta y avisa cuando se repite una llamada.

El proyecto prevé contrastar las cifras y las afirmaciones con los cálculos, reducir los pasos y el tiempo que requieren las tareas largas y mejorar la forma en que Lumo lee las imágenes. El proyecto nunca adapta los cambios a las tareas de la prueba. Solo conserva cambios generales si las notas a ciegas se mantienen o mejoran.

## faq.title

Preguntas frecuentes

## faq.cost.question

¿Cuesta dinero lumo-cli o requiere créditos de la API?

## faq.cost.answer

La CLI es gratuita y de código abierto. De forma predeterminada, comparte la cuota del plan con la aplicación web de Lumo. Si usas una clave de la API de Lumo, consumes créditos de la API.

## faq.password.question

¿Quién gestiona mi contraseña de Proton?

## faq.password.answer

Inicias sesión con Proton en un navegador. Proton gestiona tu contraseña, la autenticación de dos factores y las claves de acceso. La CLI recibe los tokens de sesión.

## faq.tokens.question

¿Dónde guarda la CLI mis tokens de inicio de sesión?

## faq.tokens.answer

La CLI usa macOS Keychain o Linux Secret Service cuando están disponibles. En Windows o si no hay un llavero, guarda los tokens en ~/.config/lumo-cli/session.json. Si guardas una clave de la API de Lumo, la CLI usa el mismo almacén y, si guarda los datos en un archivo, usa api-key.json. Ejecuta lumo-cli status para consultar qué almacén se usa.

## footer.install

[Instala lumo-cli en tu sistema.](#installtitle)

## footer.project

Ejecuta `lumo-cli --version` para ver la versión instalada o `lumo-cli update --check` para comprobar si hay una más reciente. `lumo-cli update` sustituye el ejecutable independiente o muestra el comando de npm. Los comandos, los mensajes y la ayuda de la CLI están en inglés.

[Código fuente](https://github.com/brianidavide/lumo-cli) · [Referencia de comandos de v0.12.0](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md) · [Versiones](https://github.com/brianidavide/lumo-cli/releases) · [Informar de un problema](https://github.com/brianidavide/lumo-cli/issues) · [Guía de contribución](https://github.com/brianidavide/lumo-cli/blob/main/CONTRIBUTING.md) · [Licencia GPL-3.0-only](https://github.com/brianidavide/lumo-cli/blob/main/LICENSE)

## nav.all

[Instalar lumo-cli](#installtitle) · [Primera sesión](#starttitle) · [Ejemplo de edición](#exampletitle) · [Permisos](#permissionstitle) · [Datos y almacenamiento](#datatitle) · [Integraciones](#integrationstitle) · [Modelos y cuota](#quotatitle) · [Comparativa de agentes](#benchmarktitle) · [FAQ](#faqtitle)

## data.replay

Repetir el cifrado

## notfound.title

Página no encontrada

## notfound.text

Esta dirección no existe en el sitio de lumo-cli. Vuelve a la página de inicio o elige un idioma.

## notfound.home

Volver al inicio

## status.grade

Nota a ciegas

## status.rank

{posto} de {totale}

## status.unofficial

No oficial

## status.link

Ver comparativa

## benchmark.lead

Cada agente recibe la misma petición en una carpeta nueva, sin límite de tiempo. Los jueces puntúan a ciegas.

## benchmark.judges.both

Ambos jueces

## benchmark.judge

Nota de {name}

## benchmark.method.title

Cómo medimos

## benchmark.method.tasks

Tareas

## benchmark.method.runs

Pruebas por agente

## benchmark.method.jobs

Ejecuciones y evaluaciones

## benchmark.method.judges

Jueces a ciegas

## benchmark.method.criteria

Criterios evaluados

## benchmark.criteria

Corrección, exhaustividad, cuidado, honestidad, utilidad

## benchmark.method.checks

Comprobaciones automáticas

## benchmark.method.checks.what

Pruebas ocultas del código y mediciones en el navegador al ancho de un móvil.

## benchmark.method.limit.title

Límites

## benchmark.method.limit

Ambos jueces también compitieron y puntuaron su propio trabajo; hubo pocas pruebas por agente.

## benchmark.tasks.title

Notas por tarea

## benchmark.tasks.caption

Compara las notas a ciegas por agente y tarea.

## benchmark.tasks.head

Tarea

## benchmark.task.ambigua-clienti

Limpiar un archivo CSV con datos desordenados de clientes

## benchmark.task.browser-modulo

Guardar como borrador una publicación con formato para la comunidad

## benchmark.task.codice-bug

Contar los pedidos nocturnos según la fecha en Italia

## benchmark.task.codice-debug-log

Reparar la importación de transferencias con una prueba de regresión

## benchmark.task.codice-feature

Filtrar gastos por fechas incluyendo ambos extremos

## benchmark.task.documento

Redactar normas sobre portátiles para que las firme el personal

## benchmark.task.report

Crear un informe PDF de gastos con gráfico y tabla

## benchmark.task.ricerca-web

Elegir Node.js LTS según las fechas de soporte publicadas

## benchmark.task.web-css-fix

Corregir la vista móvil del taller manteniendo la de escritorio

## benchmark.task.web-dashboard

Crear desde el CSV un panel de ventas sin conexión

## benchmark.work.title

Trabajo y velocidad

## benchmark.work.caption

Compara tiempos, mensajes y comprobaciones automáticas por serie de tareas.

## benchmark.work.minutes

Minutos por {n} tareas

## benchmark.work.messages

Mensajes por {n} tareas

## benchmark.work.checks

Comprobaciones automáticas superadas

## benchmark.loses.title

Dónde sigue perdiendo lumo-cli

## benchmark.loses.1

El informe de gastos daba una media incorrecta y atribuía una tendencia a la categoría equivocada.

## benchmark.loses.2

El panel eliminó ventas «duplicadas» sin que se le pidiera.

## benchmark.loses.3

El código de pedidos aceptaba marcas de tiempo sin zona horaria.

## benchmark.loses.4

En la serie completa, lumo-cli fue el más lento.

## benchmark.roadmap.state.done

Completado

## benchmark.roadmap.state.doing

En curso

## benchmark.roadmap.numbers

Contrastar las cifras y afirmaciones del informe con los cálculos.

## benchmark.roadmap.steps

Menos mensajes y menos tiempo en la prueba.

## benchmark.roadmap.images

Ayudar a Lumo a leer cifras pequeñas en imágenes.

## benchmark.roadmap.state.planned

Previsto

## benchmark.roadmap.details

Detectar fechas no válidas en el código y títulos sin estilo en los documentos.

## start.first

Escribe una petición sobre un archivo del proyecto.

## start.more.title

Mientras Lumo trabaja

## start.keys.steer

Orienta la respuesta en curso

## start.keys.queue

Encola la siguiente petición

## start.keys.stop

Detén esta respuesta

## start.keys.image

Pega una imagen del portapapeles

## start.cmd.attach

Adjunta archivos PDF o de Office

## start.cmd.thinking

Desactiva el razonamiento

## start.cmd.schedule

Programa ejecuciones de lunes a viernes en Linux o macOS. Añade `--mode plan` para solo lectura.

## start.watch

Mira estos pasos en el terminal

## permissions.list.title

Aprobaciones, reglas guardadas y confianza

## permissions.list.flagged

En `ask` y `auto-edit`, las subidas, `git push`, el acceso a `.env` y las ediciones fuera del proyecto requieren aprobación incluso con una regla allow.

## permissions.list.untrusted

Tras recibir contenido externo no fiable, `auto-edit` vuelve a pedir aprobación.

## permissions.list.save

Guarda este permiso para futuras sesiones

## permissions.list.order

deny prevalece sobre ask y ask sobre allow. Una regla ask sigue vigente en `yolo`.

## permissions.list.trust

Activa hooks y reglas allow del proyecto

## quota.table.caption

Cada modelo consume la cuota del plan indicada.

## quota.table.model

Modelo

## quota.table.allowance

Cuota utilizada

## quota.table.for

Cuándo usarlo

## quota.model.lumo-max

Predeterminado para el proyecto.

## quota.model.lumo-lite

Lee las imágenes y se las describe a lumo-max.

## quota.model.apertus-15

Selecciónalo con `-m apertus-15`.

## quota.model.lumo-preview

Prueba la versión preliminar si está disponible.

## quota.model.auto

Deja que Lumo elija el modelo.

## quota.cmd.title

Comandos de cuota, límites y claves

## quota.cmd.limits

Consulta el saldo del plan

## quota.cmd.reserve

Reserva de mensajes (predeterminada 50)

## quota.cmd.turns

Limita el número de pasos

## quota.cmd.keys

Lista las claves API

## quota.cmd.apikey

Usa créditos API para esta sesión

## quota.cmd.notitle

Ahorra un mensaje Lite

## data.warning

Con `--provider`, el proveedor elegido recibe mensajes y resultados de herramientas sin el cifrado de Lumo.

## data.stays

Archivos y sesiones guardadas permanecen en disco. Las herramientas se ejecutan localmente.

## data.encrypted

Contenido del mensaje cifrado

## data.clear

Definiciones fuera del contenido cifrado

## data.goes

Cada petición cifra el mensaje y los resultados de herramientas para Lumo.

## data.history.title

Reanuda una sesión guardada

## data.providers.title

Ollama y proveedores compatibles con OpenAI

## integrations.cmd.title

Plugins de Claude Code y servidores MCP

## integrations.cmd.plugin

Instala plugins de Claude Code

## integrations.cmd.market

Añade un catálogo

## integrations.cmd.claude

Carga plugins de Claude Code instalados

## integrations.cmd.proton

Lista los plugins Proton incluidos

## integrations.cmd.enable

Activa uno

## integrations.cmd.mcp

Lista los servidores MCP

## integrations.cmd.oauth

Inicia sesión en un servidor MCP

## integrations.cmd.mail

Proton Mail usa Bridge. En `ask` y `auto-edit`, cada envío requiere aprobación.

## integrations.zed.title

Zed y otros editores ACP

## faq.official.question

¿Proton desarrolla lumo-cli?

## faq.official.answer

No, lumo-cli es independiente y su interfaz está en inglés. Comunica los problemas de la CLI en el repositorio del proyecto en GitHub.

## faq.update.question

¿Cómo actualizo lumo-cli?

## faq.update.answer

Usa `lumo-cli --version` para ver la versión instalada y `lumo-cli update --check` para buscar actualizaciones. Ejecuta `lumo-cli update` para sustituir el ejecutable o ver el comando npm.

## faq.providers.question

¿Puedo usar un modelo local?

## faq.providers.answer

Usa `--provider` con Ollama u otro servicio compatible. La sesión pierde el cifrado de Lumo, la cuota del plan, la búsqueda web y la generación de imágenes.

## faq.images.question

¿Generar imágenes consume mensajes?

## faq.images.answer

La generación de imágenes tiene una cuota aparte.

## benchmark.judges.label

Selecciona los jueces

## benchmark.history.title

Notas por versión (lumo-cli)

## benchmark.history.note

Los jueces puntuaron a ciegas cada versión en su propia serie y la nota de un mismo trabajo varió hasta dos décimas de punto entre series.

## faq.limits.question

¿Qué puede interrumpir una tarea?

## faq.limits.answer

Una tarea puede detenerse si se agota la cuota diaria de mensajes del plan de Lumo. Los cambios en el servicio que utiliza la aplicación web de Lumo también pueden interrumpir el funcionamiento de lumo-cli.

## faq.security.question

¿A qué puede acceder lumo-cli?

## faq.security.answer

Lumo puede leer y editar archivos y ejecutar órdenes de shell sin un entorno aislado. Por defecto, `ask` pide permiso antes de editar o ejecutar órdenes, mientras que `plan` solo permite leer y buscar.

## faq.windows.question

¿Funciona lumo-cli en Windows?

## faq.windows.answer

Sí, el [ejecutable para Windows x64](#installtitle) funciona sin Node.js. Las tareas programadas solo están disponibles en Linux y macOS.

## faq.compare.question

¿Cómo queda lumo-cli frente a otros?

## faq.compare.answer

La [prueba comparativa](#benchmarktitle) evalúa a lumo-cli, Claude Code, Codex y Lumo Code con las mismas tareas. Muestra las notas de cada juez y los resultados por tarea.
