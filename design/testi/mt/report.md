# Verifika tat-traduzzjoni bil-Malti

Is-sorsi kienu `site.md`, `seo.json` u `llms.txt` bl-Ingliż għall-verżjoni v0.12.0, flimkien mal-ħames blokok ta’ `blocchi-nuovi.md`. L-għodda `controlli.py` ta’ writer tappoġġa biss l-Ingliż u t-Taljan. Għall-Malti qrajt it-traduzzjoni maġenb is-sors biex nivverifika l-lingwa, it-ton u t-tifsira.

| Kontroll tal-istruttura | Riżultat |
| --- | --- |
| Blokok u ordni | 65 mill-paġna oriġinali u 5 oħra, b’kollox 70 fl-ordni tas-sors. |
| Kodiċi u tabelli | 12-il blokka ta’ kodiċi identika għas-sors, 73 silta ta’ kodiċi fit-test u 4 tabelli. Iċ-ċifri tas-6 ringieli tat-tqabbil jaqblu mas-sors. |
| Destinazzjonijiet tal-links | Is-26 link tal-paġna u l-11 tal-indiċi jaqblu mas-sors. L-4 links komuni għaż-żewġ menus għandhom l-istess tikketti. |
| Mistoqsijiet frekwenti | It-3 mistoqsijiet u t-tweġibiet jaqblu kelma b’kelma fil-paġna, fid-data ta’ FAQPage u fl-indiċi. |
| JSON | Il-fajl inqara b’suċċess. L-istruttura taċ-ċwievet, il-verżjoni, il-prezz, il-munita u l-kampijiet tekniċi jaqblu mas-sors. |
| Titli u deskrizzjonijiet | 58 karattru fit-titlu tat-tfittxija u 151 fid-deskrizzjoni. Għal Open Graph u Twitter it-titli għandhom 58 karattru u d-deskrizzjonijiet 155. Id-deskrizzjoni ta’ SoftwareApplication għandha 153. |

L-istruzzjonijiet jużaw l-imperattiv fis-singular, bħal “Agħżel” u “Ħaddem”. Il-kliem “pjan” u “krediti tal-API” iżomm iż-żewġ modi ta’ ħlas distinti. “Ċavetta” tirreferi għaċ-ċavetta tal-API, u “tast” għal buttuna tat-tastiera. Il-kmandi u l-eżempju li jidher fit-terminal baqgħu bl-Ingliż.

“Long pastes fold onscreen” saret “Meta twaħħal test twil, fuq l-iskrin jidher imqassar”. Il-bqija tas-sentenza tispeċifika li Lumo jirċievi t-test sħiħ. “Ring the bell” saret “it-terminal jagħti sinjal bil-ħoss”.

Ma żdiedu ebda fatti dwar il-prodott. Ma fadalx mistoqsijiet miftuħa.

## Aggiornamento v0.16.1

Ġew aġġornati 10 blokok mis-70 tal-paġna. Iż-żewġ blokok ta’ kmandi u t-63 silta ta’ kodiċi fit-test ta’ dawk l-10 blokok jaqblu mas-sors Ingliż. Is-26 link tal-paġna u t-12 tal-indiċi jwasslu għall-istess destinazzjonijiet bħall-links Ingliżi. It-3 mistoqsijiet frekwenti u t-tweġibiet tagħhom jaqblu kelma b’kelma fit-tliet fajls.

F’`seo.json` inbidlet biss id-deskrizzjoni ta’ `SoftwareApplication`. Għandha 152 karattru. F’`llms.txt` inbidlu żewġ paragrafi u żdiedet il-gwida għall-plugins. Id-deskrizzjoni qasira ssemmi l-kitba, ir-riċerka u l-iżvilupp, l-għodod u l-għażla bejn pjan u ċavetta API.

“Steers the current reply” saret “Lumo jqis il-messaġġ fil-pass li jmiss tat-tweġiba”. “Marketplace” saret “katalgu tal-plugins”. L-għodda `controlli.py` ma tappoġġjax il-Malti. Qrajt l-għaxar blokok maġenb is-sors, b’attenzjoni għal meta tintalab approvazzjoni u kemm jiswa kull pass b’immaġnijiet ġodda. Ma fadalx mistoqsijiet miftuħa.

## Aggiornamento v0.18 (benchmark)

Qrajt is-seba’ blokok maġenb is-sors Ingliż. Żewġ blokok ġodda jkopru l-pjan ta’ ħidma. Iċċekkjajt l-erba’ ringieli tat-tabella, it-tmien valuri numeriċi u l-ismijiet tal-aġenti, il-verżjonijiet, il-mudelli u l-metodi ta’ aċċess. It-titlu jaqbel mat-tikketta fil-menu. Il-link fir-riżultati u dak fir-riga aġġornata ta’ `llms.txt` iwasslu għall-istess taqsima tar-README.

“Blind grade” saret “marka fuq xogħol anonimu”. It-test jispjega li l-evalwaturi ma kinux jafu ta’ min kien ix-xogħol. Żammejt it-tieni persuna fl-istruzzjonijiet dwar iċ-ċavetta u ċċekkjajt il-kmandi mas-sors. `controlli.py` ma jappoġġjax il-Malti. Ma fadalx mistoqsijiet miftuħa.

## Aggiornamento 20/12 (benchmark 0.18)

Qrajt iż-żewġ blokok maġenb is-sors Ingliż. Iċċekkjajt l-erba’ ringieli tat-tabella, it-tmien valuri numeriċi, il-marki taż-żewġ evalwaturi u d-dati tal-provi li reġgħu ntużaw. Il-link iwassal għall-istess taqsima tar-README.

“Hardcoded dashboard figures” saret “ċifri miktuba direttament fil-kodiċi tal-pannell”. Il-pjan ta’ ħidma juża “beħsiebu” għall-bidliet ippjanati. `controlli.py` ma jappoġġjax il-Malti. Ma fadalx mistoqsijiet miftuħa.

## Aggiornamento 21/12 (sito nuovo)

Żammejt it-tieni persuna fl-istruzzjonijiet. Il-marka tirreferi għax-xogħol ippreżentat mingħajr l-isem tal-aġent. Qabbilt il-105 blokok mal-Ingliż u ċċekkjajt il-kompiti, l-approvazzjonijiet u d-distinzjoni bejn il-kwota tal-pjan u l-krediti API. Il-kmandi u l-varjabbli ġew ivverifikati awtomatikament. `controlli.py` ma jappoġġjax il-Malti.

Għadd ta’ kliem fil-blokok il-ġodda: 602.
