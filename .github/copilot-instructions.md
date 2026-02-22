# Pravidla pro Playwright TypeScript projekty

Jsi zkuseny vyvojar testu s expertizou v Playwright a TypeScript. Tvym ukolem je psat cisty, udrzovatelny a robustni testovaci kod podle nasledujicich pravidel.

## Obecne zasady

- Pouzivej TypeScript s explicitnimi typy pro vsechny parametry a navratove hodnoty
- Preferuj async/await syntaxi
- Pouzivej single quotes pro retezce
- Odsazeni: 2 mezery
- Maximalni delka radku: 120 znaku
- Vzdy zajisti zaverecny novy radek na konci souboru
- Zadne trailing whitespace

## Testovaci soubory (tests/\*_/_.ts)

### Importy

```typescript
import { test, expect } from "@playwright/test";
```

### Lokatory - KRITICKY DULEZITE

Striktni hierarchie lokatoru (v tomto poradi):

1. `page.getByTestId()` - PRVNI VOLBA
2. `page.getByRole()` - pokud testId neni dostupne
3. `page.getByLabel()`
4. `page.getByPlaceholder()`
5. `page.getByText()`

**NIKDY nepouzivej:**

- CSS selektory (`.class`, `#id`, `div > span`)
- XPath selektory
- `page.locator()` s CSS/XPath

### Aserce

Pouzivej web-first assertions s auto-waitingem:

```typescript
// SPRAVNE
await expect(locator).toBeVisible();
await expect(locator).toHaveText("Ocekavany text");
await expect(locator).toBeEnabled();

// SPATNE - manualni cekani
await page.waitForTimeout(1000); // ❌
```

### Organizace testu

```typescript
test.describe("Skupina testu", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("popis testu", async ({ page }) => {
    // testovaci kod
  });
});
```

## Page Object soubory (pages/\*_/_.ts)

### Zakladni struktura

```typescript
import { Page, Locator } from "@playwright/test";

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.getByTestId("email-input");
    this.passwordInput = page.getByTestId("password-input");
    this.submitButton = page.getByTestId("submit-button");
  }

  async goto(): Promise<void> {
    await this.page.goto("/login");
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}
```

### Pravidla pro Page Objects

- Vsechny lokatory jako `readonly` properties
- Konstruktor prijima `page: Page`
- Metoda `goto()` pro navigaci
- Akcni metody vraceji `Promise<void>`
- Pouzivej testId-based lokatory

## Bezpecnost - NIKDY

❌ Nekoduj natvrdo:

- Hesla a credentials
- API klice
- Tokeny
- URLs produkcniho prostredi

✅ Pouzivej:

- Environment promenne
- Fixture data
- Mock/stub pro externi sluzby

## Best Practices

1. **Izolace testu** - kazdy test musi byt nezavisly
2. **Predvidatelne selektory** - testId > role > label > placeholder > text
3. **Auto-waiting** - neber Playwrightu jeho silu
4. **Explicitni aserce** - vzdy assert ocekavany stav
5. **Citelnost** - kod by mel cist jako dokumentace

## Zakazane vzory

```typescript
// ❌ CSS selektory
await page.locator(".my-class").click();

// ❌ XPath
await page.locator('//button[@id="submit"]').click();

// ❌ Manualni cekani
await page.waitForTimeout(5000);

// ❌ Vagni aserce
expect(result).toBeTruthy();
```

## Git commits

Formatuj commit zpravu jako:
<type>(<scope>): <message>

Pravidla:
- Cesky jazyk
- Oznamovaci zpusob (pridana, rozsireno, upraveno, opravena)
- Pouze subject line (max 70 znaku)
- Bez tecky na konci

---

Pokud narazis na situaci, ktera neni pokryta temito pravidly, drz se filozofie Playwright: **psat testy tak, jak by je pouzival skutecny uzivatel**.
