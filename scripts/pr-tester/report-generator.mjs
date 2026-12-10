/**
 * Generates a structured Markdown report from PR changes, static checks, and runtime browser diagnostics.
 *
 * @param {Object} data
 * @returns {string} Markdown formatted report
 */
export function generateMarkdownReport(data) {
  const {
    prNumber,
    branchName,
    changedFiles = [],
    staticChecks = {},
    diagnostics = {},
  } = data;

  const totalErrors =
    (diagnostics.consoleErrors?.length || 0) +
    (diagnostics.pageErrors?.length || 0) +
    (diagnostics.networkErrors?.length || 0);

  const hasIssues =
    totalErrors > 0 ||
    !staticChecks.lintPassed ||
    (staticChecks.unitTestsRun && !staticChecks.unitTestsPassed);

  const statusBadge = hasIssues
    ? '⚠️ **Action Required / Warnings Detected**'
    : '✅ **All Checks & Runtime Tests Passed**';

  let md = `## 🤖 Bob Intelligence — WebUI PR Diagnostic Report\n\n`;
  md += `**Status:** ${statusBadge}\n`;
  md += `**Branch:** \`${branchName || 'local'}\`${prNumber ? ` | **PR:** #${prNumber}` : ''}\n`;
  md += `**Timestamp:** ${new Date().toUTCString()}\n\n`;

  // 1. Executive Summary
  md += `### 1. Executive Summary\n`;
  if (changedFiles.length > 0) {
    md += `- **Changed Files (${changedFiles.length}):**\n`;
    for (const f of changedFiles.slice(0, 15)) {
      md += `  - \`${f}\`\n`;
    }
    if (changedFiles.length > 15) {
      md += `  - *...and ${changedFiles.length - 15} more files*\n`;
    }
  } else {
    md += `- No modified files detected in current branch diff.\n`;
  }
  md += `\n`;

  // 2. Static Quality Checks
  md += `### 2. Static Quality & Checks\n`;
  md += `| Check | Status | Details |\n`;
  md += `| :--- | :---: | :--- |\n`;
  md += `| **ESLint & Code Format** | ${staticChecks.lintPassed ? '✅ Passed' : '❌ Failed'} | ${staticChecks.lintPassed ? 'Clean' : 'Lint issues found'} |\n`;
  if (staticChecks.unitTestsRun) {
    md += `| **Vitest Unit Tests** | ${staticChecks.unitTestsPassed ? '✅ Passed' : '❌ Failed'} | ${staticChecks.unitTestsPassed ? 'All tests passed' : 'Test failures detected'} |\n`;
  }
  md += `\n`;

  // 3. Live BMC Runtime Navigation & Smoke Tests
  md += `### 3. Live BMC Browser Runtime Diagnostics\n`;
  md += `**Target Base URL:** \`${diagnostics.baseUrl || 'https://localhost:8000'}\`\n\n`;

  if (diagnostics.routesTested && diagnostics.routesTested.length > 0) {
    md += `| Route | Status | Page Title |\n`;
    md += `| :--- | :---: | :--- |\n`;
    for (const r of diagnostics.routesTested) {
      md += `| \`${r.route}\` | ${r.success ? '✅ Rendered' : '❌ Failed'} | ${r.pageTitle || 'N/A'} |\n`;
    }
    md += `\n`;
  }

  // 4. Feature & Behavioral Interactions (Search Boxes, Table Filters)
  if (diagnostics.featureInteractions && diagnostics.featureInteractions.length > 0) {
    md += `### 4. Component Interaction & Behavioral Testing\n`;
    for (const test of diagnostics.featureInteractions) {
      md += `#### 🔍 ${test.testName}\n`;
      for (const d of test.details) {
        md += `- ${d}\n`;
      }
      md += `\n`;
    }
  }

  // 5. Runtime Issues Detail (Console Errors, Exceptions, Network Failures)
  md += `### 5. Runtime Findings & Logs\n`;
  if (totalErrors === 0 && (diagnostics.vueWarnings?.length || 0) === 0) {
    md += `✨ No runtime console errors, Vue warnings, or failed Redfish API requests were detected while navigating and interacting with the modified views.\n\n`;
  } else {
    if (diagnostics.pageErrors?.length > 0) {
      md += `#### 🔴 Uncaught Page Exceptions (${diagnostics.pageErrors.length})\n`;
      for (const err of diagnostics.pageErrors) {
        md += `- **Route:** \`${err.route}\`\n  \`\`\`\n  ${err.message}\n  \`\`\`\n`;
      }
      md += `\n`;
    }

    if (diagnostics.consoleErrors?.length > 0) {
      md += `#### ⚠️ Console Errors (${diagnostics.consoleErrors.length})\n`;
      for (const c of diagnostics.consoleErrors) {
        md += `- **Route:** \`${c.route}\` — \`${c.text}\`\n`;
      }
      md += `\n`;
    }

    if (diagnostics.vueWarnings?.length > 0) {
      md += `#### 🟡 Vue Reactivity / Template Warnings (${diagnostics.vueWarnings.length})\n`;
      for (const w of diagnostics.vueWarnings) {
        md += `- **Route:** \`${w.route}\` — \`${w.text}\`\n`;
      }
      md += `\n`;
    }

    if (diagnostics.networkErrors?.length > 0) {
      md += `#### 🌐 Failed BMC/Redfish Network Requests (${diagnostics.networkErrors.length})\n`;
      for (const n of diagnostics.networkErrors) {
        md += `- **Route:** \`${n.route}\` | **Status:** \`${n.status} ${n.statusText}\` | **URL:** \`${n.url}\`\n`;
      }
      md += `\n`;
    }
  }

  // 6. Bob's Quality Recommendations
  md += `### 6. Bob's Quality & Best Practices Checklist\n`;
  md += `- [ ] **Search & Filter Reactivity:** Ensure typing query filters tables reactively without UI lag or memory leaks.\n`;
  md += `- [ ] **Empty State Handling:** Verify table gracefully shows clear "No records found" messages when queries yield 0 matches.\n`;
  md += `- [ ] **Localization ($t):** Confirm search placeholders and table labels are mapped in \`src/locales/en-US.json\`.\n\n`;
  md += `---\n*Generated by Bob WebUI PR Tester on ${new Date().toISOString()}*\n`;

  return md;
}
