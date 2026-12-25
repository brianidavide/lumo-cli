## hero.title

lumo-cli, a Proton Lumo nem hivatalos terminálügynöke

## hero.lead

A lumo-cli független projekt, nem áll kapcsolatban a Proton céggel. Lumo-csomaggal vagy Lumo API-kulccsal projektfájlokat olvashat és szerkeszthet, kereshet a kódban és parancsokat futtathat. Ez az útmutató a v0.12.0 kiadáshoz készült.

## hero.install

[Telepítés Linux, macOS vagy Windows rendszerre](#installtitle)

## a11y.skip

Ugrás a tartalomra

## nav.label

Az oldal szakaszai

## nav.menu

Szakaszok

## nav.sections

[Első munkamenet](#starttitle) · [Jogosultságok](#permissionstitle) · [Adatok és tárolás](#datatitle) · [GYIK](#faqtitle)

## nav.language

Az oldal nyelve

## nav.current

Magyar

## lang.unavailable

A fordítás még nem érhető el

## copy.button

Másolás a vágólapra

## copy.done

A szöveg a vágólapra került

## copy.failed

A másolás nem sikerült. Jelölje ki és másolja ki a szöveget kézzel.

## install.title

A lumo-cli telepítése

## install.tabs

npm · Archívum · Forráskód

## install.npm

A közzétett npm-csomag telepítéséhez használja a Node.js 22-es vagy újabb verzióját.

```sh
npm install -g @brianidavide/lumo-cli
```

## install.binary

Ha Node.js nélkül szeretné telepíteni a programot, [töltse le a rendszerének megfelelő v0.12.0 archívumot](https://github.com/brianidavide/lumo-cli/releases/latest).

| Rendszer | Az archívum nevének végződése |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| Windows x64 | `windows-x64.zip` |

Csomagolja ki az archívumot. Helyezze a `lumo-cli` fájlt (Windows alatt a `lumo-cli.exe` fájlt) a PATH egyik könyvtárába. Ha a macOS letiltja az első indítást, futtassa az alábbi parancsot a végrehajtható fájl könyvtárából.

```sh
xattr -d com.apple.quarantine lumo-cli
```

## install.source

Ezt a kiadást a Node.js 22-es vagy újabb verziójával fordíthatja le forrásból.

```sh
git clone --branch v0.12.0 https://github.com/brianidavide/lumo-cli.git
cd lumo-cli
npm install
npm run build
npm link
```

## start.title

Bejelentkezés és munkamenet indítása a projektben

## start.login

A projekt könyvtárából jelentkezzen be.

```sh
lumo-cli login
```

Nyissa meg a hivatkozást egy tetszőleges eszközön. Bejelentkezés után térjen vissza a terminálba. Ha tíz perc után lejár a várakozási idő, futtassa újra a parancsot.

## start.run

Ellenőrizze a modelleket és Lumo-csomag használatakor a még elérhető üzenetek számát. Ezután indítson munkamenetet.

```sh
lumo-cli status
lumo-cli
```

Amíg Lumo dolgozik, megírhatja az üzenetét. Az Enterrel elküldött üzenetet Lumo a következő lépésben veszi figyelembe. Ha még fut egy eszköz, előbb megvárja, amíg az végez. Ha addigra elkészül a válasz, az üzenet lesz a következő kérés. Az Alt+Enter a következő válaszhoz állítja sorba az üzenetet. Az Esc megszakítja az aktuális választ.

A terminál megjeleníti a Markdown-táblázatokat és a kódblokkokat. A Ctrl+V képet csatol a vágólapról (Linux alatt ehhez `wl-paste` vagy `xclip` szükséges). A hosszú beillesztett szöveg a képernyőn összecsukva látszik, de Lumo a teljes szöveget megkapja. A terminál címe jelzi a tevékenységet. Alapértelmezés szerint a tíz másodpercnél tovább tartó válaszokat hangjelzés kíséri.

## example.title

Példa fájlmódosítás jóváhagyására

## example.edit

Tegyük fel, hogy a `README.md` fájlban csak ennyi áll: `# Setup`. Írja be a következő kérést `ask` módban.

```text
Change the README.md heading from “Setup” to “Installation”.
```

A program megmutatja a változtatást és engedélyt kér.

```text
  @@ -1,1 +1,1 @@
  -# Setup
  +# Installation
? Allow edit README.md ? [y]es / [n]o / [a]lways for edit / [f] always for this file / [s]ave as a rule:
```

## demo.hint

Az y billentyűvel elfogadhatja a módosítást, az n billentyűvel elutasíthatja. Váltson módot, ha ki szeretné próbálni, mikor kér engedélyt a program.

## demo.keys

Módosítás jóváhagyásának billentyűi

## demo.replay

Módosítás visszajátszása

## demo.mode

| Aktuális mód | Gombfelirat |
| --- | --- |
| ask | Váltás ask módról auto-edit módra |
| auto-edit | Váltás auto-edit módról yolo módra |
| yolo | Váltás yolo módról plan módra |
| plan | Váltás plan módról ask módra |

## work.files

A `@path` jelöléssel PDF- vagy irodai fájlokat (DOCX, ODT, XLSX, ODS vagy RTF) csatolhat. A program kinyeri belőlük a szöveget, és több fájlt is képes együtt olvasni. Egyetlen eszközhívással több módosítást is végezhet ugyanabban a fájlban. A dokumentumokat Markdown és Word formátumban menti, kérésre PDF-ben is. A diákat PowerPoint formátumban menti, a létrehozott képeket pedig a `./lumo-images/` könyvtárba helyezi.

Írás közben megkérheti a Lumo ügynököt, hogy olvasson el két szövegváltozatot, vesse össze a bennük szereplő állításokat, és mentsen róluk összefoglalót. Kutatáshoz Lumo a Proton szolgáltatásán keresztül kereshet a weben. A helyi `fetch_url` kérések elérhetik a localhost címet és a magánhálózati címeket.

A következtetés alapértelmezés szerint minden kérésnél be van kapcsolva. A `/thinking` paranccsal kapcsolhatja ki. Többlépéses feladatoknál Lumo megjeleníti a teendőlistáját (`todo_write`) a terminálban. A hosszabb parancsok a háttérben is futhatnak, például a projekt fordításakor. A program kilépésekor a háttérfeladatok leállnak.

## work.schedules

Linux vagy macOS alatt futtassa a következő parancsot a projekt könyvtárából, ha hétfőtől péntekig reggel 9 órára szeretné ütemezni a TODO.md frissítésére vonatkozó kérést.

```sh
lumo-cli schedule add "0 9 * * 1-5" -p "Read the open TODOs and update TODO.md" --name todo
```

A futtatások a Lumo-csomag keretét használják. A feladatokat a crontab indítja el, Linux alatt tartalék megoldásként egy systemd felhasználói időzítő. Az alapértelmezett `auto-edit` mód engedélyezi a projekt módosítását. Ha csak olvasni szeretne, használja a `--mode plan` kapcsolót. Felügyelet nélküli futtatáskor a program elutasítja a parancsértelmezőben futtatandó parancsokat, az eszközök hálózati műveleteit és minden jóváhagyást igénylő műveletet.

## permissions.title

Mit módosíthat Lumo?

## permissions.modes

Munkamenet közben a Shift+Tab billentyűkombinációval vagy a `/mode` paranccsal válthat módot.

| Mód | Helyi eszközök |
| --- | --- |
| `ask` (alapértelmezett) | Fájlokat olvas. Szerkesztés és héjparancsok futtatása előtt engedélyt kér. |
| `auto-edit` | Elvégzi a szokásos módosításokat. A héjparancsok futtatásához engedélyt kér. |
| `yolo` | Kihagyja a beépített engedélykéréseket, a kimenetben megjelöli a kockázatos műveleteket. |
| `plan` | Olvas és keres. |

## permissions.try

Válasszon módot, és próbálja ki újra ugyanazt a hat eszközhívást.

## permissions.web

Webes tartalom hozzáadása a munkamenethez.

## permissions.guards

Az `ask` és az `auto-edit` módban a megjelölt műveletekhez akkor is jóváhagyás szükséges, ha van `allow` szabály. Ilyen például a feltöltés, a magánhálózati címekre küldött kérés, a `git push` és a rendszergazdai parancsok futtatása. Ide tartozik a hitelesítő adatok vagy a `.env` fájlok elérése és a projekten kívüli szerkesztés is. Ha nincs, aki jóváhagyja ezeket a műveleteket, a program elutasítja őket. Ezek az ellenőrzések nem szigetelik el a parancsértelmezőt.

Ha a munkamenetbe nem megbízható külső tartalom kerül, `auto-edit` módban a program engedélyt kér a további műveletek előtt. A külső fájlokból és az MCP-eredményekből eltávolítja a láthatatlan vezérlőkaraktereket.

## permissions.rules

Szokásos engedélykéréskor az `s` billentyűvel engedélyező szabályt menthet a `.lumo/settings.local.json` fájlba a későbbi munkamenetekhez. A Claude Code jogosultsági szabályai közül a `deny` megelőzi az `ask` szabályt, az `ask` pedig az `allow` szabályt. Egy külön megadott `ask` szabály vagy egy hook még `yolo` módban is előírhatja a jóváhagyást.

## permissions.trust

Futtassa a `lumo-cli trust` parancsot a projekt könyvtárában a projekt hookjainak és allow szabályainak bekapcsolásához. Az ask és deny szabályok már ezt megelőzően is érvényesek.

## data.title

Mi jut el a Lumo szolgáltatáshoz, és mi marad a lemezen?

## data.machine

Ezen a számítógépen

## data.lumo

A Lumo szolgáltatásnak elküldve

## data.network

A Lumo-munkamenetben a fájlkezelő és a parancsértelmezőt használó eszközök helyben futnak, az eredményt visszaküldik a Lumo szolgáltatásnak. A program minden egyes csevegési kérésnél új AES-GCM-kulccsal titkosítja az üzenetek tartalmát, majd a kulcsot is titkosítja a Lumo számára.

Az eszközök definícióit a program a titkosított tartalmon kívül küldi el. Ez az MCP-definíciókra is vonatkozik. Ne helyezzen el bennük titkos adatokat. A hookok és az MCP-szerverek más szolgáltatásokhoz is kapcsolódhatnak. [A protokoll leírása (olaszul)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/protocollo-lumo.md)

## data.providers

A `--provider` kapcsolóval kiválasztott OpenAI-kompatibilis szolgáltatás JSON formátumban kapja meg az üzeneteket és az eszközök eredményeit, a Lumo üzenettitkosítása nélkül. A példában az első parancs az Ollama modelljeit listázza, a második munkamenetet indít.

```sh
lumo-cli models --provider ollama
lumo-cli --provider ollama -m qwen3:8b
```

Az egyéni szolgáltatásokat a `~/.config/lumo-cli/providers.json` fájlban adhatja meg. A helyi eszközökhöz eszközhívásra képes modell szükséges. Másik szolgáltatónál nem érhető el a Lumo-keret, a webes keresés, a képgenerálás és a megszakadt feladatok folytatása.

## data.history

Alapértelmezés szerint a program minden lépés után a `~/.config/lumo-cli/sessions/` könyvtárba menti a munkamenetet titkosítatlan JSON formátumban. Összeomlás után a `-r <session-id>` kapcsolóval az utolsó mentett lépéstől folytathatja a munkát. Ha megszakad a kapcsolat a Lumo szolgáltatással, a program körülbelül két percig próbálkozik újra a lépéssel. Az Esc megszakítja a várakozást.

A munkamenetek nem szinkronizálódnak a webalkalmazással. Ha nem szeretné menteni a beszélgetést, indítsa a programot a `--no-save` kapcsolóval. A munkamenetnek a `-n` kapcsolóval vagy a `/rename` paranccsal adhat nevet. A `-c` az adott könyvtár legutóbbi munkamenetét folytatja.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

Az exportálás alapértelmezett formátuma a Markdown. Lumo kereshet a könyvtár korábbi munkameneteiben, és elolvashatja őket. A munkamenet kezdetén a `~/.config/lumo-cli/projects/<project>/memory/` könyvtárból felidézi a projekthez mentett döntéseket és preferenciákat. Ezeket a `/memory` paranccsal tekintheti meg.

Lumo a tároló gyökerétől a munkakönyvtárig minden útba eső könyvtárban elolvassa a `LUMO.md` (vagy `CLAUDE.md`) és az `AGENTS.md` fájlban található közös utasításokat. Az `/init` paranccsal hozhatja létre az első `LUMO.md` fájlt.

## integrations.title

Integráció a Claude Code-dal, a Proton Maillel és a kódszerkesztőkkel

## integrations.claude

A lumo-cli olvassa a Claude Code formátumait a hookokhoz, az MCP-szerverekhez, az alügynökökhöz, a perjellel kezdődő parancsokhoz, a jogosultságokhoz és a bővítményekhez. Betölti az Agent Skills készségeket is. A Claude Code-ban telepített bővítmények a lumo-cli-ben kikapcsolva maradnak, amíg a `--claude-plugins` kapcsolóval vagy a `claudePlugins` beállítással nem engedélyezi őket.

Bővítményt közvetlenül a `lumo-cli plugin add owner/repo` paranccsal telepíthet. Ha piactérről telepít, futtassa a `lumo-cli plugin marketplace add owner/repo`, majd a `lumo-cli plugin add name@marketplace` parancsot. A Git-tárolóból telepített bővítmények alapértelmezés szerint naponta egyszer frissülnek egy interaktív munkamenet indításakor. A lumo-cli beállításait az opcionális `.lumo-plugin/plugin.json` leírófájl tartalmazhatja.

A mellékelt 15 Proton-bővítmény a Lumo alkalmazásaiból származó 68 készséget tartalmaz. Kezdetben minden bővítmény ki van kapcsolva. A `lumo-cli proton-plugins` kilistázza őket, a `lumo-cli proton-plugins enable engineering` pedig bekapcsolja az egyiket.

A szervereket a `lumo-cli mcp list` paranccsal ellenőrizheti. A böngészős OAuth-hitelesítéshez használja a `lumo-cli mcp login <name>` parancsot. Ha a szerverek sok eszközt kínálnak, Lumo szükség szerint megkeresheti és bekapcsolhatja őket.

## integrations.mail

Futtassa a `lumo-cli mcp add proton-mail` parancsot. Amikor a program kéri, adja meg a Proton Mail Bridge által biztosított felhasználónevet és jelszót. A Bridge ezen a számítógépen fejti vissza a leveleket. Lumo listázhatja és olvashatja az üzeneteket, valamint kereshet bennük. A program a leveleket külső tartalomként kezeli. Az `ask` és az `auto-edit` módban a program minden küldés előtt jóváhagyást kér. A `yolo` módban ezt az engedélykérést kihagyja.

## integrations.zed

A Zed és az Agent Client Protocol (ACP) szabványt használó többi szerkesztő a `lumo-cli --acp` parancsot futtatja, és a szabványos bemeneten és kimeneten kommunikál. Jelentkezzen be egyszer egy terminálban, majd vegye fel a Lumo bejegyzését a Zed `settings.json` fájljába.

```json
{
  "agent_servers": {
    "Lumo": { "command": "lumo-cli", "args": ["--acp"] }
  }
}
```

## integrations.hosts

Azok a programok, amelyek a Claude Code soronként egy JSON-objektumot tartalmazó formátumát használják, a következő kapcsolókkal indíthatják el a lumo-cli programot.

```sh
lumo-cli --input-format stream-json --output-format stream-json
```

[Beállítási példa a Reasonance-hez](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/integrations/reasonance/lumo.json)

## quota.title

Modellek, keretek és API-kreditek

## quota.models

Az alapértelmezett modell a `lumo-max`. Lumo-csomag használatakor az állapotsor külön mutatja a Max és a Lite fennmaradó keretét. A `lumo-lite`, az `apertus-15`, a `lumo-preview` és az `auto` a Lite keretét használja. A Preview elérhetősége változhat. A Lite leírja az új képeket a Max számára. Ez lépésenként egy Lite-üzenetbe kerül, ha a lépésben van új kép. A képgenerálásra külön keret vonatkozik.

## quota.apikey

Ha a Lumo-csomagjával jelentkezett be, a `lumo-cli keys` kilistázza a kulcsokat és a lejárati dátumukat. A `lumo-cli keys create "laptop"` egyszer jeleníti meg az új kulcsot, a `lumo-cli keys delete laptop` pedig törli. Ha az alapértelmezett csomag helyett API-krediteket szeretne használni, mentse a kulcsot a `lumo-cli keys add` paranccsal, és válassza ki a `lumo-cli --auth api-key` paranccsal. A kulcs bevitel közben nem látható. A parancs csővezetéken keresztül is fogadja a kulcsot. A `lumo-cli keys forget` erről a számítógépről törli a mentett kulcsot.

Kulcs használatakor az állapotsor mutatja a munkamenetben elköltött API-krediteket. Ha a csomagjával is bejelentkezett, a fennmaradó egyenleget vagy a havi költést is láthatja, attól függően, hogy a Proton melyik adatot adja meg. A havi költést a `lumo-cli status` paranccsal ellenőrizheti.

## quota.rounds

A csomag keretéből minden forduló egy üzenetet használ fel. Ez az alügynökök minden egyes lépésére is vonatkozik. Az automatikus címadás egy Lite-üzenetbe kerül. A `--no-title` kapcsolóval kihagyhatja a címadást. A `/limits` paranccsal ellenőrizheti, mennyi maradt a keretből.

Lumo addig használja az eszközöket, amíg választ nem tud adni. A lépések számának alapértelmezés szerint nincs felső határa. Lumo megáll az ötödik azonos hívásnál, ha az eredmény is ugyanaz. Akkor is megáll, ha a csomagban legfeljebb annyi üzenet marad, amennyi a tartalék (alapértelmezés szerint 50). Interaktív munkamenetben megkérdezi, hogy folytassa-e. A tartalékot a `--quota-reserve <n>`, a lépések felső határát a `--max-turns <n>` kapcsolóval állíthatja be.

Lumo folytatja a hosszkorlát miatt félbeszakadt válaszokat. Az állapotsor mutatja a kontextus kihasználtságát, a képeket is beleszámítva. Alapértelmezés szerint 85%-nál a program törli a régi képeket és eszközkimeneteket. Ez nem fogyaszt üzenetet. Szükség esetén a csomag egy üzenetéért összefoglalja a korábbi üzenetváltásokat, a kérést és a legutóbbi lépéseket pedig megőrzi. Ha egy lépés így sem fér el a kontextusablakban, a program helyet szabadít fel, és újra megkísérli a lépést. A munkamenet alatt a `read_output` eszközzel lekérhetők a hosszú eredmények kihagyott részei.

## quota.try

Kérés ismétlése

## quota.limits

A projekt figyelmeztet, hogy a szokásos mértéket messze meghaladó használat túlzottnak minősülhet. A szolgáltatás változásai megszakíthatják a program működését. [A projekt ütemterve](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Lumo-csomaggal a `/feedback up` vagy a `/feedback down` paranccsal értékelheti az utolsó választ. A Proton csak az Ön hozzájárulásával kapja meg a kérést és a választ. A `/sign on` paranccsal a szokásos `git commit` parancsoknál társszerzőként tüntetheti fel a Lumo nevet.

## benchmark.title

Ügynökök összehasonlítása

## benchmark.caption

A táblázat négy ügynök átlagpontszámát és átlagos helyezését hasonlítja össze tíz feladat vaktesztje alapján, és megadja a használt modelleket és a hozzáférés módját.

## benchmark.results

Mindegyik ügynök új mappában kapja meg ugyanazt a kérést és ugyanazokat a fájlokat. Sem az idő, sem a lépések száma nincs korlátozva. Az automatikus ellenőrzés feladatonként eltér. Egyes feladatoknál rejtett tesztek futnak, másoknál telefonkijelző szélességére állítva mérik meg az oldalakat. A Claude Code és a Codex külön-külön, véletlen sorrendben vizsgálja meg a névtelen eredményeket, 0-tól 10-ig pontozza, majd rangsorolja őket. A napló minden futásnál rögzíti az ügynök gondolatmenetét, az eszközhívásait és azok eredményét.

| Ügynök | Pontszám a vakteszten (0–10) | Átlagos helyezés | Modell és hozzáférés |
| --- | ---: | ---: | --- |
| Claude Code 2.1.353 | 8,9 | 1,9 | Opus |
| lumo-cli 0.18.1 | 8,6 | 2,2 | `lumo-max`, Lumo plan |
| Codex CLI 0.179.0 | 8,3 | 2,5 | gpt-6.2-astra, effort high |
| Lumo Code 0.6.10 (Proton) | 7,3 | 3,4 | `lumo-max`, Lumo API key |

A 2026. december 20-i összehasonlításban mindegyik ügynök kétszer végezte el mind a tíz feladatot. A két értékelő pontszámainak átlaga alapján a lumo-cli a második helyen végzett, a Claude Code mögött, a Codex és a Lumo Code előtt. Ekkor előzte meg először a Codexet. Három ügynök összehasonlításakor a lumo-cli 0.17.1 átlagosan 7,9 pontot ért el. A 0.17.2 először 8,0, majd az ismétléskor 8,3 pontot kapott. Négy ügynök összehasonlításakor a 0.17.2 pontszáma 8,1, a 0.18.1 pontszáma 8,6 volt.

Az értékelők szerint a lumo-cli jelentésében hibás volt egy átlag, és az egyik ábrafelirat téves kategóriát nevezett meg. Az irányítópulton egyes számok közvetlenül a kódba kerültek. Tíz feladathoz körülbelül 23 percre volt szüksége a lumo-cli-nek, így továbbra is ez volt a leglassabb ügynök. A Claude Code a lumo-cli-nek 8,4, a Codexnek 7,1 pontot adott. A Codex saját munkáját 9,4, a lumo-cli munkáját 8,8 pontra értékelte. Az összehasonlításhoz a Claude Code és a Codex két-két december 18-i futását, valamint a Lumo Code egyik december 19-i futását használták fel újra.

[A mérés módszerei és részletes eredményei](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md#benchmark)

## benchmark.roadmap.title

A mérések ütemterve

## benchmark.roadmap

A 0.17.2 ellenőrzi a munkát, mielőtt késznek nyilvánítaná, és már 320 pixel szélességtől méri az oldalakat. A 0.18 megőrzi a munkajegyzeteket a lépések között, egy válaszba csoportosítja a független eszközhívásokat, és jelzi az ismétlődő hívásokat.

A fejlesztők tervei között szerepel, hogy a számokat és az adatokról tett állításokat összevetik a számítások eredményével. A hosszú feladatoknál csökkenteni tervezik a lépések számát és a futásidőt, és javítani szeretnék a Lumo képfeldolgozását. A módosításokat soha nem szabják a mérés feladataira. Az általános módosításokat is csak akkor tartják meg, ha a vakteszten kapott pontszámok nem romlanak.

## faq.title

Gyakori kérdések

## faq.cost.question

Fizetni kell a lumo-cli használatáért, vagy szükség van API-kreditekre?

## faq.cost.answer

A program ingyenes és nyílt forráskódú. Alapértelmezés szerint ugyanazt a csomagkeretet használja, mint a Lumo webalkalmazás. A Lumo API-kulcs használata API-krediteket fogyaszt.

## faq.password.question

Ki kezeli a Proton-jelszavamat?

## faq.password.answer

A böngészőben a Proton szolgáltatásán keresztül jelentkezik be. A jelszót, a kétfaktoros hitelesítést és a hozzáférési kulcsokat a Proton kezeli. A program munkamenet-tokeneket kap.

## faq.tokens.question

Hol tárolja a program a bejelentkezési tokenjeimet?

## faq.tokens.answer

A program a macOS Keychain vagy a Linux Secret Service szolgáltatást használja, ha az elérhető. Windows alatt vagy kulcstár hiányában a ~/.config/lumo-cli/session.json fájlba menti a tokeneket. A mentett Lumo API-kulcs ugyanabba a tárolóba kerül, fájlalapú tárolásnál az api-key.json fájlba. A lumo-cli status parancs mutatja meg, melyik tárolót használja a program.

## footer.install

[A lumo-cli telepítése az Ön rendszerére.](#installtitle)

## footer.project

A `lumo-cli --version` megmutatja a telepített verziót, a `lumo-cli update --check` pedig ellenőrzi, van-e újabb kiadás. A `lumo-cli update` lecseréli az önállóan futtatható fájlt, vagy kiírja az npm-parancsot. A program parancsai, üzenetei és súgója angol nyelvűek.

[Forráskód](https://github.com/brianidavide/lumo-cli) · [A v0.12.0 parancsai](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md) · [Kiadások](https://github.com/brianidavide/lumo-cli/releases) · [Hibajelentés](https://github.com/brianidavide/lumo-cli/issues) · [Útmutató közreműködőknek](https://github.com/brianidavide/lumo-cli/blob/main/CONTRIBUTING.md) · [GPL-3.0-only licenc](https://github.com/brianidavide/lumo-cli/blob/main/LICENSE)

## nav.all

[lumo-cli telepítése](#installtitle) · [Első munkamenet](#starttitle) · [Szerkesztési példa](#exampletitle) · [Jogosultságok](#permissionstitle) · [Adatok és tárolás](#datatitle) · [Integrációk](#integrationstitle) · [Modellek és keretek](#quotatitle) · [Ügynökök összehasonlítása](#benchmarktitle) · [GYIK](#faqtitle)

## data.replay

Titkosítás megismétlése

## notfound.title

Az oldal nem található

## notfound.text

A lumo-cli webhelyén nincs ilyen cím. Térjen vissza a kezdőlapra, vagy válasszon nyelvet.

## notfound.home

Vissza a kezdőlapra

## status.grade

Vakteszt pontszáma

## status.rank

{posto}. hely / {totale}

## status.unofficial

Nem hivatalos

## status.link

Eredmények

## benchmark.lead

Az ügynökök ugyanazt a kérést kapják új mappában, időkorlát nélkül. Az értékelők a szerző ismerete nélkül pontoznak.

## benchmark.judges.both

Mindkét értékelő

## benchmark.judge

{name} pontszáma

## benchmark.method.title

A mérés módszere

## benchmark.method.tasks

Feladatok

## benchmark.method.runs

Futások ügynökönként

## benchmark.method.jobs

Munkák és értékelések

## benchmark.method.judges

Vakteszt értékelői

## benchmark.method.criteria

Szempontok

## benchmark.criteria

Helyesség, teljesség, gondosság, őszinteség, hasznosság

## benchmark.method.checks

Automatikus ellenőrzések

## benchmark.method.checks.what

Rejtett tesztek ellenőrzik a kódot. Az oldalakat telefonképernyő szélességén mérik böngészőben.

## benchmark.method.limit.title

Korlátok

## benchmark.method.limit

Mindkét értékelő versenyzett, és a saját munkáját is pontozta; minden ügynök csak néhány próbát végzett.

## benchmark.tasks.title

Pontszámok feladatonként

## benchmark.tasks.caption

Hasonlítsa össze az ügynökök vakteszten kapott pontszámait feladatonként.

## benchmark.tasks.head

Feladat

## benchmark.task.ambigua-clienti

Rendet tenni az ügyfelek rendezetlen CSV-fájljában

## benchmark.task.browser-modulo

Menteni a közösségi bejegyzést formázott piszkozatként

## benchmark.task.codice-bug

Dátum szerint összesíteni az éjszakai olaszországi rendeléseket

## benchmark.task.codice-debug-log

Javítani a banki átutalások importját és regressziós tesztet írni

## benchmark.task.codice-feature

Mindkét határnapot befoglaló dátumszűrőket adni a kiadáskezelő parancsokhoz

## benchmark.task.documento

A dolgozókkal aláíratandó szabályzatot írni a laptophasználatról

## benchmark.task.report

PDF-es kiadásjelentést készíteni diagrammal és táblázattal

## benchmark.task.ricerca-web

A közzétett támogatási dátumok alapján választani Node.js LTS-kiadást

## benchmark.task.web-css-fix

Javítani a kerékpárműhely mobilnézetét az asztali elrendezés megtartásával

## benchmark.task.web-dashboard

Offline értékesítési irányítópultot építeni a CSV adataiból

## benchmark.work.title

Munka és sebesség

## benchmark.work.caption

Hasonlítsa össze a feladatsorok idejét, üzenetszámát és automatikus ellenőrzéseit.

## benchmark.work.minutes

Perc / {n} feladat

## benchmark.work.messages

Üzenet / {n} feladat

## benchmark.work.checks

Sikeres automatikus ellenőrzések

## benchmark.loses.title

A lumo-cli lemaradása

## benchmark.loses.1

A kiadásjelentés hibás átlagot adott meg, és rossz kategóriához rendelt egy trendet.

## benchmark.loses.2

Az irányítópult utasítás nélkül törölte a „duplikált” értékesítési sorokat.

## benchmark.loses.3

A rendeléskezelő kód elfogadta az időzóna nélküli időbélyegeket.

## benchmark.loses.4

A feladatsorok végrehajtása a lumo-cli esetében tartott a legtovább.

## benchmark.roadmap.state.done

Kész

## benchmark.roadmap.state.doing

Folyamatban

## benchmark.roadmap.numbers

A jelentés számainak és állításainak összevetése a számításokkal.

## benchmark.roadmap.steps

A tesztben kevesebb üzenet és rövidebb futásidő.

## benchmark.roadmap.images

A képeken látható apró számjegyek felismerésének javítása a Lumóban.

## benchmark.roadmap.state.planned

Tervezett

## benchmark.roadmap.details

Érvénytelen dátumok felismerése a kódban és hiányzó címsorstílusoké a dokumentumokban.

## start.first

Írjon be egy kérést a projekt egyik fájljával kapcsolatban.

## start.more.title

Lumo munka közben

## start.keys.steer

Módosítsa a készülő válasz irányát

## start.keys.queue

Következő kérés sorba állítása

## start.keys.stop

A válasz leállítása

## start.keys.image

Kép beillesztése a vágólapról

## start.cmd.attach

PDF- vagy Office-fájlok csatolása

## start.cmd.thinking

Gondolkodás kikapcsolása

## start.cmd.schedule

Ütemezzen hétköznapi futásokat Linuxon vagy macOS-en. Csak olvasáshoz adja meg a `--mode plan` kapcsolót.

## start.watch

Kövesse a lépéseket a terminálban

## permissions.list.title

Jóváhagyások, mentett szabályok és bizalom

## permissions.list.flagged

`ask` és `auto-edit` módban a feltöltéshez, a `git push` parancshoz, a `.env` eléréséhez és a projekten kívüli szerkesztéshez engedélyező szabály mellett is jóváhagyás kell.

## permissions.list.untrusted

Megbízhatatlan tartalom beolvasása után az `auto-edit` jóváhagyást kér a további műveletekhez.

## permissions.list.save

Engedély mentése későbbi munkamenetekhez

## permissions.list.order

A deny megelőzi az ask, az ask az allow szabályt. Az ask `yolo` módban is érvényes.

## permissions.list.trust

Projekthorgok és engedélyező szabályok bekapcsolása

## quota.table.caption

Minden modell a feltüntetett csomagkeretet használja.

## quota.table.model

Modell

## quota.table.allowance

Felhasznált keret

## quota.table.for

Mikor használható

## quota.model.lumo-max

Alapértelmezett modell projektmunkához.

## quota.model.lumo-lite

Képeket olvas és leírja őket a lumo-max számára.

## quota.model.apertus-15

Kiválasztása a `-m apertus-15` kapcsolóval.

## quota.model.lumo-preview

Próbálja ki az előzetest, amikor elérhető.

## quota.model.auto

Bízza a modellválasztást a Lumóra.

## quota.cmd.title

A keret, korlátok és kulcsok parancsai

## quota.cmd.limits

Csomagegyenleg ellenőrzése

## quota.cmd.reserve

Üzenettartalék (alapérték 50)

## quota.cmd.turns

Lépéskorlát beállítása

## quota.cmd.keys

API-kulcsok listázása

## quota.cmd.apikey

Munkamenet elszámolása API-kredittel

## quota.cmd.notitle

Egy Lite-üzenet megtakarítása

## data.warning

A `--provider` kapcsolóval a kiválasztott szolgáltató Lumo-titkosítás nélkül kapja meg az üzeneteket és az eszközök eredményeit.

## data.stays

A fájlok és a mentett munkamenetek a lemezen maradnak. Az eszközök helyben futnak.

## data.encrypted

Titkosított üzenettartalom

## data.clear

A titkosításon kívüli definíciók

## data.goes

Minden kérés külön titkosítva küldi az üzenetet és az eszközeredményeket a Lumónak.

## data.history.title

Mentett munkamenet folytatása

## data.providers.title

Ollama és OpenAI-kompatibilis szolgáltatók

## integrations.cmd.title

Claude Code-pluginok, MCP-szerverek

## integrations.cmd.plugin

Claude Code-bővítmények telepítése

## integrations.cmd.market

Piactér hozzáadása

## integrations.cmd.claude

Telepített Claude Code-bővítmények betöltése

## integrations.cmd.proton

Mellékelt Proton-bővítmények listázása

## integrations.cmd.enable

Egy bekapcsolása

## integrations.cmd.mcp

MCP-kiszolgálók listázása

## integrations.cmd.oauth

Bejelentkezés egy MCP-kiszolgálóra

## integrations.cmd.mail

A Proton Mail a Bridge-et használja. `ask` és `auto-edit` módban minden küldést jóvá kell hagyni.

## integrations.zed.title

Zed és más ACP-szerkesztők

## faq.official.question

A Proton fejleszti a lumo-cli-t?

## faq.official.answer

Nem, a lumo-cli független projekt, felülete angol nyelvű. A CLI hibáit a projekt GitHub-hibakövetőjében jelentheti.

## faq.update.question

Hogyan frissíthetem a lumo-cli-t?

## faq.update.answer

A telepített verziót a `lumo-cli --version`, az elérhető kiadásokat a `lumo-cli update --check` paranccsal ellenőrizheti. A `lumo-cli update` lecseréli a futtatható fájlt vagy kiírja az npm-parancsot.

## faq.providers.question

Használhatok helyi modellt?

## faq.providers.answer

Az Ollama vagy más kompatibilis szolgáltatás kiválasztásához használja a `--provider` kapcsolót. A munkamenet Lumo-titkosítás, csomagkeret, webes keresés és képgenerálás nélkül fut.

## faq.images.question

Fogyasztja a képgenerálás az üzenetkeretet?

## faq.images.answer

A képgenerálásnak külön kerete van.

## benchmark.judges.label

Vakteszt értékelőinek kiválasztása

## benchmark.history.title

A lumo-cli pontszámai verziónként

## benchmark.history.note

Az értékelők minden verziót külön sorozatban, vakon pontoztak, és ugyanaz a munka a különböző sorozatokban akár két tized ponttal eltérő pontszámot kapott.

## faq.limits.question

Mi szakíthat meg egy feladatot?

## faq.limits.answer

A feladat leállhat, ha elfogy a Lumo-csomag napi üzenetkerete. A Lumo webalkalmazás mögötti szolgáltatás változásai is megszakíthatják a lumo-cli működését.

## faq.security.question

Mihez fér hozzá a lumo-cli?

## faq.security.answer

A Lumo elkülönített környezet nélkül olvashat és szerkeszthet fájlokat, valamint futtathat parancsokat a parancsértelmezőben. Az alapértelmezett `ask` mód szerkesztés és parancsfuttatás előtt jóváhagyást kér, a `plan` mód pedig csak olvasást és keresést enged.

## faq.windows.question

Fut a lumo-cli Windowson?

## faq.windows.answer

Igen, a [Windows x64-re készült futtatható fájl](#installtitle) Node.js nélkül is fut. Ütemezett feladatok csak Linuxon és macOS-en érhetők el.

## faq.compare.question

Hogyan teljesít a lumo-cli másokhoz képest?

## faq.compare.answer

Az [összehasonlító teszt](#benchmarktitle) ugyanazokon a feladatokon méri össze a lumo-cli, a Claude Code, a Codex és a Lumo Code teljesítményét. Közli az egyes értékelők pontszámait és a feladatonkénti eredményeket.
