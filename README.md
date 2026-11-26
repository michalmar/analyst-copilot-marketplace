# Analyst Copilot marketplace — univerzální šablona

Lokální Git marketplace pro univerzální plugin **`system-analyst`**. Obsahuje
custom agenta, pět analytických skillů (A–E), čtyři skilly pro údržbu pracovního
prostoru analytika a šablonu společného katalogu zdrojů (`sources.yaml`).
Neobsahuje aplikační kód, checkouty, přihlášení ani výsledky konkrétních analýz.

Repo zatím nemá remote a není publikované. Po naplnění interními zdroji
konkrétního projektu vyžaduje řízenou neveřejnou distribuci.

## Obsah

```text
.github/plugin/marketplace.json
plugins/system-analyst/
  plugin.json
  com.github.copilot/agents/system-analyst.agent.md
  skills/analyst-discovery/SKILL.md
  skills/analyst-as-is/SKILL.md
  skills/analyst-to-be/SKILL.md
  skills/analyst-handover/SKILL.md
  skills/analyst-l3-analysis/SKILL.md
  skills/assistant-setup/SKILL.md
  skills/assistant-learn/SKILL.md
  skills/assistant-skill/SKILL.md
  skills/assistant-share/SKILL.md
  context/sources.yaml
  context/source-access.md
  context/assistant-maintenance.md
docs/scenarios.md
```

Marketplace se jmenuje `analyst-copilot`; plugin `system-analyst`, verze `0.1.0`.
Balíček používá Agent Plugins 1.0 a Copilot-specific umístění custom agenta.
`sources.yaml` načítají instrukce agenta a analytických skillů. Maintenance
skilly používají společná pravidla v `assistant-maintenance.md`. YAML sám
nenastavuje spojení ani oprávnění a není automaticky indexovanou znalostní bází.

## Lokální instalace — až ji budeš chtít provést

V terminálu s dostupným Copilot CLI, z kořene tohoto repa:

```shell
copilot plugin marketplace add .
copilot plugin marketplace browse analyst-copilot
copilot plugin install system-analyst@analyst-copilot
```

Jde o instrukce pro ruční instalaci, nikoli o automatický krok tohoto repa.
Přidání marketplace není totéž co instalace pluginu. V desktop aplikaci zkontroluj
**Customize → Installed**, dostupnost pluginu a v nové relaci výběr agenta
`system-analyst`. Lokální instalaci a sdílení konfigurace konkrétního CLI
s desktop aplikací je potřeba ověřit v daném prostředí.

Pozor na případné duplicitní `analyst-*` a `assistant-*` skilly z jiných zdrojů:
při použití ověř, že se používá verze z tohoto pluginu; host může vyžadovat
kvalifikovaný název skillu.

## Použití

Otevři vedlejší `analyst-playground` v Copilot aplikaci, vyber agenta
`system-analyst` a zadej jeden scénář z [katalogu scénářů](docs/scenarios.md).
Plugin poskytne postup a společný kontext. Playground poskytne vybraný případ,
případné lokální vazby a místo pro výsledky. Plugin funguje také přímo v jiném
zpřístupněném pracovním repu; playground není nutnou podmínkou.

Výchozí `sources.yaml` je **prázdná šablona**. Před nasazením v konkrétním
projektu do něj správce doplní ověřené repozitáře, DB schémata, API kontrakty,
issue tracker (např. JIRA, Azure DevOps, GitHub Issues) a dokumentaci.
Přístupy a přihlášení zajišťuje uživatel nebo organizace samostatně.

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
Vlastní skilly nesmí kolidovat s distribuovanými názvy `assistant-*` a `analyst-*`.

## Údržba a ověření pilotu

Sdílené identifikátory zdrojů a ověřené mapování upravuj v
`plugins/system-analyst/context/`, ne v instalované kopii ani v každém
playgroundu. U změn zachovej původ, rozsah a stav ověření a navyš verzi
v `plugin.json` i `marketplace.json`. Lokální cesty a tajné údaje do pluginu
nepatří.

Před nasazením ověř načtení agenta a devíti skillů v cílovém prostředí, přístup
k vybraným zdrojům, dohledatelnost tvrzení a chování při chybějících podkladech.
Schválení TO-BE ani zakládání ticketů nesmí proběhnout automaticky.

Formát a správa:
[pluginy](https://docs.github.com/en/copilot/concepts/customizations/plugins),
[CLI reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference),
[desktop aplikace](https://docs.github.com/en/copilot/how-tos/github-copilot-app/customize-github-copilot-app).
