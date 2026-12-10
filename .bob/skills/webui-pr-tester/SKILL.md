---
name: webui-pr-tester
description: Automated local testing and review workflow for webui-vue PRs. Analyzes PR diffs, executes change-aware browser interactions across live BMC hardware over VPN, captures runtime diagnostics, and posts comprehensive GitHub review comments.
---

# WebUI PR Tester Skill

Use this workflow to test and evaluate `webui-vue` pull requests and local branches against live BMC hardware over VPN.

## Workflow

1. **Check Prerequisites**:
   - Ensure the WebUI dev server is active: `npm run serve` (serving at `https://localhost:8000`).
   - Ensure `.env.local` has valid BMC credentials (`VITE_BASE_URL`, `BMC_USERNAME`, `BMC_PASSWORD`).

2. **Run PR Tester**:
   ```bash
   # Test local branch changes
   npm run test:pr

   # Test a specific PR (zero-auth git fetch)
   npm run test:pr -- --pr <PR_NUMBER>
   ```

3. **Change-Aware Feature Testing**:
   The tester dynamically inspects the PR diff and triggers matching interaction sequences:
   - **Pagination**: Clicks page numbers, next/prev, per-page limit selectors.
   - **Dropdowns & Selects**: Opens menus, inspects options, toggles selections.
   - **Modals & Dialogs**: Triggers modal open, asserts render, tests safe close/cancel.
   - **Tabs & Navigation**: Switches tabs, verifies active tab panels.
   - **Forms & Inputs**: Fills test data, checks validation states (`is-invalid`/`is-valid`).
   - **Table Column Sorting**: Clicks sortable headers, tests ascending/descending order.
   - **Search & Filters**: Types query, asserts live table filtering, tests clear button & empty states.

4. **Review & Report**:
   - Diagnostic findings are compiled into `pr-test-reports/latest-report.md`.
   - Post review comments to GitHub PR via GitHub MCP (`mcp__github__add_issue_comment`).
