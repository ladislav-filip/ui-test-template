---
name: page-objects
description: Definuje pravidla a vzory pro Page Object tridy. Pouzij pri vytvareni, uprave nebo refactoringu Page Object souboru, pri integraci s fixtures nebo pri praci s BasePage.
---

# Page Objects

## Zakladni pravidla

- **Dedi z `BasePage`** – kazda page trida rozsiruje abstraktni BasePage
- **Lokatory jako `readonly`** – vsechny lokatory jako class properties, inicializace v konstruktoru
- **Zadne assertions v POM** – assertions patri do testu, Page Object vraci data a provadi akce
- **Akcni metody vraceji `Promise<void>`** – metoda nevyhodi, jen provede akci
- **Pro lokatory viz skill playwright-locators** – hierarchie getByTestId > getByRole > getByLabel > ...

## Struktura a priklady

Pro kompletni kod vzoru viz [EXAMPLE.md](EXAMPLE.md):
- Zakladni struktura Page Object tridy
- goto(), isLoaded()
- Jednoduchy formular, formular s objektem dat
- Seznam polozek, konstruktor s parametrem
- Integrace s fixtures

## Povinne prvky

### Abstraktni metoda `goto(language?: string)`

Kazda page **musi** implementovat `goto()`. Viz [EXAMPLE.md](EXAMPLE.md) – sekce goto().

### Metoda `isLoaded()`

Doporucena pro overeni nacteni stranky. Viz [EXAMPLE.md](EXAMPLE.md) – sekce isLoaded().

## Pouziti metod z BasePage

**Nepouzivej** prime volani `locator.click()` nebo `locator.fill()` – pouzij metody BasePage:

| Akce | BasePage metoda |
|------|-----------------|
| Kliknuti | `this.clickElement(locator)` |
| Vyplneni inputu | `this.fillInput(locator, text)` |
| Vymazani inputu | `this.clearInput(locator)` |
| Vyber v selectu | `this.selectOption(locator, value)` |
| Zaskrtnuti checkboxu | `this.checkCheckbox(locator)` / `this.uncheckCheckbox(locator)` |
| Cteni textu | `this.getElementText(locator)` |
| Cteni hodnoty inputu | `this.getInputValue(locator)` |
| Kontrola viditelnosti | `this.isElementVisible(locator)` |

## Konvence pojmenovani metod

| Typ | Vzor | Priklady |
|-----|------|----------|
| Vyplneni | `fillX(value)` | `fillEmail()`, `fillPassword()`, `fillName()` |
| Kliknuti | `clickX()` | `clickLoginButton()`, `clickSubmit()`, `clickCreditsLink()` |
| Cteni | `getX()` | `getHeadingText()`, `getUserCredits()`, `getValidSummaryErrors()` |
| Slozena akce | verb + kontext | `login()`, `submit()`, `activateAccount()` |
| Formular | `fillXForm(data)` | `fillContactForm()`, `fillRegistrationForm()` |

## Vzory z implementace

Viz [EXAMPLE.md](EXAMPLE.md):
- Jednoduchy formular (LoginPage)
- Formular s objektem dat (ContactPage)
- Seznam polozek (RegisterPage)
- Konstruktor s dodatecnym parametrem (RemindPassPage)
- Integrace s fixtures

**Vzor pojmenovani fixture:**
- `pageName` – bez prednacteni (test volat `goto` sam)
- `pageNameCS` / `pageNamePL` – prednacteno pro jazyk

## Zakazane vzory

- **Assertions v POM** – `expect()` patri do testu
- **Manualni cekani** – `page.waitForTimeout()`; pouzij `WaitHelper` nebo BasePage metody
- **Credentials natvrdo** – predavej jako parametry, ne hardcode

## BasePage – prehled metod

**Navigace:** `goBack()`, `goForward()`, `reload()`, `getCurrentUrl()`, `getPageTitle()`

**Cekani:** `waitForLoadState()`, `waitForElement()`, `waitForElementToDisappear()`, `waitForToastToDisappear()`

**Viditelnost:** `isElementVisible()`, `isElementPresent()`, `isButtonEnabled()`, `isButtonDisabled()`, `isToastVisible()`

**Interakce:** `clickElement()`, `fillInput()`, `clearInput()`, `selectOption()`, `checkCheckbox()`, `uncheckCheckbox()`, `scrollToElement()`

**Data:** `getElementText()`, `getInputValue()`, `getAttribute()`

**Dalsi:** screenshots, cookies, localStorage, dialogy, viewport
