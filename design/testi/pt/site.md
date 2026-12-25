## hero.title

lumo-cli, um agente de terminal não oficial para o Proton Lumo

## hero.lead

O lumo-cli é independente e não tem qualquer vínculo com a Proton. Lê e edita ficheiros do projeto, pesquisa código e executa comandos com o teu plano Lumo ou uma chave da API do Lumo. Este guia abrange a versão v0.12.0.

## hero.install

[Instalar em Linux, macOS ou Windows](#installtitle)

## a11y.skip

Saltar para o conteúdo

## nav.label

Secções da página

## nav.menu

Secções

## nav.sections

[Primeira sessão](#starttitle) · [Permissões](#permissionstitle) · [Dados e armazenamento](#datatitle) · [FAQ](#faqtitle)

## nav.language

Idioma da página

## nav.current

Português

## lang.unavailable

Tradução pendente

## copy.button

Copiar para a área de transferência

## copy.done

Copiado para a área de transferência

## copy.failed

Não foi possível copiar. Seleciona o texto e copia-o manualmente.

## install.title

Instalar o lumo-cli

## install.tabs

npm · Arquivo · Código-fonte

## install.npm

Instala o pacote publicado no npm com Node.js 22 ou posterior.

```sh
npm install -g @brianidavide/lumo-cli
```

## install.binary

Para instalar sem Node.js, [descarrega o arquivo da versão v0.12.0 para o teu sistema](https://github.com/brianidavide/lumo-cli/releases/latest).

| Sistema | Terminação do nome do arquivo |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| Windows x64 | `windows-x64.zip` |

Extrai o arquivo. Coloca `lumo-cli` (`lumo-cli.exe` em Windows) numa pasta incluída no PATH. Se o macOS bloquear o primeiro arranque, executa este comando na pasta do executável.

```sh
xattr -d com.apple.quarantine lumo-cli
```

## install.source

Compila esta versão a partir do código-fonte com Node.js 22 ou posterior.

```sh
git clone --branch v0.12.0 https://github.com/brianidavide/lumo-cli.git
cd lumo-cli
npm install
npm run build
npm link
```

## start.title

Iniciar sessão e começar a trabalhar num projeto

## start.login

Inicia sessão a partir da pasta do projeto.

```sh
lumo-cli login
```

Abre a ligação em qualquer dispositivo. Depois de iniciares sessão, volta ao terminal. Se o tempo de espera da CLI expirar ao fim de dez minutos, volta a executar o comando.

## start.run

Consulta os modelos e, se usares um plano Lumo, o número de mensagens que te restam. Depois, inicia uma sessão.

```sh
lumo-cli status
lumo-cli
```

Podes escrever enquanto o Lumo trabalha. Prime Enter para orientar a resposta em curso no passo seguinte. Se estiver uma ferramenta em execução, o Lumo espera que termine. Se a resposta terminar primeiro, a tua mensagem passa a ser o pedido seguinte. Alt+Enter põe a mensagem em espera para a resposta seguinte. Esc interrompe a resposta em curso.

O terminal apresenta tabelas Markdown e blocos de código. Ctrl+V anexa uma imagem da área de transferência (em Linux, requer `wl-paste` ou `xclip`). O texto longo que colas aparece recolhido no ecrã, mas chega ao Lumo na íntegra. O título do terminal indica se há atividade. Por predefinição, o terminal emite um sinal sonoro quando uma resposta demora mais de dez segundos.

## example.title

Exemplo de aprovação de uma alteração a um ficheiro

## example.edit

Suponhamos que `README.md` contém apenas `# Setup`. No modo `ask`, introduz este pedido.

```text
Change the README.md heading from “Setup” to “Installation”.
```

A CLI mostra a alteração e pede autorização.

```text
  @@ -1,1 +1,1 @@
  -# Setup
  +# Installation
? Allow edit README.md ? [y]es / [n]o / [a]lways for edit / [f] always for this file / [s]ave as a rule:
```

## demo.hint

Experimenta y para aplicar a alteração ou n para a recusar. Muda de modo para veres quando é que a CLI pede autorização.

## demo.keys

Teclas de aprovação

## demo.replay

Repetir alteração

## demo.mode

| Modo atual | Texto do botão |
| --- | --- |
| ask | Mudar de ask para auto-edit |
| auto-edit | Mudar de auto-edit para yolo |
| yolo | Mudar de yolo para plan |
| plan | Mudar de plan para ask |

## work.files

Anexa ficheiros PDF ou do Office (DOCX, ODT, XLSX, ODS ou RTF) com `@path`. A CLI extrai o texto e pode ler vários ficheiros em conjunto. Pode aplicar várias alterações a um ficheiro numa só chamada. Guarda documentos em Markdown e Word, ou em PDF a pedido. Guarda diapositivos em PowerPoint e imagens geradas em `./lumo-images/`.

Se estiveres a escrever, pede ao Lumo que leia dois rascunhos, compare o que afirmam e guarde um resumo. Para investigação, o Lumo pode pesquisar na Web através da Proton. Os pedidos locais de `fetch_url` podem aceder a localhost e a endereços de redes privadas.

Por predefinição, o raciocínio está ativo em todos os pedidos. Usa `/thinking` para o desativar. Quando o trabalho tem vários passos, o Lumo mostra a lista de tarefas (`todo_write`) no terminal. Os comandos demorados, como os de compilação, podem correr em segundo plano. As tarefas em segundo plano param quando sais da CLI.

## work.schedules

Em Linux ou macOS, executa este comando na pasta do projeto para pedir a atualização de TODO.md às 9 da manhã, de segunda a sexta-feira.

```sh
lumo-cli schedule add "0 9 * * 1-5" -p "Read the open TODOs and update TODO.md" --name todo
```

As execuções usam o teu plano Lumo. O crontab inicia-as. Em Linux, um temporizador de utilizador do systemd serve de alternativa. O modo predefinido, `auto-edit`, permite alterações no projeto. Usa `--mode plan` para trabalhar só em modo de leitura. As execuções sem supervisão recusam comandos da shell, ações de ferramentas que usam a rede e tudo o que exija autorização.

## permissions.title

Escolhe o que o Lumo pode alterar

## permissions.modes

Prime Shift+Tab ou usa `/mode` para mudar de modo durante uma sessão.

| Modo | Ferramentas locais |
| --- | --- |
| `ask` (predefinido) | Lê ficheiros. Pede autorização antes de fazer alterações ou executar comandos da shell. |
| `auto-edit` | Faz alterações correntes. Pede autorização antes de executar comandos da shell. |
| `yolo` | Dispensa os pedidos de autorização integrados e assinala as ações de risco na saída. |
| `plan` | Lê e pesquisa. |

## permissions.try

Escolhe um modo para voltar a experimentar as mesmas seis chamadas a ferramentas.

## permissions.web

Adicionar conteúdo da Web a esta sessão.

## permissions.guards

Em `ask` e `auto-edit`, as ações sinalizadas exigem autorização mesmo com uma regra `allow`. Entre elas estão o envio de ficheiros, os pedidos a endereços privados, `git push` e os comandos de administrador. Também exigem autorização o acesso a credenciais ou a ficheiros `.env` e as alterações fora do projeto. Se não houver quem as autorize, a CLI recusa essas ações. Estas verificações não isolam a shell.

Se entrar na sessão conteúdo externo não fidedigno, o modo `auto-edit` pede autorização antes de realizar outras ações. A CLI remove caracteres de controlo invisíveis de ficheiros externos e de resultados MCP.

## permissions.rules

Num pedido de autorização normal, a tecla `s` guarda uma regra allow em `.lumo/settings.local.json` para sessões futuras. Nas regras de permissões do Claude Code, `deny` tem prioridade sobre `ask`, e `ask` sobre `allow`. Uma regra `ask` explícita ou um hook pode exigir autorização mesmo em `yolo`.

## permissions.trust

Executa `lumo-cli trust` na pasta do projeto para ativar os respetivos hooks e regras allow. As regras ask e deny do projeto aplicam-se mesmo antes disso.

## data.title

Que dados seguem para o Lumo e quais ficam no disco

## data.machine

Neste computador

## data.lumo

Enviados ao Lumo

## data.network

Numa sessão do Lumo, as ferramentas de ficheiros e da shell são executadas localmente e devolvem os resultados ao Lumo. Em cada pedido de conversa, a CLI cifra o conteúdo das mensagens com uma nova chave AES-GCM e cifra essa chave para o Lumo.

As definições das ferramentas, incluindo as do MCP, são enviadas fora do conteúdo cifrado. Não incluas nelas dados secretos. Os hooks e os servidores MCP podem contactar outros serviços. [Notas sobre o protocolo (em italiano)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/protocollo-lumo.md)

## data.providers

Com `--provider`, o serviço compatível com OpenAI que escolheres recebe as mensagens e os resultados das ferramentas em JSON, sem a cifragem de mensagens do Lumo. Por exemplo, lista os modelos do Ollama e inicia uma sessão.

```sh
lumo-cli models --provider ollama
lumo-cli --provider ollama -m qwen3:8b
```

Define os serviços personalizados em `~/.config/lumo-cli/providers.json`. As ferramentas locais exigem um modelo que consiga chamar ferramentas. Com outro fornecedor, não estão disponíveis as quotas do Lumo, a pesquisa na Web, a geração de imagens nem as tarefas que se podem retomar.

## data.history

Depois de cada passo, a CLI guarda a sessão em JSON sem cifragem em `~/.config/lumo-cli/sessions/` por predefinição. Se a CLI terminar inesperadamente, usa `-r <session-id>` para retomar a sessão a partir do último passo guardado. Se a ligação ao Lumo cair, a CLI volta a tentar executar o passo durante cerca de dois minutos. Prime Esc para interromper a espera.

As sessões não são sincronizadas com a aplicação Web. Inicia a CLI com `--no-save` para não guardar a conversa. Dá um nome à sessão com `-n` ou `/rename`. Retoma a sessão mais recente desta pasta com `-c`.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

O formato de exportação predefinido é Markdown. O Lumo pode pesquisar e ler sessões anteriores desta pasta. No início da sessão, recupera as decisões e preferências do projeto guardadas em `~/.config/lumo-cli/projects/<project>/memory/`. Usa `/memory` para as consultar.

O Lumo lê as instruções partilhadas nos ficheiros `LUMO.md` (ou `CLAUDE.md`) e `AGENTS.md`, desde a raiz do repositório até à pasta de trabalho. Executa `/init` para criar o primeiro `LUMO.md`.

## integrations.title

Integração com o Claude Code, o Proton Mail e editores

## integrations.claude

O lumo-cli lê os formatos do Claude Code para hooks, servidores MCP, subagentes, comandos iniciados por uma barra, permissões e plugins. Também carrega Agent Skills. Os plugins instalados no Claude Code ficam desativados no lumo-cli, a menos que os atives com `--claude-plugins` ou com a opção `claudePlugins`.

Para instalar um plugin diretamente, usa `lumo-cli plugin add owner/repo`. Para o instalar a partir de um catálogo, executa `lumo-cli plugin marketplace add owner/repo` e depois `lumo-cli plugin add name@marketplace`. Por predefinição, os plugins instalados a partir de Git são atualizados uma vez por dia ao iniciar uma sessão interativa. O manifesto opcional `.lumo-plugin/plugin.json` contém as definições do lumo-cli.

Os 15 plugins da Proton incluídos contêm 68 skills das aplicações Lumo. Todos os plugins estão inicialmente desativados. Lista-os com `lumo-cli proton-plugins` ou ativa um deles com `lumo-cli proton-plugins enable engineering`.

Usa `lumo-cli mcp list` para consultar os servidores e `lumo-cli mcp login <name>` para te autenticares com OAuth no navegador. Quando os servidores disponibilizam muitas ferramentas, o Lumo pode procurá-las e ativá-las conforme necessário.

## integrations.mail

Executa `lumo-cli mcp add proton-mail`. Quando a CLI pedir, introduz o nome de utilizador e a palavra-passe fornecidos pelo Proton Mail Bridge. O Bridge decifra o correio neste computador. O Lumo pode listar, pesquisar e ler mensagens. A CLI trata o correio como conteúdo externo. Em `ask` e `auto-edit`, a CLI pede autorização para cada envio. Em `yolo`, dispensa esse pedido.

## integrations.zed

O Zed e outros editores que usam o Agent Client Protocol (ACP) executam `lumo-cli --acp` através da entrada e da saída padrão. Inicia sessão uma vez num terminal e adiciona a entrada do Lumo ao ficheiro `settings.json` do Zed.

```json
{
  "agent_servers": {
    "Lumo": { "command": "lumo-cli", "args": ["--acp"] }
  }
}
```

## integrations.hosts

Os programas que usam o formato JSON do Claude Code, com um registo por linha, podem iniciar a CLI com estas opções.

```sh
lumo-cli --input-format stream-json --output-format stream-json
```

[Exemplo de configuração do Reasonance](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/integrations/reasonance/lumo.json)

## quota.title

Modelos, quota e créditos de API

## quota.models

`lumo-max` é o modelo predefinido. Com um plano, a linha de estado mostra saldos separados para Max e Lite. Os modelos `lumo-lite`, `apertus-15`, `lumo-preview` e `auto` consomem a quota Lite. A disponibilidade do Preview pode variar. O Lite descreve as imagens novas para o Max. Cada passo com imagens novas custa uma mensagem Lite. A geração de imagens tem uma quota própria.

## quota.apikey

Se iniciares sessão com o plano, `lumo-cli keys` lista as chaves e as datas de validade. O comando `lumo-cli keys create "laptop"` mostra a nova chave uma única vez e `lumo-cli keys delete laptop` elimina-a. Para passar do plano predefinido para créditos de API, guarda uma chave com `lumo-cli keys add` e seleciona-a com `lumo-cli --auth api-key`. A chave fica oculta enquanto a introduzes. O comando também aceita a chave através de um pipe. Para remover deste computador a chave guardada, usa `lumo-cli keys forget`.

Com uma chave, a linha de estado mostra os créditos de API gastos na sessão. Se também tiveres sessão iniciada com o plano, mostra o saldo restante ou o consumo do mês, consoante os dados que a Proton disponibilizar. Consulta o consumo do mês com `lumo-cli status`.

## quota.rounds

Num plano, cada ronda consome uma mensagem. Cada passo de um subagente também conta como uma ronda. Gerar um título automático custa uma mensagem Lite. Usa `--no-title` para dispensar os títulos automáticos. Introduz `/limits` para consultar o saldo do plano.

O Lumo usa ferramentas até conseguir responder. Por predefinição, não há limite de passos. O Lumo para à quinta chamada idêntica com o mesmo resultado ou quando o saldo de mensagens do plano atinge a reserva ou fica abaixo dela. A reserva predefinida é de 50 mensagens. Nas sessões interativas, a CLI pergunta se queres continuar. Define a reserva com `--quota-reserve <n>` ou um limite de passos com `--max-turns <n>`.

O Lumo retoma as respostas interrompidas pelo limite de comprimento. A linha de estado mostra a utilização do contexto, incluindo as imagens. Por predefinição, quando esta atinge 85%, a CLI remove as imagens antigas e os resultados antigos das ferramentas sem gastar mensagens. Se necessário, resume as trocas anteriores pelo custo de uma mensagem do plano e conserva o pedido e os passos mais recentes. Se um passo ainda exceder a janela de contexto, a CLI liberta espaço e volta a executá-lo. Durante a sessão, `read_output` recupera partes omitidas de resultados longos.

## quota.try

Repetir pedido

## quota.limits

O projeto avisa que uma utilização muito acima dos padrões normais pode ser considerada excessiva. Alterações no serviço podem interromper o funcionamento da CLI. [Roteiro do projeto](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Com um plano, avalia a última resposta com `/feedback up` ou `/feedback down`. A Proton só recebe o pedido e a resposta mediante consentimento. Usa `/sign on` para adicionar o Lumo como coautor nos comandos `git commit` simples.

## benchmark.title

Comparação de agentes

## benchmark.caption

A tabela compara quatro agentes pela nota média na avaliação cega e pela posição média em dez tarefas e indica os modelos e as formas de acesso.

## benchmark.results

Cada agente recebe o mesmo pedido e os mesmos ficheiros numa pasta nova, sem limite de tempo ou de passos. As verificações automáticas variam consoante a tarefa e incluem testes ocultos e medições de páginas à largura de um telemóvel. Claude Code e Codex examinam, cada um por si, os resultados anónimos por ordem aleatória, atribuem-lhes notas de 0 a 10 e ordenam-nos. Cada execução regista também o raciocínio do agente, as chamadas a ferramentas e os resultados.

| Agente | Nota na avaliação cega (0–10) | Posição média | Modelo e acesso |
| --- | ---: | ---: | --- |
| Claude Code 2.1.353 | 8,9 | 1,9 | Opus |
| lumo-cli 0.18.1 | 8,6 | 2,2 | `lumo-max`, Lumo plan |
| Codex CLI 0.179.0 | 8,3 | 2,5 | gpt-6.2-astra, effort high |
| Lumo Code 0.6.10 (Proton) | 7,3 | 3,4 | `lumo-max`, Lumo API key |

Na comparação de 20 de dezembro de 2026, cada agente executou duas vezes cada uma das dez tarefas. Pela média das notas dos dois avaliadores, o lumo-cli ficou em segundo lugar, atrás do Claude Code e à frente do Codex e do Lumo Code. Foi a primeira vez que ficou à frente do Codex. Na comparação entre três agentes, o lumo-cli 0.17.1 obteve uma média de 7,9 e a versão 0.17.2 obteve 8,0 e, na repetição, 8,3. Na comparação entre quatro agentes, a versão 0.17.2 obteve 8,1 e a 0.18.1 obteve 8,6.

Os avaliadores encontraram uma média errada no relatório do lumo-cli, uma legenda que indicava a categoria errada e valores inscritos diretamente no código do painel. Com cerca de 23 minutos por conjunto de dez tarefas, o lumo-cli continuou a ser o mais lento. O Claude Code deu 8,4 ao lumo-cli e 7,1 ao Codex. O Codex atribuiu a si próprio 9,4 e ao lumo-cli 8,8. A comparação reutilizou as duas execuções de 18 de dezembro de cada um dos agentes Claude Code e Codex e uma execução do Lumo Code de 19 de dezembro.

[Método e resultados completos da comparação](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md#benchmark)

## benchmark.roadmap.title

Roteiro da comparação

## benchmark.roadmap

A versão 0.17.2 passou a verificar o trabalho antes de o dar por concluído e a medir as páginas a partir de 320 píxeis de largura. A versão 0.18 conserva notas de trabalho entre passos, agrupa chamadas independentes a ferramentas na mesma resposta e avisa quando há chamadas repetidas.

O projeto prevê verificar os valores e as afirmações com base nos cálculos, reduzir o número de passos e o tempo nas tarefas longas e melhorar a leitura de imagens pelo Lumo. O projeto nunca adapta as alterações às tarefas do teste e só mantém alterações de aplicação geral se as notas da avaliação cega se mantiverem ou melhorarem.

## faq.title

Perguntas frequentes

## faq.cost.question

O lumo-cli é pago ou exige créditos de API?

## faq.cost.answer

A CLI é gratuita e de código aberto. Por predefinição, partilha a quota do plano com a aplicação Web do Lumo. Usar uma chave da API do Lumo consome créditos de API.

## faq.password.question

Quem gere a minha palavra-passe da Proton?

## faq.password.answer

Inicias sessão na Proton através de um navegador. A Proton gere a tua palavra-passe, a autenticação de dois fatores e as chaves de acesso. A CLI recebe tokens de sessão.

## faq.tokens.question

Onde guarda a CLI os meus tokens de autenticação?

## faq.tokens.answer

A CLI usa o macOS Keychain ou o Linux Secret Service quando disponíveis. Em Windows ou na ausência de um porta-chaves, guarda os tokens em ~/.config/lumo-cli/session.json. Uma chave da API do Lumo fica guardada da mesma forma. Se for guardada em ficheiro, fica em api-key.json. Executa lumo-cli status para verificar o armazenamento utilizado.

## footer.install

[Instala o lumo-cli para o teu sistema.](#installtitle)

## footer.project

Executa `lumo-cli --version` para ver a versão instalada ou `lumo-cli update --check` para procurar versões mais recentes. O comando `lumo-cli update` substitui o executável autónomo ou mostra o comando do npm. Os comandos, as mensagens e a ajuda da CLI estão em inglês.

[Código-fonte](https://github.com/brianidavide/lumo-cli) · [Referência de comandos da versão v0.12.0](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md) · [Versões publicadas](https://github.com/brianidavide/lumo-cli/releases) · [Comunicar um problema](https://github.com/brianidavide/lumo-cli/issues) · [Guia de contribuição](https://github.com/brianidavide/lumo-cli/blob/main/CONTRIBUTING.md) · [Licença GPL-3.0-only](https://github.com/brianidavide/lumo-cli/blob/main/LICENSE)

## nav.all

[Instalar lumo-cli](#installtitle) · [Primeira sessão](#starttitle) · [Exemplo de edição](#exampletitle) · [Permissões](#permissionstitle) · [Dados e armazenamento](#datatitle) · [Integrações](#integrationstitle) · [Modelos e quota](#quotatitle) · [Comparação de agentes](#benchmarktitle) · [FAQ](#faqtitle)

## data.replay

Repetir a cifragem

## notfound.title

Página não encontrada

## notfound.text

Este endereço não existe no site do lumo-cli. Volta à página inicial ou escolhe um idioma.

## notfound.home

Ir à página inicial

## status.grade

Nota cega

## status.rank

{posto} em {totale}

## status.unofficial

Não oficial

## status.link

Ver comparação

## benchmark.lead

Cada agente recebe o mesmo pedido numa pasta nova, sem limite de tempo. Os avaliadores dão as notas às cegas.

## benchmark.judges.both

Ambos os avaliadores

## benchmark.judge

Nota de {name}

## benchmark.method.title

Como medimos

## benchmark.method.tasks

Tarefas

## benchmark.method.runs

Ensaios por agente

## benchmark.method.jobs

Execuções e avaliações

## benchmark.method.judges

Avaliadores às cegas

## benchmark.method.criteria

Critérios de avaliação

## benchmark.criteria

Correção, completude, cuidado, honestidade, utilidade

## benchmark.method.checks

Verificações automáticas

## benchmark.method.checks.what

Testes ocultos ao código e medições no navegador à largura de um telemóvel.

## benchmark.method.limit.title

Limites

## benchmark.method.limit

Ambos os avaliadores participaram na comparação e avaliaram também o próprio trabalho, com poucos ensaios por agente.

## benchmark.tasks.title

Notas por tarefa

## benchmark.tasks.caption

Compara as notas da avaliação cega por agente e tarefa.

## benchmark.tasks.head

Tarefa

## benchmark.task.ambigua-clienti

Limpar um ficheiro CSV com dados de clientes desorganizados

## benchmark.task.browser-modulo

Guardar como rascunho uma publicação formatada para a comunidade

## benchmark.task.codice-bug

Contar encomendas noturnas segundo a data em Itália

## benchmark.task.codice-debug-log

Corrigir a importação de transferências e adicionar teste de regressão

## benchmark.task.codice-feature

Filtrar despesas por data, incluindo as datas limite

## benchmark.task.documento

Redigir regras de utilização de portáteis para os trabalhadores assinarem

## benchmark.task.report

Criar relatório PDF de despesas com gráfico e tabela

## benchmark.task.ricerca-web

Escolher uma versão LTS de Node.js pelas datas de suporte

## benchmark.task.web-css-fix

Corrigir o site móvel da cicloficina preservando a versão desktop

## benchmark.task.web-dashboard

Criar um painel de vendas offline a partir do CSV

## benchmark.work.title

Trabalho e velocidade

## benchmark.work.caption

Compara tempos, mensagens e verificações automáticas por série de tarefas.

## benchmark.work.minutes

Minutos por {n} tarefas

## benchmark.work.messages

Mensagens por {n} tarefas

## benchmark.work.checks

Verificações automáticas superadas

## benchmark.loses.title

Onde o lumo-cli ainda perde

## benchmark.loses.1

O relatório de despesas dava uma média errada e atribuía uma tendência à categoria errada.

## benchmark.loses.2

O painel eliminou linhas de vendas «duplicadas» por iniciativa própria.

## benchmark.loses.3

O código das encomendas aceitava datas e horas sem fuso horário.

## benchmark.loses.4

Na série completa, o lumo-cli foi o mais lento.

## benchmark.roadmap.state.done

Concluído

## benchmark.roadmap.state.doing

Em curso

## benchmark.roadmap.numbers

Conferir números e afirmações dos relatórios com os cálculos.

## benchmark.roadmap.steps

Menos mensagens e menos tempo no teste.

## benchmark.roadmap.images

Ajudar o Lumo a ler algarismos pequenos nas imagens.

## benchmark.roadmap.state.planned

Previsto

## benchmark.roadmap.details

Detetar datas inválidas no código e títulos sem estilo nos documentos.

## start.first

Escreve um pedido sobre um ficheiro do projeto.

## start.more.title

Enquanto o Lumo trabalha

## start.keys.steer

Orienta a resposta em curso

## start.keys.queue

Enfileira o próximo pedido

## start.keys.stop

Para esta resposta

## start.keys.image

Cola uma imagem da área de transferência

## start.cmd.attach

Anexa ficheiros PDF ou Office

## start.cmd.thinking

Desativa o raciocínio

## start.cmd.schedule

Agenda execuções nos dias úteis em Linux ou macOS. Acrescenta `--mode plan` para só permitir leitura.

## start.watch

Vê estes passos no terminal

## permissions.list.title

Aprovações, regras guardadas e confiança

## permissions.list.flagged

Em `ask` e `auto-edit`, envios, `git push`, acessos a `.env` e alterações fora do projeto exigem aprovação mesmo com uma regra allow.

## permissions.list.untrusted

Após receber conteúdo externo não fiável, `auto-edit` volta a pedir aprovação.

## permissions.list.save

Guarda esta permissão para sessões futuras

## permissions.list.order

deny prevalece sobre ask e ask sobre allow. Uma regra ask aplica-se mesmo em `yolo`.

## permissions.list.trust

Ativa hooks e regras allow do projeto

## quota.table.caption

Cada modelo usa a quota do plano indicada.

## quota.table.model

Modelo

## quota.table.allowance

Quota utilizada

## quota.table.for

Quando usar

## quota.model.lumo-max

Predefinido para o projeto.

## quota.model.lumo-lite

Lê as imagens e descreve-as ao lumo-max.

## quota.model.apertus-15

Seleciona com `-m apertus-15`.

## quota.model.lumo-preview

Experimenta a versão preliminar quando disponível.

## quota.model.auto

Deixa o Lumo escolher o modelo.

## quota.cmd.title

Comandos para quota, limites e chaves

## quota.cmd.limits

Consulta o saldo do plano

## quota.cmd.reserve

Reserva de mensagens (predefinição 50)

## quota.cmd.turns

Limita o número de passos

## quota.cmd.keys

Lista as chaves API

## quota.cmd.apikey

Usa créditos API nesta sessão

## quota.cmd.notitle

Poupa uma mensagem Lite

## data.warning

Com `--provider`, o serviço escolhido recebe mensagens e resultados das ferramentas sem a cifragem do Lumo.

## data.stays

Os ficheiros e as sessões guardadas ficam no disco. As ferramentas correm localmente.

## data.encrypted

Conteúdo das mensagens cifrado

## data.clear

Definições fora do conteúdo cifrado

## data.goes

Cada pedido cifra a mensagem e os resultados das ferramentas para o Lumo.

## data.history.title

Retoma uma sessão guardada

## data.providers.title

Ollama e serviços compatíveis com OpenAI

## integrations.cmd.title

Plugins do Claude Code e servidores MCP

## integrations.cmd.plugin

Instala plugins do Claude Code

## integrations.cmd.market

Adiciona um catálogo

## integrations.cmd.claude

Carrega plugins do Claude Code instalados

## integrations.cmd.proton

Lista os plugins Proton incluídos

## integrations.cmd.enable

Ativa um

## integrations.cmd.mcp

Lista os servidores MCP

## integrations.cmd.oauth

Inicia sessão num servidor MCP

## integrations.cmd.mail

O Proton Mail usa o Bridge. Em `ask` e `auto-edit`, cada envio exige aprovação.

## integrations.zed.title

Zed e outros editores ACP

## faq.official.question

A Proton desenvolve o lumo-cli?

## faq.official.answer

Não, o lumo-cli é independente e a interface está em inglês. Comunica problemas da CLI no repositório do projeto no GitHub.

## faq.update.question

Como atualizo o lumo-cli?

## faq.update.answer

Usa `lumo-cli --version` para ver a versão instalada e `lumo-cli update --check` para procurar atualizações. Executa `lumo-cli update` para substituir o executável ou ver o comando npm.

## faq.providers.question

Posso usar um modelo local?

## faq.providers.answer

Usa `--provider` com o Ollama ou outro serviço compatível. A sessão perde a cifragem do Lumo, a quota do plano, a pesquisa na Web e a geração de imagens.

## faq.images.question

Gerar imagens consome mensagens?

## faq.images.answer

A geração de imagens tem uma quota própria.

## benchmark.judges.label

Seleciona os avaliadores

## benchmark.history.title

Notas por versão (lumo-cli)

## benchmark.history.note

Os avaliadores classificaram cada versão às cegas numa série própria e as notas atribuídas ao mesmo trabalho variaram até duas décimas de ponto entre séries.

## faq.limits.question

O que pode interromper uma tarefa?

## faq.limits.answer

Uma tarefa pode parar quando se esgota a quota diária de mensagens do plano Lumo. Alterações no serviço usado pela aplicação Web do Lumo também podem interromper o funcionamento do lumo-cli.

## faq.security.question

A que pode aceder o lumo-cli?

## faq.security.answer

O Lumo pode ler e editar ficheiros e executar comandos da shell sem uma sandbox. O modo predefinido `ask` pede confirmação antes de editar ficheiros ou executar comandos, enquanto o modo `plan` permite apenas ler e pesquisar.

## faq.windows.question

O lumo-cli funciona no Windows?

## faq.windows.answer

Sim, o [executável para Windows x64](#installtitle) funciona sem Node.js. As tarefas agendadas só estão disponíveis no Linux e no macOS.

## faq.compare.question

Como se compara o lumo-cli?

## faq.compare.answer

O [teste comparativo](#benchmarktitle) compara o lumo-cli com o Claude Code, o Codex e o Lumo Code nas mesmas tarefas. Apresenta as notas de cada avaliador e os resultados por tarefa.
