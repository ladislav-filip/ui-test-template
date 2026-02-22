import { Locator, Page } from '@playwright/test';

/**
 * Abstraktni trida BasePage - zaklad pro vsechny Page Object tridy
 * Poskytuje spolecne metody pro navigaci, cekani, scrollovani a dalsi bezne operace
 */
export abstract class BasePage {
  readonly page: Page;
  readonly toastContainer: Locator;

  constructor(page: Page) {
    this.page = page;
    this.toastContainer = page.getByTestId('toast-container');
  }

  // ========================================
  // ABSTRAKTNI METODY (musi implementovat kazda child trida)
  // ========================================

  /**
   * Navigace na konkretni stranku
   * Musi byt implementovana v kazde page tride
   */
  abstract goto(language?: string): Promise<void>;

  // ========================================
  // NAVIGACE
  // ========================================

  async goBack(): Promise<void> {
    await this.page.goBack();
  }

  async goForward(): Promise<void> {
    await this.page.goForward();
  }

  async reload(): Promise<void> {
    await this.page.reload();
  }

  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  async getPageTitle(): Promise<string> {
    return this.page.title();
  }

  // ========================================
  // CEKANI A LOAD STATE
  // ========================================

  async waitForLoadState(state: 'load' | 'domcontentloaded' | 'networkidle' = 'networkidle'): Promise<void> {
    await this.page.waitForLoadState(state);
  }

  async waitForTimeout(timeout: number): Promise<void> {
    await this.page.waitForTimeout(timeout);
  }

  // ========================================
  // VIDITELNOST A PRITOMNOST ELEMENTU
  // ========================================

  /**
   * Zkontroluje, zda je element viditelny
   * @param locator - Playwright Locator
   * @param timeout - Timeout v ms (default 5000)
   */
  async isElementVisible(locator: Locator, timeout: number = 5000): Promise<boolean> {
    try {
      await locator.waitFor({ state: 'visible', timeout });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Zkontroluje, zda je tlacitko/enabled
   * @param locator - Playwright Locator
   * @returns true pokud je element enabled, false pokud je disabled
   */
  async isButtonEnabled(locator: Locator): Promise<boolean> {
    return await locator.isEnabled();
  }

  /**
   * Zkontroluje, zda je tlacitko disabled
   * @param locator - Playwright Locator
   * @returns true pokud je element disabled, false pokud je enabled
   */
  async isButtonDisabled(locator: Locator): Promise<boolean> {
    return await locator.isDisabled();
  }

  /**
   * Zkontroluje, zda element existuje v DOM (nemusi byt viditelny)
   */
  async isElementPresent(locator: Locator): Promise<boolean> {
    const count = await locator.count();
    return count > 0;
  }

  /**
   * Ceka na viditelnost elementu
   */
  async waitForElement(locator: Locator, timeout: number = 10000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  /**
   * Ceka az element zmizi
   */
  async waitForElementToDisappear(locator: Locator, timeout: number = 10000): Promise<void> {
    await locator.waitFor({ state: 'hidden', timeout });
  }

  /**
   * Ceka az toast zmizi
   */
  async waitForToastToDisappear(timeout: number = 10000): Promise<void> {
    await this.toastContainer.waitFor({ state: 'hidden', timeout });
  }

  /**
   * Zkontroluje, zda je toast viditelny
   * @param timeout Cekani na viditelnost toastu v ms (default 10000)
   * @returns true pokud je toast viditelny, false pokud je skryty
   */
  async isToastVisible(timeout: number = 10000): Promise<boolean> {
    try {
      // Zkusime najit toast podle tridy .toast.show, coz je spolehlivejsi nez kontrola containeru
      const toastElement = this.page.locator('.toast.show').first();
      await toastElement.waitFor({ state: 'visible', timeout });
      return true;
    } catch {
      // Fallback na puvodni metodu pro kompatibilitu
      return await this.isElementVisible(this.toastContainer, timeout);
    }
  }

  // ========================================
  // SCROLLOVANI
  // ========================================

  async scrollToElement(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
  }

  async scrollToTop(): Promise<void> {
    await this.page.evaluate(() => window.scrollTo(0, 0));
  }

  async scrollToBottom(): Promise<void> {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }

  async scrollByPixels(x: number, y: number): Promise<void> {
    await this.page.evaluate(({ x, y }) => window.scrollBy(x, y), { x, y });
  }

  // ========================================
  // INTERAKCE S ELEMENTY
  // ========================================

  async clickElement(locator: Locator): Promise<void> {
    await locator.click();
  }

  async doubleClickElement(locator: Locator): Promise<void> {
    await locator.dblclick();
  }

  async rightClickElement(locator: Locator): Promise<void> {
    await locator.click({ button: 'right' });
  }

  async fillInput(locator: Locator, text: string): Promise<void> {
    await locator.fill(text);
  }

  async clearInput(locator: Locator): Promise<void> {
    await locator.clear();
  }

  async selectOption(locator: Locator, value: string): Promise<void> {
    await locator.selectOption(value);
  }

  async checkCheckbox(locator: Locator): Promise<void> {
    await locator.check();
  }

  async uncheckCheckbox(locator: Locator): Promise<void> {
    await locator.uncheck();
  }

  // ========================================
  // ZISKANI TEXTU A HODNOT
  // ========================================

  async getElementText(locator: Locator): Promise<string> {
    return (await locator.textContent()) || '';
  }

  async getInputValue(locator: Locator): Promise<string> {
    return await locator.inputValue();
  }

  async getAttribute(locator: Locator, name: string): Promise<string | null> {
    return await locator.getAttribute(name);
  }

  // ========================================
  // DIALOGY A ALERTY
  // ========================================

  async acceptAlert(): Promise<void> {
    this.page.once('dialog', (dialog) => dialog.accept());
  }

  async dismissAlert(): Promise<void> {
    this.page.once('dialog', (dialog) => dialog.dismiss());
  }

  async getAlertText(): Promise<string> {
    return new Promise((resolve) => {
      this.page.once('dialog', (dialog) => {
        resolve(dialog.message());
        dialog.accept();
      });
    });
  }

  // ========================================
  // SCREENSHOTS A DEBUG
  // ========================================

  async takeScreenshot(name: string, fullPage: boolean = false): Promise<void> {
    await this.page.screenshot({
      path: `screenshots/${name}.png`,
      fullPage,
    });
  }

  async takeElementScreenshot(locator: Locator, name: string): Promise<void> {
    await locator.screenshot({ path: `screenshots/${name}.png` });
  }

  // ========================================
  // COOKIES A LOCAL STORAGE
  // ========================================

  async clearCookies(): Promise<void> {
    await this.page.context().clearCookies();
  }

  async getCookies() {
    return await this.page.context().cookies();
  }

  async clearLocalStorage(): Promise<void> {
    await this.page.evaluate(() => localStorage.clear());
  }

  async getLocalStorageItem(key: string): Promise<string | null> {
    return await this.page.evaluate((key) => localStorage.getItem(key), key);
  }

  async setLocalStorageItem(key: string, value: string): Promise<void> {
    await this.page.evaluate(({ key, value }) => localStorage.setItem(key, value), { key, value });
  }

  // ========================================
  // VIEWPORT A RESPONSIVE
  // ========================================

  async setViewportSize(width: number, height: number): Promise<void> {
    await this.page.setViewportSize({ width, height });
  }

  async getViewportSize() {
    return this.page.viewportSize();
  }
}
