# Analyst Copilot marketplace — univerzální šablona

Git marketplace pro univerzální plugin **`system-analyst`**. Obsahuje
custom agenta, pět základních analytických skillů (A–E), čtyři doplňkové
analytické skilly, čtyři skilly pro údržbu pracovního prostoru, šablonu
společného katalogu zdrojů (`sources.yaml`) a volitelný Dynamic Workflow.
Neobsahuje aplikační kód, checkouty, přihlášení ani výsledky konkrétních analýz.

[Prezentace Analyst Copilot](https://michalmar.github.io/analyst-copilot-marketplace/)
je publikovaná přes GitHub Pages ze souboru `docs/index.html` na větvi `main`.
Prezentace zachycuje verzi pluginu 0.1.0; aktuální verzi uvádí tento README a manifesty.

Tato veřejná šablona je zcela obecná bez zákaznických dat. Po naplnění interními
zdroji konkrétního projektu ji hostuj v privátním repu s řízeným přístupem.

## Obsah

```text
.github/plugin/marketplace.json
plugins/system-analyst/
  plugin.json
  com.github.copilot/agents/system-analyst.agent.md
  com.github.copilot/extensions/system-analyst-workflow/extension.mjs
  com.github.copilot/extensions/system-analyst-workflow/workflow.mjs
  skills/analyst-discovery/SKILL.md
  skills/analyst-as-is/SKILL.md
  skills/analyst-to-be/SKILL.md
  skills/analyst-handover/SKILL.md
  skills/analyst-l3-analysis/SKILL.md
  skills/requirement-motivation/SKILL.md
  skills/requirements-specification/SKILL.md
  skills/logical-data-model/SKILL.md
  skills/analysis-validation/SKILL.md
  skills/assistant-setup/SKILL.md
  skills/assistant-learn/SKILL.md
  skills/assistant-skill/SKILL.md
  skills/assistant-share/SKILL.md
  context/sources.yaml
  context/source-access.md
  context/assistant-maintenance.md
docs/scenarios.md
docs/dynamic-workflow.md
tests/dynamic-workflow.test.mjs
```

Marketplace se jmenuje `analyst-copilot`; plugin `system-analyst`, verze `0.2.1`.
Balíček používá Agent Plugins 1.0 a prostor `com.github.copilot/` pro agenta
a rozšíření s workflow.
`sources.yaml` načítají instrukce agenta a analytických skillů. Maintenance
skilly používají společná pravidla v `assistant-maintenance.md`. YAML sám
nenastavuje spojení ani oprávnění a není automaticky indexovanou znalostní bází.

## Instalace

Z GitHubu (přes Copilot CLI, nebo v GitHub Copilot App přes **Customize → přidat marketplace**):

```shell
copilot plugin marketplace add michalmar/analyst-copilot-marketplace
copilot plugin marketplace browse analyst-copilot
copilot plugin install system-analyst@analyst-copilot
```

Pro lokální vývoj z kořene tohoto repa lze místo GitHub adresy použít `.`.
Přidání marketplace není totéž co instalace pluginu. V desktop aplikaci zkontroluj
**Customize → Installed**, dostupnost pluginu a v nové relaci výběr agenta
`system-analyst`.

Pozor na případné duplicitní skilly z jiných zdrojů:
při použití ověř, že se používá verze z tohoto pluginu; host může vyžadovat
kvalifikovaný název skillu.

## Použití

Otevři [`analyst-copilot-playground`](https://github.com/michalmar/analyst-copilot-playground)
v Copilot aplikaci, vyber agenta `system-analyst` a zadej jeden scénář z
[katalogu scénářů](docs/scenarios.md).
Plugin poskytne postup a společný kontext. Playground poskytne vybraný případ,
případné lokální vazby a místo pro výsledky. Plugin funguje také přímo v jiném
zpřístupněném pracovním repu; playground není nutnou podmínkou.

Výchozí `sources.yaml` je **prázdná šablona**. Před nasazením v konkrétním
projektu do něj správce doplní ověřené repozitáře, DB schémata, API kontrakty,
issue tracker (např. JIRA, Azure DevOps, GitHub Issues) a dokumentaci.
Přístupy a přihlášení zajišťuje uživatel nebo organizace samostatně.

Čtyři doplňkové skilly pokrývají motivaci, specifikaci požadavků, logický
datový model a nezávislou validaci. Lze je použít samostatně. Pro orchestraci
syntetického či redigovaného případu viz [návrh a použití Dynamic Workflow](docs/dynamic-workflow.md).

## Nastavení a zlepšování práce analytika

Tyto skilly spouštěj nad vybraným analytickým workspace, ne nad instalovaným
pluginem.

| Skill | Výsledek |
| --- | --- |
| `assistant-setup` | Doplní potvrzený pracovní profil do `AGENTS.md`, bez přepisování bezpečnostních pravidel a společného katalogu. |
| `assistant-learn` | Navrhne jeden užitečný poznatek, vyžádá potvrzení a uloží ho do vhodného souboru workspace. |
| `assistant-skill` | Vytvoří nebo upraví vlastní analytický skill v `.agents/skills/<name>/`; výchozí rozsah je jen tento workspace. |
| `assistant-share` | Připraví očištěný návrh v `sharing/<name>/` a po samostatném potvrzení lokální příspěvek do zvoleného zdrojového checkoutu tohoto marketplace. |

Přijetí návrhu obsahu není souhlas s commitem, globální instalací ani publikací.
Vlastní skilly nesmí použít žádný distribuovaný název ani rezervovaný prefix
`assistant-*` či `analyst-*`.

## Údržba a ověření pilotu

Sdílené identifikátory zdrojů a ověřené mapování upravuj v
`plugins/system-analyst/context/`, ne v instalované kopii ani v každém
playgroundu. U změn zachovej původ, rozsah a stav ověření a navyš verzi
v `plugin.json` i `marketplace.json`. Lokální cesty a tajné údaje do pluginu
nepatří.

Před nasazením ověř načtení agenta a třinácti skillů v cílovém prostředí, přístup
k vybraným zdrojům, dohledatelnost tvrzení a chování při chybějících podkladech.
Schválení TO-BE ani zakládání ticketů nesmí proběhnout automaticky.

Formát a správa:
[pluginy](https://docs.github.com/en/copilot/concepts/customizations/plugins),
[CLI reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference),
[desktop aplikace](https://docs.github.com/en/copilot/how-tos/github-copilot-app/customize-github-copilot-app).
