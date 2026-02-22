import { Locator, Page } from '@playwright/test';
import { WaitHelper } from '../helpers/waitHelper';
import { BasePage } from './BasePage';

/**
 * LoginPage - ukazkovy Page Object pro prihlasovaci stranku
 *
 * Vzory lokátoru (od nejlepsiho po fallback):
 * 1. page.getByTestId('xxx')       - idealni stav, nejstabilnejsi
 * 2. page.getByRole('button', ...) - pokud testId neni dostupne
 * 3. page.getByLabel('Email')      - pro formulare
 * 4. page.getByPlaceholder('...')   - pokud label neni dostupny
 * 5. page.getByText('...')          - posledni moznost
 */
export class LoginPage extends BasePage {
  readonly pageHeading: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly forgotPasswordLink: Locator;
  readonly validSummaryErrors: Locator;

  constructor(page: Page) {
    super(page);

    // Vzorove getByTestId lokatory (idealni stav)
    this.pageHeading = page.getByTestId('page-heading');
    this.emailInput = page.getByTestId('email-input');
    this.passwordInput = page.getByTestId('password-input');
    this.loginButton = page.getByTestId('login-button');
    this.forgotPasswordLink = page.getByTestId('forgot-password-link');
    this.validSummaryErrors = page.getByTestId('validation-errors');
  }

  async goto(language: string = 'en'): Promise<void> {
    await this.page.goto('/login');
    await WaitHelper.waitForLoadingToDisappear(this.page);
  }

  async isLoaded(): Promise<boolean> {
    return await this.isElementVisible(this.pageHeading);
  }

  async getHeadingText(): Promise<string> {
    return await this.getElementText(this.pageHeading);
  }

  async fillEmail(email: string): Promise<void> {
    await this.fillInput(this.emailInput, email);
  }

  async fillPassword(password: string): Promise<void> {
    await this.fillInput(this.passwordInput, password);
  }

  async clickLoginButton(): Promise<void> {
    await this.clickElement(this.loginButton);
  }

  async login(email: string, password: string): Promise<void> {
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.clickLoginButton();
  }

  async clickForgotPassword(): Promise<void> {
    await this.clickElement(this.forgotPasswordLink);
  }

  async getValidSummaryErrors(): Promise<string> {
    return await this.getElementText(this.validSummaryErrors);
  }
}
