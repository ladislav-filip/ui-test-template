# MCP Setup – Model Context Protocol

Nastaveni MCP (Model Context Protocol) pro projekt v Cursor IDE.

## Co je MCP?

Model Context Protocol je otevreny standard, ktery umoznuje AI asistentum komunikovat s externimi nastroji a daty. V Cursoru umoznuje AI pristup k ruznym sluzbam jako Git operace, issue trackery, databaze a dalsi.

## Nastaveni v Cursor IDE

### 1. Otevreni MCP Settings

1. Otevrete **Cursor Settings** (`Ctrl+,` nebo `Cmd+,`)
2. V levem menu vyhledejte **Features** → **MCP Servers**
3. Nebo pouzijte Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`) a zadejte "MCP"

### 2. Pridani MCP Serveru

MCP servery se pridavaji do globalni konfigurace Cursoru. Konfigurace se obvykle nachazi v:

**Windows:**
```
%APPDATA%\Cursor\User\globalStorage\saoudrizwan.claude-dev\settings\cline_mcp_settings.json
```

**macOS:**
```
~/Library/Application Support/Cursor/User/globalStorage/saoudrizwan.claude-dev/settings/cline_mcp_settings.json
```

**Linux:**
```
~/.config/Cursor/User/globalStorage/saoudrizwan.claude-dev/settings/cline_mcp_settings.json
```

### 3. Ukazkova konfigurace

Priklad konfigurace MCP serveru v JSON formatu:

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": [
        "-y",
        "@playwright/mcp"
      ],
      "env": {}
    },
    "gitkraken": {
      "command": "npx",
      "args": [
        "-y",
        "@gitkraken/mcp-server"
      ],
      "env": {
        "GITKRAKEN_API_KEY": "your-api-key-here"
      }
    }
  }
}
```

## Dostupne MCP Servery

### Playwright MCP Server

Playwright MCP Server poskytuje pristup k Playwright funkcim pro automatizaci testu:
- Spousteni Playwright testu
- Generovani testu a selektoru
- Analyza testovaciho kodu
- Prace s Playwright API
- Debugovani a trace analyza

**Nastaveni:**
1. Zajistete, ze mate nainstalovany Playwright v projektu (`npm install @playwright/test`)
2. Pridejte Playwright MCP do konfigurace (viz vyse)
3. Zadne dalsi API klice nejsou potreba

### GitKraken MCP Server

GitKraken MCP Server poskytuje pristup k:
- Git operacim (commit, push, pull, branch, atd.)
- Issue management (GitHub, GitLab, Jira, Azure DevOps, Linear)
- Pull request management
- Repository operations

**Nastaveni:**
1. Zaregistrujte se na [GitKraken](https://www.gitkraken.com/)
2. Ziskejte API klic
3. Pridejte do MCP konfigurace (viz vyse)

## Prakticke pouziti

### Playwright testy pres MCP

Po nastaveni Playwright MCP muzete pouzivat Playwright prikazy a generovat testy:

```
"Vytvor test pro prihlaseni uzivatele"
"Pridej test pro validaci formulare na strance registrace"
"Oprav selhavajici test v login.spec.ts"
"Vytvor Page Object pro novou stranku"
"Optimalizuj selektory v existujicich testech"
```

### Git operace pres MCP

Po nastaveni GitKraken MCP muzete pouzivat Git prikazy primo v Cursoru:

```
"Zkontroluj git status"
"Vytvor commit s temito zmenami"
"Vytvor novou branch feature/novy-test"
"Pushni zmeny na remote"
```

## Bezpecnost

**Dulezite:**
- API klice a pristupove udaje NIKDY nekomitujte do repozitare
- Pouzivejte environment promenne pro citliva data
- MCP konfigurace se uklada v lokalnim ulozisti Cursoru (neni soucasti projektu)

## Reseni problemu

### MCP server se nespousti

1. Zkontrolujte, ze mate nainstalovany Node.js a npm
2. Overte spravnost cesty k MCP serveru v konfiguraci
3. Zkontrolujte Cursor konzoli pro chybove zpravy (`Help` → `Toggle Developer Tools` → `Console`)

### API klice nefunguji

1. Overte, ze API klic je spravne nastaven v konfiguraci
2. Zkontrolujte, ze ma klic potrebna opravneni
3. Zkuste vygenerovat novy API klic

## Dalsi zdroje

- [Model Context Protocol dokumentace](https://modelcontextprotocol.io/)
- [Playwright dokumentace](https://playwright.dev)
- [Playwright MCP Server](https://www.npmjs.com/package/@playwright/mcp)
- [GitKraken MCP Server dokumentace](https://www.gitkraken.com/)
- [Cursor IDE dokumentace](https://cursor.sh/docs)
