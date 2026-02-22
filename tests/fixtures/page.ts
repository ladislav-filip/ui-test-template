import { test as base } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

/**
 * Page fixtures - Automaticky vytvari page objekty pro testy
 *
 * Jak pridat dalsi fixture:
 * 1. Pridej novy typ do PagesFixtures (napr. homePage: HomePage)
 * 2. Pridej implementaci do base.extend (viz vzor nize)
 * 3. Pro fixture s prednahrenim stranky pridej variantu s CS/PL suffixem
 *
 * Konvence:
 * - pageName     = bez prednacteni (test vola goto sam)
 * - pageNameCS   = prednacteno pro cesky jazyk
 * - pageNamePL   = prednacteno pro polsky jazyk
 */
type PagesFixtures = {
  loginPage: LoginPage;
  loginPageCS: LoginPage;
};

export const test = base.extend<PagesFixtures>({
  // LoginPage bez prednacteni - test si sam zvoli kdy a kam navigovat
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  // LoginPage s prednactenim pro cesky jazyk
  loginPageCS: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto('cs');
    await use(loginPage);
  },
});

// Re-export expect pro pohodli
export { expect } from '@playwright/test';
