import { execSync } from 'node:child_process';

/**
 * Extracts GitHub owner and repo from git remote URLs or environment.
 *
 * @returns {{ owner: string, repo: string, apiHost: string }}
 */
export function getRepoInfo() {
  if (process.env.GITHUB_REPOSITORY) {
    const [owner, repo] = process.env.GITHUB_REPOSITORY.split('/');
    return { owner, repo, apiHost: 'https://api.github.com' };
  }

  try {
    const remoteOutput = execSync('git remote -v', { encoding: 'utf8' });
    const lines = remoteOutput.split('\n');

    // First search for public github.com remotes (origin, ds_public, etc.)
    for (const line of lines) {
      const match = line.match(/github\.com[:/]([^/]+)\/([^/\s.]+)/);
      if (match) {
        return {
          owner: match[1],
          repo: match[2].replace(/\.git$/, ''),
          apiHost: 'https://api.github.com',
        };
      }
    }

    // Fallback to enterprise github.ibm.com
    for (const line of lines) {
      const match = line.match(/github\.ibm\.com[:/]([^/]+)\/([^/\s.]+)/);
      if (match) {
        return {
          owner: match[1],
          repo: match[2].replace(/\.git$/, ''),
          apiHost: 'https://github.ibm.com/api/v3',
        };
      }
    }
  } catch (e) {
    // ignore
  }

  return {
    owner: 'ibm-openbmc',
    repo: 'webui-vue',
    apiHost: 'https://api.github.com',
  };
}

/**
 * Fetches PR changes directly using Git (zero auth required, bypasses GitHub REST API rate limits).
 *
 * @param {number|string} prNumber
 * @param {string} [remote='origin']
 * @returns {{ changedFiles: string[], gitDiff: string, branchName: string }}
 */
export function fetchPRChangesViaGit(prNumber, remote = 'origin') {
  const localBranch = `pr-${prNumber}`;
  console.log(
    `[Git] Fetching public PR #${prNumber} from ${remote} via git (zero-auth)...`,
  );

  try {
    execSync(
      `git fetch ${remote} pull/${prNumber}/head:${localBranch} --force`,
      {
        encoding: 'utf8',
        stdio: 'pipe',
      },
    );
  } catch (err) {
    console.warn(
      `[Git Warning] Could not fetch ref pull/${prNumber}/head from ${remote}: ${err.message}`,
    );
  }

  const isIgnored = (f) =>
    !f ||
    f.startsWith('pr-test-reports') ||
    f.startsWith('node_modules') ||
    f.startsWith('.git');

  let changedFiles = [];
  let gitDiff = '';

  try {
    const filesOutput = execSync(
      `git diff --name-only origin/master...${localBranch}`,
      { encoding: 'utf8' },
    ).trim();
    if (filesOutput) {
      changedFiles = filesOutput
        .split('\n')
        .map((f) => f.trim())
        .filter((f) => f && !isIgnored(f));
    }
  } catch (e) {
    try {
      const filesOutput = execSync(
        `git diff --name-only HEAD...${localBranch}`,
        { encoding: 'utf8' },
      ).trim();
      if (filesOutput) {
        changedFiles = filesOutput
          .split('\n')
          .map((f) => f.trim())
          .filter((f) => f && !isIgnored(f));
      }
    } catch (err) {
      // fallback
    }
  }

  try {
    gitDiff = execSync(`git diff -U3 origin/master...${localBranch}`, {
      encoding: 'utf8',
    }).trim();
    if (gitDiff.length > 30000) {
      gitDiff = gitDiff.slice(0, 30000) + '\n... [Diff truncated for size]';
    }
  } catch (e) {
    gitDiff = '';
  }

  return {
    branchName: localBranch,
    changedFiles,
    gitDiff,
  };
}

/**
 * Retrieves the list of changed files and diff for the current workspace / branch / PR.
 *
 * @param {Object} [options]
 * @param {string} [options.baseBranch='origin/master']
 * @returns {{ changedFiles: string[], gitDiff: string, branchName: string }}
 */
export function getLocalGitChanges({ baseBranch = 'HEAD~1' } = {}) {
  let changedFiles = [];
  let gitDiff = '';
  let branchName = '';

  try {
    branchName = execSync('git rev-parse --abbrev-ref HEAD', {
      encoding: 'utf8',
    }).trim();
  } catch (e) {
    branchName = 'unknown';
  }

  const isIgnored = (f) =>
    !f ||
    f.startsWith('pr-test-reports') ||
    f.startsWith('node_modules') ||
    f.startsWith('.git');

  try {
    // Check unstaged and staged files
    const statusOutput = execSync('git status --porcelain', {
      encoding: 'utf8',
    });
    if (statusOutput) {
      changedFiles = statusOutput
        .split('\n')
        .map((line) => {
          const match = line.match(/^..\s+(.*)$/);
          return match ? match[1].trim() : null;
        })
        .filter((f) => f && !isIgnored(f));
    }
  } catch (e) {
    // fallback
  }

  // If no working tree changes, diff against base branch or HEAD~1
  if (changedFiles.length === 0) {
    try {
      const diffFilesOutput = execSync(`git diff --name-only ${baseBranch}`, {
        encoding: 'utf8',
      }).trim();
      if (diffFilesOutput) {
        changedFiles = diffFilesOutput
          .split('\n')
          .map((f) => f.trim())
          .filter((f) => f && !isIgnored(f));
      }
    } catch (e) {
      // If baseBranch failed, try HEAD~1
      try {
        const diffFilesOutput = execSync('git diff --name-only HEAD~1', {
          encoding: 'utf8',
        }).trim();
        if (diffFilesOutput) {
          changedFiles = diffFilesOutput
            .split('\n')
            .map((f) => f.trim())
            .filter((f) => f && !isIgnored(f));
        }
      } catch (err) {
        changedFiles = [];
      }
    }
  }

  // Capture diff snippet (capped to reasonable size for review)
  try {
    gitDiff = execSync('git diff -U3 HEAD~1', { encoding: 'utf8' }).trim();
    if (!gitDiff) {
      gitDiff = execSync('git diff -U3', { encoding: 'utf8' }).trim();
    }
    // Cap diff at 30KB if very large
    if (gitDiff.length > 30000) {
      gitDiff = gitDiff.slice(0, 30000) + '\n... [Diff truncated for size]';
    }
  } catch (e) {
    gitDiff = '';
  }

  return {
    branchName,
    changedFiles,
    gitDiff,
  };
}
