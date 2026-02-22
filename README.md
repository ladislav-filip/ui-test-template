# UI Test Template

Sablona pro automatizovane UI testy postavena na **Playwright** + **TypeScript**.

## Rychly start

### Pozadavky

- Node.js 16+ ([stahnout](https://nodejs.org/))
- PowerShell, CMD nebo bash

### Instalace

```powershell
# 1. Prejdete do projektu
cd ui-test-template

# 2. Nainstalujte npm zavislosti
npm install

# 3. Nainstalujte Playwright browsery
npx playwright install --with-deps

# 4. Nastavte testovaci prihlasovaci udaje v OS environment
$env:TEST_USER_EMAIL = "user@example.com"
$env:TEST_USER_PASSWORD = "password123"

# 5. Spustte testy
npm test
```

### VS Code / Cursor IDE Rozsireni

Pro pohodlny vyvoj doporucujeme nainstalovat nasledujici rozsireni. **Podporovano je jak VS Code, tak Cursor IDE** (Cursor je fork VS Code a pouziva stejny system rozsireni).

**Zakladni (povinne):**
- **Playwright Test for VSCode** (`ms-playwright.playwright`) – Oficialni rozsireni pro spousteni testu, debug a trace viewer

**Doporucena:**
- **ESLint** (`dbaeumer.vscode-eslint`) – Linting TypeScript/JavaScript kodu
- **Prettier** (`esbenp.prettier-vscode`) – Automaticke formatovani kodu
- **Error Lens** (`usernamehw.errorlens`) – Zobrazeni chyb primo v editoru
- **GitLens** (`eamodio.gitlens`) – Rozsirene funkce pro Git
- **DotENV** (`mikestead.dotenv`) – Syntax highlighting pro `.env` soubory
- **Path Intellisense** (`christian-kohler.path-intellisense`) – Autocomplete pro cesty k souborum

**Instalace:**

**Pro VS Code:**
```powershell
code --install-extension ms-playwright.playwright
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
code --install-extension usernamehw.errorlens
code --install-extension eamodio.gitlens
code --install-extension mikestead.dotenv
code --install-extension christian-kohler.path-intellisense
```

**Pro Cursor IDE:**
```powershell
cursor --profile "UI testing" --install-extension ms-playwright.playwright
cursor --profile "UI testing" --install-extension dbaeumer.vscode-eslint
cursor --profile "UI testing" --install-extension esbenp.prettier-vscode
cursor --profile "UI testing" --install-extension usernamehw.errorlens
cursor --profile "UI testing" --install-extension eamodio.gitlens
cursor --profile "UI testing" --install-extension mikestead.dotenv
cursor --profile "UI testing" --install-extension christian-kohler.path-intellisense
```

## Dokumentace

- **[DEV.md](./DEV.md)** – Pruvodce vyvojem testu, struktura projektu, best practices
- **[DEVOPS.md](./DEVOPS.md)** – CI/CD konfigurace, GitHub Actions, deployment
- **[MCP.md](./MCP.md)** – Nastaveni Model Context Protocol (MCP) pro Cursor IDE

## Zakladni prikazy

```powershell
npm test                    # Vsechny testy na vsech browserech
npm run test:smoke          # Jen kriticke testy (@smoke tag)
npm run test:smoke:chromium # Smoke testy pouze v Chromium
npm run test:regression     # Kompletni suite (@regression tag)
npm run test:debug          # Debug mod s vizualni kontrolou
npm run test:ui             # Interaktivni UI mod
npm run test:headed         # Testy se zobrazenim okna
npm run test:report         # Zobrazit HTML report

# Spousteni na konkretnim browseru
npm run test:chromium       # Jen Chromium
npm run test:firefox        # Jen Firefox
npm run test:webkit         # Jen WebKit (Safari)

# TypeScript kontrola
npm run tsc                 # Zkontrolovat TypeScript kod
```

### Pokrocile kombinace

```powershell
# Headed mod + Chromium
npm run test:headed -- --project=chromium

# Sekvencni spousteni (1 worker)
npm test -- --workers=1

# Debug mod
npm run test:debug
```

## Konfigurace

### Testovaci kredence (OS Environment)

**Windows PowerShell:**

```powershell
$env:TEST_USER_EMAIL = "user@example.com"
$env:TEST_USER_PASSWORD = "password123"
```

**Linux/macOS:**

```bash
export TEST_USER_EMAIL="user@example.com"
export TEST_USER_PASSWORD="password123"
```

### Nekriticke nastaveni (.env.local)

Vytvorte `.env.local` (v `.gitignore`) s lokalnim nastavenim:

```env
BASE_URL=http://localhost:3000
TEST_USER_EMAIL=user@example.com
TEST_USER_PASSWORD=password123
CI=false
DEBUG=false
HEADLESS=false
RETRIES=0
```

Kopirujte z `.env.example`:

```powershell
Copy-Item .env.example .env.local
```

## Problemy?

- Browsery nejsou nainstalovany? → `npx playwright install --with-deps`
- OS promenne nejsou nastaveny? → Podivejte se do sekce **Konfigurace** vyse
- Potrebujete help? → Viz [DEV.md](./DEV.md#-reseni-problemu)

## Vice informaci

- [Playwright dokumentace](https://playwright.dev)
- [DEV.md](./DEV.md) – Detailni pruvodce vyvojem
- [DEVOPS.md](./DEVOPS.md) – CI/CD a deployment
