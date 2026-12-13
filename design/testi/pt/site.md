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

Para instalar sem Node.js, [descarrega o arquivo da versão v0.12.0 para o teu sistema](https://github.com/brianidavide/lumo-cli/releases/tag/v0.12.0).

| Sistema | Terminação do nome do arquivo |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| macOS, Intel | `macos-x64.tar.gz` |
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

Durante uma resposta, a tecla Enter envia uma correção assim que a ferramenta em uso termina. Se a resposta já tiver terminado, a correção passa a ser o pedido seguinte. Alt+Enter põe o texto em espera para a resposta seguinte. Esc interrompe a resposta em curso.

Ctrl+V anexa uma imagem da área de transferência (em Linux, requer `wl-paste` ou `xclip`). O texto longo que colas aparece recolhido no ecrã, mas chega ao Lumo na íntegra. O título do terminal indica se há atividade. Por predefinição, o terminal emite um sinal sonoro quando uma resposta demora mais de dez segundos.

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

O Lumo pesquisa na Web através da Proton. Os pedidos locais de `fetch_url` podem aceder a localhost e exigem autorização para endereços privados.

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
| `yolo` | Executa as ferramentas de uso corrente sem pedir autorização. |
| `plan` | Lê e pesquisa. |

## permissions.try

Escolhe um modo para voltar a experimentar as mesmas seis chamadas a ferramentas.

## permissions.web

Adicionar conteúdo da Web a esta sessão.

## permissions.guards

Mesmo em `yolo`, as ações sinalizadas exigem autorização. Por exemplo, enviar ficheiros, executar `git push` ou comandos de administrador, aceder a credenciais ou a ficheiros `.env` e fazer alterações fora do projeto. Se não puder pedir autorização, a CLI recusa essas ações. Estas verificações não isolam a shell.

Se entrar na sessão conteúdo externo não fidedigno, os modos `auto-edit` e `yolo` pedem autorização antes de fazer outras alterações ou executar comandos. A CLI remove caracteres de controlo invisíveis de ficheiros externos e de resultados MCP.

## permissions.rules

Num pedido de autorização normal, a tecla `s` guarda uma regra allow em `.lumo/settings.local.json` para sessões futuras. Nas regras de permissões do Claude Code, `deny` tem prioridade sobre `ask`, e `ask` sobre `allow`. Uma regra allow não dispensa a aprovação de uma ação sinalizada.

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

Por predefinição, a CLI guarda as conversas em JSON sem cifragem em `~/.config/lumo-cli/sessions/`. As conversas não são sincronizadas com a aplicação Web. Inicia a CLI com `--no-save` para não guardar a conversa. Dá um nome à sessão com `-n` ou `/rename`. Retoma a sessão mais recente desta pasta com `-c` ou usa `-r <session-id>`.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

O formato de exportação predefinido é Markdown. O Lumo pode pesquisar e ler sessões anteriores desta pasta. A ferramenta `remember` escreve notas do projeto em `./LUMO.md`, sujeitas às permissões de edição habituais.

## integrations.title

Integração com o Claude Code, o Proton Mail e editores

## integrations.claude

O lumo-cli lê os formatos do Claude Code para hooks, servidores MCP, subagentes, comandos iniciados por uma barra, permissões e plugins. Também carrega Agent Skills. Usa `--claude-plugins` para carregar os plugins ativados no Claude Code.

Os 15 plugins da Proton incluídos contêm 68 skills das aplicações Lumo. Todos os plugins estão inicialmente desativados. Lista-os com `lumo-cli proton-plugins` ou ativa um deles com `lumo-cli proton-plugins enable engineering`.

Usa `lumo-cli mcp list` para consultar os servidores e `lumo-cli mcp login <name>` para te autenticares com OAuth no navegador. Quando os servidores disponibilizam muitas ferramentas, o Lumo pode procurá-las e ativá-las conforme necessário.

## integrations.mail

Executa `lumo-cli mcp add proton-mail`. Quando a CLI pedir, introduz o nome de utilizador e a palavra-passe fornecidos pelo Proton Mail Bridge. O Bridge decifra o correio neste computador. O Lumo pode listar, pesquisar e ler mensagens. A CLI trata o correio como conteúdo externo. O envio exige sempre autorização, mesmo em `yolo`.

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

`lumo-max` é o modelo predefinido. Com um plano, a linha de estado mostra saldos separados para Max e Lite. Os modelos `lumo-lite`, `apertus-15`, `lumo-preview` e `auto` consomem a quota Lite. A disponibilidade do Preview pode variar. Os passos que analisam imagens novas usam Lite. A geração de imagens tem uma quota própria.

## quota.apikey

Se iniciares sessão com o plano, `lumo-cli keys` lista as chaves e as datas de validade. O comando `lumo-cli keys create "laptop"` mostra a nova chave uma única vez e `lumo-cli keys delete laptop` elimina-a. Para passar do plano predefinido para créditos de API, guarda uma chave com `lumo-cli login --with-api-key` e seleciona-a com `lumo-cli --auth api-key`.

## quota.rounds

Num plano, cada ronda consome uma mensagem. Cada passo de um subagente também conta como uma ronda. Gerar um título automático custa uma mensagem Lite. Usa `--no-title` para dispensar os títulos automáticos. Introduz `/limits` para consultar o saldo do plano.

A linha de estado mostra a utilização do contexto. Por predefinição, quando esta atinge 85%, a CLI apaga os resultados antigos das ferramentas sem gastar mensagens. Se necessário, resume trocas anteriores pelo custo de uma mensagem do plano. Durante a sessão, `read_output` recupera partes omitidas de resultados longos.

## quota.try

Repetir pedido

## quota.limits

O projeto avisa que uma utilização muito acima dos padrões normais pode ser considerada excessiva. Alterações no serviço podem interromper o funcionamento da CLI. [Roteiro do projeto](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Com um plano, avalia a última resposta com `/feedback up` ou `/feedback down`. A Proton só recebe o pedido e a resposta mediante consentimento. Usa `/sign on` para adicionar o Lumo como coautor nos comandos `git commit` simples.

## benchmark.title

Teste comparativo de modelos

## benchmark.caption

O teste compara pontuações, números de mensagens e tempos médios em seis configurações e cinco tarefas.

## benchmark.results

Em 12 de dezembro de 2026, o projeto avaliou cinco tarefas numa escala de 0 a 1 com verificações automáticas. Cada configuração executou a tarefa de programação uma vez, com um limite de 20 mensagens. Executou as restantes tarefas duas vezes cada. A pequena dimensão da amostra limita a comparação.

| Configuração | Pesquisa | Edição | Redação | Programação | Discernimento | Pontuação média | Total de mensagens | Tempo médio |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Max | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 34 | 52 s |
| Max com raciocínio | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 35 | 84 s |
| Lite | 1.00 | 1.00 | 1.00 | 1.00 | 0.80 | 0.96 | 40 | 27 s |
| Lite com raciocínio | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 33 | 35 s |
| Preview | 1.00 | 0.90 | 1.00 | 1.00 | 1.00 | 0.98 | 31 | 22 s |
| Apertus | 0.44 | 0.00 | 0.75 | 0.00 | 0.00 | 0.24 | 20 | 27 s |

[Tarefas, resultados e limitações do teste (em italiano)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/benchmark-modelli.md)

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

[Instalar lumo-cli](#installtitle) · [Primeira sessão](#starttitle) · [Exemplo de edição](#exampletitle) · [Permissões](#permissionstitle) · [Dados e armazenamento](#datatitle) · [Integrações](#integrationstitle) · [Modelos e quota](#quotatitle) · [Teste comparativo](#benchmarktitle) · [FAQ](#faqtitle)

## data.replay

Repetir a cifragem

## notfound.title

Página não encontrada

## notfound.text

Este endereço não existe no site do lumo-cli. Volta à página inicial ou escolhe um idioma.

## notfound.home

Ir à página inicial
