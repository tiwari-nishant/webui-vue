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
    // Match git@github.com:owner/repo.git or https://github.com/owner/repo.git
    // Also supports github.ibm.com
    const lines = remoteOutput.split('\n');
    for (const line of lines) {
      const match = line.match(
        /(?:github\.com|github\.ibm\.com)[:/]([^/]+)\/([^/\s.]+)/,
      );
      if (match) {
        const isIbm = line.includes('github.ibm.com');
        return {
          owner: match[1],
          repo: match[2].replace(/\.git$/, ''),
          apiHost: isIbm
            ? 'https://github.ibm.com/api/v3'
            : 'https://api.github.com',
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
 * Posts or updates a comment on a GitHub PR / issue.
 *
 * @param {Object} options
 * @param {number|string} options.prNumber
 * @param {string} options.commentBody
 * @param {string} [options.token]
 * @returns {Promise<Object>} API response
 */
export async function postOrUpdatePRComment({ prNumber, commentBody, token }) {
  const ghToken = token || process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (!ghToken) {
    throw new Error(
      'No GitHub token found. Set GITHUB_TOKEN or GH_TOKEN in .env.local or environment.',
    );
  }

  const { owner, repo, apiHost } = getRepoInfo();
  const url = `${apiHost}/repos/${owner}/${repo}/issues/${prNumber}/comments`;

  console.log(
    `[GitHub] Posting review comment to ${owner}/${repo}#${prNumber}...`,
  );

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${ghToken}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
      'User-Agent': 'webui-vue-pr-tester',
    },
    body: JSON.stringify({ body: commentBody }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(
      `Failed to post GitHub comment (${response.status} ${response.statusText}): ${errText}`,
    );
  }

  const result = await response.json();
  console.log(
    `[GitHub] Successfully posted comment: ${result.html_url || result.url}`,
  );
  return result;
}
