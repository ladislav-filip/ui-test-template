---
name: playwright-locators
description: Definuje hierarchii a pravidla pro Playwright lokatory v Page Objects a testech. Pouzij pri psani nebo uprave lokatoru, Page Object trid nebo pri migraci legacy CSS selektoru na web-first lokatory.
---

# Playwright lokatory

## Hierarchie lokatoru (striktni poradi)

1. **`page.getByTestId()`** – PRVNI VOLBA
2. **`page.getByRole()`** – pokud testId neni dostupne
3. **`page.getByLabel()`** – pokud testId neni dostupne
4. **`page.getByPlaceholder()`** – pokud testId neni dostupne
5. **`page.getByText()`** – pokud testId neni dostupne

**Proc testId:** nejstabilnejsi, nezavisle na textu a strukture, nejodolnejsi vuci refactoringu.

## Zakazane vzory

- `page.locator('.class')`, `page.locator('#id')`, `page.locator('div > span')`
- XPath selektory
- CSS selektory v jakekoli forme

## Struktura v Page Objects

```typescript
export class ExamplePage extends BasePage {
  readonly submitButton: Locator;
  readonly emailInput: Locator;

  constructor(page: Page) {
    super(page);
    this.submitButton = page.getByTestId('submit-button');
    this.emailInput = page.getByTestId('email-input');
  }
}
```

- Vsechny lokatory jako `readonly` properties
- Prirazeni v konstruktoru na jeden radek
- Rozsiruj `BasePage` pro spolecne metody (toastContainer, fillInput, clickElement, ...)

## Implementovane vzory v projektu

### Idealni stav – pouze getByTestId

```typescript
this.editForm = page.getByTestId('edit-form');
this.saveButton = page.getByTestId('edit-save');
this.nameInput = page.getByTestId('edit-name');
```

### Smisene – getByTestId + getByRole

```typescript
this.userCredits = page.getByTestId('user-credits');
this.logoutLink = page.getByRole('link', { name: /odhlasit/i });
this.pageHeading = page.getByRole('heading', { name: /kontakt/i }).first();
```

Pro role preferuj regex u textu kvuli lokalizaci.

### Fallback – `.or()` pro vice variant DOM

```typescript
this.errorHeading = page.getByTestId('error-404-heading')
  .or(page.getByRole('heading', { name: '404' }).first());
this.homeButton = page.getByTestId('error-404-home-button')
  .or(page.getByRole('link', { name: /Zpet na hlavni stranku|domu|home/i }));
```

### Fallback – try/catch s getByLabel / getByRole

```typescript
async fillTempPassword(password: string): Promise<void> {
  try {
    await this.fillInput(this.tempPasswordInput, password);
  } catch {
    const fallbackInput = this.page.getByLabel(/docasne heslo|temporary password/i).first();
    await this.fillInput(fallbackInput, password);
  }
}
```

### Lokalizovane texty z test dat

```typescript
const data = loginpageData()[language];
this.submitButton = page.getByRole('button', { name: data.submitButtonText });
```

## Komentare pri fallbacku

```typescript
// Fallback na getByRole protoze testId neni dostupne v teto komponente
// TODO: Pridat data-testid do komponenty
const legacyButton = page.getByRole('button', { name: 'Odeslat' });
```

## BasePage a spolecne lokatory

BasePage definuje `toastContainer = page.getByTestId('toast-container')`.

Metody prijimaji `Locator` – pouzivej jen lokatory vytvorene dle teto hierarchie, nikoli `page.locator()`.

## Migrace legacy kodu

Pokud narazis na `page.locator('...')` s CSS:

1. Over, zda v UI existuje `data-testid`.
2. Pokud ano -> prepis na `getByTestId()`.
3. Pokud ne -> pouzij `getByRole`, `getByLabel`, `getByPlaceholder` nebo `getByText` podle typu elementu.
4. Pridej TODO s navrhem pridat testId do frontendu.

## Testy (tests/)

V testech stejna pravidla – preferuj lokatory z Page Objectu. Pro ad-hoc lokatory v testech plati stejna hierarchie.
