import { execSync } from 'node:child_process';

/**
 * Runs static checks (lint and optional unit tests).
 *
 * @param {Object} [options]
 * @param {boolean} [options.runUnitTests=false]
 * @param {boolean} [options.skipLint=false]
 * @returns {{ unitTestsPassed: boolean, unitTestsRun: boolean, unitTestOutput: string, lintPassed: boolean, lintOutput: string }}
 */
export function runStaticChecks({
  runUnitTests = false,
  skipLint = false,
} = {}) {
  let unitTestsPassed = true;
  let unitTestsRun = false;
  let unitTestOutput = '';
  let lintPassed = true;
  let lintOutput = '';

  if (!skipLint) {
    console.log('[Checks] Running ESLint...');
    try {
      lintOutput = execSync('npm run lint', {
        encoding: 'utf8',
        stdio: 'pipe',
      });
      lintPassed = true;
    } catch (err) {
      lintOutput = (err.stdout || '') + '\n' + (err.stderr || '');
      // If error output indicates actual problems
      if (lintOutput.includes('error') && !lintOutput.includes('0 error')) {
        lintPassed = false;
      }
    }
  }

  if (runUnitTests) {
    unitTestsRun = true;
    console.log('[Checks] Running Vitest Unit Tests...');
    try {
      unitTestOutput = execSync('npm run test:unit', {
        encoding: 'utf8',
        stdio: 'pipe',
      });
      unitTestsPassed = true;
    } catch (err) {
      unitTestOutput = (err.stdout || '') + '\n' + (err.stderr || '');
      unitTestsPassed = false;
    }
  }

  return {
    lintPassed,
    lintOutput: lintOutput.trim(),
    unitTestsRun,
    unitTestsPassed,
    unitTestOutput: unitTestOutput.trim(),
  };
}
