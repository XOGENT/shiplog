"use client";

import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface DayData {
  date: string;
  commits: number;
  prs: number;
  reviews: number;
}

interface ActivityHeatmapProps {
  data: DayData[];
  className?: string;
}

function getIntensity(total: number): number {
  if (total === 0) return 0;
  if (total <= 2) return 1;
  if (total <= 5) return 2;
  if (total <= 10) return 3;
  return 4;
}

const intensityClasses = [
  "bg-muted/50 dark:bg-muted/30",
  "bg-purple-200 dark:bg-purple-900/60",
  "bg-purple-400 dark:bg-purple-700/80",
  "bg-purple-500 dark:bg-purple-500",
  "bg-purple-600 dark:bg-purple-400",
];

export function ActivityHeatmap({ data, className }: ActivityHeatmapProps) {
  // Group data into weeks (7 days per column)
  const weeks: DayData[][] = [];
  for (let i = 0; i < data.length; i += 7) {
    weeks.push(data.slice(i, i + 7));
  }

  const dayLabels = ["Mon", "", "Wed", "", "Fri", "", ""];

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex items-end gap-1">
        <div className="flex flex-col gap-1 pr-2">
          {dayLabels.map((label, i) => (
            <div
              key={i}
              className="h-3.5 text-[10px] leading-3.5 text-muted-foreground"
            >
              {label}
            </div>
          ))}
        </div>
        <div className="flex gap-1 overflow-x-auto">
          {weeks.map((week, weekIdx) => (
            <div key={weekIdx} className="flex flex-col gap-1">
              {week.map((day) => {
                const total = day.commits + day.prs + day.reviews;
                const intensity = getIntensity(total);
                return (
                  <Tooltip key={day.date}>
                    <TooltipTrigger>
                      <div
                        className={cn(
                          "h-3.5 w-3.5 rounded-sm transition-all duration-200 hover:scale-125 hover:ring-2 hover:ring-ring/30 cursor-pointer",
                          intensityClasses[intensity]
                        )}
                      />
                    </TooltipTrigger>
                    <TooltipContent
                      side="top"
                      className="text-xs"
                    >
                      <p className="font-semibold">{day.date}</p>
                      <p>
                        {total} contribution{total !== 1 ? "s" : ""}
                      </p>
                      {day.commits > 0 && <p>{day.commits} commits</p>}
                      {day.prs > 0 && <p>{day.prs} PRs</p>}
                      {day.reviews > 0 && <p>{day.reviews} reviews</p>}
                    </TooltipContent>
                  </Tooltip>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span>Less</span>
        {intensityClasses.map((cls, i) => (
          <div key={i} className={cn("h-3 w-3 rounded-sm", cls)} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}
