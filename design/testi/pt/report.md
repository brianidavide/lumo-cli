# Revisão da tradução portuguesa

A tradução segue o português europeu e usa «tu» nas instruções e «eu» nas perguntas feitas na perspetiva de quem lê. «Ficheiro», «pasta», «palavra-passe», «ecrã» e «área de transferência» são os termos usados nas operações locais. A indicação de que os comandos, as mensagens e a ajuda da CLI estão em inglês encontra-se no rodapé.

## Verificações

| Verificação | Resultado |
| --- | --- |
| Identificadores e ordem de site.md | 65 do texto definitivo e 5 de blocchi-nuovi.md, 70 no total |
| Código e tabelas | 12 blocos de código e 73 trechos de código em linha idênticos ao original, 27 linhas de tabelas com o mesmo número de colunas |
| Destinos de ligações | 26 em site.md e 11 em llms.txt, todos iguais aos da origem |
| Menu completo | 9 entradas, cada uma com 1 a 3 palavras. As 4 entradas comuns têm o mesmo texto e destino nos dois menus. |
| Dados estruturados e metadados | JSON válido, os mesmos campos, a mesma ordem e 36 valores terminais. Os 21 valores técnicos fixos coincidem. |
| Título / descrição (caracteres, incluindo espaços) | Pesquisa 60 / 154, Open Graph 60 / 154, Twitter 60 / 154 |
| Descrição de SoftwareApplication | 154 caracteres. «Para programar» identifica o público e permite conservar as quatro operações e as duas formas de acesso. |
| Perguntas frequentes | 3 pares de pergunta e resposta idênticos em site.md, FAQPage e llms.txt |
| Teste comparativo | 6 configurações, 8 células numéricas por configuração verificadas com o original |
| Palavras | 1960 em site.md e 365 em llms.txt, incluindo rótulos, texto das ligações e números das tabelas. Excluem-se os identificadores de bloco, os destinos das ligações e o código entre acentos graves. |

O verificador de estilo `controlli.py` só aceita italiano e inglês. A revisão do português foi feita por leitura, incluindo as condições de autorização, o alcance da cifragem, as quotas e os dados que ficam no disco.

## Terminologia e adaptações

- «Plano» designa o acesso por subscrição e «créditos de API» o saldo gasto com uma chave. «Quota» e «saldo» distinguem o limite de utilização da quantidade disponível. Os nomes dos modelos e os valores do teste conservam a grafia original.
- «Chave de acesso» traduz *passkey*, «token de sessão» traduz *session token* e «cifragem» descreve a proteção do conteúdo da mensagem. As definições das ferramentas seguem fora desse conteúdo. Mantiveram-se os nomes dos serviços de armazenamento de credenciais.
- *On your PATH* passou a «numa pasta incluída no PATH». Para *long pastes fold onscreen*, o texto diz que o conteúdo colado aparece recolhido no ecrã e chega ao Lumo na íntegra. «Sinal sonoro» traduz *bell*.
- «Roteiro» traduz *roadmap*, «exemplo de configuração» traduz *configuration recipe* e «teste comparativo» traduz *benchmark*. «Repetir a cifragem» identifica a ação do botão na secção de dados. Nas pré-visualizações sociais, «por defeito» abrevia «por predefinição».
- Os comandos, atalhos, teclas de aprovação, caminhos e transcrição do terminal mantêm-se em inglês. Nas tabelas do teste, manteve-se o ponto decimal da fonte. Os nomes dos modos e das regras continuam a corresponder aos da CLI.

Afirmações acrescentadas à fonte: 0. Dúvidas em aberto: 0.

## Atualização v0.16.1

Dos 70 blocos de `site.md`, foram revistos os 10 indicados no original inglês. Nestes blocos, os 63 trechos de código em linha e os 2 blocos de código coincidem com o original.

As 26 ligações da página e as 12 de `llms.txt`, incluindo a nova ligação ao guia de plugins, apontam para os mesmos destinos da versão inglesa. As 3 perguntas frequentes e respetivas respostas coincidem nos três ficheiros. O título e a descrição para pesquisa têm 60 e 154 caracteres. A descrição de `SoftwareApplication` tem 154.

O `controlli.py` só tem regras para inglês e italiano. A revisão do português europeu foi feita por leitura, mantendo o tratamento por «tu».

No exemplo de escrita, «compare o que afirmam» indica o que o Lumo deve comparar nos dois rascunhos. «Catálogo» designa o local de instalação referido como *marketplace* nos comandos.

Sem dúvidas em aberto.

## Aggiornamento v0.18 (benchmark)

A revisão abrangeu sete blocos de `site.md` e uma linha de `llms.txt`. As oito notas e posições médias das quatro linhas do quadro coincidem com o original. O título da secção coincide com a entrada do menu. As duas ligações aos resultados apontam para a secção do README.

Usou-se «avaliação cega» para a atribuição de notas sem identificação dos agentes e «posição média» para o lugar na ordenação. Nesta atualização usa-se a vírgula decimal. Mantiveram-se o português europeu e o tratamento por «tu». O `controlli.py` só aceita italiano e inglês. O texto foi revisto por leitura. Sem dúvidas em aberto.

Os quatro valores da coluna «Modelo e acesso» mantêm a redação inglesa exigida pela verificação da publicação.

## Aggiornamento 20/12 (benchmark 0.18)

Revimos os dois blocos de resultados e planos. Conferimos as oito notas e posições médias das quatro linhas do quadro, as quatro notas individuais dos avaliadores, as versões, as datas e a ligação ao README. Mantivemos a vírgula decimal e os nomes dos modelos e das modalidades de acesso tal como aparecem no quadro inglês. «Valores inscritos diretamente no código do painel» descreve a forma como os números foram incluídos. O texto foi relido em português europeu. O `controlli.py` só abrange inglês e italiano. Sem dúvidas em aberto.

## Aggiornamento 21/12 (sito nuovo)

Os 105 blocos seguem a ordem do inglês. As instruções mantêm a segunda pessoa do singular e o vocabulário de português europeu, incluindo «ficheiro», «telemóvel» e «cifragem». A revisão distinguiu a quota do plano dos créditos API e verificou os modos em que o envio de correio exige aprovação. O `controlli.py` não abrange o português.
