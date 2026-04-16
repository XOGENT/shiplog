"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatsCard } from "@/components/stats-card";
import { ActivityHeatmap } from "@/components/activity-heatmap";
import { ActivityChart } from "@/components/activity-chart";
import { RepoBreakdown } from "@/components/repo-breakdown";
import { TimeRangePicker } from "@/components/time-range-picker";
import { Button } from "@/components/ui/button";
import {
  GitCommitHorizontal,
  GitPullRequest,
  Eye,
  CircleDot,
  RefreshCw,
  TrendingUp,
  Code2,
  Flame,
} from "lucide-react";

// Demo data for visual showcase
const demoTimeline = Array.from({ length: 90 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - (89 - i));
  const isWeekend = d.getDay() === 0 || d.getDay() === 6;
  return {
    date: d.toISOString().split("T")[0],
    commits: isWeekend
      ? Math.floor(Math.random() * 3)
      : Math.floor(Math.random() * 12),
    prs: isWeekend ? 0 : Math.floor(Math.random() * 3),
    reviews: isWeekend ? 0 : Math.floor(Math.random() * 4),
    additions: Math.floor(Math.random() * 500),
    deletions: Math.floor(Math.random() * 200),
  };
});

const demoRepos = [
  {
    id: "1",
    fullName: "org/web-app",
    name: "web-app",
    language: "TypeScript",
    commits: 47,
    pullRequests: 12,
    issues: 5,
  },
  {
    id: "2",
    fullName: "org/api-server",
    name: "api-server",
    language: "Go",
    commits: 32,
    pullRequests: 8,
    issues: 3,
  },
  {
    id: "3",
    fullName: "org/mobile-app",
    name: "mobile-app",
    language: "Swift",
    commits: 21,
    pullRequests: 6,
    issues: 2,
  },
  {
    id: "4",
    fullName: "org/infra",
    name: "infra",
    language: "Python",
    commits: 14,
    pullRequests: 4,
    issues: 7,
  },
];

type TimeRange = "day" | "week" | "month" | "quarter" | "year";

export default function DashboardPage() {
  const [range, setRange] = useState<TimeRange>("week");
  const [syncing, setSyncing] = useState(false);

  const handleSync = async () => {
    setSyncing(true);
    try {
      await fetch("/api/github/sync", { method: "POST" });
    } finally {
      setTimeout(() => setSyncing(false), 1500);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Your GitHub activity at a glance
          </p>
        </div>
        <div className="flex items-center gap-3">
          <TimeRangePicker value={range} onChange={setRange} />
          <Button
            variant="outline"
            size="sm"
            onClick={handleSync}
            disabled={syncing}
            className="gap-2"
          >
            <RefreshCw
              className={`h-4 w-4 ${syncing ? "animate-spin" : ""}`}
            />
            Sync
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Commits"
          value={142}
          subtitle={`+${Math.floor(Math.random() * 500)} / -${Math.floor(Math.random() * 200)} lines`}
          icon={GitCommitHorizontal}
          trend={{ value: 12, label: "vs last week" }}
          color="purple"
        />
        <StatsCard
          title="Pull Requests"
          value={23}
          subtitle="18 merged, 5 open"
          icon={GitPullRequest}
          trend={{ value: 8, label: "vs last week" }}
          color="green"
        />
        <StatsCard
          title="Reviews"
          value={31}
          icon={Eye}
          trend={{ value: -3, label: "vs last week" }}
          color="orange"
        />
        <StatsCard
          title="Issues"
          value={15}
          subtitle="9 closed, 6 open"
          icon={CircleDot}
          trend={{ value: 20, label: "vs last week" }}
          color="pink"
        />
      </div>

      {/* Streak & Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-border/50">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="rounded-xl bg-orange-500/10 p-3">
              <Flame className="h-6 w-6 text-orange-500" />
            </div>
            <div>
              <p className="text-2xl font-bold tabular-nums">14 days</p>
              <p className="text-xs text-muted-foreground">Current streak</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="rounded-xl bg-blue-500/10 p-3">
              <Code2 className="h-6 w-6 text-blue-500" />
            </div>
            <div>
              <p className="text-2xl font-bold tabular-nums">12,847</p>
              <p className="text-xs text-muted-foreground">Lines this month</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="rounded-xl bg-emerald-500/10 p-3">
              <TrendingUp className="h-6 w-6 text-emerald-500" />
            </div>
            <div>
              <p className="text-2xl font-bold tabular-nums">2.4h</p>
              <p className="text-xs text-muted-foreground">Avg PR merge time</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Activity Chart */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base">Activity Over Time</CardTitle>
        </CardHeader>
        <CardContent>
          <ActivityChart data={demoTimeline} />
          <div className="flex items-center justify-center gap-6 mt-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.55_0.25_265)]" />
              Commits
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.65_0.2_155)]" />
              Pull Requests
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.7_0.18_50)]" />
              Reviews
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Heatmap & Repos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-base">Contribution Heatmap</CardTitle>
          </CardHeader>
          <CardContent>
            <ActivityHeatmap data={demoTimeline} />
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-base">Top Repositories</CardTitle>
          </CardHeader>
          <CardContent>
            <RepoBreakdown repos={demoRepos} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
