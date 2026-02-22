# Page Objects – priklady

## Zakladni struktura Page Object tridy

```typescript
import { Locator, Page } from '@playwright/test';
import { WaitHelper } from '../helpers/waitHelper';
import { BasePage } from './BasePage';

export class ExamplePage extends BasePage {
  readonly pageHeading: Locator;
  readonly emailInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.getByTestId('example-heading');
    this.emailInput = page.getByTestId('example-email');
    this.submitButton = page.getByTestId('example-submit');
  }

  async goto(language: string = 'cs'): Promise<void> {
    await this.page.goto(`/${language}/example`);
    await WaitHelper.waitForLoadingToDisappear(this.page);
  }

  async isLoaded(): Promise<boolean> {
    return await this.isElementVisible(this.pageHeading);
  }

  async fillEmail(email: string): Promise<void> {
    await this.fillInput(this.emailInput, email);
  }

  async clickSubmit(): Promise<void> {
    await this.clickElement(this.submitButton);
  }
}
```

## goto() – typicka implementace

```typescript
async goto(language: string = 'cs'): Promise<void> {
  await this.page.goto(`/${language}/cesta-stranky`);
  await WaitHelper.waitForLoadingToDisappear(this.page);
}
```

## isLoaded() – vzor

```typescript
async isLoaded(): Promise<boolean> {
  return await this.isElementVisible(this.pageHeading);
}
```

## Jednoduchy formular (LoginPage, RemindPassPage)

```typescript
async login(email: string, password: string): Promise<void> {
  await this.fillEmail(email);
  await this.fillPassword(password);
  await this.clickLoginButton();
}
```

## Formular s objektem dat (ContactPage)

```typescript
async fillContactForm(data: { name: string; email: string; message: string; phone?: string }): Promise<void> {
  await this.fillName(data.name);
  await this.fillEmail(data.email);
  await this.fillMessage(data.message);
  if (data.phone) await this.fillPhone(data.phone);
}

async submitContact(name: string, email: string, message: string, phone?: string): Promise<void> {
  await this.fillContactForm({ name, email, message, phone });
  await this.clickSubmitButton();
}
```

## Seznam polozek – vraceni Locator (RegisterPage)

```typescript
async getFirstRegisterItem(): Promise<Locator> {
  return this.registerItems.first();
}

async clickFirstRegisterItem(): Promise<void> {
  const count = await this.registerItems.count();
  if (count === 0) throw new Error('No register items found on the page');
  const firstItem = this.registerItems.first();
  await firstItem.waitFor({ state: 'visible' });
  await this.clickElement(firstItem);
}
```

## Konstruktor s dodatecnym parametrem (RemindPassPage)

Pouziva test data pro lokalizovane texty v lokatorech:

```typescript
constructor(page: Page, language: RemindPassLanguage = 'cs') {
  super(page);
  this.language = language;
  const data = remindpasspageData()[language];
  this.submitButton = page.getByRole('button', { name: data.submitButtonText });
}
```

## Integrace s fixtures

Novou page tridu pridej do `tests/fixtures/page.ts`:

```typescript
// Typ v PagesFixtures
examplePage: ExamplePage;
examplePageCS: ExamplePage;

// Implementace v extend
examplePage: async ({ page }, use) => {
  const examplePage = new ExamplePage(page);
  await use(examplePage);
},

examplePageCS: async ({ page }, use) => {
  const examplePage = new ExamplePage(page);
  await examplePage.goto('cs');
  await use(examplePage);
},
```
