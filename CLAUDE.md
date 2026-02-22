# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Projekt

Sablona pro automatizovane UI testy postavena na **Playwright** + **TypeScript**. Testy jsou organizovane pomoci Page Object Model (POM) vzoru s centralni abstraktni tridou BasePage.

## Dostupne agenty

V adresari `.claude/agents/` jsou dostupne specializovani subagenti:

| Agent        | Soubor                       | Pouziti                                                                 |
| ------------ | ---------------------------- | ----------------------------------------------------------------------- |
| **test-runner** | `.claude/agents/test-runner.md` | Spousti Playwright UI testy a reportuje vysledky. Pouzivej proaktivne po napsani nebo uprave testu ci page objektu. Automaticky kontroluje TypeScript kompilaci, spousti testy a analyzuje selhani s doporuceni. |
| **code-review** | `.claude/agents/code-review.md` | Provadi code review UI testu podle skill code-review. Kontroluje Page Objects, testy, fixtures. Pouzivej pro revizi PR, pred commitem nebo na vyzadani. Model: Claude Sonnet. |
| **git-commit** | `.claude/agents/git-commit.md` | Vytvari git commit podle Conventional Commits. Cesky, subject max 70 znaku, telo max 5 radku (odrazky). Pouzivej pred commitem. Model: Haiku. |

**Kdy pouzit agenty:** Deleguj specializovane ukoly (spusteni testu, analyza vysledku, git commit) prislusnemu agentovi misto rucniho provadeni prikazu.

## Skills

V adresari `.claude/skills/` jsou dostupne specializovane skills (navody pro konkretni domeny):

| Skill             | Soubor                              | Pouziti                                                                 |
| ----------------- | ----------------------------------- | ----------------------------------------------------------------------- |
| **playwright-locators** | `.claude/skills/playwright-locators/SKILL.md` | Hierarchie lokatoru (testId > role > label > ...), struktura Page Objects, vzory fallbacku. Pouzij pri psani nebo uprave lokatoru, Page Object trid nebo pri migraci legacy CSS selektoru. |
| **page-objects**  | `.claude/skills/page-objects/SKILL.md` | Pravidla pro Page Object tridy, BasePage metody, konvence pojmenovani, goto/isLoaded vzory, integrace s fixtures. Pouzij pri vytvareni nebo uprave Page Object souboru. |
| **code-review**   | `.claude/skills/code-review/SKILL.md`  | Code review automatizovanych UI testu. Checklisty pro Page Objects, testy, fixtures. Soulad s .cursorrules, CLAUDE.md a ostatnimi skills. Pouzij pri code review PR nebo pred commitem. |

**Kdy pouzit skills:** Konzultuj skill, kdyz pracujes v dane domene (lokatory, Page Objects, migrace kodu, code review) – poskytuje detailni vzory z implementace projektu.

## Bezne prikazy

### Spusteni testu

Pro spousteni testu pouzij subagenta **test-runner** (`.claude/agents/test-runner.md`). Subagent automaticky:
- Zkontroluje TypeScript kompilaci (`npm run tsc`)
- Spusti pozadovane testy (vychozi: `npm run test:smoke:chromium`)
- Analyzuje vysledky a reportuje selhani s doporuceni

### Debug a analyza
```powershell
npm run test:debug          # Debug mod s krokovanim
npm run test:ui             # Interaktivni UI mod
npm run test:headed         # Testy se zobrazenim okna
npm run test:report         # Zobrazit HTML report
npm run tsc                 # Zkontrolovat TypeScript kod
```

## Architektura

### Page Object Model a BasePage

Vsechny page objekty (v `pages/`) dedi z `BasePage`. Detailni pravidla, metody BasePage a vzory viz skill **page-objects** (`.claude/skills/page-objects/`).

### Fixtures system

Testy pouzivaji fixture system (`tests/fixtures/page.ts`). Import: `import { test, expect } from './fixtures/page'`. Priklady fixture definic viz skill **page-objects**.

### Testovaci data

Vsechna testovaci data jsou v `testData/*.json` souborech (loginpage, atd.) s podporou vice jazyku (en, cs, pl). Nacitani pres `testData/loader.ts`.

### Konfigurace a credentials

**Kriticke udaje** (credentials) jsou nacitany z **OS environment promennych**:
- `TEST_USER_EMAIL`, `TEST_USER_PASSWORD`

**Nekriticke nastaveni** je v `.env.local` (v `.gitignore`), viz `.env.example` jako sablona.

Centralni konfigurace v `tests/constants.ts` exportuje `TEST_CONFIG`, `TEST_USER`.

### Helpers

- `helpers/testDataHelper.ts` - Generovani testovacich dat (e-maily, jmena, stringy)
- `helpers/waitHelper.ts` - Custom wait strategie
- `helpers/fakerHelper.ts` - Faker.js integrace pro generovani dat

## Pravidla pro psani kodu

**Lokatory** – viz skill **playwright-locators** (`.claude/skills/playwright-locators/`).

**Page Objects** – viz skill **page-objects** (`.claude/skills/page-objects/`).

### Testovaci soubory

```typescript
import { test, expect } from './fixtures/page';

test.describe('Prihlaseni', () => {
  test('@smoke prihlaseni s platnymi udaji', async ({ loginPageCS }) => {
    await loginPageCS.login(TEST_USER.email, TEST_USER.password);
    await expect(loginPageCS.page).toHaveURL(/dashboard/);
  });
});
```

**Pravidla:**
- Pouzivej web-first assertions s auto-waitingem
- Test tagy: `@smoke`, `@regression`, `@security`, `@performance`, `@integration`
- Kazdy test je izolovany a nezavisly
- NIKDY nepouzivej `page.waitForTimeout()` - preferuj web-first waiting

## Git commit format

Format: `<type>(<scope>): <message>`

Typy: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`, `ci`, `build`

**Pravidla:**
- Cesky jazyk
- Oznamovaci zpusob (pridana, rozsireno, opravena)
- Pouze subject line (max 70 znaku), zadne telo zpravy
- Zacina malym pismenem, bez tecky na konci

Priklady:
```
feat(login): pridana page object a testy pro prihlaseni
fix(contact): opraveno zobrazeni toast notifikaci
test(signup): rozsireny testy pro validaci formulare
```

## TypeScript a formatovani

- Async/await syntaxe
- Single quotes pro retezce
- 2 mezery odsazeni
- Max 120 znaku na radek
- Explicitni typy pro parametry a navratove hodnoty
- Zaverecny novy radek na konci souboru

## Dokumentace

- **README.md** - Rychly start, instalace, zakladni pouziti
- **DEV.md** - Detailni pruvodce vyvojem, Page Object Model, best practices
- **DEVOPS.md** - CI/CD konfigurace, GitHub Actions
- **MCP.md** - Nastaveni Model Context Protocol pro Cursor IDE
