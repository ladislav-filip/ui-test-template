import { Locator, Page } from '@playwright/test';

/**
 * WaitHelper - Utility pro custom wait strategie
 * Poskytuje pokrocile cekaci funkce pro testy
 */
export class WaitHelper {
  /**
   * Ceka az loading spinner zmizi
   * @param page - Playwright Page
   * @param timeout - Timeout v ms (default 10000)
   */
  static async waitForLoadingToDisappear(
    page: Page,
    timeout: number = 10000
  ): Promise<void> {
    const spinnerSelectors = [
      '.loading-spinner',
      '.spinner',
      '[data-testid="loading"]',
      '.loading',
      '[aria-busy="true"]',
    ];

    for (const selector of spinnerSelectors) {
      const spinner = page.locator(selector).first();
      const count = await spinner.count();

      if (count > 0) {
        try {
          await spinner.waitFor({ state: 'hidden', timeout });
        } catch {
          // Spinner uz zmizel nebo timeout
        }
      }
    }
  }

  /**
   * Ceka az element zmizi
   * @param locator - Playwright Locator
   * @param timeout - Timeout v ms (default 10000)
   */
  static async waitForElementToDisappear(
    locator: Locator,
    timeout: number = 10000
  ): Promise<void> {
    await locator.waitFor({ state: 'hidden', timeout });
  }

  /**
   * Ceka na network idle
   * @param page - Playwright Page
   * @param timeout - Timeout v ms (default 10000)
   */
  static async waitForNetworkIdle(
    page: Page,
    timeout: number = 10000
  ): Promise<void> {
    await page.waitForLoadState('networkidle', { timeout });
  }

  /**
   * Ceka az se text v elementu zmeni
   * @param locator - Playwright Locator
   * @param originalText - Puvodni text
   * @param timeout - Timeout v ms (default 10000)
   */
  static async waitForTextChange(
    locator: Locator,
    originalText: string,
    timeout: number = 10000
  ): Promise<void> {
    const startTime = Date.now();

    while (Date.now() - startTime < timeout) {
      const currentText = await locator.textContent();
      if (currentText !== originalText) {
        return;
      }
      await new Promise((resolve) => setTimeout(resolve, 100));
    }

    throw new Error(
      `Text didn't change from "${originalText}" within ${timeout}ms`
    );
  }

  /**
   * Retry logika - zkusi funkci nekolikrat pri selhani
   * @param fn - Funkce k vykonani
   * @param maxRetries - Maximalni pocet pokusu (default 3)
   * @param delay - Cekani mezi pokusy v ms (default 1000)
   */
  static async retry<T>(
    fn: () => Promise<T>,
    maxRetries: number = 3,
    delay: number = 1000
  ): Promise<T> {
    for (let i = 0; i < maxRetries; i++) {
      try {
        return await fn();
      } catch (error) {
        if (i === maxRetries - 1) {
          throw error;
        }
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
    throw new Error('Retry failed after all attempts');
  }

  /**
   * Ceka az element obsahuje urcity text
   * @param locator - Playwright Locator
   * @param text - Text k nalezeni
   * @param timeout - Timeout v ms (default 10000)
   */
  static async waitForTextContent(
    locator: Locator,
    text: string,
    timeout: number = 10000
  ): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });

    const startTime = Date.now();
    while (Date.now() - startTime < timeout) {
      const content = await locator.textContent();
      if (content?.includes(text)) {
        return;
      }
      await new Promise((resolve) => setTimeout(resolve, 100));
    }

    throw new Error(`Text "${text}" not found within ${timeout}ms`);
  }

  /**
   * Ceka az element je kliknutelny (visible + enabled)
   * @param locator - Playwright Locator
   * @param timeout - Timeout v ms (default 10000)
   */
  static async waitForClickable(
    locator: Locator,
    timeout: number = 10000
  ): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });

    const startTime = Date.now();
    while (Date.now() - startTime < timeout) {
      const isEnabled = await locator.isEnabled();
      if (isEnabled) {
        return;
      }
      await new Promise((resolve) => setTimeout(resolve, 100));
    }

    throw new Error(`Element not clickable within ${timeout}ms`);
  }

  /**
   * Ceka na URL zmenu
   * @param page - Playwright Page
   * @param urlPattern - Regex pattern URL
   * @param timeout - Timeout v ms (default 10000)
   */
  static async waitForUrlChange(
    page: Page,
    urlPattern: RegExp,
    timeout: number = 10000
  ): Promise<void> {
    await page.waitForURL(urlPattern, { timeout });
  }

  /**
   * Ceka zadany pocet milisekund (jen pro debug, nepouzivat v produkci!)
   * @param ms - Milisekundy
   */
  static async sleep(ms: number): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, ms));
  }
}
