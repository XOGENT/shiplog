"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { GitCommitHorizontal, GitPullRequest, CircleDot } from "lucide-react";

interface RepoData {
  id: string;
  fullName: string;
  name: string;
  language: string | null;
  commits: number;
  pullRequests: number;
  issues: number;
}

interface RepoBreakdownProps {
  repos: RepoData[];
  className?: string;
}

const languageColors: Record<string, string> = {
  TypeScript: "bg-blue-500",
  JavaScript: "bg-yellow-400",
  Python: "bg-green-500",
  Rust: "bg-orange-600",
  Go: "bg-cyan-500",
  Java: "bg-red-500",
  Ruby: "bg-red-600",
  "C++": "bg-pink-600",
  C: "bg-gray-500",
  Swift: "bg-orange-500",
  Kotlin: "bg-purple-500",
};

export function RepoBreakdown({ repos, className }: RepoBreakdownProps) {
  const maxActivity = Math.max(
    ...repos.map((r) => r.commits + r.pullRequests + r.issues),
    1
  );

  return (
    <div className={cn("space-y-3", className)}>
      {repos.map((repo) => {
        const total = repo.commits + repo.pullRequests + repo.issues;
        const percentage = (total / maxActivity) * 100;

        return (
          <div
            key={repo.id}
            className="group rounded-lg border border-border/50 p-4 transition-all duration-200 hover:border-primary/30 hover:shadow-md"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm">{repo.name}</span>
                {repo.language && (
                  <Badge variant="secondary" className="text-[10px] gap-1 px-1.5 py-0">
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full",
                        languageColors[repo.language] ?? "bg-gray-400"
                      )}
                    />
                    {repo.language}
                  </Badge>
                )}
              </div>
              <span className="text-xs text-muted-foreground tabular-nums">
                {total} total
              </span>
            </div>

            {/* Activity bar */}
            <div className="h-2 w-full rounded-full bg-muted/50 overflow-hidden mb-3">
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
                style={{ width: `${percentage}%` }}
              />
            </div>

            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <GitCommitHorizontal className="h-3 w-3" />
                {repo.commits}
              </span>
              <span className="flex items-center gap-1">
                <GitPullRequest className="h-3 w-3" />
                {repo.pullRequests}
              </span>
              <span className="flex items-center gap-1">
                <CircleDot className="h-3 w-3" />
                {repo.issues}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
