#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import { getLocalGitChanges, fetchPRChangesViaGit } from './git-pr-helper.mjs';
import { mapFilesToRoutes } from './route-mapper.mjs';
import { runStaticChecks } from './test-runner.mjs';
import { runBrowserDiagnostics } from './browser-runner.mjs';
import { generateMarkdownReport } from './report-generator.mjs';
import { postOrUpdatePRComment } from './github-commenter.mjs';

// Load local environment files if present (.env.local, .env)
if (fs.existsSync('.env.local')) {
  dotenv.config({ path: '.env.local' });
} else if (fs.existsSync('.env')) {
  dotenv.config({ path: '.env' });
}

function parseArgs() {
  const args = process.argv.slice(2);
  const options = {
    pr: null,
    bmc: process.env.VITE_BASE_URL || process.env.BMC_IP || '',
    username: process.env.BMC_USERNAME || 'admin',
    password: process.env.BMC_PASSWORD || '',
    url: process.env.WEBUI_URL || 'https://localhost:8000',
    headless: false,
    runUnitTests: false,
    skipLint: false,
    postComment: false,
    token: process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '',
    routes: null,
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--pr' && args[i + 1]) {
      options.pr = args[++i];
    } else if (arg === '--bmc' && args[i + 1]) {
      options.bmc = args[++i];
    } else if (arg === '--username' && args[i + 1]) {
      options.username = args[++i];
    } else if (arg === '--password' && args[i + 1]) {
      options.password = args[++i];
    } else if (arg === '--url' && args[i + 1]) {
      options.url = args[++i];
    } else if (arg === '--headless') {
      options.headless = true;
    } else if (arg === '--run-tests' || arg === '--with-unit-tests') {
      options.runUnitTests = true;
    } else if (arg === '--skip-lint') {
      options.skipLint = true;
    } else if (arg === '--post-comment') {
      options.postComment = true;
    } else if (arg === '--token' && args[i + 1]) {
      options.token = args[++i];
    } else if (arg === '--routes' && args[i + 1]) {
      options.routes = args[++i].split(',').map((r) => r.trim());
    } else if (arg === '--help' || arg === '-h') {
      console.log(`
WebUI-Vue Local PR Tester CLI

Usage:
  npm run test:pr [options]

Options:
  --pr <number>          GitHub Pull Request number (fetched via Git zero-auth)
  --bmc <ip_or_url>      BMC IP or base URL
  --username <user>      BMC login username (default: 'admin')
  --password <password>  BMC login password
  --url <url>            WebUI dev server URL (default: 'https://localhost:8000')
  --routes <r1,r2>       Explicit routes to test (comma-separated)
  --headless             Run browser in background/headless mode (default: false - GUI visible)
  --run-tests            Enable running Vitest unit tests (skipped by default)
  --skip-lint            Skip ESLint checks
  --post-comment         Post test report as a comment to GitHub PR
  --token <gh_token>     Optional GitHub PAT for standalone CLI commenting
  --help, -h             Show this help message
      `);
      process.exit(0);
    }
  }

  return options;
}

async function main() {
  const options = parseArgs();
  console.log('======================================================');
  console.log(' 🚀 WebUI-Vue Local PR Tester with Bob Intelligence');
  console.log('======================================================\n');

  const failures = [];

  // Step 1: Detect Changed Files & Routes
  console.log('[Step 1/5] Analyzing git changes & PR metadata...');
  let branchName, changedFiles, gitDiff;

  try {
    if (options.pr) {
      const prGit = fetchPRChangesViaGit(options.pr);
      branchName = prGit.branchName;
      changedFiles = prGit.changedFiles;
      gitDiff = prGit.gitDiff;
    } else {
      const localGit = getLocalGitChanges();
      branchName = localGit.branchName;
      changedFiles = localGit.changedFiles;
      gitDiff = localGit.gitDiff;
    }
  } catch (gitErr) {
    failures.push(`Git analysis failed: ${gitErr.message}`);
  }

  console.log(`- Active branch/ref: ${branchName || 'unknown'}`);
  console.log(`- Total affected files: ${changedFiles?.length || 0}`);
  if (changedFiles?.length > 0) {
    console.log(`- Files: ${changedFiles.slice(0, 5).join(', ')}${changedFiles.length > 5 ? ' ...' : ''}`);
  }

  const targetRoutes = options.routes || mapFilesToRoutes(changedFiles || []);
  console.log(`- Target routes mapped: ${targetRoutes.join(', ')}\n`);

  // Step 2: Static Quality Checks
  console.log('[Step 2/5] Running static analysis & lint...');
  const staticChecks = runStaticChecks({
    runUnitTests: options.runUnitTests,
    skipLint: options.skipLint,
  });

  if (!staticChecks.lintPassed) {
    failures.push('ESLint found code style or syntax issues.');
  }
  if (staticChecks.unitTestsRun && !staticChecks.unitTestsPassed) {
    failures.push('Vitest unit tests failed.');
  }

  console.log(`- ESLint: ${staticChecks.lintPassed ? '✅ Passed' : '❌ Issues found'}`);
  if (staticChecks.unitTestsRun) {
    console.log(`- Vitest: ${staticChecks.unitTestsPassed ? '✅ Passed' : '❌ Issues found'}`);
  }
  console.log();

  // Step 3: Run Browser Diagnostics & Dynamic Feature Interactions
  console.log('[Step 3/5] Starting browser diagnostics & feature interaction tests against live BMC...');
  let diagnostics = {
    baseUrl: options.url,
    routesTested: [],
    featureInteractions: [],
    consoleErrors: [],
    vueWarnings: [],
    pageErrors: [],
    networkErrors: [],
  };

  try {
    diagnostics = await runBrowserDiagnostics({
      baseUrl: options.url,
      username: options.username,
      password: options.password,
      routes: targetRoutes,
      changedFiles: changedFiles || [],
      gitDiff: gitDiff || '',
      headless: options.headless,
      screenshotsDir: path.resolve(process.cwd(), 'pr-test-reports/screenshots'),
    });

    const failedRoutes = diagnostics.routesTested.filter((r) => !r.success);
    if (failedRoutes.length > 0) {
      failures.push(`Browser navigation failed for route(s): ${failedRoutes.map((r) => r.route).join(', ')}`);
    }
    if (diagnostics.pageErrors.length > 0) {
      failures.push(`Uncaught JavaScript exception(s) detected during page execution (${diagnostics.pageErrors.length}).`);
    }

    console.log(`- Tested routes: ${diagnostics.routesTested.length}`);
    console.log(`- Feature tests executed: ${diagnostics.featureInteractions.length}`);
    console.log(`- Console errors: ${diagnostics.consoleErrors.length}`);
    console.log(`- Vue warnings: ${diagnostics.vueWarnings.length}`);
    console.log(`- Network errors: ${diagnostics.networkErrors.length}\n`);
  } catch (browserErr) {
    const errorMsg = browserErr.message.includes('ERR_CONNECTION_REFUSED')
      ? `Cannot connect to WebUI server at ${options.url}. Ensure 'npm run serve' is running and VPN is connected.`
      : `Browser testing encountered an error: ${browserErr.message}`;
    failures.push(errorMsg);
    console.error(`- ❌ ${errorMsg}\n`);
  }

  // Step 4: Generate Markdown Report
  console.log('[Step 4/5] Generating Bob diagnostic report...');
  const reportMd = generateMarkdownReport({
    prNumber: options.pr,
    branchName,
    changedFiles,
    staticChecks,
    diagnostics,
  });

  const reportDir = path.resolve(process.cwd(), 'pr-test-reports');
  if (!fs.existsSync(reportDir)) {
    fs.mkdirSync(reportDir, { recursive: true });
  }
  const reportPath = path.join(reportDir, 'latest-report.md');
  fs.writeFileSync(reportPath, reportMd, 'utf8');
  console.log(`- Saved report to: ${reportPath}\n`);

  // Step 5: Post to GitHub PR if requested
  if (options.postComment && options.pr) {
    console.log('[Step 5/5] Posting report to GitHub PR...');
    try {
      await postOrUpdatePRComment({
        prNumber: options.pr,
        commentBody: reportMd,
        token: options.token,
      });
    } catch (ghErr) {
      console.warn(`- Notice: Direct comment post skipped (${ghErr.message}). Report is available in ${reportPath} or can be posted via Bob GitHub MCP.`);
    }
  } else {
    console.log('[Step 5/5] Standalone report generation completed. (Report ready in pr-test-reports/latest-report.md)');
  }

  console.log('\n======================================================');
  if (failures.length > 0) {
    console.error(' ❌ PR Testing Failed with Issues:');
    for (const f of failures) {
      console.error(`    • ${f}`);
    }
    console.error('======================================================\n');
    process.exit(1);
  } else {
    console.log(' 🎉 PR Testing & Evaluation Completed Successfully!');
    console.log('======================================================\n');
  }
}

main().catch((err) => {
  console.error('\nFatal Error in PR Tester:', err);
  process.exit(1);
});
