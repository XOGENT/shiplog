import { prisma } from "./db";
import type { Membership, User } from "../generated/prisma/client";
import { startOfDay, startOfWeek, startOfMonth, subDays } from "date-fns";

export type TimeRange = "day" | "week" | "month" | "quarter" | "year" | "all";

function getStartDate(range: TimeRange): Date {
  const now = new Date();
  switch (range) {
    case "day":
      return startOfDay(now);
    case "week":
      return startOfWeek(now, { weekStartsOn: 1 });
    case "month":
      return startOfMonth(now);
    case "quarter":
      return subDays(now, 90);
    case "year":
      return subDays(now, 365);
    case "all":
      return new Date(0);
  }
}

export async function getUserStats(userId: string, range: TimeRange) {
  const since = getStartDate(range);

  const [commits, pullRequests, reviews, issues] = await Promise.all([
    prisma.commit.aggregate({
      where: { authorUserId: userId, committedAt: { gte: since } },
      _count: true,
      _sum: { additions: true, deletions: true, filesChanged: true },
    }),
    prisma.pullRequest.findMany({
      where: { authorUserId: userId, createdAt: { gte: since } },
      select: { state: true, mergedAt: true, createdAt: true },
    }),
    prisma.review.aggregate({
      where: { reviewerUserId: userId, submittedAt: { gte: since } },
      _count: true,
    }),
    prisma.issue.findMany({
      where: { authorUserId: userId, createdAt: { gte: since } },
      select: { state: true },
    }),
  ]);

  const prsMerged = pullRequests.filter(
    (pr: { mergedAt: Date | null }) => pr.mergedAt
  ).length;
  const prsOpen = pullRequests.filter(
    (pr: { state: string }) => pr.state === "open"
  ).length;

  return {
    range,
    since: since.toISOString(),
    commits: {
      count: commits._count,
      additions: commits._sum.additions ?? 0,
      deletions: commits._sum.deletions ?? 0,
      filesChanged: commits._sum.filesChanged ?? 0,
    },
    pullRequests: {
      total: pullRequests.length,
      merged: prsMerged,
      open: prsOpen,
      closed: pullRequests.length - prsMerged - prsOpen,
    },
    reviews: {
      count: reviews._count,
    },
    issues: {
      total: issues.length,
      open: issues.filter((i: { state: string }) => i.state === "open").length,
      closed: issues.filter((i: { state: string }) => i.state === "closed")
        .length,
    },
  };
}

export async function getUserRepoBreakdown(userId: string, range: TimeRange) {
  const since = getStartDate(range);

  const repos = await prisma.repository.findMany({
    where: { ownerUserId: userId },
    select: {
      id: true,
      fullName: true,
      name: true,
      language: true,
      _count: {
        select: {
          commits: {
            where: { authorUserId: userId, committedAt: { gte: since } },
          },
          pullRequests: {
            where: { authorUserId: userId, createdAt: { gte: since } },
          },
          issues: {
            where: { authorUserId: userId, createdAt: { gte: since } },
          },
        },
      },
    },
    orderBy: { commits: { _count: "desc" } },
  });

  type RepoRow = (typeof repos)[number];

  return repos
    .filter(
      (r: RepoRow) =>
        r._count.commits > 0 ||
        r._count.pullRequests > 0 ||
        r._count.issues > 0
    )
    .map((r: RepoRow) => ({
      id: r.id,
      fullName: r.fullName,
      name: r.name,
      language: r.language,
      commits: r._count.commits,
      pullRequests: r._count.pullRequests,
      issues: r._count.issues,
    }));
}

export async function getUserTimeline(userId: string, days: number = 90) {
  const since = subDays(new Date(), days);

  const commits = await prisma.commit.findMany({
    where: { authorUserId: userId, committedAt: { gte: since } },
    select: { committedAt: true, additions: true, deletions: true },
    orderBy: { committedAt: "asc" },
  });

  const prs = await prisma.pullRequest.findMany({
    where: { authorUserId: userId, createdAt: { gte: since } },
    select: { createdAt: true },
    orderBy: { createdAt: "asc" },
  });

  const reviews = await prisma.review.findMany({
    where: { reviewerUserId: userId, submittedAt: { gte: since } },
    select: { submittedAt: true },
    orderBy: { submittedAt: "asc" },
  });

  // Group by day
  const dayMap = new Map<
    string,
    {
      commits: number;
      prs: number;
      reviews: number;
      additions: number;
      deletions: number;
    }
  >();

  for (let i = 0; i <= days; i++) {
    const d = subDays(new Date(), days - i);
    const key = d.toISOString().split("T")[0];
    dayMap.set(key, {
      commits: 0,
      prs: 0,
      reviews: 0,
      additions: 0,
      deletions: 0,
    });
  }

  for (const c of commits) {
    const key = c.committedAt.toISOString().split("T")[0];
    const entry = dayMap.get(key);
    if (entry) {
      entry.commits++;
      entry.additions += c.additions;
      entry.deletions += c.deletions;
    }
  }

  for (const pr of prs) {
    const key = pr.createdAt.toISOString().split("T")[0];
    const entry = dayMap.get(key);
    if (entry) entry.prs++;
  }

  for (const r of reviews) {
    const key = r.submittedAt.toISOString().split("T")[0];
    const entry = dayMap.get(key);
    if (entry) entry.reviews++;
  }

  return Array.from(dayMap.entries()).map(([date, data]) => ({
    date,
    ...data,
  }));
}

interface MemberStats {
  userId: string;
  username: string;
  displayName: string | null;
  avatarUrl: string | null;
  role: string;
  stats: Awaited<ReturnType<typeof getUserStats>>;
}

export async function getOrgStats(orgId: string, range: TimeRange) {
  const org = await prisma.organization.findUnique({
    where: { id: orgId },
    include: {
      memberships: { include: { user: true } },
    },
  });

  if (!org) throw new Error("Organization not found");

  const memberStats: MemberStats[] = await Promise.all(
    org.memberships.map(async (m: Membership & { user: User }) => ({
      userId: m.userId,
      username: m.user.username,
      displayName: m.user.displayName,
      avatarUrl: m.user.avatarUrl,
      role: m.role,
      stats: await getUserStats(m.userId, range),
    }))
  );

  return {
    org: {
      id: org.id,
      name: org.name,
      slug: org.slug,
      memberCount: org.memberships.length,
    },
    members: memberStats,
    totals: {
      commits: memberStats.reduce(
        (sum: number, m: MemberStats) => sum + m.stats.commits.count,
        0
      ),
      pullRequests: memberStats.reduce(
        (sum: number, m: MemberStats) => sum + m.stats.pullRequests.total,
        0
      ),
      reviews: memberStats.reduce(
        (sum: number, m: MemberStats) => sum + m.stats.reviews.count,
        0
      ),
      issues: memberStats.reduce(
        (sum: number, m: MemberStats) => sum + m.stats.issues.total,
        0
      ),
    },
  };
}
