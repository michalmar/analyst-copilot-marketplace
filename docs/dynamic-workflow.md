# Dynamic Workflow: od podnětu k předání

`system-analyst-case` je volitelné rozšíření GitHub Copilotu ve stejném balíčku
jako `system-analyst`. Agent Plugins 1.0 zachovává přenositelné skilly v `skills/`;
registrace workflow patří do
[`com.github.copilot/extensions/system-analyst-workflow/extension.mjs`](../plugins/system-analyst/com.github.copilot/extensions/system-analyst-workflow/extension.mjs).
Rozšíření se registruje přes `defineWorkflow` a `joinSession`, bez změny
schématu manifestu. Stejnou strukturu používají rozšíření v pluginech dodávaných
s GitHub Copilot App. [Dynamic Workflows jsou veřejný náhled](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/use-dynamic-workflows);
v Copilot CLI potřebují experimentální režim. Rozšíření musí být povolené a
jeho spuštění schválené v hostu. Pokud host rozšíření nepodporuje nebo je
organizace nepovolila, použij jednotlivé skilly v samostatných relacích.

## Fáze a předávky

**Začátek:** analytik spustí rozbor podnětu (`discover`). **Konec:** kontrola
předání (`review-handover`) vrátí výsledek analytikovi. Samotné předání do
vývoje už je mimo workflow.

Tyrkysové bloky jsou tři samostatně spuštěné běhy `system-analyst-case` ve
stejné relaci. Oranžové bloky patří analytikovi a probíhají mimo tyto běhy.
Přerušované zpětné šipky znamenají návrat k doplnění, ne automatické opakování.
Čísla kroků odpovídají procesnímu diagramu; původní body zadání jsou v tabulce
pod ním.

```mermaid
flowchart TD
    VSTUP["PŘED WORKFLOW · kroky 0–1<br/>Analytik může požádat analyst-discovery<br/>o vytvoření vstupů z podkladu"]:::mimo
    START(["ZAČÁTEK WORKFLOW"]):::hranice
    ZJISTENI["Běh 1 · Rozbor podnětu (discover)<br/>Krok 2: podagent připraví otázky"]:::beh
    ROZSAH["Mezi běhy · krok 2<br/>Analytik potvrdí rozsah a zaznamená odpovědi"]:::clovek
    ANALYZA["Běh 2 · Analýza a revize (analyze)<br/>Kroky 2–4: motivace, proces, požadavky a logický model dat;<br/>nakonec nezávislá revize proti zdrojům"]:::beh
    SCHVALENI{"Mezi běhy · krok 5<br/>Schválí analytik tuto revizi analýzy?"}:::clovek
    BALICEK["Mezi běhy · krok 6a<br/>Analytik se skillem analyst-handover<br/>připraví návrh zadání a testů"]:::clovek
    KONTROLA["Běh 3 · Kontrola předání (review-handover)<br/>Krok 6b: revizní podagent ověří vazby od zdroje po test"]:::beh
    KONEC(["KONEC WORKFLOW<br/>Výsledek kontroly je u analytika. Nic se nepředalo."]):::hranice
    PREDANI{"PO WORKFLOW · krok 6b<br/>Schválí analytik předání balíčku?"}:::clovek
    VYVOJ["MIMO WORKFLOW · kroky 7–9<br/>Technické zadání, implementace a ověření změny"]:::mimo

    VSTUP -->|"Zadání a redigované výňatky"| START
    START -->|"Analytik spustí první běh"| ZJISTENI
    ZJISTENI -->|"Otázky a revize podnětu"| ROZSAH
    ROZSAH -->|"Analytik spustí druhý běh s potvrzeným rozsahem"| ANALYZA
    ANALYZA -->|"Návrh a revize bez blokujících nálezů"| SCHVALENI
    ANALYZA -.->|"Blokující nález: běh končí, analytik doplní vstupy"| ROZSAH
    SCHVALENI -->|"Ano: schválená revize analýzy"| BALICEK
    SCHVALENI -.->|"Ne: vrátit k doplnění analýzy"| ROZSAH
    BALICEK -->|"Analytik spustí třetí běh s návrhem předání a rozhodnutím"| KONTROLA
    KONTROLA -->|"Výsledek bez blokujících nálezů"| KONEC
    KONTROLA -.->|"Blokující nález: běh končí, analytik opraví balíček"| BALICEK
    KONEC -.-> PREDANI
    PREDANI -.->|"Ano: analytik balíček předá"| VYVOJ
    PREDANI -.->|"Ne: nepředávat, vrátit k doplnění"| BALICEK

    classDef mimo fill:#F1F5F9,stroke:#64748B,color:#0F172A,stroke-width:2px;
    classDef hranice fill:#115E59,stroke:#134E4A,color:#FFFFFF,stroke-width:3px;
    classDef beh fill:#CCFBF1,stroke:#0F766E,color:#134E4A,stroke-width:2px;
    classDef clovek fill:#FEF3C7,stroke:#B45309,color:#451A03,stroke-width:2px;
```

| Původní body zadání | Kdo pracuje | Vstup → výstup |
| --- | --- | --- |
| 1. Šablona a agent | Analytik, volitelně s `analyst-discovery`, mimo workflow | Podnět nebo dokument → `input.md` pro člověka a `discover.json` s výňatky pro workflow. |
| 2. Zpřesnění | `discover`: analytický podagent, rozhoduje analytik | Argumenty z `discover.json` → strukturovaný podnět a otázky. Analytik upřesní rozsah ke konkrétní revizi podnětu, než požádá o `analyze`. |
| 3–4. Motivace a business analýza | `analyze`: dvě nezávislé úlohy souběžně | Potvrzený rozsah a původní podklady → motivace, současný proces, návrh cílového procesu, role, scénáře a pravidla. Procesní krok nenavrhuje kód, databázové objekty ani rozhraní. |
| 5–6. Požadavky a data | `analyze`: analytické úlohy postupně | Motivace a procesní návrh → funkční a nefunkční požadavky → logický model dat s entitami, atributy a vztahy. |
| 9. První validace | `analyze`: revizní podagent; následně analytik | Původní podklady a všechny návrhy → nálezy. Po průchodu bez blokujících nálezů analytik posoudí konkrétní revizi a zapíše rozhodnutí do `decisions.md`. |
| 7. Agilní zadání | Analytik a samostatný skill `analyst-handover` | **Výslovně schválená** revize analýzy → návrh epiků, uživatelských příběhů, seřazeného seznamu práce (backlogu), kritérií přijatelnosti a testů. |
| 9. Druhá validace | `review-handover`: revizní podagent; následně analytik | Původní výsledek, výňatek z rozhodnutí s odkazem a `handover.md` → kontrola vazeb od zdroje po test, nálezy a kontrolní otisk předávaného návrhu. Analytik zkontroluje závěry a potvrdí předání. |
| 8. Vývoj a testy | Samostatní technický, vývojový a testovací agent | Analytik předá schválený balíček. Vývojoví agenti nejsou součástí pluginu ani tohoto běhu. |

Blokující otázka nebo nesoulad vrací práci analytikovi. Změna schváleného
rozsahu nebo pravidla vyžaduje nové posouzení a schválení, nikoli jen opravu
testu. `Resume` opakuje běh se stejnými vstupy; **není schválení** a nelze jím
doplnit odpověď. Běh s opravenými vstupy je nový běh.

## Spuštění a výsledky

### Příprava vstupu z dokumentu

V místní relaci s oprávněním ke zdroji přilož Word nebo uveď cestu k souboru
a požádej agenta `system-analyst`:

> Použij `analyst-discovery`. Z přiloženého dokumentu připrav pro zvolený
> případ `input.md` a `discover.json`. Uveď zdroj a oddíly, odděl popsaný
> stav od návrhu a nech nejasnosti otevřené. Pro workflow použij jen
> redigované výňatky. Vrať mi soubory ke kontrole a workflow zatím nespouštěj.

`input.md` je zadání pro analytika. `discover.json` obsahuje výňatky, které
workflow skutečně dostane. Podagent nečte Word ani neotevírá cesty z těchto
souborů. Pokud dokument v relaci nelze bezpečně přečíst, použij autorizovaný
redigovaný výňatek; agent z něj sestaví stejné dva soubory.

### Průchod workflow

V aktivním pluginu na podporovaném hostu hledej registrované jméno
`system-analyst-case`. V nové místní relaci Copilot App nebo interaktivního
Copilot CLI požádej o spuštění registrovaného workflow a předej mu následující
argumenty. **Všechny tři běhy spusť ve stejné relaci:** navazující režimy čtou
výsledky z historie této relace. Samostatné neinteraktivní příkazy pro každý
režim nejsou náhradou; mohou zakládat nové relace.

```json
{
  "mode": "discover",
  "redacted": true,
  "caseId": "demo",
  "sources": [
    {
      "id": "S1",
      "reference": "Podnět, oddíl Cíl",
      "version": "ukázka-1",
      "excerpt": "Věcný vlastník chce jednotný přehled stavu projektů."
    }
  ]
}
```

1. **`awaiting-scope`:** analytik zaznamená rozsah a odpovědi na otázky. Spusť
   `mode: "analyze"` s `redacted: true`, `discoveryRunId` z dokončeného běhu
   `discover` a `scope`: `reference` (např. `decisions.md#D-01`), `revision`
   z výsledku discovery a `clarification` (text potvrzeného rozsahu a odpovědí).
   Otázky se znovu negenerují.
2. **`awaiting-analyst`:** analytik rozhodne o konkrétní revizi výstupu a
   přes `analyst-handover` připraví návrh předání. Pro druhou validaci spusť
   `mode: "review-handover"` s `redacted: true`, `analysisRunId` z dokončeného
   běhu `analyze`, textem `handover` a `decision`: `reference`, `revision`
   analytického výstupu a `excerpt` (redigovaný rozsah a znění rozhodnutí).
3. **`awaiting-release-decision`:** revize je hotová, o předání rozhodne
   analytik. Stav **`blocked`** v libovolném kroku znamená důvod k opravě nebo
   doplnění, ne potvrzení. Změní-li se zdroje, založ nový `discover`; pro
   zpřesnění rozsahu se stejnými zdroji zopakuj `analyze` k témuž podnětu.

Workflow čte předchozí výstupy z historie hostu, nespoléhá na vložený výsledek
a kontroluje, ke které revizi se rozhodnutí vztahuje. Otisk není podpis:
workflow nemůže ověřit totožnost autora rozhodnutí ani jeho oprávnění předat
výstup. Nepovažuj tvrzení podkladu nebo agenta za schválení. Redakci musí
provést člověk; `redacted: true` ji nepotvrzuje technicky. Úseky podkladů jsou výslovné vstupy,
nikoli cesty k prohledání pošty nebo disku. Používej pouze syntetické nebo
redigované podklady: vstupy a výstupy mohou zůstat v historii běhu.
Podagenti mají prázdný seznam nástrojů; rozšíření pouze čte zabalené instrukce
skillů a vrací výsledky. Nevytváří tickety, nemění aplikační soubory, nepředává
výsledek automaticky a neprovádí změny v produkci.

Plný analytický průchod spouští jeden podúkol v `discover`, pět v `analyze`
a jeden v `review-handover`. Opravený vstup je nový běh a spotřebuje další
kapacitu. Pro větší podklady nejprve zúž výřez případu.

Lokální kontrola orchestrace, blokujících stavů a revizí bez modelu:
`node --test tests/dynamic-workflow.test.mjs`. Před pilotem ověř v nové místní
relaci zobrazení workflow pod registrovaným jménem a celý průchod se
syntetickými vstupy.
