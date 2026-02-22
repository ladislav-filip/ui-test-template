# DEVOPS.md – CI/CD a Deployment

Konfigurace pro automatizovane spousteni testu, kontinualni integraci a reporting.

## CI/CD Workflow

Testy bezi automaticky pri kazdem push/PR na GitHub.

```
git push (na main/develop)
    ↓
GitHub Actions workflow spusti
    ↓
1. Instalace dependencies
2. Instalace Playwright browseru
3. Spusteni @smoke testu (10-15 sec)
4. Spusteni @regression testu (2-5 min)
    ↓
Generovani HTML report
    ↓
Upload artifacts (screenshots, traces)
    ↓
Notifikace do Slack/Teams (optional)
```

## GitHub Actions Setup

### 1. Vytvorte workflow soubor

Vytvorte `.github/workflows/tests.yml`:

```yaml
name: Playwright Tests

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

jobs:
  test:
    timeout-minutes: 30
    runs-on: ubuntu-latest

    strategy:
      fail-fast: false
      matrix:
        node-version: [18.x]

    steps:
      # 1. Checkout kodu
      - uses: actions/checkout@v4

      # 2. Setup Node.js
      - name: Setup Node.js ${{ matrix.node-version }}
        uses: actions/setup-node@v4
        with:
          node-version: ${{ matrix.node-version }}
          cache: 'npm'

      # 3. Instalace dependencies
      - name: Install dependencies
        run: npm ci

      # 4. Instalace Playwright browseru
      - name: Install Playwright browsers
        run: npx playwright install --with-deps

      # 5. Spusteni Smoke testu
      - name: Run Smoke Tests
        env:
          TEST_USER_EMAIL: ${{ secrets.TEST_USER_EMAIL }}
          TEST_USER_PASSWORD: ${{ secrets.TEST_USER_PASSWORD }}
          CI: 'true'
        run: npm run test:smoke

      # 6. Spusteni Regression testu
      - name: Run Regression Tests
        if: success() || failure()
        env:
          TEST_USER_EMAIL: ${{ secrets.TEST_USER_EMAIL }}
          TEST_USER_PASSWORD: ${{ secrets.TEST_USER_PASSWORD }}
          CI: 'true'
        run: npm run test:regression

      # 7. Upload HTML report
      - name: Upload Test Report
        if: always()
        uses: actions/upload-artifact@v3
        with:
          name: playwright-report
          path: playwright-report/
          retention-days: 30

      # 8. Upload traces (pro debug pri selhani)
      - name: Upload Traces
        if: always()
        uses: actions/upload-artifact@v3
        with:
          name: test-traces
          path: test-results/
          retention-days: 7
```

### 2. Nastavit GitHub Secrets

**Na GitHubu: Settings → Secrets and variables → Actions**

Pridejte:
- `TEST_USER_EMAIL` – Email testovaciho uzivatele
- `TEST_USER_PASSWORD` – Heslo testovaciho uzivatele

```bash
# Prikaz (pres GitHub CLI, pokud mate)
gh secret set TEST_USER_EMAIL --body "user@example.com"
gh secret set TEST_USER_PASSWORD --body "password123"
```

## Best Practices pro CI/CD

### Spravne

```yaml
# 1. Mate secrets pro citliva data
env:
  TEST_USER_EMAIL: ${{ secrets.TEST_USER_EMAIL }}

# 2. Testy jsou paralelizovany
strategy:
  matrix:
    browser: [chromium, firefox, webkit]

# 3. Maji timeout
timeout-minutes: 30

# 4. Uploaduji artifacts pri selhani
- uses: actions/upload-artifact@v3
  if: always()

# 5. Dela distinktor smoke vs. regression
- run: npm run test:smoke
- run: npm run test:regression
  if: success() || failure()
```

### Spatne

```yaml
# 1. Hardcoded credentials
env:
  TEST_USER_EMAIL: "user@test.com"  # NEBEZPECNE!

# 2. Bez timeoutu
# → Workflow se muze "zmrazit"

# 3. Bez artifact upload
# → Nemuzete debugovat selhani

# 4. Bez paralelizace
# → Pomale testy
```

## Bezpecnost

### Environment Variables

- Citliva data VZDY v GitHub Secrets
- `.env.local` v `.gitignore` (NIKDY do git)
- Test credentials oddelit od production

### Branch protection

Na GitHubu: Settings → Branches → Add rule

- Vyzaduj status checks z CI
- Zakazte force push
- Vyzaduj review

## Debugging selhani na CI

### Spusteni workflow lokalne

Pouzivejte [act](https://github.com/nektos/act) pro lokalni simulaci CI:

```bash
# Instalace act
brew install act  # macOS
choco install act  # Windows

# Spusteni workflow lokalne
act push -s TEST_USER_EMAIL="user@test.com" -s TEST_USER_PASSWORD="pass123"
```

### Zvyseni verbosity

```yaml
- name: Run Tests with Debug
  env:
    DEBUG: pw:api
  run: npm test
```

## Dalsi zdroje

- [GitHub Actions dokumentace](https://docs.github.com/en/actions)
- [Playwright + CI/CD](https://playwright.dev/docs/ci)
- [GitHub Secrets](https://docs.github.com/en/actions/security-guides/encrypted-secrets)
- [Workflow syntax](https://docs.github.com/en/actions/using-workflows/workflow-syntax-for-github-actions)
