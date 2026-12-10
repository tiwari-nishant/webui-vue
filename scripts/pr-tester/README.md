# WebUI-Vue Local PR Tester with Bob Intelligence

An automated, change-aware testing and evaluation tool that connects to your live BMC over VPN, opens a visible browser window, dynamically tests whatever features were changed in the PR (Pagination, Dropdowns, Forms, Modals, Tabs, Sorting, Actions, Search, etc.), and generates comprehensive evaluation reports for GitHub PRs.

---

## 🛠 Generalized PR Context Analysis & Testing

The runner dynamically inspects the PR Git diff to determine what was changed and selects appropriate behavioral test plans:

| Feature / Change Detected | Automated Interaction Test Executed |
| :--- | :--- |
| **Pagination** (`<b-pagination>`, `currentPage`, `perPage`) | Clicks page numbers, tests next/prev buttons, verifies per-page select dropdown, asserts table rows re-render. |
| **Dropdowns & Selects** (`<b-dropdown>`, `<b-form-select>`) | Opens dropdown menus, inspects available options, tests selections, asserts reactive updates. |
| **Modals & Dialogs** (`<b-modal>`, `showModal`) | Triggers modal open, asserts header/body rendering, tests safe cancellation/close. |
| **Tabs & Sub-Navigation** (`<b-tabs>`, `<b-nav>`) | Switches through tabs, asserts active tab states and tab-panel content changes. |
| **Forms, Inputs & Validation** (`<b-form-input>`, `vuelidate`) | Focuses fields, types test input, tests blur, checks validation state (`is-invalid` / `is-valid`). |
| **Table Column Sorting** (`sort-by`, `sortable`) | Clicks sortable table headers, verifies ascending/descending order changes. |
| **Search & Filters** (`<search>`, `<table-filter>`) | Types query, tests live filtering, verifies clear button and empty search states. |
| **Action Buttons & Toggles** (`<b-button>`, `data-test-id`) | Tests button visibility, enabled state, and toggle transitions. |

---

## 🚀 Quick Start

### 1. Configure `.env.local`
Create or update `.env.local` in the project root with your BMC credentials:
```ini
VITE_BASE_URL=https://<your_bmc_ip>
BMC_USERNAME=admin
BMC_PASSWORD=<your_bmc_password>
```

### 2. Start WebUI Dev Server
Ensure your VPN is connected, then start the dev server:
```bash
npm run serve
```

### 3. Run the PR Tester
In a separate terminal tab:
```bash
# Test local branch changes (browser window opens automatically)
npm run test:pr

# Test a specific open PR (fetches public PR diff without token)
npm run test:pr -- --pr 124

# Test specific custom routes
npm run test:pr -- --routes /overview,/hardware-status/sensors

# Run in background (headless) if desired
npm run test:pr -- --headless
```

---

## ⚙️ CLI Options Reference

| Flag | Description | Default |
| :--- | :--- | :--- |
| `--pr <number>` | GitHub Pull Request number (publicly fetched, no token needed) | `null` |
| `--bmc <ip_or_url>` | BMC IP or base URL | `VITE_BASE_URL` in `.env.local` |
| `--username <user>` | BMC authentication username | `admin` |
| `--password <pass>` | BMC authentication password | `BMC_PASSWORD` in `.env.local` |
| `--url <url>` | Local WebUI server URL | `https://localhost:8000` |
| `--routes <r1,r2>` | Comma-separated list of routes to test | Auto-discovered from git diff |
| `--headless` | Run in background without opening browser window | `false` (browser is visible) |
| `--run-tests` | Enable running Vitest unit tests | `false` (skipped by default) |
| `--skip-lint` | Skip ESLint checks | `false` |
| `--help`, `-h` | Display help menu | - |

---

## 📊 Report Artifacts
All test runs produce:
- Markdown summary report: `pr-test-reports/latest-report.md`
- Route screenshots: `pr-test-reports/screenshots/*.png`
