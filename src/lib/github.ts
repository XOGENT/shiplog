import { Octokit } from "@octokit/rest";

export function createOctokit(accessToken: string) {
  return new Octokit({ auth: accessToken });
}

export async function fetchUserRepos(octokit: Octokit) {
  const repos = await octokit.paginate(octokit.repos.listForAuthenticatedUser, {
    sort: "pushed",
    per_page: 100,
    visibility: "all",
  });
  return repos;
}

export async function fetchRepoCommits(
  octokit: Octokit,
  owner: string,
  repo: string,
  author: string,
  since: string
) {
  try {
    const commits = await octokit.paginate(octokit.repos.listCommits, {
      owner,
      repo,
      author,
      since,
      per_page: 100,
    });
    return commits;
  } catch {
    return [];
  }
}

export async function fetchCommitDetail(
  octokit: Octokit,
  owner: string,
  repo: string,
  ref: string
) {
  try {
    const { data } = await octokit.repos.getCommit({ owner, repo, ref });
    return {
      additions: data.stats?.additions ?? 0,
      deletions: data.stats?.deletions ?? 0,
      filesChanged: data.files?.length ?? 0,
    };
  } catch {
    return { additions: 0, deletions: 0, filesChanged: 0 };
  }
}

export async function fetchRepoPullRequests(
  octokit: Octokit,
  owner: string,
  repo: string,
  since: string
) {
  try {
    const prs = await octokit.paginate(octokit.pulls.list, {
      owner,
      repo,
      state: "all",
      sort: "updated",
      direction: "desc",
      per_page: 100,
    });
    return prs.filter(
      (pr) => new Date(pr.updated_at) >= new Date(since)
    );
  } catch {
    return [];
  }
}

export async function fetchPRReviews(
  octokit: Octokit,
  owner: string,
  repo: string,
  pullNumber: number
) {
  try {
    const reviews = await octokit.paginate(octokit.pulls.listReviews, {
      owner,
      repo,
      pull_number: pullNumber,
      per_page: 100,
    });
    return reviews;
  } catch {
    return [];
  }
}

export async function fetchRepoIssues(
  octokit: Octokit,
  owner: string,
  repo: string,
  since: string
) {
  try {
    const issues = await octokit.paginate(octokit.issues.listForRepo, {
      owner,
      repo,
      state: "all",
      since,
      per_page: 100,
    });
    // Filter out pull requests (GitHub API includes them in issues)
    return issues.filter((issue) => !issue.pull_request);
  } catch {
    return [];
  }
}
