import { prisma } from "./db";
import {
  createOctokit,
  fetchUserRepos,
  fetchRepoCommits,
  fetchCommitDetail,
  fetchRepoPullRequests,
  fetchPRReviews,
  fetchRepoIssues,
} from "./github";

export async function syncUserData(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new Error("User not found");

  const syncLog = await prisma.syncLog.create({
    data: { userId, status: "IN_PROGRESS" },
  });

  try {
    const octokit = createOctokit(user.accessToken);
    const since = new Date();
    since.setDate(since.getDate() - 90);
    const sinceStr = since.toISOString();

    // Fetch and upsert repos
    const repos = await fetchUserRepos(octokit);
    for (const repo of repos) {
      await prisma.repository.upsert({
        where: { githubId: repo.id },
        create: {
          githubId: repo.id,
          fullName: repo.full_name,
          name: repo.name,
          description: repo.description,
          language: repo.language,
          isPrivate: repo.private,
          ownerUserId: userId,
        },
        update: {
          fullName: repo.full_name,
          name: repo.name,
          description: repo.description,
          language: repo.language,
          isPrivate: repo.private,
        },
      });
    }

    // Sync data for each repo
    const dbRepos = await prisma.repository.findMany({
      where: { ownerUserId: userId },
    });

    for (const dbRepo of dbRepos) {
      const [owner, repoName] = dbRepo.fullName.split("/");

      // Sync commits
      const commits = await fetchRepoCommits(
        octokit,
        owner,
        repoName,
        user.username,
        sinceStr
      );
      for (const commit of commits) {
        const detail = await fetchCommitDetail(
          octokit,
          owner,
          repoName,
          commit.sha
        );
        await prisma.commit.upsert({
          where: {
            sha_repoId: { sha: commit.sha, repoId: dbRepo.id },
          },
          create: {
            sha: commit.sha,
            message: commit.commit.message.slice(0, 500),
            additions: detail.additions,
            deletions: detail.deletions,
            filesChanged: detail.filesChanged,
            committedAt: new Date(
              commit.commit.author?.date ?? commit.commit.committer?.date ?? new Date()
            ),
            repoId: dbRepo.id,
            authorUserId: userId,
          },
          update: {
            additions: detail.additions,
            deletions: detail.deletions,
            filesChanged: detail.filesChanged,
          },
        });
      }

      // Sync pull requests
      const prs = await fetchRepoPullRequests(
        octokit,
        owner,
        repoName,
        sinceStr
      );
      for (const pr of prs) {
        if (pr.user?.login !== user.username) continue;

        const dbPR = await prisma.pullRequest.upsert({
          where: {
            githubId_repoId: { githubId: pr.id, repoId: dbRepo.id },
          },
          create: {
            githubId: pr.id,
            number: pr.number,
            title: pr.title,
            state: pr.state,
            additions: (pr as Record<string, unknown>).additions as number ?? 0,
            deletions: (pr as Record<string, unknown>).deletions as number ?? 0,
            filesChanged: (pr as Record<string, unknown>).changed_files as number ?? 0,
            createdAt: new Date(pr.created_at),
            mergedAt: pr.merged_at ? new Date(pr.merged_at) : null,
            closedAt: pr.closed_at ? new Date(pr.closed_at) : null,
            repoId: dbRepo.id,
            authorUserId: userId,
          },
          update: {
            title: pr.title,
            state: pr.state,
            mergedAt: pr.merged_at ? new Date(pr.merged_at) : null,
            closedAt: pr.closed_at ? new Date(pr.closed_at) : null,
          },
        });

        // Sync reviews for this PR
        const reviews = await fetchPRReviews(
          octokit,
          owner,
          repoName,
          pr.number
        );
        for (const review of reviews) {
          if (review.user?.login !== user.username) continue;
          await prisma.review.upsert({
            where: { githubId: review.id },
            create: {
              githubId: review.id,
              state: review.state,
              body: review.body?.slice(0, 1000),
              submittedAt: new Date(review.submitted_at ?? new Date()),
              prId: dbPR.id,
              reviewerUserId: userId,
            },
            update: {
              state: review.state,
              body: review.body?.slice(0, 1000),
            },
          });
        }
      }

      // Sync issues
      const issues = await fetchRepoIssues(
        octokit,
        owner,
        repoName,
        sinceStr
      );
      for (const issue of issues) {
        if (issue.user?.login !== user.username) continue;
        await prisma.issue.upsert({
          where: {
            githubId_repoId: { githubId: issue.id, repoId: dbRepo.id },
          },
          create: {
            githubId: issue.id,
            number: issue.number,
            title: issue.title,
            state: issue.state,
            createdAt: new Date(issue.created_at),
            closedAt: issue.closed_at ? new Date(issue.closed_at) : null,
            repoId: dbRepo.id,
            authorUserId: userId,
          },
          update: {
            title: issue.title,
            state: issue.state,
            closedAt: issue.closed_at ? new Date(issue.closed_at) : null,
          },
        });
      }
    }

    await prisma.syncLog.update({
      where: { id: syncLog.id },
      data: { status: "COMPLETED", finishedAt: new Date() },
    });

    return { success: true, syncLogId: syncLog.id };
  } catch (error) {
    await prisma.syncLog.update({
      where: { id: syncLog.id },
      data: {
        status: "FAILED",
        finishedAt: new Date(),
        error: error instanceof Error ? error.message : "Unknown error",
      },
    });
    throw error;
  }
}
