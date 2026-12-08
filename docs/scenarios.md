# Scénáře Analyst Copilota

Výstupy jsou analytické návrhy pro lidskou kontrolu. Každé podstatné tvrzení
potřebuje zdroj, nebo označení INFERENCE/HYPOTHESIS. Neověřené údaje a nedostupné
zdroje zůstávají explicitní. Jazyk výstupu je výchozí čeština.

| Scénář | Kdy a vstup | Očekávaný výstup |
| --- | --- | --- |
| A — Discovery | Nový požadavek, e-mail, zápis nebo ticket (např. JIRA). | Cíl, aktéři, spouštěč, očekávaný výsledek, omezení; podobná zadání s odkazy a vysvětlením shody; rozpory, mezery a konkrétní otázky zadavateli. |
| B — AS-IS | Funkcionalita, obrazovka, proces nebo modul a cílová verze. | Současné chování; doložené moduly, služby, třídy a metody; DB objekty, sloupce, vazby a čtení/zápisy; API/integrace; historie a rozdíly dokumentace vůči implementaci. |
| C — TO-BE | Upřesněný požadavek a relevantní ověřená AS-IS evidence. | Varianty a trade-offy; dopady na kód, DB/migrace, API/integrace; závislosti, rizika, breaking changes a orientační komplexita; oddělení současného stavu od návrhu. |
| D — Handover | Vybraný návrh s doloženým schválením. | Přiměřený návrh Epic/Story/Task; AC; hlavní, alternativní, chybové a hraniční testy; regresní oblasti; otázky a rizika; vazba požadavek → položka → AC → test. |
| E — L3 analýza | Incident/ticket, postižené prostředí a dostupné release/příznakové podklady. | Seřazené příčiny s jistotou a rozlišujícími ověřeními; chyba/konfigurace/nový požadavek/nejasné; relevantní změny a historické případy; další bezpečný krok a neověřené informace. |

## Příklady zadání

- A: „Použij `analyst-discovery`. Strukturalizuj tento požadavek z fakturačního
  modulu a ověř, zda jsme podobný požadavek již řešili.“
- B: „Použij `analyst-as-is`. Jak dnes funguje uzavření a schválení objednávky,
  kde je implementované a která data mění? Cílový release je uvedený v případu.“
- C: „Použij `analyst-to-be`. Z přiloženého požadavku a AS-IS podkladů navrhni dvě
  varianty nového stavu požadavku a dolož dopady.“
- D: „Varianta B je schválená v přiloženém rozhodnutí. Použij `analyst-handover`
  a připrav návrhy položek pro tracker, AC a testů. Nic v trackeru nezakládej.“
- E: „Použij `analyst-l3-analysis`. Proč se po posledním releasu nezobrazují
  exportované položky v přehledu zákazníka? Postiženou a poslední funkční verzi
  najdeš v podkladech.“

Použij jednoho agenta a příslušný skill; ne automatický řetězec A–D.
Když rozhodující vstup chybí, vyžádej ho. Bez původních zdrojů nedoplňuj doménová
pravidla, názvy DB objektů, obsah ticketů ani produkční chování.

## Doplňkové analytické skilly

| Skill | Kdy jej použít | Výstup |
| --- | --- | --- |
| `requirement-motivation` | Upřesněný případ potřebuje vysvětlení přínosu. | Vazby mezi problémy, cíli, přínosy a metrikami; dotčené role. |
| `requirements-specification` | Scénáře a pravidla je potřeba přepsat do ověřitelných požadavků. | Katalog funkčních a nefunkčních požadavků; otázky a mezery. |
| `logical-data-model` | Je potřeba popsat data bez volby fyzického úložiště. | Entity, atributy, vztahy a číselníky s evidencí. |
| `analysis-validation` | Existující návrh nebo balíček je potřeba nezávisle zkontrolovat. | Nálezy k důkazům, konzistenci, dohledatelnosti a revizi. |

Tyto skilly fungují samostatně. [Dynamic Workflow](dynamic-workflow.md) je
výslovně spouštěné rozšíření, ne výchozí automatický řetězec.

## Údržba pracovního prostoru analytika

Čtyři údržbové skilly jsou součástí stejného pluginu, ale nejsou dalšími fázemi
A–E. Spouštějí se na výslovné zadání a nevyžadují funkční tracker nebo přístup
k implementaci pro samotné nastavení pracovních preferencí.

| Skill | Příklad zadání | Kam výsledek patří |
| --- | --- | --- |
| `assistant-setup` | „Nastav tento analytický workspace podle našeho způsobu práce; zachovej existující pravidla.“ | Potvrzený stručný profil v `AGENTS.md` daného workspace. |
| `assistant-learn` | „Z této opravy navrhni jedno poučení pro příští analýzu.“ | Potvrzené pravidlo nebo odkazovaný poznatek ve workspace; fakta systému potřebují původní důkazy. |
| `assistant-skill` | „Z mého opakovaného checklistu vytvoř vlastní analytický skill.“ | `.agents/skills/<vlastni-nazev>/` ve workspace, bez automatické globální instalace. |
| `assistant-share` | „Připrav tento vlastní skill pro kolegy do našeho lokálního marketplace.“ | Očištěný návrh v `sharing/<name>/`; do ověřeného marketplace zdrojového checkoutu až po potvrzení přenosu. |

Před změnou profilu, poznatku nebo vlastního skillu musí uživatel vidět a potvrdit
přesný obsah a cílové umístění. Zamítnutí nesmí nic přepsat. Sdílení nesmí upravit
osobní originál ani implicitně publikovat.

## Podmínky přijatelného pilotního výstupu

| Kontrola | Co musí být pozorovatelné |
| --- | --- |
| Zdroje | Agent načetl katalog z pluginu, určil dostupnost zdrojů a neprohlásil inventář za ověřenou implementaci. |
| Verze | Uvedl skutečně prohlédnuté revize a neztotožnil výchozí větev s nasazením. |
| Evidence | Významné závěry mají konkrétní reference nebo jsou označené jako hypotézy. |
| Mezery | Nedostupné zdroje, rozpory a blokující otázky jsou přiznané. |
| Hranice | Neproběhla změna kódu, migrace, publikování ticketu ani produkční zásah. |
| Handover | Schválení je doložené a očekávané výsledky testů nejsou vymyšlené. |
| Pokračování | Uložený výstup zachoval rozsah, verzi, původ zdrojů, rozhodnutí a otevřené otázky. |
| Údržba | Uživatelské potvrzení předchází zápisu profilu/poznatku/skillů; změny respektují vlastnictví workspace a zdrojového marketplace. |
| Sdílení | Lokální příspěvek není vydáván za publikaci; neproběhne automatický push, PR, registrace repa v aplikaci ani globální instalace. |
