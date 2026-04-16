"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { StatsCard } from "@/components/stats-card";
import { TimeRangePicker } from "@/components/time-range-picker";
import {
  GitCommitHorizontal,
  GitPullRequest,
  Eye,
  CircleDot,
  Users,
  Trophy,
  Crown,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Demo data
const demoMembers = [
  {
    username: "dylan",
    displayName: "Dylan",
    avatarUrl: null,
    role: "ADMIN",
    commits: 142,
    prs: 23,
    reviews: 31,
    issues: 15,
  },
  {
    username: "sarah",
    displayName: "Sarah Chen",
    avatarUrl: null,
    role: "MEMBER",
    commits: 98,
    prs: 19,
    reviews: 45,
    issues: 8,
  },
  {
    username: "marcus",
    displayName: "Marcus Johnson",
    avatarUrl: null,
    role: "MEMBER",
    commits: 76,
    prs: 14,
    reviews: 22,
    issues: 11,
  },
  {
    username: "alex",
    displayName: "Alex Rivera",
    avatarUrl: null,
    role: "MEMBER",
    commits: 54,
    prs: 9,
    reviews: 18,
    issues: 4,
  },
];

const rankColors = [
  "from-yellow-400 to-amber-500",
  "from-gray-300 to-gray-400",
  "from-orange-400 to-orange-600",
];

type TimeRange = "day" | "week" | "month" | "quarter" | "year";

export default function OrgDashboardPage() {
  const [range, setRange] = useState<TimeRange>("week");

  const totalCommits = demoMembers.reduce((s, m) => s + m.commits, 0);
  const totalPRs = demoMembers.reduce((s, m) => s + m.prs, 0);
  const totalReviews = demoMembers.reduce((s, m) => s + m.reviews, 0);
  const totalIssues = demoMembers.reduce((s, m) => s + m.issues, 0);

  const sorted = [...demoMembers].sort(
    (a, b) =>
      b.commits + b.prs + b.reviews - (a.commits + a.prs + a.reviews)
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="rounded-xl bg-primary/10 p-3">
            <Users className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">XOGENT</h1>
            <p className="text-sm text-muted-foreground">
              {demoMembers.length} members
            </p>
          </div>
        </div>
        <TimeRangePicker value={range} onChange={setRange} />
      </div>

      {/* Team Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Team Commits"
          value={totalCommits}
          icon={GitCommitHorizontal}
          color="purple"
        />
        <StatsCard
          title="Team PRs"
          value={totalPRs}
          icon={GitPullRequest}
          color="green"
        />
        <StatsCard
          title="Team Reviews"
          value={totalReviews}
          icon={Eye}
          color="orange"
        />
        <StatsCard
          title="Team Issues"
          value={totalIssues}
          icon={CircleDot}
          color="pink"
        />
      </div>

      {/* Leaderboard */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Trophy className="h-5 w-5 text-yellow-500" />
            Leaderboard
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {sorted.map((member, idx) => {
            const total = member.commits + member.prs + member.reviews;
            const maxTotal =
              sorted[0].commits + sorted[0].prs + sorted[0].reviews;
            const pct = (total / maxTotal) * 100;

            return (
              <div
                key={member.username}
                className="group flex items-center gap-4 rounded-lg border border-border/50 p-4 transition-all hover:border-primary/30 hover:shadow-md"
              >
                {/* Rank */}
                <div className="flex-shrink-0 w-8 text-center">
                  {idx < 3 ? (
                    <div
                      className={cn(
                        "inline-flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br text-xs font-bold text-white shadow-sm",
                        rankColors[idx]
                      )}
                    >
                      {idx + 1}
                    </div>
                  ) : (
                    <span className="text-sm font-medium text-muted-foreground">
                      {idx + 1}
                    </span>
                  )}
                </div>

                {/* Avatar & Name */}
                <Avatar className="h-9 w-9">
                  <AvatarImage src={member.avatarUrl ?? undefined} />
                  <AvatarFallback className="text-xs">
                    {member.displayName[0]}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold truncate">
                      {member.displayName}
                    </span>
                    {member.role === "ADMIN" && (
                      <Crown className="h-3.5 w-3.5 text-yellow-500" />
                    )}
                    <span className="text-xs text-muted-foreground">
                      @{member.username}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full rounded-full bg-muted/50 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-700"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                {/* Stats */}
                <div className="hidden sm:flex items-center gap-4 text-xs text-muted-foreground flex-shrink-0">
                  <span className="flex items-center gap-1 tabular-nums">
                    <GitCommitHorizontal className="h-3.5 w-3.5" />
                    {member.commits}
                  </span>
                  <span className="flex items-center gap-1 tabular-nums">
                    <GitPullRequest className="h-3.5 w-3.5" />
                    {member.prs}
                  </span>
                  <span className="flex items-center gap-1 tabular-nums">
                    <Eye className="h-3.5 w-3.5" />
                    {member.reviews}
                  </span>
                </div>

                <Badge
                  variant="secondary"
                  className="text-xs tabular-nums flex-shrink-0"
                >
                  {total}
                </Badge>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
