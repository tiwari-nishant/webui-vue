import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { runFeatureInteractions } from './feature-interactor.mjs';

/**
 * Helper to wait for the WebUI loading progress bar and network requests to finish.
 *
 * @param {import('playwright').Page} page
 * @param {number} [timeout=30000]
 */
async function waitForLoadingBarToFinish(page, timeout = 30000) {
  // Give 500ms for Vue query and eventBus 'loader-start' to activate the progress bar
  await page.waitForTimeout(500);

  const loadingBarLocator = page.locator('.progress, .progress-bar, [aria-label="Loading Progress"]');

  try {
    // If loading bar is present, wait until it is hidden or removed from the DOM
    if ((await loadingBarLocator.count()) > 0 && (await loadingBarLocator.first().isVisible())) {
      console.log('[Browser] Waiting for loading progress bar to complete...');
      await loadingBarLocator.first().waitFor({ state: 'hidden', timeout });
      console.log('[Browser] Loading bar finished.');
    }
  } catch (err) {
    console.warn(`[Browser Warning] Timed out waiting for loading bar to disappear: ${err.message}`);
  }

  // Stabilization buffer for page content
  await page.waitForTimeout(1000);
}

/**
 * Runs automated browser diagnostics across targeted routes against a running webui-vue instance.
 *
 * @param {Object} options
 * @param {string} options.baseUrl - WebUI base URL (default: 'https://localhost:8000')
 * @param {string} options.username - BMC login username
 * @param {string} options.password - BMC login password
 * @param {string[]} options.routes - List of routes to test (e.g. ['/overview', '/hardware-status/sensors'])
 * @param {string[]} [options.changedFiles=[]] - List of modified files from PR/git diff
 * @param {string} [options.gitDiff=''] - Full git diff for contextual element extraction
 * @param {boolean} [options.headless=false] - Run browser in headless mode (default: false - visible browser window)
 * @param {string} [options.screenshotsDir] - Directory to store route screenshots
 * @returns {Promise<Object>} Diagnostic results
 */
export async function runBrowserDiagnostics({
  baseUrl = 'https://localhost:8000',
  username,
  password,
  routes = ['/overview'],
  changedFiles = [],
  gitDiff = '',
  headless = false,
  screenshotsDir = './pr-test-reports/screenshots',
}) {
  const diagnostics = {
    testedAt: new Date().toISOString(),
    baseUrl,
    routesTested: [],
    featureInteractions: [],
    consoleErrors: [],
    vueWarnings: [],
    pageErrors: [],
    networkErrors: [],
    authSuccess: false,
  };

  if (screenshotsDir && !fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir, { recursive: true });
  }

  let browser;
  try {
    browser = await chromium.launch({
      headless,
      args: ['--ignore-certificate-errors', '--no-sandbox'],
    });

    const context = await browser.newContext({
      ignoreHTTPSErrors: true,
      viewport: { width: 1440, height: 900 },
    });

    const page = await context.newPage();

    let currentRoute = '/login';

    // Set up listeners for runtime diagnostics
    page.on('console', (msg) => {
      const type = msg.type();
      const text = msg.text();

      if (type === 'error') {
        diagnostics.consoleErrors.push({
          route: currentRoute,
          text,
          location: msg.location(),
        });
      } else if (type === 'warning' && (text.includes('[Vue warn]') || text.includes('Vue Query'))) {
        diagnostics.vueWarnings.push({
          route: currentRoute,
          text,
        });
      }
    });

    page.on('pageerror', (err) => {
      diagnostics.pageErrors.push({
        route: currentRoute,
        message: err.message,
        stack: err.stack,
      });
    });

    page.on('response', (response) => {
      const url = response.url();
      const status = response.status();
      if (status >= 400 && url.includes('/api/')) {
        diagnostics.networkErrors.push({
          route: currentRoute,
          url,
          status,
          statusText: response.statusText(),
        });
      }
    });

    // Step 1: Open Login Page
    console.log(`[Browser] Navigating to ${baseUrl}/#/login...`);
    await page.goto(`${baseUrl}/#/login`, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(1000);

    // Step 2: Authenticate if login form is present
    const usernameInput = page.locator('#username, [data-test-id="login-input-username"]');
    const passwordInput = page.locator('#password, [data-test-id="login-input-password"]');
    const submitBtn = page.locator('button[type="submit"], [data-test-id="login-button-submit"]');

    const hasLoginForm = (await usernameInput.count()) > 0 && (await passwordInput.count()) > 0;

    if (hasLoginForm) {
      if (!username || !password) {
        throw new Error(
          'BMC authentication required. Please provide valid BMC_USERNAME and BMC_PASSWORD in .env.local or via CLI flags (--username / --password).'
        );
      }

      console.log(`[Browser] Authenticating as '${username}'...`);
      await usernameInput.fill(username);
      await passwordInput.fill(password);
      await submitBtn.click();

      // Check for successful redirection or authentication error
      try {
        await Promise.race([
          page.waitForURL((url) => !url.href.includes('/#/login'), { timeout: 15000 }),
          page.waitForSelector('#login-error-alert, #unauth-login-error-alert, .alert-danger:visible', { timeout: 15000 }),
        ]);
      } catch (waitErr) {
        // timeout waiting
      }

      const currentUrl = page.url();
      const errorAlert = page.locator('#login-error-alert, #unauth-login-error-alert, .alert-danger:visible');
      const isErrorVisible = (await errorAlert.count()) > 0 && (await errorAlert.first().isVisible());

      if (isErrorVisible || currentUrl.includes('/#/login')) {
        let alertText = 'Invalid username or password.';
        if (isErrorVisible) {
          try {
            alertText = (await errorAlert.first().innerText()).trim() || alertText;
          } catch (e) {
            // ignore
          }
        }
        throw new Error(`Authentication failed for user '${username}': ${alertText}`);
      }

      diagnostics.authSuccess = true;
      console.log('[Browser] Login successful.\n');
      await waitForLoadingBarToFinish(page);
    }

    // Step 3: Test each targeted route
    for (const route of routes) {
      currentRoute = route;
      const targetUrl = `${baseUrl}/#${route}`;
      console.log(`[Browser] Navigating to route: ${route} (${targetUrl})...`);

      const routeResult = {
        route,
        url: targetUrl,
        success: true,
        pageTitle: '',
        screenshot: null,
        interactions: [],
      };

      try {
        await page.goto(targetUrl, { waitUntil: 'domcontentloaded', timeout: 25000 });

        // Wait for the loading progress bar to complete and disappear
        await waitForLoadingBarToFinish(page);

        // Verify we weren't redirected back to login due to auth session loss
        if (page.url().includes('/#/login')) {
          throw new Error('Session expired or redirected back to login page.');
        }

        routeResult.pageTitle = await page.title();

        // Run behavioral and feature interaction tests (Pagination, Dropdowns, Modals, Forms, Buttons, etc.)
        const featureResults = await runFeatureInteractions(page, route, { gitDiff, changedFiles });
        if (featureResults && featureResults.length > 0) {
          routeResult.interactions = featureResults;
          diagnostics.featureInteractions.push(...featureResults);
        }

        // Save screenshot of the rendered route
        if (screenshotsDir) {
          const sanitizedName = route.replace(/[^a-z0-9]/gi, '_').replace(/^_+|_+$/g, '') || 'root';
          const screenshotPath = path.join(screenshotsDir, `${sanitizedName}.png`);
          await page.screenshot({ path: screenshotPath, fullPage: false });
          routeResult.screenshot = screenshotPath;
        }
      } catch (navErr) {
        routeResult.success = false;
        routeResult.error = navErr.message;
        console.error(`[Browser] ❌ Error visiting route ${route}:`, navErr.message);
      }

      diagnostics.routesTested.push(routeResult);
    }
  } finally {
    if (browser) {
      await browser.close();
    }
  }

  return diagnostics;
}
