# DEV.md – Pruvodce vyvojem testu

Detailni navod pro vyvoj, strukturu projektu a best practices pri psani UI testu.

## Struktura projektu

```
ui-test-template/
├── pages/                      # Page Object Model (POM)
│   ├── BasePage.ts            # Abstraktni trida pro vsechny pages
│   └── LoginPage.ts           # Ukazkova prihlasovaci stranka
│
├── tests/                      # Testovaci soubory
│   ├── login.spec.ts          # Ukazkove testy
│   ├── constants.ts           # Konfigurace, TEST_USER, TEST_CONFIG
│   └── fixtures/              # Playwright fixtures
│       └── page.ts            # Automaticke vytvoreni page objektu
│
├── helpers/                    # Pomocne funkce
│   ├── testDataHelper.ts      # Generovani test dat
│   ├── fakerHelper.ts         # Faker.js integrace
│   └── waitHelper.ts          # Custom wait strategie
│
├── testData/                   # Testovaci data
│   ├── loginpage.json         # Data pro login (en + cs + pl)
│   └── loader.ts              # Loader pro nacitani JSON dat
│
├── .env.example               # Sablona pro env. promenne
├── .gitignore                 # Ignoruje .env, node_modules, atd.
├── playwright.config.ts       # Playwright konfigurace
├── tsconfig.json              # TypeScript konfigurace
├── package.json               # npm zavislosti a skripty
├── README.md                  # Rychly start
├── DEV.md                     # Toto – Pruvodce vyvojem
└── DEVOPS.md                  # CI/CD a deployment
```

## Page Object Model (POM)

Kazda stranka/komponenta = jedna trida v `pages/` slozce. Vsechny page tridy dedi z `BasePage`.

### BasePage abstrakce

Projekt pouziva abstraktni tridu `BasePage`, ktera poskytuje spolecne metody pro vsechny page objekty:

```typescript
import { BasePage } from "./BasePage";
import { Locator, Page } from "@playwright/test";

export class HomePage extends BasePage {
  readonly mainTitle: Locator;

  constructor(page: Page) {
    super(page); // Volani konstruktoru BasePage
    this.mainTitle = page.getByTestId("main-title");
  }

  async goto(language: string = "en") {
    await this.page.goto(`/${language}`);
    await this.waitForLoadState("networkidle"); // Z BasePage!
  }

  async isLoaded(): Promise<boolean> {
    return await this.isElementVisible(this.mainTitle); // Z BasePage!
  }

  async getMainTitleText(): Promise<string> {
    return await this.getElementText(this.mainTitle); // Z BasePage!
  }
}
```

### Co poskytuje BasePage

`BasePage` obsahuje bezne metody, ktere pouzivaji vsechny pages:

**Navigace:**

- `goBack()`, `goForward()`, `reload()`
- `getCurrentUrl()`, `getPageTitle()`

**Cekani:**

- `waitForLoadState()` – Ceka na load/domcontentloaded/networkidle
- `waitForElement(locator)` – Ceka na viditelnost elementu
- `waitForElementToDisappear(locator)` – Ceka az element zmizi

**Viditelnost:**

- `isElementVisible(locator)` – True/false
- `isElementPresent(locator)` – Existuje v DOM?

**Interakce:**

- `clickElement(locator)`, `doubleClickElement(locator)`
- `fillInput(locator, text)`, `clearInput(locator)`
- `checkCheckbox(locator)`, `uncheckCheckbox(locator)`

**Ziskani dat:**

- `getElementText(locator)` – Text obsah
- `getInputValue(locator)` – Hodnota inputu
- `getAttribute(locator, name)` – Atribut elementu

**Scrollovani:**

- `scrollToElement(locator)`, `scrollToTop()`, `scrollToBottom()`

**Screenshots:**

- `takeScreenshot(name)` – Screenshot cele stranky
- `takeElementScreenshot(locator, name)` – Screenshot konkretniho elementu

**Cookies/Storage:**

- `clearCookies()`, `clearLocalStorage()`
- `getLocalStorageItem(key)`, `setLocalStorageItem(key, value)`

### Jak psat Page Object

- **Dedit z BasePage** – `extends BasePage` pro vsechny spolecne metody
- **Vlastnosti jsou Locatory** – readonly Locator properties
- **Metody jsou async** – vraci `Promise<void>` nebo data
- **Bez assertions v POM** – Assertions patri do testu
- **Implementovat goto()** – Povinna abstraktni metoda z BasePage
- **TestId lokatory** – `getByTestId()` jako prvni volba

## Psani testu

### Zakladni struktura

```typescript
import { expect, test } from "./fixtures/page";
import { TEST_USER, TEST_CONFIG } from "./constants";

test.describe("Prihlaseni", () => {
  test("@smoke prihlaseni s platnymi udaji", async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(TEST_USER.email, TEST_USER.password);

    // Web-first assertion s auto-wait
    await expect(loginPage.page).toHaveURL(/dashboard|home/);
  });

  test("@regression prihlaseni s neplatnymi udaji", async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login("invalid@test.com", "wrongpassword");

    // Overit chybovou zpravu
    const errors = await loginPage.getValidSummaryErrors();
    expect(errors).toContain("Login failed");
  });
});
```

### Test tagy

Pouzivejte tagi pro kategorisaci:

- `@smoke` – Kriticke happy paths, rychle (~2-3 testy)
- `@regression` – Kompletni funkcnost, detaily
- `@security` – Bezpecnostni testy (auth, permisje)
- `@performance` – Testy vykonu
- `@integration` – Testy s realnymi API

**Spusteni podle tagu:**

```powershell
npm run test:smoke          # Jen @smoke
npm run test:regression     # Jen @regression
npx playwright test --grep "@security"
```

### Best Practices

#### Spravne

```typescript
// 1. TestId lokatory
const submitBtn = page.getByTestId("submit-button");

// 2. Web-first assertions
await expect(submitBtn).toBeVisible();
await expect(page).toHaveURL("/dashboard");

// 3. Test data z TEST_USER
await login(TEST_USER.email, TEST_USER.password);

// 4. Citelne jmeno testu
test("prihlaseni se spravnymi udaji zobrazi dashboard", async ({ page }) => {
  // ...
});
```

#### Spatne

```typescript
// 1. CSS selektory / XPath
const btn = page.locator("button.submit-btn");

// 2. Hard sleeps
await page.waitForTimeout(2000);

// 3. Hard-coded data
await login("user@example.com", "password123");

// 4. Nejasne jmeno
test("test1", async ({ page }) => {
  // ...
});
```

## Helpers a Utilities

### testDataHelper.ts – Generovani dat

```typescript
import { TestDataHelper } from "../helpers/testDataHelper";

test("vytvoreni uzivatele", async ({ page }) => {
  const email = TestDataHelper.generateEmail();
  const name = TestDataHelper.generateName();

  // ... test s novymi daty
});
```

### waitHelper.ts – Custom waits

```typescript
import { WaitHelper } from "../helpers/waitHelper";

// Cekat az loading zmizi
await WaitHelper.waitForLoadingToDisappear(page);

// Cekat na network idle
await WaitHelper.waitForNetworkIdle(page);

// Retry logika
await WaitHelper.retry(async () => {
  await page.click("button");
}, 3, 1000);
```

## Playwright Fixtures

Fixtures usnadnuji setup a teardown. Viz `tests/fixtures/page.ts`:

```typescript
import { test, expect } from "./fixtures/page";

test("prihlaseni s fixture", async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.login("user@test.com", "password");

  await expect(loginPage.page).toHaveURL("/dashboard");
});
```

## Assertions – Cheat sheet

```typescript
// URL a navigace
await expect(page).toHaveURL("/dashboard");
await expect(page).toHaveTitle("Dashboard");

// Viditelnost
await expect(locator).toBeVisible();
await expect(locator).toBeHidden();
await expect(locator).toBeInViewport();

// Obsah
await expect(locator).toContainText("Welcome");
await expect(locator).toHaveText("Exactly this text");
await expect(locator).toHaveAttribute("href", "/path");

// Stavy
await expect(locator).toBeEnabled();
await expect(locator).toBeDisabled();
await expect(locator).toBeChecked();

// Count
await expect(page.locator("li")).toHaveCount(5);
```

## Bezne ukoly

### Pridani noveho testu

1. Vytvorte soubor `tests/feature.spec.ts`
2. Importujte `expect, test` a Page objekty
3. Napiste test s tagy `@smoke` nebo `@regression`
4. Spustte: `npx playwright test tests/feature.spec.ts`

### Pridani nove stranky

1. Vytvorte `pages/NewPage.ts`
2. Rozsirite ze `BasePage`
3. Pridejte lokatory a metody
4. Pridejte fixture do `tests/fixtures/page.ts`
5. Importujte v testech a pouzivejte

### Spusteni testu – npm skripty

```powershell
# Vsechny testy
npm test

# Jen podle tagu
npm run test:smoke          # Jen @smoke testy
npm run test:regression     # Jen @regression testy

# Debug a UI
npm run test:debug          # Debug mod se step-by-step kontrolou
npm run test:ui             # Interaktivni UI - vybirat testy graficky
npm run test:headed         # Testy s viditelnym oknem

# Konkretni browser
npm run test:chromium       # Jen Chromium
npm run test:firefox        # Jen Firefox
npm run test:webkit         # Jen WebKit (Safari)

# Report a kontrola kodu
npm run test:report         # Zobrazit HTML report
npm run tsc                 # Zkontrolovat TypeScript
```

## Reseni problemu

### Timeout – test je pomaly

```typescript
// Zvyste timeout pro test
test.setTimeout(60000); // 60 sekund

test("pomaly test", async ({ page }) => {
  // ...
});
```

### Flaky test (neopakovatelny)

- Podivejte se na `trace` v `test-results/`
- Pridejte `.waitFor()` nebo `.toBeVisible()`
- Nepouzivejte sleepy (`page.waitForTimeout`)

### Selhani na CI, ale lokalne funguje

- Zkontrolujte `.env.local` vs. OS environment
- Zjistete, zda jsou TEST_USER_EMAIL/PASSWORD nastaveny
- Spustte s headless modem: `HEADLESS=true npm test`

## Dodatecne zdroje

- [Playwright dokumentace](https://playwright.dev)
- [Best practices](https://playwright.dev/docs/best-practices)
- [API Reference](https://playwright.dev/docs/api/class-page)
- [Debugging](https://playwright.dev/docs/debug)
