import { loginpageData } from '../testData/loader';
import { expect, test } from './fixtures/page';

test.describe('Login Page', () => {
  const testData = loginpageData();
  const en = testData.en;

  test('@smoke zobrazi prihlasovaci stranku', async ({ loginPage }) => {
    await loginPage.goto('en');
    await loginPage.isLoaded();

    const headingText = await loginPage.getHeadingText();
    expect(headingText).toContain(en.headingText);
  });

  test('@smoke zobrazi titulek stranky', async ({ loginPage }) => {
    await loginPage.goto('en');

    const pageTitle = await loginPage.getPageTitle();
    expect(pageTitle).toContain(en.pageTitle);
  });

  test('@smoke selze prihlaseni s neplatnymi prihlasovacimi udaji', async ({ loginPage }) => {
    await loginPage.goto('en');
    await loginPage.isLoaded();

    await loginPage.fillEmail(en.invalidEmailLogin);
    await loginPage.fillPassword(en.invalidPasswordLogin);
    await loginPage.clickLoginButton();

    const validSummaryErrors = await loginPage.getValidSummaryErrors();
    expect(validSummaryErrors).toContain(en.failLoginValidationSummaryErrors);
  });

  test('@smoke zobrazi vsechny prvky prihlasovciho formulare', async ({ loginPage }) => {
    await loginPage.goto('en');
    await loginPage.isLoaded();

    const emailVisible = await loginPage.isElementVisible(loginPage.emailInput);
    const passwordVisible = await loginPage.isElementVisible(loginPage.passwordInput);
    const buttonVisible = await loginPage.isElementVisible(loginPage.loginButton);

    expect(emailVisible).toBe(true);
    expect(passwordVisible).toBe(true);
    expect(buttonVisible).toBe(true);
  });
});
